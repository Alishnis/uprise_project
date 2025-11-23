from flask import Flask, request, jsonify
from flask_cors import CORS
import requests
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

# API Keys (should be in .env file)
GOOGLE_PLACES_API_KEY = os.getenv('GOOGLE_PLACES_API_KEY', '')
GOOGLE_NL_API_KEY = os.getenv('GOOGLE_NL_API_KEY', '')  # Можно использовать тот же ключ что и Places
YOUTUBE_API_KEY = os.getenv('YOUTUBE_API_KEY', '')
INSTAGRAM_ACCESS_TOKEN = os.getenv('INSTAGRAM_ACCESS_TOKEN', '')
LINKEDIN_ACCESS_TOKEN = os.getenv('LINKEDIN_ACCESS_TOKEN', '')
CRUNCHBASE_API_KEY = os.getenv('CRUNCHBASE_API_KEY', '')

# Если GOOGLE_NL_API_KEY не задан, используем GOOGLE_PLACES_API_KEY
if not GOOGLE_NL_API_KEY:
    GOOGLE_NL_API_KEY = GOOGLE_PLACES_API_KEY


@app.route('/api/analyze', methods=['POST'])
def analyze_business():
    """
    Main endpoint for business analysis
    Receives business type and location, returns comprehensive analysis
    """
    data = request.json
    business_type = data.get('business_type', '')
    latitude = data.get('latitude', '')
    longitude = data.get('longitude', '')
    
    if not business_type or not latitude or not longitude:
        return jsonify({'error': 'Missing required parameters'}), 400
    
    competitors = get_google_competitors(business_type, latitude, longitude)
    
    results = {
        'competitors': competitors,
        'location_score': calculate_location_score(competitors, float(latitude), float(longitude)),
        'selected_location': {'lat': float(latitude), 'lon': float(longitude)},
        'youtube_videos': get_youtube_videos(business_type),
        'reddit_posts': get_reddit_posts(business_type),
        'instagram_posts': get_instagram_posts(business_type),
        'linkedin_profiles': get_linkedin_profiles(business_type),
        'crunchbase_startups': get_crunchbase_startups(business_type),
        'angellist_startups': get_angellist_startups(business_type)
    }
    
    return jsonify(results)


@app.route('/api/classify-business', methods=['POST'])
def classify_business():
    """
    Classify business category from user description using Google Cloud Natural Language API
    """
    data = request.json
    description = data.get('description', '')
    
    if not description:
        return jsonify({'error': 'Missing description parameter'}), 400
    
    if not GOOGLE_NL_API_KEY:
        return jsonify({
            'error': 'Google Natural Language API key not configured',
            'suggested_category': None
        }), 500
    
    try:
        category = classify_text_with_google_nl(description)
        return jsonify({
            'suggested_category': category,
            'description': description
        })
    except Exception as e:
        print(f"Error classifying business: {str(e)}")
        return jsonify({
            'error': 'Failed to classify business',
            'suggested_category': None,
            'details': str(e)
        }), 500


def get_google_competitors(business_type, latitude, longitude):
    """Get competitors from Google Places API"""
    try:
        # List of valid Google Places API types
        valid_place_types = [
            'restaurant', 'cafe', 'bar', 'bakery', 'store', 'supermarket',
            'clothing_store', 'electronics_store', 'book_store', 'pharmacy',
            'beauty_salon', 'hair_care', 'spa', 'gym', 'hotel', 'bank', 'atm',
            'gas_station', 'car_repair', 'car_wash', 'hospital', 'dentist',
            'veterinary_care', 'school', 'university', 'lawyer', 'accounting',
            'real_estate_agency', 'insurance_agency', 'travel_agency', 'florist',
            'jewelry_store', 'shoe_store', 'furniture_store', 'hardware_store',
            'pet_store', 'movie_theater', 'amusement_park', 'zoo', 'museum',
            'library', 'night_club'
        ]
        
        # Using Google Places API Nearby Search
        url = 'https://maps.googleapis.com/maps/api/place/nearbysearch/json'
        params = {
            'location': f'{latitude},{longitude}',
            'radius': 5000,  # 5km radius
            'key': GOOGLE_PLACES_API_KEY,
        }
        
        # If business_type is a valid Places API type, use 'type' parameter
        # Otherwise, use 'keyword' parameter for text search
        if business_type.lower() in valid_place_types:
            params['type'] = business_type.lower()
        else:
            params['keyword'] = business_type
        response = requests.get(url, params=params, timeout=10)
        if response.status_code == 200:
            data = response.json()
            places = []
            if data.get('status') == 'OK':
                for item in data.get('results', [])[:20]:  # Limit to 20 results
                    # Get coordinates from geometry
                    location = item.get('geometry', {}).get('location', {})
                    coordinates = {
                        'lat': location.get('lat'),
                        'lon': location.get('lng')
                    }
                    
                    place = {
                        'name': item.get('name', ''),
                        'address': item.get('vicinity', '') or item.get('formatted_address', ''),
                        'coordinates': coordinates,
                        'rating': item.get('rating', 0),
                        'reviews': item.get('user_ratings_total', 0),
                        'place_id': item.get('place_id', ''),
                        'types': item.get('types', [])
                    }
                    places.append(place)
            elif data.get('status') == 'ZERO_RESULTS':
                # Try Text Search as fallback
                return get_google_competitors_text_search(business_type, latitude, longitude)
            else:
                print(f"Google Places API Error: {data.get('status')} - {data.get('error_message', '')}")
            return places
    except Exception as e:
        print(f"Google Places API Error: {str(e)}")
    return []


def calculate_location_score(competitors, lat, lon):
    """
    Calculate location attractiveness score (0-100)
    Factors:
    - Number of competitors (fewer is better for new business, but some competition shows market exists)
    - Average rating of competitors (higher = more established market)
    - Distance distribution (good spacing = less saturation)
    - Total reviews (market activity)
    """
    import math
    
    if not competitors or len(competitors) == 0:
        return {
            'score': 50,
            'text': 'Мало данных о конкурентах',
            'factors': {
                'competitors_count': 0,
                'average_rating': 0,
                'market_saturation': 'unknown'
            }
        }
    
    # Calculate distances from selected location
    distances = []
    ratings = []
    total_reviews = 0
    
    for competitor in competitors:
        comp_lat = competitor.get('coordinates', {}).get('lat', 0)
        comp_lon = competitor.get('coordinates', {}).get('lon', 0)
        
        if comp_lat and comp_lon:
            # Haversine distance in meters
            R = 6371000  # Earth radius in meters
            phi1 = math.radians(lat)
            phi2 = math.radians(comp_lat)
            delta_phi = math.radians(comp_lat - lat)
            delta_lambda = math.radians(comp_lon - lon)
            
            a = math.sin(delta_phi/2)**2 + math.cos(phi1) * math.cos(phi2) * math.sin(delta_lambda/2)**2
            c = 2 * math.atan2(math.sqrt(a), math.sqrt(1-a))
            distance = R * c
            distances.append(distance)
        
        rating = competitor.get('rating', 0)
        if rating > 0:
            ratings.append(rating)
        
        reviews = competitor.get('reviews', 0)
        total_reviews += reviews
    
    # Score calculation
    score = 0
    factors = {}
    
    # Factor 1: Competitor count (0-30 points)
    # Optimal: 3-8 competitors (shows market exists but not oversaturated)
    comp_count = len(competitors)
    if comp_count == 0:
        factor1_score = 15  # No competition - risky but opportunity
    elif comp_count <= 3:
        factor1_score = 25  # Low competition - good opportunity
    elif comp_count <= 8:
        factor1_score = 30  # Optimal competition level
    elif comp_count <= 15:
        factor1_score = 20  # Moderate competition
    else:
        factor1_score = 10  # High competition - saturated market
    
    score += factor1_score
    factors['competitors_count'] = comp_count
    factors['competition_level'] = 'optimal' if 3 <= comp_count <= 8 else ('low' if comp_count < 3 else 'high')
    
    # Factor 2: Average rating (0-25 points)
    # Higher average rating = established market with quality expectations
    if ratings:
        avg_rating = sum(ratings) / len(ratings)
        factor2_score = (avg_rating / 5.0) * 25
        score += factor2_score
        factors['average_rating'] = round(avg_rating, 2)
    else:
        factors['average_rating'] = 0
    
    # Factor 3: Market activity (0-20 points)
    # More reviews = more active market
    if total_reviews > 0:
        reviews_score = min(20, (total_reviews / 10000) * 20)  # Max at 10k reviews
        score += reviews_score
    factors['total_reviews'] = total_reviews
    factors['market_activity'] = 'high' if total_reviews > 5000 else ('medium' if total_reviews > 1000 else 'low')
    
    # Factor 4: Distance distribution (0-25 points)
    # Good spacing between competitors = less saturation
    if distances:
        avg_distance = sum(distances) / len(distances)
        min_distance = min(distances) if distances else 0
        
        # Optimal spacing: 200-500m between competitors
        if avg_distance > 500:
            factor4_score = 20  # Good spacing
        elif avg_distance > 200:
            factor4_score = 25  # Optimal spacing
        elif avg_distance > 100:
            factor4_score = 15  # Close but acceptable
        else:
            factor4_score = 5   # Too close - saturated
        
        score += factor4_score
        factors['avg_distance'] = round(avg_distance, 0)
        factors['min_distance'] = round(min_distance, 0)
    else:
        factors['avg_distance'] = 0
    
    # Ensure score is 0-100
    score = max(0, min(100, round(score)))
    
    # Generate text description
    if score >= 70:
        text = 'Отличное место для бизнеса'
    elif score >= 50:
        text = 'Хорошее место с потенциалом'
    elif score >= 40:
        text = 'Средний потенциал, требуется анализ'
    else:
        text = 'Сложное место, высокие риски'
    
    return {
        'score': score,
        'text': text,
        'factors': factors
    }


def get_google_competitors_text_search(business_type, latitude, longitude):
    """Fallback: Get competitors using Google Places Text Search"""
    try:
        url = 'https://maps.googleapis.com/maps/api/place/textsearch/json'
        query = f"{business_type} near {latitude},{longitude}"
        params = {
            'query': query,
            'key': GOOGLE_PLACES_API_KEY,
            'radius': 5000
        }
        response = requests.get(url, params=params, timeout=10)
        if response.status_code == 200:
            data = response.json()
            places = []
            if data.get('status') == 'OK':
                for item in data.get('results', [])[:20]:
                    location = item.get('geometry', {}).get('location', {})
                    coordinates = {
                        'lat': location.get('lat'),
                        'lon': location.get('lng')
                    }
                    
                    place = {
                        'name': item.get('name', ''),
                        'address': item.get('formatted_address', '') or item.get('vicinity', ''),
                        'coordinates': coordinates,
                        'rating': item.get('rating', 0),
                        'reviews': item.get('user_ratings_total', 0),
                        'place_id': item.get('place_id', ''),
                        'types': item.get('types', [])
                    }
                    places.append(place)
            return places
    except Exception as e:
        print(f"Google Places Text Search API Error: {str(e)}")
    return []


def get_youtube_videos(business_type):
    """Get relevant videos from YouTube API"""
    try:
        query = f"{business_type} business startup guide"
        url = 'https://www.googleapis.com/youtube/v3/search'
        params = {
            'part': 'snippet',
            'q': query,
            'key': YOUTUBE_API_KEY,
            'type': 'video',
            'maxResults': 10,
            'order': 'relevance'
        }
        response = requests.get(url, params=params, timeout=10)
        if response.status_code == 200:
            data = response.json()
            videos = []
            for item in data.get('items', []):
                video = {
                    'title': item.get('snippet', {}).get('title', ''),
                    'description': item.get('snippet', {}).get('description', ''),
                    'thumbnail': item.get('snippet', {}).get('thumbnails', {}).get('default', {}).get('url', ''),
                    'videoId': item.get('id', {}).get('videoId', ''),
                    'channelTitle': item.get('snippet', {}).get('channelTitle', ''),
                    'publishedAt': item.get('snippet', {}).get('publishedAt', '')
                }
                videos.append(video)
            return videos
    except Exception as e:
        print(f"YouTube API Error: {str(e)}")
    return []


def get_reddit_posts(business_type):
    """Get relevant posts from Reddit API"""
    try:
        url = 'https://www.reddit.com/r/all/search.json'
        params = {
            'q': business_type,
            'restrict_sr': 'off',
            'limit': 15,
            'sort': 'relevance'
        }
        headers = {
            'User-Agent': 'BusinessAnalysisApp/1.0'
        }
        response = requests.get(url, params=params, headers=headers, timeout=10)
        if response.status_code == 200:
            data = response.json()
            posts = []
            for item in data.get('data', {}).get('children', []):
                post_data = item.get('data', {})
                # Build Reddit post URL
                post_id = post_data.get('id', '')
                subreddit = post_data.get('subreddit', '')
                permalink = post_data.get('permalink', '')
                
                # Construct full Reddit URL
                if permalink:
                    reddit_url = f"https://www.reddit.com{permalink}"
                elif post_id and subreddit:
                    reddit_url = f"https://www.reddit.com/r/{subreddit}/comments/{post_id}/"
                else:
                    # Fallback to original URL or subreddit
                    original_url = post_data.get('url', '')
                    if original_url and 'reddit.com' in original_url:
                        reddit_url = original_url
                    else:
                        reddit_url = f"https://www.reddit.com/r/{subreddit}/" if subreddit else "https://www.reddit.com"
                
                post = {
                    'title': post_data.get('title', ''),
                    'selftext': post_data.get('selftext', ''),
                    'subreddit': subreddit,
                    'score': post_data.get('score', 0),
                    'num_comments': post_data.get('num_comments', 0),
                    'url': reddit_url,
                    'permalink': permalink,
                    'created_utc': post_data.get('created_utc', 0)
                }
                posts.append(post)
            return posts
    except Exception as e:
        print(f"Reddit API Error: {str(e)}")
    return []


def get_instagram_posts(business_type):
    """Get relevant posts from Instagram API"""
    try:
        # Note: Instagram API requires different approach - searching by hashtag
        # This is a simplified version - in production you'd need proper Instagram Graph API setup
        url = f'https://graph.instagram.com/me/media'
        params = {
            'fields': 'id,caption,media_type,media_url,permalink,like_count,comments_count',
            'access_token': INSTAGRAM_ACCESS_TOKEN,
            'limit': 10
        }
        response = requests.get(url, params=params, timeout=10)
        if response.status_code == 200:
            data = response.json()
            posts = []
            for item in data.get('data', []):
                # Filter by business type in caption if possible
                caption = item.get('caption', '')
                if business_type.lower() in caption.lower() or not business_type:
                    post = {
                        'id': item.get('id', ''),
                        'caption': caption,
                        'media_type': item.get('media_type', ''),
                        'media_url': item.get('media_url', ''),
                        'permalink': item.get('permalink', ''),
                        'likes': item.get('like_count', 0),
                        'comments': item.get('comments_count', 0)
                    }
                    posts.append(post)
            return posts[:10]
    except Exception as e:
        print(f"Instagram API Error: {str(e)}")
    return []


def get_linkedin_profiles(business_type):
    """Get relevant profiles from LinkedIn API"""
    try:
        # Note: LinkedIn API v2 requires proper OAuth and has limited search capabilities
        # This is a placeholder - LinkedIn's search API is restricted
        url = 'https://api.linkedin.com/v2/search'
        params = {
            'keywords': business_type,
            'q': 'people',
            'start': 0,
            'count': 10
        }
        headers = {
            'Authorization': f'Bearer {LINKEDIN_ACCESS_TOKEN}',
            'X-Restli-Protocol-Version': '2.0.0'
        }
        response = requests.get(url, params=params, headers=headers, timeout=10)
        if response.status_code == 200:
            data = response.json()
            profiles = []
            for item in data.get('elements', []):
                profile = {
                    'firstName': item.get('firstName', {}).get('localized', {}).get('ru_RU', ''),
                    'lastName': item.get('lastName', {}).get('localized', {}).get('ru_RU', ''),
                    'headline': item.get('headline', {}).get('localized', {}).get('ru_RU', ''),
                    'id': item.get('id', '')
                }
                profiles.append(profile)
            return profiles
    except Exception as e:
        print(f"LinkedIn API Error: {str(e)}")
    return []


def get_crunchbase_startups(business_type):
    """Get startups from Crunchbase API"""
    try:
        url = 'https://api.crunchbase.com/v3.1/organizations'
        params = {
            'query': business_type,
            'user_key': CRUNCHBASE_API_KEY,
            'page': 1,
            'per_page': 10
        }
        response = requests.get(url, params=params, timeout=10)
        if response.status_code == 200:
            data = response.json()
            startups = []
            for item in data.get('data', {}).get('items', []):
                properties = item.get('properties', {})
                startup = {
                    'name': properties.get('name', ''),
                    'description': properties.get('short_description', ''),
                    'website': properties.get('homepage_url', ''),
                    'location': properties.get('location_identifiers', []),
                    'funding_total': properties.get('total_funding_usd', 0),
                    'employee_count': properties.get('num_employees_enum', '')
                }
                startups.append(startup)
            return startups
    except Exception as e:
        print(f"Crunchbase API Error: {str(e)}")
    return []


def get_angellist_startups(business_type):
    """Get startups from AngelList API"""
    try:
        # Note: AngelList API v1 is deprecated, this is a placeholder
        # In production, you'd need to use their new API or scraping
        url = 'https://api.angel.co/1/startups/search'
        params = {
            'search': business_type,
            'page': 1
        }
        response = requests.get(url, params=params, timeout=10)
        if response.status_code == 200:
            data = response.json()
            startups = []
            for item in data.get('startups', []):
                startup = {
                    'name': item.get('name', ''),
                    'description': item.get('product_desc', ''),
                    'website': item.get('company_url', ''),
                    'location': item.get('locations', []),
                    'stage': item.get('funding_stage', ''),
                    'raised_amount': item.get('raised_amount', 0)
                }
                startups.append(startup)
            return startups[:10]
    except Exception as e:
        print(f"AngelList API Error: {str(e)}")
    return []


@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({'status': 'ok'})


def classify_text_with_google_nl(text):
    """
    Classify business category from text description using Google Cloud Natural Language API
    Returns the most likely Google Places API type
    """
    try:
        # Google Cloud Natural Language API endpoint
        url = f'https://language.googleapis.com/v1/documents:classifyText?key={GOOGLE_NL_API_KEY}'
        
        payload = {
            'document': {
                'type': 'PLAIN_TEXT',
                'content': text
            },
            'classificationModelOptions': {
                'v2Model': {}
            }
        }
        
        headers = {
            'Content-Type': 'application/json'
        }
        
        response = requests.post(url, json=payload, headers=headers, timeout=10)
        
        if response.status_code == 200:
            data = response.json()
            categories = data.get('categories', [])
            
            if categories:
                # Get the most confident category
                top_category = categories[0]
                category_name = top_category.get('name', '')
                confidence = top_category.get('confidence', 0)
                
                # Map Google NL categories to Google Places API types
                mapped_category = map_nl_category_to_places_type(category_name, text)
                
                return {
                    'category': mapped_category,
                    'confidence': confidence,
                    'original_category': category_name,
                    'all_categories': [cat.get('name') for cat in categories[:3]]
                }
            else:
                # Fallback: try to extract keywords and suggest category
                return suggest_category_from_keywords(text)
        else:
            print(f"Google NL API Error: {response.status_code} - {response.text}")
            # Fallback to keyword-based suggestion
            return suggest_category_from_keywords(text)
            
    except Exception as e:
        print(f"Google NL API Error: {str(e)}")
        # Fallback to keyword-based suggestion
        return suggest_category_from_keywords(text)


def map_nl_category_to_places_type(nl_category, text):
    """
    Map Google Natural Language category to Google Places API type
    """
    text_lower = text.lower()
    
    # Keyword mapping for common business types
    keyword_mapping = {
        'restaurant': ['ресторан', 'restaurant', 'еда', 'food', 'кухня', 'cuisine', 'обед', 'dinner', 'ужин'],
        'cafe': ['кафе', 'cafe', 'кофе', 'coffee', 'кофейня', 'coffeehouse', 'кофейный', 'работа', 'work'],
        'bar': ['бар', 'bar', 'напитки', 'drinks', 'алкоголь', 'alcohol', 'коктейль', 'cocktail'],
        'bakery': ['пекарня', 'bakery', 'хлеб', 'bread', 'выпечка', 'pastry', 'булочная'],
        'store': ['магазин', 'store', 'shop', 'торговля', 'retail'],
        'supermarket': ['супермаркет', 'supermarket', 'продукты', 'groceries', 'маркет'],
        'clothing_store': ['одежда', 'clothing', 'магазин одежды', 'fashion', 'мода'],
        'electronics_store': ['электроника', 'electronics', 'техника', 'гаджеты', 'gadgets'],
        'book_store': ['книги', 'books', 'книжный магазин', 'bookstore', 'литература'],
        'pharmacy': ['аптека', 'pharmacy', 'лекарства', 'medicines', 'медицина'],
        'beauty_salon': ['салон красоты', 'beauty', 'красота', 'косметика', 'cosmetics'],
        'hair_care': ['парикмахерская', 'hair', 'волосы', 'стрижка', 'haircut'],
        'spa': ['спа', 'spa', 'массаж', 'massage', 'релакс', 'relax'],
        'gym': ['спортзал', 'gym', 'фитнес', 'fitness', 'тренировка', 'workout'],
        'hotel': ['отель', 'hotel', 'гостиница', 'ночлег', 'accommodation'],
        'bank': ['банк', 'bank', 'финансы', 'finance', 'кредит', 'credit'],
        'hospital': ['больница', 'hospital', 'клиника', 'clinic', 'медицина', 'medical'],
        'dentist': ['стоматолог', 'dentist', 'зубы', 'teeth', 'зубной'],
        'school': ['школа', 'school', 'образование', 'education', 'обучение'],
        'university': ['университет', 'university', 'вуз', 'высшее образование'],
        'lawyer': ['юрист', 'lawyer', 'адвокат', 'право', 'law', 'legal'],
        'accounting': ['бухгалтер', 'accounting', 'учет', 'финансовый учет'],
        'real_estate_agency': ['недвижимость', 'real estate', 'риелтор', 'жилье', 'property'],
        'travel_agency': ['туризм', 'travel', 'путешествия', 'тур', 'trip'],
        'florist': ['цветы', 'flowers', 'флорист', 'florist', 'букет'],
        'jewelry_store': ['ювелирный', 'jewelry', 'украшения', 'драгоценности'],
        'movie_theater': ['кино', 'cinema', 'кинотеатр', 'фильм', 'movie'],
        'pet_store': ['зоомагазин', 'pet', 'животные', 'animals', 'питомцы'],
        'car_repair': ['автосервис', 'car repair', 'ремонт авто', 'автомастерская'],
        'gas_station': ['заправка', 'gas station', 'бензин', 'gasoline', 'АЗС']
    }
    
    # Check for keywords in text
    for places_type, keywords in keyword_mapping.items():
        for keyword in keywords:
            if keyword in text_lower:
                return places_type
    
    # Try to match NL category name
    nl_category_lower = nl_category.lower()
    
    # Common mappings
    if 'food' in nl_category_lower or 'restaurant' in nl_category_lower:
        return 'restaurant'
    elif 'retail' in nl_category_lower or 'shopping' in nl_category_lower:
        return 'store'
    elif 'health' in nl_category_lower or 'medical' in nl_category_lower:
        return 'hospital'
    elif 'education' in nl_category_lower or 'school' in nl_category_lower:
        return 'school'
    elif 'finance' in nl_category_lower or 'banking' in nl_category_lower:
        return 'bank'
    elif 'travel' in nl_category_lower or 'tourism' in nl_category_lower:
        return 'travel_agency'
    
    # Default fallback
    return 'store'


def suggest_category_from_keywords(text):
    """
    Fallback: suggest category based on keywords in text
    """
    mapped = map_nl_category_to_places_type('', text)
    
    return {
        'category': mapped if mapped != 'store' else None,
        'confidence': 0.5,
        'original_category': None,
        'all_categories': [],
        'method': 'keyword_matching'
    }


if __name__ == '__main__':
    app.run(debug=True, port=5001)


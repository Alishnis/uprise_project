# Backend Setup

## Установка

```bash
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

## Настройка .env

Создайте файл `.env` в этой директории со следующим содержимым:

```env
GOOGLE_PLACES_API_KEY=your_google_places_api_key_here
YOUTUBE_API_KEY=your_youtube_api_key_here
INSTAGRAM_ACCESS_TOKEN=your_instagram_access_token_here
LINKEDIN_ACCESS_TOKEN=your_linkedin_access_token_here
CRUNCHBASE_API_KEY=your_crunchbase_api_key_here
```

## Запуск

```bash
python app.py
```

Сервер будет доступен на `http://localhost:5001`


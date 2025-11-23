import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import './BusinessForm.css';

// Fix for default markers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Component for map click handling
function MapClickHandler({ onMapClick }) {
  useMapEvents({
    click: (e) => {
      const { lat, lng } = e.latlng;
      onMapClick(lat, lng);
    },
  });
  return null;
}

// Google Places API типы бизнеса с переводами
const BUSINESS_TYPES = [
  { value: 'restaurant', label: '🍽️ Ресторан' },
  { value: 'cafe', label: '☕ Кафе' },
  { value: 'bar', label: '🍺 Бар' },
  { value: 'bakery', label: '🥐 Пекарня' },
  { value: 'store', label: '🛍️ Магазин' },
  { value: 'supermarket', label: '🛒 Супермаркет' },
  { value: 'clothing_store', label: '👕 Магазин одежды' },
  { value: 'electronics_store', label: '📱 Магазин электроники' },
  { value: 'book_store', label: '📚 Книжный магазин' },
  { value: 'pharmacy', label: '💊 Аптека' },
  { value: 'beauty_salon', label: '💇 Салон красоты' },
  { value: 'hair_care', label: '✂️ Парикмахерская' },
  { value: 'spa', label: '🧖 Спа' },
  { value: 'gym', label: '💪 Спортзал' },
  { value: 'hotel', label: '🏨 Отель' },
  { value: 'bank', label: '🏦 Банк' },
  { value: 'atm', label: '💰 Банкомат' },
  { value: 'gas_station', label: '⛽ АЗС' },
  { value: 'car_repair', label: '🔧 Автосервис' },
  { value: 'car_wash', label: '🚗 Автомойка' },
  { value: 'hospital', label: '🏥 Больница' },
  { value: 'dentist', label: '🦷 Стоматология' },
  { value: 'veterinary_care', label: '🐾 Ветеринарная клиника' },
  { value: 'school', label: '🏫 Школа' },
  { value: 'university', label: '🎓 Университет' },
  { value: 'lawyer', label: '⚖️ Юридическая фирма' },
  { value: 'accounting', label: '📊 Бухгалтерские услуги' },
  { value: 'real_estate_agency', label: '🏠 Агентство недвижимости' },
  { value: 'insurance_agency', label: '🛡️ Страховая компания' },
  { value: 'travel_agency', label: '✈️ Турагентство' },
  { value: 'florist', label: '🌹 Цветочный магазин' },
  { value: 'jewelry_store', label: '💍 Ювелирный магазин' },
  { value: 'shoe_store', label: '👠 Обувной магазин' },
  { value: 'furniture_store', label: '🪑 Мебельный магазин' },
  { value: 'hardware_store', label: '🔨 Магазин инструментов' },
  { value: 'pet_store', label: '🐕 Зоомагазин' },
  { value: 'movie_theater', label: '🎬 Кинотеатр' },
  { value: 'amusement_park', label: '🎢 Парк развлечений' },
  { value: 'zoo', label: '🐅 Зоопарк' },
  { value: 'museum', label: '🏛️ Музей' },
  { value: 'library', label: '📖 Библиотека' },
  { value: 'night_club', label: '🎵 Ночной клуб' },
  { value: 'custom', label: '✏️ Другой тип (ввести вручную)' },
];

function BusinessForm({ onAnalyze, disabled }) {
  const [businessType, setBusinessType] = useState('');
  const [customBusinessType, setCustomBusinessType] = useState('');
  const [businessDescription, setBusinessDescription] = useState('');
  const [suggestedCategory, setSuggestedCategory] = useState(null);
  const [isClassifying, setIsClassifying] = useState(false);
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [mapCenter, setMapCenter] = useState([51.1694, 71.4491]); // Default: Астана, Казахстан
  const [showMap, setShowMap] = useState(false);

  const handleGetCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude.toString();
          const lon = position.coords.longitude.toString();
          setLatitude(lat);
          setLongitude(lon);
          setMapCenter([position.coords.latitude, position.coords.longitude]);
        },
        (error) => {
          alert('Не удалось получить ваше местоположение: ' + error.message);
        }
      );
    } else {
      alert('Геолокация не поддерживается вашим браузером');
    }
  };

  const handleMapClick = (lat, lng) => {
    setLatitude(lat.toFixed(6));
    setLongitude(lng.toFixed(6));
    setMapCenter([lat, lng]);
  };

  const handleCoordinateChange = (type, value) => {
    if (type === 'lat') {
      setLatitude(value);
      if (value && !isNaN(value)) {
        setMapCenter([parseFloat(value), mapCenter[1]]);
      }
    } else {
      setLongitude(value);
      if (value && !isNaN(value)) {
        setMapCenter([mapCenter[0], parseFloat(value)]);
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalBusinessType = businessType === 'custom' ? customBusinessType : businessType;
    if (finalBusinessType && latitude && longitude) {
      onAnalyze({
        business_type: finalBusinessType,
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude),
      });
    } else {
      alert('Пожалуйста, заполните все поля');
    }
  };

  const handleBusinessTypeChange = (e) => {
    const value = e.target.value;
    setBusinessType(value);
    if (value !== 'custom') {
      setCustomBusinessType('');
    }
    // Clear suggested category when user manually selects
    setSuggestedCategory(null);
  };

  const handleClassifyBusiness = async () => {
    if (!businessDescription.trim()) {
      alert('Пожалуйста, введите описание вашего бизнеса');
      return;
    }

    setIsClassifying(true);
    setSuggestedCategory(null);

    try {
      const response = await fetch('http://localhost:5001/api/classify-business', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ description: businessDescription }),
      });

      if (!response.ok) {
        throw new Error('Ошибка при классификации');
      }

      const data = await response.json();
      
      if (data.suggested_category && data.suggested_category.category) {
        setSuggestedCategory(data.suggested_category);
        // Automatically set the suggested category
        setBusinessType(data.suggested_category.category);
        setCustomBusinessType('');
      } else {
        alert('Не удалось определить категорию. Попробуйте выбрать категорию вручную.');
      }
    } catch (err) {
      console.error('Classification error:', err);
      alert('Ошибка при определении категории: ' + err.message);
    } finally {
      setIsClassifying(false);
    }
  };

  return (
    <div className="business-form-container">
      <form className="business-form" onSubmit={handleSubmit}>
        <h2>Введите данные для анализа</h2>
        
        <div className="form-group">
          <label htmlFor="businessDescription">
            🤖 Описание бизнеса (опционально)
          </label>
          <textarea
            id="businessDescription"
            value={businessDescription}
            onChange={(e) => setBusinessDescription(e.target.value)}
            placeholder="Например: Хочу открыть место где люди могут пить кофе и работать за ноутбуками"
            disabled={disabled || isClassifying}
            rows={3}
            className="business-description-input"
          />
          <button
            type="button"
            onClick={handleClassifyBusiness}
            disabled={disabled || isClassifying || !businessDescription.trim()}
            className="btn-classify"
          >
            {isClassifying ? '⏳ Определяю категорию...' : '🤖 Определить категорию автоматически'}
          </button>
          {suggestedCategory && (
            <div className="suggested-category">
              <strong>✅ Рекомендуемая категория:</strong> {
                BUSINESS_TYPES.find(t => t.value === suggestedCategory.category)?.label || suggestedCategory.category
              }
              {suggestedCategory.confidence && (
                <span className="confidence">
                  (Уверенность: {Math.round(suggestedCategory.confidence * 100)}%)
                </span>
              )}
            </div>
          )}
          <small>Опишите ваш бизнес, и мы автоматически определим подходящую категорию</small>
        </div>

        <div className="form-group">
          <label htmlFor="businessType">
            Тип бизнеса <span className="required">*</span>
          </label>
          <select
            id="businessType"
            value={businessType}
            onChange={handleBusinessTypeChange}
            disabled={disabled}
            required
            className="business-type-select"
          >
            <option value="">-- Выберите тип бизнеса --</option>
            {BUSINESS_TYPES.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
          {businessType === 'custom' && (
            <input
              type="text"
              value={customBusinessType}
              onChange={(e) => setCustomBusinessType(e.target.value)}
              placeholder="Введите свой тип бизнеса"
              disabled={disabled}
              className="custom-business-input"
              required
            />
          )}
          <small>Выберите тип бизнеса из списка Google Maps или введите свой</small>
        </div>

        <div className="form-group">
          <label>
            Местоположение <span className="required">*</span>
          </label>
          <button
            type="button"
            onClick={() => setShowMap(!showMap)}
            className="btn-toggle-map"
            disabled={disabled}
          >
            {showMap ? '🗺️ Скрыть карту' : '🗺️ Выбрать на карте'}
          </button>
          
          {showMap && (
            <div className="location-map-container">
              <MapContainer
                center={mapCenter}
                zoom={12}
                style={{ height: '300px', width: '100%', borderRadius: '8px', marginTop: '10px' }}
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                />
                <MapClickHandler onMapClick={handleMapClick} />
                {latitude && longitude && (
                  <Marker position={[parseFloat(latitude), parseFloat(longitude)]} />
                )}
              </MapContainer>
              <p className="map-hint">💡 Кликните на карте, чтобы выбрать местоположение</p>
            </div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="latitude">
            Широта <span className="required">*</span>
          </label>
          <input
            type="number"
            id="latitude"
            step="any"
            value={latitude}
            onChange={(e) => handleCoordinateChange('lat', e.target.value)}
            placeholder="Например: 55.7558"
            disabled={disabled}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="longitude">
            Долгота <span className="required">*</span>
          </label>
          <input
            type="number"
            id="longitude"
            step="any"
            value={longitude}
            onChange={(e) => handleCoordinateChange('lon', e.target.value)}
            placeholder="Например: 37.6173"
            disabled={disabled}
            required
          />
        </div>

        <button
          type="button"
          onClick={handleGetCurrentLocation}
          className="btn-location"
          disabled={disabled}
        >
          📍 Использовать мое местоположение
        </button>

        <button
          type="submit"
          className="btn-submit"
          disabled={disabled}
        >
          {disabled ? 'Анализ...' : '🚀 Начать анализ'}
        </button>
      </form>
    </div>
  );
}

export default BusinessForm;


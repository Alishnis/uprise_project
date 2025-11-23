import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import './CompetitorsMap.css';

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Custom red icon for selected location
const selectedLocationIcon = L.icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

function CompetitorsMap({ competitors, selectedLocation, locationScore }) {
  if (!competitors || competitors.length === 0) {
    return (
      <div className="no-data">
        <p>Конкуренты не найдены или API ключ не настроен</p>
      </div>
    );
  }

  // Generate Google Maps URL
  const getGoogleMapsUrl = (competitor) => {
    // Use place_id if available (best option - opens exact place)
    if (competitor.place_id) {
      return `https://www.google.com/maps/place/?q=place_id:${competitor.place_id}`;
    }
    
    // Fallback to coordinates + name
    const lat = competitor.coordinates?.lat || competitor.point?.lat;
    const lon = competitor.coordinates?.lon || competitor.point?.lon;
    
    if (lat && lon) {
      // Use Google Maps search with name and coordinates
      const name = encodeURIComponent(competitor.name || '');
      const address = encodeURIComponent(competitor.address || '');
      const query = name || address || `${lat},${lon}`;
      return `https://www.google.com/maps/search/?api=1&query=${query}`;
    }
    
    return null;
  };

  // Use selected location as center, or first competitor
  const center = selectedLocation 
    ? [selectedLocation.lat, selectedLocation.lon]
    : (competitors[0]?.coordinates 
      ? [competitors[0].coordinates.lat || 55.7558, competitors[0].coordinates.lon || 37.6173]
      : [55.7558, 37.6173]);

  return (
    <div className="competitors-section">
      <div className="section-header">
        <h3>Карта конкурентов</h3>
        {locationScore !== undefined && locationScore !== null && (
          <div className="location-score-container">
            <div className={`location-score score-${locationScore.score > 70 ? 'good' : locationScore.score > 40 ? 'medium' : 'bad'}`}>
              <span className="score-label">Оценка места:</span>
              <span className="score-value">{locationScore.score}/100</span>
              <span className="score-text">{locationScore.text}</span>
            </div>
            {locationScore.factors && (
              <div className="score-details">
                <small>
                  Конкуренты: {locationScore.factors.competitors_count || 0} | 
                  Средний рейтинг: {locationScore.factors.average_rating?.toFixed(1) || 'N/A'} | 
                  Активность: {locationScore.factors.market_activity === 'high' ? 'Высокая' : locationScore.factors.market_activity === 'medium' ? 'Средняя' : 'Низкая'}
                </small>
              </div>
            )}
          </div>
        )}
      </div>
      <div className="competitors-map-container">
        <MapContainer
          center={center}
          zoom={13}
          style={{ height: '500px', width: '100%', borderRadius: '10px' }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          />
          {/* Selected location marker */}
          {selectedLocation && (
            <Marker position={[selectedLocation.lat, selectedLocation.lon]} icon={selectedLocationIcon}>
              <Popup>
                <div className="popup-content">
                  <h4>📍 Ваше выбранное местоположение</h4>
                  <p>Координаты: {selectedLocation.lat.toFixed(6)}, {selectedLocation.lon.toFixed(6)}</p>
                </div>
              </Popup>
            </Marker>
          )}
          {competitors.map((competitor, index) => {
            const lat = competitor.coordinates?.lat || competitor.point?.lat;
            const lon = competitor.coordinates?.lon || competitor.point?.lon;
            const googleMapsUrl = getGoogleMapsUrl(competitor);
            
            if (!lat || !lon) return null;
            
            return (
              <Marker key={index} position={[lat, lon]}>
                <Popup>
                  <div className="popup-content">
                    <h4>{competitor.name}</h4>
                    <p>{competitor.address}</p>
                    {competitor.rating && <p>⭐ Рейтинг: {competitor.rating}</p>}
                    {competitor.reviews && <p>💬 Отзывов: {competitor.reviews}</p>}
                    {googleMapsUrl && (
                      <a 
                        href={googleMapsUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="popup-link"
                      >
                        📍 Открыть в Google Maps
                      </a>
                    )}
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>

      <div className="competitors-list">
        <h4>Список конкурентов ({competitors.length})</h4>
        <div className="list-items">
          {competitors.map((competitor, index) => {
            const googleMapsUrl = getGoogleMapsUrl(competitor);
            
            const CompetitorCard = () => (
              <div className="competitor-item">
                <h5>{competitor.name}</h5>
                <p className="address">{competitor.address}</p>
                <div className="competitor-stats">
                  {competitor.rating && (
                    <span className="stat">⭐ {competitor.rating}</span>
                  )}
                  {competitor.reviews && (
                    <span className="stat">💬 {competitor.reviews} отзывов</span>
                  )}
                </div>
                {googleMapsUrl && (
                  <div className="competitor-link">
                    <span className="link-hint">📍 Кликните, чтобы открыть в Google Maps</span>
                  </div>
                )}
              </div>
            );
            
            if (googleMapsUrl) {
              return (
                <a
                  key={index}
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="competitor-link-wrapper"
                >
                  <CompetitorCard />
                </a>
              );
            }
            
            return <CompetitorCard key={index} />;
          })}
        </div>
      </div>
    </div>
  );
}

export default CompetitorsMap;


import React from 'react';
import './StartupsSection.css';

function StartupsSection({ crunchbase, angellist }) {
  const allStartups = [
    ...(crunchbase || []).map(s => ({ ...s, source: 'Crunchbase' })),
    ...(angellist || []).map(s => ({ ...s, source: 'AngelList' }))
  ];

  if (allStartups.length === 0) {
    return (
      <div className="no-data">
        <p>Стартапы не найдены или API ключи не настроены</p>
      </div>
    );
  }

  return (
    <div className="startups-section">
      <h3>Стартапы в аналогичной сфере</h3>
      <div className="startups-grid">
        {allStartups.map((startup, index) => (
          <div key={index} className="startup-card">
            <div className="startup-header">
              <h4>{startup.name}</h4>
              <span className="source-badge">{startup.source}</span>
            </div>
            {startup.description && (
              <p className="startup-description">{startup.description}</p>
            )}
            <div className="startup-details">
              {startup.location && (
                <div className="detail-item">
                  <span className="detail-label">📍 Местоположение:</span>
                  <span className="detail-value">
                    {Array.isArray(startup.location) 
                      ? startup.location.join(', ') 
                      : startup.location}
                  </span>
                </div>
              )}
              {startup.funding_total && (
                <div className="detail-item">
                  <span className="detail-label">💰 Финансирование:</span>
                  <span className="detail-value">
                    ${startup.funding_total.toLocaleString()} USD
                  </span>
                </div>
              )}
              {startup.raised_amount && (
                <div className="detail-item">
                  <span className="detail-label">💰 Финансирование:</span>
                  <span className="detail-value">
                    ${startup.raised_amount.toLocaleString()} USD
                  </span>
                </div>
              )}
              {startup.stage && (
                <div className="detail-item">
                  <span className="detail-label">🚀 Стадия:</span>
                  <span className="detail-value">{startup.stage}</span>
                </div>
              )}
              {startup.employee_count && (
                <div className="detail-item">
                  <span className="detail-label">👥 Сотрудников:</span>
                  <span className="detail-value">{startup.employee_count}</span>
                </div>
              )}
              {startup.website && (
                <a
                  href={startup.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="website-link"
                >
                  🌐 Посетить сайт →
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StartupsSection;


import React from 'react';
import './LinkedInSection.css';

function LinkedInSection({ profiles }) {
  if (!profiles || profiles.length === 0) {
    return (
      <div className="no-data">
        <p>Профили не найдены или API ключ не настроен</p>
        <p className="note">
          Примечание: LinkedIn API имеет ограничения для публичного использования
        </p>
      </div>
    );
  }

  return (
    <div className="linkedin-section">
      <h3>Потенциальные сотрудники</h3>
      <div className="profiles-grid">
        {profiles.map((profile, index) => (
          <div key={index} className="linkedin-profile">
            <div className="profile-header">
              <div className="profile-avatar">
                {profile.firstName?.[0] || '?'}
              </div>
              <div className="profile-name">
                <h4>
                  {profile.firstName} {profile.lastName}
                </h4>
                {profile.headline && (
                  <p className="headline">{profile.headline}</p>
                )}
              </div>
            </div>
            {profile.id && (
              <a
                href={`https://www.linkedin.com/in/${profile.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="view-profile-btn"
              >
                Посмотреть профиль →
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default LinkedInSection;


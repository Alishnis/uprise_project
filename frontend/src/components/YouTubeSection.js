import React from 'react';
import './YouTubeSection.css';

function YouTubeSection({ videos }) {
  if (!videos || videos.length === 0) {
    return (
      <div className="no-data">
        <p>Видео не найдены или API ключ не настроен</p>
      </div>
    );
  }

  return (
    <div className="youtube-section">
      <h3>Обучающие видео и материалы</h3>
      <div className="videos-grid">
        {videos.map((video, index) => (
          <div key={index} className="video-card">
            <a
              href={`https://www.youtube.com/watch?v=${video.videoId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="video-link"
            >
              <div className="video-thumbnail">
                <img src={video.thumbnail} alt={video.title} />
                <div className="play-icon">▶</div>
              </div>
              <div className="video-info">
                <h4>{video.title}</h4>
                <p className="channel">{video.channelTitle}</p>
                <p className="description">
                  {video.description.substring(0, 150)}
                  {video.description.length > 150 ? '...' : ''}
                </p>
                <p className="date">
                  {new Date(video.publishedAt).toLocaleDateString('ru-RU')}
                </p>
              </div>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default YouTubeSection;


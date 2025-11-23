import React from 'react';
import './InstagramSection.css';

function InstagramSection({ posts }) {
  if (!posts || posts.length === 0) {
    return (
      <div className="no-data">
        <p>Посты не найдены или API ключ не настроен</p>
      </div>
    );
  }

  return (
    <div className="instagram-section">
      <h3>Посты в Instagram</h3>
      <div className="instagram-grid">
        {posts.map((post, index) => (
          <div key={index} className="instagram-post">
            <a
              href={post.permalink}
              target="_blank"
              rel="noopener noreferrer"
              className="post-link"
            >
              {post.media_type === 'IMAGE' && (
                <img src={post.media_url} alt={post.caption || 'Instagram post'} />
              )}
              {post.media_type === 'VIDEO' && (
                <div className="video-placeholder">
                  <span>📹 Видео</span>
                </div>
              )}
              <div className="post-overlay">
                <div className="post-stats">
                  <span>❤️ {post.likes}</span>
                  <span>💬 {post.comments}</span>
                </div>
              </div>
            </a>
            {post.caption && (
              <p className="post-caption">
                {post.caption.substring(0, 150)}
                {post.caption.length > 150 ? '...' : ''}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default InstagramSection;


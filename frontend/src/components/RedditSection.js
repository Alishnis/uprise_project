import React from 'react';
import './RedditSection.css';

function RedditSection({ posts }) {
  if (!posts || posts.length === 0) {
    return (
      <div className="no-data">
        <p>Посты не найдены</p>
      </div>
    );
  }

  const getRedditUrl = (post) => {
    // Если URL уже полный, используем его
    if (post.url && (post.url.startsWith('http://') || post.url.startsWith('https://'))) {
      // Если это внешняя ссылка, возвращаем её
      if (!post.url.includes('reddit.com')) {
        return post.url;
      }
    }
    
    // Формируем URL поста на Reddit
    // Используем subreddit и создаем ссылку на post
    // Если есть permalink, используем его
    if (post.permalink) {
      return `https://www.reddit.com${post.permalink}`;
    }
    
    // Формируем из subreddit и title (slug)
    const subreddit = post.subreddit || 'all';
    // Для простоты используем оригинальный URL или создаем базовую ссылку
    if (post.url && post.url.includes('reddit.com')) {
      return post.url;
    }
    
    // Если ничего не подошло, возвращаем ссылку на subreddit
    return `https://www.reddit.com/r/${subreddit}`;
  };

  return (
    <div className="reddit-section">
      <h3>Обсуждения на Reddit</h3>
      <div className="posts-list">
        {posts.map((post, index) => {
          const postUrl = getRedditUrl(post);
          
          return (
            <a
              key={index}
              href={postUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="reddit-post-link"
            >
              <div className="reddit-post">
                <div className="post-header">
                  <span className="subreddit">r/{post.subreddit}</span>
                  <div className="post-stats">
                    <span className="score">⬆ {post.score}</span>
                    <span className="comments">💬 {post.num_comments}</span>
                  </div>
                </div>
                <h4 className="post-title-link">
                  {post.title}
                </h4>
                {post.selftext && (
                  <p className="post-text">
                    {post.selftext.substring(0, 300)}
                    {post.selftext.length > 300 ? '...' : ''}
                  </p>
                )}
                <p className="post-date">
                  {new Date(post.created_utc * 1000).toLocaleDateString('ru-RU')}
                </p>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}

export default RedditSection;


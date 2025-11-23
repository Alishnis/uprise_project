import React from 'react';
import { Link } from 'react-router-dom';
import './APIPages.css';

function APIPagesHome() {
  const apis = [
    {
      id: 'crunchbase',
      name: 'Crunchbase API',
      icon: '📊',
      description: 'Данные о стартапах, инвестициях и компаниях',
      status: 'integrated',
      link: '/api/crunchbase'
    },
    {
      id: 'angellist',
      name: 'AngelList API',
      icon: '🚀',
      description: 'Стартапы, инвесторы и вакансии',
      status: 'deprecated',
      link: '/api/angellist'
    },
    {
      id: 'startup-genome',
      name: 'Startup Genome API',
      icon: '🌍',
      description: 'Глобальная база данных стартапов',
      status: 'potential',
      link: '/api/startup-genome'
    },
    {
      id: 'google-nl',
      name: 'Google Cloud Natural Language API',
      icon: '🤖',
      description: 'Анализ и классификация текстов',
      status: 'potential',
      link: '/api/google-nl'
    },
    {
      id: 'watson-nlu',
      name: 'IBM Watson Natural Language Understanding',
      icon: '🧠',
      description: 'Глубокий анализ текстов и данных',
      status: 'potential',
      link: '/api/watson-nlu'
    },
    {
      id: 'clarifai',
      name: 'Clarifai API',
      icon: '👁️',
      description: 'Классификация текстов и изображений',
      status: 'potential',
      link: '/api/clarifai'
    }
  ];

  const getStatusBadge = (status) => {
    switch (status) {
      case 'integrated':
        return <span className="status-badge status-integrated">✅ Интегрирован</span>;
      case 'deprecated':
        return <span className="status-badge status-deprecated">⚠️ Устарел</span>;
      case 'potential':
        return <span className="status-badge status-potential">💡 Потенциал</span>;
      default:
        return null;
    }
  };

  return (
    <div className="api-pages-home">
      <div className="api-nav">
        <Link to="/" className="back-link">🏠 На главную</Link>
      </div>
      <div className="api-header">
        <h1>🔌 API Интеграции</h1>
        <p className="api-subtitle">Описание возможностей различных API для проекта StartBastau</p>
      </div>

      <div className="apis-grid">
        {apis.map((api) => (
          <Link key={api.id} to={api.link} className="api-card-link">
            <div className="api-card">
              <div className="api-card-header">
                <span className="api-icon">{api.icon}</span>
                <h3>{api.name}</h3>
                {getStatusBadge(api.status)}
              </div>
              <p className="api-card-description">{api.description}</p>
              <div className="api-card-footer">
                <span className="learn-more">Узнать больше →</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="api-categories">
        <div className="category-section">
          <h2>📊 API для данных о стартапах</h2>
          <div className="category-items">
            <Link to="/api/crunchbase" className="category-item">Crunchbase API</Link>
            <Link to="/api/angellist" className="category-item">AngelList API</Link>
            <Link to="/api/startup-genome" className="category-item">Startup Genome API</Link>
          </div>
        </div>

        <div className="category-section">
          <h2>🤖 API для обработки текстов</h2>
          <div className="category-items">
            <Link to="/api/google-nl" className="category-item">Google Cloud Natural Language API</Link>
            <Link to="/api/watson-nlu" className="category-item">IBM Watson Natural Language Understanding</Link>
            <Link to="/api/clarifai" className="category-item">Clarifai API (текст + изображения)</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default APIPagesHome;

import React from 'react';
import { Link } from 'react-router-dom';
import './APIPages.css';

function AngelListAPIPage() {
  return (
    <div className="api-page">
      <div className="api-nav">
        <Link to="/api" className="back-link">← Назад к списку API</Link>
        <Link to="/" className="back-link">🏠 На главную</Link>
      </div>
      <div className="api-header">
        <h2>🚀 AngelList API</h2>
        <p className="api-subtitle">Стартапы, инвесторы и вакансии</p>
      </div>

      <div className="api-content">
        <section className="api-section">
          <h3>🎯 Возможности для нашего проекта</h3>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🔎</div>
              <h4>Поиск стартапов</h4>
              <p>Найти стартапы по категориям, технологиям, местоположению. Идеально для поиска примеров успешных проектов</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👔</div>
              <h4>Вакансии</h4>
              <p>Найти открытые позиции в стартапах нужной категории - понять, какие навыки востребованы</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💼</div>
              <h4>Инвесторы</h4>
              <p>Узнать, какие инвесторы финансируют проекты в выбранной сфере</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h4>Рыночные данные</h4>
              <p>Анализ трендов в финансировании, популярные категории стартапов</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏷️</div>
              <h4>Теги и категории</h4>
              <p>Точная категоризация стартапов по тегам и технологиям</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📈</div>
              <h4>Стадии роста</h4>
              <p>Информация о стадиях развития и прогрессе стартапов</p>
            </div>
          </div>
        </section>

        <section className="api-section">
          <h3>⚠️ Текущий статус</h3>
          <div className="status-warning">
            <p><strong>Важно:</strong> AngelList API v1 устарел и больше не поддерживается.</p>
            <p>Альтернативные варианты:</p>
            <ul>
              <li>Использование нового API AngelList (если доступен)</li>
              <li>Интеграция через веб-скрапинг (с соблюдением ToS)</li>
              <li>Использование альтернативных источников данных</li>
            </ul>
          </div>
        </section>

        <section className="api-section">
          <h3>💡 Потенциальное использование</h3>
          <div className="use-cases">
            <div className="use-case">
              <h4>1. Каталог стартапов</h4>
              <p>Создать каталог успешных стартапов в выбранной категории с фильтрацией по технологиям, финансированию, местоположению</p>
            </div>
            <div className="use-case">
              <h4>2. Анализ навыков</h4>
              <p>Через вакансии понять, какие навыки и технологии нужны для успешного стартапа в этой сфере</p>
            </div>
            <div className="use-case">
              <h4>3. Поиск инвесторов</h4>
              <p>Найти инвесторов, которые финансируют похожие проекты - потенциальные источники финансирования</p>
            </div>
            <div className="use-case">
              <h4>4. Тренды рынка</h4>
              <p>Проанализировать, какие категории стартапов сейчас привлекают больше инвестиций</p>
            </div>
          </div>
        </section>

        <section className="api-section">
          <h3>📋 Данные (если API доступен)</h3>
          <ul className="data-list">
            <li>✅ Профили стартапов</li>
            <li>✅ Описание и категории</li>
            <li>✅ Финансирование и раунды</li>
            <li>✅ Инвесторы и фонды</li>
            <li>✅ Вакансии и требования</li>
            <li>✅ Технологический стек</li>
            <li>✅ Команда и основатели</li>
            <li>✅ Локация стартапа</li>
          </ul>
        </section>

        <section className="api-section">
          <h3>🔧 Технические детали</h3>
          <div className="tech-info">
            <p><strong>Статус:</strong> ❌ API v1 устарел</p>
            <p><strong>Альтернатива:</strong> Требуется поиск нового API или альтернативного источника данных</p>
            <p><strong>Рекомендация:</strong> Рассмотреть интеграцию с другими платформами стартапов</p>
          </div>
        </section>
      </div>
    </div>
  );
}

export default AngelListAPIPage;


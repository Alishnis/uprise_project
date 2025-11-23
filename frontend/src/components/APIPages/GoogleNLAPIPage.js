import React from 'react';
import { Link } from 'react-router-dom';
import './APIPages.css';

function GoogleNLAPIPage() {
  return (
    <div className="api-page">
      <div className="api-nav">
        <Link to="/api" className="back-link">← Назад к списку API</Link>
        <Link to="/" className="back-link">🏠 На главную</Link>
      </div>
      <div className="api-header">
        <h2>🤖 Google Cloud Natural Language API</h2>
        <p className="api-subtitle">Анализ и классификация текстов</p>
      </div>

      <div className="api-content">
        <section className="api-section">
          <h3>🎯 Возможности для нашего проекта</h3>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🏷️</div>
              <h4>Автоматическая категоризация</h4>
              <p>Анализировать описание бизнеса и автоматически определять его категорию из Google Places типов</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📝</div>
              <h4>Извлечение сущностей</h4>
              <p>Находить ключевые слова, названия компаний, места, даты из описания бизнес-идеи</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">😊</div>
              <h4>Анализ тональности</h4>
              <p>Анализировать отзывы конкурентов, понимать настроение клиентов на рынке</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔍</div>
              <h4>Классификация контента</h4>
              <p>Категоризировать посты Reddit, комментарии, описания для лучшего понимания рынка</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💬</div>
              <h4>Анализ обсуждений</h4>
              <p>Обрабатывать тексты из Reddit, находить ключевые темы и проблемы в отрасли</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h4>Структурирование данных</h4>
              <p>Превращать неструктурированные тексты в структурированные данные для анализа</p>
            </div>
          </div>
        </section>

        <section className="api-section">
          <h3>💡 Примеры использования</h3>
          <div className="use-cases">
            <div className="use-case">
              <h4>1. Умный поиск категории</h4>
              <p>Пользователь вводит "хочу открыть место где люди пьют кофе и работают" → 
              система определяет категорию "cafe" или "co-working space"</p>
            </div>
            <div className="use-case">
              <h4>2. Анализ отзывов конкурентов</h4>
              <p>Автоматически анализировать отзывы о конкурентах, находить общие проблемы и возможности</p>
            </div>
            <div className="use-case">
              <h4>3. Поиск ключевых тем</h4>
              <p>Из обсуждений Reddit извлекать главные темы и проблемы, которые волнуют предпринимателей</p>
            </div>
            <div className="use-case">
              <h4>4. Улучшение поиска</h4>
              <p>Если пользователь ввел свободный текст вместо выбора категории, 
              автоматически определить наиболее подходящую категорию</p>
            </div>
          </div>
        </section>

        <section className="api-section">
          <h3>📋 Доступные функции</h3>
          <ul className="data-list">
            <li>✅ Классификация текста (700+ категорий)</li>
            <li>✅ Извлечение сущностей (люди, места, организации, даты)</li>
            <li>✅ Анализ тональности (положительная/отрицательная/нейтральная)</li>
            <li>✅ Анализ синтаксиса</li>
            <li>✅ Классификация контента</li>
            <li>✅ Определение языка</li>
            <li>✅ Извлечение ключевых фраз</li>
          </ul>
        </section>

        <section className="api-section">
          <h3>🔧 Технические детали</h3>
          <div className="tech-info">
            <p><strong>API:</strong> Google Cloud Natural Language API</p>
            <p><strong>Языки:</strong> Множество языков, включая русский</p>
            <p><strong>Цена:</strong> Бесплатный уровень: 5,000 единиц/месяц</p>
            <p><strong>Метод:</strong> REST API</p>
            <p><strong>Формат:</strong> JSON</p>
          </div>
        </section>

        <section className="api-section">
          <h3>🚀 Интеграция в проект</h3>
          <div className="integration-info">
            <p><strong>Текущий статус:</strong> Не интегрирован</p>
            <p><strong>Потенциал использования:</strong></p>
            <ul>
              <li>Улучшить поле "тип бизнеса" - добавить возможность ввода текста с автоматическим определением категории</li>
              <li>Анализировать описания конкурентов из Google Places</li>
              <li>Обрабатывать посты Reddit для извлечения ключевых тем</li>
              <li>Анализировать тональность отзывов о конкурентах</li>
              <li>Создать интеллектуальные рекомендации на основе анализа текстов</li>
            </ul>
            <p className="improvement-note">
              💡 <strong>Пример:</strong> Когда пользователь вводит "кафе с быстрым обслуживанием", 
              система может автоматически определить категорию "fast food" или "cafe" и найти соответствующих конкурентов.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

export default GoogleNLAPIPage;


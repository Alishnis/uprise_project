import React from 'react';
import { Link } from 'react-router-dom';
import './APIPages.css';

function WatsonNLUPage() {
  return (
    <div className="api-page">
      <div className="api-nav">
        <Link to="/api" className="back-link">← Назад к списку API</Link>
        <Link to="/" className="back-link">🏠 На главную</Link>
      </div>
      <div className="api-header">
        <h2>🧠 IBM Watson Natural Language Understanding</h2>
        <p className="api-subtitle">Глубокий анализ текстов и данных</p>
      </div>

      <div className="api-content">
        <section className="api-section">
          <h3>🎯 Возможности для нашего проекта</h3>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h4>Точная классификация</h4>
              <p>Определять категорию бизнеса с высокой точностью на основе описания идеи</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔑</div>
              <h4>Ключевые концепции</h4>
              <p>Извлекать ключевые концепции и идеи из описания бизнеса для лучшего понимания</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">😐</div>
              <h4>Эмоции и тональность</h4>
              <p>Анализировать эмоции в текстах (радость, страх, гнев) - понять настроение рынка</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📄</div>
              <h4>Категории документов</h4>
              <p>Классифицировать документы, статьи, посты по категориям бизнеса</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔗</div>
              <h4>Семантические роли</h4>
              <p>Понимать отношения между сущностями в тексте (кто, что, где, когда)</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🌐</div>
              <h4>Многоязычность</h4>
              <p>Поддержка множества языков, включая русский и казахский</p>
            </div>
          </div>
        </section>

        <section className="api-section">
          <h3>💡 Примеры использования</h3>
          <div className="use-cases">
            <div className="use-case">
              <h4>1. Умная категоризация</h4>
              <p>Пользователь пишет: "Хочу открыть место где люди могут работать и есть здоровую еду" → 
              система определяет: "co-working space" + "healthy food restaurant"</p>
            </div>
            <div className="use-case">
              <h4>2. Анализ рыночных настроений</h4>
              <p>Анализировать эмоции в обсуждениях Reddit - понять, какие проблемы больше всего волнуют предпринимателей</p>
            </div>
            <div className="use-case">
              <h4>3. Извлечение требований</h4>
              <p>Из описания бизнес-идеи извлекать ключевые требования: местоположение, размер, целевая аудитория</p>
            </div>
            <div className="use-case">
              <h4>4. Сравнение концепций</h4>
              <p>Сравнить описание идеи пользователя с описаниями успешных стартапов, найти сходства</p>
            </div>
          </div>
        </section>

        <section className="api-section">
          <h3>📋 Доступные функции</h3>
          <ul className="data-list">
            <li>✅ Классификация текста по категориям</li>
            <li>✅ Извлечение ключевых концепций</li>
            <li>✅ Анализ эмоций (радость, страх, гнев, грусть)</li>
            <li>✅ Анализ тональности</li>
            <li>✅ Извлечение сущностей</li>
            <li>✅ Анализ ключевых слов</li>
            <li>✅ Семантические роли</li>
            <li>✅ Категоризация контента</li>
            <li>✅ Метаданные документа</li>
          </ul>
        </section>

        <section className="api-section">
          <h3>🔧 Технические детали</h3>
          <div className="tech-info">
            <p><strong>Провайдер:</strong> IBM Cloud</p>
            <p><strong>API:</strong> Natural Language Understanding</p>
            <p><strong>Языки:</strong> Множество языков, включая русский</p>
            <p><strong>Цена:</strong> Платный (есть бесплатный пробный период)</p>
            <p><strong>Метод:</strong> REST API</p>
          </div>
        </section>

        <section className="api-section">
          <h3>🚀 Интеграция в проект</h3>
          <div className="integration-info">
            <p><strong>Текущий статус:</strong> Не интегрирован</p>
            <p><strong>Потенциал использования:</strong></p>
            <ul>
              <li>Создать поле "Опишите вашу бизнес-идею" с автоматическим определением категории</li>
              <li>Анализировать эмоции в обсуждениях Reddit - создать "настроение рынка"</li>
              <li>Извлекать ключевые концепции из описаний стартапов для лучшего поиска</li>
              <li>Анализировать требования пользователя и подбирать подходящие локации</li>
            </ul>
            <p className="improvement-note">
              💡 <strong>Пример:</strong> Пользователь описывает идею текстом → Watson анализирует → 
              система предлагает 3 наиболее подходящие категории бизнеса и ищет конкурентов.
            </p>
          </div>
        </section>

        <section className="api-section">
          <h3>🆚 Сравнение с Google NL API</h3>
          <div className="comparison">
            <p><strong>Watson преимущества:</strong></p>
            <ul>
              <li>Более глубокий анализ эмоций</li>
              <li>Извлечение концепций (не только сущностей)</li>
              <li>Семантические роли</li>
            </ul>
            <p><strong>Google NL преимущества:</strong></p>
            <ul>
              <li>Бесплатный уровень больше</li>
              <li>Лучшая интеграция с Google Cloud</li>
              <li>Более простое использование</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}

export default WatsonNLUPage;


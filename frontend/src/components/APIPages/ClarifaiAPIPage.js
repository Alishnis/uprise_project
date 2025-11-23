import React from 'react';
import { Link } from 'react-router-dom';
import './APIPages.css';

function ClarifaiAPIPage() {
  return (
    <div className="api-page">
      <div className="api-nav">
        <Link to="/api" className="back-link">← Назад к списку API</Link>
        <Link to="/" className="back-link">🏠 На главную</Link>
      </div>
      <div className="api-header">
        <h2>👁️ Clarifai API</h2>
        <p className="api-subtitle">Классификация текстов и изображений</p>
      </div>

      <div className="api-content">
        <section className="api-section">
          <h3>🎯 Возможности для нашего проекта</h3>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🖼️</div>
              <h4>Анализ изображений</h4>
              <p>Анализировать фото конкурентов из Instagram, Google Maps - понять визуальный стиль и концепцию</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📝</div>
              <h4>Классификация текста</h4>
              <p>Категоризировать описания бизнеса по категориям и тегам</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎨</div>
              <h4>Визуальный стиль</h4>
              <p>Определять стиль интерьера, дизайн заведения по фотографиям</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🍔</div>
              <h4>Распознавание объектов</h4>
              <p>В фотографиях конкурентов находить ключевые элементы: меню, интерьер, блюда</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h4>Анализ клиентов</h4>
              <p>Определять целевую аудиторию по фотографиям (возраст, стиль, предпочтения)</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏷️</div>
              <h4>Теги и категории</h4>
              <p>Автоматически генерировать теги для описания бизнеса на основе изображений</p>
            </div>
          </div>
        </section>

        <section className="api-section">
          <h3>💡 Примеры использования</h3>
          <div className="use-cases">
            <div className="use-case">
              <h4>1. Визуальный анализ конкурентов</h4>
              <p>Анализировать фотографии конкурентов из Instagram/Google Maps, 
              определять визуальный стиль, концепцию, целевую аудиторию</p>
            </div>
            <div className="use-case">
              <h4>2. Категоризация по фото</h4>
              <p>Если пользователь загрузит фото похожего заведения, система определит категорию бизнеса</p>
            </div>
            <div className="use-case">
              <h4>3. Анализ трендов</h4>
              <p>По фотографиям конкурентов определить визуальные тренды в индустрии</p>
            </div>
            <div className="use-case">
              <h4>4. Оценка уровня заведения</h4>
              <p>По качеству фотографий, интерьеру определить уровень заведения (премиум, средний, бюджетный)</p>
            </div>
          </div>
        </section>

        <section className="api-section">
          <h3>📋 Доступные функции</h3>
          <ul className="data-list">
            <li>✅ Классификация изображений</li>
            <li>✅ Распознавание объектов</li>
            <li>✅ Определение концепций</li>
            <li>✅ Анализ цветов и стиля</li>
            <li>✅ Распознавание текста в изображениях (OCR)</li>
            <li>✅ Детекция лиц</li>
            <li>✅ Анализ эмоций</li>
            <li>✅ Классификация текста</li>
            <li>✅ Извлечение ключевых слов</li>
          </ul>
        </section>

        <section className="api-section">
          <h3>🔧 Технические детали</h3>
          <div className="tech-info">
            <p><strong>API:</strong> Clarifai API</p>
            <p><strong>Фокус:</strong> Компьютерное зрение и NLP</p>
            <p><strong>Модели:</strong> Множество готовых моделей для разных задач</p>
            <p><strong>Цена:</strong> Бесплатный уровень: 1,000 запросов/месяц</p>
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
              <li>Добавить секцию "Визуальный анализ конкурентов" - анализ фото из Instagram</li>
              <li>Позволить пользователю загрузить фото для определения категории бизнеса</li>
              <li>Анализировать фотографии конкурентов для понимания их концепции</li>
              <li>Создать "галерею трендов" - визуальные тренды в отрасли</li>
              <li>Определять уровень заведений по качеству фотографий</li>
            </ul>
            <p className="improvement-note">
              💡 <strong>Пример:</strong> Система анализирует фото конкурентов из Instagram → 
              определяет что большинство используют минималистичный дизайн и натуральные цвета → 
              показывает это как визуальный тренд в секции конкурентов.
            </p>
          </div>
        </section>

        <section className="api-section">
          <h3>🎨 Уникальные возможности</h3>
          <div className="unique-features">
            <p>Clarifai - единственный API в списке, который работает с <strong>изображениями</strong>:</p>
            <ul>
              <li>Анализ визуального контента конкурентов</li>
              <li>Определение стиля и концепции по фото</li>
              <li>Распознавание объектов в интерьере</li>
              <li>Анализ целевой аудитории по фотографиям</li>
            </ul>
            <p>Это открывает совершенно новые возможности для анализа бизнеса!</p>
          </div>
        </section>
      </div>
    </div>
  );
}

export default ClarifaiAPIPage;


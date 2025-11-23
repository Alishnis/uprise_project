import React from 'react';
import { Link } from 'react-router-dom';
import './APIPages.css';

function CrunchbaseAPIPage() {
  return (
    <div className="api-page">
      <div className="api-nav">
        <Link to="/api" className="back-link">← Назад к списку API</Link>
        <Link to="/" className="back-link">🏠 На главную</Link>
      </div>
      <div className="api-header">
        <h2>📊 Crunchbase API</h2>
        <p className="api-subtitle">Данные о стартапах, инвестициях и компаниях</p>
      </div>

      <div className="api-content">
        <section className="api-section">
          <h3>🎯 Возможности для нашего проекта</h3>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🔍</div>
              <h4>Поиск успешных стартапов</h4>
              <p>Найти примеры успешных стартапов в выбранной категории бизнеса для вдохновения и анализа бизнес-модели</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h4>Анализ инвестиций</h4>
              <p>Узнать, сколько инвестиций привлекают похожие стартапы, какие раунды финансирования проходят</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🌍</div>
              <h4>Географический анализ</h4>
              <p>Найти стартапы в конкретном регионе или городе, понять рынок в выбранной локации</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📈</div>
              <h4>Стадии развития</h4>
              <p>Увидеть на каких стадиях находятся похожие стартапы (seed, Series A, IPO и т.д.)</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h4>Команда и сотрудники</h4>
              <p>Информация о размере команды, опыте основателей и ключевых сотрудниках</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏆</div>
              <h4>Рейтинги и достижения</h4>
              <p>Рейтинги стартапов, награды, признание индустрии</p>
            </div>
          </div>
        </section>

        <section className="api-section">
          <h3>💡 Примеры использования</h3>
          <div className="use-cases">
            <div className="use-case">
              <h4>1. Бенчмаркинг</h4>
              <p>Найти топ-10 стартапов в категории "ресторанное приложение" и проанализировать их финансирование и модель роста</p>
            </div>
            <div className="use-case">
              <h4>2. Анализ рынка</h4>
              <p>Определить, сколько стартапов в выбранной категории уже существует в регионе, какой объем инвестиций привлечен</p>
            </div>
            <div className="use-case">
              <h4>3. Поиск конкурентов</h4>
              <p>Найти стартапы, которые работают в той же сфере, но в других регионах - потенциальные конкуренты при масштабировании</p>
            </div>
          </div>
        </section>

        <section className="api-section">
          <h3>📋 Доступные данные</h3>
          <ul className="data-list">
            <li>✅ Название и описание компании</li>
            <li>✅ Категория и теги бизнеса</li>
            <li>✅ Местоположение (страна, город)</li>
            <li>✅ Общий объем финансирования</li>
            <li>✅ Раунды инвестиций и даты</li>
            <li>✅ Инвесторы и фонды</li>
            <li>✅ Количество сотрудников</li>
            <li>✅ Стадия развития</li>
            <li>✅ Основатели и ключевые люди</li>
            <li>✅ Сайт и социальные сети</li>
            <li>✅ Приобретения и выходы</li>
          </ul>
        </section>

        <section className="api-section">
          <h3>🔧 Технические детали</h3>
          <div className="tech-info">
            <p><strong>API версия:</strong> Crunchbase Basic API v3.1</p>
            <p><strong>Метод:</strong> REST API</p>
            <p><strong>Формат ответа:</strong> JSON</p>
            <p><strong>Аутентификация:</strong> API Key</p>
            <p><strong>Лимиты:</strong> Зависит от тарифа (может быть платно для полного доступа)</p>
          </div>
        </section>

        <section className="api-section">
          <h3>🚀 Интеграция в проект</h3>
          <div className="integration-info">
            <p>В текущей версии проекта Crunchbase API уже интегрирован:</p>
            <ul>
              <li>Поиск стартапов по ключевому слову (тип бизнеса)</li>
              <li>Отображение информации о финансировании</li>
              <li>Показ местоположения стартапов</li>
            </ul>
            <p className="improvement-note">
              💡 <strong>Потенциал улучшения:</strong> Добавить фильтрацию по географии, стадиям развития, 
              объему инвестиций. Создать графики динамики финансирования.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

export default CrunchbaseAPIPage;


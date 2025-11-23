import React from 'react';
import { Link } from 'react-router-dom';
import './APIPages.css';

function StartupGenomeAPIPage() {
  return (
    <div className="api-page">
      <div className="api-nav">
        <Link to="/api" className="back-link">← Назад к списку API</Link>
        <Link to="/" className="back-link">🏠 На главную</Link>
      </div>
      <div className="api-header">
        <h2>🌍 Startup Genome API</h2>
        <p className="api-subtitle">Глобальная база данных стартапов</p>
      </div>

      <div className="api-content">
        <section className="api-section">
          <h3>🎯 Возможности для нашего проекта</h3>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🌐</div>
              <h4>Глобальный охват</h4>
              <p>База данных стартапов со всего мира - найти примеры из любых стран и регионов</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h4>Экосистемы</h4>
              <p>Информация о стартап-экосистемах в разных городах - понять, где лучше открывать бизнес</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏆</div>
              <h4>Рейтинги</h4>
              <p>Рейтинги стартап-экосистем, лучшие практики успешных регионов</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📈</div>
              <h4>Метрики роста</h4>
              <p>Данные о росте стартапов, скорости развития экосистем</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔬</div>
              <h4>Исследования</h4>
              <p>Глубокие исследования стартап-среды, факторы успеха</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h4>Сектора и ниши</h4>
              <p>Детальная категоризация по секторам экономики и нишам</p>
            </div>
          </div>
        </section>

        <section className="api-section">
          <h3>💡 Примеры использования</h3>
          <div className="use-cases">
            <div className="use-case">
              <h4>1. Сравнение экосистем</h4>
              <p>Сравнить стартап-экосистему выбранного города с другими городами. Узнать, насколько развит рынок</p>
            </div>
            <div className="use-case">
              <h4>2. Поиск успешных примеров</h4>
              <p>Найти успешные стартапы в выбранной категории из разных стран - глобальные примеры для вдохновения</p>
            </div>
            <div className="use-case">
              <h4>3. Анализ потенциала региона</h4>
              <p>Оценить потенциал региона для стартапа на основе данных о развитии экосистемы</p>
            </div>
            <div className="use-case">
              <h4>4. Тренды и прогнозы</h4>
              <p>Понять глобальные тренды в стартап-сфере, прогнозы развития рынка</p>
            </div>
          </div>
        </section>

        <section className="api-section">
          <h3>📋 Доступные данные</h3>
          <ul className="data-list">
            <li>✅ Профили стартапов по всему миру</li>
            <li>✅ Рейтинги стартап-экосистем</li>
            <li>✅ Метрики развития экосистем</li>
            <li>✅ Сектора и категории бизнеса</li>
            <li>✅ Географические данные</li>
            <li>✅ Исследования и отчеты</li>
            <li>✅ Факторы успеха экосистем</li>
            <li>✅ Сравнительный анализ регионов</li>
          </ul>
        </section>

        <section className="api-section">
          <h3>🔧 Технические детали</h3>
          <div className="tech-info">
            <p><strong>Статус:</strong> ⚠️ Требуется проверка доступности API</p>
            <p><strong>Источник:</strong> Startup Genome - глобальная исследовательская организация</p>
            <p><strong>Рекомендация:</strong> Проверить актуальность API и документацию на startupgenome.com</p>
          </div>
        </section>

        <section className="api-section">
          <h3>🚀 Потенциал интеграции</h3>
          <div className="integration-info">
            <p>Startup Genome API может значительно расширить функционал проекта:</p>
            <ul>
              <li>Добавить оценку потенциала региона (не только конкурентов, но и всей экосистемы)</li>
              <li>Показать рейтинг города в глобальном контексте</li>
              <li>Сравнить выбранную локацию с лучшими стартап-экосистемами мира</li>
              <li>Предоставить глобальные примеры успешных стартапов</li>
            </ul>
            <p className="improvement-note">
              💡 <strong>Идея:</strong> Добавить секцию "Экосистема региона" с данными о развитии стартап-среды 
              в выбранном городе на основе данных Startup Genome.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

export default StartupGenomeAPIPage;


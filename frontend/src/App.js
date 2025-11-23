import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './App.css';
import BusinessForm from './components/BusinessForm';
import ResultsDisplay from './components/ResultsDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import { ReactComponent as Logo } from './assets/logo-extra-long.svg';

function App() {
  const [analysisData, setAnalysisData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAnalyze = async (formData) => {
    setLoading(true);
    setError(null);
    setAnalysisData(null);

    try {
      const response = await fetch('http://localhost:5001/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Ошибка при получении данных');
      }

      const data = await response.json();
      setAnalysisData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <div className="header-content">
          <div className="brand">
            <Logo className="site-logo" aria-label="UprisePro" />
            <p className="tagline">Платформа для анализа открытия бизнеса</p>
          </div>
          <Link to="/api" className="api-nav-link">
            📚 API Документация
          </Link>
        </div>
      </header>

      <main className="App-main">
        <BusinessForm onAnalyze={handleAnalyze} disabled={loading} />
        
        {loading && <LoadingSpinner />}
        
        {error && (
          <div className="error-message">
            <p>❌ {error}</p>
            <p className="error-hint">
              Убедитесь, что backend запущен на http://localhost:5001
            </p>
          </div>
        )}
        
        {analysisData && <ResultsDisplay data={analysisData} />}
      </main>
    </div>
  );
}

export default App;


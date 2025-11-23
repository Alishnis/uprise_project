import React from 'react';
import './LoadingSpinner.css';

function LoadingSpinner() {
  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p>Анализируем данные...</p>
    </div>
  );
}

export default LoadingSpinner;


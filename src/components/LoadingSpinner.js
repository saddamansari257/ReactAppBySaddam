import React from 'react';
import '../styles/App.css';

const LoadingSpinner = () => {
  return (
    <div className="loading-spinner">
      <div className="spinner"></div>
      <p>Loading repositories...</p>
    </div>
  );
};

export default LoadingSpinner;
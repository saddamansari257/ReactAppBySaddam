import React from 'react';
import '../styles/App.css';

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="error-message">
      <h3>Error Loading Data</h3>
      <p>{message}</p>
      <button onClick={onRetry} className="retry-button">
        Try Again
      </button>
    </div>
  );
};

export default ErrorMessage;
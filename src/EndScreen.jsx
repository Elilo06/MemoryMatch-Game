import React from 'react';
import './EndScreen.css';

function EndScreen({ outcome, onGoHome, onRetry }) {
  const isSuccess = outcome === "success";
  
  return (
    <div className="end-screen-container">
      <img src="/images/Logo.png" alt="Logo" className="end-screen-logo" />
      <div className="end-screen-columns">
        <div className="end-column end-column-left">
          <h1 className="end-screen-title">
            {isSuccess ? "You did it!" : "Time's Up!"}
          </h1>
          {!isSuccess && (
            <img src="/images/clock-icon.png" alt="Clock icon" className="end-screen-icon" />
          )}
          {isSuccess && (
            <img src="/images/success-icon.webp" alt="Gold medal icon" className="end-screen-icon" />
          )}
        </div>
        <div className="end-column end-column-right">
          <div className="end-screen-buttons">
            <button className="end-screen-button home-btn-end" onClick={onGoHome}>
              <img src="/images/home-icon.png" alt="Cartoon House" className="btn-icon" />
              Home
            </button>
            <button className="end-screen-button retry-btn-end" onClick={onRetry}>
              <img src="/images/retry-icon.png" alt="Retry arrow" className="btn-icon" />
              Retry
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EndScreen;

import React from 'react';

export default function Home({ onStart, coins }) {
  return (
    <div className="home-container">
      <div className="game-header">
        <h1 className="game-title">Quiz Master</h1>
        <div className="coin-display">
          <span className="coin-icon">🪙</span>
          <span className="coin-amount">{coins}</span>
        </div>
      </div>

      <div className="home-content">
        <div className="logo-section">
          <div className="game-icon">❓</div>
          <h2 className="subtitle">True or False Challenge</h2>
        </div>

        <div className="info-cards">
          <div className="info-card">
            <span className="info-icon">🌍</span>
            <h3>Earth Facts</h3>
            <p>Test your knowledge about our amazing planet</p>
          </div>
          <div className="info-card">
            <span className="info-icon">💻</span>
            <h3>JavaScript</h3>
            <p>Master programming concepts</p>
          </div>
        </div>

        <div className="features">
          <div className="feature">
            <span className="feature-emoji">📈</span>
            <p>5 Challenging Levels</p>
          </div>
          <div className="feature">
            <span className="feature-emoji">🏆</span>
            <p>Earn Coins & Rewards</p>
          </div>
          <div className="feature">
            <span className="feature-emoji">⚡</span>
            <p>Smooth Animations</p>
          </div>
        </div>

        <button className="btn-primary" onClick={onStart}>
          Start Playing
        </button>
      </div>
    </div>
  );
}

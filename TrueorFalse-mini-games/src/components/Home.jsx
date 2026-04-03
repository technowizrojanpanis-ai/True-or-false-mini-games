import React from 'react';
import { CodeIcon, CoinIcon, GlobeIcon, LevelsIcon, QuizIcon, SparkIcon, TrophyIcon } from './Icons';

export default function Home({ onStart, onDashboard, onSwitchPlayer, coins, playerName }) {
  return (
    <div className="home-container">
      <div className="game-header">
        <div>
          <h1 className="game-title">Quiz Master</h1>
          <p className="active-player">Player: {playerName}</p>
        </div>
        <div className="coin-display">
          <CoinIcon className="coin-icon" />
          <span className="coin-amount">{coins}</span>
        </div>
      </div>

      <div className="home-content">
        <div className="logo-section">
          <div className="game-icon">
            <QuizIcon className="hero-icon" />
          </div>
          <h2 className="subtitle">True or False Challenge</h2>
        </div>

        <div className="info-cards">
          <div className="info-card">
            <GlobeIcon className="info-icon" />
            <h3>Earth Facts</h3>
            <p>Test your knowledge about our amazing planet</p>
          </div>
          <div className="info-card">
            <CodeIcon className="info-icon" />
            <h3>JavaScript</h3>
            <p>Master programming concepts</p>
          </div>
        </div>

        <div className="features">
          <div className="feature">
            <LevelsIcon className="feature-emoji" />
            <p>5 Challenging Levels</p>
          </div>
          <div className="feature">
            <TrophyIcon className="feature-emoji" />
            <p>Earn Coins & Rewards</p>
          </div>
          <div className="feature">
            <SparkIcon className="feature-emoji" />
            <p>Smooth Animations</p>
          </div>
        </div>

        <button className="btn-primary" onClick={onStart}>
          Start Playing
        </button>
        <button className="btn-secondary" onClick={onDashboard}>
          View Dashboard
        </button>
        <button className="btn-back switch-player-btn" onClick={onSwitchPlayer}>
          Switch Player
        </button>
      </div>
    </div>
  );
}

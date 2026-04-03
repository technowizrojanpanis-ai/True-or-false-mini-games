import React from 'react';
import { CheckIcon, CodeIcon, CoinIcon, GlobeIcon, TrophyIcon, XIcon } from './Icons';

export default function Results({ score, total, coinsEarned, category, level, answeredQuestions, onPlayAgain, onBackHome, coins }) {
  const percentage = Math.round((score / total) * 100);
  const isPass = score >= total * 0.6;

  const categoryInfo = {
    earthFacts: { name: 'Earth Facts', icon: GlobeIcon },
    javascript: { name: 'JavaScript', icon: CodeIcon },
  };

  const info = categoryInfo[category];

  return (
    <div className="results-container">
      <div className="results-header">
        <h2><info.icon className="inline-icon" /> {info.name} - Level {level}</h2>
        <div className="coin-badge"><CoinIcon className="inline-icon" /> {coins}</div>
      </div>

      <div className="results-card">
        <div className={`results-emoji ${isPass ? 'pass' : 'fail'}`}>
          {isPass ? <TrophyIcon className="result-icon" /> : <XIcon className="result-icon" />}
        </div>

        <h3 className={`results-title ${isPass ? 'pass' : 'fail'}`}>
          {isPass ? 'Excellent Performance!' : 'Good Try!'}
        </h3>

        <div className="score-circle">
          <div className="score-percentage">{percentage}%</div>
          <div className="score-text">{score}/{total}</div>
        </div>

        <div className="results-stats">
          <div className="stat">
            <span className="stat-label">Correct</span>
            <span className="stat-value correct">{score}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Incorrect</span>
            <span className="stat-value incorrect">{total - score}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Earned</span>
            <span className="stat-value coins"><CoinIcon className="inline-icon" /> +{coinsEarned}</span>
          </div>
        </div>

        {isPass && (
          <div className="achievement-badge">
            <TrophyIcon className="inline-icon" /> Level {level} Completed!
          </div>
        )}

        <div className="review-section">
          <h4>Question Review</h4>
          <div className="review-list">
            {answeredQuestions.map((q, idx) => (
              <div key={idx} className={`review-item ${q.isCorrect ? 'correct' : 'incorrect'}`}>
                <div className="review-icon">
                  {q.isCorrect ? <CheckIcon className="inline-icon" /> : <XIcon className="inline-icon" />}
                </div>
                <div className="review-content">
                  <p className="review-question">{q.question}</p>
                  <p className="review-answer">
                    Your answer: <strong>{String(q.userAnswer)}</strong>
                    {!q.isCorrect && (
                      <> | Correct: <strong>{String(q.correctAnswer)}</strong></>
                    )}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="results-buttons">
        <button className="btn-secondary" onClick={onBackHome}>
          Back to Home
        </button>
        {isPass && (
          <button className="btn-primary" onClick={onPlayAgain}>
            Try Next Level
          </button>
        )}
        {!isPass && (
          <button className="btn-primary" onClick={onPlayAgain}>
            Try Again
          </button>
        )}
      </div>
    </div>
  );
}

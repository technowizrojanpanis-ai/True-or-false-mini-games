import React from 'react';
import { levelConfig } from '../data/questions';

export default function CategoryLevels({ category, onSelectLevel, onBack, unlockedLevels, coins }) {
  const categoryInfo = {
    earthFacts: { name: 'Earth Facts', icon: '🌍', color: '#00897b' },
    javascript: { name: 'JavaScript', icon: '💻', color: '#1a73e8' },
  };

  const info = categoryInfo[category];

  return (
    <div className="category-levels-container">
      <div className="levels-header">
        <button className="btn-back" onClick={onBack}>← Back</button>
        <h2>{info.icon} {info.name}</h2>
        <div className="coin-badge">🪙 {coins}</div>
      </div>

      <div className="levels-grid">
        {[1, 2, 3, 4, 5].map((level) => {
          const isUnlocked = unlockedLevels.includes(level);
          const reward = levelConfig[level].reward;
          const questions = levelConfig[level].questionCount;

          return (
            <div
              key={level}
              className={`level-card ${isUnlocked ? 'unlocked' : 'locked'}`}
              onClick={() => isUnlocked && onSelectLevel(level)}
              style={{
                backgroundColor: isUnlocked ? `${info.color}15` : '#f0f0f0',
                borderColor: isUnlocked ? info.color : '#ddd',
                cursor: isUnlocked ? 'pointer' : 'not-allowed',
              }}
            >
              <div className="level-number">Level {level}</div>
              <div className="level-icon" style={{ fontSize: `${24 + level * 4}px` }}>
                {level === 1 ? '🌱' : level === 2 ? '🌿' : level === 3 ? '🌳' : level === 4 ? '🏔️' : '🚀'}
              </div>
              <div className="level-info">
                <p className="level-difficulty">
                  {level === 1 ? 'Easy' : level === 2 ? 'Normal' : level === 3 ? 'Hard' : level === 4 ? 'Expert' : 'Master'}
                </p>
                <p className="level-questions">{questions} Questions</p>
                <p className="level-reward">+{reward} 🪙</p>
              </div>
              {!isUnlocked && <div className="lock-badge">🔒</div>}
            </div>
          );
        })}
      </div>

      <div className="level-info-box">
        <p>💡 Complete a level to unlock the next one</p>
      </div>
    </div>
  );
}

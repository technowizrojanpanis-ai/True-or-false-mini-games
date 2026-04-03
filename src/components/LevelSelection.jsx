import React from 'react';
import { BackIcon, CodeIcon, CoinIcon, GlobeIcon } from './Icons';

export default function LevelSelection({ onSelectCategory, onBack, coins }) {
  const categories = [
    { id: 'earthFacts', name: 'Earth Facts', icon: GlobeIcon, color: '#00897b' },
    { id: 'javascript', name: 'JavaScript', icon: CodeIcon, color: '#1a73e8' },
  ];

  return (
    <div className="level-selection-container">
      <div className="selection-header">
        <button className="btn-back back-btn" onClick={onBack}><BackIcon className="inline-icon" /> Back</button>
        <h2>Select Category</h2>
        <div className="coin-badge"><CoinIcon className="inline-icon" /> {coins}</div>
      </div>

      <div className="categories-grid">
        {categories.map((category) => (
          <div
            key={category.id}
            className="category-card"
            style={{ borderTopColor: category.color }}
          >
            <div className="category-icon"><category.icon className="category-svg" /></div>
            <h3>{category.name}</h3>
            <p>5 Levels to Master</p>
            <button
              className="btn-select"
              onClick={() => onSelectCategory(category.id)}
              style={{ backgroundColor: category.color }}
            >
              Choose
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

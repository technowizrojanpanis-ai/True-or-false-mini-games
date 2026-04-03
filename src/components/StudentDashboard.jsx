import React from 'react';

const StudentDashboard = ({ player, onStartGame, onSwitchPlayer }) => {
  const games = Object.entries(player.games ?? {});

  return (
    <div className="dashboard-container">
      <div className="dashboard-actions">
        <button className="btn-back switch-player-btn" onClick={onSwitchPlayer}>
          Switch Player
        </button>
      </div>

      <h1>Welcome, {player.name}!</h1>
      <p>Your progress is saved automatically on this device.</p>

      <div className="player-summary">
        <div className="summary-card">
          <span className="summary-label">Coins</span>
          <strong>{player.coins ?? 0}</strong>
        </div>
        <div className="summary-card">
          <span className="summary-label">Games Played</span>
          <strong>{games.length}</strong>
        </div>
      </div>

      <h2>Your Games</h2>
      <div className="games-grid">
        {games.length > 0 ? (
          games.map(([gameKey, progress]) => (
            <div key={gameKey} className="game-card">
              <h3>{gameKey.replace('-', ' ').toUpperCase()}</h3>
              <p>Level: {progress.level}</p>
              <p>Score: {progress.score}</p>
              <p>Coins: {progress.coins}</p>
              {progress.completedAt && <p>Last played: {new Date(progress.completedAt).toLocaleDateString()}</p>}
              <button className="btn-primary" onClick={() => gameKey === 'quiz-true-false' && onStartGame()}>
                Continue Game
              </button>
            </div>
          ))
        ) : (
          <div className="game-card empty-state-card">
            <h3>No progress yet</h3>
            <p>Start your first quiz and we&apos;ll save everything under this username.</p>
            <button className="btn-primary" onClick={onStartGame}>
              Start First Game
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;

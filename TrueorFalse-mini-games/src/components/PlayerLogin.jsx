import React, { useState } from 'react';

export default function PlayerLogin({ onSubmit }) {
  const [name, setName] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedName = name.trim();
    if (!trimmedName) return;

    onSubmit(trimmedName);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <p className="login-eyebrow">Welcome Back</p>
        <h1 className="login-title">Enter your username</h1>
        <p className="login-text">We&apos;ll restore your quiz progress if you&apos;ve played here before.</p>

        <form className="login-form" onSubmit={handleSubmit}>
          <label htmlFor="player-name" className="student-picker-label">
            Username
          </label>
          <input
            id="player-name"
            className="player-input"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Type your name"
            autoComplete="username"
          />

          <button className="btn-primary login-button" type="submit" disabled={!name.trim()}>
            Continue
          </button>
        </form>
      </div>
    </div>
  );
}

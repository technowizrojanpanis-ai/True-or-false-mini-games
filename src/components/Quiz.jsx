import React, { useState, useEffect } from 'react';
import { quizData, levelConfig } from '../data/questions';
import { generateCorrectSound, generateIncorrectSound } from '../utils/soundGenerator';

export default function Quiz({ category, level, onFinish, coins: initialCoins }) {
  const categoryData = quizData[category];
  const levelKey = `level${level}`;
  const allQuestions = categoryData[levelKey];
  
  // Shuffle and select questions for this level
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [correct, setCorrect] = useState(null);
  const [answeredQuestions, setAnsweredQuestions] = useState([]);
  const [coins, setCoins] = useState(initialCoins);
  const [hintUsed, setHintUsed] = useState(false);
  const [hintRevealed, setHintRevealed] = useState(false);
  const [tempCoins, setTempCoins] = useState(initialCoins);

  const HINT_COST = 10;

  useEffect(() => {
    const shuffled = [...allQuestions].sort(() => Math.random() - 0.5);
    const questionCount = levelConfig[level].questionCount;
    setQuestions(shuffled.slice(0, questionCount));
  }, [category, level]);

  const handleHint = () => {
    if (coins >= HINT_COST && !hintUsed) {
      setCoins(coins - HINT_COST);
      setTempCoins(coins - HINT_COST);
      setHintUsed(true);
      setHintRevealed(true);
    }
  };

  const handleAnswer = (answer) => {
    if (answered) return;

    const isCorrect = answer === questions[currentIndex].answer;
    setAnswered(true);
    setCorrect(isCorrect);
    
    // Play sound effect
    playSound(isCorrect ? 'correct' : 'incorrect');
    
    if (isCorrect) {
      setScore(score + 1);
    }
    
    setAnsweredQuestions([...answeredQuestions, {
      question: questions[currentIndex].question,
      userAnswer: answer,
      correctAnswer: questions[currentIndex].answer,
      isCorrect,
    }]);
  };

  const playSound = (type) => {
    if (type === 'correct') {
      generateCorrectSound();
    } else {
      generateIncorrectSound();
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setAnswered(false);
      setCorrect(null);
      setHintUsed(false);
      setHintRevealed(false);
    } else {
      const totalReward = Math.ceil((score / questions.length) * levelConfig[level].reward);
      const finalCoins = coins + totalReward;
      onFinish(score, questions.length, totalReward, answeredQuestions, finalCoins);
    }
  };

  if (questions.length === 0) {
    return <div className="loading">Loading questions...</div>;
  }

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <div className="quiz-info">
          <span className="level-badge">Level {level}</span>
          <span className="score-display">Score: {score}/{questions.length}</span>
        </div>
        <div className="coin-badge">🪙 {coins}</div>
      </div>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>

      <div className="question-counter">
        Question {currentIndex + 1} of {questions.length}
      </div>

      <div className={`quiz-card ${answered ? (correct ? 'correct' : 'incorrect') : ''}`}>
        <div className="question-text">
          {currentQuestion.question}
        </div>

        <div className="answer-buttons">
          <button
            className={`answer-btn true-btn ${answered ? (correct === true ? 'selected correct' : '') : ''}`}
            onClick={() => handleAnswer(true)}
            disabled={answered}
          >
            <span className="answer-label">True</span>
            <span className="answer-icon">✓</span>
          </button>

          <button
            className={`answer-btn false-btn ${answered ? (correct === false ? 'selected correct' : '') : ''}`}
            onClick={() => handleAnswer(false)}
            disabled={answered}
          >
            <span className="answer-label">False</span>
            <span className="answer-icon">✗</span>
          </button>
        </div>

        {!answered && (
          <button 
            className={`hint-btn ${hintUsed ? 'disabled' : ''} ${coins >= HINT_COST ? 'active' : 'insufficient'}`}
            onClick={handleHint}
            disabled={hintUsed || coins < HINT_COST}
            title={hintUsed ? 'Hint already used' : coins < HINT_COST ? `Need ${HINT_COST - coins} more coins` : `Use hint (-${HINT_COST} 🪙)`}
          >
            💡 {hintUsed ? 'Hint Used' : `Hint (${HINT_COST} 🪙)`}
          </button>
        )}

        {hintRevealed && (
          <div className="hint-message">
            <span className="hint-icon">💡</span>
            <p>The correct answer is: <strong>{currentQuestion.answer ? 'True' : 'False'}</strong></p>
            <p className="hint-cost">(-{HINT_COST} 🪙 deducted)</p>
          </div>
        )}

        {answered && (
          <div className={`answer-feedback ${correct ? 'correct' : 'incorrect'}`}>
            {correct ? (
              <>
                <span className="feedback-icon">🎉</span>
                <p>Correct! Well done!</p>
              </>
            ) : (
              <>
                <span className="feedback-icon">😅</span>
                <p>The correct answer is <strong>{currentQuestion.answer ? 'True' : 'False'}</strong></p>
              </>
            )}
          </div>
        )}

        {answered && (
          <button 
            className="btn-primary"
            onClick={handleNext}
          >
            {currentIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
          </button>
        )}
      </div>
    </div>
  );
}

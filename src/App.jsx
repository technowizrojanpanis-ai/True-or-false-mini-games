import { useState, useEffect } from 'react'
import './App.css'
import Home from './components/Home'
import LevelSelection from './components/LevelSelection'
import CategoryLevels from './components/CategoryLevels'
import Quiz from './components/Quiz'
import Results from './components/Results'

function App() {
  const [gameState, setGameState] = useState('home'); // home, category, levels, quiz, results
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [coins, setCoins] = useState(0);
  const [unlockedLevels, setUnlockedLevels] = useState({ earthFacts: [1], javascript: [1] });
  const [lastResults, setLastResults] = useState(null);

  // Load game progress from localStorage
  useEffect(() => {
    const savedCoins = localStorage.getItem('quizCoins');
    const savedUnlocked = localStorage.getItem('unlockedLevels');
    
    if (savedCoins) setCoins(parseInt(savedCoins));
    if (savedUnlocked) setUnlockedLevels(JSON.parse(savedUnlocked));
  }, []);

  // Save game progress to localStorage
  useEffect(() => {
    localStorage.setItem('quizCoins', coins);
  }, [coins]);

  useEffect(() => {
    localStorage.setItem('unlockedLevels', JSON.stringify(unlockedLevels));
  }, [unlockedLevels]);

  const handleStartGame = () => {
    setGameState('category');
  };

  const handleSelectCategory = (category) => {
    setSelectedCategory(category);
    setGameState('levels');
  };

  const handleSelectLevel = (level) => {
    setSelectedLevel(level);
    setGameState('quiz');
  };

  const handleBackToHome = () => {
    setGameState('home');
    setSelectedCategory(null);
    setSelectedLevel(null);
  };

  const handleBackToCategory = () => {
    setGameState('category');
    setSelectedLevel(null);
  };

  const handleBackToLevels = () => {
    setGameState('levels');
    setSelectedLevel(null);
  };

  const handleQuizFinish = (score, total, earned, answeredQuestions, finalCoins) => {
    setCoins(finalCoins);
    setLastResults({ score, total, earned, answeredQuestions });

    // Unlock next level if passed
    const percentage = (score / total) * 100;
    if (percentage >= 60 && selectedLevel < 5) {
      setUnlockedLevels(prev => ({
        ...prev,
        [selectedCategory]: [...new Set([...prev[selectedCategory], selectedLevel + 1])]
      }));
    }

    setGameState('results');
  };

  const handlePlayAgain = () => {
    setGameState('levels');
    setSelectedLevel(null);
  };

  return (
    <div className="app-container">
      {gameState === 'home' && (
        <Home onStart={handleStartGame} coins={coins} />
      )}
      
      {gameState === 'category' && (
        <LevelSelection 
          onSelectCategory={handleSelectCategory}
          onBack={handleBackToHome}
          coins={coins}
        />
      )}
      
      {gameState === 'levels' && selectedCategory && (
        <CategoryLevels
          category={selectedCategory}
          onSelectLevel={handleSelectLevel}
          onBack={handleBackToCategory}
          unlockedLevels={unlockedLevels[selectedCategory]}
          coins={coins}
        />
      )}
      
      {gameState === 'quiz' && selectedCategory && selectedLevel && (
        <Quiz
          category={selectedCategory}
          level={selectedLevel}
          onFinish={handleQuizFinish}
          coins={coins}
        />
      )}
      
      {gameState === 'results' && lastResults && (
        <Results
          score={lastResults.score}
          total={lastResults.total}
          coinsEarned={lastResults.earned}
          category={selectedCategory}
          level={selectedLevel}
          answeredQuestions={lastResults.answeredQuestions}
          onPlayAgain={handlePlayAgain}
          onBackHome={handleBackToHome}
          coins={coins}
        />
      )}
    </div>
  )
}

export default App

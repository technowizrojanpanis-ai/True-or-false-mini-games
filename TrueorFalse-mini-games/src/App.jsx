import { useEffect, useState } from 'react'
import './App.css'
import Home from './components/Home'
import LevelSelection from './components/LevelSelection'
import CategoryLevels from './components/CategoryLevels'
import Quiz from './components/Quiz'
import Results from './components/Results'
import StudentDashboard from './components/StudentDashboard'
import PlayerLogin from './components/PlayerLogin'

const PLAYERS_STORAGE_KEY = 'quizPlayers'
const CURRENT_PLAYER_STORAGE_KEY = 'quizCurrentPlayer'

const defaultUnlockedLevels = { earthFacts: [1], javascript: [1] }

function normalizePlayerName(name) {
  return name.trim().toLowerCase()
}

function createPlayerProfile(name) {
  return {
    name,
    games: {},
    coins: 0,
    unlockedLevels: defaultUnlockedLevels,
  }
}

function readPlayers() {
  const saved = localStorage.getItem(PLAYERS_STORAGE_KEY)
  if (!saved) return {}

  try {
    return JSON.parse(saved)
  } catch (error) {
    console.error('Failed to parse saved players:', error)
    return {}
  }
}

function App() {
  const [gameState, setGameState] = useState('login')
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [selectedLevel, setSelectedLevel] = useState(null)
  const [playerKey, setPlayerKey] = useState(null)
  const [player, setPlayer] = useState(null)
  const [lastResults, setLastResults] = useState(null)

  useEffect(() => {
    const savedPlayerKey = localStorage.getItem(CURRENT_PLAYER_STORAGE_KEY)
    if (!savedPlayerKey) return

    const players = readPlayers()
    const savedPlayer = players[savedPlayerKey]

    if (savedPlayer) {
      setPlayerKey(savedPlayerKey)
      setPlayer({
        ...createPlayerProfile(savedPlayer.name),
        ...savedPlayer,
      })
      setGameState('dashboard')
    }
  }, [])

  useEffect(() => {
    if (!playerKey || !player) return

    const players = readPlayers()
    players[playerKey] = player
    localStorage.setItem(PLAYERS_STORAGE_KEY, JSON.stringify(players))
    localStorage.setItem(CURRENT_PLAYER_STORAGE_KEY, playerKey)
  }, [player, playerKey])

  const handlePlayerLogin = (enteredName) => {
    const trimmedName = enteredName.trim()
    const normalizedName = normalizePlayerName(trimmedName)
    const players = readPlayers()
    const savedPlayer = players[normalizedName]
    const nextPlayer = savedPlayer
      ? {
          ...createPlayerProfile(trimmedName),
          ...savedPlayer,
          name: trimmedName,
        }
      : createPlayerProfile(trimmedName)

    setPlayerKey(normalizedName)
    setPlayer(nextPlayer)
    setLastResults(null)
    setSelectedCategory(null)
    setSelectedLevel(null)
    setGameState('dashboard')
  }

  const handleSwitchPlayer = () => {
    localStorage.removeItem(CURRENT_PLAYER_STORAGE_KEY)
    setPlayerKey(null)
    setPlayer(null)
    setLastResults(null)
    setSelectedCategory(null)
    setSelectedLevel(null)
    setGameState('login')
  }

  const handleStartGame = () => {
    setGameState('category')
  }

  const handleGoToDashboard = () => {
    setGameState('dashboard')
  }

  const handleSelectCategory = (category) => {
    setSelectedCategory(category)
    setGameState('levels')
  }

  const handleSelectLevel = (level) => {
    setSelectedLevel(level)
    setGameState('quiz')
  }

  const handleBackToHome = () => {
    setGameState('home')
    setSelectedCategory(null)
    setSelectedLevel(null)
  }

  const handleBackToCategory = () => {
    setGameState('category')
    setSelectedLevel(null)
  }

  const handleQuizFinish = (score, total, earned, answeredQuestions, finalCoins) => {
    setLastResults({ score, total, earned, answeredQuestions })

    const percentage = (score / total) * 100
    const currentUnlocked = player?.unlockedLevels ?? defaultUnlockedLevels
    const unlockedLevels =
      percentage >= 60 && selectedLevel < 5
        ? {
            ...currentUnlocked,
            [selectedCategory]: [...new Set([...(currentUnlocked[selectedCategory] ?? [1]), selectedLevel + 1])],
          }
        : currentUnlocked

    setPlayer((prev) => ({
      ...prev,
      coins: finalCoins,
      unlockedLevels,
      games: {
        ...prev.games,
        'quiz-true-false': {
          ...(prev.games?.['quiz-true-false'] ?? {}),
          level: selectedLevel,
          score,
          coins: finalCoins,
          completedAt: new Date().toISOString(),
        },
      },
    }))

    setGameState('results')
  }

  const handlePlayAgain = () => {
    setGameState('levels')
    setSelectedLevel(null)
  }

  const coins = player?.coins ?? 0
  const unlockedLevels = player?.unlockedLevels ?? defaultUnlockedLevels

  return (
    <div className="app-container">
      {gameState === 'login' && <PlayerLogin onSubmit={handlePlayerLogin} />}

      {gameState === 'dashboard' && player && (
        <StudentDashboard player={player} onStartGame={handleStartGame} onSwitchPlayer={handleSwitchPlayer} />
      )}

      {gameState === 'home' && player && (
        <Home
          coins={coins}
          onDashboard={handleGoToDashboard}
          onStart={handleStartGame}
          playerName={player.name}
          onSwitchPlayer={handleSwitchPlayer}
        />
      )}

      {gameState === 'category' && player && (
        <LevelSelection
          onSelectCategory={handleSelectCategory}
          onBack={handleBackToHome}
          coins={coins}
        />
      )}

      {gameState === 'levels' && player && selectedCategory && (
        <CategoryLevels
          category={selectedCategory}
          onSelectLevel={handleSelectLevel}
          onBack={handleBackToCategory}
          unlockedLevels={unlockedLevels[selectedCategory]}
          coins={coins}
        />
      )}

      {gameState === 'quiz' && player && selectedCategory && selectedLevel && (
        <Quiz
          category={selectedCategory}
          level={selectedLevel}
          onFinish={handleQuizFinish}
          coins={coins}
        />
      )}

      {gameState === 'results' && player && lastResults && (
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

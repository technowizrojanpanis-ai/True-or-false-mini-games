# Quiz Master - True or False Quiz Game 🎓

A professional, interactive True or False Quiz Game built with React JS and Vite. Master two knowledge categories, earn coins, and progress through 5 challenging levels!

## 🎮 Features

### Multiple Categories
- **Earth Facts** 🌍 - Test your knowledge about our amazing planet, animals, and natural phenomena
- **JavaScript** 💻 - Master modern JavaScript programming concepts and features

### Level-Based Progression
- **5 Progressive Levels** per category with increasing difficulty
- Level 1 (5 questions) → Level 5 (10 questions)
- Unlock levels by achieving 60%+ correct answers

### Virtual Currency System
- 💰 Earn coins for every correct answer
- Reward structure scales with difficulty:
  - Level 1: 10 coins
  - Level 2: 25 coins
  - Level 3: 50 coins
  - Level 4: 100 coins
  - Level 5: 200 coins
- Persistent coin tracking with localStorage

### Professional UI/UX
- 🎨 Modern, Play Store-style design
- ⚡ Smooth animations and transitions
- 📱 Fully responsive (desktop & mobile)
- ✨ Visual feedback for correct/incorrect answers
- 🏆 Achievement badges and progress tracking

### Gameplay Features
- Immediate feedback on answers
- Detailed results review showing:
  - Score percentage and absolute score
  - Correct/incorrect answers breakdown
  - Coins earned
  - Question-by-question review
- Progress bar showing quiz advancement
- Lock mechanism for levels until prerequisites are met

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation

```bash
# Clone or navigate to the project
cd Quizes

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5174`

### Build for Production

```bash
npm run build
```

## 📊 Quiz Database

### 🌍 Earth Facts (75 questions across 5 levels)
- Ocean and marine life facts
- Animal behavior and characteristics
- Planet and space facts
- Environmental facts
- Extraordinary creature abilities and adaptations

### 💻 JavaScript (75 questions across 5 levels)
- Language fundamentals (var, let, const)
- Functions and closures
- Async/Await and Promises
- Modern ES6+ features (destructuring, spread operator)
- Advanced concepts (Generators, Proxy, WeakMap, Symbols)
- Built-in APIs and advanced operators

Questions are randomized within each level for variety and replayability. **Total of 150 unique questions** to keep gameplay fresh!

## 🎯 Game Flow

1. **Home Screen** - Start the game and view game statistics
2. **Category Selection** - Choose between Earth Facts or JavaScript
3. **Level Selection** - Pick a level (1-5, with progression-based unlocking)
4. **Quiz Screen** - Answer True/False questions with immediate feedback
5. **Results Screen** - View detailed statistics and question review

## 💾 Data Persistence

All progress is saved automatically using `localStorage`:
- Total coins earned
- Unlocked levels for each category
- Game progress persists across browser sessions

## 🎨 Design System

The game uses a modern color palette inspired by Google Play Store:
- **Primary**: #1a73e8 (Blue)
- **Success**: #34a853 (Green)
- **Warning**: #fbbc04 (Yellow)
- **Danger**: #ea4335 (Red)

### Animations
- Slide-in cards on screen transitions
- Rotating icons and bouncing coins
- Pulse effects on correct answers
- Progress bar animations
- Hint message slide-down animation

## 🔊 Sound Effects

The game includes audio feedback for answers:
- **Correct Answer**: Uplifting beep sound (800 Hz)
- **Incorrect Answer**: Lower buzzer sound (300 Hz)

### Adding Custom Sounds
Place your own MP3 files in `public/sounds/`:
1. `correct.mp3` - Sound for correct answers
2. `incorrect.mp3` - Sound for incorrect answers

If no files are provided, the game generates fallback beep sounds automatically. See [public/sounds/README.md](public/sounds/README.md) for detailed instructions.

## 📱 Responsive Breakpoints

- **Desktop** (1024px+): Full grid layouts, 3-column grids
- **Tablet** (480px - 1024px): 2-column grids, optimized spacing
- **Mobile** (<480px): Single-column layouts, touch-friendly buttons

## 🔧 Project Structure

```
src/
├── App.jsx                 # Main app component with state management
├── App.css                 # All styling and animations
├── index.css              # Global styles
├── main.jsx               # React entry point
├── components/
│   ├── Home.jsx           # Home screen
│   ├── LevelSelection.jsx  # Category selection
│   ├── CategoryLevels.jsx  # Level selection screen
│   ├── Quiz.jsx           # Quiz gameplay screen
│   └── Results.jsx        # Results and review screen
└── data/
    └── questions.js       # Quiz questions database and level config
```

## 🎓 Educational Value

This quiz game effectively combines:
- **Learning** - Curated facts and programming concepts
- **Engagement** - Gamification with levels and rewards
- **Progression** - Clear difficulty scaling and achievement tracking
- **Retention** - Immediate feedback and review mechanisms

## 🚀 Future Enhancement Ideas

- Leaderboard and achievements system
- Difficulty ratings per question
- Hints system (deduct coins)
- Time-based challenges
- Daily bonus challenges
- Social sharing of scores
- Dark mode theme
- Sound effects and music
- User accounts and profile

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork, modify, and enhance this quiz game! Contributions are welcome.

---

**Made with ❤️ using React + Vite**

Enjoy the quiz and keep learning! 🎉

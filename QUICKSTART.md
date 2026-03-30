# 🚀 Quiz Master - Quick Start Guide

## Welcome to Quiz Master!

A fun and engaging True or False Quiz Game with professional UI, smooth animations, and a rewards system.

---

## ⚡ Quick Start (30 seconds)

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Game
```bash
npm run dev
```

### 3. Open in Browser
Open your browser and go to: **http://localhost:5174**

---

## 🎮 How to Play

### Step 1: Home Screen
- Click **"Start Playing"** to begin
- Your coin balance is displayed in the top right

### Step 2: Choose Category
- **🌍 Earth Facts** - Learn amazing facts about our planet
- **💻 JavaScript** - Master programming concepts
- Click **"Choose"** to proceed

### Step 3: Select Level
- 5 levels available (Level 1 = Easy → Level 5 = Master)
- 🔒 Locked levels unlock when you pass (60%+) the previous level
- Each level shows rewards and question count
- Click on unlocked level to start

### Step 4: Answer Questions
- Questions appear one at a time
- Click **True** or **False**
- Get instant feedback with emoji celebrations
- Progress bar shows your completion status
- Click **"Next Question"** to continue

### Step 5: Review Results
- See your percentage score
- Count of correct/incorrect answers
- Coins earned
- Detailed review of all questions
- Click **"Try Again"** to replay or **"Back to Home"** to choose another quiz

---

## 💡 Pro Tips

✨ **Progressive Unlocking** - Complete Level 1 at 60%+ to unlock Level 2
💰 **Earn More Coins** - Higher levels give bigger coin rewards
� **Use Hints Wisely** - Hints cost 10 coins but reveal the correct answer
🔊 **Sound Effects** - Listen for audio feedback on your answers
  - Happy beep for correct answers
  - Buzzer sound for incorrect answers
�📱 **Cross-Device** - Your progress saves automatically
🎯 **Learn Better** - Review questions show correct answers even if you got them wrong
🏆 **Challenge Yourself** - Try all categories and master all 5 levels!

---

## 📊 Reward Structure

Each correct answer earns coins based on the level:

| Level | Questions | Reward |
|-------|-----------|--------|
| 1 🌱 | 5 | 10 coins |
| 2 🌿 | 7 | 25 coins |
| 3 🌳 | 8 | 50 coins |
| 4 🏔️ | 10 | 100 coins |
| 5 🚀 | 10 | 200 coins |

**Example**: Score 8/10 on Level 4 = (8/10) × 100 coins = 80 coins 💰

---

## 🎓 Quiz Categories

### 🌍 Earth Facts (75 Questions)
Test your knowledge about:
- Oceans and marine life
- Animals and insects
- Planets and space
- Natural phenomena
- Environmental facts
- Creature extraordinary abilities

**Sample Questions:**
- "The Pacific Ocean is the largest ocean on Earth" ✓
- "Honey never spoils" ✓
- "Polar bears have white fur to camouflage in snow" ✗
- "Mimic octopuses can impersonate over 200 different species" ✓

### 💻 JavaScript (75 Questions)
Master modern JavaScript including:
- ES6+ features (arrow functions, destructuring, spread operator)
- Async/Await and Promises
- Prototypes and inheritance
- Advanced concepts (Generators, Proxy, WeakMap, Symbols)
- Built-in APIs (Intl, Atomics, WeakMap)
- Advanced type system and operators

**Sample Questions:**
- "Variables declared with 'let' have block scope" ✓
- "Promises have three states: pending, fulfilled, rejected" ✓
- "NaN === NaN returns true" ✗
- "Private fields in classes are prefixed with #" ✓

---

## 💾 Data Persistence

Your progress automatically saves:
- **Coins** - Total coins earned across all quizzes
- **Unlocked Levels** - Which levels you've completed per category
- **Progress** - Persists across browser sessions

All data stored in browser's localStorage (no server needed!)

---

## 🎨 Features

✅ **Professional Design** - Play Store-style UI with modern aesthetics
✅ **Smooth Animations** - Engaging transitions and visual feedback
✅ **Responsive Layout** - Perfect on mobile, tablet, and desktop
✅ **Instant Feedback** - Know immediately if you're right or wrong
✅ **Question Review** - Learn from your mistakes with detailed review
✅ **No Time Pressure** - Answer at your own pace
✅ **Beautiful Colors** - Carefully chosen color scheme for readability

---

## 🛠️ Troubleshooting

### Port Already in Use?
If port 5174 is busy, Vite will automatically try the next port. Check the terminal output for the correct URL.

### Game Not Loading?
1. Make sure you ran `npm install`
2. Check browser console for errors (F12)
3. Clear browser cache and reload

### Progress Not Saving?
- Ensure localStorage is enabled in your browser
- Check browser settings: Settings → Privacy & Security → Cookies

---

## 📚 Want to Add Questions?

Edit `src/data/questions.js`:
```javascript
earthFacts: {
  level1: [
    { 
      id: 1, 
      question: "Your question here", 
      answer: true // or false
    },
    // ... more questions
  ]
}
```

---

## 🚀 Build for Production

```bash
npm run build
```

Creates optimized production build in `dist/` folder.

---

## 🎯 Game Statistics

- **Total Questions**: 150 per category (75 each category)
- **Total Levels**: 5 per category
- **Categories**: 2 (Earth Facts, JavaScript)
- **Max Coins**: Unlimited (earn coins forever!)
- **Sound Effects**: Audio feedback for every answer

---

## 🎉 Have Fun!

Whether you're learning JavaScript concepts or discovering amazing Earth facts, enjoy the challenge and watch your coins grow!

**Happy Quizzing!** 🎓✨

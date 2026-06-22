# 🎲 Pig Game - JavaScript Dice Game

A fun two-player dice game built with HTML, CSS, and JavaScript. The first player to reach 100 points wins!

## 📋 Table of Contents

- [Game Rules](#-game-rules)
- [Features](#-features)
- [How to Play](#-how-to-play)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [Responsive Design](#-responsive-design)
- [Installation & Setup](#-installation--setup)

---

## 🎮 Game Rules

The Pig Game is a simple but exciting dice game for two players:

1. **Take Turns**: Players alternate rolling a dice
2. **Roll & Score**:
   - Roll any number from 2-6: Add it to your current score
   - Roll a 1: Lose all your current score and switch to the other player
3. **Hold to Save**: Click "Hold" to save your current score to your total score
4. **Win Condition**: The first player to reach **100 points** wins the game
5. **New Game**: Click "New Game" to reset and play again

---

## ✨ Features

- **Two-Player Gameplay**: Perfect for playing with a friend
- **Real-Time Score Tracking**: Current and total scores update instantly
- **Visual Feedback**:
  - Active player is highlighted with a glowing background
  - Winner gets a special dark background with red name
  - Dice image changes with each roll
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Clean UI**: Modern design with smooth animations and transitions
- **Easy Controls**: Simple buttons for rolling and holding

---

## 🕹️ How to Play

1. Open `index.html` in your web browser
2. Player 1 starts first (highlighted with blue background)
3. Click **"🎲 Roll Dice"** to roll the dice:
   - If you roll 2-6: Your current score increases
   - If you roll 1: Your turn ends and you lose your current score
4. Click **"📥 Hold"** to save your current score and end your turn
5. The active player switches and their current score resets to 0
6. First player to reach 100 points wins and the game stops
7. Click **"🔄 New Game"** to reset and play again

### Tips to Win 🏆

- Be strategic: Hold when you have a good score
- Don't get greedy: Rolling multiple times increases your risk of rolling a 1
- Watch your opponent's score and adjust your strategy

---

## 💻 Technology Stack

- **HTML5**: Game structure and layout
- **CSS3**:
  - Modern design with gradients and glass-morphism effects
  - Responsive design with mobile-first approach
  - Smooth animations and transitions
- **JavaScript (ES6+)**:
  - Event listeners for user interactions
  - Game state management
  - Dynamic DOM manipulation

---

## 📁 Project Structure

```
pig-game/
├── index.html       # Game HTML structure
├── style.css        # Styling and responsive design
├── script.js        # Game logic and functionality
├── dice-1.png       # Dice images (1-6)
├── dice-2.png
├── dice-3.png
├── dice-4.png
├── dice-5.png
├── dice-6.png
└── README.md        # This file
```

---

## 📱 Responsive Design

This game is fully responsive and works on all devices:

### Desktop (1200px+)

- Full-size layout with side-by-side player sections
- Larger fonts and comfortable button spacing
- Buttons positioned vertically at optimal distances

### Tablet (768px - 1199px)

- Optimized layout with adjusted spacing
- Stackable player sections
- Touch-friendly button sizes
- Buttons positioned at the bottom for easy thumb access

### Mobile (600px - 767px)

- Single-column layout with vertical player stacking
- Adjusted font sizes for readability
- **Buttons positioned at the bottom** for easier mobile access:
  - 🔄 **New Game** (top area)
  - 🎲 **Roll Dice** (middle bottom)
  - 📥 **Hold** (bottom area)

### Small Mobile (below 600px)

- Compact layout optimized for small screens
- Responsive typography scaling
- Optimized spacing and padding
- **Bottom-positioned buttons** for thumb-friendly control:
  - Better reach on small devices
  - Prevents accidental clicks
  - Improved gameplay experience

---

## 🚀 Installation & Setup

### Quick Start

1. **Download or Clone the Project**

   ```bash
   git clone <repository-url>
   cd pig-game
   ```

2. **Open in Browser**
   - Double-click `index.html`
   - Or right-click and select "Open with" your browser

3. **Play!**
   - No installation or dependencies needed
   - Pure vanilla JavaScript - runs in any modern browser

### Requirements

- Modern web browser (Chrome, Firefox, Safari, Edge)
- No internet connection needed (game runs locally)

---

## 🎯 Game Logic

### Key Game States

- `scores`: Array storing total scores for both players [0, 0]
- `currentScore`: Current turn score (resets when switching players)
- `activePlayer`: Tracks which player's turn it is (0 or 1)
- `playing`: Game status (true = active, false = game over)

### Main Functions

- `switchPlayer()`: Handles switching between players and resetting current score
- `Roll Dice Event`: Generates random number, updates scores, and manages turns
- `Hold Event`: Saves current score and checks for winner
- `New Game Event`: Resets all game states

---

## 🎨 Design Highlights

- **Color Scheme**:
  - Purple to pink gradient background
  - Red (#c7365f) for current score and accent color
  - Glass-morphism effect for modern look
- **Animations**:
  - Smooth transitions on player switch
  - Button press animations
  - Score update animations

---

## 🐛 Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## 📝 License

This project is part of the Complete JavaScript Course and is available for educational purposes.

---

## 🤝 Have Fun!

Enjoy playing Pig Game with your friends! It's a simple yet addictive game that's perfect for quick entertainment.

**Happy Gaming! 🎮**

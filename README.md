# 🎮 Minesweeper React

A modern, responsive Minesweeper game built with React and Vite. Features a clean UI, multiple difficulty levels, and smooth gameplay.

## ✨ Features

- **Classic Gameplay**: Traditional Minesweeper rules with left-click to reveal and right-click to flag
- **Multiple Difficulties**: Beginner (9×9, 10 mines), Intermediate (16×16, 40 mines), Expert (16×30, 99 mines)
- **Modern UI**: Beautiful gradient design with smooth animations and responsive layout
- **Accessibility**: Keyboard navigation support and screen reader friendly
- **Game Status Tracking**: Real-time mine counter and visual game status indicators
- **Auto-reveal**: Empty cells automatically reveal adjacent cells for faster gameplay

## 🚀 Quick Start

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser** and visit `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## 🎯 How to Play

1. **Start**: Click any cell to begin the game
2. **Reveal**: Left-click cells to reveal them
3. **Flag**: Right-click cells to flag suspected mines
4. **Numbers**: Revealed numbers show how many mines are adjacent
5. **Win**: Flag all mines or reveal all safe cells
6. **New Game**: Click "New Game" to restart or change difficulty

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Board.jsx          # Game board component
│   ├── Cell.jsx           # Individual cell component
│   └── GameControls.jsx   # Game controls and status
├── hooks/
│   └── useGameState.js    # Game state management hook
├── App.jsx                # Main application component
├── App.css               # Application styles
├── index.css             # Global styles
└── main.jsx              # Application entry point
```

## 🎨 Design Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern Aesthetics**: Gradient backgrounds, smooth shadows, and clean typography
- **Intuitive UX**: Clear visual feedback for all game states
- **Accessibility**: ARIA labels, keyboard navigation, and focus management

## 🔧 Technical Details

- **React 18**: Latest React features with functional components and hooks
- **Vite**: Fast development server and build tool
- **Custom Hooks**: Modular game state management
- **CSS Grid**: Responsive board layout
- **Event Handling**: Mouse and keyboard interaction support

## 🎮 Game Logic

The game implements classic Minesweeper mechanics:

- Mines are randomly placed after the first click (ensuring first click is always safe)
- Recursive reveal for empty cells
- Neighbor mine counting algorithm
- Win/lose condition detection
- Flag management and mine counter

## 📱 Browser Support

- Chrome/Chromium 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

Feel free to submit issues and pull requests to improve the game!

## 📄 License

This project is open source and available under the MIT License.

---

Enjoy playing Minesweeper! 💣🚩

import React, { useEffect, useState } from 'react';
import { useGameState } from './hooks/useGameState';
import Board from './components/Board';
import GameControls from './components/GameControls';
import './App.css';

/**
 * Main Minesweeper application component
 * Coordinates game state, board rendering, and user interactions
 */
function App() {
    const [difficulty, setDifficulty] = useState('beginner');
    const [gameConfig, setGameConfig] = useState({ rows: 9, cols: 9, mines: 10 });

    const {
        board,
        gameStatus,
        remainingMines,
        revealCell,
        toggleFlag,
        initializeBoard,
        rows,
        cols
    } = useGameState(gameConfig.rows, gameConfig.cols, gameConfig.mines);

    /**
     * Initialize the game board when component mounts or config changes
     */
    useEffect(() => {
        initializeBoard();
    }, [initializeBoard, gameConfig]);

    /**
     * Handle new game request
     */
    const handleNewGame = () => {
        initializeBoard();
    };

    /**
     * Handle difficulty change
     */
    const handleDifficultyChange = (newRows, newCols, newMines) => {
        setGameConfig({ rows: newRows, cols: newCols, mines: newMines });

        // Update difficulty state for the selector
        const difficultyMap = {
            '9-9-10': 'beginner',
            '16-16-40': 'intermediate',
            '16-30-99': 'expert'
        };
        const key = `${newRows}-${newCols}-${newMines}`;
        setDifficulty(difficultyMap[key] || 'beginner');
    };

    /**
     * Handle cell left click (reveal)
     */
    const handleCellLeftClick = (row, col) => {
        if (gameStatus !== 'won' && gameStatus !== 'lost') {
            revealCell(row, col);
        }
    };

    /**
     * Handle cell right click (flag toggle)
     */
    const handleCellRightClick = (row, col) => {
        if (gameStatus !== 'won' && gameStatus !== 'lost') {
            toggleFlag(row, col);
        }
    };

    return (
        <div className="app">
            <header className="app-header">
                <h1>🎮 Minesweeper React</h1>
                <p>A classic puzzle game built with modern React</p>
            </header>

            <main className="game-container">
                <GameControls
                    gameStatus={gameStatus}
                    remainingMines={remainingMines}
                    onNewGame={handleNewGame}
                    onDifficultyChange={handleDifficultyChange}
                    currentDifficulty={difficulty}
                />

                <div className="board-container">
                    <Board
                        board={board}
                        onCellLeftClick={handleCellLeftClick}
                        onCellRightClick={handleCellRightClick}
                        gameStatus={gameStatus}
                        rows={rows}
                        cols={cols}
                    />
                </div>
            </main>

            <footer className="app-footer">
                <p>Built with React • Left click to reveal • Right click to flag</p>
            </footer>
        </div>
    );
}

export default App;

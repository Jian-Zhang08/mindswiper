import React from 'react';

/**
 * Game controls component for Minesweeper
 * Handles new game, difficulty selection, and game status display
 */
const GameControls = ({
    gameStatus,
    remainingMines,
    onNewGame,
    onDifficultyChange,
    currentDifficulty
}) => {
    /**
     * Predefined difficulty levels
     */
    const difficulties = {
        beginner: { rows: 9, cols: 9, mines: 10, label: 'Beginner' },
        intermediate: { rows: 16, cols: 16, mines: 40, label: 'Intermediate' },
        expert: { rows: 16, cols: 30, mines: 99, label: 'Expert' }
    };

    /**
     * Get appropriate emoji for game status
     */
    const getStatusEmoji = () => {
        switch (gameStatus) {
            case 'won':
                return '😎';
            case 'lost':
                return '😵';
            case 'playing':
                return '🤔';
            default:
                return '🙂';
        }
    };

    /**
     * Get status message
     */
    const getStatusMessage = () => {
        switch (gameStatus) {
            case 'won':
                return 'Congratulations! You won!';
            case 'lost':
                return 'Game Over! Try again.';
            case 'playing':
                return 'Game in progress...';
            default:
                return 'Click any cell to start!';
        }
    };

    /**
     * Handle difficulty selection change
     */
    const handleDifficultyChange = (e) => {
        const difficulty = e.target.value;
        const config = difficulties[difficulty];
        onDifficultyChange(config.rows, config.cols, config.mines);
    };

    return (
        <div className="game-controls">
            <div className="game-header">
                <div className="game-status">
                    <div className="status-emoji">{getStatusEmoji()}</div>
                    <div className="status-message">{getStatusMessage()}</div>
                </div>

                <div className="mine-counter">
                    <span className="mine-icon">💣</span>
                    <span className="mine-count">{remainingMines}</span>
                </div>
            </div>

            <div className="game-actions">
                <button
                    className="new-game-btn"
                    onClick={onNewGame}
                    aria-label="Start new game"
                >
                    New Game
                </button>

                <div className="difficulty-selector">
                    <label htmlFor="difficulty">Difficulty:</label>
                    <select
                        id="difficulty"
                        value={currentDifficulty}
                        onChange={handleDifficultyChange}
                        aria-label="Select game difficulty"
                    >
                        {Object.entries(difficulties).map(([key, config]) => (
                            <option key={key} value={key}>
                                {config.label} ({config.rows}×{config.cols}, {config.mines} mines)
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="game-instructions">
                <p><strong>How to play:</strong></p>
                <ul>
                    <li>Left click to reveal a cell</li>
                    <li>Right click to flag/unflag a cell</li>
                    <li>Numbers show adjacent mines</li>
                    <li>Flag all mines to win!</li>
                </ul>
            </div>
        </div>
    );
};

export default GameControls;

import React from 'react';

/**
 * Individual cell component for the Minesweeper game
 * Handles display states: hidden, revealed, flagged, mine
 */
const Cell = ({
    cell,
    onLeftClick,
    onRightClick,
    gameStatus
}) => {
    const { row, col, isMine, isRevealed, isFlagged, adjacentMines } = cell;

    /**
     * Handle left click (reveal cell)
     */
    const handleLeftClick = () => {
        if (!isRevealed && !isFlagged) {
            onLeftClick(row, col);
        }
    };

    /**
     * Handle right click (toggle flag)
     */
    const handleRightClick = (e) => {
        e.preventDefault();
        if (!isRevealed) {
            onRightClick(row, col);
        }
    };

    /**
     * Get the display content for the cell
     */
    const getCellContent = () => {
        if (isFlagged && !isRevealed) {
            return '🚩';
        }

        if (!isRevealed) {
            return '';
        }

        if (isMine) {
            return '💣';
        }

        if (adjacentMines > 0) {
            return adjacentMines;
        }

        return '';
    };

    /**
     * Get CSS classes for the cell based on its state
     */
    const getCellClasses = () => {
        let classes = 'cell';

        if (isRevealed) {
            classes += ' revealed';
            if (isMine) {
                classes += ' mine';
            } else if (adjacentMines > 0) {
                classes += ` adjacent-${adjacentMines}`;
            }
        } else {
            classes += ' hidden';
            if (isFlagged) {
                classes += ' flagged';
            }
        }

        // Add hover effect only for unrevealed, unflagged cells during gameplay
        if (!isRevealed && !isFlagged && gameStatus === 'playing') {
            classes += ' hoverable';
        }

        return classes;
    };

    return (
        <button
            className={getCellClasses()}
            onClick={handleLeftClick}
            onContextMenu={handleRightClick}
            disabled={isRevealed && !isMine}
            aria-label={`Cell at row ${row + 1}, column ${col + 1}`}
        >
            {getCellContent()}
        </button>
    );
};

export default Cell;

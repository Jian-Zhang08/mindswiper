import React from 'react';
import Cell from './Cell';

/**
 * Board component that renders the Minesweeper game grid
 * Manages the layout and interaction with individual cells
 */
const Board = ({
    board,
    onCellLeftClick,
    onCellRightClick,
    gameStatus,
    rows,
    cols
}) => {
    /**
     * Verify that board data is valid before rendering
     */
    if (!board || board.length === 0) {
        return (
            <div className="board-loading">
                <p>Initializing game...</p>
            </div>
        );
    }

    /**
     * Grid style for dynamic board sizing
     */
    const boardStyle = {
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gridTemplateRows: `repeat(${rows}, 1fr)`,
    };

    return (
        <div
            className="board"
            style={boardStyle}
            role="grid"
            aria-label={`Minesweeper board ${rows} by ${cols}`}
        >
            {board.map((row, rowIndex) =>
                row.map((cell, colIndex) => (
                    <Cell
                        key={`${rowIndex}-${colIndex}`}
                        cell={cell}
                        onLeftClick={onCellLeftClick}
                        onRightClick={onCellRightClick}
                        gameStatus={gameStatus}
                    />
                ))
            )}
        </div>
    );
};

export default Board;

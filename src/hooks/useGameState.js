import { useState, useCallback, useMemo } from 'react';

/**
 * Custom hook for managing Minesweeper game state
 * Handles board creation, mine placement, and game logic
 */
export const useGameState = (rows = 9, cols = 9, mineCount = 10) => {
    const [board, setBoard] = useState([]);
    const [gameStatus, setGameStatus] = useState('ready'); // 'ready', 'playing', 'won', 'lost'
    const [minePositions, setMinePositions] = useState(new Set());
    const [revealedCells, setRevealedCells] = useState(new Set());
    const [flaggedCells, setFlaggedCells] = useState(new Set());

    /**
     * Generate random mine positions avoiding the first clicked cell
     */
    const generateMinePositions = useCallback((firstClickRow, firstClickCol) => {
        const mines = new Set();
        const firstClickIndex = firstClickRow * cols + firstClickCol;

        while (mines.size < mineCount) {
            const randomIndex = Math.floor(Math.random() * (rows * cols));
            if (randomIndex !== firstClickIndex) {
                mines.add(randomIndex);
            }
        }

        return mines;
    }, [rows, cols, mineCount]);

    /**
     * Count mines adjacent to a given cell
     */
    const getAdjacentMineCount = useCallback((row, col, mines) => {
        let count = 0;
        for (let r = row - 1; r <= row + 1; r++) {
            for (let c = col - 1; c <= col + 1; c++) {
                if (r >= 0 && r < rows && c >= 0 && c < cols) {
                    const index = r * cols + c;
                    if (mines.has(index)) {
                        count++;
                    }
                }
            }
        }
        return count;
    }, [rows, cols]);

    /**
     * Initialize the game board
     */
    const initializeBoard = useCallback(() => {
        const newBoard = [];
        for (let row = 0; row < rows; row++) {
            const boardRow = [];
            for (let col = 0; col < cols; col++) {
                boardRow.push({
                    row,
                    col,
                    isMine: false,
                    isRevealed: false,
                    isFlagged: false,
                    adjacentMines: 0,
                });
            }
            newBoard.push(boardRow);
        }

        setBoard(newBoard);
        setGameStatus('ready');
        setMinePositions(new Set());
        setRevealedCells(new Set());
        setFlaggedCells(new Set());
    }, [rows, cols]);

    /**
     * Setup mines and calculate adjacent mine counts after first click
     */
    const setupGame = useCallback((firstClickRow, firstClickCol) => {
        const mines = generateMinePositions(firstClickRow, firstClickCol);
        setMinePositions(mines);

        setBoard(prevBoard => {
            const newBoard = prevBoard.map(row => [...row]);

            // Place mines
            mines.forEach(index => {
                const row = Math.floor(index / cols);
                const col = index % cols;
                newBoard[row][col].isMine = true;
            });

            // Calculate adjacent mine counts
            for (let row = 0; row < rows; row++) {
                for (let col = 0; col < cols; col++) {
                    if (!newBoard[row][col].isMine) {
                        newBoard[row][col].adjacentMines = getAdjacentMineCount(row, col, mines);
                    }
                }
            }

            return newBoard;
        });

        setGameStatus('playing');
    }, [generateMinePositions, getAdjacentMineCount, rows, cols]);

    /**
     * Reveal a cell and adjacent empty cells
     */
    const revealCell = useCallback((row, col) => {
        if (gameStatus === 'won' || gameStatus === 'lost') return;

        const cellKey = `${row}-${col}`;
        if (revealedCells.has(cellKey) || flaggedCells.has(cellKey)) return;

        // First click - setup the game
        if (gameStatus === 'ready') {
            setupGame(row, col);
        }

        setRevealedCells(prev => new Set([...prev, cellKey]));

        setBoard(prevBoard => {
            const newBoard = prevBoard.map(row => [...row]);
            const cell = newBoard[row][col];

            if (cell.isMine) {
                // Game over
                setGameStatus('lost');
                // Reveal all mines
                minePositions.forEach(index => {
                    const mineRow = Math.floor(index / cols);
                    const mineCol = index % cols;
                    newBoard[mineRow][mineCol].isRevealed = true;
                });
            } else {
                cell.isRevealed = true;

                // If cell has no adjacent mines, reveal adjacent cells
                if (cell.adjacentMines === 0) {
                    const cellsToReveal = [];
                    for (let r = row - 1; r <= row + 1; r++) {
                        for (let c = col - 1; c <= col + 1; c++) {
                            if (r >= 0 && r < rows && c >= 0 && c < cols) {
                                const adjacentKey = `${r}-${c}`;
                                if (!revealedCells.has(adjacentKey) && !flaggedCells.has(adjacentKey)) {
                                    cellsToReveal.push([r, c]);
                                }
                            }
                        }
                    }

                    // Recursively reveal adjacent cells
                    setTimeout(() => {
                        cellsToReveal.forEach(([r, c]) => revealCell(r, c));
                    }, 0);
                }
            }

            return newBoard;
        });
    }, [gameStatus, revealedCells, flaggedCells, setupGame, minePositions, rows, cols]);

    /**
     * Toggle flag on a cell
     */
    const toggleFlag = useCallback((row, col) => {
        if (gameStatus === 'won' || gameStatus === 'lost') return;

        const cellKey = `${row}-${col}`;
        if (revealedCells.has(cellKey)) return;

        setFlaggedCells(prev => {
            const newFlags = new Set(prev);
            if (newFlags.has(cellKey)) {
                newFlags.delete(cellKey);
            } else {
                newFlags.add(cellKey);
            }
            return newFlags;
        });

        setBoard(prevBoard => {
            const newBoard = prevBoard.map(row => [...row]);
            newBoard[row][col].isFlagged = !newBoard[row][col].isFlagged;
            return newBoard;
        });
    }, [gameStatus, revealedCells]);

    /**
     * Check for win condition
     */
    const remainingCells = useMemo(() => {
        return (rows * cols) - mineCount - revealedCells.size;
    }, [rows, cols, mineCount, revealedCells.size]);

    // Check win condition
    if (gameStatus === 'playing' && remainingCells === 0) {
        setGameStatus('won');
    }

    const remainingMines = useMemo(() => {
        return mineCount - flaggedCells.size;
    }, [mineCount, flaggedCells.size]);

    return {
        board,
        gameStatus,
        remainingMines,
        revealCell,
        toggleFlag,
        initializeBoard,
        rows,
        cols
    };
};

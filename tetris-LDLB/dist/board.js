import { BOARD_CONFIG } from './constants.js';
/**
 * Manages the game board state and piece placement logic
 */
export class Board {
    constructor() {
        this.grid = this.createEmptyGrid();
    }
    createEmptyGrid() {
        return Array.from({ length: BOARD_CONFIG.HEIGHT }, () => Array(BOARD_CONFIG.WIDTH).fill(null));
    }
    /**
     * Checks if a tetromino can be placed at its current position
     * @param tetromino - The tetromino to check
     * @returns True if the position is valid, false otherwise
     */
    isValidPosition(tetromino) {
        const blocks = tetromino.getBlocks();
        for (const block of blocks) {
            if (block.x < 0 ||
                block.x >= BOARD_CONFIG.WIDTH ||
                block.y >= BOARD_CONFIG.HEIGHT ||
                (block.y >= 0 && this.grid[block.y][block.x] !== null)) {
                return false;
            }
        }
        return true;
    }
    /**
     * Places a tetromino on the board at its current position
     * @param tetromino - The tetromino to place
     */
    placeTetromino(tetromino) {
        const blocks = tetromino.getBlocks();
        for (const block of blocks) {
            if (block.y >= 0 &&
                block.y < BOARD_CONFIG.HEIGHT &&
                block.x >= 0 &&
                block.x < BOARD_CONFIG.WIDTH) {
                this.grid[block.y][block.x] = tetromino.color;
            }
        }
    }
    /**
     * Clears all completed lines from the board
     * @returns The number of lines cleared
     */
    clearLines() {
        let linesCleared = 0;
        this.grid = this.grid.filter(row => {
            if (row.every(cell => cell !== null)) {
                linesCleared++;
                return false;
            }
            return true;
        });
        while (this.grid.length < BOARD_CONFIG.HEIGHT) {
            this.grid.unshift(Array(BOARD_CONFIG.WIDTH).fill(null));
        }
        return linesCleared;
    }
    /**
     * Resets the board to an empty state
     */
    reset() {
        this.grid = this.createEmptyGrid();
    }
    /**
     * Calculates the Y position where a tetromino would land if hard dropped
     * @param tetromino - The tetromino to calculate drop position for
     * @returns The Y coordinate of the landing position
     */
    getHardDropPosition(tetromino) {
        const blocks = tetromino.getBlocks();
        let maxDrop = BOARD_CONFIG.HEIGHT;
        for (const block of blocks) {
            let dropDistance = 0;
            const startY = block.y + 1;
            for (let y = startY; y < BOARD_CONFIG.HEIGHT; y++) {
                if (block.x >= 0 &&
                    block.x < BOARD_CONFIG.WIDTH &&
                    this.grid[y][block.x] !== null) {
                    break;
                }
                dropDistance++;
            }
            if (startY + dropDistance > BOARD_CONFIG.HEIGHT) {
                dropDistance = BOARD_CONFIG.HEIGHT - startY;
            }
            maxDrop = Math.min(maxDrop, dropDistance);
        }
        return tetromino.position.y + maxDrop;
    }
}

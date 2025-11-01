import { BOARD_WIDTH, BOARD_HEIGHT } from './types.js';
export class Board {
    constructor() {
        this.grid = this.createEmptyGrid();
    }
    createEmptyGrid() {
        return Array.from({ length: BOARD_HEIGHT }, () => Array(BOARD_WIDTH).fill(null));
    }
    isValidPosition(tetromino) {
        const blocks = tetromino.getBlocks();
        for (const block of blocks) {
            if (block.x < 0 ||
                block.x >= BOARD_WIDTH ||
                block.y >= BOARD_HEIGHT ||
                (block.y >= 0 && this.grid[block.y][block.x] !== null)) {
                return false;
            }
        }
        return true;
    }
    placeTetromino(tetromino) {
        const blocks = tetromino.getBlocks();
        for (const block of blocks) {
            if (block.y >= 0 && block.y < BOARD_HEIGHT) {
                this.grid[block.y][block.x] = tetromino.color;
            }
        }
    }
    clearLines() {
        let linesCleared = 0;
        for (let y = BOARD_HEIGHT - 1; y >= 0; y--) {
            if (this.grid[y].every(cell => cell !== null)) {
                this.grid.splice(y, 1);
                this.grid.unshift(Array(BOARD_WIDTH).fill(null));
                linesCleared++;
                y++;
            }
        }
        return linesCleared;
    }
    reset() {
        this.grid = this.createEmptyGrid();
    }
    getHardDropPosition(tetromino) {
        let dropY = tetromino.position.y;
        const testTetromino = tetromino.clone();
        while (this.isValidPosition(testTetromino)) {
            dropY = testTetromino.position.y;
            testTetromino.position.y++;
        }
        return dropY;
    }
}

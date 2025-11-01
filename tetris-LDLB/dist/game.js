import { Board } from './board.js';
import { Tetromino } from './tetromino.js';
import { LINE_POINTS, INITIAL_FALL_SPEED, LEVEL_SPEED_DECREASE, LINES_PER_LEVEL, } from './types.js';
export class Game {
    constructor() {
        this.board = new Board();
        this.currentPiece = null;
        this.nextPiece = this.createRandomTetromino();
        this.state = {
            score: 0,
            level: 1,
            lines: 0,
            isGameOver: false,
            isPaused: false,
        };
        this.lastFallTime = 0;
        this.fallSpeed = INITIAL_FALL_SPEED;
    }
    createRandomTetromino() {
        const types = ['I', 'O', 'T', 'S', 'Z', 'J', 'L'];
        const randomType = types[Math.floor(Math.random() * types.length)];
        return new Tetromino(randomType);
    }
    spawnPiece() {
        this.currentPiece = this.nextPiece;
        this.nextPiece = this.createRandomTetromino();
        if (!this.board.isValidPosition(this.currentPiece)) {
            this.state.isGameOver = true;
        }
    }
    moveLeft() {
        if (!this.currentPiece || this.state.isPaused || this.state.isGameOver) {
            return false;
        }
        this.currentPiece.position.x--;
        if (!this.board.isValidPosition(this.currentPiece)) {
            this.currentPiece.position.x++;
            return false;
        }
        return true;
    }
    moveRight() {
        if (!this.currentPiece || this.state.isPaused || this.state.isGameOver) {
            return false;
        }
        this.currentPiece.position.x++;
        if (!this.board.isValidPosition(this.currentPiece)) {
            this.currentPiece.position.x--;
            return false;
        }
        return true;
    }
    rotate() {
        if (!this.currentPiece || this.state.isPaused || this.state.isGameOver) {
            return false;
        }
        const originalShape = this.currentPiece.shape.map(row => [...row]);
        this.currentPiece.rotate();
        if (!this.board.isValidPosition(this.currentPiece)) {
            this.currentPiece.shape = originalShape;
            return false;
        }
        return true;
    }
    hardDrop() {
        if (!this.currentPiece || this.state.isPaused || this.state.isGameOver) {
            return;
        }
        const dropY = this.board.getHardDropPosition(this.currentPiece);
        this.currentPiece.position.y = dropY;
        this.lockPiece();
    }
    moveDown() {
        if (!this.currentPiece) {
            return false;
        }
        this.currentPiece.position.y++;
        if (!this.board.isValidPosition(this.currentPiece)) {
            this.currentPiece.position.y--;
            this.lockPiece();
            return false;
        }
        return true;
    }
    lockPiece() {
        if (!this.currentPiece) {
            return;
        }
        this.board.placeTetromino(this.currentPiece);
        const linesCleared = this.board.clearLines();
        if (linesCleared > 0) {
            this.updateScore(linesCleared);
            this.state.lines += linesCleared;
            this.updateLevel();
        }
        this.spawnPiece();
    }
    updateScore(linesCleared) {
        const points = LINE_POINTS[linesCleared] * this.state.level;
        this.state.score += points;
    }
    updateLevel() {
        const newLevel = Math.floor(this.state.lines / LINES_PER_LEVEL) + 1;
        if (newLevel > this.state.level) {
            this.state.level = newLevel;
            this.fallSpeed = Math.max(100, INITIAL_FALL_SPEED - (this.state.level - 1) * LEVEL_SPEED_DECREASE);
        }
    }
    update(currentTime) {
        if (this.state.isPaused || this.state.isGameOver) {
            return;
        }
        if (!this.currentPiece) {
            this.spawnPiece();
        }
        if (currentTime - this.lastFallTime >= this.fallSpeed) {
            this.moveDown();
            this.lastFallTime = currentTime;
        }
    }
    togglePause() {
        if (!this.state.isGameOver) {
            this.state.isPaused = !this.state.isPaused;
        }
    }
    reset() {
        this.board.reset();
        this.currentPiece = null;
        this.nextPiece = this.createRandomTetromino();
        this.state = {
            score: 0,
            level: 1,
            lines: 0,
            isGameOver: false,
            isPaused: false,
        };
        this.lastFallTime = 0;
        this.fallSpeed = INITIAL_FALL_SPEED;
    }
}

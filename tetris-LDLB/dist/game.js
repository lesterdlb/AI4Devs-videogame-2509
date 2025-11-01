import { Board } from './board.js';
import { Tetromino } from './tetromino.js';
import { LINE_POINTS, TETROMINO_TYPES } from './types.js';
import { TIMING_CONFIG, GAME_CONFIG } from './constants.js';
/**
 * Main game controller managing game state, pieces, and game loop
 */
export class Game {
    constructor() {
        this.cachedGhostY = null;
        this.bag = [];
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
        this.fallSpeed = TIMING_CONFIG.INITIAL_FALL_SPEED;
    }
    createRandomTetromino() {
        if (this.bag.length === 0) {
            this.refillBag();
        }
        const randomType = this.bag.pop();
        if (!randomType) {
            throw new Error('Bag should not be empty after refill');
        }
        return new Tetromino(randomType);
    }
    refillBag() {
        this.bag = [...TETROMINO_TYPES];
        for (let i = this.bag.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.bag[i], this.bag[j]] = [this.bag[j], this.bag[i]];
        }
    }
    invalidateGhostCache() {
        this.cachedGhostY = null;
    }
    canPerformAction() {
        return !!(this.currentPiece && !this.state.isPaused && !this.state.isGameOver);
    }
    tryMovement(piece, moveAction, revertAction) {
        moveAction();
        if (!this.board.isValidPosition(piece)) {
            revertAction();
            return false;
        }
        this.invalidateGhostCache();
        return true;
    }
    /**
     * Spawns the next piece and generates a new next piece
     */
    spawnPiece() {
        this.currentPiece = this.nextPiece;
        this.nextPiece = this.createRandomTetromino();
        this.invalidateGhostCache();
        if (!this.board.isValidPosition(this.currentPiece)) {
            this.state.isGameOver = true;
        }
    }
    /**
     * Attempts to move the current piece left
     * @returns True if the move was successful, false otherwise
     */
    moveLeft() {
        const piece = this.currentPiece;
        if (!piece || this.state.isPaused || this.state.isGameOver) {
            return false;
        }
        return this.tryMovement(piece, () => piece.position.x--, () => piece.position.x++);
    }
    /**
     * Attempts to move the current piece right
     * @returns True if the move was successful, false otherwise
     */
    moveRight() {
        const piece = this.currentPiece;
        if (!piece || this.state.isPaused || this.state.isGameOver) {
            return false;
        }
        return this.tryMovement(piece, () => piece.position.x++, () => piece.position.x--);
    }
    /**
     * Attempts to rotate the current piece clockwise
     * @returns True if the rotation was successful, false otherwise
     */
    rotate() {
        const piece = this.currentPiece;
        if (!piece || this.state.isPaused || this.state.isGameOver) {
            return false;
        }
        const originalShape = piece.shape.map(row => [...row]);
        return this.tryMovement(piece, () => piece.rotate(), () => (piece.shape = originalShape));
    }
    /**
     * Instantly drops the current piece to the bottom and locks it
     */
    hardDrop() {
        const piece = this.currentPiece;
        if (!piece || this.state.isPaused || this.state.isGameOver) {
            return;
        }
        const dropY = this.board.getHardDropPosition(piece);
        piece.position.y = dropY;
        this.lockPiece();
    }
    /**
     * Moves the current piece down one row and awards points
     * @returns True if the move was successful, false otherwise
     */
    softDrop() {
        const piece = this.currentPiece;
        if (!piece || this.state.isPaused || this.state.isGameOver) {
            return false;
        }
        piece.position.y++;
        if (!this.board.isValidPosition(piece)) {
            piece.position.y--;
            return false;
        }
        this.state.score += GAME_CONFIG.SOFT_DROP_POINTS;
        this.invalidateGhostCache();
        return true;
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
        this.invalidateGhostCache();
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
        if (linesCleared < 0 || linesCleared >= LINE_POINTS.length) {
            console.warn(`Invalid lines cleared: ${linesCleared}`);
            return;
        }
        const points = LINE_POINTS[linesCleared] * this.state.level;
        this.state.score += points;
    }
    updateLevel() {
        const newLevel = Math.floor(this.state.lines / GAME_CONFIG.LINES_PER_LEVEL) + 1;
        if (newLevel > this.state.level) {
            this.state.level = newLevel;
            this.fallSpeed = Math.max(TIMING_CONFIG.MIN_FALL_SPEED, TIMING_CONFIG.INITIAL_FALL_SPEED -
                (this.state.level - 1) * TIMING_CONFIG.LEVEL_SPEED_DECREASE);
        }
    }
    /**
     * Updates the game state based on elapsed time
     * @param currentTime - Current timestamp from requestAnimationFrame
     */
    update(currentTime) {
        if (this.state.isPaused || this.state.isGameOver) {
            return;
        }
        if (!this.currentPiece) {
            this.spawnPiece();
        }
        const deltaTime = currentTime - this.lastFallTime;
        if (deltaTime > this.fallSpeed * 2) {
            this.lastFallTime = currentTime;
            return;
        }
        if (deltaTime >= this.fallSpeed) {
            this.moveDown();
            this.lastFallTime = currentTime;
        }
    }
    /**
     * Toggles the game pause state
     */
    togglePause() {
        if (!this.state.isGameOver) {
            this.state.isPaused = !this.state.isPaused;
        }
    }
    /**
     * Resets the game to its initial state
     */
    reset() {
        this.board.reset();
        this.currentPiece = null;
        this.nextPiece = this.createRandomTetromino();
        this.bag = [];
        this.cachedGhostY = null;
        this.state = {
            score: 0,
            level: 1,
            lines: 0,
            isGameOver: false,
            isPaused: false,
        };
        this.lastFallTime = 0;
        this.fallSpeed = TIMING_CONFIG.INITIAL_FALL_SPEED;
    }
}

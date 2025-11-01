import { Game } from './game.js';
import { Renderer } from './renderer.js';
import { InputHandler } from './input.js';
import { BOARD_CONFIG, RENDERER_CONFIG } from './constants.js';
class TetrisGame {
    constructor() {
        this.gameLoop = (timestamp) => {
            this.game.update(timestamp);
            this.renderer.render(this.game);
            this.renderer.renderNextPiece(this.game.nextPiece);
            this.updateUI();
            this.animationFrameId = requestAnimationFrame(this.gameLoop);
        };
        const canvas = this.getRequiredElement('game-canvas');
        const previewCanvas = this.getRequiredElement('preview-canvas');
        this.validateCanvas(canvas);
        this.validateCanvas(previewCanvas);
        canvas.width = BOARD_CONFIG.WIDTH * BOARD_CONFIG.BLOCK_SIZE;
        canvas.height = BOARD_CONFIG.HEIGHT * BOARD_CONFIG.BLOCK_SIZE;
        previewCanvas.width = RENDERER_CONFIG.PREVIEW_CANVAS_SIZE;
        previewCanvas.height = RENDERER_CONFIG.PREVIEW_CANVAS_SIZE;
        this.game = new Game();
        this.renderer = new Renderer(canvas, previewCanvas);
        this.inputHandler = new InputHandler(this.game);
        this.animationFrameId = null;
        this.scoreElement = this.getRequiredElement('score');
        this.levelElement = this.getRequiredElement('level');
        this.linesElement = this.getRequiredElement('lines');
        this.pauseButton = this.getRequiredElement('pause-button');
        this.restartButton = this.getRequiredElement('restart-button');
        this.setupButtons();
        this.start();
    }
    getRequiredElement(id) {
        const element = document.getElementById(id);
        if (!element) {
            throw new Error(`Required element with id '${id}' not found in the DOM`);
        }
        return element;
    }
    validateCanvas(canvas) {
        if (!canvas.getContext) {
            throw new Error('Canvas element does not support getContext');
        }
    }
    setupButtons() {
        this.pauseButton.addEventListener('click', () => {
            this.game.togglePause();
            this.updatePauseButton();
            this.pauseButton.blur();
        });
        this.restartButton.addEventListener('click', () => {
            this.restart();
            this.restartButton.blur();
        });
    }
    updateUI() {
        this.scoreElement.textContent = this.game.state.score.toString();
        this.levelElement.textContent = this.game.state.level.toString();
        this.linesElement.textContent = this.game.state.lines.toString();
        this.updatePauseButton();
    }
    updatePauseButton() {
        if (this.game.state.isGameOver) {
            this.pauseButton.disabled = true;
            this.pauseButton.textContent = 'Pause';
        }
        else {
            this.pauseButton.disabled = false;
            this.pauseButton.textContent = this.game.state.isPaused ? 'Resume' : 'Pause';
        }
    }
    start() {
        this.animationFrameId = requestAnimationFrame(this.gameLoop);
    }
    restart() {
        if (this.animationFrameId !== null) {
            cancelAnimationFrame(this.animationFrameId);
        }
        this.game.reset();
        this.start();
    }
    destroy() {
        if (this.animationFrameId !== null) {
            cancelAnimationFrame(this.animationFrameId);
            this.animationFrameId = null;
        }
        this.inputHandler.destroy();
    }
}
let tetrisGame = null;
document.addEventListener('DOMContentLoaded', () => {
    tetrisGame = new TetrisGame();
});
window.addEventListener('beforeunload', () => {
    tetrisGame === null || tetrisGame === void 0 ? void 0 : tetrisGame.destroy();
});

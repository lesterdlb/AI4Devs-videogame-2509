import { Game } from './game.js';
import { Renderer } from './renderer.js';
import { InputHandler } from './input.js';
import { BOARD_CONFIG, RENDERER_CONFIG } from './constants.js';

class TetrisGame {
	private game: Game;
	private renderer: Renderer;
	private inputHandler: InputHandler;
	private animationFrameId: number | null;
	private scoreElement: HTMLElement;
	private levelElement: HTMLElement;
	private linesElement: HTMLElement;
	private pauseButton: HTMLButtonElement;
	private restartButton: HTMLButtonElement;

	constructor() {
		const canvas = this.getRequiredElement<HTMLCanvasElement>('game-canvas');
		const previewCanvas = this.getRequiredElement<HTMLCanvasElement>('preview-canvas');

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

		this.scoreElement = this.getRequiredElement<HTMLElement>('score');
		this.levelElement = this.getRequiredElement<HTMLElement>('level');
		this.linesElement = this.getRequiredElement<HTMLElement>('lines');
		this.pauseButton = this.getRequiredElement<HTMLButtonElement>('pause-button');
		this.restartButton = this.getRequiredElement<HTMLButtonElement>('restart-button');

		this.setupButtons();
		this.start();
	}

	private getRequiredElement<T extends HTMLElement>(id: string): T {
		const element = document.getElementById(id) as T | null;
		if (!element) {
			throw new Error(`Required element with id '${id}' not found in the DOM`);
		}
		return element;
	}

	private validateCanvas(canvas: HTMLCanvasElement): void {
		if (!canvas.getContext) {
			throw new Error('Canvas element does not support getContext');
		}
	}

	private setupButtons(): void {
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

	private updateUI(): void {
		this.scoreElement.textContent = this.game.state.score.toString();
		this.levelElement.textContent = this.game.state.level.toString();
		this.linesElement.textContent = this.game.state.lines.toString();
		this.updatePauseButton();
	}

	private updatePauseButton(): void {
		if (this.game.state.isGameOver) {
			this.pauseButton.disabled = true;
			this.pauseButton.textContent = 'Pause';
		} else {
			this.pauseButton.disabled = false;
			this.pauseButton.textContent = this.game.state.isPaused ? 'Resume' : 'Pause';
		}
	}

	private gameLoop = (timestamp: number): void => {
		this.game.update(timestamp);
		this.renderer.render(this.game);
		this.renderer.renderNextPiece(this.game.nextPiece);
		this.updateUI();

		this.animationFrameId = requestAnimationFrame(this.gameLoop);
	};

	private start(): void {
		this.animationFrameId = requestAnimationFrame(this.gameLoop);
	}

	private restart(): void {
		if (this.animationFrameId !== null) {
			cancelAnimationFrame(this.animationFrameId);
		}
		this.game.reset();
		this.start();
	}

	public destroy(): void {
		if (this.animationFrameId !== null) {
			cancelAnimationFrame(this.animationFrameId);
			this.animationFrameId = null;
		}
		this.inputHandler.destroy();
	}
}

let tetrisGame: TetrisGame | null = null;

document.addEventListener('DOMContentLoaded', () => {
	tetrisGame = new TetrisGame();
});

window.addEventListener('beforeunload', () => {
	tetrisGame?.destroy();
});

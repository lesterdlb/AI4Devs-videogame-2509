import { Game } from './game.js';
import { Renderer } from './renderer.js';
import { InputHandler } from './input.js';
import { BOARD_WIDTH, BOARD_HEIGHT, BLOCK_SIZE } from './types.js';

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
		const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
		const previewCanvas = document.getElementById('preview-canvas') as HTMLCanvasElement;

		canvas.width = BOARD_WIDTH * BLOCK_SIZE;
		canvas.height = BOARD_HEIGHT * BLOCK_SIZE;
		previewCanvas.width = 80;
		previewCanvas.height = 80;

		this.game = new Game();
		this.renderer = new Renderer(canvas, previewCanvas);
		this.inputHandler = new InputHandler(this.game);
		this.animationFrameId = null;

		this.scoreElement = document.getElementById('score')!;
		this.levelElement = document.getElementById('level')!;
		this.linesElement = document.getElementById('lines')!;
		this.pauseButton = document.getElementById('pause-button') as HTMLButtonElement;
		this.restartButton = document.getElementById('restart-button') as HTMLButtonElement;

		this.setupButtons();
		this.start();
	}

	private setupButtons(): void {
		this.pauseButton.addEventListener('click', () => {
			this.game.togglePause();
			this.updatePauseButton();
		});

		this.restartButton.addEventListener('click', () => {
			this.restart();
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
}

document.addEventListener('DOMContentLoaded', () => {
	new TetrisGame();
});

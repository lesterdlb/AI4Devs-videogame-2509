import { Game } from './game.js';
import { Tetromino } from './tetromino.js';
import { BOARD_CONFIG, RENDERER_CONFIG } from './constants.js';

/**
 * Handles all rendering operations for the game board and UI
 */
export class Renderer {
	private ctx: CanvasRenderingContext2D;
	private previewCtx: CanvasRenderingContext2D;
	private gradientCache: Map<string, CanvasGradient>;
	private previewGradientCache: Map<string, CanvasGradient>;

	constructor(canvas: HTMLCanvasElement, previewCanvas: HTMLCanvasElement) {
		const context = canvas.getContext('2d');
		const previewContext = previewCanvas.getContext('2d');

		if (!context || !previewContext) {
			throw new Error('Could not get canvas context');
		}

		this.ctx = context;
		this.previewCtx = previewContext;
		this.gradientCache = new Map();
		this.previewGradientCache = new Map();
	}

	private getGradient(color: string): CanvasGradient {
		if (!this.gradientCache.has(color)) {
			const gradient = this.ctx.createLinearGradient(
				0,
				0,
				BOARD_CONFIG.BLOCK_SIZE,
				BOARD_CONFIG.BLOCK_SIZE
			);
			gradient.addColorStop(
				0,
				this.lightenColor(color, RENDERER_CONFIG.COLOR_LIGHTEN_AMOUNT)
			);
			gradient.addColorStop(1, color);
			this.gradientCache.set(color, gradient);
		}
		return this.gradientCache.get(color)!;
	}

	private getPreviewGradient(color: string): CanvasGradient {
		if (!this.previewGradientCache.has(color)) {
			const blockSize = RENDERER_CONFIG.PREVIEW_BLOCK_SIZE;
			const gradient = this.previewCtx.createLinearGradient(0, 0, blockSize, blockSize);
			gradient.addColorStop(
				0,
				this.lightenColor(color, RENDERER_CONFIG.COLOR_LIGHTEN_AMOUNT)
			);
			gradient.addColorStop(1, color);
			this.previewGradientCache.set(color, gradient);
		}
		return this.previewGradientCache.get(color)!;
	}

	private lightenColor(color: string, percent: number): string {
		const num = parseInt(color.replace('#', ''), 16);
		const r = Math.min(255, ((num >> 16) & 0xff) + percent);
		const g = Math.min(255, ((num >> 8) & 0xff) + percent);
		const b = Math.min(255, (num & 0xff) + percent);
		return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
	}

	private drawBlock(x: number, y: number, color: string): void {
		const pixelX = x * BOARD_CONFIG.BLOCK_SIZE;
		const pixelY = y * BOARD_CONFIG.BLOCK_SIZE;

		this.ctx.fillStyle = this.getGradient(color);
		this.ctx.fillRect(pixelX, pixelY, BOARD_CONFIG.BLOCK_SIZE, BOARD_CONFIG.BLOCK_SIZE);

		this.ctx.strokeStyle = RENDERER_CONFIG.BLOCK_STROKE_COLOR;
		this.ctx.lineWidth = RENDERER_CONFIG.BLOCK_STROKE_WIDTH;
		this.ctx.strokeRect(pixelX, pixelY, BOARD_CONFIG.BLOCK_SIZE, BOARD_CONFIG.BLOCK_SIZE);
	}

	private drawGhostPiece(game: Game): void {
		if (!game.currentPiece) {
			return;
		}

		if (game.cachedGhostY === null) {
			game.cachedGhostY = game.board.getHardDropPosition(game.currentPiece);
		}

		const ghostY = game.cachedGhostY;
		const blocks = game.currentPiece.getBlocks();

		this.ctx.fillStyle = RENDERER_CONFIG.GHOST_FILL_COLOR;
		this.ctx.strokeStyle = RENDERER_CONFIG.GHOST_STROKE_COLOR;
		this.ctx.lineWidth = RENDERER_CONFIG.BLOCK_STROKE_WIDTH;

		for (const block of blocks) {
			const x = block.x * BOARD_CONFIG.BLOCK_SIZE;
			const y = (ghostY + (block.y - game.currentPiece.position.y)) * BOARD_CONFIG.BLOCK_SIZE;
			this.ctx.fillRect(x, y, BOARD_CONFIG.BLOCK_SIZE, BOARD_CONFIG.BLOCK_SIZE);
			this.ctx.strokeRect(x, y, BOARD_CONFIG.BLOCK_SIZE, BOARD_CONFIG.BLOCK_SIZE);
		}
	}

	private drawOverlay(text: string, backgroundColor: string): void {
		const canvasWidth = BOARD_CONFIG.WIDTH * BOARD_CONFIG.BLOCK_SIZE;
		const canvasHeight = BOARD_CONFIG.HEIGHT * BOARD_CONFIG.BLOCK_SIZE;

		this.ctx.fillStyle = backgroundColor;
		this.ctx.fillRect(0, 0, canvasWidth, canvasHeight);

		this.ctx.fillStyle = RENDERER_CONFIG.TEXT_COLOR;
		this.ctx.font = RENDERER_CONFIG.TEXT_FONT;
		this.ctx.textAlign = 'center';
		this.ctx.fillText(text, canvasWidth / 2, canvasHeight / 2);
	}

	/**
	 * Renders the current game state to the main canvas
	 * @param game - The game instance to render
	 */
	public render(game: Game): void {
		const canvasWidth = BOARD_CONFIG.WIDTH * BOARD_CONFIG.BLOCK_SIZE;
		const canvasHeight = BOARD_CONFIG.HEIGHT * BOARD_CONFIG.BLOCK_SIZE;

		this.ctx.fillStyle = RENDERER_CONFIG.BACKGROUND_COLOR;
		this.ctx.fillRect(0, 0, canvasWidth, canvasHeight);

		for (let y = 0; y < BOARD_CONFIG.HEIGHT; y++) {
			for (let x = 0; x < BOARD_CONFIG.WIDTH; x++) {
				const color = game.board.grid[y][x];
				if (color) {
					this.drawBlock(x, y, color);
				}
			}
		}

		this.drawGhostPiece(game);

		if (game.currentPiece) {
			const blocks = game.currentPiece.getBlocks();
			for (const block of blocks) {
				if (block.y >= 0) {
					this.drawBlock(block.x, block.y, game.currentPiece.color);
				}
			}
		}

		if (game.state.isGameOver) {
			this.drawOverlay('GAME OVER', RENDERER_CONFIG.OVERLAY_GAME_OVER);
		} else if (game.state.isPaused) {
			this.drawOverlay('PAUSED', RENDERER_CONFIG.OVERLAY_PAUSED);
		}
	}

	/**
	 * Renders the next piece preview to the preview canvas
	 * @param tetromino - The tetromino to preview
	 */
	public renderNextPiece(tetromino: Tetromino): void {
		const canvasSize = RENDERER_CONFIG.PREVIEW_CANVAS_SIZE;
		const blockSize = RENDERER_CONFIG.PREVIEW_BLOCK_SIZE;
		const gridSize = RENDERER_CONFIG.PREVIEW_GRID_SIZE;

		this.previewCtx.fillStyle = RENDERER_CONFIG.BACKGROUND_COLOR;
		this.previewCtx.fillRect(0, 0, canvasSize, canvasSize);

		const offsetX = (gridSize - tetromino.shape.length) / 2;
		const offsetY = (gridSize - tetromino.shape.length) / 2;

		for (let y = 0; y < tetromino.shape.length; y++) {
			for (let x = 0; x < tetromino.shape[y].length; x++) {
				if (tetromino.shape[y][x]) {
					const pixelX = (offsetX + x) * blockSize;
					const pixelY = (offsetY + y) * blockSize;

					this.previewCtx.fillStyle = this.getPreviewGradient(tetromino.color);
					this.previewCtx.fillRect(pixelX, pixelY, blockSize, blockSize);

					this.previewCtx.strokeStyle = RENDERER_CONFIG.BLOCK_STROKE_COLOR;
					this.previewCtx.lineWidth = 1;
					this.previewCtx.strokeRect(pixelX, pixelY, blockSize, blockSize);
				}
			}
		}
	}
}

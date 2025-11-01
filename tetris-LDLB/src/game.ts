import { Board } from './board.js';
import { Tetromino } from './tetromino.js';
import {
	GameState,
	TetrominoType,
	LINE_POINTS,
	INITIAL_FALL_SPEED,
	LEVEL_SPEED_DECREASE,
	LINES_PER_LEVEL,
} from './types.js';

export class Game {
	public board: Board;
	public currentPiece: Tetromino | null;
	public nextPiece: Tetromino;
	public state: GameState;
	private lastFallTime: number;
	private fallSpeed: number;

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

	private createRandomTetromino(): Tetromino {
		const types: TetrominoType[] = ['I', 'O', 'T', 'S', 'Z', 'J', 'L'];
		const randomType = types[Math.floor(Math.random() * types.length)];
		return new Tetromino(randomType);
	}

	public spawnPiece(): void {
		this.currentPiece = this.nextPiece;
		this.nextPiece = this.createRandomTetromino();

		if (!this.board.isValidPosition(this.currentPiece)) {
			this.state.isGameOver = true;
		}
	}

	public moveLeft(): boolean {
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

	public moveRight(): boolean {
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

	public rotate(): boolean {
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

	public hardDrop(): void {
		if (!this.currentPiece || this.state.isPaused || this.state.isGameOver) {
			return;
		}

		const dropY = this.board.getHardDropPosition(this.currentPiece);
		this.currentPiece.position.y = dropY;
		this.lockPiece();
	}

	private moveDown(): boolean {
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

	private lockPiece(): void {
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

	private updateScore(linesCleared: number): void {
		const points = LINE_POINTS[linesCleared] * this.state.level;
		this.state.score += points;
	}

	private updateLevel(): void {
		const newLevel = Math.floor(this.state.lines / LINES_PER_LEVEL) + 1;
		if (newLevel > this.state.level) {
			this.state.level = newLevel;
			this.fallSpeed = Math.max(
				100,
				INITIAL_FALL_SPEED - (this.state.level - 1) * LEVEL_SPEED_DECREASE
			);
		}
	}

	public update(currentTime: number): void {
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

	public togglePause(): void {
		if (!this.state.isGameOver) {
			this.state.isPaused = !this.state.isPaused;
		}
	}

	public reset(): void {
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

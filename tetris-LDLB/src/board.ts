import { BOARD_WIDTH, BOARD_HEIGHT } from './types.js';
import { Tetromino } from './tetromino.js';

export class Board {
	public grid: (string | null)[][];

	constructor() {
		this.grid = this.createEmptyGrid();
	}

	private createEmptyGrid(): (string | null)[][] {
		return Array.from({ length: BOARD_HEIGHT }, () => Array(BOARD_WIDTH).fill(null));
	}

	public isValidPosition(tetromino: Tetromino): boolean {
		const blocks = tetromino.getBlocks();

		for (const block of blocks) {
			if (
				block.x < 0 ||
				block.x >= BOARD_WIDTH ||
				block.y >= BOARD_HEIGHT ||
				(block.y >= 0 && this.grid[block.y][block.x] !== null)
			) {
				return false;
			}
		}

		return true;
	}

	public placeTetromino(tetromino: Tetromino): void {
		const blocks = tetromino.getBlocks();

		for (const block of blocks) {
			if (block.y >= 0 && block.y < BOARD_HEIGHT) {
				this.grid[block.y][block.x] = tetromino.color;
			}
		}
	}

	public clearLines(): number {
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

	public reset(): void {
		this.grid = this.createEmptyGrid();
	}

	public getHardDropPosition(tetromino: Tetromino): number {
		let dropY = tetromino.position.y;
		const testTetromino = tetromino.clone();

		while (this.isValidPosition(testTetromino)) {
			dropY = testTetromino.position.y;
			testTetromino.position.y++;
		}

		return dropY;
	}
}

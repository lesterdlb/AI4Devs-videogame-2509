import { Position, TetrominoType, TETROMINO_SHAPES, TETROMINO_COLORS } from './types.js';
import { GAME_CONFIG } from './constants.js';

/**
 * Represents a Tetris piece (tetromino) with its shape, color, and position
 */
export class Tetromino {
	public type: TetrominoType;
	public shape: number[][];
	public color: string;
	public position: Position;

	constructor(type: TetrominoType) {
		this.type = type;
		this.shape = this.copyShape(TETROMINO_SHAPES[type]);
		this.color = TETROMINO_COLORS[type];
		this.position = { ...GAME_CONFIG.SPAWN_POSITION };
	}

	private copyShape(shape: number[][]): number[][] {
		return shape.map(row => [...row]);
	}

	/**
	 * Rotates the tetromino 90 degrees clockwise
	 */
	public rotate(): void {
		this.shape = this.rotateMatrix90Clockwise(this.shape);
	}

	private rotateMatrix90Clockwise(matrix: number[][]): number[][] {
		const n = matrix.length;
		const rotated: number[][] = [];

		for (let i = 0; i < n; i++) {
			rotated[i] = [];
			for (let j = 0; j < n; j++) {
				rotated[i][j] = matrix[n - 1 - j][i];
			}
		}

		return rotated;
	}

	/**
	 * Returns the absolute positions of all filled blocks in the tetromino
	 * @returns Array of positions for each filled block
	 */
	public getBlocks(): Position[] {
		const blocks: Position[] = [];
		for (let y = 0; y < this.shape.length; y++) {
			for (let x = 0; x < this.shape[y].length; x++) {
				if (this.shape[y][x]) {
					blocks.push({
						x: this.position.x + x,
						y: this.position.y + y,
					});
				}
			}
		}
		return blocks;
	}

	/**
	 * Creates a deep copy of this tetromino
	 * @returns A new Tetromino instance with the same properties
	 */
	public clone(): Tetromino {
		const cloned = new Tetromino(this.type);
		cloned.shape = this.copyShape(this.shape);
		cloned.position = { ...this.position };
		return cloned;
	}
}

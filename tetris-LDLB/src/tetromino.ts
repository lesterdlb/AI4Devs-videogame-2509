import { Position, TetrominoType, TETROMINO_SHAPES, TETROMINO_COLORS } from './types.js';

export class Tetromino {
	public type: TetrominoType;
	public shape: number[][];
	public color: string;
	public position: Position;

	constructor(type: TetrominoType) {
		this.type = type;
		this.shape = this.copyShape(TETROMINO_SHAPES[type]);
		this.color = TETROMINO_COLORS[type];
		this.position = { x: 3, y: 0 };
	}

	private copyShape(shape: number[][]): number[][] {
		return shape.map(row => [...row]);
	}

	public rotate(): void {
		const n = this.shape.length;
		const rotated: number[][] = [];

		for (let i = 0; i < n; i++) {
			rotated[i] = [];
			for (let j = 0; j < n; j++) {
				rotated[i][j] = this.shape[n - 1 - j][i];
			}
		}

		this.shape = rotated;
	}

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

	public clone(): Tetromino {
		const cloned = new Tetromino(this.type);
		cloned.shape = this.copyShape(this.shape);
		cloned.position = { ...this.position };
		return cloned;
	}
}

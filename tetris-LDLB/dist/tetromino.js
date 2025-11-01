import { TETROMINO_SHAPES, TETROMINO_COLORS } from './types.js';
import { GAME_CONFIG } from './constants.js';
/**
 * Represents a Tetris piece (tetromino) with its shape, color, and position
 */
export class Tetromino {
    constructor(type) {
        this.type = type;
        this.shape = this.copyShape(TETROMINO_SHAPES[type]);
        this.color = TETROMINO_COLORS[type];
        this.position = Object.assign({}, GAME_CONFIG.SPAWN_POSITION);
    }
    copyShape(shape) {
        return shape.map(row => [...row]);
    }
    /**
     * Rotates the tetromino 90 degrees clockwise
     */
    rotate() {
        this.shape = this.rotateMatrix90Clockwise(this.shape);
    }
    rotateMatrix90Clockwise(matrix) {
        const n = matrix.length;
        const rotated = [];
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
    getBlocks() {
        const blocks = [];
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
    clone() {
        const cloned = new Tetromino(this.type);
        cloned.shape = this.copyShape(this.shape);
        cloned.position = Object.assign({}, this.position);
        return cloned;
    }
}

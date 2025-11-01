/**
 * Represents a 2D coordinate position on the game board
 */
export interface Position {
	x: number;
	y: number;
}

/**
 * The seven standard Tetris piece types
 */
export type TetrominoType = 'I' | 'O' | 'T' | 'S' | 'Z' | 'J' | 'L';

/**
 * Represents the current state of the game
 */
export interface GameState {
	score: number;
	level: number;
	lines: number;
	isGameOver: boolean;
	isPaused: boolean;
}

/**
 * Array of all tetromino types for random selection
 */
export const TETROMINO_TYPES: readonly TetrominoType[] = [
	'I',
	'O',
	'T',
	'S',
	'Z',
	'J',
	'L',
] as const;

/**
 * Shape matrices for each tetromino type (1 = filled, 0 = empty)
 */
export const TETROMINO_SHAPES: Record<TetrominoType, number[][]> = {
	I: [
		[0, 0, 0, 0],
		[1, 1, 1, 1],
		[0, 0, 0, 0],
		[0, 0, 0, 0],
	],
	O: [
		[1, 1],
		[1, 1],
	],
	T: [
		[0, 1, 0],
		[1, 1, 1],
		[0, 0, 0],
	],
	S: [
		[0, 1, 1],
		[1, 1, 0],
		[0, 0, 0],
	],
	Z: [
		[1, 1, 0],
		[0, 1, 1],
		[0, 0, 0],
	],
	J: [
		[1, 0, 0],
		[1, 1, 1],
		[0, 0, 0],
	],
	L: [
		[0, 0, 1],
		[1, 1, 1],
		[0, 0, 0],
	],
};

/**
 * Color mapping for each tetromino type
 */
export const TETROMINO_COLORS: Record<TetrominoType, string> = {
	I: '#00f0f0',
	O: '#f0f000',
	T: '#a000f0',
	S: '#00f000',
	Z: '#f00000',
	J: '#0000f0',
	L: '#f0a000',
};

/**
 * Points awarded for clearing lines (indexed by number of lines cleared)
 * [0 lines, 1 line, 2 lines, 3 lines, 4 lines]
 */
export const LINE_POINTS: readonly number[] = [0, 40, 100, 300, 1200] as const;

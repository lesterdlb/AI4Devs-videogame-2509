export interface Position {
	x: number;
	y: number;
}

export interface TetrominoShape {
	shape: number[][];
	color: string;
}

export type TetrominoType = 'I' | 'O' | 'T' | 'S' | 'Z' | 'J' | 'L';

export interface GameState {
	score: number;
	level: number;
	lines: number;
	isGameOver: boolean;
	isPaused: boolean;
}

export const BOARD_WIDTH = 10;
export const BOARD_HEIGHT = 20;
export const BLOCK_SIZE = 30;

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

export const TETROMINO_COLORS: Record<TetrominoType, string> = {
	I: '#00f0f0',
	O: '#f0f000',
	T: '#a000f0',
	S: '#00f000',
	Z: '#f00000',
	J: '#0000f0',
	L: '#f0a000',
};

export const LINE_POINTS = [0, 40, 100, 300, 1200];

export const INITIAL_FALL_SPEED = 1000;
export const LEVEL_SPEED_DECREASE = 100;
export const LINES_PER_LEVEL = 10;

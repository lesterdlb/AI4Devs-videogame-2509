import { Position } from './types.js';

export const BOARD_CONFIG = {
	WIDTH: 10,
	HEIGHT: 20,
	BLOCK_SIZE: 30,
} as const;

export const TIMING_CONFIG = {
	INITIAL_FALL_SPEED: 1000,
	LEVEL_SPEED_DECREASE: 100,
	MIN_FALL_SPEED: 100,
} as const;

export const GAME_CONFIG = {
	LINES_PER_LEVEL: 10,
	SPAWN_POSITION: { x: 3, y: 0 } as Position,
	SOFT_DROP_POINTS: 1,
} as const;

export const RENDERER_CONFIG = {
	PREVIEW_CANVAS_SIZE: 80,
	PREVIEW_BLOCK_SIZE: 20,
	PREVIEW_GRID_SIZE: 4,
	COLOR_LIGHTEN_AMOUNT: 40,
	BACKGROUND_COLOR: '#1a1a2e',
	BLOCK_STROKE_COLOR: 'rgba(0, 0, 0, 0.3)',
	BLOCK_STROKE_WIDTH: 2,
	GHOST_FILL_COLOR: 'rgba(255, 255, 255, 0.2)',
	GHOST_STROKE_COLOR: 'rgba(255, 255, 255, 0.5)',
	OVERLAY_GAME_OVER: 'rgba(0, 0, 0, 0.7)',
	OVERLAY_PAUSED: 'rgba(0, 0, 0, 0.5)',
	TEXT_COLOR: '#ffffff',
	TEXT_FONT: 'bold 32px Arial',
} as const;

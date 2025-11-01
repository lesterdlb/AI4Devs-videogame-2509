import { Game } from './game.js';

/**
 * Handles keyboard input and delegates to game actions
 */
export class InputHandler {
	private game: Game;
	private pressedKeys: Set<string>;
	private boundKeyDown: (event: KeyboardEvent) => void;
	private boundKeyUp: (event: KeyboardEvent) => void;

	constructor(game: Game) {
		this.game = game;
		this.pressedKeys = new Set();

		this.boundKeyDown = this.onKeyDown.bind(this);
		this.boundKeyUp = this.onKeyUp.bind(this);

		this.setupEventListeners();
	}

	private setupEventListeners(): void {
		document.addEventListener('keydown', this.boundKeyDown);
		document.addEventListener('keyup', this.boundKeyUp);
	}

	private onKeyDown(event: KeyboardEvent): void {
		if (this.pressedKeys.has(event.key)) {
			return;
		}

		this.pressedKeys.add(event.key);
		this.handleKeyDown(event.key);
	}

	private onKeyUp(event: KeyboardEvent): void {
		this.pressedKeys.delete(event.key);
	}

	private handleKeyDown(key: string): void {
		switch (key) {
			case 'ArrowLeft':
				this.game.moveLeft();
				break;
			case 'ArrowRight':
				this.game.moveRight();
				break;
			case 'ArrowUp':
				this.game.rotate();
				break;
			case 'ArrowDown':
				this.game.softDrop();
				break;
			case ' ':
				this.game.hardDrop();
				break;
			case 'p':
			case 'P':
				this.game.togglePause();
				break;
		}
	}

	/**
	 * Removes event listeners and cleans up resources
	 */
	public destroy(): void {
		document.removeEventListener('keydown', this.boundKeyDown);
		document.removeEventListener('keyup', this.boundKeyUp);
		this.pressedKeys.clear();
	}
}

import { Game } from './game.js';

export class InputHandler {
	private game: Game;
	private pressedKeys: Set<string>;

	constructor(game: Game) {
		this.game = game;
		this.pressedKeys = new Set();
		this.setupEventListeners();
	}

	private setupEventListeners(): void {
		document.addEventListener('keydown', event => {
			if (this.pressedKeys.has(event.key)) {
				return;
			}

			this.pressedKeys.add(event.key);
			this.handleKeyDown(event.key);
		});

		document.addEventListener('keyup', event => {
			this.pressedKeys.delete(event.key);
		});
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
			case ' ':
				this.game.hardDrop();
				break;
			case 'p':
			case 'P':
				this.game.togglePause();
				break;
		}
	}
}

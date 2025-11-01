/**
 * Handles keyboard input and delegates to game actions
 */
export class InputHandler {
    constructor(game) {
        this.game = game;
        this.pressedKeys = new Set();
        this.boundKeyDown = this.onKeyDown.bind(this);
        this.boundKeyUp = this.onKeyUp.bind(this);
        this.setupEventListeners();
    }
    setupEventListeners() {
        document.addEventListener('keydown', this.boundKeyDown);
        document.addEventListener('keyup', this.boundKeyUp);
    }
    onKeyDown(event) {
        if (this.pressedKeys.has(event.key)) {
            return;
        }
        this.pressedKeys.add(event.key);
        this.handleKeyDown(event.key);
    }
    onKeyUp(event) {
        this.pressedKeys.delete(event.key);
    }
    handleKeyDown(key) {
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
    destroy() {
        document.removeEventListener('keydown', this.boundKeyDown);
        document.removeEventListener('keyup', this.boundKeyUp);
        this.pressedKeys.clear();
    }
}

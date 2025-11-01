export class InputHandler {
    constructor(game) {
        this.game = game;
        this.pressedKeys = new Set();
        this.setupEventListeners();
    }
    setupEventListeners() {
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

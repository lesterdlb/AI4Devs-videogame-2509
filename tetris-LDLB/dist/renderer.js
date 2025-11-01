import { BOARD_WIDTH, BOARD_HEIGHT, BLOCK_SIZE } from './types.js';
export class Renderer {
    constructor(canvas, previewCanvas) {
        const context = canvas.getContext('2d');
        const previewContext = previewCanvas.getContext('2d');
        if (!context || !previewContext) {
            throw new Error('Could not get canvas context');
        }
        this.ctx = context;
        this.previewCtx = previewContext;
    }
    createGradient(color, x, y) {
        const gradient = this.ctx.createLinearGradient(x, y, x + BLOCK_SIZE, y + BLOCK_SIZE);
        gradient.addColorStop(0, this.lightenColor(color, 40));
        gradient.addColorStop(1, color);
        return gradient;
    }
    lightenColor(color, percent) {
        const num = parseInt(color.replace('#', ''), 16);
        const r = Math.min(255, ((num >> 16) & 0xff) + percent);
        const g = Math.min(255, ((num >> 8) & 0xff) + percent);
        const b = Math.min(255, (num & 0xff) + percent);
        return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
    }
    drawBlock(x, y, color) {
        const pixelX = x * BLOCK_SIZE;
        const pixelY = y * BLOCK_SIZE;
        this.ctx.fillStyle = this.createGradient(color, pixelX, pixelY);
        this.ctx.fillRect(pixelX, pixelY, BLOCK_SIZE, BLOCK_SIZE);
        this.ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(pixelX, pixelY, BLOCK_SIZE, BLOCK_SIZE);
    }
    drawGhostPiece(game) {
        if (!game.currentPiece) {
            return;
        }
        const ghostY = game.board.getHardDropPosition(game.currentPiece);
        const blocks = game.currentPiece.getBlocks();
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
        this.ctx.lineWidth = 2;
        for (const block of blocks) {
            const x = block.x * BLOCK_SIZE;
            const y = (ghostY + (block.y - game.currentPiece.position.y)) * BLOCK_SIZE;
            this.ctx.fillRect(x, y, BLOCK_SIZE, BLOCK_SIZE);
            this.ctx.strokeRect(x, y, BLOCK_SIZE, BLOCK_SIZE);
        }
    }
    render(game) {
        this.ctx.fillStyle = '#1a1a2e';
        this.ctx.fillRect(0, 0, BOARD_WIDTH * BLOCK_SIZE, BOARD_HEIGHT * BLOCK_SIZE);
        for (let y = 0; y < BOARD_HEIGHT; y++) {
            for (let x = 0; x < BOARD_WIDTH; x++) {
                const color = game.board.grid[y][x];
                if (color) {
                    this.drawBlock(x, y, color);
                }
            }
        }
        this.drawGhostPiece(game);
        if (game.currentPiece) {
            const blocks = game.currentPiece.getBlocks();
            for (const block of blocks) {
                if (block.y >= 0) {
                    this.drawBlock(block.x, block.y, game.currentPiece.color);
                }
            }
        }
        if (game.state.isGameOver) {
            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
            this.ctx.fillRect(0, 0, BOARD_WIDTH * BLOCK_SIZE, BOARD_HEIGHT * BLOCK_SIZE);
            this.ctx.fillStyle = '#ffffff';
            this.ctx.font = 'bold 32px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText('GAME OVER', (BOARD_WIDTH * BLOCK_SIZE) / 2, (BOARD_HEIGHT * BLOCK_SIZE) / 2);
        }
        if (game.state.isPaused && !game.state.isGameOver) {
            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
            this.ctx.fillRect(0, 0, BOARD_WIDTH * BLOCK_SIZE, BOARD_HEIGHT * BLOCK_SIZE);
            this.ctx.fillStyle = '#ffffff';
            this.ctx.font = 'bold 32px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText('PAUSED', (BOARD_WIDTH * BLOCK_SIZE) / 2, (BOARD_HEIGHT * BLOCK_SIZE) / 2);
        }
    }
    renderNextPiece(tetromino) {
        const previewSize = 4;
        const blockSize = 20;
        this.previewCtx.fillStyle = '#1a1a2e';
        this.previewCtx.fillRect(0, 0, previewSize * blockSize, previewSize * blockSize);
        const offsetX = (previewSize - tetromino.shape.length) / 2;
        const offsetY = (previewSize - tetromino.shape.length) / 2;
        for (let y = 0; y < tetromino.shape.length; y++) {
            for (let x = 0; x < tetromino.shape[y].length; x++) {
                if (tetromino.shape[y][x]) {
                    const pixelX = (offsetX + x) * blockSize;
                    const pixelY = (offsetY + y) * blockSize;
                    const gradient = this.previewCtx.createLinearGradient(pixelX, pixelY, pixelX + blockSize, pixelY + blockSize);
                    gradient.addColorStop(0, this.lightenColor(tetromino.color, 40));
                    gradient.addColorStop(1, tetromino.color);
                    this.previewCtx.fillStyle = gradient;
                    this.previewCtx.fillRect(pixelX, pixelY, blockSize, blockSize);
                    this.previewCtx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
                    this.previewCtx.lineWidth = 1;
                    this.previewCtx.strokeRect(pixelX, pixelY, blockSize, blockSize);
                }
            }
        }
    }
}

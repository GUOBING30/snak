// 渲染器模块
import { CONFIG } from './config.js';

export class Renderer {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.cellSize = 0;
        this.resize();
    }

    /**
     * 调整画布大小
     */
    resize() {
        const container = this.canvas.parentElement;
        const maxSize = Math.min(container.clientWidth, container.clientHeight);

        // 确保是偶数倍
        const adjustedSize = Math.floor(maxSize / CONFIG.CELL_COUNT) * CONFIG.CELL_COUNT;
        this.cellSize = adjustedSize / CONFIG.CELL_COUNT;

        this.canvas.width = adjustedSize;
        this.canvas.height = adjustedSize;
        this.canvas.style.width = adjustedSize + 'px';
        this.canvas.style.height = adjustedSize + 'px';
    }

    /**
     * 清空画布
     */
    clear() {
        this.ctx.fillStyle = CONFIG.COLORS.background;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }

    /**
     * 绘制网格（可选）
     */
    drawGrid() {
        this.ctx.strokeStyle = CONFIG.COLORS.grid;
        this.ctx.lineWidth = 0.5;

        for (let i = 0; i <= CONFIG.CELL_COUNT; i++) {
            const pos = i * this.cellSize;

            // 垂直线
            this.ctx.beginPath();
            this.ctx.moveTo(pos, 0);
            this.ctx.lineTo(pos, this.canvas.height);
            this.ctx.stroke();

            // 水平线
            this.ctx.beginPath();
            this.ctx.moveTo(0, pos);
            this.ctx.lineTo(this.canvas.width, pos);
            this.ctx.stroke();
        }
    }

    /**
     * 绘制蛇
     * @param {Snake} snake
     */
    drawSnake(snake) {
        const body = snake.body;

        body.forEach((segment, index) => {
            const x = segment.x * this.cellSize;
            const y = segment.y * this.cellSize;

            // 选择颜色
            let color;
            if (index === 0) {
                color = CONFIG.COLORS.snake.head;
            } else {
                const colorIndex = (index - 1) % CONFIG.COLORS.snake.body.length;
                color = CONFIG.COLORS.snake.body[colorIndex];
            }

            // 绘制身体段（圆角矩形）
            const padding = 2;
            const radius = 4;
            this._drawRoundedRect(
                x + padding,
                y + padding,
                this.cellSize - padding * 2,
                this.cellSize - padding * 2,
                radius,
                color
            );

            // 如果是蛇头，绘制眼睛
            if (index === 0) {
                this._drawEyes(x, y, snake.direction);
            }
        });
    }

    /**
     * 绘制眼睛
     * @param {number} x - 蛇头X坐标
     * @param {number} y - 蛇头Y坐标
     * @param {{x: number, y: number}} direction - 方向
     * @private
     */
    _drawEyes(x, y, direction) {
        const eyeSize = 3;
        const pupilSize = 1.5;
        const offset = this.cellSize * 0.25;

        let leftEyeX, leftEyeY, rightEyeX, rightEyeY;

        if (direction.x === 1) { // 向右
            leftEyeX = x + this.cellSize * 0.65;
            leftEyeY = y + offset;
            rightEyeX = x + this.cellSize * 0.65;
            rightEyeY = y + this.cellSize - offset;
        } else if (direction.x === -1) { // 向左
            leftEyeX = x + this.cellSize * 0.35;
            leftEyeY = y + offset;
            rightEyeX = x + this.cellSize * 0.35;
            rightEyeY = y + this.cellSize - offset;
        } else if (direction.y === -1) { // 向上
            leftEyeX = x + offset;
            leftEyeY = y + this.cellSize * 0.35;
            rightEyeX = x + this.cellSize - offset;
            rightEyeY = y + this.cellSize * 0.35;
        } else { // 向下
            leftEyeX = x + offset;
            leftEyeY = y + this.cellSize * 0.65;
            rightEyeX = x + this.cellSize - offset;
            rightEyeY = y + this.cellSize * 0.65;
        }

        // 左眼
        this.ctx.fillStyle = CONFIG.COLORS.eyes;
        this.ctx.beginPath();
        this.ctx.arc(leftEyeX, leftEyeY, eyeSize, 0, Math.PI * 2);
        this.ctx.fill();

        // 右眼
        this.ctx.beginPath();
        this.ctx.arc(rightEyeX, rightEyeY, eyeSize, 0, Math.PI * 2);
        this.ctx.fill();

        // 左瞳孔
        this.ctx.fillStyle = CONFIG.COLORS.pupils;
        this.ctx.beginPath();
        this.ctx.arc(leftEyeX, leftEyeY, pupilSize, 0, Math.PI * 2);
        this.ctx.fill();

        // 右瞳孔
        this.ctx.beginPath();
        this.ctx.arc(rightEyeX, rightEyeY, pupilSize, 0, Math.PI * 2);
        this.ctx.fill();
    }

    /**
     * 绘制食物
     * @param {Food} food
     */
    drawFood(food) {
        const pos = food.getPosition();
        const x = pos.x * this.cellSize;
        const y = pos.y * this.cellSize;
        const centerX = x + this.cellSize / 2;
        const centerY = y + this.cellSize / 2;
        const radius = this.cellSize / 2 - 3;

        // 绘制圆形食物
        this.ctx.fillStyle = food.getColor();
        this.ctx.beginPath();
        this.ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        this.ctx.fill();

        // 添加高光效果
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
        this.ctx.beginPath();
        this.ctx.arc(centerX - radius * 0.3, centerY - radius * 0.3, radius * 0.3, 0, Math.PI * 2);
        this.ctx.fill();
    }

    /**
     * 绘制圆角矩形
     * @param {number} x
     * @param {number} y
     * @param {number} width
     * @param {number} height
     * @param {number} radius
     * @param {string} color
     * @private
     */
    _drawRoundedRect(x, y, width, height, radius, color) {
        this.ctx.fillStyle = color;

        // 使用polyfill以支持旧浏览器
        if (this.ctx.roundRect) {
            this.ctx.beginPath();
            this.ctx.roundRect(x, y, width, height, radius);
            this.ctx.fill();
        } else {
            // 手动绘制圆角矩形（兼容旧浏览器）
            this.ctx.beginPath();
            this.ctx.moveTo(x + radius, y);
            this.ctx.lineTo(x + width - radius, y);
            this.ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
            this.ctx.lineTo(x + width, y + height - radius);
            this.ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
            this.ctx.lineTo(x + radius, y + height);
            this.ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
            this.ctx.lineTo(x, y + radius);
            this.ctx.quadraticCurveTo(x, y, x + radius, y);
            this.ctx.closePath();
            this.ctx.fill();
        }
    }

    /**
     * 绘制完整游戏画面
     * @param {Snake} snake
     * @param {Food} food
     */
    render(snake, food) {
        this.clear();
        this.drawGrid();
        this.drawFood(food);
        this.drawSnake(snake);
    }
}

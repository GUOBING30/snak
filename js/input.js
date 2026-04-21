// 输入处理模块
import { CONFIG } from './config.js';

export class InputHandler {
    constructor(onDirectionChange, onPauseToggle) {
        this.onDirectionChange = onDirectionChange;
        this.onPauseToggle = onPauseToggle;
        this.touchStartX = 0;
        this.touchStartY = 0;
        this.touchStartTime = 0;
    }

    /**
     * 初始化事件监听
     */
    init() {
        this._initKeyboard();
        this._initTouch();
    }

    /**
     * 初始化键盘事件
     * @private
     */
    _initKeyboard() {
        const keyMap = {
            'ArrowUp': { x: 0, y: -1 },
            'ArrowDown': { x: 0, y: 1 },
            'ArrowLeft': { x: -1, y: 0 },
            'ArrowRight': { x: 1, y: 0 },
            'w': { x: 0, y: -1 },
            's': { x: 0, y: 1 },
            'a': { x: -1, y: 0 },
            'd': { x: 1, y: 0 }
        };

        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                e.preventDefault();
                this.onPauseToggle();
                return;
            }

            const direction = keyMap[e.key] || keyMap[e.code];
            if (direction) {
                e.preventDefault();
                this.onDirectionChange(direction);
            }
        });
    }

    /**
     * 初始化触摸事件
     * @private
     */
    _initTouch() {
        const canvas = document.getElementById('gameCanvas');

        canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            const touch = e.touches[0];
            this.touchStartX = touch.clientX;
            this.touchStartY = touch.clientY;
            this.touchStartTime = Date.now();
        }, { passive: false });

        canvas.addEventListener('touchend', (e) => {
            e.preventDefault();
            const touch = e.changedTouches[0];
            const deltaX = touch.clientX - this.touchStartX;
            const deltaY = touch.clientY - this.touchStartY;
            const deltaTime = Date.now() - this.touchStartTime;

            if (deltaTime > CONFIG.TOUCH.MAX_SWIPE_TIME) {
                return;
            }

            const absX = Math.abs(deltaX);
            const absY = Math.abs(deltaY);

            if (Math.max(absX, absY) < CONFIG.TOUCH.MIN_SWIPE_DISTANCE) {
                return;
            }

            let direction;
            if (absX > absY) {
                direction = deltaX > 0 ? { x: 1, y: 0 } : { x: -1, y: 0 };
            } else {
                direction = deltaY > 0 ? { x: 0, y: 1 } : { x: 0, y: -1 };
            }

            this.onDirectionChange(direction);
        }, { passive: false });

        canvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
        }, { passive: false });
    }
}

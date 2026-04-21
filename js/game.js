// 主游戏控制器
import { CONFIG } from './config.js';
import { getFromStorage, saveToStorage } from './utils.js';
import { Snake } from './snake.js';
import { Food } from './food.js';
import { Renderer } from './renderer.js';
import { InputHandler } from './input.js';
import { AudioManager } from './audio.js';

export class Game {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        if (!this.canvas) {
            console.error('Canvas element not found!');
            return;
        }

        try {
            this.renderer = new Renderer(this.canvas);
            this.snake = new Snake();
            this.food = new Food();
            this.audio = new AudioManager();
        } catch (e) {
            console.error('Initialization error:', e);
            return;
        }

        this.state = {
            status: 'ready',
            score: 0,
            highScore: getFromStorage(CONFIG.STORAGE_KEYS.HIGH_SCORE, 0),
            difficulty: getFromStorage(CONFIG.STORAGE_KEYS.DIFFICULTY, CONFIG.DEFAULT_DIFFICULTY)
        };

        this.gameLoop = null;
        this.inputHandler = null;

        this._initUI();
        this._bindEvents();
        this._updateUI();

        console.log('Game initialized successfully!');
    }

    /**
     * 初始化UI
     * @private
     */
    _initUI() {
        this.elements = {
            currentScore: document.getElementById('currentScore'),
            highScore: document.getElementById('highScore'),
            overlay: document.getElementById('overlay'),
            overlayTitle: document.getElementById('overlayTitle'),
            overlayMessage: document.getElementById('overlayMessage'),
            startBtn: document.getElementById('startBtn'),
            pauseBtn: document.getElementById('pauseBtn'),
            difficultyBtns: document.querySelectorAll('.btn-difficulty'),
            soundBtn: document.getElementById('soundBtn'),
            soundIcon: document.getElementById('soundIcon')
        };

        // 设置当前难度按钮状态
        this.elements.difficultyBtns.forEach(btn => {
            if (btn.dataset.difficulty === this.state.difficulty) {
                btn.classList.add('active');
            }
        });

        // 设置音效图标
        this._updateSoundIcon();
    }

    /**
     * 绑定事件
     * @private
     */
    _bindEvents() {
        // 开始按钮
        this.elements.startBtn.addEventListener('click', () => this.start());

        // 暂停按钮
        this.elements.pauseBtn.addEventListener('click', () => this.togglePause());

        // 难度选择
        this.elements.difficultyBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                if (this.state.status === 'playing') return;

                const difficulty = btn.dataset.difficulty;
                this.state.difficulty = difficulty;
                saveToStorage(CONFIG.STORAGE_KEYS.DIFFICULTY, difficulty);

                this.elements.difficultyBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });

        // 音效开关
        this.elements.soundBtn.addEventListener('click', () => {
            this.audio.toggle();
            this._updateSoundIcon();
        });

        // 窗口大小改变
        window.addEventListener('resize', () => {
            this.renderer.resize();
            if (this.state.status === 'paused') {
                this.renderer.render(this.snake, this.food);
            }
        });

        // 页面可见性变化（失去焦点时暂停）
        document.addEventListener('visibilitychange', () => {
            if (document.hidden && this.state.status === 'playing') {
                this.pause();
            }
        });

        // 输入处理
        this.inputHandler = new InputHandler(
            (direction) => this.snake.setDirection(direction),
            () => this.togglePause()
        );
        this.inputHandler.init();
    }

    /**
     * 更新音效图标
     * @private
     */
    _updateSoundIcon() {
        this.elements.soundIcon.textContent = this.audio.isEnabled() ? '🔊' : '🔇';
    }

    /**
     * 开始游戏
     */
    start() {
        this.audio.init();

        this.snake.reset();
        this.food.spawn(this.snake.body);
        this.state.score = 0;
        this.state.status = 'playing';

        this._updateUI();
        this._hideOverlay();
        this._startGameLoop();
    }

    /**
     * 暂停/继续游戏
     */
    togglePause() {
        if (this.state.status === 'playing') {
            this.pause();
        } else if (this.state.status === 'paused') {
            this.resume();
        }
    }

    /**
     * 暂停游戏
     */
    pause() {
        if (this.state.status !== 'playing') return;

        this.state.status = 'paused';
        this.audio.playPauseSound();
        this._stopGameLoop();
        this._showOverlay('暂停', '按继续按钮恢复游戏', '继续游戏');
    }

    /**
     * 继续游戏
     */
    resume() {
        if (this.state.status !== 'paused') return;

        this.state.status = 'playing';
        this.audio.playPauseSound();
        this._hideOverlay();
        this._startGameLoop();
    }

    /**
     * 游戏结束
     */
    gameOver() {
        this.state.status = 'gameover';
        this.audio.playGameOverSound();
        this._stopGameLoop();

        if (this.state.score > this.state.highScore) {
            this.state.highScore = this.state.score;
            saveToStorage(CONFIG.STORAGE_KEYS.HIGH_SCORE, this.state.highScore);
        }

        this._updateUI();
        this._showOverlay('游戏结束', `得分: ${this.state.score}`, '重新开始');
    }

    /**
     * 游戏主循环
     * @private
     */
    _gameLoop() {
        // 移动蛇
        this.snake.move();

        // 检测碰撞
        if (this.snake.isWallCollision() || this.snake.isSelfCollision()) {
            this.gameOver();
            return;
        }

        // 检测是否吃到食物
        if (this.food.isAtPosition(this.snake.getHead())) {
            this.snake.grow();
            this.state.score += 10;
            this.audio.playEatSound();
            this.food.spawn(this.snake.body);
            this._updateUI();
        }

        // 渲染
        this.renderer.render(this.snake, this.food);
    }

    /**
     * 开始游戏循环
     * @private
     */
    _startGameLoop() {
        const speed = CONFIG.SPEEDS[this.state.difficulty];
        this.gameLoop = setInterval(() => this._gameLoop(), speed);
    }

    /**
     * 停止游戏循环
     * @private
     */
    _stopGameLoop() {
        if (this.gameLoop) {
            clearInterval(this.gameLoop);
            this.gameLoop = null;
        }
    }

    /**
     * 更新UI
     * @private
     */
    _updateUI() {
        this.elements.currentScore.textContent = this.state.score;
        this.elements.highScore.textContent = this.state.highScore;
    }

    /**
     * 显示覆盖层
     * @param {string} title
     * @param {string} message
     * @param {string} buttonText
     * @private
     */
    _showOverlay(title, message, buttonText) {
        this.elements.overlayTitle.textContent = title;
        this.elements.overlayMessage.textContent = message;
        this.elements.startBtn.textContent = buttonText;
        this.elements.overlay.classList.remove('hidden');
    }

    /**
     * 隐藏覆盖层
     * @private
     */
    _hideOverlay() {
        this.elements.overlay.classList.add('hidden');
    }
}

// 初始化游戏
// ES6模块使用defer加载，直接执行即可
const game = new Game();

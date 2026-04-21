# 贪吃蛇游戏实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 构建一个完整的HTML5贪吃蛇游戏，支持键盘和触摸操作，包含计分系统、难度选择、暂停功能和音效。

**Architecture:** 模块化设计，使用Canvas进行渲染，采用游戏循环模式，各模块通过明确接口通信。

**Tech Stack:** HTML5 Canvas + 原生 JavaScript + Web Audio API + CSS3

---

## 文件结构

```
snak/
├── index.html          # 主页面
├── css/
│   └── style.css      # 样式文件
├── js/
│   ├── config.js      # 游戏配置（颜色、难度等常量）
│   ├── game.js        # 主游戏控制器
│   ├── snake.js       # 蛇逻辑
│   ├── food.js        # 食物逻辑
│   ├── renderer.js    # Canvas渲染器
│   ├── input.js       # 输入处理（键盘+触摸）
│   ├── audio.js       # 音效管理
│   └── utils.js       # 工具函数
└── README.md          # 说明文档
```

---

### Task 1: 创建项目基础结构

**Files:**
- Create: `index.html`
- Create: `css/style.css`
- Create: `js/config.js`
- Create: `README.md`

**Step 1: 创建 index.html**

创建项目目录结构：
```bash
mkdir -p css js
```

编写 `index.html`:
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>贪吃蛇游戏 - Snake Game</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <div class="app-container">
        <header class="game-header">
            <div class="score-display">
                <div class="score-item">
                    <span class="score-label">分数</span>
                    <span class="score-value" id="currentScore">0</span>
                </div>
                <div class="score-item">
                    <span class="score-label">最高分</span>
                    <span class="score-value" id="highScore">0</span>
                </div>
            </div>
            <button class="btn btn-pause" id="pauseBtn" aria-label="暂停游戏">
                <span class="icon">⏸</span>
            </button>
        </header>

        <main class="game-container">
            <canvas id="gameCanvas"></canvas>
            <div class="overlay" id="overlay">
                <div class="overlay-content">
                    <h1 class="title" id="overlayTitle">贪吃蛇</h1>
                    <p class="subtitle" id="overlayMessage">按开始按钮开始游戏</p>
                    <button class="btn btn-primary btn-large" id="startBtn">开始游戏</button>
                </div>
            </div>
        </main>

        <footer class="game-controls">
            <div class="difficulty-selector">
                <span class="difficulty-label">难度:</span>
                <button class="btn btn-difficulty" data-difficulty="easy">简单</button>
                <button class="btn btn-difficulty active" data-difficulty="medium">中等</button>
                <button class="btn btn-difficulty" data-difficulty="hard">困难</button>
            </div>
            <div class="sound-toggle">
                <button class="btn btn-icon" id="soundBtn" aria-label="切换音效">
                    <span class="icon" id="soundIcon">🔊</span>
                </button>
            </div>
        </footer>
    </div>

    <script src="js/config.js"></script>
    <script src="js/utils.js"></script>
    <script src="js/audio.js"></script>
    <script src="js/food.js"></script>
    <script src="js/snake.js"></script>
    <script src="js/input.js"></script>
    <script src="js/renderer.js"></script>
    <script src="js/game.js"></script>
</body>
</html>
```

**Step 2: 创建 css/style.css**

编写 `css/style.css`:
```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

:root {
    --bg-color: #FFF8F0;
    --text-color: #2D3436;
    --primary-color: #4ECDC4;
    --primary-hover: #3DBCB4;
    --secondary-color: #95E1D3;
    --accent-color: #FF6B6B;
    --border-color: #FFE4D6;
}

body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background-color: var(--bg-color);
    color: var(--text-color);
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
}

.app-container {
    width: 100%;
    max-width: 600px;
    height: 100vh;
    display: flex;
    flex-direction: column;
    background: var(--bg-color);
}

/* Header */
.game-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem;
    background: var(--bg-color);
    border-bottom: 2px solid var(--border-color);
}

.score-display {
    display: flex;
    gap: 1.5rem;
}

.score-item {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.score-label {
    font-size: 0.75rem;
    color: var(--text-color);
    opacity: 0.7;
    text-transform: uppercase;
}

.score-value {
    font-size: 1.5rem;
    font-weight: bold;
    color: var(--primary-color);
}

/* Game Container */
.game-container {
    flex: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    padding: 1rem;
}

#gameCanvas {
    background: white;
    border-radius: 12px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    max-width: 100%;
    max-height: 100%;
}

/* Overlay */
.overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(255, 248, 240, 0.95);
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 12px;
    z-index: 10;
}

.overlay.hidden {
    display: none;
}

.overlay-content {
    text-align: center;
    padding: 2rem;
}

.title {
    font-size: 2.5rem;
    color: var(--primary-color);
    margin-bottom: 0.5rem;
}

.subtitle {
    font-size: 1rem;
    color: var(--text-color);
    opacity: 0.7;
    margin-bottom: 2rem;
}

/* Buttons */
.btn {
    border: none;
    border-radius: 8px;
    padding: 0.75rem 1.5rem;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
    font-family: inherit;
}

.btn-primary {
    background: var(--primary-color);
    color: white;
}

.btn-primary:hover {
    background: var(--primary-hover);
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(78, 205, 196, 0.3);
}

.btn-large {
    padding: 1rem 2.5rem;
    font-size: 1.25rem;
}

.btn-pause {
    background: var(--secondary-color);
    color: white;
    padding: 0.5rem;
    min-width: 40px;
}

.btn-icon {
    background: var(--secondary-color);
    color: white;
    padding: 0.5rem;
    min-width: 40px;
}

/* Footer Controls */
.game-controls {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem;
    background: var(--bg-color);
    border-top: 2px solid var(--border-color);
}

.difficulty-selector {
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.difficulty-label {
    font-size: 0.875rem;
    margin-right: 0.5rem;
}

.btn-difficulty {
    background: white;
    color: var(--text-color);
    border: 2px solid var(--border-color);
    padding: 0.5rem 1rem;
    font-size: 0.875rem;
}

.btn-difficulty:hover {
    border-color: var(--primary-color);
    color: var(--primary-color);
}

.btn-difficulty.active {
    background: var(--primary-color);
    color: white;
    border-color: var(--primary-color);
}

.icon {
    font-size: 1.25rem;
}

/* Responsive */
@media (max-width: 480px) {
    .title {
        font-size: 2rem;
    }

    .score-value {
        font-size: 1.25rem;
    }

    .btn-difficulty {
        padding: 0.4rem 0.75rem;
        font-size: 0.75rem;
    }
}
```

**Step 3: 创建 js/config.js**

编写 `js/config.js`:
```javascript
// 游戏配置
export const CONFIG = {
    // 画布配置
    CANVAS_SIZE: 400,
    GRID_SIZE: 20,
    CELL_COUNT: 20,

    // 游戏速度（毫秒/帧）
    SPEEDS: {
        easy: 200,
        medium: 150,
        hard: 100
    },

    // 默认难度
    DEFAULT_DIFFICULTY: 'medium',

    // 颜色配置
    COLORS: {
        background: '#FFFFFF',
        grid: '#FFE4D6',
        snake: {
            head: '#4ECDC4',
            body: ['#95E1D3', '#F38181', '#FFE66D', '#A8E6CF']
        },
        food: ['#FF6B6B', '#FF8E72', '#FFD93D'],
        eyes: '#FFFFFF',
        pupils: '#2D3436'
    },

    // 本地存储键名
    STORAGE_KEYS: {
        HIGH_SCORE: 'snake_highScore',
        DIFFICULTY: 'snake_difficulty',
        SOUND_ENABLED: 'snake_soundEnabled'
    },

    // 触摸配置
    TOUCH: {
        MIN_SWIPE_DISTANCE: 30,
        MAX_SWIPE_TIME: 300
    }
};
```

**Step 4: 创建 README.md**

编写 `README.md`:
```markdown
# 贪吃蛇游戏 🐍

一个使用 HTML5 Canvas 和原生 JavaScript 构建的彩色贪吃蛇游戏。

## 功能特性

- 🎮 支持键盘方向键和 WASD 控制
- 📱 支持触摸滑动控制（移动端）
- 🎨 彩色糖果风格视觉设计
- 🏆 计分系统和最高分记录
- ⚙️ 三种难度选择（简单/中等/困难）
- ⏸️ 暂停/继续功能
- 🔊 内置音效（可开关）
- 📱 响应式自适应布局

## 如何开始

1. 直接在浏览器中打开 `index.html`
2. 点击"开始游戏"按钮
3. 使用方向键或滑动屏幕控制蛇的方向

## 控制

### PC端
- **方向键** 或 **WASD** - 控制蛇的方向
- **空格键** - 暂停/继续游戏

### 移动端
- **滑动屏幕** - 控制蛇的方向

## 技术栈

- HTML5 Canvas
- 原生 JavaScript (ES6+)
- CSS3
- Web Audio API

## 浏览器兼容性

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- 移动端浏览器
```

**Step 5: 提交基础结构**

```bash
git add index.html css/style.css js/config.js README.md
git commit -m "feat: add project base structure and config"
```

---

### Task 2: 实现工具函数模块

**Files:**
- Create: `js/utils.js`

**Step 1: 编写工具函数**

创建 `js/utils.js`:
```javascript
// 工具函数模块

/**
 * 生成指定范围内的随机整数
 * @param {number} min - 最小值（包含）
 * @param {number} max - 最大值（不包含）
 * @returns {number} 随机整数
 */
export function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min)) + min;
}

/**
 * 检测两个位置是否相等
 * @param {{x: number, y: number}} pos1
 * @param {{x: number, y: number}} pos2
 * @returns {boolean}
 */
export function positionsEqual(pos1, pos2) {
    return pos1.x === pos2.x && pos1.y === pos2.y;
}

/**
 * 检测位置是否在位置数组中
 * @param {{x: number, y: number}} position
 * @param {{x: number, y: number}[]} positions
 * @returns {boolean}
 */
export function positionInArray(position, positions) {
    return positions.some(pos => positionsEqual(pos, position));
}

/**
 * 从本地存储获取数据
 * @param {string} key
 * @param {*} defaultValue
 * @returns {*}
 */
export function getFromStorage(key, defaultValue = null) {
    try {
        const value = localStorage.getItem(key);
        return value !== null ? JSON.parse(value) : defaultValue;
    } catch (e) {
        console.warn(`Failed to read from storage: ${key}`, e);
        return defaultValue;
    }
}

/**
 * 保存数据到本地存储
 * @param {string} key
 * @param {*} value
 */
export function saveToStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.warn(`Failed to save to storage: ${key}`, e);
    }
}

/**
 * 防抖函数
 * @param {Function} func
 * @param {number} delay
 * @returns {Function}
 */
export function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

/**
 * 获取随机颜色
 * @param {string[]} colors
 * @returns {string}
 */
export function randomColor(colors) {
    return colors[randomInt(0, colors.length)];
}
```

**Step 2: 提交工具函数**

```bash
git add js/utils.js
git commit -m "feat: add utility functions module"
```

---

### Task 3: 实现音效管理模块

**Files:**
- Create: `js/audio.js`

**Step 1: 编写音效管理器**

创建 `js/audio.js`:
```javascript
// 音效管理模块
import { CONFIG } from './config.js';
import { getFromStorage, saveToStorage } from './utils.js';

export class AudioManager {
    constructor() {
        this.enabled = getFromStorage(CONFIG.STORAGE_KEYS.SOUND_ENABLED, true);
        this.audioContext = null;
        this.initialized = false;
    }

    /**
     * 初始化音频上下文
     */
    init() {
        if (this.initialized) return;

        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            this.audioContext = new AudioContext();
            this.initialized = true;
        } catch (e) {
            console.warn('Web Audio API not supported');
        }
    }

    /**
     * 播放吃食物音效
     */
    playEatSound() {
        if (!this.enabled || !this.audioContext) return;
        this._playTone(400, 0.1, 'sine');
        setTimeout(() => this._playTone(600, 0.1, 'sine'), 50);
    }

    /**
     * 播放游戏结束音效
     */
    playGameOverSound() {
        if (!this.enabled || !this.audioContext) return;
        this._playTone(300, 0.2, 'square');
        setTimeout(() => this._playTone(200, 0.2, 'square'), 150);
        setTimeout(() => this._playTone(100, 0.4, 'square'), 300);
    }

    /**
     * 播放暂停音效
     */
    playPauseSound() {
        if (!this.enabled || !this.audioContext) return;
        this._playTone(500, 0.1, 'triangle');
    }

    /**
     * 播放音调
     * @param {number} frequency - 频率
     * @param {number} duration - 持续时间（秒）
     * @param {string} type - 波形类型
     */
    _playTone(frequency, duration, type = 'sine') {
        if (!this.audioContext) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = type;

        gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(
            0.01,
            this.audioContext.currentTime + duration
        );

        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + duration);
    }

    /**
     * 切换音效开关
     */
    toggle() {
        this.enabled = !this.enabled;
        saveToStorage(CONFIG.STORAGE_KEYS.SOUND_ENABLED, this.enabled);
        return this.enabled;
    }

    /**
     * 获取音效状态
     */
    isEnabled() {
        return this.enabled;
    }
}
```

**Step 2: 提交音效模块**

```bash
git add js/audio.js
git commit -m "feat: add audio manager with Web Audio API"
```

---

### Task 4: 实现蛇逻辑模块

**Files:**
- Create: `js/snake.js`

**Step 1: 编写蛇类**

创建 `js/snake.js`:
```javascript
// 蛇逻辑模块
import { CONFIG } from './config.js';
import { positionsEqual } from './utils.js';

export class Snake {
    constructor() {
        this.reset();
    }

    /**
     * 重置蛇到初始状态
     */
    reset() {
        const startX = Math.floor(CONFIG.CELL_COUNT / 2);
        const startY = Math.floor(CONFIG.CELL_COUNT / 2);

        this.body = [
            { x: startX, y: startY },
            { x: startX - 1, y: startY },
            { x: startX - 2, y: startY }
        ];
        this.direction = { x: 1, y: 0 };
        this.nextDirection = { x: 1, y: 0 };
        this.growing = false;
    }

    /**
     * 设置方向
     * @param {{x: number, y: number}} direction
     */
    setDirection(direction) {
        // 防止反向移动
        if (this.direction.x + direction.x === 0 &&
            this.direction.y + direction.y === 0) {
            return;
        }
        this.nextDirection = direction;
    }

    /**
     * 移动蛇
     */
    move() {
        this.direction = { ...this.nextDirection };

        const head = this.getHead();
        const newHead = {
            x: head.x + this.direction.x,
            y: head.y + this.direction.y
        };

        this.body.unshift(newHead);

        if (!this.growing) {
            this.body.pop();
        } else {
            this.growing = false;
        }
    }

    /**
     * 蛇生长
     */
    grow() {
        this.growing = true;
    }

    /**
     * 获取蛇头位置
     * @returns {{x: number, y: number}}
     */
    getHead() {
        return this.body[0];
    }

    /**
     * 检测是否撞墙
     * @returns {boolean}
     */
    isWallCollision() {
        const head = this.getHead();
        return head.x < 0 || head.x >= CONFIG.CELL_COUNT ||
               head.y < 0 || head.y >= CONFIG.CELL_COUNT;
    }

    /**
     * 检测是否撞到自己
     * @returns {boolean}
     */
    isSelfCollision() {
        const head = this.getHead();
        // 从第二个身体段开始检查（跳过头部）
        for (let i = 1; i < this.body.length; i++) {
            if (positionsEqual(head, this.body[i])) {
                return true;
            }
        }
        return false;
    }

    /**
     * 获取长度
     * @returns {number}
     */
    getLength() {
        return this.body.length;
    }
}
```

**Step 2: 提交蛇模块**

```bash
git add js/snake.js
git commit -m "feat: add snake logic module"
```

---

### Task 5: 实现食物逻辑模块

**Files:**
- Create: `js/food.js`

**Step 1: 编写食物类**

创建 `js/food.js`:
```javascript
// 食物逻辑模块
import { CONFIG } from './config.js';
import { randomInt, positionsEqual, positionInArray } from './utils.js';

export class Food {
    constructor() {
        this.reset();
    }

    /**
     * 重置食物
     */
    reset() {
        this.spawn([]);
    }

    /**
     * 生成新食物
     * @param {{x: number, y: number}[]} excludedPositions - 排除的位置（如蛇身）
     */
    spawn(excludedPositions = []) {
        let position;
        let attempts = 0;
        const maxAttempts = 100;

        do {
            position = {
                x: randomInt(0, CONFIG.CELL_COUNT),
                y: randomInt(0, CONFIG.CELL_COUNT)
            };
            attempts++;
        } while (positionInArray(position, excludedPositions) && attempts < maxAttempts);

        this.position = position;
        this.color = this._randomColor();
    }

    /**
     * 获取随机颜色
     * @returns {string}
     * @private
     */
    _randomColor() {
        return CONFIG.COLORS.food[randomInt(0, CONFIG.COLORS.food.length)];
    }

    /**
     * 获取食物位置
     * @returns {{x: number, y: number}}
     */
    getPosition() {
        return this.position;
    }

    /**
     * 获取食物颜色
     * @returns {string}
     */
    getColor() {
        return this.color;
    }

    /**
     * 检测位置是否与食物重合
     * @param {{x: number, y: number}} position
     * @returns {boolean}
     */
    isAtPosition(position) {
        return positionsEqual(this.position, position);
    }
}
```

**Step 2: 提交食物模块**

```bash
git add js/food.js
git commit -m "feat: add food logic module"
```

---

### Task 6: 实现输入处理模块

**Files:**
- Create: `js/input.js`

**Step 1: 编写输入处理器**

创建 `js/input.js`:
```javascript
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
```

**Step 2: 提交输入处理模块**

```bash
git add js/input.js
git commit -m "feat: add input handler for keyboard and touch"
```

---

### Task 7: 实现渲染器模块

**Files:**
- Create: `js/renderer.js`

**Step 1: 编写渲染器类**

创建 `js/renderer.js`:
```javascript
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
        this.ctx.beginPath();
        this.ctx.roundRect(x, y, width, height, radius);
        this.ctx.fill();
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
```

**Step 2: 提交渲染器模块**

```bash
git add js/renderer.js
git commit -m "feat: add canvas renderer module"
```

---

### Task 8: 实现主游戏控制器

**Files:**
- Create: `js/game.js`

**Step 1: 编写游戏控制器**

创建 `js/game.js`:
```javascript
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
        this.renderer = new Renderer(this.canvas);
        this.snake = new Snake();
        this.food = new Food();
        this.audio = new AudioManager();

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
document.addEventListener('DOMContentLoaded', () => {
    const game = new Game();
});
```

**Step 2: 提交游戏控制器**

```bash
git add js/game.js
git commit -m "feat: add main game controller"
```

---

### Task 9: 修复并测试完整游戏

**Step 1: 测试游戏**

在浏览器中打开 `index.html` 并测试：

1. 点击"开始游戏"按钮
2. 使用方向键控制蛇
3. 验证吃到食物后蛇会生长
4. 验证撞墙或撞自己后游戏结束
5. 测试暂停功能
6. 测试难度选择
7. 测试音效开关
8. 测试触摸控制（如果设备支持）

**Step 2: 浏览器兼容性测试**

在不同浏览器中测试：
- Chrome/Edge
- Firefox
- Safari
- 移动浏览器

**Step 3: 响应式测试**

在不同屏幕尺寸下测试：
- 桌面（1920x1080）
- 笔记本（1366x768）
- 平板（768x1024）
- 手机（375x667）

**Step 4: 提交最终版本**

```bash
git add .
git commit -m "test: complete game testing and verification"
```

---

## 验证清单

完成所有任务后，验证以下功能：

- [ ] 游戏可以正常启动
- [ ] 键盘方向键控制正常工作
- [ ] WASD键控制正常工作
- [ ] 触摸滑动控制正常工作
- [ ] 蛇吃食物后正确生长
- [ ] 撞墙后游戏结束
- [ ] 撞自己后游戏结束
- [ ] 分数正确计算和显示
- [ ] 最高分正确保存和恢复
- [ ] 暂停/继续功能正常
- [ ] 三种难度速度正确
- [ ] 音效播放正常
- [ ] 音效开关正常工作
- [ ] 失去焦点时自动暂停
- [ ] 响应式布局在不同设备上正常显示
- [ ] 所有现代浏览器兼容

---

## 自审结果

**规格覆盖检查：**
- ✅ 彩色糖果风格视觉设计 - Task 1 (style.css), Task 7 (renderer.js)
- ✅ Canvas 渲染 - Task 7
- ✅ 蛇逻辑 - Task 4
- ✅ 食物逻辑 - Task 5
- ✅ 键盘控制 - Task 6, Task 8
- ✅ 触摸控制 - Task 6, Task 8
- ✅ 计分系统 - Task 8
- ✅ 最高分记录 - Task 8
- ✅ 难度选择 - Task 8
- ✅ 暂停功能 - Task 8
- ✅ 音效 - Task 3, Task 8
- ✅ 响应式布局 - Task 1 (style.css), Task 7 (renderer.js)

**占位符扫描：**
- ✅ 无TBD、TODO等占位符
- ✅ 所有步骤包含完整代码
- ✅ 所有文件路径明确

**类型一致性：**
- ✅ 函数签名在所有任务中保持一致
- ✅ 数据结构定义与使用匹配
- ✅ 配置常量名称统一

**无遗留问题。**

# CLAUDE.md

本文件为 Claude Code (claude.ai/code) 在此代码库中工作时提供指导。

## 项目概述

这是一个使用原生 JavaScript（ES6 模块）和 HTML5 Canvas 构建的贪吃蛇游戏。不使用任何构建工具或包管理器 —— 游戏直接在浏览器中运行。

## 运行游戏

只需在浏览器中打开 `index.html` 即可运行：
```bash
open index.html
# 或使用本地服务器：python3 -m http.server 8000
```

开发时如需自动刷新，可从项目根目录启动服务器并通过 localhost 访问。

## 架构设计

游戏采用模块化 ES6 架构，以 `game.js` 为主入口：

```
game.js (游戏控制器)
  ├── config.js - 游戏配置（速度、颜色、存储键名）
  ├── utils.js - localStorage 辅助函数和工具函数
  ├── snake.js - 蛇的逻辑（移动、碰撞、生长）
  ├── food.js - 食物生成和碰撞检测
  ├── renderer.js - Canvas 渲染（包含 roundRect polyfill）
  ├── input.js - 键盘（方向键/WASD）和触摸处理
  └── audio.js - Web Audio API 音效
```

### 核心架构模式

1. **游戏循环**：使用 `setInterval`，根据难度级别配置速度
2. **状态管理**：游戏状态（`status`、`score`、`difficulty`、`highScore`）集中在 Game 类中
3. **模块加载**：只有 `game.js` 通过 `<script type="module">` 加载；所有依赖通过 ES6 import 导入
4. **方向缓冲**：Snake 类使用方向队列防止同一帧内 180° 掉头
5. **数据持久化**：使用 localStorage 保存最高分、难度偏好和音效开关状态

### 游戏状态

- `ready` - 初始状态，显示开始界面
- `playing` - 游戏循环激活
- `paused` - 游戏循环暂停，显示继续界面
- `gameover` - 游戏结束，显示重启界面和最终得分

## 模块说明

### config.js
集中配置画布尺寸、游戏速度、颜色方案和 localStorage 键名。修改此文件可调整游戏行为。

### renderer.js
处理所有 Canvas 2D 渲染。包含 `roundRect` polyfill 以支持旧浏览器。每帧调用 `render(snake, food)` 方法。

### input.js
统一处理键盘（方向键、WASD）和触摸滑动输入。基于最小滑动距离和最大时间阈值检测手势（在 `CONFIG.TOUCH` 中配置）。

### audio.js
Web Audio API 实现。音效必须在用户交互后初始化（浏览器要求）。`init()` 方法在游戏开始时调用。

### snake.js
蛇的逻辑，包括位置跟踪、移动、碰撞检测（墙壁和自身）和生长。使用方向队列防止无效转向。

## 重要说明

- 当文档失去焦点时游戏自动暂停（通过 `visibilitychange` 事件）
- Canvas 响应式设计，处理窗口大小调整事件
- 食物永远不会生成在蛇身上
- 中文界面 - 代码中的字符串均为中文

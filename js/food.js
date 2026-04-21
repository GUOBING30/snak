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

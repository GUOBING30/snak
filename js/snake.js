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

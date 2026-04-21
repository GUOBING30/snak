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

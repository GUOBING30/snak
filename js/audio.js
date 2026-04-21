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

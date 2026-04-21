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

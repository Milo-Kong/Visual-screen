<template>
    <div class="stats-container">
        <div class="stats-bottom">
            <div class="stat-item">
                <div class="icon-wrapper">
                    <i class="fas fa-chart-line"></i>
                </div>
                <p class="number">{{ data.totalActivities || '897' }}</p>
                <p class="text">总活动数量</p>
                <div class="trend up">
                    <i class="fas fa-arrow-up"></i>
                    <span>12.5% 增长</span>
                </div>
            </div>
            <div class="stat-item">
                <div class="icon-wrapper">
                    <i class="fas fa-handshake"></i>
                </div>
                <p class="number">{{ data.totalServices || '1,234' }}</p>
                <p class="text">总服务次数</p>
                <div class="trend up">
                    <i class="fas fa-arrow-up"></i>
                    <span>8.3% 增长</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import axios from 'axios'

export default {
    name: 'StatsBottom',
    data () {
        return {
            data: {},
            loading: false
        }
    },
    mounted () {
        this.loadData()
    },
    methods: {
        async loadData () {
            this.loading = true
            try {
                // 模拟API调用
                const mockData = {
                    totalActivities: '897',
                    totalServices: '1,234'
                }
                // 实际使用时取消注释下面这行，注释掉上面的mockData
                // const res = await axios.get('/mock/dashbord.json')
                // this.data = res.data
                // 使用模拟数据
                setTimeout(() => {
                    this.data = mockData
                    this.loading = false
                }, 800)

            } catch (error) {
                console.error('数据加载失败:', error)
                this.loading = false
            }
        }
    }
}
</script>

<style scoped>
.stats-container {
    padding: 20px;
    background: linear-gradient(135deg, #0f1b3a 0%, #1a2c5a 100%);
    border-radius: 20px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    max-width: 600px;
    margin: 0 auto;
}

.stats-bottom {
    display: flex;
    justify-content: space-around;
    background: #10224d;
    padding: 30px 20px;
    border-radius: 15px;
    border: 1px solid rgba(79, 172, 254, 0.2);
    position: relative;
    overflow: hidden;
}

.stats-bottom::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, #4facfe 0%, #00f2fe 100%);
}

.stat-item {
    text-align: center;
    position: relative;
    flex: 1;
    padding: 0 15px;
}

.stat-item:first-child::after {
    content: '';
    position: absolute;
    right: 0;
    top: 50%;
    transform: translateY(-50%);
    height: 60px;
    width: 1px;
    background: rgba(255, 255, 255, 0.1);
}

.icon-wrapper {
    width: 50px;
    height: 50px;
    border-radius: 12px;
    background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 15px;
    color: white;
    font-size: 20px;
}

.stat-item:nth-child(2) .icon-wrapper {
    background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
}

.number {
    font-size: 36px;
    color: #4facfe;
    font-weight: bold;
    margin-bottom: 8px;
    text-shadow: 0 0 10px rgba(79, 172, 254, 0.4);
    transition: all 0.3s ease;
}

.stat-item:hover .number {
    transform: scale(1.05);
    color: #00f2fe;
}

.stat-item:nth-child(2) .number {
    color: #fa709a;
    text-shadow: 0 0 10px rgba(250, 112, 154, 0.4);
}

.stat-item:nth-child(2):hover .number {
    color: #fee140;
}

.text {
    font-size: 16px;
    color: #8ca0d7;
    font-weight: 500;
    margin-bottom: 10px;
}

.trend {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    padding: 4px 8px;
    border-radius: 12px;
    background: rgba(76, 217, 100, 0.1);
    color: #4cd964;
    width: fit-content;
    margin: 0 auto;
}

.trend i {
    margin-right: 4px;
    font-size: 10px;
}

/* 加载状态 */
.loading {
    opacity: 0.7;
}

.loading .number {
    background: linear-gradient(90deg, #4facfe 25%, #00f2fe 50%, #4facfe 75%);
    background-size: 200% 100%;
    animation: loading 1.5s infinite;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

@keyframes loading {
    0% {
        background-position: 200% 0;
    }

    100% {
        background-position: -200% 0;
    }
}

/* 响应式设计 */
@media (max-width: 768px) {
    .stats-bottom {
        flex-direction: column;
        gap: 25px;
    }

    .stat-item:first-child::after {
        display: none;
    }

    .number {
        font-size: 32px;
    }

    .stats-container {
        padding: 15px;
        margin: 10px;
    }
}
</style>
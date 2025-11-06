<template>
    <div class="dashboard">
        <div class="chart-container">
            <div class="chart-wrapper">
                <div ref="chart" class="chart" :style="{ width: chartSize + 'px', height: chartSize + 'px' }"></div>
                <!-- 自定义百分比显示 -->
                <div class="percentage-display">
                    <div class="percentage-value animate__animated" :class="percentageClass">{{ progress }}%</div>
                </div>
            </div>
            <div class="info-panel">
                <div class="counter-container">
                    <AnimatedNumber :value="currentNumber" :duration="1500" />
                    <div class="counter-text">注册企业</div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import * as echarts from 'echarts';
import 'animate.css';
import AnimatedNumber from '../AnimatedNumber';

export default {
    name: 'RingProgressChart',
    components: {
        AnimatedNumber
    },
    data () {
        return {
            currentNumber: 3890,
            progress: 78,
            chart: null,
            chartSize: 320,
            animationTimer: null,
            updateTimer: null,
            percentageClass: '',
            currentProgress: 78,
            option: {
                backgroundColor: 'transparent',
                title: { show: false },
                tooltip: { show: false },
                legend: { show: false },
                series: [
                    // 背景底环
                    {
                        type: 'pie',
                        center: ['50%', '50%'],
                        radius: ['75%', '90%'],
                        silent: true,
                        animation: false,
                        tooltip: { show: false },
                        label: { show: false },
                        labelLine: { show: false },
                        data: [{
                            value: 100,
                            itemStyle: { color: '#0a2a4a' }
                        }]
                    },
                    // 主进度环
                    {
                        type: 'pie',
                        center: ['50%', '50%'],
                        radius: ['75%', '90%'],
                        animationDurationUpdate: 500,
                        animationEasingUpdate: 'cubicOut',
                        tooltip: { show: false },
                        label: { show: false },
                        labelLine: { show: false },
                        data: [
                            {
                                name: '',
                                value: 78,
                                itemStyle: {
                                    color: {
                                        type: 'linear',
                                        x: 0, y: 0, x2: 0, y2: 1,
                                        colorStops: [
                                            { offset: 0, color: '#00ccff' },
                                            { offset: 1, color: '#0066ff' }
                                        ]
                                    }
                                },
                                hoverAnimation: false
                            },
                            {
                                name: '',
                                value: 22,
                                itemStyle: { color: 'transparent' },
                                hoverAnimation: false
                            }
                        ]
                    },
                    // 外边框环
                    {
                        type: 'pie',
                        center: ['50%', '50%'],
                        radius: ['95%', '100%'],
                        hoverAnimation: false,
                        silent: true,
                        tooltip: { show: false },
                        label: { show: false },
                        labelLine: { show: false },
                        data: [{
                            value: 100,
                            itemStyle: {
                                color: {
                                    type: 'linear',
                                    x: 0, y: 0, x2: 0, y2: 1,
                                    colorStops: [
                                        { offset: 0, color: '#1e4a76' },
                                        { offset: 1, color: '#0f2d4a' }
                                    ]
                                }
                            }
                        }]
                    },
                    // 内边框环
                    {
                        type: 'pie',
                        center: ['50%', '50%'],
                        radius: ['69%', '70%'],
                        hoverAnimation: false,
                        silent: true,
                        tooltip: { show: false },
                        label: { show: false },
                        labelLine: { show: false },
                        data: [{
                            value: 100,
                            itemStyle: {
                                color: {
                                    type: 'linear',
                                    x: 0, y: 0, x2: 0, y2: 1,
                                    colorStops: [
                                        { offset: 0, color: '#1e4a76' },
                                        { offset: 1, color: '#0f2d4a' }
                                    ]
                                }
                            }
                        }]
                    }
                ]
            }
        };
    },
    mounted () {
        this.initChart();
        this.startAnimations();
        this.updateHeights();
        window.addEventListener('resize', this.handleResize);
        this.startAutoUpdate(); // 启动定时更新
    },
    beforeDestroy () {
        if (this.animationTimer) clearInterval(this.animationTimer);
        if (this.updateTimer) clearInterval(this.updateTimer);
        if (this.chart) this.chart.dispose();
        window.removeEventListener('resize', this.handleResize);
    },
    methods: {
        initChart () {
            this.chart = echarts.init(this.$refs.chart);
            this.chart.setOption(this.option);
        },
        updateHeights () {
            this.chartSize = window.innerWidth <= 768 ? 280 : 320;
        },
        handleResize () {
            this.updateHeights();
            if (this.chart) this.chart.resize();
        },
        startAnimations () {
            this.percentageClass = 'animate__pulse';
        },
        startAutoUpdate () {
            this.updateTimer = setInterval(() => {
                this.updateRandomValues();
            }, 3000);
        },
        updateRandomValues () {
            const newProgress = Math.floor(Math.random() * 30) + 60; // 60–90
            const newNumber = Math.floor(Math.random() * 4000) + 3000; // 3000–7000
            this.animateToNewValues(newProgress, newNumber);
        },
        animateToNewValues (targetProgress, targetNumber) {
            const duration = 1500;
            const steps = 30;
            const stepTime = duration / steps;
            if (this.animationTimer) clearInterval(this.animationTimer);

            let startProgress = this.currentProgress;
            const progressStep = (targetProgress - startProgress) / steps;
            const numberStep = (targetNumber - this.currentNumber) / steps;

            this.animationTimer = setInterval(() => {
                startProgress += progressStep;
                if ((progressStep > 0 && startProgress >= targetProgress) ||
                    (progressStep < 0 && startProgress <= targetProgress)) {
                    startProgress = targetProgress;
                }

                this.currentNumber = Math.floor(this.currentNumber + numberStep);
                if ((numberStep > 0 && this.currentNumber >= targetNumber) ||
                    (numberStep < 0 && this.currentNumber <= targetNumber)) {
                    this.currentNumber = targetNumber;
                }

                this.progress = Math.floor(startProgress);
                this.currentProgress = startProgress;

                this.updateChartProgress(startProgress);

                if (Math.floor(startProgress) % 10 === 0) {
                    this.percentageClass = 'animate__pulse';
                    setTimeout(() => { this.percentageClass = ''; }, 300);
                }

                if (startProgress === targetProgress && this.currentNumber === targetNumber) {
                    clearInterval(this.animationTimer);
                    this.animationTimer = null;
                    this.progress = targetProgress;
                    this.currentNumber = targetNumber;
                    this.updateChartProgress(targetProgress);
                    this.percentageClass = 'animate__heartBeat';
                    setTimeout(() => { this.percentageClass = ''; }, 1000);
                }
            }, stepTime);
        },
        updateChartProgress (progress) {
            if (this.chart) {
                this.chart.setOption({
                    series: [
                        {},
                        {
                            data: [
                                {
                                    value: progress,
                                    itemStyle: {
                                        color: {
                                            type: 'linear',
                                            x: 0, y: 0, x2: 0, y2: 1,
                                            colorStops: [
                                                { offset: 0, color: '#00ccff' },
                                                { offset: 1, color: '#0066ff' }
                                            ]
                                        }
                                    }
                                },
                                {
                                    value: 100 - progress,
                                    itemStyle: { color: 'transparent' }
                                }
                            ]
                        }
                    ]
                }, false, false);
            }
        }
    }
};
</script>

<style scoped>
.dashboard {
    display: flex;
    justify-content: center;
    align-items: center;
}

.chart-container {
    display: flex;
    align-items: center;
    gap: 50px;
    transform: translateY(20px);
}

.chart-wrapper {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
}

/* 自定义百分比显示 */
.percentage-display {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    text-align: center;
    z-index: 10;
}

.percentage-value {
    font-size: 28px;
    font-weight: 700;
    color: #b7e1ff;
    text-shadow: 0 2px 4px #000000;
}

.info-panel {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}

.counter-container {
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}

.counter-text {
    font-size: 20px;
    color: #b7e1ff;
    font-weight: 500;
    letter-spacing: 2px;
    margin-top: 8px;
    text-align: center;
    padding: 8px 16px;
    border-radius: 6px;
}

/* Animate.css 动画时间 */
.animate__animated {
    --animate-duration: 1s;
}

.animate__pulse {
    --animate-duration: 0.5s;
}

@media (max-width: 768px) {
    .chart-container {
        flex-direction: column;
        gap: 30px;
        padding: 20px;
        transform: translateY(-10px);
    }

    .percentage-value {
        font-size: 24px;
    }

    .counter-text {
        font-size: 18px;
        padding: 6px 12px;
    }
}

@media (max-width: 480px) {
    .chart-container {
        gap: 20px;
        padding: 15px;
    }

    .chart {
        width: 250px !important;
        height: 250px !important;
    }

    .percentage-value {
        font-size: 20px;
    }
}
</style>

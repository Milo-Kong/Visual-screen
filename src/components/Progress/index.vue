<template>
    <div class="dashboard">
        <div class="chart-container">
            <div ref="chart" class="chart-wrapper"></div>
        </div>
    </div>
</template>

<script>
import * as echarts from 'echarts'

export default {
    name: 'ProgressRing',
    data () {
        return {
            chart: null,
            progress: 0,
            timer: null
        }
    },
    mounted () {
        this.initChart()
        this.animateProgress()
    },
    beforeDestroy () {
        if (this.timer) clearInterval(this.timer)
        if (this.chart) this.chart.dispose()
    },
    methods: {
        // 初始化图表
        initChart () {
            this.chart = echarts.init(this.$refs.chart)
            const option = {
                backgroundColor: 'transparent',
                series: [
                    // 🌞 外层太阳扎刺效果
                    {
                        name: '太阳刺线',
                        type: 'custom',
                        coordinateSystem: null,
                        renderItem: (params, api) => {
                            const cx = api.getWidth() / 2
                            const cy = api.getHeight() / 2
                            const rOuter = Math.min(cx, cy) * 0.95
                            const rInner = rOuter * 0.85
                            const count = 60
                            const shapes = []
                            for (let i = 0; i < count; i++) {
                                const angle = (i / count) * Math.PI * 2
                                const x1 = cx + Math.cos(angle) * rInner
                                const y1 = cy + Math.sin(angle) * rInner
                                const x2 = cx + Math.cos(angle) * rOuter
                                const y2 = cy + Math.sin(angle) * rOuter
                                shapes.push({
                                    type: 'line',
                                    shape: { x1, y1, x2, y2 },
                                    style: {
                                        stroke: '#00ccff',
                                        lineWidth: 1,
                                        opacity: 0.5
                                    }
                                })
                            }
                            return {
                                type: 'group',
                                rotation: Date.now() / 2000, // 动态旋转光刺
                                children: shapes
                            }
                        },
                        silent: true,
                        animation: true
                    },

                    // 主环形进度条
                    {
                        type: 'pie',
                        center: ['50%', '50%'],
                        radius: ['70%', '85%'],
                        startAngle: 90,
                        silent: true,
                        label: { show: false },
                        data: [
                            {
                                value: this.progress,
                                itemStyle: {
                                    color: {
                                        type: 'linear',
                                        x: 0,
                                        y: 0,
                                        x2: 0,
                                        y2: 1,
                                        colorStops: [
                                            { offset: 0, color: '#00ccff' }, // 浅蓝
                                            { offset: 1, color: '#0066ff' }  // 深蓝
                                        ]
                                    }
                                }
                            },
                            { value: 100 - this.progress, itemStyle: { color: 'transparent' } }
                        ]
                    },

                    // 内层灰底环
                    {
                        type: 'pie',
                        center: ['50%', '50%'],
                        radius: ['70%', '85%'],
                        startAngle: 90,
                        silent: true,
                        label: { show: false },
                        z: 1,
                        data: [{ value: 100, itemStyle: { color: 'rgba(255,255,255,0.1)' } }]
                    },

                    // 中心文本
                    {
                        type: 'pie',
                        radius: ['0%', '0%'],
                        center: ['50%', '50%'],
                        label: {
                            position: 'center',
                            show: true,
                            fontSize: 24,
                            color: '#00ccff',
                            formatter: () => `${this.progress.toFixed(0)}%`
                        },
                        data: [1]
                    }
                ]
            }
            this.chart.setOption(option)
        },

        // 动态更新环形进度
        updateChartProgress (progress) {
            this.progress = progress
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
                                        x: 0,
                                        y: 0,
                                        x2: 0,
                                        y2: 1,
                                        colorStops: [
                                            { offset: 0, color: '#00ccff' },
                                            { offset: 1, color: '#0066ff' }
                                        ]
                                    }
                                }
                            },
                            { value: 100 - progress, itemStyle: { color: 'transparent' } }
                        ]
                    },
                    {},
                    {
                        label: {
                            formatter: () => `${progress.toFixed(0)}%`
                        }
                    }
                ]
            })
        },

        // 模拟进度动画
        animateProgress () {
            let progress = 0
            this.timer = setInterval(() => {
                progress += 1
                if (progress > 100) progress = 0
                this.updateChartProgress(progress)
            }, 100)
        }
    }
}
</script>

<style scoped>
.dashboard {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
}

.chart-container {
    width: 400px;
    height: 400px;
    position: relative;
}

.chart-wrapper {
    width: 100%;
    height: 100%;
}
</style>

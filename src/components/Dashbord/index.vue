<template>
    <div class="dashbord-container">
        <div class="row">
            <div class="metric">
                <p class="title">总注册企业数量</p>
                <p class="value">{{ data.totalRegistered }}家</p>
                <p class="sub">注册资本大于1000万: </p>
                <p class="sub">{{ data.registeredOver1000W }}家</p>
            </div>
            <div class="chart-wrapper" ref="registeredChart"></div>
            <div class="metric">
                <p class="title">总注册资本金</p>
                <p class="value">{{ data.totalRegisteredCapital }}亿元</p>
                <p class="sub">注册资本大于500万: </p>
                <p class="sub">{{ data.registeredOver500W }}家</p>
            </div>
        </div>

        <div class="row">
            <div class="metric">
                <p class="title">总入驻企业数量</p>
                <p class="value">{{ data.totalSettled }}家</p>
            </div>
            <div class="chart-wrapper" ref="settledChart"></div>
            <div class="metric">
                <p class="title">总签约面积</p>
                <p class="value">{{ data.totalArea }}平方米</p>
            </div>
        </div>
    </div>
</template>
<script>
import * as echarts from 'echarts'
export default {
    name: 'Dashbord',
    data () {
        return {
            data: {
                totalRegistered: 1234,
                registeredOver1000W: 234,
                totalRegisteredCapital: 1234,
                registeredOver500W: 234,
                totalSettled: 897,
                totalArea: 1234
            },
            registeredChartInstance: null,
            settledChartInstance: null
        }
    },
    mounted () {
        this.initCharts()
        window.addEventListener('resize', this.resizeCharts)
    },
    beforeDestroy () {
        window.removeEventListener('resize', this.resizeCharts)
        this.registeredChartInstance && this.registeredChartInstance.dispose()
        this.settledChartInstance && this.settledChartInstance.dispose()
    },
    methods: {
        initCharts () {
            // 总注册企业环形图
            this.registeredChartInstance = echarts.init(this.$refs.registeredChart)
            const registeredOption = {
                series: [
                    {
                        type: 'pie',
                        radius: ['70%', '90%'],
                        startAngle: 90,
                        avoidLabelOverlap: false,
                        label: { show: false },
                        data: [
                            { value: this.data.totalRegistered, name: '注册企业', itemStyle: { color: '#4facfe' } },
                            { value: 0, name: '', itemStyle: { color: 'transparent' } }
                        ],
                        hoverAnimation: false
                    }
                ]
            }
            this.registeredChartInstance.setOption(registeredOption)

            // 总入驻企业环形图
            this.settledChartInstance = echarts.init(this.$refs.settledChart)
            const settledOption = {
                series: [
                    {
                        type: 'pie',
                        radius: ['70%', '90%'],
                        startAngle: 90,
                        avoidLabelOverlap: false,
                        label: { show: false },
                        data: [
                            { value: this.data.totalSettled, name: '入驻企业', itemStyle: { color: '#43e97b' } },
                            { value: 0, name: '', itemStyle: { color: 'transparent' } }
                        ],
                        hoverAnimation: false
                    }
                ]
            }
            this.settledChartInstance.setOption(settledOption)
        },
        resizeCharts () {
            this.registeredChartInstance && this.registeredChartInstance.resize()
            this.settledChartInstance && this.settledChartInstance.resize()
        }
    }
}
</script>

<style scoped>
.dashbord-container {
    display: flex;
    flex-direction: column;
    gap: 20px;
    color: #fff;
    font-family: Arial, sans-serif;
}

.row {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.metric {
    text-align: start;
}

.metric .title {
    font-size: 16px;
    margin-bottom: 8px;
}

.metric sub {
    font-size: 28px;
    font-weight: bold;
    margin-bottom: 4px;
}

.metric .sub {
    font-size: 14px;
}

.chart-wrapper {
    width: 200px;
    height: 200px;
}
</style>

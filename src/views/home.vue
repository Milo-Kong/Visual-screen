<template>
    <div class="home-container">
        <div class="wrap" ref="editor">
            <!-- 顶部背景 -->
            <div class="top"></div>
            <!-- 图表区域 -->
            <div class="chart-section">
                <div class="charts-wrapper">
                    <!-- 柱状图 + 折线图 -->
                    <div class="chart-item">
                        <BarLineChart :chartData="chartData" />
                    </div>
                    <!-- 饼图 -->
                    <div class="chart-item">
                        <PieChart :chartData="chartData" />
                    </div>
                    <div class="chart-item">
                        <AreaStatus />
                    </div>
                </div>
            </div>

            <!-- 分割线 -->
            <div class="divider"></div>
        </div>
    </div>
</template>

<script>
import BarLineChart from '../components/BarLineChart'
import PieChart from '../components/PieChart'
import AreaStatus from '../components/AreaStatus'

export default {
    name: 'Home',
    components: {
        BarLineChart,
        PieChart,
        AreaStatus
    },
    data () {
        return {
            chartData: [
                { name: '设计小镇智慧园', value: 531, percentage: '18%' },
                { name: '张家湾设计小镇', value: 820, percentage: '28%' },
                { name: '方和正园', value: 650, percentage: '22%' },
                { name: '其他', value: 950, percentage: '32%' }
            ]
        };
    }
}
</script>

<style lang="scss" scoped>
.home-container {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;

    .wrap {
        transform-origin: 0px 0px 0px;
        background: url(../assets/img/bj.jpg) no-repeat;
        background-size: contain;
        background-position: 50% 0;
        background-color: rgb(0, 0, 0);
        width: 1920px;
        height: 1080px;
        overflow: auto;

        .top {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            height: 80px;
            background: url(../assets/img/top_nav.png) no-repeat;
            background-position: 65% 0;
        }

        .chart-section {
            position: absolute;
            top: 160px;
            left: 100px;
            width: calc(100% - 200px);
            display: flex;
        }

        .charts-wrapper {
            display: flex;
            gap: 40px;
        }

        .chart-item {
            width: 520px;
            height: 400px;
            background: rgba(255, 255, 255, 0.05);
            border-radius: 8px;
            border: 1px solid rgba(255, 255, 255, 0.1);
            padding: 16px;
        }

        .divider {
            position: absolute;
            left: 50px;
            top: 1000px;
            width: 90%;
            height: 50px;
            background: transparent;
        }
    }
}
</style>

<template>
    <div class="home-container">
        <div class="wrap" ref="editor">
            <!-- 顶部背景 -->
            <div class="top"></div>

            <!-- 主体布局 -->
            <div class="main-layout">
                <!-- 左侧 -->
                <div class="left-column">
                    <!-- 左上柱状图 + 折线图 -->
                    <div class="chart-item">
                        <BarLineChart />
                    </div>
                    <!-- 左下AreaStatus -->
                    <div class="chart-item">
                        <AreaStatus />
                    </div>
                </div>

                <!-- 中间竖排 StatsBottom + Dashbord -->
                <div class="middle-column">
                    <div class="chart-item">
                        <Dashbord />
                    </div>
                    <div class="chart-item">
                        <!-- <Progress /> -->
                         <StatsBottom />
                    </div>
                </div>

                <!-- 右侧饼图 -->
                <div class="right-column">
                    <div class="chart-item">
                        <PieChart />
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
import StatsBottom from '../components/StatsBottom'
import Dashbord from '../components/Dashbord'
import Progress from '../components/Progress'
export default {
    name: 'Home',
    components: {
        BarLineChart,
        PieChart,
        AreaStatus,
        StatsBottom,
        Dashbord, Progress
    },
}
</script>

<style lang="scss" scoped>
.home-container {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    overflow-y: auto;
    overflow-x: hidden;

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

        .main-layout {
            position: absolute;
            top: 160px;
            left: 100px;
            width: calc(100% - 200px);
            display: flex;
            gap: 40px;

            .left-column,
            .middle-column,
            .right-column {
                display: flex;
                flex-direction: column;
                gap: 20px;
            }

            .left-column {
                flex: 1;
            }

            .middle-column {
                display: flex;
                flex-direction: column;
                justify-content: flex-start;
                gap: 20px;
                width: 540px; // 可以根据需求调整宽度
            }

            .right-column {
                flex: 1;
                align-items: flex-start;
            }

            .chart-item {
                width: 520px;
                height: 400px;
                background: rgba(255, 255, 255, 0.05);
                border-radius: 8px;
                border: 1px solid rgba(255, 255, 255, 0.1);
                padding: 16px;
            }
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

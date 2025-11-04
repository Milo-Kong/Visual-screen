<template>
    <!-- 图表容器，ref 用于在 JS 中获取 DOM 元素 -->
    <div ref="barLineChart" class="chart" style="height: 400px;"></div>
</template>

<script>
import * as echarts from 'echarts';
import axios from 'axios';

export default {
    name: 'BarLineChart',

    data () {
        return {
            chart: null,          // 保存 ECharts 实例
            chartData: [],        // 存储从本地 JSON 获取的数据
            colors: ['#5470c6', '#91cc75', '#fac858', '#ee6666', '#73c0de', '#3ba272'] // 柱状图颜色
        };
    },

    computed: {
        // 计算占比数据数组，用于折线图
        percentageData () {
            return this.chartData.map(item => parseFloat(item.percentage));
        }
    },

    mounted () {
        this.loadData(); // 组件挂载后加载数据
        window.addEventListener('resize', this.handleResize); // 窗口大小改变时自适应
    },

    beforeDestroy () {
        // 销毁图表实例，防止内存泄漏
        if (this.chart) this.chart.dispose();
        window.removeEventListener('resize', this.handleResize);
    },

    methods: {
        // 异步加载本地 JSON 数据
        async loadData () {
            try {
                const res = await axios.get(`${process.env.BASE_URL}mock/linechart.json`); // ✅ 请求本地 JSON 文件
                this.chartData = res.data; // 将数据存入 chartData
                this.$nextTick(() => this.initChart()); // 数据更新后初始化图表
            } catch (error) {
                console.error('❌ 加载 linechart.json 失败:', error);
            }
        },

        // 初始化 ECharts 图表
        initChart () {
            if (!this.chartData.length) return; // 数据为空时不绘制

            // 初始化图表实例
            this.chart = echarts.init(this.$refs.barLineChart);

            const option = {
                tooltip: {
                    trigger: 'axis',
                    backgroundColor: 'rgba(30, 42, 58, 0.9)', // 提示框背景
                    borderColor: '#5470c6',
                    textStyle: { color: '#fff' },
                    axisPointer: {
                        type: 'none' // 禁用竖线
                    },
                    formatter: (params) => {
                        // 自定义提示内容
                        let result = `<div>${params[0].name}</div>`;
                        params.forEach(param => {
                            if (param.seriesType === 'bar') {
                                result += `<div>企业数量：${param.value} 家</div>`;
                            } else {
                                result += `<div>占比：${param.value}%</div>`;
                            }
                        });
                        return result;
                    }
                },
                legend: {
                    data: ['企业数量', '占比'],
                    top: 10,
                    textStyle: { color: '#fff', fontSize: 14 } // 图例文字样式
                },
                grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true }, // 图表边距
                xAxis: {
                    type: 'category',
                    data: this.chartData.map(item => item.name), // X 轴数据
                    axisLine: { lineStyle: { color: '#fff' } }, // X 轴颜色
                    axisLabel: { color: '#fff', fontSize: 14 }
                },
                yAxis: [
                    {
                        type: 'value',
                        name: '企业数量（家）',
                        axisLine: { show: true, lineStyle: { color: '#fff' } },
                        splitLine: { lineStyle: { color: 'rgba(255,255,255,0.2)', type: 'dashed' } },
                        axisLabel: { color: '#fff', formatter: '{value}' }
                    },
                    {
                        type: 'value',
                        name: '占比（%）',
                        axisLine: { show: true, lineStyle: { color: '#fff' } },
                        splitLine: { show: false },
                        axisLabel: { color: '#fff', formatter: '{value}%' },
                        min: 0, max: 100 // 折线图 Y 轴范围固定 0~100
                    }
                ],
                series: [
                    {
                        name: '企业数量',
                        type: 'bar',
                        barWidth: '25%', // 柱状图宽度
                        data: this.chartData.map((item, index) => ({
                            value: item.value,
                            itemStyle: { color: this.colors[index % this.colors.length] } // 柱子颜色循环
                        })),
                        label: {
                            show: true,
                            position: 'top',
                            formatter: '{c} 家', // 显示数值并加单位
                            color: '#fff',
                            fontSize: 13
                        }
                    },
                    {
                        name: '占比',
                        type: 'line',
                        yAxisIndex: 1, // 使用第二个 Y 轴
                        symbol: 'circle', // 折线点形状
                        symbolSize: 8,    // 折线点大小
                        lineStyle: { width: 3, color: '#91cc75' },
                        itemStyle: { color: '#91cc75', borderWidth: 2 },
                        data: this.percentageData, // 折线图数据
                        label: {
                            show: true,
                            position: 'top',
                            formatter: '{c}%',
                            color: '#91cc75',
                            fontSize: 12,
                            fontWeight: 'bold'
                        }
                    }
                ]
            };

            this.chart.setOption(option); // 设置图表配置项
        },

        // 窗口大小变化时图表自适应
        handleResize () {
            if (this.chart) this.chart.resize();
        }
    }
};
</script>

<style scoped>
.chart {
    width: 100%;
    /* 图表宽度自适应容器 */
}
</style>

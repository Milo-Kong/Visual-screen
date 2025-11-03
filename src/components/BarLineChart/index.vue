<template>
    <div ref="barLineChart" class="chart" style="height: 400px;"></div>
</template>

<script>
import * as echarts from 'echarts';
import axios from 'axios';

export default {
    name: 'BarLineChart',

    data () {
        return {
            chart: null,
            chartData: [], // 从本地 JSON 获取的数据
            colors: ['#5470c6', '#91cc75', '#fac858', '#ee6666', '#73c0de', '#3ba272']
        };
    },

    computed: {
        percentageData () {
            return this.chartData.map(item => parseFloat(item.percentage));
        }
    },

    mounted () {
        this.loadData();
        window.addEventListener('resize', this.handleResize);
    },

    beforeDestroy () {
        if (this.chart) this.chart.dispose();
        window.removeEventListener('resize', this.handleResize);
    },

    methods: {
        async loadData () {
            try {
                const res = await axios.get('/mock/linechart.json'); // ✅ 请求本地 JSON 文件
                this.chartData = res.data;
                this.$nextTick(() => this.initChart());
            } catch (error) {
                console.error('❌ 加载 linechart.json 失败:', error);
            }
        },

        initChart () {
            if (!this.chartData.length) return;

            this.chart = echarts.init(this.$refs.barLineChart);

            const option = {
                tooltip: {
                    trigger: 'axis',
                    backgroundColor: 'rgba(30, 42, 58, 0.9)',
                    borderColor: '#5470c6',
                    textStyle: { color: '#fff' },
                    formatter: (params) => {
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
                    textStyle: { color: '#fff', fontSize: 14 }
                },
                grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
                xAxis: {
                    type: 'category',
                    data: this.chartData.map(item => item.name),
                    axisLine: { lineStyle: { color: '#fff' } },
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
                        min: 0, max: 100
                    }
                ],
                series: [
                    {
                        name: '企业数量',
                        type: 'bar',
                        barWidth: '25%',
                        data: this.chartData.map((item, index) => ({
                            value: item.value,
                            itemStyle: { color: this.colors[index % this.colors.length] }
                        })),
                        label: {
                            show: true,
                            position: 'top',
                            formatter: '{c} 家',
                            color: '#fff',
                            fontSize: 13
                        }
                    },
                    {
                        name: '占比',
                        type: 'line',
                        yAxisIndex: 1,
                        symbol: 'circle',
                        symbolSize: 8,
                        lineStyle: { width: 3, color: '#91cc75' },
                        itemStyle: { color: '#91cc75', borderWidth: 2 },
                        data: this.percentageData,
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

            this.chart.setOption(option);
        },

        handleResize () {
            if (this.chart) this.chart.resize();
        }
    }
};
</script>

<style scoped>
.chart {
    width: 100%;
}
</style>

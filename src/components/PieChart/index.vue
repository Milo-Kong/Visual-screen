<template>
    <div ref="pieChart" class="chart" style="height: 400px;"></div>
</template>

<script>
import * as echarts from 'echarts';
import axios from 'axios';

export default {
    name: 'PieChart',
    data () {
        return {
            chart: null,
            chartData: [] // 存储从 JSON 读取的数据
        };
    },
    mounted () {
        this.loadChartData(); // 初始化时加载数据
        window.addEventListener('resize', this.handleResize);
    },
    beforeDestroy () {
        if (this.chart) this.chart.dispose();
        window.removeEventListener('resize', this.handleResize);
    },
    methods: {
        async loadChartData () {
            try {
                // 注意：public 下的文件用 /mock 路径访问
                const res = await axios.get(`${process.env.BASE_URL}mock/piechart.json`);
                this.chartData = res.data;
                this.initChart(); // 数据加载后再初始化图表
            } catch (error) {
                console.error('加载 piechart.json 失败：', error);
            }
        },
        initChart () {
            if (!this.chartData.length) return;

            const pieColors = ['#5470c6', '#91cc75', '#fac858', '#ee6666'];
            this.chart = echarts.init(this.$refs.pieChart);

            const option = {
                tooltip: {
                    trigger: 'item',
                    backgroundColor: 'rgba(30, 42, 58, 0.9)',
                    borderColor: '#5470c6',
                    textStyle: { color: '#fff' },
                    formatter: (params) =>
                        `${params.name}<br/>企业数量：${params.value} 家<br/>占比：${params.percent}%`
                },
                legend: {
                    orient: 'vertical',
                    right: '20px',
                    top: '120px',
                    textStyle: { color: '#fff', fontSize: 12 },
                    itemWidth: 12,
                    itemHeight: 12,
                    formatter: (name) => {
                        const item = this.chartData.find(d => d.name === name);
                        return `${name} | ${item.value}家 | ${item.percentage}`;
                    }
                },
                series: [
                    {
                        name: '企业数量',
                        type: 'pie',
                        radius: ['40%', '60%'],
                        center: ['30%', '45%'],
                        itemStyle: {
                            borderColor: '#1e2a3a',
                            borderWidth: 2
                        },
                        label: { show: false },
                        labelLine: { show: false },
                        data: this.chartData.map((item, i) => ({
                            value: item.value,
                            name: item.name,
                            itemStyle: { color: pieColors[i % pieColors.length] }
                        }))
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

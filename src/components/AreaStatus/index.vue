<template>
    <div class="area-status">
        <!-- 表头 -->
        <div class="table-header">
            <span>片区名称</span>
            <span>入驻企业数量</span>
            <span>年产值(万元)</span>
            <span>年税收(万元)</span>
            <span>经济增长指标</span>
        </div>

        <!-- 滚动表体 -->
        <vue-seamless-scroll :data="listData" :class-option="scrollOption" class="scroll-wrapper"
            :style="{ height: scrollHeight + 'px' }">
            <div class="table-body">
                <div class="table-row" v-for="(item, index) in listData" :key="index">
                    <span>{{ item.name }}</span>
                    <span>{{ item.companyCount }}</span>
                    <span>{{ item.productionValue }}</span>
                    <span>{{ item.taxIncome }}</span>
                    <span>{{ item.growthIndex }}</span>
                </div>
            </div>
        </vue-seamless-scroll>
    </div>
</template>

<script>
import axios from 'axios'

export default {
    data () {
        return {
            listData: [],
            rowHeight: 45,
            visibleRows: 8
        }
    },

    computed: {
        scrollHeight () {
            return this.rowHeight * this.visibleRows;
        },
        scrollOption () {
            return {
                step: 0.5,
                limitMoveNum: this.listData.length,
                hoverStop: true,
                direction: 1,
                openWatch: true,
                singleHeight: 0,
                waitTime: 0
            };
        }
    },

    created () {
        this.fetchData();
    },

    methods: {
        async fetchData () {
            try {
                // 这里请求本地的 JSON 文件（放在 public/mock/ 目录下）
                const res = await axios.get(`${process.env.BASE_URL}mock/area.json`);
                this.listData = res.data;
            } catch (error) {
                console.error('❌ 加载本地 JSON 失败:', error);
            }
        }
    }
}
</script>

<style lang="scss" scoped>
.area-status {
    color: #fff;
    font-family: "Microsoft YaHei";
    background: rgba(0, 30, 60, 0.6);
    border: 1px solid rgba(0, 180, 255, 0.3);
    border-radius: 6px;
    padding: 20px;
    box-shadow: 0 0 20px rgba(0, 150, 255, 0.3);
    overflow: hidden;
    height: 100%;
    box-sizing: border-box;

    .table-header,
    .table-row {
        display: grid;
        grid-template-columns: 2.2fr 1.2fr 1.2fr 1.2fr 1.2fr;
        text-align: center;
        align-items: center;
    }

    .table-header {
        background: rgba(0, 120, 255, 0.3);
        font-weight: bold;
        font-size: 12px;
        padding: 8px 0;
    }

    .scroll-wrapper {
        overflow: hidden;
        will-change: transform;
        backface-visibility: hidden;
    }

    .table-row {
        padding: 8px 0;
        transition: all 0.3s;
        background: rgba(0, 50, 100, 0.3);
        margin-top: 5px;
        border-radius: 4px;
        box-shadow: inset 0 0 10px rgba(0, 150, 255, 0.3);
        font-size: 13px;
        height: 35px;
    }
}
</style>

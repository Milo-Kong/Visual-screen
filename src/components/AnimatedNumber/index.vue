<template>
    <div class="counter" ref="counter">
        <div v-for="(digit, index) in displayDigits" :key="`digit-${index}`" class="counter-digit"
            :style="{ transform: `translateY(${-digit * digitHeight}px)` }">
            <span v-for="(num, numIndex) in digitNumbers" :key="`num-${numIndex}`" class="digit-span">{{ num }}</span>
        </div>
    </div>
</template>

<script>
export default {
    name: 'AnimatedNumber',
    props: {
        value: {
            type: Number,
            default: 0
        },
        digitsCount: {
            type: Number,
            default: 4
        },
        duration: {
            type: Number,
            default: 1500
        }
    },
    data () {
        return {
            displayDigits: [],
            digitHeight: 50,
            digitNumbers: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0],
            animationTimer: null,
            currentValue: 0
        };
    },
    watch: {
        value: {
            immediate: true,
            handler (newVal) {
                this.animateToValue(newVal);
            }
        }
    },
    mounted () {
        this.initDigits();
        this.updateHeights();
        window.addEventListener('resize', this.handleResize);
    },
    beforeDestroy () {
        if (this.animationTimer) clearInterval(this.animationTimer);
        window.removeEventListener('resize', this.handleResize);
    },
    methods: {
        initDigits () {
            this.displayDigits = Array(this.digitsCount).fill(0);
        },
        updateHeights () {
            if (window.innerWidth <= 768) {
                this.digitHeight = 40;
            } else {
                this.digitHeight = 50;
            }
        },
        handleResize () {
            this.updateHeights();
        },
        animateToValue (targetValue) {
            const duration = this.duration;
            const steps = 30;
            const stepTime = duration / steps;

            // 清除之前的动画定时器
            if (this.animationTimer) {
                clearInterval(this.animationTimer);
            }

            let startValue = this.currentValue;
            const valueStep = (targetValue - startValue) / steps;

            this.animationTimer = setInterval(() => {
                startValue += valueStep;

                // 确保不超出目标值
                if ((valueStep > 0 && startValue >= targetValue) ||
                    (valueStep < 0 && startValue <= targetValue)) {
                    startValue = targetValue;
                }

                this.currentValue = startValue;
                this.updateDigits(Math.floor(startValue));

                // 动画完成
                if (startValue === targetValue) {
                    clearInterval(this.animationTimer);
                    this.animationTimer = null;
                    this.updateDigits(targetValue);
                }
            }, stepTime);
        },
        updateDigits (number) {
            const numberStr = number.toString().padStart(this.digitsCount, '0');
            const newDigits = numberStr.split('').map(Number);
            this.displayDigits = [...newDigits];
        }
    }
};
</script>

<style scoped>
.counter {
    display: flex;
    overflow: hidden;
    height: 50px;
    justify-content: center;
    margin-bottom: 12px;
    align-items: flex-start;
    gap: 0;
    padding: 0 15px;
}

.counter-digit {
    display: flex;
    flex-direction: column;
    transition: transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
    height: 50px;
    width: 30px;
    text-align: center;
    position: relative;
    line-height: 50px;
}

.digit-span {
    height: 50px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 32px;
    font-weight: 700;
    color: #B7E1FF;
    width: 100%;
    line-height: 1;
    font-family: 'Arial', sans-serif;
    flex-shrink: 0;
}

@media (max-width: 768px) {
    .counter {
        height: 40px;
        padding: 0 12px;
    }

    .counter-digit {
        height: 40px;
        width: 24px;
        line-height: 40px;
    }

    .digit-span {
        height: 40px;
        font-size: 26px;
    }

    .counter-digit:not(:last-child)::after {
        height: 24px;
        right: -1px;
    }
}

@media (max-width: 480px) {
    .counter {
        padding: 0 10px;
    }

    .counter-digit {
        width: 20px;
        line-height: 40px;
    }

    .digit-span {
        font-size: 22px;
    }
}
</style>
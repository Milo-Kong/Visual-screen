import Vue from 'vue'
import App from './App.vue'
import router from './routers'
import '@/assets/css/common.scss'
import VueSeamlessScroll from 'vue-seamless-scroll'
Vue.config.productionTip = false
Vue.use(VueSeamlessScroll)
new Vue({
  router,
  render: h => h(App)
}).$mount('#app')

import Vue from 'vue'
import Router from 'vue-router'
import Home from '@/views/home.vue'
import Login from '@/views/login.vue'

Vue.use(Router)

export default new Router({
    mode: 'history', // 或者改成 'hash' 模式
    routes: [
        {
            path: '/',
            redirect: '/home' // ✅ 默认进入 home 页面
        },
        {
            path: '/home',
            name: 'Home',
            component: Home
        },
        {
            path: '/login',
            name: 'Login',
            component: Login
        }
    ]
})

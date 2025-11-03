module.exports = {
    outputDir: 'dist',
    productionSourceMap: false,
    publicPath: process.env.NODE_ENV === 'production' ? process.env.DEPLOY_PATH : '/',
    devServer: {
        port: 8989,
        open:true,
        proxy: {
            '/api': {
                target: 'https://vr.jzhu.cn', // 只到域名+端口
                changeOrigin: true,
                pathRewrite: { '^/api': '/api' } // 自动加上 /chinaums_apply/api
            }
        }
    },
    css: {
        loaderOptions: {
            scss: {
            }
        }
    },
    lintOnSave: false
}

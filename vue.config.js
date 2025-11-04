module.exports = {
    outputDir: 'dist',
    productionSourceMap: false,
    publicPath: process.env.NODE_ENV === 'production' ? process.env.DEPLOY_PATH : '/',
    devServer: {
        port: 8989,
        open:true,
        proxy: {
            '/api': {
                target: 'https://vr.jzhu.cn', 
                changeOrigin: true,
                pathRewrite: { '^/api': '/api' }
            }
        }
    },
    css: {
        loaderOptions: {
            scss: {
                prependData: `@import "@/common/css/config.scss";`
            }
        }
    },
    lintOnSave: false
}

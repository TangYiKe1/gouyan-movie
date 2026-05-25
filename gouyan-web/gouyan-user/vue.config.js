module.exports = {
    devServer: {
        port: 8082,
        disableHostCheck: true,
        proxy: {
            '/sys': {
                target: 'http://localhost:8181',
                changeOrigin: true
            },
            '/captcha': {
                target: 'http://localhost:8181',
                changeOrigin: true
            },
            '/upload': {
                target: 'http://localhost:8181',
                changeOrigin: true
            },
            '/images': {
                target: 'http://localhost:8181',
                changeOrigin: true
            }
        }
    },
    chainWebpack: config => {
        // 设置页面标题
        config.plugin('html').tap(args => {
            args[0].title = '狗眼电影'; // 在这里设置你想要的标题
            return args;
        });
    }
}

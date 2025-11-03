const open = require('open');
const http = require('http');

const url = 'http://localhost:8000';

// 检查端口是否可访问（判断 devServer 是否启动）
function checkServer () {
    return new Promise((resolve) => {
        const req = http.get(url, () => resolve(true));
        req.on('error', () => resolve(false));
        req.end();
    });
}

(async () => {
    // 检查浏览器是否已有该地址（这里用 macOS 命令示例）
    const { exec } = require('child_process');
    exec(`osascript -e 'tell application "Google Chrome" to get URL of active tab of window 1'`, async (err, stdout) => {
        if (!stdout.includes(url)) {
            const isUp = await checkServer();
            if (isUp) {
                console.log('✅ 打开浏览器访问项目:', url);
                open(url);
            } else {
                console.log('⚠️ 服务器还未启动');
            }
        } else {
            console.log('🌈 当前浏览器已打开该页面，不再重复打开');
        }
    });
})();

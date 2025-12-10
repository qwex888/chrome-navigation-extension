// 新标签页脚本
console.log('=== 页面脚本开始执行 ===');

// 获取 iframe 元素
const iframe = document.getElementById('navFrame');

console.log('iframe元素:', iframe);
console.log('CONFIG 对象:', typeof CONFIG !== 'undefined' ? CONFIG : '未定义');

// 检查配置是否存在
if (typeof CONFIG === 'undefined' || !CONFIG.navigationUrl) {
    console.error('❌ 配置文件缺失或配置不正确！');
    
    // 配置文件不存在或配置不正确时的提示
    document.body.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: center; height: 100vh; font-family: Arial, sans-serif; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
            <div style="background: white; padding: 40px; border-radius: 10px; box-shadow: 0 10px 40px rgba(0,0,0,0.2); max-width: 600px; text-align: center;">
                <h1 style="color: #333; margin-bottom: 20px;">⚙️ 配置缺失</h1>
                <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">
                    请先配置你的导航网站地址：
                </p>
                <ol style="text-align: left; color: #666; line-height: 1.8; margin-bottom: 20px;">
                    <li>在扩展目录中找到 <code style="background: #f5f5f5; padding: 2px 6px; border-radius: 3px;">config.example.js</code></li>
                    <li>复制并重命名为 <code style="background: #f5f5f5; padding: 2px 6px; border-radius: 3px;">config.js</code></li>
                    <li>修改 <code style="background: #f5f5f5; padding: 2px 6px; border-radius: 3px;">navigationUrl</code> 为你的网站地址</li>
                    <li>重新加载此扩展即可</li>
                </ol>
                <p style="color: #999; font-size: 14px;">
                    💡 提示：详细说明请查看 README.md 文件
                </p>
            </div>
        </div>
    `;
    throw new Error('配置文件缺失');
}

console.log('✅ 配置文件加载成功');
console.log('导航URL:', CONFIG.navigationUrl);

// 设置 iframe 的 src
iframe.src = CONFIG.navigationUrl;
console.log('✅ 已设置 iframe src:', iframe.src);

// 如果配置了自定义标题，更新页面标题
if (CONFIG.title) {
    document.title = CONFIG.title;
    console.log('✅ 已设置页面标题:', CONFIG.title);
}

// 监听 iframe 加载完成事件
iframe.addEventListener('load', function() {
    console.log('✅ iframe load事件触发了！');
    console.log('当前时间:', new Date().toLocaleTimeString());
});

// 处理可能的加载错误
iframe.addEventListener('error', function(e) {
    console.error('❌ iframe error事件触发！', e);
});

console.log('=== 页面脚本执行完毕 ===');


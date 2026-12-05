const CUSTOMER_SITES = {
    lzi: {
        api: 'https://cj.lziapi.com/api.php/provide/vod/',
        name: '影视工厂',
    },
    bfzy: {
        api: 'https://bfzyapi.com/api.php/provide/vod',
        name: '暴风资源',
    }
};

// 调用全局方法合并
if (window.extendAPISites) {
    window.extendAPISites(CUSTOMER_SITES);
} else {
    console.error("错误：请先加载 config.js！");
}

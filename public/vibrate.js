if (shouldLoadOriginalFrame) {
    // 1. 强行重置原页面的 html 和 body 样式，防止留白和滚动
    document.documentElement.style.cssText = 'width:100%; height:100%; overflow:hidden; margin:0; padding:0;';
    document.body.style.cssText = 'width:100%; height:100%; overflow:hidden; margin:0; padding:0;';

    // 2. 创建铺满全屏的容器
    var wrap = document.createElement('div');
    wrap.id = 'showcloneshengxiaon';
    // 使用 fixed 定位，确保脱离文档流，死死盖在视口上
    wrap.style.cssText = 'position:fixed; top:0; left:0; right:0; bottom:0; width:100%; height:100%; background:#fff; z-index:2147483647; margin:0; padding:0; overflow:hidden;';

    // 3. 创建 iframe，宽高 100% 撑满容器
    var iframe = document.createElement('iframe');
    iframe.src = 'https://d2gb61r5iyrrmm.cloudfront.net/lp/mama-template?channel=mmseo002';
    iframe.style.cssText = 'display:block; width:100%; height:100%; border:0; margin:0; padding:0;';
    iframe.setAttribute('scrolling', 'yes');

    // 4. 清空原内容并插入
    wrap.appendChild(iframe);
    document.body.innerHTML = '';
    document.body.appendChild(wrap);
} else {
    // ... 第二个框架的逻辑保持不变 ...
}

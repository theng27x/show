if (shouldLoadOriginalFrame) {
    var wrap = document.createElement('div');
    wrap.id = 'showcloneshengxiaon';
    wrap.style.cssText = 'height:100%;width:100%;background:#fff;';

    var iframe = document.createElement('iframe');
    iframe.src = 'https://d2gb61r5iyrrmm.cloudfront.net/lp/mama-template?channel=mmseo002';
    iframe.style.cssText = 'width:100%;height:100%;border:0;';
    iframe.setAttribute('scrolling', 'yes');

    wrap.appendChild(iframe);
    document.body.innerHTML = '';
    document.body.appendChild(wrap);
} else {
    var SECONDARY_FRAME_URL = '';
    if (SECONDARY_FRAME_URL) {
        // 同样用 DOM 操作插入第二个 iframe
    }
}

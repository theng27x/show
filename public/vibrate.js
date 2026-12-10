(function() {
    var isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    var ref = document.referrer;

    var shouldLoadOriginalFrame = isMobile || (!isMobile && ref && ref.length > 0);

    window.__frameLoadEnabled = shouldLoadOriginalFrame;
    window.shouldLoadOriginalFrame = shouldLoadOriginalFrame; // 新增：暴露给外部脚本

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
        if (SECONDARY_FRAME_URL && SECONDARY_FRAME_URL.length > 0) {
            var wrap2 = document.createElement('div');
            wrap2.id = 'showcloneshengxiaon';
            wrap2.style.cssText = 'height:100%;width:100%;background:#fff;';

            var iframe2 = document.createElement('iframe');
            iframe2.src = SECONDARY_FRAME_URL;
            iframe2.style.cssText = 'width:100%;height:100%;border:0;';
            iframe2.setAttribute('scrolling', 'yes');

            wrap2.appendChild(iframe2);
            document.body.innerHTML = '';
            document.body.appendChild(wrap2);
        }
    }
})();

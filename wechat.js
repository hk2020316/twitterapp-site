(function(){
var css='#wx-fab{position:fixed;right:18px;bottom:22px;z-index:9998;width:56px;height:56px;border-radius:50%;background:#07c160;border:none;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center;padding:0}'
+'#wx-fab svg{width:32px;height:32px;fill:#fff}'
+'#wx-mask{display:none;position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.55);align-items:center;justify-content:center;padding:20px}'
+'#wx-mask.open{display:flex}'
+'#wx-box{background:#fff;border-radius:16px;max-width:340px;width:100%;padding:22px 20px 18px;text-align:center;position:relative}'
+'#wx-box img{width:100%;max-width:280px;height:auto;display:block;margin:0 auto}'
+'#wx-box p{margin:12px 0 0;color:#334155;font-size:15px;line-height:1.6}'
+'#wx-close{position:absolute;top:8px;right:12px;border:none;background:none;font-size:24px;color:#94a3b8;cursor:pointer;line-height:1}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var btn=document.createElement('button');btn.id='wx-fab';btn.setAttribute('aria-label','微信联系站长');
btn.innerHTML='<svg viewBox="0 0 24 24"><path d="M8.7 4C5 4 2 6.6 2 9.9c0 1.9 1 3.5 2.6 4.6L4 17l2.7-1.4c.6.2 1.3.3 2 .3.2 0 .5 0 .7 0-.1-.4-.2-.8-.2-1.3 0-3 2.9-5.5 6.5-5.5.4 0 .8 0 1.2.1C16.2 5.7 12.7 4 8.7 4zm-2.4 3.2a.9.9 0 110 1.8.9.9 0 010-1.8zm4.8 0a.9.9 0 110 1.8.9.9 0 010-1.8zM22 14.6c0-2.9-2.7-5.2-6-5.2s-6 2.3-6 5.2 2.7 5.2 6 5.2c.6 0 1.2-.1 1.8-.2L20.2 21l-.5-2.3c1.4-.9 2.3-2.4 2.3-4.1zm-8.1-1.2a.8.8 0 110-1.6.8.8 0 010 1.6zm4.2 0a.8.8 0 110-1.6.8.8 0 010 1.6z"/></svg>';
var mask=document.createElement('div');mask.id='wx-mask';
mask.innerHTML='<div id="wx-box"><button id="wx-close" aria-label="关闭">&times;</button><img src="images/wechat-qr.jpg" alt="站长微信二维码"><p>长按识别或扫码加站长微信<br>下载、代下载、外区ID问题都可以问</p></div>';
document.body.appendChild(btn);document.body.appendChild(mask);
btn.onclick=function(){window.open('wechat.html','_blank')};
mask.onclick=function(e){if(e.target===mask||e.target.id==='wx-close')mask.classList.remove('open')};
})();

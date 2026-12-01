/*!
 * 雅緻全屋定製 ELEGANT HK｜AI 客服懸浮元件 v2.2（2026-12 第二輪校準）
 * 用法：喺 </body> 前加 <script src='chat-widget.js'></script>
 * 平台：Dify Cloud 5 個已發布 BOT，純前端、唔使 API Key
 * 官網：https://www.hkelegant.top/（舊 vip.hkelegant.top 已停用）
 * 服務熱線：+852 6580 0856｜WhatsApp：+852 6570 9697
 * v2.2 位置調整：避開官網既有 .float-wa（右下 WhatsApp）與手機版 .mobile-bar
 *  桌面 .yz-btn bottom:90px／.yz-panel bottom:148px；手機並排讓位 + safe-area
 * 依據：瀏覽器 Gemini「雅緻全屋定製AI客服訓練方案」最新一輪回覆
 */
(function () {
  'use strict';

  var BOTS = window.YIZHI_BOTS || [
    { key: '01', name: '客服總控', desc: '一般查詢／自動分流', url: 'https://udify.app/chat/rEKJAmIjJRtewWTA' },
    { key: '02', name: '售前報價', desc: '報價區間／產品介紹', url: 'https://udify.app/chat/yFHT6X2xAps3wT1J' },
    { key: '03', name: '空間方案', desc: '蝸居收納／設計建議', url: 'https://udify.app/chat/l8GjXtVj4yDEtby7' },
    { key: '04', name: '度尺排期', desc: '預約免費上門度尺', url: 'https://udify.app/chat/8M4lM5SxhmAWRF1u' },
    { key: '05', name: '售後跟進', desc: '工程進度／保固', url: 'https://udify.app/chat/Qqo7TSmiaemAAOBw' }
  ];
  var WA = 'https://wa.me/85265709697';
  var TEL = 'tel:+85265800856';
  var SITE = 'https://www.hkelegant.top/';

  var css = `
.yz-btn{position:fixed;right:22px;bottom:90px;z-index:95;display:inline-flex;align-items:center;justify-content:center;gap:8px;height:46px;padding:0 16px;border:0;border-radius:999px;cursor:pointer;background:#C8971A;color:#fff;font:600 14px/1 system-ui,-apple-system,'Noto Sans TC',sans-serif;box-shadow:0 8px 24px rgba(61,48,34,.28);transition:transform .18s,box-shadow .18s,background-color .18s}
.yz-btn:hover{transform:translateY(-2px);box-shadow:0 12px 30px rgba(61,48,34,.36);background:#B08312}
.yz-btn svg{width:20px;height:20px;fill:currentColor;flex:none}
.yz-panel{position:fixed;right:22px;bottom:148px;z-index:120;width:380px;max-width:calc(100vw - 32px);height:540px;max-height:calc(100vh - 170px);background:#FBF6EC;border:1px solid #E8DFD0;border-radius:16px;overflow:hidden;box-shadow:0 18px 50px rgba(61,48,34,.32);display:none;flex-direction:column;font-family:system-ui,-apple-system,'Noto Sans TC',sans-serif}
.yz-panel.yz-open{display:flex}
.yz-head{background:#3D3022;color:#F5E6B8;padding:13px 15px;display:flex;align-items:center;justify-content:space-between;flex:none}
.yz-head b{font-size:14px;letter-spacing:.3px}
.yz-head small{display:block;font-size:11px;opacity:.72;margin-top:3px;font-weight:400}
.yz-close{background:none;border:0;color:#F5E6B8;font-size:24px;line-height:1;cursor:pointer;padding:0 3px}
.yz-tabs{display:flex;gap:6px;overflow-x:auto;padding:9px 10px;background:#fff;border-bottom:1px solid #E8DFD0;flex:none;scrollbar-width:thin}
.yz-tab{border:1px solid #E8DFD0;background:#FBF6EC;color:#3D3022;border-radius:999px;padding:6px 11px;font-size:12px;white-space:nowrap;cursor:pointer;flex:none}
.yz-tab.yz-active{background:#C8971A;border-color:#C8971A;color:#fff;font-weight:700}
.yz-frame{flex:1;border:0;width:100%;background:#fff}
.yz-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 11px;background:#fff;border-top:1px solid #E8DFD0;font-size:11.5px;flex:none}
.yz-foot a{text-decoration:none;color:#3D3022;white-space:nowrap}
.yz-foot a.yz-wa{color:#128C7E;font-weight:700}
/* 手機版：讓位 .mobile-bar（bottom:0），並與 .float-wa 並排唔重疊 */
@media(max-width:520px){
  .float-wa{right:14px !important;bottom:calc(70px + env(safe-area-inset-bottom, 0px)) !important;width:48px !important;height:48px !important;z-index:95 !important}
  .yz-btn{right:72px;bottom:calc(70px + env(safe-area-inset-bottom, 0px));height:48px;padding:0 14px;font-size:13px;z-index:95}
  .yz-panel{left:12px;right:12px;bottom:calc(128px + env(safe-area-inset-bottom, 0px));width:auto;max-width:none;height:70vh;max-height:calc(100vh - 144px);z-index:120}
}
`;

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var btn = document.createElement('button');
  btn.className = 'yz-btn';
  btn.type = 'button';
  btn.setAttribute('aria-label', '開啟雅緻全屋定製 AI 客服');
  btn.innerHTML = `<svg viewBox='0 0 24 24'><path d='M12 2C6.48 2 2 6.03 2 11.05c0 2.7 1.3 5.1 3.34 6.72L4.8 21.6l4.02-1.68c1.02.27 2.1.42 3.18.42 5.52 0 10-4.03 10-9.05C22 6.03 17.52 2 12 2zm1.1 12.2h-2.2v-1.1h2.2v1.1zm.95-3.2c-.28.5-.7.86-1.05 1.16-.3.26-.45.44-.5.74h-1.6c.08-.72.4-1.16.9-1.6.35-.3.6-.56.72-.86.14-.34.06-.78-.22-1.02-.3-.26-.76-.2-1.02.1-.16.18-.24.4-.22.64H8.5c-.02-.9.42-1.74 1.16-2.2.9-.56 2.08-.36 2.7.42.5.62.5 1.5.14 2.16-.14.26-.3.5-.45.7z'/></svg><span>雅緻 AI 客服</span>`;
  document.body.appendChild(btn);

  var panel = document.createElement('div');
  panel.className = 'yz-panel';
  panel.innerHTML = `
<div class='yz-head'><div><b>雅緻全屋定製 ELEGANT HK · AI 客服</b><small>AI 24 小時｜門市 週一至週六 09:00–19:00・週日 10:00–17:00</small></div><button class='yz-close' type='button' aria-label='關閉'>×</button></div>
<div class='yz-tabs'></div>
<iframe class='yz-frame' title='雅緻 AI 客服對話' allow='clipboard-write'></iframe>
<div class='yz-foot'><a class='yz-new' target='_blank' rel='noopener'>喺新視窗開啟 ↗</a><span><a class='yz-wa' href='${WA}' target='_blank' rel='noopener'>WhatsApp</a> · <a href='${TEL}'>+852 6580 0856</a> · <a href='${SITE}' target='_blank' rel='noopener'>www.hkelegant.top</a></span></div>
`;
  document.body.appendChild(panel);

  var tabs = panel.querySelector('.yz-tabs');
  var frame = panel.querySelector('.yz-frame');
  var openNew = panel.querySelector('.yz-new');
  var current = null;

  function select(key) {
    var bot = null;
    for (var i = 0; i < BOTS.length; i++) { if (BOTS[i].key === key) { bot = BOTS[i]; break; } }
    if (!bot) { bot = BOTS[0]; }
    if (current === bot.key) { return; }
    current = bot.key;
    frame.src = bot.url;
    openNew.href = bot.url;
    var nodes = tabs.querySelectorAll('.yz-tab');
    for (var j = 0; j < nodes.length; j++) {
      nodes[j].classList.toggle('yz-active', nodes[j].getAttribute('data-key') === bot.key);
    }
    try { localStorage.setItem('yizhi_bot', bot.key); } catch (e) {}
  }

  BOTS.forEach(function (bot) {
    var t = document.createElement('button');
    t.type = 'button';
    t.className = 'yz-tab';
    t.setAttribute('data-key', bot.key);
    t.textContent = bot.key + ' ' + bot.name;
    t.title = bot.desc;
    t.addEventListener('click', function () { select(bot.key); });
    tabs.appendChild(t);
  });

  function toggle(open) {
    panel.classList.toggle('yz-open', open);
    if (open && !frame.src) {
      var saved = null;
      try { saved = localStorage.getItem('yizhi_bot'); } catch (e) {}
      select(saved || BOTS[0].key);
    }
  }

  btn.addEventListener('click', function () { toggle(!panel.classList.contains('yz-open')); });
  panel.querySelector('.yz-close').addEventListener('click', function () { toggle(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { toggle(false); } });

  window.YizhiChat = {
    open: function (key) { toggle(true); if (key) { select(key); } },
    close: function () { toggle(false); },
    bots: BOTS
  };

  // WhatsApp / IG deep link: ?ai=01 or #ai opens the correct bot tab automatically.
  try {
    var qs = new URLSearchParams(location.search);
    var ai = qs.get('ai') || (location.hash === '#ai' ? '01' : '');
    if (ai) {
      var wanted = /^\d{2}$/.test(ai) ? ai : (BOTS[0] && BOTS[0].key);
      window.YizhiChat.open(wanted);
    }
  } catch (e) {}
})();

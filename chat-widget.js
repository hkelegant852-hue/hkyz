/*YZ_OK*//* 雅緻全屋定製 ELEGANT HK｜AI 客服 loader v3.2 2026-12-04｜優先新 app（v3.2 版面精簡 widget）＋舊 app 後備＋重試＋script 後備＋WhatsApp 最後防線 */
(function(){
  var HOSTS=[
    {h:'https://yizhi-bot-dsl-23247.app.workbuddy.host',q:'?sharecode=UR6Q6QKVK6'},
    {h:'https://yizhi-bot-dsl.app.workbuddy.host',q:'?sharecode=K526FCORMV'}
  ];
  var idx=0;
  function b(){return HOSTS[idx]}
  function url(p){var x=b();return x.h+p+x.q}
  function fb(){
    if(document.getElementById('yz-fb'))return;
    var a=document.createElement('a');a.id='yz-fb';
    a.href='https://wa.me/85265709697?text='+encodeURIComponent('想問吓裝修報價／度尺');
    a.textContent='雅緻 AI 客服連線中 · WhatsApp +852 6570 9697 ／ 熱線 +852 6580 0856';
    a.style.cssText='position:fixed;right:16px;bottom:96px;z-index:9999;background:#25D366;color:#fff;padding:12px 18px;border-radius:26px;font:14px sans-serif;text-decoration:none;box-shadow:0 4px 14px rgba(0,0,0,.2)';
    document.body.appendChild(a);
  }
  function grab(u,guard){
    return fetch(u+'&r='+Date.now(),{mode:'cors',cache:'no-store'}).then(function(r){if(!r.ok)throw new Error('http');return r.text()}).then(function(t){if(t.indexOf(guard)<0)throw new Error('bad');new Function(t)()});
  }
  function main(n){
    grab(url('/chat-widget.js'),'YizhiChat').then(function(){if(!window.YizhiChat)throw new Error('noglobal')}).catch(function(){
      if(n<2){setTimeout(function(){main(n+1)},700);return;}
      if(idx+1<HOSTS.length){idx++;setTimeout(function(){go(0)},300);return;}
      var s=document.createElement('script');s.src=HOSTS[0].h+'/chat-widget.js'+HOSTS[0].q;
      s.onload=function(){if(!window.YizhiChat)fb()};s.onerror=fb;document.head.appendChild(s);
    });
  }
  function go(n){grab(url('/booking-wizard.js'),'YizhiBooking').then(function(){main(n)},function(){main(n)})}
  go(0);
  setTimeout(function(){if(!window.YizhiChat)fb()},15000);
})();

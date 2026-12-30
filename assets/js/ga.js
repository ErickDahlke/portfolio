/* Google Analytics 4. Visitors in Europe are asked first; nothing loads for them until they accept.
   On the home site every project opened (#p-...) counts as its own page. */
(function(){
  var ID='G-PGEM19SLG2', KEY='ga-consent', host='erickdahlke.vercel.app';
  if(location.hostname!==host&&!window.__gaTest)return;
  var saved=null;try{saved=localStorage.getItem(KEY)}catch(e){}
  var tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
  var ask=!tz||/^Europe\/|^Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe)$|^Asia\/(Nicosia|Famagusta)$|^Africa\/Ceuta$/.test(tz);
  if(saved==='no')return;
  if(saved==='yes'||!ask)start();else banner();

  function start(){
    log();
    window.dataLayer=window.dataLayer||[];
    function gtag(){dataLayer.push(arguments)}
    gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('js',new Date());
    gtag('config',ID,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false});
    var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(s);

    var home=location.pathname==='/'||location.pathname==='/index.html', last='', ref=document.referrer;
    function view(){
      var h=location.hash.slice(1), path=location.pathname, title=document.title;
      if(home&&h.indexOf('p-')===0){
        path='/projects/'+h.slice(2).replace('--','/');
        var h1=document.querySelector('#view h1');if(h1)title=h1.textContent+' | '+title;
      }
      if(path===last)return;last=path;
      var url=location.origin+path+location.search;
      gtag('set',{page_location:url,page_title:title,page_referrer:ref});
      gtag('event','page_view');
      ref=url;
    }
    view();
    if(home)addEventListener('hashchange',function(){setTimeout(view,0)});
  }

  /* Private visit log: which case study was opened, from which channel, for how long. No cookie, no name, no IP. */
  function log(){
    var m=/^\/(?:case-studies\/)?(cgk-linens|winona|zulay|hoppy-sips)(?:\/|$)/.exec(location.pathname);
    if(!m||navigator.webdriver||!navigator.sendBeacon)return;
    var e={'cgk-linens':'cgk','hoppy-sips':'hoppy'}[m[1]]||m[1], q=new URLSearchParams(location.search);
    var c=(q.get('de')||q.get('utm_source')||'').toLowerCase();
    c=/linkedin/.test(c)?'linkedin':/mail/.test(c)?'email':/form/.test(c)?'formulario':'';
    if(!c&&/linkedin|lnkd\.in/.test(document.referrer))c='linkedin';
    var id=(Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2)+'00000000').slice(0,16);
    function send(o){navigator.sendBeacon('/api/visita',new Blob([JSON.stringify(o)],{type:'application/json'}))}
    send({id:id,e:e,c:c||'outros'});
    var open=0, since=document.hidden?0:Date.now();
    function pause(){if(since){open+=Date.now()-since;since=0;send({id:id,s:open/1000})}}
    document.addEventListener('visibilitychange',function(){if(document.hidden)pause();else since=Date.now()});
    addEventListener('pagehide',pause);
  }

  function banner(){
    var css=document.createElement('style');
    css.textContent='.gac{position:fixed;left:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:40;max-width:min(360px,calc(100vw - 32px));box-sizing:border-box;padding:16px;border:1px solid #111210;border-radius:14px;background:#F3F2EE;color:#111210;font:400 14px/1.5 Inter,-apple-system,sans-serif;text-align:left}.gac p{margin:0 0 12px;font:inherit;color:inherit}.gac div{display:flex;gap:8px}.gac button{font:500 14px/1 Inter,-apple-system,sans-serif;padding:10px 18px;border-radius:99px;border:1px solid #111210;background:transparent;color:#111210;cursor:pointer}';
    var box=document.createElement('section');box.className='gac';box.setAttribute('aria-label','Cookie consent');
    box.innerHTML='<p>I use Google Analytics cookies and a simple visit log to see which projects get opened, and from which city. No ads.</p><div><button type="button" data-c="yes">Accept</button><button type="button" data-c="no">Decline</button></div>';
    box.addEventListener('click',function(e){
      var c=e.target.getAttribute('data-c');if(!c)return;
      try{localStorage.setItem(KEY,c)}catch(err){}
      box.remove();if(c==='yes')start();
    });
    document.head.appendChild(css);document.body.appendChild(box);
  }
})();

(function(){
var d=document,$=function(s,r){return(r||d).querySelector(s)},$$=function(s,r){return[].slice.call((r||d).querySelectorAll(s))};
var RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
d.documentElement.classList.add('js');
/* preloader */
try{history.scrollRestoration='manual';if(location.hash)history.replaceState(null,'',location.pathname+location.search)}catch(e){}scrollTo(0,0);addEventListener('load',function(){scrollTo(0,0)});addEventListener('pageshow',function(){scrollTo(0,0)});
var pl=$('#pl'),pn=$('#pn'),pi=$('#pi'),t0=performance.now();
function ptick(){var p=Math.min(1,(performance.now()-t0)/1800);pn.textContent=Math.max(1,Math.round(p*100));pi.style.setProperty('--p',(p*100)+'%');if(p<1)requestAnimationFrame(ptick);else{pl.classList.add('go');setTimeout(start,120)}}
var started=false;function start(){if(started)return;started=true;d.body.classList.add('ready');scrollTo(0,0);reveal()}
if(RM){pl.style.display='none';start()}else{ptick();setTimeout(start,3000)}
/* split words */
function split(el){var n=0;(function walk(node){[].slice.call(node.childNodes).forEach(function(c){if(c.nodeType===3){var f=d.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(function(w){if(!w)return;if(/^\s+$/.test(w)){f.appendChild(d.createTextNode(' '));return}var o=d.createElement('span');o.className='wd';var i=d.createElement('span');i.textContent=w;i.parentNode;o.style.setProperty('--d',n*70);n++;o.appendChild(i);f.appendChild(o)});c.parentNode.replaceChild(f,c)}else if(c.nodeType===1&&!c.classList.contains('wd'))walk(c)})})(el)}
$$('.sp').forEach(function(e){e.setAttribute('aria-label',e.textContent);split(e)});
/* reveal */
var pend=[];
function fire(e){e.classList.add('in');var c=e.dataset&&e.dataset.count!==undefined?e:null;if(c)cnt(c);$$('b[data-count]',e).forEach(cnt)}
function check(){if(!started)return;var h=innerHeight*.96;pend=pend.filter(function(e){var r=e.getBoundingClientRect();if(r.top<h){fire(e);return false}return true})}
function reveal(){pend=$$('.rv,.sp');check()}
addEventListener('scroll',check,{passive:true});addEventListener('resize',check);setInterval(check,400);
function cnt(el){var to=+el.dataset.count,t=performance.now();if(RM||!to){el.textContent=to;return}(function f(now){var p=Math.max(0,Math.min(1,(now-t)/1300)),e=1-Math.pow(1-p,3);el.textContent=Math.round(to*e);if(p<1)requestAnimationFrame(f)})(t)}
/* nav */
var nav=$('#nav'),menu=$('#menu'),bg=$('#bg');
function onS(){nav.classList.toggle('s',scrollY>40)}
function setMenu(o){menu.classList.toggle('o',o);bg.textContent=o?'×':'+';bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close menu':'Open menu')}
bg.onclick=function(){setMenu(!menu.classList.contains('o'))};$$('a',menu).forEach(function(a){a.onclick=function(){setMenu(false)}});
/* parallax */
var stage=$('#stage'),ticking=false;
function par(){ticking=false;onS();if(RM)return;var r=stage.getBoundingClientRect();if(r.bottom<-100)return;var y=Math.max(0,-r.top+innerHeight*.2);stage.style.setProperty('--py',y);stage.querySelectorAll('.arch,.sc1,.sc2').forEach(function(e){e.style.setProperty('--py',y)})}
addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(par)}},{passive:true});par();
/* cursor */
var ck=$('#ck');if(!RM&&matchMedia('(hover:hover) and (pointer:fine)').matches){var mx=0,my=0,cx=0,cy=0,px=0;addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY;ck.classList.add('on')});d.addEventListener('mouseleave',function(){ck.classList.remove('on')});
 (function f(){cx+=(mx-cx)*.14;cy+=(my-cy)*.14;var v=(mx-cx)*.08;ck.style.transform='translate('+(cx+14)+'px,'+(cy+14)+'px) rotate('+Math.max(-25,Math.min(25,v))+'deg)';requestAnimationFrame(f)})();
 $$('a,button,summary,figure').forEach(function(e){e.addEventListener('mouseenter',function(){ck.classList.add('big')});e.addEventListener('mouseleave',function(){ck.classList.remove('big')})})}
/* palette */
$$('.eg').forEach(function(b){b.onclick=function(){var s=$('span',b),o=s.textContent;try{navigator.clipboard.writeText(b.dataset.hex).then(function(){s.textContent='Copied!';setTimeout(function(){s.textContent=o},1300)},function(){})}catch(e){}}});
/* packaging viewers */
$$('.pn').forEach(function(pn){var set=JSON.parse($('.vbar',pn).dataset.set),bar=$('.vbar',pn),ph=$('.ph',pn),img=$('img',ph),vst=$('.vst',pn),cur=0,ratio=[];
 bar.innerHTML='<b></b><div class="dots"></div>';var lab=$('b',bar),dots=$('.dots',bar);
 set.forEach(function(s,i){var d=d_i();function d_i(){var e=document.createElement('i');e.onclick=function(){go(i)};dots.appendChild(e);return e}
  var im=new Image();im.onload=function(){ratio[i]=im.naturalWidth/im.naturalHeight;if(i===cur)ph.style.setProperty('--ar',ratio[i])};im.src=s[1]});
 function go(i){cur=(i+set.length)%set.length;lab.textContent=set[cur][0]+'  ·  '+(cur+1)+' / '+set.length;$$('i',dots).forEach(function(d,k){d.classList.toggle('on',k===cur)});
  img.style.opacity=0;setTimeout(function(){img.src=set[cur][1];img.alt=set[cur][0];if(ratio[cur])ph.style.setProperty('--ar',ratio[cur]);img.style.opacity=1},RM?0:170);ph.classList.toggle('off',cur!==0)}
 $('.pv',vst).onclick=function(){go(cur-1)};$('.nx',vst).onclick=function(){go(cur+1)};
 var tx=null;vst.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});vst.addEventListener('touchend',function(e){if(tx===null)return;var dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>40)go(cur+(dx<0?1:-1));tx=null});
 go(0);
 if(!RM)vst.addEventListener('mousemove',function(e){var r=vst.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;ph.style.transform='rotateY('+(x*12)+'deg) rotateX('+(-y*6)+'deg)'});vst.addEventListener('mouseleave',function(){ph.style.transform=''});
 function hi(i,on){$$('[data-i="'+i+'"]',pn).forEach(function(e){e.classList.toggle('h',on)})}
 $$('[data-i]',pn).forEach(function(e){e.addEventListener('mouseenter',function(){hi(e.dataset.i,true)});e.addEventListener('mouseleave',function(){hi(e.dataset.i,false)});e.addEventListener('focus',function(){hi(e.dataset.i,true)});e.addEventListener('blur',function(){hi(e.dataset.i,false)})})});
/* gallery filter + lightbox */
var gr=$('#gr'),figs=$$('#gr figure'),vis=figs,lb=$('#lb'),li=0,pgp=$('#pgp'),pgx=$('#pgx'),pgn=$('#pgn'),pg=0,mqS=matchMedia('(max-width:1000px)'),mqP=matchMedia('(max-width:620px)');
function ps(){return mqS.matches?(mqP.matches?4:9):1e9}
function refresh(reset){if(reset)pg=0;vis=figs.filter(function(g){return!g.hidden});var n=ps(),pages=Math.max(1,Math.ceil(vis.length/n));if(pg>=pages)pg=pages-1;figs.forEach(function(g){g.classList.remove('x')});vis.forEach(function(g,i){if(mqS.matches&&Math.floor(i/n)!==pg)g.classList.add('x')});gr.classList.toggle('cut',mqS.matches);if(pgn)pgn.textContent=(pg+1)+' / '+pages;if(pgp){pgp.disabled=pg===0;pgx.disabled=pg>=pages-1}}
$$('.flt button').forEach(function(b){b.onclick=function(){$$('.flt button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});var f=b.dataset.f;figs.forEach(function(g){var show=f==='all'||g.dataset.g===f;g.hidden=!show;g.style.animation='none';g.offsetWidth;g.style.animation=''});refresh(true)}});
(mqS.addEventListener?mqS.addEventListener('change',function(){refresh(true)}):mqS.addListener(function(){refresh(true)}));if(mqP.addEventListener)mqP.addEventListener('change',function(){refresh(true)});if(pgp){pgp.onclick=function(){pg--;refresh()};pgx.onclick=function(){pg++;refresh()}}refresh(true);
function show(i){li=(i+vis.length)%vis.length;var g=vis[li],im=$('img',g);$('img',lb).src=im.currentSrc||im.src;$('img',lb).alt=im.alt;$('p',lb).textContent=g.dataset.c+'  ·  '+(li+1)+' / '+vis.length}
function openLb(i){show(i);lb.classList.add('o');d.body.style.overflow='hidden'}function closeLb(){lb.classList.remove('o');d.body.style.overflow=''}
figs.forEach(function(g){g.addEventListener('click',function(){openLb(vis.indexOf(g))})});
$('.cl',lb).onclick=closeLb;$('.pv',lb).onclick=function(){show(li-1)};$('.nx',lb).onclick=function(){show(li+1)};lb.onclick=function(e){if(e.target===lb)closeLb()};
var lx=null;lb.addEventListener('touchstart',function(e){lx=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',function(e){if(lx===null)return;var dx=e.changedTouches[0].clientX-lx;if(Math.abs(dx)>40)show(li+(dx<0?1:-1));lx=null});
d.addEventListener('keydown',function(e){if(!lb.classList.contains('o'))return;if(e.key==='Escape')closeLb();if(e.key==='ArrowLeft')show(li-1);if(e.key==='ArrowRight')show(li+1)});
/* emails */
$$('.dev').forEach(function(dv){$$('.seg button',dv).forEach(function(b){b.onclick=function(){$$('.seg button',dv).forEach(function(x){x.setAttribute('aria-pressed',x===b)});dv.setAttribute('data-m',b.dataset.m)}})});
})();

/* v6 gallery: wheel scrolls the grid, then hands back to the page */
(function(){var gw=document.getElementById('gw');if(!gw)return;var mq=matchMedia('(min-width:1001px)');
function st(){gw.classList.toggle('end',gw.scrollTop>=gw.scrollHeight-gw.clientHeight-2)}
gw.addEventListener('wheel',function(e){if(!mq.matches)return;var dy=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?gw.clientHeight:1),max=gw.scrollHeight-gw.clientHeight,t=gw.scrollTop;
if((dy>0&&t<max-1)||(dy<0&&t>1)){e.preventDefault();gw.scrollTop=Math.max(0,Math.min(max,t+dy));st()}},{passive:false});
window.addEventListener('resize',st);st();
document.addEventListener('click',function(e){var b=e.target.closest('[data-f]');if(b){gw.scrollTop=0;setTimeout(st,50)}});})();

/* v7 mobile: swipe the gallery pages */
(function(){var gw=document.getElementById('gw'),x0=null,y0=0;if(!gw)return;
gw.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
gw.addEventListener('touchend',function(e){if(x0==null||innerWidth>1000)return;var dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5){var b=document.getElementById(dx<0?'pgx':'pgp');if(b&&!b.disabled)b.click()}},{passive:true})})();
;(function(){var v=document.querySelectorAll('video.vd');if(!v.length)return;var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;v.forEach(function(x){if(rm){x.controls=true;return}try{var io=new IntersectionObserver(function(es){es.forEach(function(e){var p=e.target;if(e.isIntersecting){var r=p.play();if(r&&r.catch)r.catch(function(){})}else p.pause()})},{threshold:.35});io.observe(x)}catch(e){x.autoplay=true}})})();

/* ==== build-id.js ==== */
window.CE_BUILD=128;
;
/* ==== scroll-lock.js ==== */
/* While any sheet / dialog / full page is open, the website behind it must not scroll. */
;(function(){
 var SEL='.ov,#hp,#xm,#ce-up';
 function big(e){try{var cs=getComputedStyle(e);if(cs.position!=='fixed'||cs.display==='none'||cs.visibility==='hidden'||cs.pointerEvents==='none')return false;var r=e.getBoundingClientRect();return r.height>=innerHeight*.55&&r.width>=innerWidth*.8&&!/^(NAV|HEADER)$/.test(e.tagName)&&!/(^|\s)(bn|nav|ld0)(\s|$)/.test(e.className||'')}catch(x){return false}}
 function open(){try{if(document.querySelector(SEL))return true;var k=document.body.children;for(var i=0;i<k.length;i++){if(big(k[i]))return true;var c=k[i].children;if(k[i].id==='sheet'||k[i].id==='app'||k[i].tagName==='DIV'){for(var j=0;j<c.length&&j<6;j++)if(big(c[j]))return true}}}catch(e){}return false}
 function sync(){var on=open();document.documentElement.classList.toggle('ovl',on);if(document.body)document.body.classList.toggle('ovl',on)}
 function start(){
  sync();
  try{new MutationObserver(function(){sync()}).observe(document.body,{childList:true,subtree:true})}catch(e){}
  /* a touch that starts on the dim backdrop (not on something that can scroll) must not move the page */
  document.addEventListener('touchmove',function(e){
   if(!document.documentElement.classList.contains('ovl'))return;
   var t=e.target,n=t;
   while(n&&n!==document.body&&n.nodeType===1){
    var cs=getComputedStyle(n),oy=cs.overflowY;
    if((oy==='auto'||oy==='scroll')&&n.scrollHeight>n.clientHeight+1)return; /* it scrolls by itself */
    n=n.parentNode}
   e.preventDefault()},{passive:false});
 }
 if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
})();
;

/* Images that are still downloading stay invisible and fade in when ready, so a page never builds up "in pieces". */
;(function(){
 try{
  var st=document.createElement('style');st.textContent='img.cef{opacity:0}img.cef.cok{opacity:1;transition:opacity .3s ease}';document.head.appendChild(st);
  function ok(e){var i=e.target||e;if(i&&i.classList)i.classList.add('cok')}
  function prep(i){
   if(!i||i.tagName!=='IMG'||i.__cef)return;i.__cef=1;
   if(i.closest&&i.closest('.ld0,.ld0r'))return;
   if(i.complete&&(i.naturalWidth>0||!i.getAttribute('src')))return;
   i.classList.add('cef');i.addEventListener('load',ok);i.addEventListener('error',ok);setTimeout(function(){ok(i)},3500)}
  function scan(n){if(n.nodeType!==1)return;if(n.tagName==='IMG')prep(n);else if(n.querySelectorAll)n.querySelectorAll('img').forEach(prep)}
  function start(){new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(scan)})}).observe(document.body,{childList:true,subtree:true})}
  if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
 }catch(e){}
})();

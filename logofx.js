/* ===== logofx.js: the CrownEarn logo with twinkling stars and a gliding glint on the ring ===== */
(function(){
 if(window.ceLogoFx)return;
 var CSS='.cel{position:relative;display:inline-block;flex:none;width:var(--s,96px);height:var(--s,96px);border-radius:22%;overflow:hidden;background:#fff;box-shadow:0 6px 22px rgba(240,170,20,.28),0 0 0 1px rgba(224,160,20,.16);vertical-align:middle}'
 +'.cel img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}'
 +'.cel svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}'
 +'.cel .blob{fill:#fff}'
 +'.cel .st{transform-box:fill-box;transform-origin:center;opacity:0;animation:celTw 3.2s infinite}'
 +'.cel .bl{animation:celBl 3.2s infinite}'
 +'.cel .gl{stroke-dasharray:150 1000;stroke-dashoffset:0;animation:celRing 2.6s linear infinite;filter:blur(5px)}'
 +'.cel .gl2{stroke-dasharray:46 1104;animation:celRing 2.6s linear infinite}'
 +'.cel .pulse{animation:celPulse 2.6s ease-in-out infinite;transform-box:fill-box;transform-origin:center}'
 +'@keyframes celTw{0%,100%{opacity:0;transform:scale(.2) rotate(0)}8%{opacity:1;transform:scale(1.1) rotate(10deg)}14%{opacity:.15;transform:scale(.6)}22%{opacity:1;transform:scale(1.25) rotate(-8deg)}34%{opacity:.9;transform:scale(1)}52%{opacity:0;transform:scale(.3)}}'
 +'@keyframes celBl{0%,6%{opacity:1}8%,30%{opacity:0}52%,100%{opacity:0}}'
 +'@keyframes celRing{from{stroke-dashoffset:0}to{stroke-dashoffset:-1150}}'
 +'@keyframes celPulse{0%,100%{opacity:.0}50%{opacity:.55}}'
 +'@media(prefers-reduced-motion:reduce){.cel .st,.cel .gl,.cel .gl2,.cel .pulse{animation:none}.cel .st{opacity:.9}.cel .gl,.cel .gl2{display:none}}';
 window.CEL_FX_CSS=CSS;
 /* star positions in the 1254 x 1254 picture: x, y, size, delay */
 var S=[[232,425,150,0],[1050,350,95,.7],[962,700,120,1.4],[1052,938,115,.35],[292,1062,100,1.1],[168,625,52,1.9]];
 var star=function(x,y,r){return 'M'+x+' '+(y-r)+' Q'+x+' '+y+' '+(x+r)+' '+y+' Q'+x+' '+y+' '+x+' '+(y+r)+' Q'+x+' '+y+' '+(x-r)+' '+y+' Q'+x+' '+y+' '+x+' '+(y-r)+'Z'};
 window.ceLogoFx=function(size,src,noFx){
  src=src||'logo-c.png?v=1';
  var vv=/logo-v\d+\.png/.test(src);if(/logo-x\d+\.png/.test(src))noFx=true;
  var u=Math.random().toString(36).slice(2,6),s='';
  if(!noFx){
   var blobs='',stars='';
   S.forEach(function(t,i){
    var x=t[0],y=t[1],r=t[2],d=t[3];
    if(i!==2&&!vv)blobs+='<circle class="blob bl" fill="url(#w'+u+')" cx="'+x+'" cy="'+y+'" r="'+(r*1.3)+'" style="animation-delay:'+d+'s"/>';
    stars+='<g class="st" style="animation-delay:'+d+'s"><path d="'+star(x,y,r)+'" fill="url(#g'+u+')"/><path d="'+star(x,y,r*.46)+'" fill="#fff"/><circle cx="'+x+'" cy="'+y+'" r="'+(r*.2)+'" fill="#fff"/></g>'});
   s='<svg viewBox="0 0 1254 1254" aria-hidden="true"><defs><radialGradient id="w'+u+'"><stop offset=".55" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><radialGradient id="g'+u+'"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#ffe27a"/><stop offset="1" stop-color="#f5a600" stop-opacity=".1"/></radialGradient>'
    +'<linearGradient id="r'+u+'" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#fff6c8"/><stop offset="1" stop-color="#fff"/></linearGradient></defs>'
    +blobs+stars
    +'<ellipse class="gl" cx="632" cy="705" rx="572" ry="192" transform="rotate(-17 632 705)" fill="none" stroke="url(#r'+u+')" stroke-width="40" stroke-linecap="round" pathLength="1150"/>'
    +'<ellipse class="gl2" cx="632" cy="705" rx="572" ry="192" transform="rotate(-17 632 705)" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" pathLength="1150"/></svg>'}
  return '<span class="cel" style="--s:'+size+'px" aria-hidden="true"><img src="'+src+'" alt="">'+s+'</span>'};
 window.ceLogoPick=function(size,u){u=String(u||'');if(/^logo-[vx]\d+\.png$/.test(u))return ceLogoFx(size,u);return u?'<img src="'+u.replace(/"/g,'')+'" width="'+size+'" height="'+size+'" alt="" style="object-fit:contain;border-radius:22%">':ceLogoFx(size)};
 var st=document.createElement('style');st.id='cel-css';st.textContent=CSS;document.head.appendChild(st);
})();

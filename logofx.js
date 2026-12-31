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
 var LA_LIST=[['bob','Float','اوپر نیچے'],['breathe','Breathe','سانس'],['glow','Glow','چمک'],['shine','Shine','جھلک'],['sparkle','Sparkle','ستارے'],['sway','Gentle sway','ہلکا جھولنا'],['pulse','Soft pulse','نرم دھڑکن'],['royal','Royal','شاہی'],['aurora','Aurora','قطبی روشنی'],['spotlight','Spotlight','روشنی کی کرن']];
 window.CE_LA_LIST=LA_LIST;
 var LA='.la{position:relative;display:inline-flex;flex:none;vertical-align:middle;max-width:100%}'
 +'.la-bob{animation:laBob 4.2s ease-in-out infinite}@keyframes laBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-9%)}}'
 +'.la-pulse{animation:laPulse 2.9s ease-in-out infinite}@keyframes laPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.1)}}'
 +'.la-sway{animation:laSway 4.8s ease-in-out infinite}@keyframes laSway{0%,100%{transform:translateX(-6%)}50%{transform:translateX(6%)}}'
 +'.la-breathe{animation:laBr 4s ease-in-out infinite}@keyframes laBr{0%,100%{transform:scale(.95);opacity:.92}50%{transform:scale(1.06);opacity:1}}'
 +'.la-glow{animation:laGlow 3.8s ease-in-out infinite}@keyframes laGlow{0%,100%{filter:drop-shadow(0 0 2px rgba(255,200,70,.2))}50%{filter:drop-shadow(0 0 14px rgba(255,200,70,.95))}}'
 +'.la-shine{overflow:hidden;border-radius:22%}.la-shine:after{content:"";position:absolute;top:-20%;bottom:-20%;width:38%;left:-60%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.75),transparent);transform:skewX(-18deg);animation:laShine 4.5s ease-in-out infinite;pointer-events:none}@keyframes laShine{0%,30%{left:-60%}70%,100%{left:130%}}'
 +'.la-sparkle:before,.la-sparkle:after{content:"";position:absolute;inset:-12%;pointer-events:none;background:radial-gradient(circle,#fff 0 1.6px,transparent 2.4px) 12% 18%/22px 22px,radial-gradient(circle,#ffe27a 0 2px,transparent 3px) 82% 30%/26px 26px,radial-gradient(circle,#fff 0 1.4px,transparent 2.2px) 70% 88%/24px 24px,radial-gradient(circle,#ffd25a 0 2px,transparent 3px) 20% 82%/28px 28px;background-repeat:no-repeat;animation:laSp 3.5s ease-in-out infinite}.la-sparkle:after{animation-delay:1.1s;transform:rotate(40deg) scale(.9)}@keyframes laSp{0%,100%{opacity:0;transform:scale(.7)}50%{opacity:1;transform:scale(1.1)}}'
 +'@media(prefers-reduced-motion:reduce){.la,.la:before,.la:after{animation:none!important}}';
 window.CEL_FX_CSS+=LA;
 var LB='.la-royal{animation:laRoyal 5.8s ease-in-out infinite}@keyframes laRoyal{0%,100%{transform:perspective(500px) translateY(0) rotateY(-10deg)}50%{transform:perspective(500px) translateY(-7%) rotateY(10deg)}}'
 +'.la-royal:before{content:"";position:absolute;inset:-22%;border-radius:50%;pointer-events:none;background:radial-gradient(circle,rgba(255,206,80,.6),transparent 62%);animation:laRoyalG 5.8s ease-in-out infinite}@keyframes laRoyalG{0%,100%{opacity:.25;transform:scale(.9)}50%{opacity:.95;transform:scale(1.08)}}'
 +'.la-aurora{overflow:hidden;border-radius:22%}.la-aurora:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(120deg,transparent 15%,rgba(0,255,200,.35) 35%,rgba(140,110,255,.4) 55%,rgba(255,200,70,.35) 75%,transparent 90%);width:200%;animation:laAu 5.8s ease-in-out infinite}@keyframes laAu{0%{transform:translateX(-80%)}100%{transform:translateX(5%)}}'
 +'.la-spotlight{overflow:hidden;border-radius:22%}.la-spotlight:after{content:"";position:absolute;inset:-10%;pointer-events:none;background:radial-gradient(circle at 50% 50%,rgba(255,255,255,.85),rgba(255,255,255,0) 38%);width:70%;height:120%;animation:laSl 4.8s ease-in-out infinite}@keyframes laSl{0%{transform:translateX(-80%);opacity:0}25%,75%{opacity:.9}100%{transform:translateX(140%);opacity:0}}'
 +'.la-royal{will-change:transform}';
 window.CEL_FX_CSS+=LB;
 window.ceLaLoadKey=function(){var k='';try{var c=JSON.parse(localStorage.getItem('ce_ui')||'{}')||{};k=(window.CE&&CE.lanim!==undefined)?CE.lanim:(c.la||'')}catch(e){}if(k==='none')return '';return LA_LIST.some(function(x){return x[0]===k})?k:'royal'};
 window.ceSplashHtml=function(){var c={},has=false;try{var raw=localStorage.getItem('ce_ui');has=!!raw;c=JSON.parse(raw||'{}')||{}}catch(e){}var u=c.l&&c.l.loading,h;
  /* first visit on this device: never show the old logo, show a ring until the chosen logo is known */
  if(!has){var pre=window.__ceLoadPre;if(!pre||!pre.done)return '<span class="cesr"></span>';u=pre.u}
  if(u&&/^logo-[vx]\d+\.png$/.test(u))h=ceLogoRaw(150,u,true);
  else if(u&&/^[\w.:\/%?=&~+-]+$/.test(u))h='<img src="'+u+'" width="120" height="120" alt="" style="object-fit:contain;border-radius:24%">';
  else h=ceLogoRaw(150,undefined,true);
  var k=ceLaLoadKey();return k?'<span class="la la-'+k+'">'+h+'</span>':h};


 window.ceLaKey=function(){var k='';try{k=(window.CE&&CE.anim!==undefined)?CE.anim:(JSON.parse(localStorage.getItem('ce_ui')||'{}').a||'')}catch(e){}return LA_LIST.some(function(x){return x[0]===k})?k:''};
 window.ceLa=function(h){var k=ceLaKey();return k?'<span class="la la-'+k+'">'+h+'</span>':h};

 /* star positions in the 1254 x 1254 picture: x, y, size, delay */
 var S=[[232,425,150,0],[1050,350,95,.7],[962,700,120,1.4],[1052,938,115,.35],[292,1062,100,1.1],[168,625,52,1.9]];
 var star=function(x,y,r){return 'M'+x+' '+(y-r)+' Q'+x+' '+y+' '+(x+r)+' '+y+' Q'+x+' '+y+' '+x+' '+(y+r)+' Q'+x+' '+y+' '+(x-r)+' '+y+' Q'+x+' '+y+' '+x+' '+(y-r)+'Z'};
 window.ceLogoFx=function(size,src,noFx){return ceLa(ceLogoRaw(size,src,noFx))};
 window.ceLogoRaw=function(size,src,noFx){
  src=src||'logo-c2.png?v=4';
  var vv=false;if(/logo-[vx]\d+\.png|logo-c2\.png|logo-t\.png|logo-b\.png/.test(src))noFx=true;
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
 window.ceLogoPick=function(size,u){u=String(u||'');if(/^logo-[vx]\d+\.png$/.test(u))return ceLogoFx(size,u);return u?ceLa('<img src="'+u.replace(/"/g,'')+'" width="'+size+'" height="'+size+'" alt="" style="object-fit:contain;border-radius:22%">'):ceLogoFx(size)};
 var st=document.createElement('style');st.id='cel-css';st.textContent=window.CEL_FX_CSS;document.head.appendChild(st);
})();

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
 var LA_LIST=[['bob','Float','اوپر نیچے'],['spin','Spin 3D','گھومنا'],['pulse','Pulse','دھڑکن'],['swing','Swing','جھولنا'],['tada','Ta-da','ٹا-ڈا'],['beat','Heartbeat','دل کی دھڑکن'],['flip','Flip','پلٹنا'],['wobble','Wobble','ہلنا'],['jelly','Jelly','جیلی'],['bounce','Bounce','اچھلنا'],['sway','Sway','لہرانا'],['breathe','Breathe','سانس'],['tilt','Tilt','جھکنا'],['flicker','Flicker','ٹمٹمانا'],['glow','Golden glow','سنہری چمک'],['shine','Shine sweep','چمک کی لکیر'],['sparkle','Sparkles','ستارے'],['ripple','Ripple','لہریں'],['orbit','Orbit','مدار'],['hue','Colour shift','رنگ بدلنا']];
 window.CE_LA_LIST=LA_LIST;
 var LA='.la{position:relative;display:inline-flex;flex:none;vertical-align:middle;max-width:100%}'
 +'.la-bob{animation:laBob 2.6s ease-in-out infinite}@keyframes laBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-9%)}}'
 +'.la-spin{animation:laSpin 3.6s ease-in-out infinite}@keyframes laSpin{0%,20%{transform:rotateY(0)}60%,100%{transform:rotateY(360deg)}}'
 +'.la-pulse{animation:laPulse 1.8s ease-in-out infinite}@keyframes laPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.1)}}'
 +'.la-swing{transform-origin:50% 0;animation:laSwing 2.4s ease-in-out infinite}@keyframes laSwing{0%,100%{transform:rotate(9deg)}50%{transform:rotate(-9deg)}}'
 +'.la-tada{animation:laTada 2.8s ease-in-out infinite}@keyframes laTada{0%,60%,100%{transform:scale(1) rotate(0)}10%,20%{transform:scale(.9) rotate(-4deg)}30%,50%{transform:scale(1.12) rotate(4deg)}40%{transform:scale(1.12) rotate(-4deg)}}'
 +'.la-beat{animation:laBeat 1.5s infinite}@keyframes laBeat{0%,40%,100%{transform:scale(1)}10%{transform:scale(1.14)}25%{transform:scale(.98)}30%{transform:scale(1.1)}}'
 +'.la-flip{animation:laFlip 3.2s ease-in-out infinite}@keyframes laFlip{0%,40%{transform:perspective(400px) rotateX(0)}70%,100%{transform:perspective(400px) rotateX(360deg)}}'
 +'.la-wobble{animation:laWob 2.6s ease-in-out infinite}@keyframes laWob{0%,100%{transform:translateX(0) rotate(0)}15%{transform:translateX(-8%) rotate(-5deg)}30%{transform:translateX(6%) rotate(3deg)}45%{transform:translateX(-4%) rotate(-2deg)}60%{transform:translateX(0)}}'
 +'.la-jelly{animation:laJelly 2.4s infinite}@keyframes laJelly{0%,100%{transform:scale(1,1)}25%{transform:scale(.9,1.1)}50%{transform:scale(1.1,.9)}75%{transform:scale(.96,1.04)}}'
 +'.la-bounce{animation:laBnc 1.7s infinite}@keyframes laBnc{0%,100%{transform:translateY(0);animation-timing-function:ease-out}40%{transform:translateY(-16%);animation-timing-function:ease-in}60%{transform:translateY(0) scale(1.05,.94)}75%{transform:translateY(-5%)}90%{transform:translateY(0)}}'
 +'.la-sway{animation:laSway 3s ease-in-out infinite}@keyframes laSway{0%,100%{transform:translateX(-6%)}50%{transform:translateX(6%)}}'
 +'.la-breathe{animation:laBr 4s ease-in-out infinite}@keyframes laBr{0%,100%{transform:scale(.95);opacity:.92}50%{transform:scale(1.06);opacity:1}}'
 +'.la-tilt{animation:laTilt 3.4s ease-in-out infinite}@keyframes laTilt{0%,100%{transform:perspective(500px) rotateY(-16deg) rotateX(6deg)}50%{transform:perspective(500px) rotateY(16deg) rotateX(-6deg)}}'
 +'.la-flicker{animation:laFl 2.2s infinite}@keyframes laFl{0%,100%{filter:brightness(1)}8%{filter:brightness(1.35)}12%{filter:brightness(.8)}20%{filter:brightness(1.2)}45%{filter:brightness(.92)}60%{filter:brightness(1.3)}75%{filter:brightness(1)}}'
 +'.la-glow{animation:laGlow 2.4s ease-in-out infinite}@keyframes laGlow{0%,100%{filter:drop-shadow(0 0 2px rgba(255,200,70,.2))}50%{filter:drop-shadow(0 0 14px rgba(255,200,70,.95))}}'
 +'.la-shine{overflow:hidden;border-radius:22%}.la-shine:after{content:"";position:absolute;top:-20%;bottom:-20%;width:38%;left:-60%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.75),transparent);transform:skewX(-18deg);animation:laShine 2.8s ease-in-out infinite;pointer-events:none}@keyframes laShine{0%,30%{left:-60%}70%,100%{left:130%}}'
 +'.la-sparkle:before,.la-sparkle:after{content:"";position:absolute;inset:-12%;pointer-events:none;background:radial-gradient(circle,#fff 0 1.6px,transparent 2.4px) 12% 18%/22px 22px,radial-gradient(circle,#ffe27a 0 2px,transparent 3px) 82% 30%/26px 26px,radial-gradient(circle,#fff 0 1.4px,transparent 2.2px) 70% 88%/24px 24px,radial-gradient(circle,#ffd25a 0 2px,transparent 3px) 20% 82%/28px 28px;background-repeat:no-repeat;animation:laSp 2.2s ease-in-out infinite}.la-sparkle:after{animation-delay:1.1s;transform:rotate(40deg) scale(.9)}@keyframes laSp{0%,100%{opacity:0;transform:scale(.7)}50%{opacity:1;transform:scale(1.1)}}'
 +'.la-ripple:before,.la-ripple:after{content:"";position:absolute;inset:0;border-radius:26%;border:2px solid rgba(255,200,70,.8);pointer-events:none;animation:laRp 2.6s ease-out infinite}.la-ripple:after{animation-delay:1.3s}@keyframes laRp{0%{transform:scale(1);opacity:.9}100%{transform:scale(1.5);opacity:0}}'
 +'.la-orbit:before{content:"";position:absolute;inset:-9%;border-radius:50%;pointer-events:none;background:radial-gradient(circle at 50% 0,#ffe27a 0 3.5px,rgba(255,200,70,.35) 5px,transparent 7px);animation:laOr 3s linear infinite}@keyframes laOr{to{transform:rotate(360deg)}}'
 +'.la-hue{animation:laHue 5s linear infinite}@keyframes laHue{to{filter:hue-rotate(360deg)}}'
 +'@media(prefers-reduced-motion:reduce){.la,.la:before,.la:after{animation:none!important}}';
 window.CEL_FX_CSS+=LA;
 window.ceLaKey=function(){var k='';try{k=(window.CE&&CE.anim!==undefined)?CE.anim:(JSON.parse(localStorage.getItem('ce_ui')||'{}').a||'')}catch(e){}return /^[a-z]{2,10}$/.test(k||'')?k:''};
 window.ceLa=function(h){var k=ceLaKey();return k?'<span class="la la-'+k+'">'+h+'</span>':h};

 /* star positions in the 1254 x 1254 picture: x, y, size, delay */
 var S=[[232,425,150,0],[1050,350,95,.7],[962,700,120,1.4],[1052,938,115,.35],[292,1062,100,1.1],[168,625,52,1.9]];
 var star=function(x,y,r){return 'M'+x+' '+(y-r)+' Q'+x+' '+y+' '+(x+r)+' '+y+' Q'+x+' '+y+' '+x+' '+(y+r)+' Q'+x+' '+y+' '+(x-r)+' '+y+' Q'+x+' '+y+' '+x+' '+(y-r)+'Z'};
 window.ceLogoFx=function(size,src,noFx){return ceLa(ceLogoRaw(size,src,noFx))};
 window.ceLogoRaw=function(size,src,noFx){
  src=src||'logo-c.png?v=1';
  var vv=false;if(/logo-[vx]\d+\.png/.test(src))noFx=true;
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

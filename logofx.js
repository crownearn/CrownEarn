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
 var LA_LIST=[['bob','Float','اوپر نیچے'],['spin','Spin 3D','گھومنا'],['pulse','Pulse','دھڑکن'],['swing','Swing','جھولنا'],['tada','Ta-da','ٹا-ڈا'],['beat','Heartbeat','دل کی دھڑکن'],['flip','Flip','پلٹنا'],['wobble','Wobble','ہلنا'],['jelly','Jelly','جیلی'],['bounce','Bounce','اچھلنا'],['sway','Sway','لہرانا'],['breathe','Breathe','سانس'],['tilt','Tilt','جھکنا'],['flicker','Flicker','ٹمٹمانا'],['glow','Golden glow','سنہری چمک'],['shine','Shine sweep','چمک کی لکیر'],['sparkle','Sparkles','ستارے'],['ripple','Ripple','لہریں'],['orbit','Orbit','مدار'],['hue','Colour shift','رنگ بدلنا'],['royal','Royal','شاہی'],['coin','Gold coin','سنہری سکہ'],['lantern','Lantern','فانوس'],['popin','Pop in','ابھرنا'],['neon','Neon ring','نیون حلقہ'],['rocket','Rocket','راکٹ'],['confetti','Confetti','کنفیٹی'],['firework','Firework','آتش بازی'],['starrain','Star rain','ستاروں کی بارش'],['aurora','Aurora','قطبی روشنی'],['holo','Hologram','ہولوگرام'],['burst','Burst','دھماکہ'],['pendulum','Pendulum','پینڈولم'],['magnet','Magnet','مقناطیس'],['floatspin','Float and turn','تیرنا اور مڑنا'],['glitch','Glitch','گلچ'],['twinkle','Twinkle','جھلملانا'],['wave','Wave','لہر'],['spotlight','Spotlight','اسپاٹ لائٹ'],['goldrain','Gold rain','سنہری بارش']];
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
 var LB='.la-royal{animation:laRoyal 3.6s ease-in-out infinite}@keyframes laRoyal{0%,100%{transform:perspective(500px) translateY(0) rotateY(-10deg)}50%{transform:perspective(500px) translateY(-7%) rotateY(10deg)}}'
 +'.la-royal:before{content:"";position:absolute;inset:-22%;border-radius:50%;pointer-events:none;background:radial-gradient(circle,rgba(255,206,80,.6),transparent 62%);animation:laRoyalG 3.6s ease-in-out infinite}@keyframes laRoyalG{0%,100%{opacity:.25;transform:scale(.9)}50%{opacity:.95;transform:scale(1.08)}}'
 +'.la-coin{animation:laCoin 2.8s linear infinite}@keyframes laCoin{from{transform:perspective(600px) rotateY(0)}to{transform:perspective(600px) rotateY(360deg)}}'
 +'.la-lantern{transform-origin:50% 0;animation:laLan 3s ease-in-out infinite}@keyframes laLan{0%,100%{transform:rotate(7deg)}50%{transform:rotate(-7deg)}}.la-lantern:before{content:"";position:absolute;inset:-18%;border-radius:50%;pointer-events:none;background:radial-gradient(circle,rgba(255,190,60,.55),transparent 62%);animation:laFlk 1.7s steps(1) infinite}@keyframes laFlk{0%{opacity:.5}15%{opacity:.9}30%{opacity:.4}55%{opacity:1}75%{opacity:.6}}'
 +'.la-popin{animation:laPop 3.2s cubic-bezier(.2,1.4,.4,1) infinite}@keyframes laPop{0%{transform:scale(.55) rotate(-14deg);opacity:0}14%{transform:scale(1.14) rotate(4deg);opacity:1}24%,86%{transform:scale(1) rotate(0);opacity:1}100%{transform:scale(.9);opacity:0}}'
 +'.la-neon{animation:laNeonS 2s ease-in-out infinite}@keyframes laNeonS{0%,100%{transform:scale(1)}50%{transform:scale(1.04)}}.la-neon:before{content:"";position:absolute;inset:-6%;border-radius:28%;pointer-events:none;border:3px solid #ffd25a;box-shadow:0 0 12px #ffc83d,inset 0 0 10px rgba(255,200,61,.6);animation:laNeon 2s ease-in-out infinite}@keyframes laNeon{0%,100%{opacity:.25}50%{opacity:1}}'
 +'.la-rocket{animation:laRkt 3.4s ease-in infinite}@keyframes laRkt{0%,16%{transform:translateX(0)}4%{transform:translateX(-2.5%)}8%{transform:translateX(2.5%)}12%{transform:translateX(-2%)}30%{transform:translateY(-6%) scale(1.02);opacity:1}55%{transform:translateY(-70%) scale(.8);opacity:0}56%{transform:translateY(60%) scale(.8);opacity:0}80%,100%{transform:translateY(0) scale(1);opacity:1}}'
 +'.la-confetti:before,.la-confetti:after{content:"";position:absolute;left:-15%;right:-15%;top:-45%;height:190%;pointer-events:none;background:radial-gradient(circle,#ff4d6d 0 3px,transparent 4px) 8% 10%/60px 70px,radial-gradient(circle,#38bdf8 0 3px,transparent 4px) 40% 30%/70px 60px,radial-gradient(circle,#ffd25a 0 3px,transparent 4px) 70% 5%/55px 80px,radial-gradient(circle,#4ade80 0 3px,transparent 4px) 90% 40%/80px 65px;animation:laCf 2.6s linear infinite}.la-confetti:after{animation-delay:-1.3s;transform:scaleX(-1)}@keyframes laCf{from{transform:translateY(-22%)}to{transform:translateY(22%)}}'
 +'.la-firework:before,.la-firework:after{content:"";position:absolute;inset:-35%;border-radius:50%;pointer-events:none;background:repeating-conic-gradient(from 0deg,#ffd25a 0 4deg,transparent 4deg 30deg);-webkit-mask:radial-gradient(circle,transparent 38%,#000 40%,#000 46%,transparent 48%);mask:radial-gradient(circle,transparent 38%,#000 40%,#000 46%,transparent 48%);animation:laFw 2.4s ease-out infinite;opacity:0}.la-firework:after{animation-delay:1.2s;transform:rotate(15deg)}@keyframes laFw{0%{transform:scale(.4);opacity:0}15%{opacity:1}100%{transform:scale(1.25);opacity:0}}'
 +'.la-starrain:before,.la-starrain:after{content:"";position:absolute;left:-10%;right:-10%;top:-50%;height:200%;pointer-events:none;background:radial-gradient(circle,#fff 0 1.5px,transparent 2.5px) 10% 20%/40px 90px,radial-gradient(circle,#ffe27a 0 2px,transparent 3px) 55% 60%/50px 110px,radial-gradient(circle,#fff 0 1.5px,transparent 2.5px) 85% 5%/36px 80px;animation:laSr 3s linear infinite;opacity:.9}.la-starrain:after{animation-delay:-1.5s;transform:scaleX(-1)}@keyframes laSr{from{transform:translateY(-25%)}to{transform:translateY(25%)}}'
 +'.la-aurora{overflow:hidden;border-radius:22%}.la-aurora:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(120deg,transparent 15%,rgba(0,255,200,.35) 35%,rgba(140,110,255,.4) 55%,rgba(255,200,70,.35) 75%,transparent 90%);width:200%;animation:laAu 3.6s ease-in-out infinite}@keyframes laAu{0%{transform:translateX(-80%)}100%{transform:translateX(5%)}}'
 +'.la-holo{animation:laHolo 3s steps(1) infinite;overflow:hidden;border-radius:22%}.la-holo:after{content:"";position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(0,255,255,.18) 0 2px,transparent 2px 5px);animation:laHs 1.2s linear infinite}@keyframes laHs{to{transform:translateY(5px)}}@keyframes laHolo{0%,88%{transform:none}90%{transform:skewX(-6deg) translateX(2%)}93%{transform:skewX(5deg) translateX(-2%)}96%{transform:none}}'
 +'.la-burst{animation:laBu 2.2s ease-out infinite}@keyframes laBu{0%,100%{transform:scale(1)}12%{transform:scale(1.2)}30%{transform:scale(1)}}.la-burst:before{content:"";position:absolute;inset:-30%;border-radius:50%;pointer-events:none;background:radial-gradient(circle,rgba(255,255,255,.9),rgba(255,206,80,.5) 35%,transparent 65%);animation:laBuF 2.2s ease-out infinite;opacity:0}@keyframes laBuF{0%{opacity:0;transform:scale(.4)}12%{opacity:1;transform:scale(1)}45%,100%{opacity:0;transform:scale(1.5)}}'
 +'.la-pendulum{transform-origin:50% -35%;animation:laPd 2.6s ease-in-out infinite}@keyframes laPd{0%,100%{transform:rotate(16deg)}50%{transform:rotate(-16deg)}}'
 +'.la-magnet{animation:laMg 2.4s linear infinite}@keyframes laMg{0%,34%,100%{transform:translateX(0)}4%{transform:translateX(-5%) rotate(-3deg)}8%{transform:translateX(5%) rotate(3deg)}12%{transform:translateX(-4%) rotate(-2deg)}16%{transform:translateX(4%) rotate(2deg)}20%{transform:translateX(-2%)}24%{transform:translateX(2%)}}'
 +'.la-floatspin{animation:laFs 4s ease-in-out infinite}@keyframes laFs{0%,100%{transform:perspective(500px) translateY(0) rotateY(-25deg)}50%{transform:perspective(500px) translateY(-8%) rotateY(25deg)}}'
 +'.la-glitch{animation:laGl 2.6s steps(1) infinite}@keyframes laGl{0%,80%,100%{transform:none;opacity:1}82%{transform:translate(-3%,1%) skewX(8deg);opacity:.85}84%{transform:translate(3%,-1%) skewX(-8deg)}86%{transform:translate(-1%,2%);opacity:.7}88%{transform:none;opacity:1}}'
 +'.la-twinkle:before,.la-twinkle:after{content:"";position:absolute;inset:-14%;pointer-events:none;background:linear-gradient(#fff,#fff) 10% 18%/2px 14px no-repeat,linear-gradient(90deg,#fff,#fff) calc(10% - 6px) calc(18% + 6px)/14px 2px no-repeat,linear-gradient(#ffe27a,#ffe27a) 88% 28%/2px 18px no-repeat,linear-gradient(90deg,#ffe27a,#ffe27a) calc(88% - 8px) calc(28% + 8px)/18px 2px no-repeat,linear-gradient(#fff,#fff) 78% 90%/2px 12px no-repeat,linear-gradient(90deg,#fff,#fff) calc(78% - 5px) calc(90% + 5px)/12px 2px no-repeat;animation:laTw 2s ease-in-out infinite}.la-twinkle:after{animation-delay:1s;transform:rotate(90deg)}@keyframes laTw{0%,100%{opacity:0;transform:scale(.4)}50%{opacity:1;transform:scale(1.2) rotate(45deg)}}'
 +'.la-wave{animation:laWv 3.2s ease-in-out infinite}@keyframes laWv{0%,100%{transform:translate(0,0) rotate(-4deg)}25%{transform:translate(4%,-5%) rotate(0)}50%{transform:translate(0,0) rotate(4deg)}75%{transform:translate(-4%,-5%) rotate(0)}}'
 +'.la-spotlight{overflow:hidden;border-radius:22%}.la-spotlight:after{content:"";position:absolute;inset:-10%;pointer-events:none;background:radial-gradient(circle at 50% 50%,rgba(255,255,255,.85),rgba(255,255,255,0) 38%);width:70%;height:120%;animation:laSl 3s ease-in-out infinite}@keyframes laSl{0%{transform:translateX(-80%);opacity:0}25%,75%{opacity:.9}100%{transform:translateX(140%);opacity:0}}'
 +'.la-goldrain:before,.la-goldrain:after{content:"";position:absolute;left:-8%;right:-8%;top:-50%;height:200%;pointer-events:none;background:repeating-linear-gradient(90deg,transparent 0 9px,rgba(255,210,90,.0) 9px 10px),linear-gradient(transparent,transparent);-webkit-mask:linear-gradient(transparent,#000 40%,transparent);mask:linear-gradient(transparent,#000 40%,transparent);background:radial-gradient(ellipse 1.5px 8px,#ffd25a 98%,transparent) 8% 12%/22px 60px,radial-gradient(ellipse 1.5px 10px,#ffe9a3 98%,transparent) 52% 40%/26px 80px,radial-gradient(ellipse 1.5px 7px,#ffd25a 98%,transparent) 80% 70%/20px 70px;animation:laGr 1.8s linear infinite}.la-goldrain:after{animation-delay:-.9s;transform:scaleX(-1)}@keyframes laGr{from{transform:translateY(-25%)}to{transform:translateY(25%)}}'
 +'.la-royal,.la-coin,.la-lantern,.la-popin,.la-rocket,.la-pendulum,.la-magnet,.la-floatspin,.la-wave,.la-neon,.la-burst{will-change:transform}';
 window.CEL_FX_CSS+=LB;
 window.ceLaLoadKey=function(){var k='';try{var c=JSON.parse(localStorage.getItem('ce_ui')||'{}')||{};k=(window.CE&&CE.lanim!==undefined)?CE.lanim:(c.la||'')}catch(e){}if(k==='none')return '';return /^[a-z]{2,10}$/.test(k||'')?k:'royal'};
 window.ceSplashHtml=function(){var c={};try{c=JSON.parse(localStorage.getItem('ce_ui')||'{}')||{}}catch(e){}var u=c.l&&c.l.loading,h;
  if(u&&/^logo-[vx]\d+\.png$/.test(u))h=ceLogoRaw(150,u,true);
  else if(u&&/^[\w.:\/%?=&~+-]+$/.test(u))h='<img src="'+u+'" width="120" height="120" alt="" style="object-fit:contain;border-radius:24%">';
  else h=ceLogoRaw(150,undefined,true);
  var k=ceLaLoadKey();return k?'<span class="la la-'+k+'">'+h+'</span>':h};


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

/* ===== themes.js ===== */
/* CrownEarn website themes.
   Used by the app (index.html) and by the admin panel (admin.html).
   To add a new theme later: copy one block below, change id, names and colours. Nothing else needs to change. */
(function(){
 const T=[];
 const LKX2={
  aurora:`html #app button.g:not(.hero *):not(.wc *):not(.mc *),html #sheet button.g,html .ov button.g{background:linear-gradient(135deg,#3b66ee,#7646f5)!important;color:#fff!important}`,
  royal:`html body .lk{--lkc:#d9a936}html body .lk:before{inset:6px;background:none;border:1px solid rgba(217,169,54,.6);border-radius:12px}`,
  neon:`html body .lk{--lkc:#00e5ff;background:repeating-linear-gradient(0deg,rgba(0,229,255,.07) 0 1px,transparent 1px 4px),linear-gradient(135deg,#1a0640,#0a0222 70%)}html body .lk:before{inset:9px;border-radius:0}html body .lkrow{border-top-style:solid}html body .lkrow:before,html body .lkrow:after{border-radius:0;transform:rotate(45deg);width:16px;height:16px;top:-9px}html body .lkrow:before{left:-22px}html body .lkrow:after{right:-22px}`,
  emerald:`html body .lk{--lkc:#34d399}html body .lk:before{inset:7px;background:none;border:1px dashed rgba(52,211,153,.5);border-radius:9px}`,
  rose:`html body .lk{--lkc:#fff}html body .lk:before{inset:8px;background:none;border:2px dotted rgba(255,255,255,.8);border-radius:28px}`,
  pearl:`html body .lk{--lkc:#2563eb}html body .lkt{margin:-16px -14px 10px;padding:11px 14px;background:linear-gradient(90deg,#2563eb,#06b6d4);border-radius:21px 21px 0 0;color:#fff}html body .lkt b,html body .lkg{background:none;-webkit-text-fill-color:#fff;color:#fff}html body .lkt:before{background:linear-gradient(90deg,transparent,#fff)}html body .lkt:after{background:linear-gradient(270deg,transparent,#fff)}html body .lk:before{inset:5px;border-radius:18px}html #app button.g:not(.hero *):not(.wc *):not(.mc *),html #sheet button.g,html .ov button.g{background:linear-gradient(135deg,#1d4ed8,#0e7490)!important;color:#fff!important}`,
  pop:`html body .lk{--lkc:#111}html body .lk:before{inset:6px;background:none;border:2px dashed #111;border-radius:9px}html body .lkrow:before,html body .lkrow:after{border-color:#111;background:var(--bg,#fff7e0)}`,
  cosmos:`html body .lk{--lkc:#c4b5fd;background:radial-gradient(circle at 12% 28%,#fff 0 1px,transparent 2px),radial-gradient(circle at 86% 20%,#fff 0 1.3px,transparent 2.6px),radial-gradient(circle at 74% 72%,#fff 0 1px,transparent 2px),radial-gradient(circle at 20% 80%,#f0abfc 0 1px,transparent 2px),radial-gradient(120% 90% at 50% 0,#6d28d9 0%,#3b0f80 50%,#14052e 100%)}html #app button.g:not(.hero *):not(.wc *):not(.mc *),html #sheet button.g,html .ov button.g{background:linear-gradient(135deg,#7c3aed,#c026d3)!important;color:#fff!important}`,
  ocean:`html body .lk{--lkc:#22d3ee;background:repeating-linear-gradient(135deg,rgba(255,255,255,.06) 0 2px,transparent 2px 12px),linear-gradient(160deg,#0e7490,#0b3b5c 70%,#06243b)}html body .lk:before{inset:7px 7px 7px 14px;border-radius:12px}`,
  mono:`html body .lk{--lkc:#fff}html body .lk:before{inset:5px;border-radius:0}html body .lkrow:before,html body .lkrow:after{border-radius:0}`
 };
 const LKX={
  royal:`html body .lk{background:linear-gradient(160deg,#2a1d06,#0e0a03 70%);border:2px solid #d9a936;border-radius:18px;color:#f6e7bd;box-shadow:0 0 0 4px #0e0a03,0 0 0 5px rgba(217,169,54,.6),0 18px 40px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,235,170,.35)}
html body .lkt b,html body .lkg{background:linear-gradient(90deg,#b8862a,#fff0b8,#d9a936);-webkit-background-clip:text;background-clip:text;color:transparent;letter-spacing:.14em;text-transform:uppercase;font-family:'Playfair Display',Georgia,serif}
html body .lkr{background:#f6e7bd;border-radius:6px;box-shadow:inset 0 0 0 2px #b8862a,0 4px 10px rgba(0,0,0,.5)}
html body .lkp{color:#f3c969;text-shadow:0 0 16px rgba(243,201,105,.5);font-family:'Playfair Display',Georgia,serif}
html body .lkb{background:linear-gradient(180deg,#fff0b8,#d9a936 55%,#a8741a);color:#2a1d00;border-radius:8px;box-shadow:0 5px 0 #6b4a0f,0 10px 20px rgba(217,169,54,.3);text-transform:uppercase;letter-spacing:.08em}
html body .lko{background:transparent;color:#f3c969;border:1px solid rgba(217,169,54,.7);border-radius:8px}
html body .lkj{background:rgba(217,169,54,.16);color:#f3c969;border:1px solid rgba(217,169,54,.5);border-radius:8px}
html body .lkimg{border-color:#d9a936;border-radius:8px}html body .lkw{color:#f3c969}`,
  neon:`html body .lk{background:linear-gradient(135deg,#1a0640,#0a0222 70%);border:2px solid #00e5ff;border-radius:0;clip-path:polygon(0 14px,14px 0,calc(100% - 14px) 0,100% 14px,100% calc(100% - 14px),calc(100% - 14px) 100%,14px 100%,0 calc(100% - 14px));box-shadow:inset 0 0 28px rgba(255,43,214,.35)}
html body .lkt b,html body .lkg{background:linear-gradient(90deg,#00e5ff,#ff2bd6);-webkit-background-clip:text;background-clip:text;color:transparent;text-transform:uppercase;letter-spacing:.12em;filter:drop-shadow(0 0 8px rgba(0,229,255,.6))}
html body .lkr{background:#0a0222;border-radius:0;box-shadow:inset 0 0 0 2px #ff2bd6,0 0 12px rgba(255,43,214,.6)}
html body .lkp{color:#00e5ff;text-shadow:0 0 18px #00e5ff,0 0 4px #fff}
html body .lkb{background:linear-gradient(90deg,#00e5ff,#ff2bd6);color:#05010f;border-radius:0;transform:skewX(-10deg);box-shadow:0 0 18px rgba(255,43,214,.7);text-transform:uppercase}
html body .lko{background:transparent;color:#7df9ff;border:1.5px solid #00e5ff;border-radius:0;transform:skewX(-10deg)}
html body .lkj{background:rgba(0,229,255,.15);color:#7df9ff;border:1px solid #00e5ff;border-radius:0}
html body .lkimg{border-color:#ff2bd6;border-radius:0}html body .lkw{color:#7df9ff}`,
  emerald:`html body .lk{background:linear-gradient(180deg,#0c2a22,#08201a);border:1px solid #1f6e57;border-radius:14px;box-shadow:0 8px 22px rgba(0,0,0,.35)}
html body .lkt b,html body .lkg{background:none;-webkit-text-fill-color:#34d399;color:#34d399}
html body .lkr{background:#ecfdf5;border-radius:8px;box-shadow:inset 0 0 0 2px #34d399}
html body .lkp{color:#6ee7b7;text-shadow:none}
html body .lkb{background:#34d399;color:#03221a;border-radius:10px;box-shadow:none}
html body .lko{background:transparent;color:#a7f3d0;border:1px solid #1f6e57;border-radius:10px}
html body .lkj{background:rgba(52,211,153,.16);color:#6ee7b7;border:1px solid #1f6e57;border-radius:10px}
html body .lkimg{border-color:#34d399;border-radius:10px}html body .lkw{color:#a7f3d0}html body .lk:after{display:none}`,
  rose:`html body .lk{background:linear-gradient(145deg,#ff6b9a,#ff9a5c);border:0;border-radius:36px;color:#fff;box-shadow:0 16px 36px rgba(255,107,154,.4),inset 0 2px 0 rgba(255,255,255,.4)}
html body .lkt b,html body .lkg{background:none;-webkit-text-fill-color:#fff;color:#fff;text-shadow:0 2px 0 rgba(160,40,80,.35)}
html body .lkr{background:#fff;border-radius:99px;box-shadow:inset 0 0 0 3px #ffd0e0,0 4px 10px rgba(160,40,80,.3)}
html body .lkp{color:#fff;text-shadow:0 3px 0 rgba(160,40,80,.35)}
html body .lkb{background:#fff;color:#c2255c;border-radius:99px;box-shadow:0 6px 0 rgba(160,40,80,.35)}
html body .lko{background:rgba(255,255,255,.22);color:#fff;border:0;border-radius:99px}
html body .lkj{background:rgba(255,255,255,.28);color:#fff;border-radius:99px}
html body .lkimg{border-color:#fff;border-radius:22px}html body .lkw{color:#fff}`,
  pearl:`html body .lk{background:linear-gradient(180deg,#ffffff,#eef4ff);border:1px solid #cddcff;border-radius:22px;color:#0f1e46;box-shadow:0 14px 34px rgba(37,99,235,.16)}
html body .lkt b,html body .lkg{background:linear-gradient(90deg,#2563eb,#06b6d4);-webkit-background-clip:text;background-clip:text;color:transparent}
html body .lkr{background:#fff;border-radius:12px;box-shadow:inset 0 0 0 2px #93b4ff,0 4px 10px rgba(37,99,235,.2)}
html body .lkp{color:#1d4ed8;text-shadow:none}
html body .lkb{background:linear-gradient(135deg,#2563eb,#06b6d4);color:#fff;border-radius:14px;box-shadow:0 8px 18px rgba(37,99,235,.35)}
html body .lko{background:#eaf1ff;color:#1d4ed8;border:1px solid #cddcff;border-radius:14px}
html body .lkj{background:#dcfce7;color:#15803d;border:1px solid #86efac}
html body .lkimg{border-color:#93b4ff}html body .lkw{color:#1d4ed8}html body .lk:after{opacity:.6}`,
  pop:`html body .lk{background:#ffd23f;border:3px solid #111;border-radius:14px;color:#111;box-shadow:6px 6px 0 #111}
html body .lkt b,html body .lkg{background:none;-webkit-text-fill-color:#111;color:#111;font-weight:900;text-transform:uppercase}
html body .lkr{background:#fff;border:3px solid #111;border-radius:8px;box-shadow:3px 3px 0 #111}
html body .lkp{color:#ff3d81;text-shadow:2px 2px 0 #111;-webkit-text-stroke:1px #111}
html body .lkb{background:#ff5d8f;color:#111;border:3px solid #111;border-radius:10px;box-shadow:4px 4px 0 #111}
html body .lkb:active{transform:translate(3px,3px);box-shadow:1px 1px 0 #111}
html body .lko{background:#fff;color:#111;border:3px solid #111;border-radius:10px;box-shadow:3px 3px 0 #111}
html body .lkj{background:#4ade80;color:#111;border:3px solid #111;border-radius:10px}
html body .lkimg{border:3px solid #111;border-radius:8px}html body .lkw{color:#111;font-weight:800}html body .lk:after{display:none}`,
  cosmos:`html body .lk{background:radial-gradient(120% 90% at 50% 0,#6d28d9 0%,#3b0f80 50%,#14052e 100%);border:2px solid transparent;border-radius:26px;background-clip:padding-box;box-shadow:0 0 0 2px #a78bfa,0 0 36px rgba(139,92,246,.6),0 18px 40px rgba(0,0,0,.5)}
html body .lkt b,html body .lkg{background:linear-gradient(90deg,#c4b5fd,#fff,#f0abfc);-webkit-background-clip:text;background-clip:text;color:transparent}
html body .lkr{background:#1a0a3d;border-radius:99px;box-shadow:inset 0 0 0 2px #c4b5fd,0 0 14px rgba(167,139,250,.7)}
html body .lkp{color:#f0abfc;text-shadow:0 0 22px rgba(240,171,252,.8)}
html body .lkb{background:linear-gradient(135deg,#8b5cf6,#ec4899);color:#fff;border-radius:99px;box-shadow:0 8px 22px rgba(236,72,153,.5)}
html body .lko{background:rgba(255,255,255,.1);color:#ddd6fe;border:1px solid rgba(196,181,253,.5);border-radius:99px}
html body .lkj{background:rgba(167,139,250,.25);color:#ddd6fe;border-radius:99px}
html body .lkimg{border-color:#c4b5fd;border-radius:50%;height:96px;width:96px}html body .lkw{color:#f0abfc}`,
  ocean:`html body .lk{background:linear-gradient(160deg,#0e7490,#0b3b5c 70%,#06243b);border:0;border-left:7px solid #22d3ee;border-radius:18px;color:#e6fbff;box-shadow:0 14px 30px rgba(6,36,59,.5)}
html body .lkt b,html body .lkg{background:linear-gradient(90deg,#a5f3fc,#fff,#67e8f9);-webkit-background-clip:text;background-clip:text;color:transparent}
html body .lkr{background:#e6fbff;border-radius:14px 14px 4px 4px;box-shadow:inset 0 0 0 2px #22d3ee}
html body .lkp{color:#67e8f9;text-shadow:0 0 16px rgba(34,211,238,.6)}
html body .lkb{background:linear-gradient(180deg,#67e8f9,#0891b2);color:#032b3a;border-radius:99px;box-shadow:0 5px 0 #0e5f78}
html body .lko{background:rgba(255,255,255,.1);color:#cffafe;border:1px solid rgba(165,243,252,.45);border-radius:99px}
html body .lkj{background:rgba(34,211,238,.2);color:#a5f3fc;border-radius:99px}
html body .lkimg{border-color:#22d3ee}html body .lkw{color:#a5f3fc}`,
  mono:`html body .lk{background:#0d0d0d;border:1px solid #fff;border-radius:2px;color:#f2f2f2;box-shadow:none}
html body .lkt b,html body .lkg{background:none;-webkit-text-fill-color:#fff;color:#fff;letter-spacing:.2em;text-transform:uppercase;font-size:.8em}
html body .lkr{background:#f2f2f2;border-radius:0;box-shadow:inset 0 0 0 1px #0d0d0d,0 0 0 1px #fff}
html body .lkp{color:#fff;text-shadow:none;letter-spacing:.04em}
html body .lkb{background:#fff;color:#0d0d0d;border-radius:0;box-shadow:none;text-transform:uppercase;letter-spacing:.12em}
html body .lko{background:transparent;color:#fff;border:1px solid #fff;border-radius:0;text-transform:uppercase;letter-spacing:.1em}
html body .lkj{background:transparent;color:#fff;border:1px solid #fff;border-radius:0}
html body .lkimg{border:1px solid #fff;border-radius:0;filter:grayscale(1)}html body .lkw{color:#ccc}html body .lk:after{display:none}`
 };
 const A=(c,a)=>'rgba('+c+','+a+')';
 /* Builds the full CSS of one theme from its colours */
 const build=p=>{
  const G=p.g,G2=p.g2,G3=p.g3,H=p.hero;
  let o=(p.imp?'@import url("'+p.imp+'");':'')+':root:root:root:root{--bg:'+p.bg+';--card:'+p.card+';--ink:'+p.ink+';--mute:'+p.mute+';--pri:'+p.pri+';--pd:'+p.pd+';--gold:'+p.gold+';--gd:'+(p.gd||p.pd)+';--cy:'+p.cy+';--line:'+p.line+';--soft:'+A(G,.16)+';--on:'+(p.bt||'#fff')+';--grad:linear-gradient(135deg,'+p.pri+','+p.sec+')}'
  +'html,body{background:'+p.bg+'}'
  +'body:before{background:radial-gradient(60% 40% at 90% 0,'+A(G,.32)+',transparent 70%),radial-gradient(50% 35% at 0 38%,'+A(G2,.2)+',transparent 70%),radial-gradient(60% 40% at 80% 100%,'+A(G3,.1)+',transparent 70%)}'
  +'.card,.stl,.grp{background:'+p.card2+';border-color:'+(p.cb||p.line)+'}'
  +'.hero,.wc{background:radial-gradient(120% 120% at 0 0,'+H[0]+' 0%,'+H[1]+' 45%,'+H[2]+' 100%);box-shadow:0 20px 44px '+A(G,.3)+',inset 0 1px 0 rgba(255,255,255,.25)}'
  +'.hero:after,.wc:after{background:radial-gradient('+A(G3,.33)+',transparent 70%)}'
  +'.mc{background:linear-gradient(135deg,'+A(G,.18)+','+A(G2,.22)+');border-color:'+A(G2,.45)+'}'
  +'button,a.b{box-shadow:0 8px 20px '+A(G,.28)+'}'
  +'button.o,a.b.o,a.bt{color:'+p.cy+'}'
  +'.brand{color:'+p.cy+'}.brand i{box-shadow:0 4px 12px '+A(G,.4)+'}'
  +'.pb i{background:linear-gradient(90deg,'+p.pri+','+p.cy+')}'
  +'.tag{background:'+A(G,.16)+';color:'+p.cy+'}.sum{background:'+A(G,.1)+'}'
  +'body:not(.adm) nav div,body.adm nav{background:'+p.nav+'}'
  +'body:not(.adm) nav button.on{box-shadow:0 6px 16px '+A(G,.45)+'}'
  +'.actt{border-color:'+A(G2,.4)+';background:linear-gradient(160deg,'+A(G3,.08)+','+A(G,.12)+')}'
  +'.acti{background:'+p.grad2+'}'
  +'.actt small{background:'+p.pri+';color:'+p.bt+'}'
  +'.wdt button.on{background:'+A(G,.22)+';border-color:'+p.pri+'}';
  if(p.bt){const PB=['#app .card button:not([class])','#app .mc button:not([class])','#app .wc button:not([class])','#sheet button:not([class])','#app button.g','#sheet button.g','#app button.ok','#sheet button.ok','#app button.no','#sheet button.no','#app button.w:not(.o)','#sheet button.w:not(.o)','.chbar button:not(.gh)','#app a.b:not(.o)','body:not(.adm) nav button.on','body.adm nav button.on'];o+=PB.map(x=>'html '+x).join(',')+'{color:'+p.bt+'}html .qa button{color:var(--ink)}'}
  if(p.fab)o+='html #fab{background:'+p.fab[0]+'!important;color:'+p.fab[1]+'!important;border-color:transparent!important;box-shadow:0 10px 26px '+A(p.fab[2],.45)+'!important}html #fab svg{stroke:'+p.fab[1]+'!important}html #fab svg circle{fill:'+p.fab[1]+'!important}';
  return o+(p.x||'')+(LKX[p.id]||'')+(LKX2[p.id]||'')};
 const add=p=>T.push(p);


 /* Theme 1: the original look */
 add({id:'aurora',tc:'#050a1a',n:1,en:'Aurora Glass',ur:'اورورا گلاس',de:'Floating glass menu, round glowing cards (the original design)',du:'تیرتا شیشے کا مینو، گول چمکدار کارڈ (اصل ڈیزائن)',sw:['#5b8dff','#8a5cff','#050a1a'],css:(typeof LKX2!=='undefined'?(LKX2.aurora||''):'')});

 /* Theme 2: gold on black, like a private bank card */
 add({id:'royal',tc:'#b8862a',n:2,en:'Royal Gold',ur:'شاہی سنہری',de:'Luxury bank-card look: gold foil card, flat menu bar, serif headings, shining gold buttons',du:'بینک کارڈ جیسا شاہی انداز: سنہری کارڈ، سیدھی مینو پٹی، خوبصورت عنوان، چمکتے سنہری بٹن',sw:['#f3c969','#e3a93a','#0a0805'],
  imp:'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&display=swap',
  bg:'#0a0805',card:'#1a150b',card2:'#17120a',ink:'#fff6df',mute:'#b3a37a',pri:'#f3c969',pd:'#c9962a',sec:'#e3a93a',gold:'#ffd978',cy:'#ffe9ad',line:'rgba(255,230,160,.14)',cb:'rgba(243,201,105,.38)',
  g:'243,201,105',g2:'227,169,58',g3:'255,233,173',hero:['#c99a35','#5a3b0a','#1a1206'],nav:'#0c0905',grad2:'linear-gradient(135deg,#ffe9ad,#f3c969)',bt:'#2a1d00',
  fab:['linear-gradient(135deg,#ffe9ad,#f3c969)','#4a3200','243,201,105'],
  x:`
  html .hd,html .sec,html .big,html .brand,html h1,html h2{font-family:'Playfair Display',Georgia,'Times New Roman',serif}
  body:before{background:radial-gradient(70% 40% at 50% 0,rgba(243,201,105,.2),transparent 70%),repeating-linear-gradient(45deg,rgba(243,201,105,.035) 0 2px,transparent 2px 16px)}
  html .card,html .stl,html .grp{border-radius:8px;background:linear-gradient(180deg,#1b150a,#120d06);border:1px solid rgba(243,201,105,.4);box-shadow:inset 0 0 0 3px #120d06,inset 0 0 0 4px rgba(243,201,105,.16),0 8px 22px rgba(0,0,0,.5)}
  html .hero,html .wc{border-radius:16px;color:#fff6df;background:linear-gradient(125deg,#2b1d05 0%,#7a5712 36%,#d9ac45 50%,#7a5712 64%,#2b1d05 100%);border:1px solid #ffe9ad;box-shadow:0 18px 40px rgba(201,150,42,.35),inset 0 0 0 4px rgba(0,0,0,.25)}
  html .hero:after,html .wc:after{background:repeating-linear-gradient(115deg,rgba(255,255,255,.08) 0 1px,transparent 1px 9px)}
  html .hero .big,html .wc .big{color:#fff3c9;text-shadow:0 2px 0 rgba(0,0,0,.4)}
  html .pb{height:6px;border-radius:2px;background:rgba(0,0,0,.4)}html .pb i{border-radius:2px;background:linear-gradient(90deg,#ffe9ad,#f3c969)}
  html #app button.g,html #sheet button.g,html .mc .two button.g{border-radius:6px;text-transform:uppercase;letter-spacing:.07em;font-size:12.5px;font-weight:800;color:#2a1d00;border:1px solid #8a6414;background:linear-gradient(110deg,#b98424 0%,#f3c969 40%,#ffe9ad 50%,#f3c969 60%,#b98424 100%);background-size:240% 100%;animation:ceShine 4.5s linear infinite;box-shadow:0 6px 14px rgba(201,150,42,.35)}
  @keyframes ceShine{0%{background-position:120% 0}100%{background-position:-120% 0}}
  html .hero button.g,html .wc button.g{background:#fff6df;color:#2a1d00;animation:none}
  html button.o,html a.bt{border-radius:6px;border:1px solid rgba(243,201,105,.55);background:rgba(243,201,105,.06);color:#ffe9ad}
  html .qa button{border-radius:8px;border:1px solid rgba(243,201,105,.35);background:rgba(243,201,105,.05)}
  html .qa .ib,html .acti{border-radius:8px;background:linear-gradient(135deg,#ffe9ad,#c99a35);color:#2a1d00}
  html .chip,html .tag,html .rw{border-radius:4px}
  html .actt{border-radius:8px}
  html .brand{letter-spacing:.14em;text-transform:uppercase;font-size:12px}html .brand i{border-radius:50%;background:linear-gradient(135deg,#ffe9ad,#c99a35);color:#2a1d00;box-shadow:0 0 0 2px #120d06,0 0 0 3px #f3c969}
  html body:not(.adm) nav{padding:0}
  html body:not(.adm) nav div{max-width:none;width:100%;border-radius:0;border:0;border-top:1px solid rgba(243,201,105,.55);background:#0c0905;padding:6px 10px calc(8px + env(safe-area-inset-bottom,0px));box-shadow:0 -10px 30px rgba(0,0,0,.6)}
  html body:not(.adm) nav button{border-radius:0;letter-spacing:.08em;text-transform:uppercase;font-size:10px}
  html body:not(.adm) nav button.on{background:none;box-shadow:inset 0 2px 0 #f3c969;color:#ffd978}
  html #fab{border-radius:14px!important;bottom:calc(74px + env(safe-area-inset-bottom,0px))!important}
  `});

 /* Theme 3: gaming HUD with neon glow */
 add({id:'neon',tc:'#2a0a52',n:3,en:'Neon Arcade',ur:'نیون آرکیڈ',de:'Game-style: cut-corner panels, slanted buttons, hexagon logo, glowing grid background',du:'گیم جیسا انداز: کٹے کونوں والے پینل، ترچھے بٹن، چھے کونوں والا لوگو، چمکتا جال',sw:['#00e5ff','#ff2bd6','#04030c'],
  imp:'https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&display=swap',
  bg:'#04030c',card:'#0e0b22',card2:'#100c26',ink:'#f2f0ff',mute:'#9a94c4',pri:'#00e5ff',pd:'#00a9c0',sec:'#ff2bd6',gold:'#ffd84d',cy:'#7df9ff',line:'rgba(125,249,255,.16)',cb:'rgba(0,229,255,.5)',
  g:'0,229,255',g2:'255,43,214',g3:'125,249,255',hero:['#7a1fff','#2a0f6b','#0a0620'],nav:'#06041a',grad2:'linear-gradient(135deg,#7df9ff,#ff7be9)',bt:'#04121a',
  fab:['linear-gradient(135deg,#00e5ff,#ff2bd6)','#04121a','0,229,255'],
  x:`
  html,html body{font-family:'Rajdhani','Sora',system-ui,sans-serif}
  html .hd,html .sec,html .big,html .brand,html h1,html h2,html button{text-transform:uppercase;letter-spacing:.05em}
  body:before{background:linear-gradient(rgba(0,229,255,.06) 1px,transparent 1px) 0 0/100% 30px,linear-gradient(90deg,rgba(0,229,255,.06) 1px,transparent 1px) 0 0/30px 100%,radial-gradient(60% 40% at 90% 0,rgba(255,43,214,.32),transparent 70%),radial-gradient(60% 40% at 0 60%,rgba(0,229,255,.2),transparent 70%)}
  html .card,html .stl,html .grp{border-radius:0;background:linear-gradient(135deg,#120c2e,#0a0820);border:1px solid rgba(0,229,255,.55);box-shadow:none;clip-path:polygon(0 14px,14px 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%)}
  html .hero,html .wc{border-radius:0;background:linear-gradient(135deg,#2a0f6b 0%,#0a0620 55%,#003b4a 100%);border:1px solid #ff2bd6;box-shadow:none;clip-path:polygon(0 22px,22px 0,100% 0,100% calc(100% - 22px),calc(100% - 22px) 100%,0 100%)}
  html .hero:after,html .wc:after{background:repeating-linear-gradient(0deg,rgba(255,255,255,.05) 0 1px,transparent 1px 4px)}
  html .big{text-shadow:0 0 16px rgba(0,229,255,.8)}
  html .pb{height:8px;border-radius:0;background:rgba(255,255,255,.1)}html .pb i{border-radius:0;background:linear-gradient(90deg,#00e5ff,#ff2bd6)}
  html button.g,html button.w,html button.ok,html button.no{border-radius:0;clip-path:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%);box-shadow:none;border:0;font-weight:800;background:linear-gradient(90deg,#00e5ff,#ff2bd6);color:#04121a}
  html button.o,html a.bt{border-radius:0;clip-path:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%);background:rgba(0,229,255,.12);border:0;color:#7df9ff;box-shadow:none}
  html .hero button.g,html .wc button.g{background:#fff;color:#12104a}
  html .qa button{border-radius:0;border:1px solid rgba(0,229,255,.45);background:rgba(0,229,255,.06);clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px);box-shadow:none}
  html .qa .ib,html .acti{border-radius:0;clip-path:polygon(25% 5%,75% 5%,100% 50%,75% 95%,25% 95%,0 50%);background:linear-gradient(135deg,#00e5ff,#ff2bd6);color:#04121a}
  html .chip,html .tag,html .rw,html .ic{border-radius:0;clip-path:polygon(6px 0,100% 0,calc(100% - 6px) 100%,0 100%)}
  html .actt{border-radius:0;clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px)}
  html .brand i,html img.mas{border-radius:0;clip-path:polygon(25% 5%,75% 5%,100% 50%,75% 95%,25% 95%,0 50%);background:linear-gradient(135deg,#00e5ff,#ff2bd6);box-shadow:none}
  html .brand{color:#7df9ff}
  html body:not(.adm) nav div{border-radius:0;max-width:440px;background:#06041a;border:1px solid rgba(0,229,255,.6);box-shadow:none;clip-path:polygon(0 0,calc(100% - 16px) 0,100% 16px,100% 100%,16px 100%,0 calc(100% - 16px))}
  html body:not(.adm) nav button{border-radius:0;font-size:10.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase}
  html body:not(.adm) nav button.on{background:linear-gradient(180deg,transparent,rgba(0,229,255,.28));box-shadow:inset 0 -3px 0 #00e5ff;color:#7df9ff}
  html #fab{border-radius:0!important;clip-path:polygon(12px 0,100% 0,calc(100% - 12px) 100%,0 100%)}
  `});

 /* Theme 4: modern banking app, menu on top, list-style shortcuts */
 add({id:'emerald',tc:'#047857',n:4,topnav:true,en:'Emerald Bank',ur:'زمرد بینک',de:'Fintech app: menu tabs on TOP, shortcuts as full-width rows, flat clean cards',du:'بینکنگ ایپ جیسا: مینو اوپر، شارٹ کٹ لمبی پٹیوں میں، سادہ صاف کارڈ',sw:['#34d399','#059669','#03120d'],
  imp:'https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700;800&display=swap',
  bg:'#03120d',card:'#0b2a1f',card2:'#0c2c21',ink:'#e8fff5',mute:'#8fb8a8',pri:'#34d399',pd:'#059669',sec:'#10b981',gold:'#f3c969',cy:'#a7f3d0',line:'rgba(167,243,208,.14)',
  g:'52,211,153',g2:'5,150,105',g3:'167,243,208',hero:['#10b981','#065f46','#022c22'],nav:'rgba(3,18,13,.94)',grad2:'linear-gradient(135deg,#a7f3d0,#34d399)',bt:'#03221a',
  fab:['#34d399','#03221a','52,211,153'],
  x:`
  html,html body{font-family:'Inter','Sora',system-ui,sans-serif}
  body:before{background:linear-gradient(180deg,rgba(52,211,153,.12),transparent 36%)}
  html .card,html .stl,html .grp{border-radius:12px;background:#0b2a1f;border:1px solid rgba(167,243,208,.14);box-shadow:none}
  html .hero,html .wc{border-radius:14px;background:linear-gradient(135deg,#0f9d70,#065f46);border:0;box-shadow:0 10px 24px rgba(0,0,0,.35)}
  html .hero:after,html .wc:after{background:radial-gradient(rgba(255,255,255,.12),transparent 60%)}
  html .big{font-variant-numeric:tabular-nums;font-weight:800}
  html .pb{height:6px;border-radius:4px;background:rgba(0,0,0,.3)}html .pb i{border-radius:4px;background:#a7f3d0}
  html button.g,html button.w,html button.ok{border-radius:10px;box-shadow:none;font-weight:700;background:#34d399;color:#03221a}
  html button.o,html a.bt{border-radius:10px;box-shadow:none;background:rgba(167,243,208,.08);border:1px solid rgba(167,243,208,.25);color:#a7f3d0}
  html .hero button.g,html .wc button.g{background:#fff;color:#065f46}
  html .qa{grid-template-columns:1fr;gap:8px}
  html .qa button{display:flex;flex-direction:row;align-items:center;justify-content:flex-start;gap:14px;text-align:left;padding:12px 14px;border-radius:12px;font-size:14px;font-weight:600;background:#0b2a1f;border:1px solid rgba(167,243,208,.14)}
  html .qa button:after{content:"›";margin-left:auto;font-size:20px;color:#a7f3d0}
  html .qa .ib{margin:0;border-radius:10px;background:rgba(52,211,153,.18);color:#34d399}
  html .chip,html .tag{border-radius:8px}
  html .actt{border-radius:12px}
  html .brand i{border-radius:8px;background:#34d399;color:#03221a;box-shadow:none}
  html body:not(.adm) nav{top:env(safe-area-inset-top,0px);bottom:auto;padding:8px 12px;background:rgba(3,18,13,.94);border-bottom:1px solid rgba(167,243,208,.14);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}
  html body:not(.adm) nav div{max-width:520px;width:100%;border-radius:12px;border:0;box-shadow:none;background:rgba(255,255,255,.06);padding:4px;-webkit-backdrop-filter:none;backdrop-filter:none}
  html body:not(.adm) nav button{display:flex;flex-direction:row;justify-content:center;align-items:center;gap:6px;border-radius:9px;padding:9px 2px;font-size:12px}
  html body:not(.adm) nav span svg{width:18px;height:18px}
  html body:not(.adm) nav button.on{background:#34d399;color:#03221a;box-shadow:none}
  html main{padding-top:76px;padding-bottom:40px}
  html #fab{bottom:calc(22px + env(safe-area-inset-bottom,0px))!important;border-radius:16px!important}
  `});

 /* Theme 5: soft, round and playful, icon dock */
 add({id:'rose',tc:'#c2255c',n:5,en:'Rose Sunset',ur:'گلابی شام',de:'Very round and soft: pill buttons, big rounded cards, round icon-only dock menu',du:'بہت گول اور نرم: گولی جیسے بٹن، بڑے گول کارڈ، صرف آئیکن والا گول مینو',sw:['#ff6b9a','#ff9a5c','#14060f'],
  imp:'https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800&display=swap',
  bg:'#14060f',card:'#2a0f22',card2:'#2d1125',ink:'#fff0f5',mute:'#c9a0b4',pri:'#ff6b9a',pd:'#d93d72',sec:'#ff9a5c',gold:'#ffd27a',cy:'#ffc2d9',line:'rgba(255,194,217,.15)',
  g:'255,107,154',g2:'255,154,92',g3:'255,194,217',hero:['#ff5f8f','#a62a5c','#2a0a1e'],nav:'rgba(40,12,32,.86)',grad2:'linear-gradient(135deg,#ffc2d9,#ff8fb3)',bt:'#3a0a20',
  fab:['linear-gradient(135deg,#ff6b9a,#ff9a5c)','#3a0a20','255,107,154'],
  x:`
  html,html body{font-family:'Nunito','Sora',system-ui,sans-serif}
  body:before{background:radial-gradient(50% 30% at 85% 4%,rgba(255,107,154,.38),transparent 70%),radial-gradient(45% 30% at 8% 45%,rgba(255,154,92,.24),transparent 70%),radial-gradient(60% 40% at 70% 100%,rgba(255,194,217,.16),transparent 70%)}
  html .card,html .stl,html .grp{border-radius:30px;border:0;background:linear-gradient(160deg,#341329,#240c1c);box-shadow:0 12px 30px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.08)}
  html .hero,html .wc{border-radius:38px;border:0;background:linear-gradient(135deg,#ff6b9a 0%,#ff9a5c 100%);box-shadow:0 22px 44px rgba(255,107,154,.38)}
  html .hero:after,html .wc:after{background:radial-gradient(circle at 88% 18%,rgba(255,255,255,.4) 0 7%,transparent 8%),radial-gradient(circle at 72% 88%,rgba(255,255,255,.22) 0 14%,transparent 15%),radial-gradient(circle at 10% 90%,rgba(255,255,255,.16) 0 10%,transparent 11%)}
  html .hero,html .wc{color:#fff}html .hero .big,html .wc .big{color:#fff}
  html .pb{height:10px;border-radius:99px;background:rgba(255,255,255,.28)}html .pb i{border-radius:99px;background:#fff}
  html button.g,html button.w,html button.ok,html button.no{border-radius:99px;border:0;font-weight:800;background:linear-gradient(135deg,#ff6b9a,#ff9a5c);color:#3a0a20;box-shadow:0 10px 22px rgba(255,107,154,.4)}
  html button.o,html a.bt{border-radius:99px;background:rgba(255,194,217,.1);border:1px solid rgba(255,194,217,.3);color:#ffc2d9}
  html .hero button.g,html .wc button.g{background:#fff;color:#a62a5c;box-shadow:none}
  html .qa button{border-radius:28px;border:0;background:linear-gradient(160deg,rgba(255,107,154,.2),rgba(255,154,92,.12));box-shadow:none}
  html .qa .ib,html .acti{border-radius:50%;background:linear-gradient(135deg,#ff6b9a,#ff9a5c);color:#3a0a20}
  html .chip,html .tag,html .rw{border-radius:99px}
  html .ic{border-radius:50%}
  html .actt{border-radius:26px;border:0;background:linear-gradient(160deg,rgba(255,107,154,.18),rgba(255,154,92,.1))}
  html .brand i{border-radius:50%;background:linear-gradient(135deg,#ff6b9a,#ff9a5c);color:#3a0a20;box-shadow:none}
  html body:not(.adm) nav div{max-width:290px;border-radius:99px;padding:8px 10px;background:rgba(42,15,34,.88);border:0;justify-content:space-around;box-shadow:0 14px 30px rgba(255,107,154,.35)}
  html body:not(.adm) nav button{flex:none;width:48px;height:48px;padding:0;border-radius:50%;font-size:0;display:grid;place-items:center}
  html body:not(.adm) nav span svg{width:24px;height:24px}
  html body:not(.adm) nav button.on{background:linear-gradient(135deg,#ff6b9a,#ff9a5c);color:#3a0a20;box-shadow:0 8px 18px rgba(255,107,154,.5)}
  html #fab{border-radius:50%!important;width:56px;height:56px;padding:0!important;justify-content:center;font-size:0!important}
  `});


 /* Theme 6: bright and clean, white cards */
 add({id:'pearl',tc:'#ffffff',n:6,en:'Pearl White',ur:'موتی سفید',de:'Light mode: white cards, soft shadows, blue buttons, white floating menu',du:'روشن انداز: سفید کارڈ، نرم سایہ، نیلے بٹن، سفید تیرتا مینو',sw:['#2563eb','#06b6d4','#f3f6fb'],
  imp:'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap',
  bg:'#f3f6fb',card:'#ffffff',card2:'#ffffff',ink:'#0f1b33',mute:'#6b7a99',pri:'#2563eb',pd:'#1d4ed8',sec:'#06b6d4',gold:'#d99a00',cy:'#1d4ed8',line:'rgba(15,27,51,.10)',cb:'rgba(15,27,51,.08)',
  g:'37,99,235',g2:'6,182,212',g3:'147,197,253',hero:['#3b82f6','#1d4ed8','#0b2a8a'],nav:'#ffffff',grad2:'linear-gradient(135deg,#dbeafe,#bfdbfe)',bt:'#ffffff',
  fab:['linear-gradient(135deg,#2563eb,#06b6d4)','#ffffff','37,99,235'],
  x:`
  html{color-scheme:light}
  html,html body{color:#0f1b33;font-family:'Plus Jakarta Sans','Sora',system-ui,sans-serif}
  body:before{background:radial-gradient(60% 30% at 90% 0,rgba(37,99,235,.14),transparent 70%),radial-gradient(50% 30% at 0 60%,rgba(6,182,212,.1),transparent 70%)}
  html .card,html .stl,html .grp{background:#fff;border:1px solid rgba(15,27,51,.08);border-radius:20px;box-shadow:0 8px 24px rgba(15,27,51,.08)}
  html .grp .card{background:#f6f8fc}
  html .hero,html .wc{border:0;border-radius:24px;box-shadow:0 16px 32px rgba(37,99,235,.3)}
  html .mc{background:#fff;border-color:rgba(15,27,51,.1)}
  html .mute,html small{color:#6b7a99}
  html .hero .mute,html .wc .mute,html .hero small,html .wc small{color:rgba(255,255,255,.85)}
  html button.o,html a.bt{background:#fff;color:#1d4ed8;border:1px solid rgba(37,99,235,.35);box-shadow:none}
  html .hero button.g,html .wc button.g{background:#fff;color:#1d4ed8}
  html #app .hero button.g,html #app .wc button.g{background:#fff;color:#1d4ed8;box-shadow:none}
  html .mc,html .mc *:not(button){color:#0f1b33}html .mc .mute{color:#6b7a99}
  html button.g,html button.w,html button.ok{box-shadow:0 8px 18px rgba(37,99,235,.28)}
  html .qa button{background:#fff;border:1px solid rgba(15,27,51,.08);box-shadow:0 6px 16px rgba(15,27,51,.06);color:#0f1b33;border-radius:18px}
  html .qa .ib,html .acti{background:#e8f0ff;color:#2563eb}
  html .chip{background:#fff;color:#1d4ed8;border:1px solid rgba(15,27,51,.12)}
  html .tp button,html .tp button.on,html .ms button,html .ms button.on{color:#0f1b33}
  html body button.clr{color:#c0263f;background:#ffe3e8;border-color:rgba(192,38,63,.4)}
  html .actt{background:#fff;border:1px solid rgba(15,27,51,.1);color:#0f1b33}
  html .actt small{background:#2563eb;color:#fff}
  html input,html select,html textarea{background:#fff;color:#0f1b33;border:1px solid rgba(15,27,51,.18)}
  html .sh,html .win{background:#fff;color:#0f1b33}
  html .days b{background:#eef2fa;color:#6b7a99}
  html .brand{color:#1d4ed8}html .brand i{background:linear-gradient(135deg,#2563eb,#06b6d4);color:#fff;box-shadow:none}
  html body:not(.adm) nav div{background:#fff;border:1px solid rgba(15,27,51,.08);box-shadow:0 10px 30px rgba(15,27,51,.16)}
  html body:not(.adm) nav button{color:#6b7a99}
  html body:not(.adm) nav button.on{background:linear-gradient(135deg,#2563eb,#06b6d4);color:#fff;box-shadow:0 6px 14px rgba(37,99,235,.4)}
  `});

 /* Theme 7: bold pop-art, thick black outlines, hard shadows */
 add({id:'pop',tc:'#ffd23f',n:7,en:'Neo Pop',ur:'نیو پاپ',de:'Playful pop-art: cream paper, thick black outlines, hard shadows, bright yellow and pink',du:'کھلنڈرا پاپ آرٹ: کریم کاغذ، موٹی کالی لکیریں، ٹھوس سایہ، پیلا اور گلابی',sw:['#ffd23f','#ff5d8f','#fff4d1'],
  imp:'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&display=swap',
  bg:'#fff4d1',card:'#ffffff',card2:'#ffffff',ink:'#111111',mute:'#5b5640',pri:'#ff5d8f',pd:'#e03e72',sec:'#ff9f1c',gold:'#ff9f1c',cy:'#3a86ff',line:'#111111',cb:'#111111',
  g:'255,93,143',g2:'255,210,63',g3:'58,134,255',hero:['#ffd23f','#ffd23f','#ffd23f'],nav:'#ffd23f',grad2:'#3a86ff',bt:'#111111',
  fab:['#ff5d8f','#111111','255,93,143'],
  x:`
  html{color-scheme:light}
  html,html body{color:#111;font-family:'Space Grotesk','Sora',system-ui,sans-serif}
  body:before{background:radial-gradient(circle,#111 1.2px,transparent 1.7px) 0 0/18px 18px;opacity:.08}
  html .card,html .stl,html .grp{background:#fff;border:3px solid #111;border-radius:14px;box-shadow:5px 5px 0 #111}
  html .grp .card{background:#fff8e1;box-shadow:none}
  html .hero,html .wc{background:#ffd23f;color:#111;border:3px solid #111;border-radius:18px;box-shadow:6px 6px 0 #111}
  html .hero:after,html .wc:after{background:radial-gradient(circle at 92% 8%,#ff5d8f 0 11%,transparent 12%),radial-gradient(circle at 78% 98%,#3a86ff 0 9%,transparent 10%)}
  html .hero *,html .wc *{color:#111}
  html .hero .big,html .wc .big{text-shadow:none}
  html .hero .bub,html .wc .bub{background:#fff;border:2px solid #111}
  html .pb{height:12px;border-radius:99px;background:#fff;border:2px solid #111}html .pb i{border-radius:99px;background:#ff5d8f}
  html .mute,html small{color:#5b5640}
  html button.g,html button.w,html button.ok,html button.no{background:#ff5d8f;color:#111;border:3px solid #111;border-radius:12px;box-shadow:4px 4px 0 #111;font-weight:800}
  html button.ok{background:#3ddc97}html button.no{background:#ff8c8c}
  html #app .card button:not([class]),html #sheet button:not([class]){background:#ff5d8f;color:#111;border:3px solid #111;border-radius:12px;box-shadow:4px 4px 0 #111;font-weight:800}
  html button.g:active,html button.w:active,html button.o:active{transform:translate(3px,3px);box-shadow:1px 1px 0 #111}
  html button.o,html a.bt{background:#fff;color:#111;border:3px solid #111;border-radius:12px;box-shadow:3px 3px 0 #111}
  html .hero button.g,html .wc button.g{background:#111;color:#fff;box-shadow:3px 3px 0 #ff5d8f}
  html #app .hero button.g,html #app .wc button.g{background:#111;color:#fff;box-shadow:3px 3px 0 #ff5d8f}
  html .mc{background:#fff8e1;border:3px solid #111;border-radius:14px;box-shadow:5px 5px 0 #111}html .mc,html .mc *:not(button){color:#111}
  html #app .mc button.g{color:#111}
  html .qa button{background:#fff;border:3px solid #111;border-radius:14px;box-shadow:4px 4px 0 #111;color:#111}
  html .qa .ib,html .acti{background:#3a86ff;color:#fff;border:2px solid #111;border-radius:10px}
  html .actt{background:#fff;border:3px solid #111;border-radius:14px;box-shadow:3px 3px 0 #111;color:#111}
  html .actt small{background:#ff5d8f;color:#111;border:2px solid #111}
  html .chip,html .tag,html .rw{background:#fff;color:#111;border:2px solid #111;border-radius:8px}
  html .tp button,html .tp button.on,html .ms button,html .ms button.on{color:#111}
  html body button.clr{color:#c0263f;background:#ffe3e8;border:2px solid #111}
  html input,html select,html textarea{background:#fff;color:#111;border:3px solid #111;border-radius:10px}
  html .sh,html .win{background:#fff;color:#111;border:3px solid #111}
  html .days b{background:#fff;border:2px solid #111;color:#111}
  html .brand{color:#111;font-weight:800}html .brand i{background:#ff5d8f;color:#111;border:2px solid #111;border-radius:8px;box-shadow:none}
  html body:not(.adm) nav{padding:0}
  html body:not(.adm) nav div{max-width:none;width:100%;border-radius:0;border:0;border-top:3px solid #111;background:#ffd23f;padding:6px 10px calc(8px + env(safe-area-inset-bottom,0px));box-shadow:none}
  html body:not(.adm) nav button{color:#111;border-radius:10px;font-weight:700}
  html body:not(.adm) nav button.on{background:#111;color:#ffd23f;box-shadow:none}
  html #fab{border:3px solid #111!important;border-radius:14px!important;box-shadow:4px 4px 0 #111!important}
  `});

 /* Theme 8: deep violet with gradient outlines, expanding menu */
 add({id:'cosmos',tc:'#4c1d95',n:8,en:'Violet Cosmos',ur:'بنفشی کائنات',de:'Space look: gradient-outline cards, star sky, menu where only the active tab shows its name',du:'خلائی انداز: رنگین کنارے والے کارڈ، ستاروں بھرا آسمان، مینو میں صرف چالو ٹیب کا نام',sw:['#8b5cf6','#ec4899','#0b0618'],
  imp:'https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700&display=swap',
  bg:'#0b0618',card:'#171030',card2:'#171030',ink:'#f5f0ff',mute:'#a99bd1',pri:'#8b5cf6',pd:'#6d28d9',sec:'#ec4899',gold:'#fbbf24',cy:'#c4b5fd',line:'rgba(196,181,253,.16)',
  g:'139,92,246',g2:'236,72,153',g3:'196,181,253',hero:['#8b5cf6','#4c1d95','#1e0b4d'],nav:'#120a26',grad2:'linear-gradient(135deg,#c4b5fd,#f9a8d4)',bt:'#ffffff',
  fab:['linear-gradient(135deg,#8b5cf6,#ec4899)','#ffffff','139,92,246'],
  x:`
  html,html body{font-family:'Outfit','Sora',system-ui,sans-serif}
  body:before{background:radial-gradient(circle at 18% 22%,#fff 0 1px,transparent 1.6px) 0 0/110px 110px,radial-gradient(circle at 70% 60%,rgba(255,255,255,.8) 0 1px,transparent 1.6px) 0 0/140px 140px,radial-gradient(55% 35% at 90% 0,rgba(236,72,153,.3),transparent 70%),radial-gradient(55% 40% at 0 55%,rgba(139,92,246,.3),transparent 70%)}
  html .card,html .stl,html .grp{border:1px solid transparent;border-radius:22px;background:linear-gradient(#171030,#171030) padding-box,linear-gradient(135deg,#8b5cf6,#ec4899) border-box;box-shadow:0 10px 30px rgba(139,92,246,.18)}
  html .hero,html .wc{border:0;border-radius:32px;background:linear-gradient(135deg,#8b5cf6,#ec4899);box-shadow:0 20px 44px rgba(139,92,246,.4)}
  html .hero:after,html .wc:after{background:radial-gradient(closest-side,rgba(255,255,255,.35),transparent)}
  html button.g,html button.w,html button.ok,html button.no{border-radius:14px;background:linear-gradient(135deg,#8b5cf6,#ec4899);color:#fff;box-shadow:0 10px 22px rgba(139,92,246,.4)}
  html button.o,html a.bt{border-radius:14px;background:rgba(139,92,246,.14);border:1px solid rgba(196,181,253,.35);color:#e9ddff}
  html .hero button.g,html .wc button.g{background:#fff;color:#6d28d9}
  html #app .hero button.g,html #app .wc button.g{background:#fff;color:#6d28d9;box-shadow:none}
  html .qa button{border-radius:20px;border:1px solid transparent;background:linear-gradient(#171030,#171030) padding-box,linear-gradient(135deg,#8b5cf6,#ec4899) border-box;box-shadow:none}
  html .qa .ib,html .acti{border-radius:14px;background:linear-gradient(135deg,#8b5cf6,#ec4899);color:#fff}
  html .actt{border-radius:20px}
  html .brand i{border-radius:12px;background:linear-gradient(135deg,#8b5cf6,#ec4899);color:#fff;box-shadow:none}
  html body:not(.adm) nav div{max-width:330px;border-radius:99px;background:rgba(18,10,38,.92);border:1px solid rgba(196,181,253,.28);box-shadow:0 14px 34px rgba(139,92,246,.35)}
  html body:not(.adm) nav button{display:grid;place-items:center;font-size:0;flex:1;border-radius:99px}
  html body:not(.adm) nav button.on{display:flex;flex-direction:row;gap:8px;justify-content:center;align-items:center;flex:2.4;font-size:12px;font-weight:700;background:linear-gradient(135deg,#8b5cf6,#ec4899);color:#fff;box-shadow:0 8px 18px rgba(139,92,246,.5)}
  html #fab{border-radius:18px!important}
  `});

 /* Theme 9: deep sea, side-stripe cards, round shortcuts */
 add({id:'ocean',tc:'#0e7490',n:9,en:'Deep Ocean',ur:'گہرا سمندر',de:'Calm sea blue: cards with a bright side stripe, waves on the main card, round shortcut icons, rounded bottom sheet menu',du:'پرسکون سمندری نیلا: کنارے پر رنگین پٹی والے کارڈ، مرکزی کارڈ پر لہریں، گول شارٹ کٹ، گول کونوں والا نچلا مینو',sw:['#22d3ee','#3b82f6','#031a24'],
  imp:'https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700;800&display=swap',
  bg:'#031a24',card:'#06303f',card2:'#06303f',ink:'#e6fbff',mute:'#86b4c2',pri:'#22d3ee',pd:'#0891b2',sec:'#3b82f6',gold:'#fcd34d',cy:'#a5f3fc',line:'rgba(165,243,252,.14)',
  g:'34,211,238',g2:'59,130,246',g3:'165,243,252',hero:['#0ea5e9','#075985','#03253a'],nav:'#052434',grad2:'linear-gradient(135deg,#a5f3fc,#22d3ee)',bt:'#02222d',
  fab:['linear-gradient(135deg,#22d3ee,#3b82f6)','#02222d','34,211,238'],
  x:`
  html,html body{font-family:'Manrope','Sora',system-ui,sans-serif}
  body:before{background:linear-gradient(180deg,rgba(34,211,238,.14),transparent 40%),radial-gradient(70% 30% at 100% 100%,rgba(59,130,246,.2),transparent 70%)}
  html .card,html .stl,html .grp{border-radius:10px;background:#06303f;border:0;border-left:5px solid #22d3ee;box-shadow:0 8px 20px rgba(0,0,0,.3)}
  html .hero,html .wc{border:0;border-radius:22px;background:linear-gradient(160deg,#0ea5e9,#075985 60%,#03253a);box-shadow:0 16px 36px rgba(14,165,233,.3)}
  html .hero:after,html .wc:after{background:radial-gradient(120% 60% at 50% 125%,rgba(255,255,255,.2) 0 42%,transparent 43%),radial-gradient(100% 50% at 0 115%,rgba(255,255,255,.12) 0 46%,transparent 47%)}
  html button.g,html button.w,html button.ok,html button.no{border-radius:10px;background:linear-gradient(135deg,#22d3ee,#3b82f6);color:#02222d;font-weight:800;box-shadow:0 8px 18px rgba(34,211,238,.28)}
  html button.o,html a.bt{border-radius:10px;background:rgba(34,211,238,.1);border:1px solid rgba(34,211,238,.35);color:#a5f3fc}
  html .hero button.g,html .wc button.g{background:#fff;color:#075985}
  html .qa button{background:none;border:0;box-shadow:none;padding:6px 2px}
  html .qa .ib{width:54px;height:54px;border-radius:50%;background:linear-gradient(135deg,#22d3ee,#3b82f6);color:#02222d}
  html .acti{border-radius:50%;background:linear-gradient(135deg,#22d3ee,#3b82f6);color:#02222d}
  html .actt{border-radius:10px;border:0;border-left:4px solid #22d3ee;background:#06303f}
  html .mc{border-radius:12px}
  html .chip,html .tag,html .rw{border-radius:6px}
  html .brand i{border-radius:50%;background:linear-gradient(135deg,#22d3ee,#3b82f6);color:#02222d;box-shadow:none}
  html body:not(.adm) nav{padding:0}
  html body:not(.adm) nav div{max-width:none;width:100%;border-radius:26px 26px 0 0;border:0;border-top:1px solid rgba(34,211,238,.35);background:#052434;padding:8px 14px calc(10px + env(safe-area-inset-bottom,0px));box-shadow:0 -12px 30px rgba(0,0,0,.4)}
  html body:not(.adm) nav button.on{background:rgba(34,211,238,.18);color:#22d3ee;box-shadow:none;border-radius:16px}
  html #fab{bottom:calc(84px + env(safe-area-inset-bottom,0px))!important}
  `});

 /* Theme 10: minimal black and white */
 add({id:'mono',tc:'#0d0d0d',n:10,en:'Mono Slate',ur:'سادہ کالا سفید',de:'Minimal and serious: thin lines, sharp corners, white buttons, text-only menu',du:'سادہ اور سنجیدہ: باریک لکیریں، تیز کونے، سفید بٹن، صرف لکھائی والا مینو',sw:['#ffffff','#8a8a8a','#0d0d0d'],
  imp:'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&display=swap',
  bg:'#0d0d0d',card:'#151515',card2:'#151515',ink:'#f5f5f5',mute:'#8a8a8a',pri:'#ffffff',pd:'#d4d4d4',sec:'#bdbdbd',gold:'#e5c07b',cy:'#ffffff',line:'rgba(255,255,255,.12)',
  g:'255,255,255',g2:'200,200,200',g3:'255,255,255',hero:['#222222','#161616','#0b0b0b'],nav:'#0d0d0d',grad2:'#ffffff',bt:'#0d0d0d',
  fab:['#ffffff','#0d0d0d','255,255,255'],
  x:`
  html,html body{font-family:'DM Sans','Sora',system-ui,sans-serif}
  body:before{background:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px) 0 0/100% 36px}
  html .card,html .stl,html .grp{border-radius:4px;background:#151515;border:1px solid rgba(255,255,255,.14);box-shadow:none}
  html .hero,html .wc{border-radius:4px;border:1px solid rgba(255,255,255,.3);background:linear-gradient(135deg,#222,#111);box-shadow:none}
  html .hero:after,html .wc:after{background:radial-gradient(closest-side,rgba(255,255,255,.07),transparent)}html .mc{border-radius:4px;border:1px solid rgba(255,255,255,.14)}
  html .big{font-weight:300;letter-spacing:-.02em}
  html .sec,html .hd{letter-spacing:.02em}
  html .pb{height:2px;border-radius:0;background:rgba(255,255,255,.2)}html .pb i{border-radius:0;background:#fff}
  html button.g,html button.w,html button.ok,html button.no{border-radius:2px;background:#fff;color:#0d0d0d;box-shadow:none;border:0;font-weight:700;letter-spacing:.06em;text-transform:uppercase;font-size:12.5px}
  html button.o,html a.bt{border-radius:2px;background:transparent;border:1px solid rgba(255,255,255,.4);color:#fff;box-shadow:none}
  html .hero button.g,html .wc button.g{background:#fff;color:#0d0d0d}
  html .qa{grid-template-columns:repeat(3,1fr);gap:0;border:1px solid rgba(255,255,255,.14);border-radius:4px}
  html .qa button{border:0;border-radius:0;background:none;box-shadow:none;border-right:1px solid rgba(255,255,255,.14);text-transform:uppercase;letter-spacing:.08em;font-size:10.5px}
  html .qa button:last-child{border-right:0}
  html .qa .ib{background:none;color:#fff;border-radius:0}
  html .acti{background:none;box-shadow:none;border-radius:0}
  html .actt{border-radius:2px;background:#151515;border:1px solid rgba(255,255,255,.14)}
  html .actt small{background:#fff;color:#0d0d0d;border-radius:2px}
  html .chip,html .tag,html .rw,html .ic{border-radius:2px}
  html .brand{letter-spacing:.2em;text-transform:uppercase;font-size:11px}html .brand i{border-radius:2px;background:#fff;color:#0d0d0d;box-shadow:none}
  html body:not(.adm) nav{padding:0}
  html body:not(.adm) nav div{max-width:none;width:100%;border-radius:0;border:0;border-top:1px solid rgba(255,255,255,.2);background:#0d0d0d;padding:4px 10px calc(8px + env(safe-area-inset-bottom,0px));box-shadow:none}
  html body:not(.adm) nav span{display:none}
  html body:not(.adm) nav button{border-radius:0;font-size:12px;letter-spacing:.14em;text-transform:uppercase;padding:14px 2px}
  html body:not(.adm) nav button.on{background:none;color:#fff;box-shadow:inset 0 -2px 0 #fff}
  html #fab{border-radius:2px!important}
  `});

 window.CE_THEMES=T;
 window.CE_THEME_CSS=id=>{const t=T.find(x=>x.id===id);if(!t)return '';return t.css!==undefined?t.css:build(t)};
 window.CE_THEME_BG=id=>{const t=T.find(x=>x.id===id);return t&&t.bg?t.bg:'#050a1a'};
 window.CE_THEME_TC=id=>{const t=T.find(x=>x.id===id);return t?(t.tc||t.bg||'#050a1a'):'#050a1a'};
})();
;
/* ===== admin.js ===== */
/* ===== admin ===== */
const SB_URL='https://moumogjmoawzxgdpilyl.supabase.co',SB_KEY='sb_publishable_qkWWMMgwtQV9SqvY3FcBKw_MsaNjdTt';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* ===== VIP confirm dialog (replaces native confirm()) ===== */
function uiConfirm(title,msg,okTxt,danger){
 okTxt=okTxt||'OK';
 return new Promise(res=>{
  const id='vc'+Date.now()+Math.random().toString(36).slice(2,6);
  const wrap=document.createElement('div');wrap.id=id;
  wrap.style.cssText='position:fixed;inset:0;z-index:90;background:rgba(2,6,20,.72);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:20px';
  wrap.innerHTML='<div style="width:100%;max-width:340px;background:var(--card,#0c1530);border:1px solid var(--gold,#f3c969);border-radius:24px;padding:24px 20px;text-align:center;box-shadow:0 16px 46px rgba(0,0,0,.55),0 0 0 1px rgba(243,201,105,.22);animation:vcIn .18s ease-out">'
   +'<div style="width:54px;height:54px;margin:0 auto 12px;border-radius:50%;background:linear-gradient(145deg,#ffe9ad,#f3c969);display:flex;align-items:center;justify-content:center;box-shadow:0 6px 16px rgba(243,201,105,.45)">'
   +'<svg width="26" height="26" viewBox="0 0 100 100" aria-hidden="true"><path d="M14 72L8 30l24 20 18-30 18 30 24-20-6 42z" fill="#8a5a00"/><rect x="14" y="76" width="72" height="12" rx="5" fill="#8a5a00"/></svg></div>'
   +'<div style="font-weight:800;font-size:17px;margin-bottom:6px;color:var(--ink,#eaf0ff)">'+esc(title)+'</div>'
   +'<div style="color:var(--mute,#8d9abd);font-size:14px;white-space:pre-line;line-height:1.6">'+esc(msg)+'</div>'
   +'<div style="display:flex;gap:10px;margin-top:18px">'
   +'<button id="'+id+'c" style="flex:1;border:1px solid var(--line,rgba(255,255,255,.16));background:transparent;color:var(--ink,#eaf0ff);border-radius:13px;padding:11px 0;font:700 14px inherit;cursor:pointer">Cancel</button>'
   +'<button id="'+id+'o" style="flex:1;border:0;border-radius:13px;padding:11px 0;font:700 14px inherit;cursor:pointer;color:'+(danger?'#fff':'#4a3200')+';background:'+(danger?'linear-gradient(135deg,#ff6b7e,#e0304a)':'linear-gradient(135deg,#ffe9ad,#f3c969)')+'">'+esc(okTxt)+'</button>'
   +'</div></div>';
  document.body.appendChild(wrap);
  const done=v=>{wrap.remove();res(v)};
  wrap.onclick=e=>{if(e.target===wrap)done(false)};
  document.getElementById(id+'c').onclick=()=>done(false);
  document.getElementById(id+'o').onclick=()=>done(true);
 });
}

function toast(m){const d=document.createElement('div');d.className='toast';d.textContent=m;document.body.appendChild(d);setTimeout(()=>d.remove(),3000)}
let sb,tab='inbox',D={dep:[],wd:[],tasks:[],subs:[],users:[],st:[],name:{},task:{}};
const NUM={pkr_per_point:'PKR per point (0.01 means PKR 10 per 1000 pts)',fee_percent:'Platform fee % on user tasks',min_withdraw_points:'Minimum withdrawal (points)',min_deposit:'Minimum deposit (PKR)',daily_bonus:'Daily bonus (points)',referral_percent:'Referral commission %',referral_first_bonus:'Referral bonus (points)',referral_min_tasks:'Tasks a friend must finish before the bonus',min_task_price:'Minimum reward per task for user-made tasks (PKR)',min_task_slots:'Minimum people per user-made task',wd_max_per_day:'Most withdrawals one user can request per day (0 = no limit)',wd_max_pkr_day:'Most money one user can withdraw per day, PKR (0 = no limit)'};
const nm=id=>esc(D.name[id]||'User');
const B=(c,t,fn)=>`<button class="${c}" onclick="${fn}">${t}</button>`;
const empty='<div class="mute">Nothing pending</div>';
var OWNER_RPC=/^(admin_adjust|admin_reset_all|admin_add_task|admin_create_draw|admin_cancel_draw|admin_clear_chat|admin_set_public|cleanup_old|set_(?!task_info$)[a-z_]+|staff_[a-z_]+)$/;
const RBUSY={};
const RCONF={
 review_deposit:a=>a.p_ok?['Approve this deposit?','Task credit will be added to the user.','Approve',false]:['Reject this deposit?','The user will not receive any credit.','Reject',true],
 review_withdraw:a=>a.p_ok?null:['Reject and refund?','The points go back to the user.','Reject & refund',true],
 review_submission:a=>a.p_ok?['Approve this proof?','The user will receive the reward points.','Approve',false]:null,
 review_task:a=>a.p_ok?['Approve this task?','It will go live for all users.','Approve',false]:['Reject this task?','The owner credit is refunded.','Reject',true],
 admin_close_draw:()=>['Close entries?','No one can join this draw after this.','Close entries',true]
};
async function rpc(n,a,msg){const k=n+JSON.stringify(a||{});if(RBUSY[k])return;
 if(window.ROLE==='viewer'){toast('View only: this role cannot change anything');return}
 if(window.ROLE==='manager'&&OWNER_RPC.test(n)){toast('Only the owner can do this');return}
 const c=RCONF[n]&&RCONF[n](a||{});if(c&&!await uiConfirm(c[0],c[1],c[2],c[3]))return;
 if(RBUSY[k])return;RBUSY[k]=1;
 try{const{error}=await sb.rpc(n,a);if(error){toast(error.message);return}toast(msg||'Done');await load()}finally{delete RBUSY[k]}}
async function load(){
 const[pr,dp,wd,tk,sm,st]=await Promise.all([
  sb.from('profiles').select('id,name,points,credit_pkr,is_admin,created_at,flag').order('created_at',{ascending:false}).limit(300),
  sb.from('deposits').select('*').eq('status','pending').order('id'),
  sb.from('withdrawals').select('*').eq('status','pending').order('id'),
  sb.from('tasks').select('*').order('id',{ascending:false}).limit(200),
  sb.from('submissions').select('*').eq('status','pending').order('id').limit(200),
  sb.from('settings').select('*')]);
 if(pr.error)pr.data=(await sb.from('profiles').select('id,name,points,credit_pkr,is_admin,created_at').order('created_at',{ascending:false}).limit(300)).data;
 D={users:pr.data||[],dep:dp.data||[],wd:wd.data||[],tasks:tk.data||[],subs:sm.data||[],st:st.data||[]};
 D.name=Object.fromEntries(D.users.map(u=>[u.id,u.name]));D.flagged=Object.fromEntries(D.users.filter(u=>u.flag).map(u=>[u.id,1]));D.task=Object.fromEntries(D.tasks.map(t=>[t.id,t]));if(window.loadX)await loadX();draw()}
function inbox(){
 const rev=D.tasks.filter(t=>t.status==='review'),ps=D.subs.filter(s=>(D.task[s.task_id]||{}).owner===null);
 return `<div class="row"><h1>Inbox</h1>${B('o','Refresh','load()')}</div>
<h2>Deposits (${D.dep.length})</h2>${D.dep.map(d=>`<div class="card"><div class="row"><b>PKR ${d.amount_pkr}</b><span class="tag">${esc(d.method)}</span></div><div class="mute">${nm(d.user_id)} ${B('o','Message',`openT('${d.user_id}','Deposit PKR ${d.amount_pkr}')`)} · Txn ID: <b>${esc(d.txn_id)}</b></div><div class="row" style="margin-top:8px">${B('ok','Approve',`rpc('review_deposit',{p_id:${d.id},p_ok:true},'Credit added')`)}${B('no','Reject',`rpc('review_deposit',{p_id:${d.id},p_ok:false},'Rejected')`)}</div></div>`).join('')||empty}
<h2>Withdrawals (${D.wd.length})</h2>${D.wd.map(w=>`<div class="card"><div class="row"><b>PKR ${w.amount_pkr}</b><span class="tag">${esc(w.method)}</span></div><div class="mute">${nm(w.user_id)} ${D.flagged&&D.flagged[w.user_id]?'<span class="tag" style="background:#ffe0e6;color:#8a1f2b">⚠ shared device</span>':''} ${B('o','Message',`openT('${w.user_id}','Withdrawal PKR ${w.amount_pkr}')`)} · Send to: <b>${esc(w.account_no)}</b> · Name: <b>${esc(w.account_name||'-')}</b></div><div class="hlp mute">Send the money first, then press Mark paid.</div><div class="row" style="margin-top:8px">${B('ok','Mark paid',`rpc('review_withdraw',{p_id:${w.id},p_ok:true},'Marked paid')`)}${B('no','Reject and refund',`rpc('review_withdraw',{p_id:${w.id},p_ok:false},'Refunded to user')`)}</div></div>`).join('')||empty}
<h2>Tasks to review (${rev.length})</h2>${rev.map(t=>`<div class="card"><b>${esc(t.title)}</b><div class="mute">${nm(t.owner)} ${B('o','Message',`openT('${t.owner}','Task: ${esc(t.title).slice(0,25)}')`)} · ${esc(t.kind)} · PKR ${t.price_pkr} x ${t.slots} = PKR ${t.price_pkr*t.slots}</div><div class="mute"><a href="${esc(t.link)}" target="_blank" rel="noopener noreferrer" style="color:var(--pri)">${esc(t.link)}</a></div><div class="row" style="margin-top:8px">${B('ok','Approve',`rpc('review_task',{p_id:${t.id},p_ok:true},'Task is live')`)}${B('no','Reject',`rpc('review_task',{p_id:${t.id},p_ok:false},'Rejected and credit refunded')`)}</div></div>`).join('')||empty}
<h2>Proofs for your tasks (${ps.length})</h2>${ps.map(s=>`<div class="card"><b>${esc((D.task[s.task_id]||{}).title)}</b><div class="mute">${nm(s.user_id)} ${B('o','Message',`openT('${s.user_id}','Proof review')`)} · Proof: ${proofHtml(s.proof)}</div><div class="row" style="margin-top:8px">${B('ok','Approve',`rpc('review_submission',{p_id:${s.id},p_ok:true},'Points sent')`)}${B('no','Reject',`rpc('review_submission',{p_id:${s.id},p_ok:false},'Rejected')`)}</div></div>`).join('')||empty}`}
async function pub(){const t=$('tt').value.trim(),l=$('lk').value.trim(),p=+$('rp').value,n=+$('sl').value;
 if(t.length<5){toast('Enter a title');return}if(!/^https?:\/\/.{4,}/.test(l)){toast('Enter a link starting with https://');return}
 if(!(p>0)||!(n>0)){toast('Enter reward points and number of people');return}
 await rpc('admin_add_task',{p_title:t,p_kind:$('kd').value,p_link:l,p_points:p,p_slots:n},'Task published')}
function tasksV(){return `<h1>Add a task</h1><div class="card"><label>Type</label><select id="kd"><option>App install</option><option>Sign up</option><option>Survey</option><option>Other</option></select><label>Title</label><input id="tt" maxlength="80" placeholder="e.g. Install the app and open it"><label>Link</label><input id="lk" placeholder="https://"><label>Reward for the worker (points)</label><input id="rp" inputmode="numeric" value="500"><label>How many people can do it</label><input id="sl" inputmode="numeric" value="1000"><div style="margin-top:12px">${B('ok','Publish task','pub()')}</div></div>
<h2>All tasks</h2>${D.tasks.map(t=>`<div class="card"><div class="row"><b>${esc(t.title)}</b><span class="tag">${esc(t.status)}</span></div><div class="mute">${t.owner?nm(t.owner):'Platform'} · ${t.reward_points} pts · ${t.done_count} / ${t.slots} done</div>${!t.owner&&t.status==='live'?`<div style="margin-top:8px">${B('o','Close task',`rpc('admin_close_task',{p_id:${t.id}},'Closed')`)}</div>`:''}</div>`).join('')}`}
function usersV(){return `<h1>Users (${D.users.length})</h1>${D.users.map(u=>`<div class="card row"><div><b>${esc(u.name)}</b> ${u.is_admin?'<span class="tag">admin</span>':''} ${u.flag?'<span class="tag" style="background:#ffe0e6;color:#8a1f2b">⚠ shared device</span>':''}<div class="mute">Joined ${new Date(u.created_at).toLocaleDateString()}</div></div><div class="mute" style="text-align:right">${u.points} pts<br>Credit PKR ${u.credit_pkr}</div></div>`).join('')}`}
const sv=k=>D.st.find(x=>x.key===k)||{};
async function saveS(k){await rpc('set_setting',{p_key:k,p_value:+$('s_'+k).value},'Saved')}
async function saveGuide(l){await rpc('set_help_guide',{p_lang:l,p_text:$('g_'+l).value},'Saved')}
async function saveGMode(){await rpc('set_guide_setting',{p_key:'guide_mode',p_val:$('gmode').value},'Saved')}
async function saveGImg(){await rpc('set_guide_setting',{p_key:'guide_images',p_val:$('gimg').value},'Saved')}
async function savePay(){await rpc('set_text_setting',{p_key:'pay_number',p_text:$('s_pay').value.trim()},'Saved')}
function settingsV(){return `<h1>Settings</h1><div class="card"><label style="margin-top:0">Deposit number shown to users</label><input id="s_pay" value="${esc(sv('pay_number').text_value||'')}" placeholder="03001234567 (Account name)"><div style="margin-top:8px">${B('ok','Save','savePay()')}</div></div><div class="card"><label style="margin-top:0">Support hours shown to users</label><input id="s_sh" value="${esc(sv('support_hours').text_value||'')}" placeholder="Daily 6 PM to 10 PM"><div style="margin-top:8px">${B('ok','Save','saveSH()')}</div></div>`+`<div class="card"><label style="margin-top:0">How-to guide shown to users (English)</label><textarea id="g_en" rows="14" style="width:100%;min-height:260px">${esc(sv('help_guide').text_value||'')}</textarea><div class="hlp mute" style="margin:6px 0">Start a line with # for a heading, with - for a bullet. Leave a blank line between paragraphs.</div><div>${B('ok','Save',"saveGuide('en')")}</div></div><div class="card"><label style="margin-top:0">How-to guide shown to users (Urdu)</label><textarea id="g_ur" rows="14" dir="rtl" style="width:100%;text-align:right;min-height:260px">${esc(sv('help_guide_ur').text_value||'')}</textarea><div class="mute" style="margin:6px 0">Start a line with # for a heading, with - for a bullet. Leave a blank line between paragraphs.</div><div>${B('ok','Save',"saveGuide('ur')")}</div></div><div class="card"><label style="margin-top:0">Onboarding screen shown after login/register</label><div class="hlp mute" style="margin-bottom:8px">Choose text (uses the guide above) or your own picture(s). It appears every time a user logs in or registers — not on a normal app reopen.</div><select id="gmode" style="width:100%;padding:10px;border-radius:12px;margin-bottom:8px"><option value="text" ${sv('guide_mode').text_value!=="image"?"selected":""}>Text (from the guide above)</option><option value="image" ${sv('guide_mode').text_value==="image"?"selected":""}>Picture(s) I upload</option></select>${B('ok','Save mode',"saveGMode()")}<label style="margin-top:14px">Picture URLs (one per line, one slide each)</label><textarea id="gimg" rows="5" style="width:100%">${esc(sv('guide_images').text_value||'')}</textarea><div class="hlp mute" style="margin:6px 0">Paste a direct image link per line, e.g. from an image host. Used only when "Picture(s)" is selected above.</div><div>${B('ok','Save pictures',"saveGImg()")}</div></div>`+Object.keys(NUM).map(k=>`<div class="card"><label style="margin-top:0">${NUM[k]}</label><div class="row" style="flex-wrap:nowrap"><input id="s_${k}" inputmode="decimal" value="${esc(sv(k).value)}">${B('ok','Save',`saveS('${k}')`)}</div></div>`).join('')+`
<div class="card"><button class="o" onclick="sb.auth.signOut().then(()=>location.href='index.html')">Log out</button> <a class="b o" href="index.html" style="background:var(--line);color:var(--ink)">Back to app</a></div>`}
function draw(){$('app').innerHTML={inbox,tasks:tasksV,users:usersV,msgs:msgsV,settings:settingsV}[tab]();
 const n=D.dep.length+D.wd.length+D.tasks.filter(t=>t.status==='review').length+D.subs.filter(s=>(D.task[s.task_id]||{}).owner===null).length;
 $('nav').innerHTML=[['inbox','Inbox'+(n?' ('+n+')':'')],['tasks','Tasks'],['users','Users'],['msgs','Messages'+(window.unreadA&&unreadA()?' ('+unreadA()+')':'')],['settings','Settings']].map(t=>`<button class="${tab===t[0]?'on':''}" onclick="tab='${t[0]}';draw();scrollTo(0,0)">${t[1]}</button>`).join('')}
(async()=>{try{
 if(typeof supabase==='undefined'){$('app').innerHTML='<div class="card"><b>Could not load the library.</b><div class="mute">Try Wi-Fi or mobile data, then refresh.</div></div>';return}
 sb=supabase.createClient(SB_URL,SB_KEY);
 const{data:{session}}=await sb.auth.getSession();
 if(!session){$('app').innerHTML='<div class="card"><b>Please log in first.</b><p class="mute">Open the main app, log in with your admin account, then come back here.</p><a class="b" href="index.html">Open the app</a></div>';return}
 let role=null;{const rr=await sb.rpc('staff_role');if(!rr.error)role=rr.data||null;else{const{data:me}=await sb.from('profiles').select('is_admin').eq('id',session.user.id).single();role=(me&&me.is_admin)?'owner':null}}
 if(!role){$('app').innerHTML='<div class="card"><b>Team members only.</b><p class="mute">This account is not an admin, manager or viewer. If the owner invited you, open the main app with this Gmail and press Accept first.</p><a class="b" href="index.html">Open the app</a></div>';return}
 window.ROLE=role;document.body.classList.add('role-'+role);
 await load()}catch(e){$('app').innerHTML=`<div class="card">${esc(e.message)}</div>`}})();

/* ===== chat ===== */
/* CrownEarn chat: voice notes, edit, delete, ticks, live updates (shared by app and admin) */
window.Chat=(()=>{
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $c=id=>document.getElementById(id);
const ic=(p,s=22)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${p}"/></svg>`;
const MIC=ic('M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z'),SEND=ic('M2 21l21-9L2 3v7l15 2-15 2z'),TRASH=ic('M6 19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z'),PLAY=ic('M8 5v14l11-7z',18),CLIP=ic('M16.5 6v11.5a4 4 0 0 1-8 0V5a2.5 2.5 0 0 1 5 0v10.5a1 1 0 0 1-2 0V6H10v9.5a2.5 2.5 0 0 0 5 0V5a4 4 0 0 0-8 0v12.5a5.5 5.5 0 0 0 11 0V6h-1.5z'),PAUSE=ic('M6 5h4v14H6zm8 0h4v14h-4z',18);
let me='user',tid=null,ref='',list=[],rec=null,chunks=[],t0=0,tm=null,ch=null,busy=false,ED=null,stream=null,AU=null,pt=null,HRS=null;const cache={};
const st=document.createElement('style');st.textContent=`.chw{border:1px solid var(--line);border-radius:16px;overflow:hidden;background:var(--card)}#chl{height:46vh;overflow:auto;padding:8px 10px;background:var(--soft,var(--bg))}.chb{max-width:82%;margin:3px 0;padding:6px 10px 4px;border-radius:14px;font-size:15px;line-height:1.4;word-break:break-word;width:fit-content}.chb.me{margin-left:auto;background:var(--pri);color:#fff;border-bottom-right-radius:4px}.chb.th{margin-right:auto;background:var(--card);color:var(--ink);border:1px solid var(--line);border-bottom-left-radius:4px}.chm{font-size:11px;opacity:.75;text-align:right;margin-top:2px}.chd{text-align:center;margin:10px 0 4px}.chd span{font-size:12px;background:var(--card);color:var(--mute);padding:2px 10px;border-radius:99px}.chbar{display:flex;gap:8px;align-items:center;padding:8px;border-top:1px solid var(--line)}.chbar input{flex:1;border-radius:99px!important;margin:0!important}.chbar button{width:44px;height:44px;padding:0;border-radius:50%;border:0;display:grid;place-items:center;flex:none;background:var(--pri);color:#fff}.chbar button.gh{background:var(--line);color:var(--mute)}.chrec{flex:1;display:flex;align-items:center;gap:8px;font-weight:700}.chdot{width:10px;height:10px;border-radius:50%;background:#e0475b;animation:chp 1s infinite}@keyframes chp{50%{opacity:.25}}@media(prefers-reduced-motion:reduce){.chdot{animation:none}}.chhint{font-weight:400;font-size:13px;color:var(--mute)}.chv{display:flex;align-items:center;gap:8px;min-width:200px}.chv button{width:38px;height:38px;border-radius:50%;padding:0;border:0;display:grid;place-items:center;flex:none}.chb.me .chv button{background:#fff;color:var(--pri)}.chb.th .chv button{background:var(--pri);color:#fff}.chbars{display:flex;align-items:center;gap:2px;height:28px;flex:1}.chbars i{width:3px;border-radius:2px;background:currentColor;opacity:.35}.chbars i.on{opacity:1}.chbar button:focus-visible,.chv button:focus-visible{outline:3px solid var(--gold,#ffc83d);outline-offset:2px}.bdg{background:#25d366;color:#fff;border-radius:99px;font-size:11px;font-style:normal;padding:0 6px;margin-left:3px;font-weight:700}.chq{display:flex;gap:6px;overflow-x:auto;padding:8px 8px 2px;border-top:1px solid var(--line);scrollbar-width:none}.chq::-webkit-scrollbar{display:none}.chq button{flex:none;width:auto;height:auto;display:block;font-size:13px;line-height:1.3;padding:6px 12px;border-radius:99px;background:var(--soft,var(--bg));color:var(--pri);border:1.5px solid var(--line);border-bottom-width:1.5px;white-space:nowrap}.chq button:active{transform:none;background:var(--line)}.chk{vertical-align:-1px;margin-inline-start:3px}.chmed{min-width:150px;min-height:90px;display:grid;place-items:center;border-radius:10px;overflow:hidden;background:rgba(0,0,0,.18)}.chmed img,.chmed video{max-width:100%;max-height:260px;display:block;border-radius:10px}.chmed img{cursor:zoom-in}`;document.head.appendChild(st);
const fmt=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const clock=d=>new Date(d).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
const day=d=>{const a=new Date(d).toDateString();return a===new Date().toDateString()?'Today':a===new Date(Date.now()-864e5).toDateString()?'Yesterday':new Date(d).toLocaleDateString([],{day:'numeric',month:'short'})};
const wave=id=>Array.from({length:30},(_,i)=>`<i style="height:${5+((id*37+i*53)%19)}px"></i>`).join('');
const TK=on=>`<svg class="chk" width="19" height="12" viewBox="0 0 19 12.5" fill="none" stroke="${on?'#4fd1ff':'currentColor'}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${on?'Seen':'Delivered'}"><path d="M1.2 6.8L4.6 10.2L11 2.6"/><path d="M9.2 9.6L9.8 10.2L16.4 2.6"/></svg>`;
function bubble(m){const mine=m.sender===me;
 const body=m.deleted?'<i style="opacity:.7">🚫 This message was deleted</i>':(m.kind==='image'||m.kind==='video')?`<div class="chmed" data-mid="${m.id}">⏳</div>`:m.kind==='voice'?`<div class="chv" data-vid="${m.id}"><button aria-label="Play voice message" onclick="event.stopPropagation();Chat.play(${m.id},this)">${PLAY}</button><div class="chbars">${wave(m.id)}</div><span class="chvd" style="font-size:12px;min-width:30px">${fmt(m.dur||0)}</span></div>`:E(m.body);
 const tick=mine&&!m.deleted?' '+TK(m.seen):'';
 return `<div class="chb ${mine?'me':'th'}" ${mine&&!m.deleted?`onclick="Chat.menu(${m.id})"`:''}>${m.ref?`<div style="font-size:11px;opacity:.75">${E(m.ref)}</div>`:''}${body}<div class="chm">${m.edited&&!m.deleted?'edited · ':''}${clock(m.created_at)}${tick}</div></div>`}
function draw(stick){const l=$c('chl');if(!l)return;const near=stick||l.scrollHeight-l.scrollTop-l.clientHeight<80;let h='<div class="chd"><span>'+(me==='admin'?'Only you can clear this chat':'🔒 Messages are cleared after 24 hours')+'</span></div>',d='';list.forEach(m=>{const k=day(m.created_at);if(k!==d){d=k;h+=`<div class="chd"><span>${k}</span></div>`}h+=bubble(m)});l.innerHTML=h+(list.length?'':'<div class="chd"><span>No messages yet. Say hello 👋</span></div>');if(near)l.scrollTop=l.scrollHeight;
 if(AU){const b=document.querySelector('[data-vid="'+AU.id+'"] button');if(b){AU.btn=b;b.innerHTML=AU.a.paused?PLAY:PAUSE}}hydrate()}
async function load(stick){if(!tid)return;let q=sb.from('messages').select('*').eq('user_id',tid);if(me==='user')q=q.gte('created_at',new Date(Date.now()-864e5).toISOString());const{data}=await q.order('id');list=data||[];draw(stick);
 if(list.some(m=>m.sender!==me&&!m.seen)&&!document.hidden){await sb.rpc('mark_read',{p_user:tid});if(window.onChatSeen)onChatSeen()}}
function bar(){const b=$c('chb');if(!b)return;b.innerHTML=`<button class="gh" aria-label="Attach picture" onclick="document.getElementById('chf').click()">${CLIP}</button><input id="chf" type="file" accept="image/*" hidden onchange="Chat.pick(this)"><input id="chi" maxlength="500" placeholder="Message" oninput="Chat.typing()" onkeydown="if(event.key==='Enter')Chat.send()"><button id="cha" aria-label="Record voice message" onclick="Chat.act()">${MIC}</button>`}

async function pick(inp){const f=inp.files&&inp.files[0];inp.value='';if(!f||busy||!tid)return;
 const isV=false,isI=f.type.startsWith('image/');if(!isI){toast('Only pictures can be sent');return}
 busy=true;toast('Sending…');
 try{let blob=f,type=f.type,ext=(f.name.split('.').pop()||'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,5);
  if(isI){const bm=await createImageBitmap(f),s=Math.min(1,1280/Math.max(bm.width,bm.height)),c=document.createElement('canvas');c.width=Math.round(bm.width*s);c.height=Math.round(bm.height*s);c.getContext('2d').drawImage(bm,0,0,c.width,c.height);blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.82));type='image/jpeg';ext='jpg'}
  else{if(!['mp4','webm','mov','m4v'].includes(ext))ext=type.includes('webm')?'webm':'mp4'}
  const path=tid+'/'+Date.now()+'.'+ext,up=await sb.storage.from('chatmedia').upload(path,blob,{contentType:type});
  if(up.error){busy=false;toast(up.error.message);return}
  const k=isV?'video':'image',x=me==='admin'?await sb.rpc('admin_media',{p_user:tid,p_path:path,p_kind:k,p_ref:ref||null}):await sb.rpc('send_media',{p_path:path,p_kind:k,p_ref:ref||null});
  busy=false;if(x.error)toast(x.error.message);else load(true)}catch(e){busy=false;toast('Could not send this file')}}
function view(u){const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.9);z-index:70;display:flex;align-items:center;justify-content:center;padding:10px';d.onclick=()=>d.remove();d.innerHTML='<img src="'+E(u)+'" alt="" style="max-width:100%;max-height:100%;border-radius:10px">';document.body.appendChild(d)}
async function hydrate(){document.querySelectorAll('#chl .chmed[data-mid]:not([data-ok])').forEach(async el=>{const id=+el.dataset.mid,m=list.find(x=>x.id===id);if(!m||!m.audio_path)return;el.dataset.ok='1';let url=cache[id];
 if(!url){const{data,error}=await sb.storage.from('chatmedia').createSignedUrl(m.audio_path,3600);if(error){el.textContent='⚠️';return}url=cache[id]=data.signedUrl}
 el.innerHTML=m.kind==='video'?'<video src="'+E(url)+'" controls playsinline preload="metadata" onclick="event.stopPropagation()"></video>':'<img src="'+E(url)+'" alt="" onclick="event.stopPropagation();Chat.view(\''+E(url)+'\')">'})}
function typing(){const i=$c('chi'),a=$c('cha');if(i&&a&&!rec){const t=!!i.value.trim();a.innerHTML=t?SEND:MIC;a.setAttribute('aria-label',t?'Send message':'Record voice message')}}
function stopAudio(){if(AU){AU.a.pause();const b=AU.btn;if(b)b.innerHTML=PLAY;mark(0);AU=null}}
function mark(p){if(!AU)return;const v=AU.btn&&AU.btn.closest('.chv');if(!v)return;const bs=v.querySelectorAll('.chbars i'),n=Math.round(p*bs.length);bs.forEach((x,i)=>x.classList.toggle('on',i<n))}
function close(){if(ch){sb.removeChannel(ch);ch=null}if(pt){clearInterval(pt);pt=null}if(rec)stop(false);stopAudio();tid=null}
function open(el,t,who,r){close();me=who;tid=t;ref=r||'';ED=null;
 el.innerHTML='<div class="chw"><div id="chl"></div>'+(who==='user'?'<div class="chq" id="chq"></div><div class="chhint" id="chh" style="padding:4px 12px 0"></div>':'')+'<div class="chbar" id="chb"></div></div>';bar();load(true);if(who==='user')chips();
 ch=sb.channel('chat'+t+Date.now()).on('postgres_changes',{event:'*',schema:'public',table:'messages',filter:'user_id=eq.'+t},()=>load()).subscribe();
 pt=setInterval(()=>{if(tid&&!document.hidden&&!rec&&list.some(m=>m.sender===me&&!m.seen))load()},4000)}
async function send(){const i=$c('chi'),b=i&&i.value.trim();if(!b||busy)return;busy=true;let r;
 if(ED){r=await sb.rpc('edit_message',{p_id:ED,p_body:b});ED=null;i.placeholder='Message'}
 else r=me==='admin'?await sb.rpc('admin_reply',{p_user:tid,p_body:b,p_ref:ref||null}):await sb.rpc('send_message',{p_body:b,p_ref:ref||null});
 busy=false;if(r.error){toast(r.error.message);return}i.value='';typing();await load(true)}
function act(){const i=$c('chi');if(i&&i.value.trim())send();else start()}
async function start(){stopAudio();try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){toast('Please allow the microphone to send voice messages');return}
 const mt=['audio/webm;codecs=opus','audio/webm','audio/mp4','audio/ogg'].find(t=>window.MediaRecorder&&MediaRecorder.isTypeSupported(t))||'';
 rec=new MediaRecorder(stream,mt?{mimeType:mt}:{});chunks=[];rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};rec.start();t0=Date.now();
 $c('chb').innerHTML=`<button class="gh" aria-label="Cancel recording" onclick="Chat.stop(false)">${TRASH}</button><div class="chrec"><i class="chdot"></i><span id="cht">0:00</span><span class="chhint">Recording… tap send when done</span></div><button aria-label="Send voice message" onclick="Chat.stop(true)">${SEND}</button>`;
 tm=setInterval(()=>{const s=Math.round((Date.now()-t0)/1000),t=$c('cht');if(t)t.textContent=fmt(s);if(s>=120)stop(true)},500)}
function stop(sendIt){if(!rec)return;clearInterval(tm);const r=rec,dur=Math.round((Date.now()-t0)/1000),type=(r.mimeType||'audio/webm').split(';')[0];rec=null;
 r.onstop=async()=>{stream.getTracks().forEach(t=>t.stop());bar();if(!sendIt)return;if(dur<1){toast('Hold on a little longer');return}
  const path=tid+'/'+Date.now()+'.'+(type.includes('mp4')?'m4a':type.includes('ogg')?'ogg':'webm'),up=await sb.storage.from('voice').upload(path,new Blob(chunks,{type}),{contentType:type});
  if(up.error){toast(up.error.message);return}
  const x=me==='admin'?await sb.rpc('admin_voice',{p_user:tid,p_path:path,p_dur:dur,p_ref:ref||null}):await sb.rpc('send_voice',{p_path:path,p_dur:dur,p_ref:ref||null});
  if(x.error)toast(x.error.message);else load(true)};r.stop()}
async function play(id,btn){
 if(AU&&AU.id===id){if(AU.a.paused){AU.a.play();btn.innerHTML=PAUSE}else{AU.a.pause();btn.innerHTML=PLAY}return}
 stopAudio();const m=list.find(x=>x.id===id);if(!m)return;let url=cache[id];
 if(!url){const{data,error}=await sb.storage.from('voice').createSignedUrl(m.audio_path,3600);if(error){toast(error.message);return}url=cache[id]=data.signedUrl}
 const a=new Audio(url);AU={id,a,btn};btn.innerHTML=PAUSE;
 a.ontimeupdate=()=>{if(!AU)return;mark(a.duration?a.currentTime/a.duration:0);const v=AU.btn&&AU.btn.closest('.chv'),d=v&&v.querySelector('.chvd');if(d)d.textContent=fmt(Math.round(a.currentTime))};
 a.onended=()=>{if(!AU)return;const v=AU.btn&&AU.btn.closest('.chv'),d=v&&v.querySelector('.chvd');AU.btn.innerHTML=PLAY;mark(0);if(d)d.textContent=fmt(m.dur||0);AU=null};
 a.play().catch(()=>{toast('Could not play this message');stopAudio()})}
const QS={withdraw:['How do I withdraw?'],deposit:['How do I deposit?'],rejected:['My proof was rejected'],referral:['How does referral work?'],agent:['Talk to an agent']};
const lg=()=>0;
async function chips(){const q=$c('chq');if(!q)return;q.innerHTML=Object.keys(QS).map(k=>`<button onclick="Chat.faq('${k}')">${QS[k][lg()]}</button>`).join('');
 const h=$c('chh');if(!h)return;try{if(HRS===null){const{data}=await sb.from('settings').select('text_value').eq('key','support_hours').maybeSingle();HRS=(data&&data.text_value)||''}}catch(e){HRS=''}
 if(HRS)h.textContent='⏰ Support hours: '+HRS}
async function faq(k){if(busy||me!=='user')return;busy=true;const r=await sb.rpc('bot_faq',{p_key:k,p_lang:lg()?'ur':'en'});busy=false;if(r.error){toast(r.error.message);return}await load(true)}
function menu(id){const m=list.find(x=>x.id===id);if(!m)return;const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:60;display:flex;align-items:flex-end;justify-content:center';o.onclick=e=>{if(e.target===o)o.remove()};
 const can=m.kind==='text'&&Date.now()-new Date(m.created_at)<9e5;
 o.innerHTML=`<div style="background:var(--card);color:var(--ink);width:100%;max-width:520px;border-radius:22px 22px 0 0;padding:16px;display:grid;gap:8px">${can?'<button class="o" id="mE">✏️ Edit (within 15 minutes)</button>':''}<button class="o" id="mD" style="color:#e0475b">🗑 Delete</button><button class="o" id="mC">Cancel</button></div>`;document.body.appendChild(o);
 const e2=$c('mE');if(e2)e2.onclick=()=>{ED=id;o.remove();const i=$c('chi');i.value=m.body;i.placeholder='Editing message…';i.focus();typing()};
 $c('mD').onclick=async()=>{o.remove();const r=await sb.rpc('delete_message',{p_id:id});if(r.error)toast(r.error.message);else load()};
 $c('mC').onclick=()=>o.remove()}
return{open,close,typing,act,send,stop,menu,play,pick,view,faq,ref:v=>{ref=v}}})();

/* ===== admin2 ===== */
/* Admin extras: messages (chat), screenshot viewing, users with email, task pictures */
let TH=null,TR='',MG=[],EM={},ST={},BL={};

function unreadA(){return MG.filter(m=>m.sender==='user'&&!m.seen).length}
const unreadOf=id=>MG.filter(m=>m.user_id===id&&m.sender==='user'&&!m.seen).length;
async function loadX(){const[m,e]=await Promise.all([sb.from('messages').select('*').order('id').limit(1500),sb.from('profiles').select('id,email,is_blocked')]);MG=m.data||[];EM=Object.fromEntries((e.data||[]).map(x=>[x.id,x.email||'']));BL=Object.fromEntries((e.data||[]).map(x=>[x.id,!!x.is_blocked]));try{ST=(await sb.rpc('admin_stats')).data||{}}catch(x){}}
const shrinkPng=async(f,mx)=>{const b=await createImageBitmap(f),k=Math.min(1,mx/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*k);c.height=Math.round(b.height*k);c.getContext('2d').drawImage(b,0,0,c.width,c.height);return await new Promise(r=>c.toBlob(r,'image/png'))};
const shrink=async(f,mx=320,q=.8)=>{const b=await createImageBitmap(f),s=Math.min(1,mx/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*s);c.height=Math.round(b.height*s);c.getContext('2d').drawImage(b,0,0,c.width,c.height);return new Promise(r=>c.toBlob(r,'image/jpeg',q))};
const logoUrl=p=>sb.storage.from('logos').getPublicUrl(p).data.publicUrl;
const IT=d=>{const p=String((d&&d.title)||'').split('|');if(p.length<2)return null;const im=(p[1]||'').trim();const ok=/^(https:\/\/[^\s"'<>]+|[\w][\w./-]*)$/.test(im);return{n:p[0].trim(),img:ok?(im.startsWith('http')?im:logoUrl(im)):''}};
function proofHtml(p){p=String(p||'');if(!p.startsWith('file:'))return esc(p);const[f,...n]=p.slice(5).split('|');return `<button class="o" style="padding:4px 12px" onclick="viewP('${esc(f)}')">View screenshot</button> ${esc(n.join(' '))}`}
async function viewP(f){const{data,error}=await sb.storage.from('proofs').createSignedUrl(f,300);if(error){toast(error.message);return}const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.85);z-index:20;display:flex;align-items:center;justify-content:center;padding:10px';d.onclick=()=>d.remove();d.innerHTML=`<img src="${data.signedUrl}" alt="Proof screenshot" style="max-width:100%;max-height:100%;border-radius:10px">`;document.body.appendChild(d)}
async function openT(u,r){TH=u;TR=r||'';tab='msgs';draw();scrollTo(0,0)}
const prev=m=>m.deleted?'Message deleted':m.kind==='voice'?'🎤 Voice message':m.kind==='image'?'📷 Photo':m.kind==='video'?'🎥 Video':esc(m.body.slice(0,60));
function msgsV(){
 if(TH){const u=D.users.find(x=>x.id===TH)||{};return `<div class="row"><h1>${esc(u.name||'User')}</h1><span>${B('no','Clear chat',`clearChat('${TH}')`)} ${B('o','Back','TH=null;draw()')}</span></div><div class="mute">${esc(EM[TH]||'')} · ${u.points||0} pts · Credit PKR ${u.credit_pkr||0}</div>${TR?`<div class="mute">About: <b>${esc(TR)}</b></div>`:''}<div id="chat" style="margin-top:10px"></div>`}
 const by={};MG.forEach(m=>{(by[m.user_id]=by[m.user_id]||[]).push(m)});
 const ids=Object.keys(by).sort((a,b)=>by[b][by[b].length-1].id-by[a][by[a].length-1].id);
 return `<div class="row"><h1>Messages</h1>${ids.length?B('no','Clear all chats','clearChat()'):''}</div>`+(ids.map(id=>{const l=by[id],last=l[l.length-1],un=unreadOf(id);return `<div class="card row" onclick="openT('${id}')" style="cursor:pointer"><div><b>${esc(D.name[id]||'User')}</b><div class="mute" style="${un?'font-weight:700;color:var(--ink)':''}">${last.sender==='admin'?'✓ ':''}${prev(last)}</div></div><div style="text-align:right"><div class="mute">${new Date(last.created_at).toLocaleDateString()}</div>${un?`<i class="bdg"></i>`:''}</div></div>`}).join('')||'<div class="mute">No messages yet</div>')}
function usersV(){return `<h1>Users (${D.users.length})</h1>`+D.users.map(u=>`<div class="card"><div class="row"><div><b>${esc(u.name)}</b> ${u.is_admin?'<span class="tag">admin</span>':''}${BL[u.id]?'<span class="tag" style="background:var(--bad);color:#fff">blocked</span>':''}<div class="mute">${esc(EM[u.id]||'')} · Joined ${new Date(u.created_at).toLocaleDateString()}</div></div><div class="mute" style="text-align:right">${u.points} pts<br>Credit PKR ${u.credit_pkr}</div></div><div style="margin-top:8px">${B('o','Message',`openT('${u.id}')`)} ${u.is_admin?'':BL[u.id]?B('ok','Unblock',`blk('${u.id}',false)`):B('no','Block',`blk('${u.id}',true)`)}</div></div>`).join('')}
async function saveSH(){await rpc('set_text_setting',{p_key:'support_hours',p_text:$('s_sh').value.trim()},'Saved')}
async function pub1(){const t=$('tt').value.trim(),l=$('lk').value.trim(),p=+$('rp').value,n=+$('sl').value,f=$('lg')&&$('lg').files[0];
 if(t.length<5){toast('Enter a title');return}if(!/^https?:\/\/.{4,}/.test(l)){toast('Enter a link starting with https://');return}
 if(!(p>0)||!(n>0)){toast('Enter reward points and number of people');return}
 let logo=null;if(f){const{data:{session}}=await sb.auth.getSession(),path=session.user.id+'/'+Date.now()+'.jpg',up=await sb.storage.from('logos').upload(path,await shrink(f),{contentType:'image/jpeg'});if(up.error){toast(up.error.message);return}logo=path}
 const st=($('st')&&$('st').value.trim())||'',ex=$('ex')&&$('ex').files[0];let exPath=null;if(ex){const{data:{session:s2}}=await sb.auth.getSession(),path=s2.user.id+'/ex_'+Date.now()+'.jpg',up=await sb.storage.from('logos').upload(path,await shrink(ex),{contentType:'image/jpeg'});if(up.error){toast(up.error.message);return}exPath=path}
 const{data:tid,error:pe}=await sb.rpc('admin_add_task',{p_title:t,p_kind:$('kd').value,p_link:l,p_points:p,p_slots:n,p_logo:logo});if(pe){toast(pe.message);return}
 if(st||exPath){const r2=await sb.rpc('set_task_info',{p_id:tid,p_steps:st,p_example:exPath});if(r2.error){toast(r2.error.message);return}}
 toast('Task published');await load();return true}
async function pub(){if(window.PUBBUSY)return;
 const t=($('tt')||{}).value?$('tt').value.trim():'',l=$('lk')?$('lk').value.trim():'',p=+($('rp')||{}).value,n=+($('sl')||{}).value;
 if(t.length<5){toast('Enter a title');return}if(!/^https?:\/\/.{4,}/.test(l)){toast('Enter a link starting with https://');return}
 if(!(p>0)||!(n>0)){toast('Enter reward points and number of people');return}
 window.PUBBUSY=1;const bt=document.querySelector('button[onclick="pub()"]');
 try{
  if(!await uiConfirm('Publish this task?',t+'\nReward: '+p+' points each\nPeople: '+n+'\nTotal: '+(p*n)+' points','Publish'))return;
  if(bt){bt.disabled=true;bt.dataset.t=bt.textContent;bt.textContent='Publishing...'}
  const ok=await pub1();
  if(ok){['tt','lk','st'].forEach(i=>{const e=$(i);if(e)e.value=''})}
 }finally{window.PUBBUSY=0;const b2=document.querySelector('button[onclick="pub()"]');if(b2){b2.disabled=false;if(b2.dataset.t)b2.textContent=b2.dataset.t}}}
function payDlg(){return new Promise(res=>{
 const wrap=document.createElement('div');wrap.style.cssText='position:fixed;inset:0;z-index:90;background:rgba(2,6,20,.72);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:20px';
 wrap.innerHTML='<div style="width:100%;max-width:340px;background:var(--card,#0c1530);border:1px solid var(--gold,#f3c969);border-radius:24px;padding:22px 18px;box-shadow:0 16px 46px rgba(0,0,0,.55)"><div style="font-weight:800;font-size:17px;margin-bottom:6px;color:var(--ink)">Mark as paid</div><div style="color:var(--mute);font-size:14px;line-height:1.6">Send the money first. A transaction ID is optional: if you add it, the user sees it as a receipt.</div><label style="margin-top:12px">Transaction ID (optional)</label><input id="pd_t" maxlength="60" placeholder="Leave empty if you do not want to add one" autocomplete="off"><div style="display:flex;gap:10px;margin-top:16px"><button class="o" id="pd_c" style="flex:1">Cancel</button><button class="ok" id="pd_o" style="flex:1">Mark paid</button></div></div>';
 document.body.appendChild(wrap);const done=v=>{wrap.remove();res(v)};
 wrap.onclick=e=>{if(e.target===wrap)done(null)};document.getElementById('pd_c').onclick=()=>done(null);
 document.getElementById('pd_o').onclick=()=>done(document.getElementById('pd_t').value.trim());
 setTimeout(()=>{try{document.getElementById('pd_t').focus()}catch(e){}},50)})}
async function payW(id){const n=await payDlg();if(n===null)return;await rpc('review_withdraw',{p_id:id,p_ok:true,p_note:n||null},'Marked paid')}
function ceAskReason(){return new Promise(res=>{const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(20,0,5,.6);display:flex;align-items:center;justify-content:center;padding:18px';
 o.innerHTML=`<div class="card" role="dialog" aria-modal="true" style="width:100%;max-width:420px;border:2px solid var(--bad)"><b style="color:var(--bad)">🚫 Block this user?</b><div class="hlp mute" style="margin-top:6px">The user sees a red page with the reason below every time they open the app. They cannot submit tasks, deposit or withdraw.</div><div class="hlp mute" dir="rtl" style="text-align:right;margin-top:6px">صارف جب بھی ایپ کھولے گا اسے لال صفحہ نظر آئے گا جس پر نیچے لکھی وجہ ہو گی۔</div>
<label>Reason shown to the user</label><textarea id="blk_why" maxlength="300" rows="3" placeholder="e.g. Fake proofs were uploaded. Contact support to appeal." style="width:100%"></textarea><div class="mute hlp" id="blk_cnt" style="text-align:right">0/300</div>
<div class="row" style="justify-content:flex-end;margin-top:10px"><button class="o" id="blk_c">Cancel</button><button class="no" id="blk_ok">Block</button></div></div>`;
 document.body.appendChild(o);const t=o.querySelector('#blk_why');t.focus();t.oninput=()=>{o.querySelector('#blk_cnt').textContent=t.value.length+'/300'};
 const done=v=>{o.remove();res(v)};o.querySelector('#blk_c').onclick=()=>done(null);o.querySelector('#blk_ok').onclick=()=>done(t.value.trim());o.addEventListener('keydown',e=>{if(e.key==='Escape')done(null)})})}
async function blk(u,b){
 if(b){const r=await ceAskReason();if(r===null)return;await rpc('admin_block',{p_user:u,p_block:true,p_reason:r||null},'User blocked');return}
 if(!await uiConfirm('Unblock this user?','They will be able to use the app again.','Unblock',false))return;await rpc('admin_block',{p_user:u,p_block:false,p_reason:null},'User unblocked')}
async function rejW(id){const r=prompt('Reason for rejecting this proof (the user will see it):');if(r===null)return;await rpc('review_submission',{p_id:id,p_ok:false,p_reason:r.trim()||null},'Rejected')}
function statsHtml(){const r=+((D.st.find(x=>x.key==='pkr_per_point')||{}).value||0.01),s=ST||{},owed=Math.round((s.points||0)*r),sur=Math.round((s.dep_total||0)-(s.paid_total||0)-(s.credit||0)-owed);
 return `<div class="card"><b>Dashboard</b><div class="mute">Users: <b>${s.users||0}</b> (blocked ${s.blocked||0}) · Approved tasks (24h): <b>${s.done_today||0}</b></div><div class="mute">Deposited: <b>PKR ${s.dep_total||0}</b> · Paid out: <b>PKR ${s.paid_total||0}</b></div><div class="mute">Owed to users: points <b>PKR ${owed}</b> + task credit <b>PKR ${Math.round(s.credit||0)}</b></div><div class="mute">Waiting: deposits PKR ${s.pend_dep||0} · withdrawals PKR ${s.pend_wd||0}</div><div style="margin-top:6px;font-weight:700;color:${sur<0?'var(--bad)':'var(--ok)'}">Balance after paying everyone: PKR ${sur}${sur<0?' (more is owed than deposited)':''}</div></div>`}
const _inbox=inbox;inbox=function(){return statsHtml()+ibxView(_inbox())};
function payCards(){return [['jazz','JazzCash'],['easy','Easypaisa']].map(([k,t])=>`<div class="card"><b>${t} account (shown to users when they deposit)</b><label>Number</label><input id="s_${k}n" inputmode="numeric" maxlength="11" value="${esc(sv('pay_'+k+'_number').text_value||'')}" placeholder="03XXXXXXXXX"><label>Account name</label><input id="s_${k}m" maxlength="60" value="${esc(sv('pay_'+k+'_name').text_value||'')}" placeholder="Name on your ${t} account"><div style="margin-top:8px">${B('ok','Save',`savePay2('${k}')`)}</div></div>`).join('')}
async function savePay2(k){const n=$('s_'+k+'n').value.trim(),m=$('s_'+k+'m').value.trim();for(const[key,val]of[['pay_'+k+'_number',n],['pay_'+k+'_name',m]]){const{error}=await sb.rpc('set_text_setting',{p_key:key,p_text:val});if(error){toast(error.message);return}}toast('Saved');await load()}
window.ANN={mode:'now',mins:0};
const ANN_PRE=[['now','Now',0],['m5','+5 min',5],['m10','+10 min',10],['m30','+30 min',30],['h1','+1 hour',60],['custom','Pick date & time',-1]];
function annWhen(){if(ANN.mode==='now')return null;if(ANN.mode==='custom'){const v=($('ann_dt')||{}).value;return v?new Date(v):undefined}return new Date(Date.now()+ANN.mins*60000)}
function annFmt(d){return d.toLocaleString([],{weekday:'short',day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})}
function annUi(){
 document.querySelectorAll('#annchips button').forEach(b=>b.classList.toggle('on',b.dataset.k===ANN.mode));
 const dt=$('ann_dt');if(dt)dt.style.display=ANN.mode==='custom'?'block':'none';
 const w=annWhen(),i=$('ann_when'),b=$('ann_go'),tx=$('s_an'),c=$('ann_cnt'),pv=$('ann_pv');
 if(i)i.textContent=ANN.mode==='now'?'Sent right away to every user':(w===undefined?'Pick a date and time below':'Will be sent at '+annFmt(w));
 if(b)b.textContent=ANN.mode==='now'?'📢 Send now':'⏰ Schedule';
 if(tx&&c)c.textContent=tx.value.length+' / 1000';
 if(tx&&pv)pv.textContent=tx.value.trim()||'Your message appears here';
}
function annPick(k,m){ANN.mode=k;ANN.mins=m;if(k==='custom'){const d=new Date(Date.now()+10*60000);d.setSeconds(0,0);const dt=$('ann_dt');if(dt&&!dt.value){const z=n=>String(n).padStart(2,'0');dt.value=d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())+'T'+z(d.getHours())+':'+z(d.getMinutes())}}annUi()}
function announceCard(){
 const chips=ANN_PRE.map(([k,t,m])=>`<button type="button" data-k="${k}" class="${k===ANN.mode?'on':''}" onclick="annPick('${k}',${m})">${t}</button>`).join('');
 return `<div class="card ann"><div class="ann-h"><div class="ann-ic">📢</div><div><b>Announcement <span style="font-size:11px;font-weight:600;opacity:.6">· schedule build 73</span></b><small>Shown on every user's Home and sent as a phone alert</small></div></div>
<textarea id="s_an" maxlength="1000" rows="3" placeholder="e.g. New tasks added today!" oninput="annUi()">${esc(sv('announcement').text_value||'')}</textarea>
<div class="ann-cnt" id="ann_cnt"></div>
<div class="ann-pv"><span>Preview</span><div id="ann_pv"></div></div>
<div class="ann-lbl">When to send</div>
<div class="ann-chips" id="annchips">${chips}</div>
<input type="datetime-local" id="ann_dt" style="display:none" onchange="annUi()">
<div class="ann-when" id="ann_when"></div>
<div class="ann-btns"><button class="ok" id="ann_go" onclick="annGo()">📢 Send now</button><button class="o" onclick="annClear()">Hide announcement</button></div>
<div class="ann-list" id="ann_list"></div></div>`}
function annDenied(){if(window.ROLE==='viewer'){toast('View only: this role cannot change anything');return true}if(window.ROLE==='manager'){toast('Only the owner can do this');return true}return false}
async function annGo(){
 if(annDenied())return;
 const tx=($('s_an').value||'').trim();if(!tx){toast('Write the announcement first');return}
 const w=annWhen();if(w===undefined){toast('Pick a date and time');return}
 if(w&&w.getTime()<Date.now()+20000){toast('Pick a time at least a minute from now');return}
 const ok=await uiConfirm(w?'Schedule this announcement?':'Send to all users now?',tx.slice(0,160)+(w?'\n\nWill be sent at '+annFmt(w):'\n\nEveryone gets it on Home and as a phone alert.'),w?'Schedule':'Send now');
 if(!ok)return;
 const btn=$('ann_go');if(btn){if(btn.dataset.busy)return;btn.dataset.busy='1';btn.disabled=true}
 try{
  if(!w){const{error}=await sb.rpc('set_text_setting',{p_key:'announcement',p_text:tx});if(error){toast(error.message);return}toast('Announcement sent');await load()}
  else{const{error}=await sb.rpc('schedule_announcement',{p_text:tx,p_send_at:w.toISOString()});if(error){toast(error.message);return}toast('Scheduled for '+annFmt(w));await annList()}
 }finally{const b=$('ann_go');if(b){b.disabled=false;delete b.dataset.busy}}
}
async function annClear(){
 if(annDenied())return;
 if(!await uiConfirm('Hide the announcement?','The banner disappears from every user\'s Home. No alert is sent.','Hide'))return;
 const{error}=await sb.rpc('set_text_setting',{p_key:'announcement',p_text:''});if(error){toast(error.message);return}toast('Announcement hidden');await load();
}
async function annCancel(id){
 if(annDenied())return;
 if(!await uiConfirm('Cancel this scheduled announcement?','It will not be sent.','Cancel it',true))return;
 const{error}=await sb.rpc('cancel_scheduled_announcement',{p_id:id});if(error){toast(error.message);return}toast('Cancelled');await annList();
}
async function annList(){
 const el=$('ann_list');if(!el||window.ROLE==='viewer'||window.ROLE==='manager')return;
 const{data,error}=await sb.rpc('list_scheduled_announcements');
 if(error){el.innerHTML='<div class="ann-warn">Scheduling is not set up yet. Run the latest security_fixes.sql in Supabase.</div>';return}
 const items=(data&&data.items)||[],cron=!!(data&&data.cron);
 let h='';
 if(!cron)h+='<div class="ann-warn">⚠ The auto-sender is OFF, so scheduled messages will not go out. Turn on <b>pg_cron</b> in <a href="https://supabase.com/dashboard/project/moumogjmoawzxgdpilyl/database/extensions" target="_blank" rel="noopener">Database → Extensions</a>, then run the latest security_fixes.sql again.</div>';
 if(items.length){h+='<div class="ann-lbl">Scheduled and recent</div>'+items.map(x=>{
  const t=new Date(x.status==='sent'?(x.sent_at||x.send_at):x.send_at),st=x.status==='pending'?'<span class="ann-st p">Waiting</span>':x.status==='sent'?'<span class="ann-st s">Sent</span>':'<span class="ann-st c">Cancelled</span>';
  return `<div class="ann-it"><div class="ann-it-t">${st}<span>${annFmt(t)}</span></div><div class="ann-it-b">${esc(String(x.body).slice(0,140))}</div>${x.status==='pending'?'<button class="o" onclick="annCancel('+x.id+')">Cancel</button>':''}</div>`}).join('')}
 el.innerHTML=h;
}
var _annT=0;setInterval(()=>{const t=$('s_an');if(!t)return;if(!t.dataset.i){t.dataset.i='1';annUi();annList();_annT=0}else if(++_annT>=15){_annT=0;annList()}},1000);
async function saveAnn(){annGo()}
const _sv=settingsV;settingsV=function(){return _sv().replace(/<div class="card"><label style="margin-top:0">Deposit number shown to users<\/label>.*?<\/div><\/div>/,'').replace('<h1>Settings</h1>','<h1>Settings</h1>'+payCards()+announceCard())};
const _draw=draw;
draw=function(){_draw();document.querySelectorAll('button[onclick*="review_submission"][onclick*="p_ok:false"]').forEach(b=>{const m=/p_id:(\d+)/.exec(b.getAttribute('onclick'));if(m)b.setAttribute('onclick','rejW('+m[1]+')')});document.querySelectorAll('button[onclick*="review_withdraw"][onclick*="p_ok:true"]').forEach(b=>{const m=/p_id:(\d+)/.exec(b.getAttribute('onclick'));if(m)b.setAttribute('onclick','payW('+m[1]+')')});if(window.Chat){if(tab==='msgs'&&TH)Chat.open($('chat'),TH,'admin',TR);else Chat.close()}
 const tt=$('tt');if(tab==='tasks'&&tt&&!$('lg')){const lb=tt.previousElementSibling;if(lb)lb.insertAdjacentHTML('beforebegin','<label>Task picture (app icon, game logo or video thumbnail)</label><input id="lg" type="file" accept="image/*"><label>How should people do it? (steps)</label><textarea id="st" rows="3" maxlength="800" placeholder="1. Open the link  2. Do this  3. Take a screenshot"></textarea><label>Example screenshot (optional)</label><input id="ex" type="file" accept="image/*">')}};
window.onChatSeen=async()=>{await loadX();const nb=document.querySelectorAll('#nav button')[3];if(nb)nb.textContent='Messages'+(unreadA()?' ('+unreadA()+')':'')};
setInterval(async()=>{if(!sb||document.hidden||!D.users.length)return;await loadX();const nb=document.querySelectorAll('#nav button')[3];if(nb)nb.textContent='Messages'+(unreadA()?' ('+unreadA()+')':'');if(tab==='msgs'&&!TH)draw()},15000);
async function clearChat(u){if(!await uiConfirm(u?'Delete this chat?':'Delete ALL chats?','This cannot be undone.','Delete',true))return;
 const{error}=await sb.rpc('admin_clear_chat',{p_user:u||null});if(error){toast(error.message);return}
 for(const bk of ['voice','chatmedia'])try{const b=sb.storage.from(bk),fl=u?[u]:((await b.list('',{limit:500})).data||[]).filter(f=>!f.id).map(f=>f.name);for(const f of fl){const{data:fs}=await b.list(f,{limit:500});if(fs&&fs.length)await b.remove(fs.map(x=>f+'/'+x.name))}}catch(e){}
 toast('Chat cleared');TH=null;await loadX();draw()}

/* ===== admin3 ===== */
/* Admin v3: Lucky Draw tab, user search + add/remove points, safer data loading. Load after admin2.js in admin.html */
let DR=[],DC={},EN={},OPEN=null,UR=[],UQ='',UO=null,UD={},NM={};
const UCOLS='id,name,email,points,credit_pkr,is_admin,is_blocked,block_reason,device_id,created_at,streak';
var SIB={};
function ceAgo(t){const s=Math.max(0,(Date.now()-new Date(t).getTime())/1000);if(s<60)return'just now';const m=Math.floor(s/60);if(m<60)return m+' min ago';const h=Math.floor(m/60);if(h<24)return h+(h>1?' hours':' hour')+' ago';const d=Math.floor(h/24);if(d<30)return d+(d>1?' days':' day')+' ago';const mo=Math.floor(d/30);return mo<12?mo+(mo>1?' months':' month')+' ago':Math.floor(mo/12)+' yr ago'}
async function ceSiblings(){try{const ids=[...new Set(UR.map(u=>u.device_id).filter(Boolean))];SIB={};if(!ids.length)return;const{data}=await sb.from('profiles').select('id,name,email,created_at,device_id,is_blocked,is_admin').in('device_id',ids).order('created_at',{ascending:true}).limit(400);(data||[]).forEach(x=>{(SIB[x.device_id]=SIB[x.device_id]||[]).push(x)})}catch(e){SIB={}}}
async function fetchUsers(){const s=UQ.replace(/[^\p{L}\p{N}@.\-_ ]/gu,'').trim();
 let r=sb.from('profiles').select(UCOLS).order('created_at',{ascending:false}).limit(s.length>=2?30:20);
 if(s.length>=2)r=r.or('name.ilike.%'+s+'%,email.ilike.%'+s+'%');
 const{data,error}=await r;if(error){toast(error.message);return}
 UR=data||[];UR.forEach(u=>{EM[u.id]=u.email||'';NM[u.id]=u.name});await ceSiblings()}
async function fetchDetail(id){try{
 const[l,d,w,r]=await Promise.all([sb.from('ledger').select('*').eq('user_id',id).order('id',{ascending:false}).limit(8),
  sb.from('deposits').select('amount_pkr,status').eq('user_id',id).limit(500),
  sb.from('withdrawals').select('amount_pkr,status').eq('user_id',id).limit(500),
  sb.from('profiles').select('id',{count:'exact',head:true}).eq('referred_by',id)]);
 const sum=(a,st)=>(a.data||[]).filter(x=>x.status===st).reduce((t,x)=>t+Number(x.amount_pkr),0);
 UD[id]={led:l.data||[],dep:sum(d,'approved'),wd:sum(w,'paid'),wdp:sum(w,'pending'),refs:r.count||0}}catch(e){}}
loadX=async function(){try{
 const[m,sr,bl,dw]=await Promise.all([sb.from('messages').select('*').order('id',{ascending:false}).limit(1500),sb.rpc('admin_stats'),
  sb.from('profiles').select('id').eq('is_blocked',true).limit(1000),sb.from('draws').select('*').order('id',{ascending:false}).limit(50)]);
 MG=(m.data||[]).reverse();ST=sr.data||{};BL=Object.fromEntries((bl.data||[]).map(x=>[x.id,true]));DR=dw.data||[];
 try{const c=await sb.from('draw_entries').select('draw_id').limit(5000);DC={};(c.data||[]).forEach(x=>DC[x.draw_id]=(DC[x.draw_id]||0)+1)}catch(e){}
 await fetchUsers();
 D.users.forEach(u=>{NM[u.id]=u.name});
 const need=new Set();[...D.users,...UR].forEach(u=>need.add(u.id));MG.forEach(x=>need.add(x.user_id));
 [...D.dep,...D.wd,...D.subs].forEach(x=>need.add(x.user_id));D.tasks.forEach(x=>x.owner&&need.add(x.owner));DR.forEach(d=>d.winner_id&&need.add(d.winner_id));
 const miss=[...need].filter(id=>!(id in NM)||!(id in EM));
 for(let i=0;i<miss.length;i+=100){const r=await sb.from('profiles').select('id,name,email').in('id',miss.slice(i,i+100));(r.data||[]).forEach(p=>{NM[p.id]=p.name;EM[p.id]=p.email||''})}
 need.forEach(id=>{if(!(id in D.name)&&(id in NM))D.name[id]=NM[id]});
 if(UO)await fetchDetail(UO)}catch(e){console.error(e)}};
async function userSearch(q){UQ=q===undefined?$('uq').value.trim():q;UO=null;await fetchUsers();draw()}
async function openU(id){if(UO===id){UO=null;draw();return}UO=id;await fetchDetail(id);draw()}
const pr=()=>+(sv('pkr_per_point').value)||0.01;
let ADJ=1;
function setAdj(d){ADJ=d;const p=$('adj_p'),m=$('adj_m');if(p)p.className=d>0?'ok':'o';if(m)m.className=d<0?'no':'o';
 const ap=document.querySelector('button[onclick^="applyAdj"]');if(ap){ap.className=d>0?'ok':'no';ap.textContent=d>0?'Apply':'Deduct now'}pv()}
function pv(){const raw=Math.abs(Math.trunc(+($('ap').value||0)))||0,e=$('apv');if(!e)return;
 e.textContent=raw?(ADJ>0?'Adds ':'Takes away ')+raw+' points = PKR '+(raw*pr()).toFixed(2):''}
async function applyAdj(id){const p=Math.abs(Math.trunc(+($('ap').value||0)))*ADJ,c=Math.abs(+($('ac').value||0))*ADJ,n=$('an').value.trim(),u=UR.find(x=>x.id===id);
 if(!isFinite(p)||!isFinite(c)||(p===0&&c===0)){toast('Enter points or credit');return}if(n.length<3){toast('Enter a reason');return}
 if(ADJ<0&&u&&(-p>u.points||-c>(+u.credit_pkr||0))){toast('The user only has '+u.points+' points and PKR '+u.credit_pkr+' credit');return}
 if(!await uiConfirm(ADJ>0?'Add to this user?':'Deduct from this user?',(ADJ>0?'➕ ':'➖ ')+'Withdrawable points: '+Math.abs(p)+(p?' (about PKR '+(Math.abs(p)*pr()).toFixed(2)+')':'')+'\n🧾 Task credit: PKR '+Math.abs(c)+'\nReason: '+n,ADJ>0?'Apply':'Deduct',ADJ<0))return;
 await rpc('admin_adjust',{p_user:id,p_points:p,p_pkr:c,p_note:n},ADJ>0?'Points added':'Points deducted')}
function detailV(u,d){return `<div style="margin-top:10px"><div class="mute">Deposited PKR ${d.dep} · Paid out PKR ${d.wd} · Pending PKR ${d.wdp} · Friends invited ${d.refs} · Streak ${u.streak||0}</div>
<div class="card" style="margin-top:8px"><b>Add or deduct</b><div class="adjseg" style="display:flex;gap:8px;margin-top:10px"><button id="adj_p" class="${ADJ>0?'ok':'o'}" style="flex:1" onclick="setAdj(1)">➕ Add</button><button id="adj_m" class="${ADJ<0?'no':'o'}" style="flex:1" onclick="setAdj(-1)">➖ Deduct</button></div><div class="hlp mute">Choose Add or Deduct, then type a plain number. No minus sign needed.</div><label>💰 Withdrawable points (the user CAN withdraw these)</label><input id="ap" inputmode="numeric" placeholder="e.g. 500" oninput="pv()"><div class="mute" id="apv" style="margin-top:4px"></div><div class="mute">1 PKR = ${Math.round(1/pr())} points</div><label>🧾 Task credit in PKR (only for adding tasks, CANNOT be withdrawn)</label><input id="ac" inputmode="decimal" placeholder="e.g. 100"><label>Reason (the user will see it)</label><input id="an" maxlength="100" placeholder="e.g. Contest prize"><div style="margin-top:8px">${B(ADJ>0?'ok':'no',ADJ>0?'Apply':'Deduct now',`applyAdj('${u.id}')`)}</div></div>
<div class="mute" style="margin:8px 0 4px">Recent activity</div>${d.led.map(l=>`<div class="row mute"><span>${esc(l.kind)}${l.note?' · '+esc(l.note):''}</span><span>${l.points?(l.points>0?'+':'')+l.points+' pts':''} ${Number(l.pkr)?'PKR '+l.pkr:''}</span></div>`).join('')||'<div class="mute">No activity</div>'}</div>`}
function ceSameDev(u){const g=u.device_id&&SIB[u.device_id];if(!g||g.length<2)return'';
 const first=g[0].id;
 return `<div style="margin-top:8px;padding:8px 10px;border-radius:12px;border:1px solid #e0a63a;background:rgba(224,166,58,.12)"><div style="font-weight:700;color:#e0a63a">📱 ${g.length} accounts made on this same phone</div>${g.map(x=>`<div class="row" style="margin-top:6px;font-size:13px;gap:8px"><span style="min-width:0;overflow-wrap:anywhere">${x.id===u.id?'👉 ':''}<b>${esc(x.name)}</b>${x.is_admin?' <span class="tag">admin</span>':''}${x.id===first?' <span class="tag">first</span>':''}${x.is_blocked?' <span class="tag" style="background:var(--bad);color:#fff">blocked</span>':''}<span class="mute"> · ${esc(x.email||'')} · created ${ceAgo(x.created_at)}</span></span>${x.id!==u.id&&!x.is_admin&&!x.is_blocked?B('no','Block',`blk('${x.id}',true)`):''}</div>`).join('')}</div>`}
function userCard(u){const d=UD[u.id],open=UO===u.id;
 return `<div class="card"><div class="row"><div><b>${esc(u.name)}</b> ${u.is_admin?'<span class="tag">admin</span>':''}${u.is_blocked?'<span class="tag" style="background:var(--bad);color:#fff">blocked</span>':''}<div class="mute">${esc(u.email||'')} · Joined ${new Date(u.created_at).toLocaleDateString()} (${ceAgo(u.created_at)})</div>${ceSameDev(u)}</div><div class="mute" style="text-align:right">${u.points} pts<br>Credit PKR ${u.credit_pkr}</div></div>
${u.is_blocked&&u.block_reason?`<div class="hlp mute" style="margin-top:6px;color:var(--bad)">Reason shown to user: ${esc(u.block_reason)}</div>`:''}<div style="margin-top:8px">${B('o',open?'Hide':'Details',`openU('${u.id}')`)} ${B('o','Message',`openT('${u.id}')`)} ${u.is_admin?'':u.is_blocked?B('ok','Unblock',`blk('${u.id}',false)`):B('no','Block',`blk('${u.id}',true)`)}</div>${open&&d?detailV(u,d):''}</div>`}
usersV=function(){return `<h1>Users${ST.users?' ('+ST.users+')':''}</h1><div class="card"><input id="uq" value="${esc(UQ)}" placeholder="Search by name or email" onkeydown="if(event.key==='Enter')userSearch()"><div style="margin-top:8px">${B('ok','Search','userSearch()')} ${UQ?B('o','Clear',"userSearch('')"):''}</div></div><div class="mute" style="margin:6px 0">${UQ?'Results':'Newest users'}</div>`+(UR.map(userCard).join('')||'<div class="mute">No users found</div>')};
function entriesV(d){const l=EN[d.id]||[],done=d.status==='drawn';
 return `<div style="margin-top:8px">${l.map(e=>`<div class="card row"><div><b>${esc(e.uname)}</b><div class="mute">${esc(e.uemail||'')}</div></div>${!done?B('ok','Winner',`pickW(${d.id},'${e.uid}')`):d.winner_id===e.uid?'<span class="tag">🏆 Winner</span>':''}</div>`).join('')||'<div class="mute">No entries yet</div>'}</div>`}
function drawsV(){
 return `<h1>Lucky Draw</h1><div class="card"><label style="margin-top:0">Prize name (shown to users)</label><input id="dt" placeholder="Weekend lucky draw"><label>Prize type</label><select id="dk" onchange="drKind()"><option value="pts">💰 Money prize (points)</option><option value="item">🎁 Item prize (phone, voucher... no points)</option></select><label>Prize picture (optional, wide 16:9 works best)</label><input id="di" type="file" accept="image/*"><div id="dpw"><label>Prize (points)</label><input id="dp" inputmode="numeric" placeholder="5000"></div><div id="dpn" class="mute" style="display:none;margin-top:6px">Item prize: the winner gets no points. You hand over the item yourself.</div><label>Entry cost (points, 0 = free)</label><input id="dc" inputmode="numeric" value="0"><label>Entries close at (optional)</label><input id="de" type="datetime-local"><div style="margin-top:10px">${B('ok','Create draw','createDraw()')}</div></div>`
 +(DR.map(d=>{const st=d.status==='drawn'?'Winner: '+nm(d.winner_id):d.status==='closed'?'Entries closed':'Open';const it=IT(d);
  return `<div class="card"><div class="row"><span class="gr" style="gap:8px">${it&&it.img?`<img src="${esc(it.img)}" alt="" onerror="this.style.display='none'" style="width:32px;height:32px;border-radius:9px;object-fit:cover;border:1px solid var(--gold)">`:''}<b>${esc(it?it.n:d.title)}</b></span><span class="tag">${st}</span></div><div class="mute">${d.prize_points>0?'Prize '+d.prize_points+' pts':'🎁 Item prize'} · Entry ${d.entry_cost} pts · ${DC[d.id]||0} joined${d.ends_at?' · closes '+new Date(d.ends_at).toLocaleString():''}</div><div class="row" style="margin-top:8px">${B('o',OPEN===d.id?'Hide entries':'Entries','showEntries('+d.id+')')}${d.status==='open'?B('o','Close entries','closeDraw('+d.id+')'):''}${d.status!=='drawn'?B('no','Cancel','cancelDraw('+d.id+')'):''}</div>${OPEN===d.id?entriesV(d):''}</div>`}).join('')||'<div class="mute" style="margin-top:10px">No draws yet</div>')}
function drKind(){const it=$('dk').value==='item';$('dpw').style.display=it?'none':'block';$('dpn').style.display=it?'block':'none'}
async function createDraw(){const it=$('dk')&&$('dk').value==='item',t=$('dt').value.trim(),p=it?0:+$('dp').value,c=+($('dc').value||0),e=$('de').value,f=$('di')&&$('di').files[0];
 if(t.length<3){toast('Enter a title');return}if(!it&&!(p>0)){toast('Enter the prize points');return}
 let title=t;
 if(f){const{data:{session}}=await sb.auth.getSession(),path=session.user.id+'/'+Date.now()+'.jpg',up=await sb.storage.from('logos').upload(path,await shrink(f,960,.85),{contentType:'image/jpeg'});if(up.error){toast(up.error.message);return}title=t+' | '+path}
 if(!await uiConfirm('Create this draw?',(it?'🎁 Item prize: ':'💰 Prize: ')+t+(it?'':'\n'+p+' points')+'\nEntry: '+(c>0?c+' pts':'free'),'Create'))return;
 await rpc('admin_create_draw',{p_title:title,p_prize:p,p_cost:c,p_ends:e?new Date(e).toISOString():null},'Draw created');$('di').value='';if($('dt'))$('dt').value=''}
async function showEntries(id){if(OPEN===id){OPEN=null;draw();return}
 const{data,error}=await sb.rpc('admin_draw_entries',{p_draw:id});if(error){toast(error.message);return}EN[id]=data||[];OPEN=id;draw()}
async function closeDraw(id){await rpc('admin_close_draw',{p_id:id},'Entries closed')}
async function cancelDraw(id){if(!await uiConfirm('Cancel this draw?','Entry points will be refunded to everyone.','Cancel draw',true))return;await rpc('admin_cancel_draw',{p_id:id},'Draw cancelled')}
async function pickW(id,uid){const d=DR.find(x=>x.id===id),e=(EN[id]||[]).find(x=>x.uid===uid);if(!d)return;
 if(!await uiConfirm('Confirm winner?','Give '+d.prize_points+' points to '+(e?e.uname:'this user')+'?','Send prize'))return;
 await rpc('admin_pick_winner',{p_draw:id,p_user:uid},'Winner selected, points sent')}

/* ---- VIP dashboard tiles + settings grouped like the app (Wallet, Tasks, Referral...) ---- */
statsHtml=function(){const r=+((D.st.find(x=>x.key==='pkr_per_point')||{}).value||0.01),s=ST||{},owed=Math.round((s.points||0)*r),sur=Math.round((s.dep_total||0)-(s.paid_total||0)-(s.credit||0)-owed);
 const t=(i,v,l)=>`<div class="stl"><span>${i} ${l}</span><b>${v}</b></div>`;
 return `<div class="hd" style="margin-top:28px">Dashboard</div><div class="sg">${t('👥',s.users||0,'Users')}${t('✅',s.done_today||0,'Approved today')}${t('📥','PKR '+FN(s.dep_total||0),'Deposited')}${t('📤','PKR '+FN(s.paid_total||0),'Paid out')}${t('🪙','PKR '+FN(owed),'Owed (points)')}${t('🧾','PKR '+FN(Math.round(s.credit||0)),'Owed (task credit)')}${t('⏳','PKR '+FN(s.pend_dep||0),'Deposits waiting')}${t('💸','PKR '+FN(s.pend_wd||0),'Withdrawals waiting')}<div class="stl w2 ${sur<0?'bad':'good'}"><span>${sur<0?'⚠️ More is owed than deposited':'🏦 Balance after paying everyone'}</span><b>PKR ${FN(sur)}</b></div></div>${s.blocked?`<div class="mute" style="margin-top:6px">Blocked users: ${s.blocked}</div>`:''}`};
let SO={};
function grp(k,ic,cl,title,sub,body){const o=SO[k]===undefined?k==='wallet':SO[k];
 return `<details class="grp" ${o?'open':''} ontoggle="SO['${k}']=this.open"><summary><span class="ic ${cl}">${ic}</span><div><div class="sec">${title}</div><div class="mute hlp">${sub}</div></div></summary><div class="gb">${body}</div></details>`}
const numC=k=>`<div class="card"><label style="margin-top:0">${NUM[k]}</label><div class="row" style="flex-wrap:nowrap"><input id="s_${k}" inputmode="decimal" value="${esc(sv(k).value)}">${B('ok','Save',`saveS('${k}')`)}</div></div>`;
settingsV=function(){return `<h1>Settings</h1>`
 +grp('wallet','👛','c0','Wallet &amp; withdrawals','Point value, minimum withdrawal, minimum deposit',['pkr_per_point','min_withdraw_points','min_deposit','wd_max_per_day','wd_max_pkr_day'].map(numC).join(''))
 +grp('tasks','📋','c1','Tasks','Fee taken from tasks that users create',['fee_percent','min_task_price','min_task_slots'].map(numC).join(''))
 +grp('referral','🤝','c2','Referral','Commission and first-task bonus for inviting friends',['referral_percent','referral_first_bonus'].map(numC).join(''))
 +grp('bonus','🎁','c3','Daily bonus','Points users get for the daily claim',numC('daily_bonus'))
 +grp('pay','💳','c0','Payment accounts','Numbers shown to users when they deposit',payCards())
 +grp('news','📢','c1','Announcement &amp; support','Home announcement and support hours',announceCard()+`<div class="card"><label style="margin-top:0">Support hours shown to users</label><input id="s_sh" value="${esc(sv('support_hours').text_value||'')}" placeholder="Daily 6 PM to 10 PM"><div style="margin-top:8px">${B('ok','Save','saveSH()')}</div></div>`)
};
const _d3=draw;
draw=function(){const mine=tab==='draws';if(mine)tab='inbox';_d3();if(mine){tab='draws';$('app').innerHTML=drawsV()}
 const n=$('nav');if(n){if(mine)n.querySelectorAll('button.on').forEach(b=>b.classList.remove('on'));n.insertAdjacentHTML('beforeend',`<button class="${mine?'on':''}" onclick="tab='draws';draw();scrollTo(0,0)">Draw</button>`)}};

/* ===== admin4 ===== */
/* Admin: Auto cleanup settings (how many days to keep notifications and chat) + Clean now. Load after admin3.js in admin.html */
Object.assign(NUM,{notif_keep_days:'Delete notifications older than (days)',chat_keep_days:'Delete chat messages older than (days)'});
const _sv4=settingsV;
settingsV=function(){
 const g=grp('clean','🧹','c2','Auto cleanup','Keeps the app tidy: old notifications and chat messages are removed',numC('notif_keep_days')+numC('chat_keep_days')+`<div class="card"><div class="hlp mute">Cleanup runs by itself. You can also run it now.</div><div style="margin-top:8px">${B('o','Clean now','cleanNow()')}</div></div>`);
 const m='<div class="card"><button class="o" onclick="sb.auth.signOut()',h=_sv4();return h.includes(m)?h.replace(m,g+m):h+g};
async function cleanNow(){const{data,error}=await sb.rpc('cleanup_old',{p_force:true});if(error){toast(error.message);return}toast('Cleaned: '+(data||0)+' old items removed')}
setTimeout(()=>{try{sb.rpc('cleanup_old')}catch(e){}},5000);
/* New-activity badges: red number on each tab, count in the browser tab title, and a toast when something new arrives */
(function(){
 const st=document.createElement('style');
 st.textContent='nav button{position:relative}.nbg{position:absolute;top:0;right:calc(50% - 24px);min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:#e0475b;color:#fff;font:700 11px/18px sans-serif;font-style:normal;text-align:center;box-shadow:0 0 0 2px var(--card)}';
 document.head.appendChild(st);
 let prev=-1;const _d4=draw;
 draw=function(){_d4();const nav=document.getElementById('nav');if(!nav)return;let total=0;
  nav.querySelectorAll('button').forEach(b=>{const m=b.textContent.match(/\((\d+)\)/);
   if(m){total+=+m[1];b.innerHTML=b.innerHTML.replace(/\s*\(\d+\)/,'');b.insertAdjacentHTML('beforeend','<i class="nbg">'+m[1]+'</i>')}});
  document.title=(total?'('+total+') ':'')+'CrownEarn Admin';
  if(prev>=0&&total>prev&&typeof toast==='function')toast('🔔 New activity: '+(total-prev)+' new');
  prev=total};
})();

/* ===== Choose which paid withdrawals are shown to visitors ===== */
const _announceCard=announceCard;
announceCard=function(){return _announceCard()+`<div class="card"><label style="margin-top:0">Payouts shown on the login page (tap to show or hide)</label><div id="pubp" class="mute">Loading...</div></div>`};
async function loadPub(){const e=$('pubp');if(!e)return;const{data,error}=await sb.from('withdrawals').select('id,amount_pkr,method,show_public,user_id').eq('status','paid').order('id',{ascending:false}).limit(20);
 if(error){e.textContent=error.message;return}
 e.innerHTML=(data||[]).map(w=>`<div class="row" style="margin-top:6px"><span>PKR ${esc(w.amount_pkr)} · ${esc(w.method)} · ${nm(w.user_id)}</span>${B(w.show_public?'ok':'o',w.show_public?'Shown':'Hidden',`setPub(${w.id},${!w.show_public})`)}</div>`).join('')||'No paid withdrawals yet.'}
async function setPub(id,v){const{error}=await sb.rpc('admin_set_public',{p_id:id,p_show:v});if(error){toast(error.message);return}await loadPub()}
{const _d2=draw;draw=function(){_d2.apply(this,arguments);setTimeout(loadPub,0)}}

/* ===== CrownEarn v21 admin: Website design (logos, buttons, colours, texts) + Withdrawal options ===== */
const FN=n=>{const x=+n;return isFinite(x)?x.toLocaleString('en-US',{maximumFractionDigits:2}):n};
const ceUrl=v=>{v=String(v||'').trim();if(!v)return '';if(/^https:\/\//.test(v))return v;if(v.includes('/'))return sb.storage.from('logos').getPublicUrl(v).data.publicUrl;return /^[\w.-]+\.(png|jpe?g|webp|svg)$/i.test(v)?v:''};
const ceBi=(en,ur)=>`<b>${en}</b>`;
const ceJson=(k,d)=>{try{const v=JSON.parse(sv(k).text_value||'');return v===null||v===undefined?d:v}catch(e){return d}};
const cePng=async(f,mx)=>{const b=await createImageBitmap(f),s=Math.min(1,mx/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*s);c.height=Math.round(b.height*s);c.getContext('2d').drawImage(b,0,0,c.width,c.height);return new Promise(r=>c.toBlob(r,'image/png'))};
const CE_SLOTS=[['main','Main logo','مین لوگو','Home screen, profile and pop-ups','ہوم اسکرین، پروفائل اور پاپ اپ'],['login','Login page logo','لاگ اِن صفحے کا لوگو','Shown before sign in','لاگ اِن سے پہلے نظر آتا ہے'],['loading','Loading screen logo','لوڈنگ اسکرین کا لوگو','Shown while the app opens','ایپ کھلتے وقت نظر آتا ہے'],['admin','Admin panel logo','ایڈمن پینل کا لوگو','Top of this admin panel','اس ایڈمن پینل کے اوپر']];
function ceLogoCard(s){const k=s[0],v=sv('logo_'+k).text_value||'',u=ceUrl(v);
 return `<div class="card"><div class="lgs">${u?`<img class="pv" src="${esc(u)}" alt="">`:'<div class="none">—</div>'}<div style="flex:1;min-width:150px">${ceBi(s[1],'')}<div class="mute hlp">${s[3]}</div><div class="mute hlp" dir="rtl" style="text-align:right">${s[4]}</div></div></div><input id="lf_${k}" type="file" accept="image/*" style="margin-top:10px"><div class="row" style="margin-top:8px;justify-content:flex-start">${B('ok','Upload',`ceUpLogo('${k}')`)}${B('o','Use app icon',`ceSetLogo('${k}','icon-192.png')`)}${v?B('no','Remove',`ceSetLogo('${k}','')`):''}</div></div>`}
async function ceSetLogo(k,v){await rpc('set_text_setting',{p_key:'logo_'+k,p_text:v},'Saved')}
async function ceUpLogo(k){const f=($('lf_'+k)||{}).files&&$('lf_'+k).files[0];if(!f){toast('Choose a picture first');return}
 try{const{data:{session}}=await sb.auth.getSession(),path=session.user.id+'/logo_'+k+'_'+Date.now()+'.png',up=await sb.storage.from('logos').upload(path,await cePng(f,512),{contentType:'image/png'});if(up.error){toast(up.error.message);return}await ceSetLogo(k,path)}catch(e){toast(e.message||'Upload failed')}}
function ceUi(){const u=ceJson('ui_config',{});return u&&typeof u==='object'?u:{}}
function ceTxRow(f,t){return `<div class="wrow"><input placeholder="Old text" value="${esc(f||'')}" maxlength="80"><input placeholder="New text" value="${esc(t||'')}" maxlength="80"><button class="no" onclick="this.parentNode.remove()">✕</button></div>`}
function ceDesignCard(){const u=ceUi(),sel=(v,o)=>o.map(x=>`<option value="${x[0]}" ${v===x[0]?'selected':''}>${x[1]}</option>`).join(''),cc=!!(u.c1||u.c2||u.c3);
 return `<div class="card"><label style="margin-top:0">${ceBi('Button size','بٹن کا سائز')}</label><select id="ui_s">${sel(u.s||'m',[['s','Small'],['m','Medium'],['l','Large']])}</select>
<label>${ceBi('Button corners (roundness)','بٹن کے کونے (گولائی)')}</label><input id="ui_r" type="range" min="4" max="32" value="${+u.r||14}">
<label>${ceBi('Button style','بٹن کا انداز')}</label><select id="ui_st">${sel(u.st||'g',[['g','Gradient'],['s','Solid colour'],['o','Outline']])}</select>
<label style="display:flex;align-items:center;gap:8px"><input id="ui_cc" type="checkbox" style="width:auto" ${cc?'checked':''}><span>${ceBi('Change colours','رنگ بدلیں')}</span></label>
<div class="row" style="justify-content:flex-start;gap:14px;margin-top:6px"><label style="margin:0">Main<br><input id="ui_c1" type="color" value="${u.c1||'#5b8dff'}" style="width:64px;padding:2px"></label><label style="margin:0">Second<br><input id="ui_c2" type="color" value="${u.c2||'#8a5cff'}" style="width:64px;padding:2px"></label><label style="margin:0">Gold<br><input id="ui_c3" type="color" value="${u.c3||'#f3c969'}" style="width:64px;padding:2px"></label></div>
<div class="hlp mute" style="margin-top:10px">${'Change any word you see in the app: write the old text exactly, then the new text.'}</div><div class="hlp mute" dir="rtl" style="text-align:right">ایپ میں نظر آنے والا کوئی بھی لفظ بدلیں: پرانی تحریر ہو بہو لکھیں، پھر نئی تحریر۔</div>
<div id="ui_tx">${(Array.isArray(u.tx)?u.tx:[]).map(x=>ceTxRow(x.f,x.t)).join('')}</div>
<div class="row" style="justify-content:flex-start;margin-top:10px">${B('o','+ Add text','ceAddTx()')}${B('ok','Save design','ceSaveUi()')}${B('no','Reset','ceResetUi()')}</div></div>`}
function ceAddTx(){$('ui_tx').insertAdjacentHTML('beforeend',ceTxRow('',''))}
function ceCollectUi(){const u={s:$('ui_s').value,r:+$('ui_r').value,st:$('ui_st').value};if(ceUi().th)u.th=ceUi().th;if($('ui_cc').checked){u.c1=$('ui_c1').value;u.c2=$('ui_c2').value;u.c3=$('ui_c3').value}
 const tx=[...document.querySelectorAll('#ui_tx .wrow')].map(r=>({f:r.children[0].value.trim(),t:r.children[1].value.trim()})).filter(x=>x.f&&x.t);if(tx.length)u.tx=tx;return u}
async function ceSaveUi(){const j=JSON.stringify(ceCollectUi());if(j.length>3900){toast('Too long, remove some texts');return}await rpc('set_text_setting',{p_key:'ui_config',p_text:j},'Saved. Users see it after refresh')}
async function ceResetUi(){if(!await uiConfirm('Reset design?','Buttons, colours and texts return to the chosen theme look. Logos and the chosen theme stay.','Reset',true))return;await rpc('set_text_setting',{p_key:'ui_config',p_text:JSON.stringify(ceUi().th?{th:ceUi().th}:{})},'Reset')}
/* withdrawal options */
function ceWdRow(a,f){return `<div class="wrow"><input inputmode="decimal" placeholder="Amount PKR" value="${esc(a??'')}"><input inputmode="decimal" placeholder="Fee PKR" value="${esc(f??'')}"><button class="no" onclick="this.parentNode.remove()">✕</button></div>`}
function ceTiersCard(){let t=ceJson('wd_tiers',[]);if(!Array.isArray(t))t=[];
 return `<div class="card"><div class="hlp">The user picks one box. They <b>receive the Amount</b>; <b>Amount + Fee</b> is taken from their earnings. Example: 50 with fee 10 → user gets PKR 50 and PKR 60 leaves their balance. Fee 0 = no fee.</div><div class="hlp mute" dir="rtl" style="text-align:right;margin-top:6px">صارف ایک خانہ چنتا ہے۔ اسے <b>رقم</b> ملتی ہے اور اس کی کمائی سے <b>رقم + فیس</b> کٹتی ہے۔ مثال: 50 پر فیس 10 ہو تو صارف کو 50 روپے ملیں گے اور اس کے بیلنس سے 60 کٹیں گے۔ فیس 0 یعنی کوئی فیس نہیں۔</div>
<div class="row" style="margin-top:10px"><span class="mute">Amount PKR</span><span class="mute">Fee PKR</span></div><div id="wd_rows">${t.map(x=>ceWdRow(x.a,x.f||0)).join('')}</div>
<div class="row" style="justify-content:flex-start;margin-top:10px">${B('o','+ Add box','ceAddWd()')}${B('ok','Save','ceSaveWd()')}</div>
<label>Payout time shown to users, e.g. "Paid in 3 to 5 days"</label><div class="row" style="flex-wrap:nowrap"><input id="wd_eta" maxlength="90" value="${esc(sv('wd_eta').text_value||'')}" placeholder="Paid in 3 to 5 days">${B('ok','Save','ceSaveEta()')}</div><div class="hlp mute" style="margin-top:8px">If there are no boxes, users withdraw all their points, with the minimum from the Wallet settings.</div></div>`}
async function ceSaveEta(){await rpc('set_text_setting',{p_key:'wd_eta',p_text:$('wd_eta').value.trim()},'Saved')}
function ceAddWd(){$('wd_rows').insertAdjacentHTML('beforeend',ceWdRow('',0))}
async function ceSaveWd(){const rows=[...document.querySelectorAll('#wd_rows .wrow')].map(r=>({a:+r.children[0].value,f:+r.children[1].value||0})).filter(x=>x.a>0);
 if(rows.some(x=>x.f<0)){toast('Fee cannot be negative');return}
 const seen={},list=rows.filter(x=>seen[x.a]?false:(seen[x.a]=1)).sort((a,b)=>a.a-b.a);
 if(!list.length&&!await uiConfirm('No boxes?','Users will withdraw all their points again, without a fee.','Save',true))return;
 await rpc('set_text_setting',{p_key:'wd_tiers',p_text:JSON.stringify(list)},'Saved')}
/* website themes: tap a theme and the whole site changes */
function ceThemeCard(){const cur=ceUi().th||'aurora',T=window.CE_THEMES||[];
 if(!T.length)return '<div class="card mute">themes.js not loaded</div>';
 return `<div class="card hlp"><div>Pick a full design. The whole website changes, not just colours: menu position, cards, buttons, logo shape and fonts. To ask me for a change, just say the number, for example "Theme 3".</div><div class="hlp mute" dir="rtl" style="text-align:right;margin-top:6px">ایک مکمل ڈیزائن چنیں۔ پوری ویب سائٹ بدلتی ہے، صرف رنگ نہیں: مینو کی جگہ، کارڈ، بٹن، لوگو کی شکل اور فونٹ۔ مجھ سے تبدیلی کروانی ہو تو بس نمبر بتائیں، مثلاً "تھیم 3"۔</div></div>`
 +T.map(t=>{const on=t.id===cur;return `<div class="card" onclick="ceSetTheme('${t.id}')" style="cursor:pointer;padding:12px;border:2px solid ${on?'var(--gold)':'var(--line)'}"><div class="row" style="flex-wrap:nowrap;gap:12px;align-items:flex-start"><div role="img" aria-label="${t.n}" style="flex:none;width:92px;aspect-ratio:195/422;border-radius:14px;border:2px solid ${t.sw[0]};background-image:url(themes.jpg?v=1),linear-gradient(135deg,${t.sw[0]},${t.sw[1]});background-size:1000% 100%,100% 100%;background-position:${(t.n-1)*100/9}% 0,0 0;background-repeat:no-repeat"></div><div style="flex:1;min-width:0"><div style="font-size:20px;font-weight:800;color:var(--gold)">Theme ${t.n}</div><b>${esc(t.en)}</b><div class="mute hlp" style="margin-top:4px">${esc(t.de)}</div><div class="mute hlp" dir="rtl" style="text-align:right">${esc(t.du)}</div><div style="margin-top:8px;font-weight:800;color:${on?'#22c55e':'var(--mute)'}">${on?'✓ Active':''}</div></div></div></div>`}).join('')}
async function ceSetTheme(id){const u=ceUi();u.th=id;await rpc('set_text_setting',{p_key:'ui_config',p_text:JSON.stringify(u)},'Theme saved. Users see it after refresh')}
function ceAdminTheme(){try{let e=document.getElementById('ce-theme-adm');if(!e){e=document.createElement('style');e.id='ce-theme-adm';document.head.appendChild(e)}e.textContent='';}catch(x){}}
function ceEditorCard(){return `<div class="card"><div class="hlp">Open your real app in editor mode. Tap any button to <b>rename</b> it, <b>hide</b> it, or move it <b>earlier / later</b>. Press Save and everyone sees the change.</div><div class="hlp mute" dir="rtl" style="text-align:right;margin-top:6px">آپ کی اصل ایپ ایڈیٹر موڈ میں کھلے گی۔ کسی بھی بٹن کو دبائیں، اس کا <b>نام بدلیں</b>، اسے <b>ہٹائیں</b> یا <b>آگے پیچھے</b> کریں۔ پھر "محفوظ" دبائیں تو سب کو یہی نظر آئے گا۔</div><div class="row" style="justify-content:flex-start;margin-top:10px"><a class="b" href="index.html?edit=1">✏️ Open editor</a>${B('no','Reset all edits','ceResetLay()')}</div></div>`}
async function ceResetLay(){if(!await uiConfirm('Reset all edits?','All renamed, hidden and moved buttons go back to the original.','Reset',true))return;await rpc('set_text_setting',{p_key:'ui_layout',p_text:'{}'},'Reset')}
if(SO.editor===undefined)SO.editor=true;
const _sv5=settingsV;
settingsV=function(){const g=grp('gpages','📖','c2','Instruction pages','Pages shown after login',ceGuideCard())+grp('editor','✏️','c1','Website editor','Rename, hide and move buttons in the real app',ceEditorCard())+grp('theme','🖌️','c2','Website theme','Pick a full look for the whole site',ceThemeCard())+grp('design','🎨','c1','Website design','Logos, buttons, colours, texts',CE_SLOTS.map(ceLogoCard).join('')+ceDesignCard())
 +grp('wdopt','💸','c0','Withdrawal options','Amounts and fees users can pick',ceTiersCard());
 const m='<div class="card"><button class="o" onclick="sb.auth.signOut()',h=_sv5();return h.includes(m)?h.replace(m,g+m):h+g};
function ceAdminLogo(){try{const u=ceUrl(sv('logo_admin').text_value||''),i=document.querySelector('.ah img');if(i){if(u){i.style.display='';i.src=u}}}catch(e){}}
{const _d6=draw;draw=function(){_d6.apply(this,arguments);ceAdminLogo();ceAdminTheme()}}

/* ===== Missions: reward, time limit and several conditions, all controlled here ===== */
var CEM=null,CEMF=null;
const CEM_T={tasks:'Tasks completed',friends:'Friends invited',active_friends:'Friends who finished a task',streak:'Daily login streak (days)',earn_points:'Points earned from tasks'};
function ceMDur(m){if(!m)return'';if(m%1440===0)return m/1440+' day'+(m/1440>1?'s':'');if(m%60===0)return m/60+' hour'+(m/60>1?'s':'');return m+' min'}
function ceMNew(){return{id:'',title:'',title_ur:'',icon:'🎯',reward_points:100,wv:'',wu:'1440',start_mode:'first_action',repeatable:false,active:true,rules:[{type:'tasks',target:5}]}}
function ceMFromRow(m){let wv='',wu='1440';const w=m.window_minutes;if(w){if(w%1440===0){wv=w/1440;wu='1440'}else if(w%60===0){wv=w/60;wu='60'}else{wv=w;wu='1'}}
 return{id:m.id,title:m.title,title_ur:m.title_ur||'',icon:m.icon||'🎯',reward_points:m.reward_points,wv,wu,start_mode:m.start_mode,repeatable:!!m.repeatable,active:!!m.active,rules:(m.rules||[]).map(r=>({type:r.type,target:r.target}))}}
function ceMRead(){if(!CEMF||!$('cem_t'))return;const f=CEMF;f.title=$('cem_t').value;f.title_ur=$('cem_u').value;f.icon=$('cem_i').value;f.reward_points=$('cem_r').value;f.wv=$('cem_wv').value;f.wu=$('cem_wu').value;f.start_mode=$('cem_sm').value;f.repeatable=$('cem_rp').checked;f.active=$('cem_ac').checked;
 f.rules=[...document.querySelectorAll('#cem_rules .wrow')].map(r=>({type:r.children[0].value,target:r.children[1].value}))}
function ceMRuleRow(r){return `<div class="wrow"><select>${Object.keys(CEM_T).map(k=>`<option value="${k}" ${r.type===k?'selected':''}>${CEM_T[k]}</option>`).join('')}</select><input inputmode="numeric" aria-label="Target number" placeholder="Target number, e.g. 5" value="${esc(r.target??'')}"><button class="no" aria-label="Remove condition" onclick="ceMDelRule(this)">✕</button></div>`}
function ceMForm(){const f=CEMF;return `<div class="card" id="cem_form" style="border:2px solid var(--gold)"><b>${f.id?'Edit mission':'New mission'}</b>
<label>Mission name</label><input id="cem_t" maxlength="80" value="${esc(f.title)}" placeholder="e.g. Make 5 friends in 5 days">
<label>Name in Urdu (optional)</label><input id="cem_u" maxlength="80" dir="rtl" value="${esc(f.title_ur)}" placeholder="اردو نام">
<div class="row" style="flex-wrap:nowrap;gap:8px"><div style="flex:1"><label>Icon</label><input id="cem_i" maxlength="4" value="${esc(f.icon)}"></div><div style="flex:2"><label>Reward (points)</label><input id="cem_r" inputmode="numeric" value="${esc(f.reward_points)}"></div></div>
<label>Time limit (leave empty for no limit)</label><div class="row" style="flex-wrap:nowrap;gap:8px"><input id="cem_wv" inputmode="numeric" placeholder="e.g. 5" value="${esc(f.wv)}"><select id="cem_wu"><option value="1" ${f.wu==='1'?'selected':''}>Minutes</option><option value="60" ${f.wu==='60'?'selected':''}>Hours</option><option value="1440" ${f.wu==='1440'?'selected':''}>Days</option></select></div>
<label>When does the timer start?</label><select id="cem_sm"><option value="first_action" ${f.start_mode==='first_action'?'selected':''}>When the user does the first action</option><option value="tap" ${f.start_mode==='tap'?'selected':''}>When the user taps Start</option></select>
<label>Conditions (the user must finish all of them)</label><div id="cem_rules">${f.rules.map(ceMRuleRow).join('')}</div>
<div class="row" style="justify-content:flex-start;margin-top:8px">${B('o','+ Add condition','ceMAddRule()')}</div>
<label style="display:flex;gap:8px;align-items:center;margin-top:10px"><input id="cem_rp" type="checkbox" style="width:auto" ${f.repeatable?'checked':''}> Users can repeat it after finishing</label>
<label style="display:flex;gap:8px;align-items:center"><input id="cem_ac" type="checkbox" style="width:auto" ${f.active?'checked':''}> Active (visible to users)</label>
<div class="row" style="justify-content:flex-start;margin-top:12px">${B('ok','Save mission','ceMSave()')}${B('o','Cancel','ceMCancel()')}</div></div>`}
function ceMissionsCard(){
 const help=`<div class="card hlp"><div>Missions show on the user Home screen. You choose the reward, the time limit and one or more conditions. The reward is paid once when every condition is done inside the time limit. Friend bonus is separate.</div><div class="hlp mute" dir="rtl" style="text-align:right;margin-top:6px">مشنز صارف کی ہوم اسکرین پر نظر آتے ہیں۔ انعام، وقت کی حد اور ایک یا زیادہ شرطیں آپ طے کرتے ہیں۔ جب وقت کے اندر ساری شرطیں پوری ہوں تو انعام ایک بار ملتا ہے۔ دوستوں کا بونس الگ ہے۔</div></div>`;
 if(CEM===null)return help+'<div class="card mute">Loading missions…</div>';
 const list=CEM.map(m=>`<div class="card" style="${m.active?'':'opacity:.6'}"><div class="row"><b>${esc(m.icon)} ${esc(m.title)}</b><span class="tag">${m.reward_points} pts</span></div>
<div class="mute" style="margin-top:4px;font-size:13px;line-height:1.6">${(m.rules||[]).map(r=>esc(CEM_T[r.type]||r.type)+': '+r.target).join(' · ')}<br>${m.window_minutes?'Time limit: '+ceMDur(m.window_minutes)+(m.start_mode==='tap'?' (starts on Start)':' (starts on first action)'):'No time limit'}${m.repeatable?' · repeatable':''}<br>Running ${m.running} · Finished ${m.done} · Expired ${m.expired}</div>
<div class="row" style="justify-content:flex-start;margin-top:8px">${B('o','Edit mission','ceMEdit('+m.id+')')}${B('o',m.active?'Hide mission':'Show mission','ceMToggle('+m.id+')')}${B('no','Delete mission','ceMDel('+m.id+')')}</div></div>`).join('')||'<div class="card mute">No missions yet.</div>';
 return help+list+(CEMF?ceMForm():`<div class="row" style="justify-content:flex-start;margin-top:8px">${B('ok','+ New mission','ceMNewForm()')}</div>`)}
async function ceMLoad(){try{const r=await sb.rpc('admin_list_missions');CEM=r.error?[]:(r.data||[])}catch(e){CEM=[]}}
function ceMRedraw(){try{draw()}catch(e){}}
function ceMNewForm(){CEMF=ceMNew();ceMRedraw();setTimeout(()=>{const e=$('cem_form');if(e)e.scrollIntoView({block:'center'})},50)}
function ceMEdit(id){const m=(CEM||[]).find(x=>x.id==id);if(!m)return;CEMF=ceMFromRow(m);ceMRedraw();setTimeout(()=>{const e=$('cem_form');if(e)e.scrollIntoView({block:'center'})},50)}
function ceMCancel(){CEMF=null;ceMRedraw()}
function ceMAddRule(){ceMRead();if(CEMF.rules.length>=5){toast('At most 5 conditions');return}const used=CEMF.rules.map(r=>r.type),nx=Object.keys(CEM_T).find(k=>!used.includes(k));if(!nx){toast('Every condition type is already used');return}CEMF.rules.push({type:nx,target:1});ceMRedraw()}
function ceMDelRule(b){ceMRead();const i=[...document.querySelectorAll('#cem_rules .wrow')].indexOf(b.parentNode);if(i>=0)CEMF.rules.splice(i,1);ceMRedraw()}
async function ceMSave(){ceMRead();const f=CEMF;
 if(f.title.trim().length<3){toast('Enter a mission name');return}
 if(!f.rules.length){toast('Add at least one condition');return}
 const types=f.rules.map(r=>r.type);if(new Set(types).size!==types.length){toast('Each condition can be used once');return}
 if(f.rules.some(r=>!(+r.target>=1)||+r.target>100000||Math.floor(+r.target)!==+r.target)){toast('Every target must be a whole number of 1 or more');return}
 const rw=Math.floor(+f.reward_points);if(!(rw>=0)||rw>1000000||String(f.reward_points).trim()===''){toast('Reward must be 0 or more');return}
 let win=null;if(String(f.wv).trim()!==''){const v=Math.floor(+f.wv);if(!(v>=1)){toast('Time limit must be 1 or more');return}win=v*(+f.wu);if(win>525600){toast('Time limit is too long (max 365 days)');return}}
 const body={id:f.id||null,title:f.title.trim(),title_ur:f.title_ur.trim(),icon:f.icon.trim()||'🎯',reward_points:rw,window_minutes:win,start_mode:win?f.start_mode:'first_action',repeatable:f.repeatable,active:f.active,rules:f.rules.map(r=>({type:r.type,target:Math.floor(+r.target)}))};
 if(window.ROLE==='viewer'){toast('View only: this role cannot change anything');return}
 if(window.ROLE==='manager'){toast('Only the owner can do this');return}
 try{const{error}=await sb.rpc('admin_save_mission',{p:body});if(error){toast(error.message);return}}catch(e){toast('Network error. Try again');return}
 CEMF=null;toast('Mission saved');await ceMLoad();ceMRedraw()}
async function ceMToggle(id){const m=(CEM||[]).find(x=>x.id==id);if(!m)return;if(window.ROLE!=='owner'){toast(window.ROLE==='viewer'?'View only: this role cannot change anything':'Only the owner can do this');return}
 const f=ceMFromRow(m);try{const{error}=await sb.rpc('admin_save_mission',{p:{id:m.id,title:f.title,title_ur:f.title_ur,icon:f.icon,reward_points:m.reward_points,window_minutes:m.window_minutes,start_mode:m.start_mode,repeatable:m.repeatable,active:!m.active,rules:m.rules}});if(error){toast(error.message);return}}catch(e){toast('Network error. Try again');return}
 toast(m.active?'Hidden from users':'Visible to users');await ceMLoad();ceMRedraw()}
async function ceMDel(id){const m=(CEM||[]).find(x=>x.id==id);if(!m)return;if(window.ROLE!=='owner'){toast(window.ROLE==='viewer'?'View only: this role cannot change anything':'Only the owner can do this');return}
 if(!await uiConfirm('Delete this mission?','"'+m.title+'" and every user progress on it will be removed. Rewards already paid stay.','Delete',true))return;
 try{const{error}=await sb.rpc('admin_delete_mission',{p_id:id});if(error){toast(error.message);return}}catch(e){toast('Network error. Try again');return}
 toast('Mission deleted');await ceMLoad();ceMRedraw()}
if(SO.missions===undefined)SO.missions=false;
{const _sv7=settingsV;settingsV=function(){const h=_sv7();if(CEM===null)ceMLoad().then(()=>{if(tab==='settings')ceMRedraw()});
 const g=grp('missions','🎯','c3','Missions','Rewards, time limits and conditions for user missions',ceMissionsCard());const m='<div class="card"><button class="o" onclick="sb.auth.signOut()';return h.includes(m)?h.replace(m,g+m):h+g}}

/* ===== Help switch: shows how to use every button, in Urdu, under the button ===== */
const CE_HELP={
 'move up':'یہ صفحہ ایک درجہ اوپر لے جائیں۔',
 'move down':'یہ صفحہ ایک درجہ نیچے لے جائیں۔',
 'now':'اعلان فوراً سب صارفین کو بھیجا جائے گا۔',
 '+5 min':'اعلان 5 منٹ بعد خود بخود بھیجا جائے گا۔ ٹیسٹ کے لیے مفید ہے۔',
 '+10 min':'اعلان 10 منٹ بعد خود بخود بھیجا جائے گا۔',
 '+30 min':'اعلان آدھے گھنٹے بعد خود بخود بھیجا جائے گا۔',
 '+1 hour':'اعلان ایک گھنٹے بعد خود بخود بھیجا جائے گا۔',
 'pick date & time':'اپنی مرضی کی تاریخ اور وقت چنیں، اعلان اسی وقت بھیجا جائے گا۔',
 'preview':'اعلان صارف کو کیسا دکھے گا، اس کی جھلک۔',
 'send now':'اعلان لکھ کر بھیجیں۔ منتخب وقت کے مطابق فوراً یا مقررہ وقت پر جائے گا۔',
 'schedule':'اعلان مقررہ وقت پر بھیجنے کے لیے محفوظ کریں۔ بھیجنے سے پہلے اسے منسوخ کر سکتے ہیں۔',
 'refresh':'تازہ ترین ڈیٹا دوبارہ لوڈ کرتا ہے۔',
 'message':'اس صارف کے ساتھ چیٹ کھولتا ہے۔',
 'approve':'ثبوت یا ڈپازٹ درست ہو تو منظور کریں۔ صارف کو اس کے پوائنٹس یا رقم مل جاتی ہے۔',
 'reject and refund':'ودڈرا کی درخواست مسترد کریں۔ صارف کے پوائنٹس اسے واپس مل جاتے ہیں۔',
 'reject':'ثبوت یا ڈپازٹ غلط ہو تو مسترد کریں۔ وجہ لکھ سکتے ہیں۔',
 'mark paid':'رقم صارف کو بھیجنے کے بعد اس کو "ادا شدہ" کریں۔ ٹرانزیکشن آئی ڈی لکھ سکتے ہیں۔',
 'publish task':'ٹاسک منظور کر کے صارفین کو دکھانا شروع کریں۔',
 'close task':'ٹاسک بند کریں تاکہ مزید لوگ اسے نہ کر سکیں۔',
 'save mode':'چنا ہوا موڈ محفوظ کریں۔',
 'save pictures':'چنی ہوئی تصویریں محفوظ کریں۔',
 'save design':'بٹن کا سائز، گولائی، رنگ اور الفاظ سب کے لیے محفوظ کریں۔',
 'save':'اوپر کے خانوں میں جو تبدیلی کی ہے اسے محفوظ کریں۔',
 'clear all chats':'سب صارفین کی ساری چیٹ اور فائلیں مٹا دیتا ہے۔ واپس نہیں آتیں۔',
 'clear chat':'اس صارف کی ساری چیٹ اور تصویریں/ویڈیوز مٹا دیتا ہے۔',
 'clear':'تلاش کا خانہ خالی کریں۔',
 'back':'پچھلی فہرست پر واپس جائیں۔',
 'edit mission':'اس مشن کا نام، انعام، وقت اور شرطیں بدلیں۔',
 'hide mission':'مشن صارفین سے چھپا دیں۔ ڈیٹا ختم نہیں ہوتا۔',
 'show mission':'مشن دوبارہ صارفین کو دکھائیں۔',
 'delete mission':'مشن اور اس کی صارفین کی پیش رفت مٹا دیں۔ پہلے سے دیے گئے انعام واپس نہیں ہوتے۔',
 '+ new mission':'نیا مشن بنائیں: نام، انعام، وقت کی حد اور شرطیں لکھیں۔',
 '+ add condition':'مشن میں ایک اور شرط جوڑیں۔ صارف کو ساری شرطیں پوری کرنی ہوں گی۔',
 'save mission':'مشن محفوظ کریں۔ صارفین کو ہوم اسکرین پر نظر آئے گا۔',
 'unblock':'صارف کا بلاک ہٹائیں۔ وہ دوبارہ ٹاسک، ڈپازٹ اور ودڈرا کر سکے گا۔',
 'block':'صارف کو بلاک کریں۔ وہ ٹاسک، ڈپازٹ اور ودڈرا نہیں کر سکے گا۔',
 'apply':'لکھی ہوئی رقم یا پوائنٹس صارف کے اکاؤنٹ میں جمع یا کم کریں۔',
 'search':'نام یا ای میل سے صارف ڈھونڈیں۔',
 'winner':'لکی ڈرا کا فاتح چنیں۔',
 'create draw':'نیا لکی ڈرا شروع کریں۔',
 'close entries':'ڈرا میں مزید شرکت بند کریں۔',
 'cancel':'اس ڈرا کو منسوخ کریں۔',
 'draw':'ڈرا کی تفصیل اور شرکاء دیکھیں۔',
 'clean now':'پرانا غیر ضروری ڈیٹا ابھی صاف کریں۔',
 'upload':'اپنے فون سے تصویر چن کر لوگو لگائیں۔',
 'use app icon':'ایپ کا اصل آئیکن بطور لوگو لگائیں۔',
 'remove':'یہ لوگو ہٹائیں۔ اصل ڈیزائن واپس آ جائے گا۔',
 '+ add text':'الفاظ بدلنے کی نئی قطار جوڑیں۔',
 '+ add box':'ودڈرا کا نیا خانہ جوڑیں۔ رقم اور فیس لکھیں۔',
 'reset all edits':'ایڈیٹر کی ساری ترمیمیں ختم کر کے بٹن اصل حالت میں لائیں۔',
 'reset':'ڈیزائن کی تبدیلیاں ختم کر کے تھیم کا اصل انداز لائیں۔',
 'open editor':'اصل ایپ کھلتی ہے۔ بٹن دبا کر نام بدلیں، ہٹائیں، جگہ بدلیں یا نیا بٹن بنائیں۔',
 '+ add page':'ہدایات کا نیا صفحہ جوڑیں۔ ہر صفحے پر عنوان، متن اور تصویر ڈال سکتے ہیں۔',
 'save pages':'سارے ہدایتی صفحات محفوظ کریں۔ لاگ اِن کے بعد صارفین کو یہی نظر آئیں گے۔',
 'remove picture':'اس صفحے سے تصویر ہٹائیں۔',
 'move up':'اس صفحے کو اوپر لے جائیں۔',
 'move down':'اس صفحے کو نیچے لے جائیں۔',
 'delete page':'یہ صفحہ مٹا دیں۔',
 'view screenshot':'صارف کا بھیجا ہوا ثبوت بڑا کر کے دیکھیں۔',
 'log out':'ایڈمن پینل سے باہر نکلیں۔',
 'edit':'پیغام کا متن بدلیں۔ بھیجنے کے 15 منٹ تک ممکن ہے۔',
 'delete':'یہ پیغام مٹا دیں۔',
 'attach picture':'چیٹ میں تصویر بھیجیں۔',
 'record voice message':'آواز ریکارڈ کر کے بھیجیں۔'
};
const CE_HELP_KEYS=Object.keys(CE_HELP).sort((a,b)=>b.length-a.length);
function ceHelpFor(b){const raw=(b.getAttribute('aria-label')||b.textContent||'').split(' / ')[0].replace(/^[^A-Za-z+]+/,'').replace(/\s+/g,' ').trim().toLowerCase();if(!raw)return '';
 for(const k of CE_HELP_KEYS)if(raw===k||raw.startsWith(k+' ')||raw.startsWith(k+'('))return CE_HELP[k];return ''}
function ceHelp(){try{const on=localStorage.getItem('adm_help')==='1';document.body.classList.toggle('hlp-on',on);
 if(!on){document.querySelectorAll('.uh').forEach(e=>e.remove());return}
 document.querySelectorAll('#app button, #app a.b, #app a.bt').forEach(b=>{if(b.closest('.uh')||(b.nextElementSibling&&b.nextElementSibling.classList.contains('uh')))return;const h=ceHelpFor(b);if(!h)return;
  const d=document.createElement('div');d.className='uh';d.dir='rtl';d.textContent=h;b.insertAdjacentElement('afterend',d)})}catch(e){}}
function ceToggleHelp(){const on=localStorage.getItem('adm_help')==='1';try{localStorage.setItem('adm_help',on?'0':'1')}catch(e){}ceHelpBtn();ceHelp()}
function ceHelpBtn(){const b=document.getElementById('uhb');if(b){const on=localStorage.getItem('adm_help')==='1';b.textContent=on?'ℹ️ ✓':'ℹ️';b.className=on?'ok':'o'}}
{const st=document.createElement('style');st.textContent=".hlp{display:none!important}body.hlp-on .hlp{display:block!important}.uh{font:500 13px/1.7 'Noto Naskh Arabic',serif;color:var(--mute);margin:3px 2px 10px;text-align:right}#uhb{padding:6px 12px;font-size:13px;margin-inline-start:auto;white-space:nowrap}";document.head.appendChild(st);
 const h=document.querySelector('.ah');if(h&&!document.getElementById('uhb')){h.insertAdjacentHTML('beforeend','<button id="uhb" class="o" onclick="ceToggleHelp()" aria-label="Help"></button>');ceHelpBtn()}
 const _d7=draw;draw=function(){_d7.apply(this,arguments);ceHelp()};
 if(window.MutationObserver){let q=0;new MutationObserver(()=>{if(q||localStorage.getItem('adm_help')!=='1')return;q=1;requestAnimationFrame(()=>{q=0;ceHelp()})}).observe(document.body,{childList:true,subtree:true})}
 ceHelp()}

/* ===== Instruction pages (shown after login): any number of pages, each with text and a picture ===== */
function ceGpRow(p){p=p||{};return `<div class="card gpg" data-img="${esc(p.i||'')}"><div class="row" style="flex-wrap:nowrap"><b style="flex:1">Page<span class="gpn"></span></b><button class="o" onclick="ceGpMove(this,-1)" aria-label="Move up">▲</button><button class="o" onclick="ceGpMove(this,1)" aria-label="Move down">▼</button><button class="no" onclick="ceGpDel(this)" aria-label="Delete page">🗑</button></div>
<label>Title (English)</label><input class="te" maxlength="80" value="${esc(p.te||'')}">
<label>Text (English)</label><textarea class="xe" rows="4" maxlength="900">${esc(p.xe||'')}</textarea>
<details style="margin-top:10px"><summary class="mute">Urdu version (optional)</summary><label>Title (Urdu)</label><input class="tu" dir="rtl" maxlength="80" value="${esc(p.tu||'')}"><label>Text (Urdu)</label><textarea class="xu" dir="rtl" rows="4" maxlength="900">${esc(p.xu||'')}</textarea></details>
<label>Picture</label><div class="lgs"><img class="pv gpi" alt="" ${p.i?'src="'+esc(ceUrl(p.i))+'"':'style="display:none"'}><div style="flex:1;min-width:150px"><input type="file" accept="image/*" onchange="ceGpUp(this)"><div style="margin-top:6px">${B('o','Remove picture','ceGpRm(this)')}</div></div></div></div>`}
function ceGpNum(){document.querySelectorAll('#gp_rows .gpg').forEach((r,i)=>{r.querySelector('.gpn').textContent=i+1})}
function ceGuideCard(){let a=ceJson('guide_pages',[]);if(!Array.isArray(a))a=[];
 return `<div class="hlp mute">These pages appear one by one after a user logs in, with Next and Back buttons. Add as many pages as you like, each with a title, text and a picture. If there are no pages here, the old text guide is used.</div><div id="gp_rows">${a.map(ceGpRow).join('')}</div><div class="row" style="justify-content:flex-start;margin-top:10px">${B('o','+ Add page','ceGpAdd()')}${B('ok','Save pages','ceSaveGp()')}</div>`}
function ceGpAdd(){$('gp_rows').insertAdjacentHTML('beforeend',ceGpRow({}));ceGpNum();const l=$('gp_rows').lastElementChild;if(l)l.scrollIntoView({block:'center'})}
function ceGpDel(b){const r=b.closest('.gpg');if(r){r.remove();ceGpNum()}}
function ceGpMove(b,d){const r=b.closest('.gpg'),o=d<0?r.previousElementSibling:r.nextElementSibling;if(!o)return;if(d<0)o.before(r);else o.after(r);ceGpNum()}
function ceGpRm(b){const r=b.closest('.gpg');r.dataset.img='';const i=r.querySelector('.gpi');i.style.display='none';i.removeAttribute('src')}
async function ceGpUp(inp){const f=inp.files&&inp.files[0];if(!f)return;const r=inp.closest('.gpg');
 try{const{data:{session}}=await sb.auth.getSession(),path=session.user.id+'/gp_'+Date.now()+'.png',up=await sb.storage.from('logos').upload(path,await cePng(f,900),{contentType:'image/png'});if(up.error){toast(up.error.message);return}
  r.dataset.img=path;const i=r.querySelector('.gpi');i.src=ceUrl(path);i.style.display='';toast('Picture added')}catch(e){toast(e.message||'Upload failed')}}
async function ceSaveGp(){const pages=[...document.querySelectorAll('#gp_rows .gpg')].map(r=>({te:r.querySelector('.te').value.trim(),tu:r.querySelector('.tu').value.trim(),xe:r.querySelector('.xe').value.trim(),xu:r.querySelector('.xu').value.trim(),i:r.dataset.img||''})).filter(p=>p.te||p.tu||p.xe||p.xu||p.i);
 const j=JSON.stringify(pages);if(j.length>11500){toast('Too much text or too many pages');return}
 await rpc('set_guide_setting',{p_key:'guide_pages',p_val:j},'Saved('+pages.length+')')}
;
/* ===== terms-default.js ===== */
/* CrownEarn - default Terms & Conditions (English + Urdu).
   Used on the login screen until you save your own text in the admin panel.
   Format: a line starting with "# " is a heading, "- " is a bullet. */
window.CE_TERMS = {
en: `# Terms & Conditions
Please read these terms carefully. By creating an account or logging in to CrownEarn, you agree to follow them.

# 1. About CrownEarn
CrownEarn is a platform where members complete simple tasks and offers and earn points. Points can be withdrawn in PKR according to the rules shown in the app.

# 2. Your account
- You must give real and correct information.
- One person may have only one account. Only a limited number of accounts is allowed on one device.
- Keep your password private. Never share it or any code you receive. You are responsible for everything done from your account.

# 3. Fair use (what is not allowed)
- Do not use a VPN, proxy, emulator, cloned app or any tool that hides your real location or device.
- Do not create multiple or fake accounts, and do not refer yourself.
- Do not upload fake, edited, copied or reused screenshots.
- Do not use bots, scripts or automation of any kind.
- Each task can be done only once per person. Follow the task instructions exactly.
- Do not abuse, threaten or spam other members, Customer Service or the admin.

# 4. Tasks and rewards
- Every proof is checked by the admin. Points are added only after approval.
- Rejected or incomplete work earns no points.
- Rewards, task lists and rules can change at any time.
- Tasks may open third-party apps or websites. Use them at your own risk and never share sensitive details such as bank PINs.

# 5. Withdrawals
- Withdrawals are sent to the account number you enter. Check it carefully. Money sent to a wrong number cannot be recovered.
- A fee may apply. The fee and the amount you will receive are shown before you send the request.
- Requests are processed during support hours and may take time. We may ask for extra verification before paying.

# 6. Deposits (task credit)
- Send money only to the number shown in the app and enter the correct transaction ID.
- Deposits that cannot be verified are rejected.

# 7. Referrals
- Invite real people only. Commissions and bonuses from fake, self-made or duplicate accounts are cancelled.

# 8. Lucky draw
- Entries are made with points. Draw results are final and prizes are given as announced in the app.

# 9. Breaking the rules
If we find a violation, we may warn you, remove points, block your account, refuse withdrawals and ban you permanently, without refund.

# 10. Privacy
We keep your name, email and activity only to run the service and keep it safe. Proof screenshots are used for review. We do not sell your personal data. Chat messages are cleared automatically after a short time.

# 11. No guarantee
Earnings are not guaranteed. Points have no cash value until they are successfully withdrawn. The service can change, pause or stop at any time.

# 12. Changes to these terms
We may update these terms. If you keep using CrownEarn after an update, you accept the new terms.

# 13. Contact
For any question, use Customer Service inside the app.`,
ur: `# شرائط و ضوابط
براہ کرم یہ شرائط غور سے پڑھیں۔ کراؤن ارن میں اکاؤنٹ بنانے یا لاگ اِن کرنے کا مطلب ہے کہ آپ ان کی پابندی کریں گے۔

# 1. کراؤن ارن کیا ہے
کراؤن ارن ایک پلیٹ فارم ہے جہاں ممبرز آسان ٹاسک اور آفرز مکمل کر کے پوائنٹس کماتے ہیں۔ پوائنٹس ایپ میں دیے گئے اصولوں کے مطابق روپوں میں نکلوائے جا سکتے ہیں۔

# 2. آپ کا اکاؤنٹ
- درست اور سچی معلومات دیں۔
- ایک شخص کا صرف ایک اکاؤنٹ ہو سکتا ہے۔ ایک موبائل پر محدود تعداد میں ہی اکاؤنٹ بنائے جا سکتے ہیں۔
- اپنا پاس ورڈ کسی کو نہ بتائیں، نہ ہی کوئی کوڈ شیئر کریں۔ آپ کے اکاؤنٹ سے ہونے والے ہر کام کے آپ خود ذمہ دار ہیں۔

# 3. منصفانہ استعمال (کیا منع ہے)
- VPN، پراکسی، ایمولیٹر، کلون ایپ یا ایسا کوئی ٹول استعمال نہ کریں جو آپ کی اصل لوکیشن یا ڈیوائس چھپائے۔
- ایک سے زیادہ یا جعلی اکاؤنٹ نہ بنائیں اور خود کو ریفر نہ کریں۔
- جعلی، ایڈٹ شدہ، نقل کیے ہوئے یا دوبارہ استعمال ہونے والے اسکرین شاٹ اپ لوڈ نہ کریں۔
- بوٹ، اسکرپٹ یا کسی بھی قسم کی آٹومیشن استعمال نہ کریں۔
- ہر ٹاسک ایک شخص صرف ایک بار کر سکتا ہے۔ ٹاسک کی ہدایات پر پوری طرح عمل کریں۔
- دوسرے ممبرز، کسٹمر سروس یا ایڈمن کو گالی، دھمکی یا اسپیم نہ بھیجیں۔

# 4. ٹاسک اور انعام
- ہر ثبوت ایڈمن چیک کرتا ہے۔ پوائنٹس منظوری کے بعد ہی ملتے ہیں۔
- رد یا ادھورے کام پر کوئی پوائنٹ نہیں ملتا۔
- انعام، ٹاسک کی فہرست اور اصول کسی بھی وقت بدل سکتے ہیں۔
- ٹاسک میں تیسری پارٹی کی ایپ یا ویب سائٹ کھل سکتی ہے۔ انہیں اپنی ذمہ داری پر استعمال کریں اور بینک پن جیسی حساس معلومات کبھی شیئر نہ کریں۔

# 5. ودڈرا
- ودڈرا اسی اکاؤنٹ نمبر پر بھیجا جاتا ہے جو آپ درج کرتے ہیں۔ اسے احتیاط سے دیکھ لیں۔ غلط نمبر پر گئی رقم واپس نہیں آ سکتی۔
- فیس لگ سکتی ہے۔ فیس اور آپ کو ملنے والی رقم درخواست بھیجنے سے پہلے دکھائی جاتی ہے۔
- درخواستیں سپورٹ کے اوقات میں نمٹائی جاتی ہیں اور وقت لگ سکتا ہے۔ ادائیگی سے پہلے ہم اضافی تصدیق مانگ سکتے ہیں۔

# 6. ڈپازٹ (ٹاسک کریڈٹ)
- رقم صرف ایپ میں دکھائے گئے نمبر پر بھیجیں اور صحیح ٹرانزیکشن آئی ڈی لکھیں۔
- جس ڈپازٹ کی تصدیق نہ ہو سکے وہ رد کر دیا جاتا ہے۔

# 7. ریفرل
- صرف حقیقی لوگوں کو بلائیں۔ جعلی، خود بنائے ہوئے یا دہرائے گئے اکاؤنٹس کا کمیشن اور بونس منسوخ ہو جاتا ہے۔

# 8. لکی ڈرا
- انٹری پوائنٹس سے ہوتی ہے۔ ڈرا کا نتیجہ حتمی ہے اور انعام ایپ میں اعلان کے مطابق دیا جاتا ہے۔

# 9. خلاف ورزی
خلاف ورزی ملنے پر ہم تنبیہ کر سکتے ہیں، پوائنٹس ختم کر سکتے ہیں، اکاؤنٹ بلاک کر سکتے ہیں، ودڈرا روک سکتے ہیں اور مستقل پابندی لگا سکتے ہیں، بغیر کسی واپسی کے۔

# 10. پرائیویسی
ہم آپ کا نام، ای میل اور سرگرمی صرف سروس چلانے اور اسے محفوظ رکھنے کے لیے رکھتے ہیں۔ ثبوت کے اسکرین شاٹ جانچ کے لیے استعمال ہوتے ہیں۔ ہم آپ کا ذاتی ڈیٹا فروخت نہیں کرتے۔ چیٹ کے پیغام کچھ وقت بعد خود بخود صاف ہو جاتے ہیں۔

# 11. کوئی ضمانت نہیں
کمائی کی کوئی ضمانت نہیں۔ پوائنٹس کی کوئی نقد قیمت نہیں جب تک وہ کامیابی سے نکلوا نہ لیے جائیں۔ سروس کسی بھی وقت بدل، رک یا بند ہو سکتی ہے۔

# 12. شرائط میں تبدیلی
ہم یہ شرائط بدل سکتے ہیں۔ تبدیلی کے بعد کراؤن ارن استعمال کرتے رہنے کا مطلب ہے کہ آپ نئی شرائط مانتے ہیں۔

# 13. رابطہ
کسی بھی سوال کے لیے ایپ کے اندر کسٹمر سروس استعمال کریں۔`
};
;
/* ===== admin-extra.js ===== */
/* CrownEarn admin extra (English only). Adds to Settings:
   1) WhatsApp + Email contact buttons for Customer Service
   2) Guide pages manager (edit, add, move, delete pages, upload pictures)
   3) Terms & Conditions editor
   Extra file: if it fails, the admin panel keeps working as before. */
(function () {
  try {
    var $x = function (id) { return document.getElementById(id); };
    var A = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
    var val = function (k) { try { return (sv(k).text_value || ''); } catch (e) { return ''; } };

    /* ---------- 1) contact buttons ---------- */
    function contactCard() {
      return '<div class="card" id="ce-contact">' +
        '<label style="margin-top:0">WhatsApp number or link shown to users (optional)</label>' +
        '<input id="s_wa" value="' + A(val('support_whatsapp')) + '" placeholder="923001234567 or https://wa.me/923001234567">' +
        '<div class="hlp mute" style="margin:6px 0">Start with the country code, for example 92 for Pakistan. Leave it empty to hide the WhatsApp button.</div>' +
        '<div style="margin-bottom:14px">' + B('ok', 'Save', "saveContact('support_whatsapp','s_wa')") + '</div>' +
        '<label>Contact email shown to users (optional)</label>' +
        '<input id="s_em" type="email" value="' + A(val('support_email')) + '" placeholder="support@example.com">' +
        '<div class="hlp mute" style="margin:6px 0">Users tap the button and their email app opens with your address. Leave it empty to hide the Email button.</div>' +
        '<div>' + B('ok', 'Save', "saveContact('support_email','s_em')") + '</div></div>';
    }
    window.saveContact = function (k, id) {
      return rpc('set_contact_setting', { p_key: k, p_text: ($x(id).value || '').trim() }, 'Saved');
    };

    /* ---------- 2) guide pages manager ---------- */
    var GPA = null, fromOld = false, GPD = 0;
    function normPage(p) {
      p = p || {};
      return { t: String(p.t || ''), b: String(p.b || ''), tu: String(p.tu || ''), bu: String(p.bu || ''), img: String(p.img || '') };
    }
    function legacyPages() {
      function parts(t) {
        return String(t || '').split(/\n(?=# )/).map(function (x) { return x.trim(); }).filter(Boolean).map(function (p) {
          var m = p.match(/^# (.*)\n?([\s\S]*)$/);
          return m ? { t: m[1].trim(), b: m[2].trim() } : { t: '', b: p };
        });
      }
      var en = parts(val('help_guide')), ur = parts(val('help_guide_ur')), n = Math.max(en.length, ur.length), out = [];
      for (var i = 0; i < n; i++) {
        out.push(normPage({ t: (en[i] || {}).t, b: (en[i] || {}).b, tu: (ur[i] || {}).t, bu: (ur[i] || {}).b }));
      }
      if (!out.length && window.CE_GUIDE_DEF) out = window.CE_GUIDE_DEF.map(normPage);
      return out;
    }
    function initPages() {
      var raw = val('guide_pages');
      if (raw.trim()) {
        try { var a = JSON.parse(raw); if (Array.isArray(a)) { GPA = a.map(normPage); fromOld = false; return; } } catch (e) { }
      }
      GPA = legacyPages(); fromOld = true;
    }
    function imgSrc(v) {
      v = String(v || '');
      if (/^https:\/\/[^\s"'<>]+$/.test(v)) return v;
      try { return logoUrl(v); } catch (e) { return ''; }
    }
    function pageEditor(p, i) {
      var h = '<div class="card" data-gp="' + i + '" style="margin:10px 0;background:rgba(127,127,170,.08)">' +
        '<div class="row"><b>Page ' + (i + 1) + '</b><div style="display:flex;gap:6px">' +
        '<button class="o" aria-label="Move up" onclick="gpMove(' + i + ',-1)">&#8593;</button>' + '<button class="o" aria-label="Move down" onclick="gpMove(' + i + ',1)">&#8595;</button>' + B('no', 'Delete', 'gpDel(' + i + ')') + '</div></div>' +
        '<label>Title</label><input data-f="t" value="' + A(p.t) + '" placeholder="For example: How to earn">' +
        '<label>Text</label><textarea data-f="b" rows="4" style="width:100%" placeholder="Write the page text. A line starting with - becomes a bullet.">' + A(p.b) + '</textarea>';
      if (p.img) {
        h += '<div style="padding:4px;border-radius:16px;background:linear-gradient(145deg,var(--gold,#f3c969),rgba(243,201,105,.25));margin:10px 0 6px"><img src="' + A(imgSrc(p.img)) + '" alt="" style="width:100%;max-height:220px;object-fit:cover;border-radius:12px;display:block"></div>' +
          '<div>' + B('o', 'Remove picture', 'gpImgDel(' + i + ')') + '</div>';
      }
      h += '<label>' + (p.img ? 'Replace picture' : 'Picture (optional)') + '</label>' +
        '<input type="file" accept="image/*" onchange="gpUpload(' + i + ',this)">' +
        '<details style="margin-top:10px"><summary class="mute">Urdu version (optional)</summary>' +
        '<label>Title</label><input data-f="tu" dir="rtl" value="' + A(p.tu) + '">' +
        '<label>Text</label><textarea data-f="bu" dir="rtl" rows="4" style="width:100%;text-align:right">' + A(p.bu) + '</textarea></details></div>';
      return h;
    }
    function pagesCard() {
      if (GPA === null) initPages();
      return '<div class="card" id="ce-gp">' +
        '<label style="margin-top:0">Guide pages shown after login / register</label>' +
        '<div class="hlp mute" style="margin:6px 0 4px">Each page is one step of the guide. Edit any page, add a picture, move it up or down, or delete it. Delete every page and press Save to hide the guide completely.</div>' +
        (fromOld ? '<div class="hlp" style="margin:8px 0;color:#f59e0b">These are the built-in pages users see now. Change anything, add your own pages or pictures, then press Save pages. Until you save, users keep seeing these.</div>' : '') +
        GPA.map(pageEditor).join('') +
        '<div id="gp-dirty" style="display:' + (GPD ? 'block' : 'none') + ';margin-top:10px;color:#f59e0b;font-weight:700">● Unsaved changes. Press Save pages to make them live.</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">' + B('o', '+ Add page', 'gpAdd()') + B('o', 'Preview', 'gpPreview()') + B('ok', 'Save pages', 'gpSave()') + '</div>' +
        '<div style="margin-top:12px">' + B('o', 'Back to the built-in guide', 'gpReset()') + '</div></div>';
    }
    function gpRender() { var c = $x('ce-gp'); if (c) c.outerHTML = pagesCard(); }
    document.addEventListener('input', function (e) {
      try {
        var t = e.target, box = t && t.closest && t.closest('[data-gp]');
        if (!box || !t.dataset || !t.dataset.f || !GPA) return;
        var i = +box.dataset.gp;
        if (GPA[i]) { GPA[i][t.dataset.f] = t.value; GPD = 1; var u = $x('gp-dirty'); if (u) u.style.display = 'block'; }
      } catch (x) { }
    });
    window.gpAdd = function () {
      if (GPA === null) initPages();
      GPA.push(normPage({ t: 'New page' }));
      GPD = 1; gpRender();
      var cards = document.querySelectorAll('[data-gp]');
      if (cards.length) cards[cards.length - 1].scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    window.gpDel = async function (i) {
      if (!GPA || !GPA[i]) return;
      if (!await uiConfirm('Delete page ' + (i + 1) + '?', 'Press Save pages afterwards to make it live.', 'Delete', true)) return;
      GPA.splice(i, 1); GPD = 1; gpRender();
    };
    window.gpMove = function (i, d) {
      var j = i + d;
      if (!GPA || j < 0 || j >= GPA.length) return;
      var t = GPA[i]; GPA[i] = GPA[j]; GPA[j] = t; GPD = 1; gpRender();
    };
    window.gpPreview = function () {
      if (!GPA || !GPA.length) { toast('No pages to preview'); return; }
      var i = 0, w = document.createElement('div');
      w.style.cssText = 'position:fixed;inset:0;z-index:98;background:rgba(2,6,20,.9);display:flex;align-items:center;justify-content:center;padding:18px';
      function body(t) {
        var out = '', list = false;
        String(t || '').split('\n').forEach(function (l) {
          if (/^\s*-\s+/.test(l)) { if (!list) { out += '<ul style="margin:6px 0;padding-left:20px">'; list = true; } out += '<li>' + A(l.replace(/^\s*-\s+/, '')) + '</li>'; }
          else { if (list) { out += '</ul>'; list = false; } if (l.trim()) out += '<p style="margin:6px 0">' + A(l) + '</p>'; }
        });
        return out + (list ? '</ul>' : '');
      }
      function paint() {
        var p = GPA[i];
        w.innerHTML = '<div style="width:100%;max-width:380px;max-height:86vh;display:flex;flex-direction:column;background:var(--card);border:1px solid var(--gold,#f3c969);border-radius:26px;overflow:hidden"><div style="padding:14px 18px;font-weight:800">Preview (' + (i + 1) + '/' + GPA.length + ')</div><div style="flex:1;overflow:auto;padding:0 18px 12px">' +
          (p.img ? '<div style="padding:5px;border-radius:20px;background:linear-gradient(145deg,var(--gold,#f3c969),rgba(243,201,105,.25));margin-bottom:12px"><img src="' + A(imgSrc(p.img)) + '" alt="" style="width:100%;max-height:260px;object-fit:cover;border-radius:15px;display:block"></div>' : '') +
          (p.t ? '<h3 style="margin:4px 0 6px">' + A(p.t) + '</h3>' : '') + body(p.b) + '</div><div style="display:flex;gap:8px;padding:12px 18px 18px">' +
          '<button class="o" id="gpv-b" style="flex:1"' + (i ? '' : ' disabled') + '>Back</button><button class="o" id="gpv-n" style="flex:1"' + (i < GPA.length - 1 ? '' : ' disabled') + '>Next</button><button class="ok" id="gpv-x" style="flex:1">Close</button></div></div>';
        $x('gpv-b').onclick = function () { i--; paint(); }; $x('gpv-n').onclick = function () { i++; paint(); }; $x('gpv-x').onclick = function () { w.remove(); };
      }
      document.body.appendChild(w); paint();
    };
    window.gpImgDel = function (i) { if (GPA && GPA[i]) { GPA[i].img = ''; GPD = 1; gpRender(); } };
    window.gpUpload = async function (i, input) {
      try {
        var f = input.files && input.files[0];
        if (!f || !GPA || !GPA[i]) return;
        toast('Uploading picture...');
        var s = await sb.auth.getSession();
        var isPng = f.type === 'image/png';
        var path = s.data.session.user.id + '/guide_' + Date.now() + (isPng ? '.png' : '.jpg');
        var blob = isPng ? await shrinkPng(f, 1100) : await shrink(f, 1100, .85);
        var up = await sb.storage.from('logos').upload(path, blob, { contentType: isPng ? 'image/png' : 'image/jpeg' });
        if (up.error) { toast(up.error.message); return; }
        GPA[i].img = path; GPD = 1;
        toast('Picture added. Press Save pages to apply.');
        gpRender();
      } catch (e) { toast('Could not upload the picture'); }
    };
    window.gpSave = function () {
      if (!GPA) return;
      var clean = GPA.map(function (p) {
        return { t: p.t.trim(), b: p.b.trim(), tu: p.tu.trim(), bu: p.bu.trim(), img: p.img.trim() };
      }).filter(function (p) { return p.t || p.b || p.img; });
      var json = JSON.stringify(clean);
      if (json.length > 19000) { toast('The guide is too long. Shorten some pages.'); return; }
      GPA = clean.map(normPage); fromOld = false; GPD = 0;
      var du = $x('gp-dirty'); if (du) du.style.display = 'none';
      return rpc('set_guide_pages', { p_json: json }, clean.length ? 'Guide saved. Users see it now ✓' : 'Guide hidden (no pages)');
    };
    window.gpReset = async function () {
      if (!await uiConfirm('Back to the built-in guide?', 'Your own pages will be removed and users will see the built-in guide again.', 'Yes, go back', true)) return;
      GPA = null; GPD = 0;
      return rpc('set_guide_pages', { p_json: '' }, 'Built-in guide is active again');
    };

    /* ---------- 3) Terms & Conditions editor ---------- */
    function termsCard() {
      var d = window.CE_TERMS || { en: '', ur: '' };
      var en = val('terms_text') || d.en, ur = val('terms_text_ur') || d.ur;
      return '<div class="card" id="ce-terms-ed">' +
        '<label style="margin-top:0">Terms &amp; Conditions shown on the login screen (English)</label>' +
        '<textarea id="tm_en" rows="14" style="width:100%;min-height:260px">' + A(en) + '</textarea>' +
        '<div class="hlp mute" style="margin:6px 0">A line starting with # is a heading, a line starting with - is a bullet. This text is already live; change it freely.</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap">' + B('ok', 'Save', "tmSave('en')") + B('o', 'Reset to default', "tmReset('en')") + '</div>' +
        '<details style="margin-top:16px"><summary class="mute">Urdu version for users who choose Urdu (optional)</summary>' +
        '<textarea id="tm_ur" dir="rtl" rows="14" style="width:100%;min-height:260px;text-align:right;margin-top:8px">' + A(ur) + '</textarea>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">' + B('ok', 'Save', "tmSave('ur')") + B('o', 'Reset to default', "tmReset('ur')") + '</div></details></div>';
    }
    window.tmSave = function (l) {
      var t = ($x(l === 'ur' ? 'tm_ur' : 'tm_en').value || '').trim();
      return rpc('set_terms', { p_lang: l, p_text: t }, 'Saved');
    };
    window.tmReset = async function (l) {
      if (!await uiConfirm('Reset to the default text?', 'Your own wording will be replaced by the built-in Terms.', 'Reset', true)) return;
      return rpc('set_terms', { p_lang: l, p_text: '' }, 'Default text restored');
    };

    /* ---------- put everything into the Settings page ---------- */
    function mount() {
      /* Settings page marker: the support-hours input. The three editors are direct children of #app. */
      if (!$x('s_sh') || $x('ce-gp')) return;
      var g = $x('app') && $x('app').querySelector('.grp');
      if (!g) return;
      g.insertAdjacentHTML('beforebegin', pagesCard() + termsCard() + contactCard());
      ['g_en', 'g_ur', 'gmode'].forEach(function (id) {
        var el = $x(id), cd = el && el.closest('.card');
        if (cd && cd.style.display !== 'none') cd.style.display = 'none';
      });
    }
    var raf = 0;
    new MutationObserver(function () {
      if (raf) return;
      raf = requestAnimationFrame(function () { raf = 0; try { mount(); } catch (e) { } });
    }).observe(document.body, { childList: true, subtree: true });
  } catch (e) { try { console.warn('admin-extra', e); } catch (x) { } }
})();
;

/* ===== admin v22: full website RESET (own page, 3 steps with 5 second waits) ===== */
function notice(title,msg,okTxt,bad){return new Promise(function(res){var w=document.createElement('div');w.style.cssText='position:fixed;inset:0;z-index:99;background:rgba(2,6,20,.82);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:20px';w.innerHTML='<div role="alertdialog" aria-modal="true" style="width:100%;max-width:360px;background:var(--card);color:var(--ink);border:1px solid '+(bad?'var(--bad,#e5484d)':'var(--gold,#f3c969)')+';border-radius:22px;padding:22px 18px;text-align:center"><div style="font-size:38px;line-height:1">'+(bad?'⚠️':'✅')+'</div><b style="font-size:18px;display:block;margin:10px 0 8px">'+esc(title)+'</b><div class="mute" style="white-space:pre-wrap;text-align:left;line-height:1.6;font-size:14px">'+esc(msg)+'</div><button class="ok" style="width:100%;margin-top:16px">'+esc(okTxt||'OK')+'</button></div>';document.body.appendChild(w);w.querySelector('button').onclick=function(){w.remove();res()}})}
function holdConfirm(title,msg,okTxt,secs,word){
 return new Promise(res=>{
  const id='hc'+Date.now();const wrap=document.createElement('div');wrap.id=id;
  wrap.style.cssText='position:fixed;inset:0;z-index:95;background:rgba(40,0,8,.78);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:20px';
  wrap.innerHTML='<div style="width:100%;max-width:360px;background:var(--card,#0c1530);border:2px solid #e0475b;border-radius:24px;padding:22px 18px;text-align:center;box-shadow:0 16px 46px rgba(0,0,0,.6)">'
   +'<div style="font-size:34px;line-height:1">⚠️</div><div style="font-weight:800;font-size:18px;margin:8px 0 6px;color:#e0475b">'+esc(title)+'</div>'
   +'<div style="color:var(--ink);font-size:14.5px;white-space:pre-line;line-height:1.65">'+esc(msg)+'</div>'
   +(word?'<input id="'+id+'w" autocomplete="off" autocapitalize="characters" placeholder="Type RESET here" style="margin-top:14px;text-align:center;font-weight:800;letter-spacing:3px">':'')
   +'<div style="display:flex;gap:10px;margin-top:18px"><button class="o" id="'+id+'c" style="flex:1">Cancel</button><button class="no" id="'+id+'o" disabled style="flex:1;opacity:.55"></button></div></div>';
  document.body.appendChild(wrap);
  const ok=document.getElementById(id+'o'),inp=document.getElementById(id+'w');let left=secs;
  const upd=()=>{const typed=!word||(inp.value||'').trim()==='RESET';const ready=left<=0&&typed;ok.disabled=!ready;ok.style.opacity=ready?'1':'.55';
   ok.textContent=left>0?okTxt+' ('+left+')':(typed?okTxt:'Type RESET first')};
  upd();const tm=setInterval(()=>{left--;upd();if(left<=0)clearInterval(tm)},1000);
  if(inp)inp.oninput=upd;
  const done=v=>{clearInterval(tm);wrap.remove();res(v)};
  document.getElementById(id+'c').onclick=()=>done(false);
  ok.onclick=()=>{if(!ok.disabled)done(true)};
 })}
let RSTC=null;
async function rstCounts(){const c={};const q=async(t,f)=>{try{let r=sb.from(t).select('id',{count:'exact',head:true});if(f)r=f(r);const{count}=await r;c[t]=count||0}catch(e){c[t]=0}};
 let me='';try{me=(await sb.auth.getSession()).data.session.user.id}catch(e){}
 await Promise.all([q('profiles',r=>r.neq('id',me)),q('deposits'),q('withdrawals'),q('messages'),q('submissions')]);RSTC=c;
 const e=$('rstc');if(e)e.innerHTML=rstCountsHtml()}
function rstCountsHtml(){const c=RSTC;if(!c)return 'Counting...';return `Users to be removed: <b>${c.profiles}</b> · Deposits: <b>${c.deposits}</b> · Withdrawals: <b>${c.withdrawals}</b> · Messages: <b>${c.messages}</b> · Proofs: <b>${c.submissions}</b>`}
function resetV(){return `<div class="row"><h1 style="color:var(--bad)">Reset website</h1>${B('o','Back',"tab='inbox';draw();scrollTo(0,0)")}</div>
<div class="card" style="border-color:var(--bad)"><b>Start the whole website again from zero</b>
<div class="mute" style="margin-top:8px"><b>Deleted for good:</b> every user except your own admin account (their logins too), and all their points, deposits, withdrawals, proofs, chats, pictures, notifications, lucky draws, activity history and user-made tasks.</div>
<div class="mute" style="margin-top:8px"><b>Kept:</b> all settings, design, logos, texts, payment accounts, announcements, your own tasks (their done-counts go back to 0) and your admin account (its points and credit go back to 0).</div>
<div class="mute" style="margin-top:10px" id="rstc">${rstCountsHtml()}</div>
<div class="mute" style="margin-top:8px">You will be asked <b>3 times</b>. Each time the button unlocks after 5 seconds. The last step also needs the word RESET. <b>There is no undo.</b></div>
<div style="margin-top:14px">${B('no','Reset the whole website','rstStart()')}</div></div>`}
async function rstFiles(){let n=0;for(const bk of ['proofs','voice','chatmedia']){try{const b=sb.storage.from(bk),top=(await b.list('',{limit:1000})).data||[];
  for(const f of top){if(f.id){await b.remove([f.name]);n++;continue}const fs=(await b.list(f.name,{limit:1000})).data||[],ps=fs.filter(x=>x.id).map(x=>f.name+'/'+x.name);if(ps.length){await b.remove(ps);n+=ps.length}}}catch(e){}}return n}
async function rstStart(){
 if(window.RSTBUSY)return;window.RSTBUSY=1;
 try{
  if(!await holdConfirm('Step 1 of 3','Reset the whole website?\nEvery user except you and all their data will be deleted.\nSettings and design stay.','Continue',5))return;
  if(!await holdConfirm('Step 2 of 3','Are you really sure?\nThis can NOT be undone. There is no backup.','Yes, I am sure',5))return;
  if(!await holdConfirm('Final step 3 of 3','Type RESET in the box and press the red button.\nAfter this only your admin account is left.','Delete everything now',5,true))return;
  toast('Resetting... please wait');
  const{data,error}=await sb.rpc('admin_reset_all',{p_confirm:'RESET'});
  if(error){const m=error.message||String(error),miss=/could not find|schema cache|permission denied|not found|does not exist|404/i.test(m);
   await notice('Reset did NOT run',m+(miss?'\n\nThe reset function is not installed in your Supabase yet.\nOpen Supabase > SQL Editor, paste the whole latest security_fixes.sql, press Run, then try the reset again.':''),'OK',true);return}
  let files=0;try{files=await rstFiles()}catch(e){}
  let left='?';try{const r=await sb.from('profiles').select('id',{count:'exact',head:true});if(!r.error&&r.count!=null)left=r.count}catch(e){}
  RSTC=null;tab='inbox';try{await load()}catch(e){}scrollTo(0,0);
  const d=data||{};
  await notice('Website reset done ✓','Users removed: '+(d.users_removed||0)+'\nDeposits removed: '+(d.deposits||0)+'\nWithdrawals removed: '+(d.withdrawals||0)+'\nMessages removed: '+(d.messages||0)+(files?'\nFiles removed: '+files:'')+'\n\nAccounts left now: '+left,'OK')
 }finally{window.RSTBUSY=0}}
{const _dR=draw;draw=function(){const mine=tab==='reset';if(mine)tab='inbox';_dR.apply(this,arguments);
  if(mine){tab='reset';$('app').innerHTML=resetV();const n=$('nav');if(n)n.querySelectorAll('button.on').forEach(b=>b.classList.remove('on'));rstCounts()}}}

/* ===== admin v22: help (i): Urdu usage for EVERY button, only while the (i) switch is on ===== */
Object.assign(CE_HELP,{
 'add':'صارف کے اکاؤنٹ میں پوائنٹس یا کریڈٹ جمع کرنے کا موڈ چنیں۔',
 'deduct now':'لکھے ہوئے پوائنٹس یا کریڈٹ صارف کے اکاؤنٹ سے کاٹ لیں۔ وجہ لکھنا ضروری ہے۔',
 'deduct':'صارف کے اکاؤنٹ سے پوائنٹس یا کریڈٹ کاٹنے کا موڈ چنیں۔ بس سادہ نمبر لکھیں، مائنس کا نشان نہیں چاہیے۔',
 'details':'اس صارف کا حساب، ڈپازٹ، ودڈرا اور پوائنٹس بدلنے کا خانہ کھولیں۔',
 'hide':'اس صارف کی تفصیل بند کریں۔',
 'entries':'اس ڈرا میں شامل ہونے والے لوگ دیکھیں۔',
 'hide entries':'ڈرا کے شرکاء کی فہرست بند کریں۔',
 'shown':'یہ ادائیگی لاگ اِن صفحے پر سب کو دکھائی جا رہی ہے۔ دبائیں تو چھپ جائے گی۔',
 'hidden':'یہ ادائیگی لاگ اِن صفحے پر چھپی ہوئی ہے۔ دبائیں تو سب کو دکھائی دے گی۔',
 'refresh':'تازہ ترین ڈیٹا دوبارہ لوڈ کرتا ہے۔',
 'back to app':'ایڈمن پینل بند کر کے اصل ایپ پر واپس جائیں۔',
 'go back to the old text guide':'نئے صفحوں والی ہدایات ہٹا کر پرانی سادہ تحریر والی ہدایات دوبارہ چلائیں۔',
 'reset to default':'یہ متن مٹا کر اصل ڈیفالٹ متن واپس لائیں۔',
 'reset the whole website':'پوری ویب سائٹ شروع سے کریں۔ آپ کے اکاؤنٹ کے سوا تمام صارف اور ان کا سارا ڈیٹا مٹ جاتا ہے۔ سیٹنگز رہتی ہیں۔ تین بار تصدیق مانگی جائے گی اور واپسی نہیں۔',
 'create draw':'نیا لکی ڈرا شروع کریں۔',
 'show':'یہ ادائیگی لاگ اِن صفحے پر سب کو دکھائیں (زیادہ سے زیادہ 8)۔',
 'remove':'ہٹائیں: لوگو ہو تو اصل ڈیزائن واپس آ جاتا ہے، اور ادائیگی ہو تو وہ لاگ اِن صفحے سے ہٹ جاتی ہے۔',
 'hide':'اس حصے کو بند کریں یا چھپائیں۔'
});
{const k=Object.keys(CE_HELP).sort((a,b)=>b.length-a.length);CE_HELP_KEYS.length=0;k.forEach(x=>CE_HELP_KEYS.push(x))}
const CE_TABHELP={inbox:'ان باکس: یہاں ڈپازٹ، ودڈرا، ٹاسک اور ثبوت منظوری کے لیے آتے ہیں۔ سب سے اوپر ویب سائٹ کا حساب (ڈیش بورڈ) ہے۔',
 tasks:'ٹاسک: نیا ٹاسک شائع کریں اور پرانے ٹاسک بند کریں۔',users:'یوزرز: صارف ڈھونڈیں، ان کا حساب دیکھیں، پوائنٹس جمع یا کم کریں، بلاک کریں۔',
 msgs:'میسجز: صارفین کے ساتھ چیٹ۔',settings:'سیٹنگز: پوائنٹ کی قیمت، ودڈرا، لوگو، ڈیزائن، ہدایات اور دوسرے اختیارات۔',
 draws:'ڈرا: لکی ڈرا بنائیں، شرکاء دیکھیں اور فاتح چنیں۔',reset:'ری سیٹ: پوری ویب سائٹ شروع سے کرنے کا خطرناک صفحہ۔ احتیاط کریں۔'};
{const _h=ceHelp;ceHelp=function(){_h.apply(this,arguments);try{const on=localStorage.getItem('adm_help')==='1',old=document.querySelector('.uh.ban');
  if(!on){if(old)old.remove();return}
  const app=document.getElementById('app');if(!app)return;
  const t=(CE_TABHELP[tab]||'')+' نیچے کی پٹی کے بٹن: ان باکس، ٹاسک، یوزرز، میسجز، سیٹنگز، ڈرا۔ ویب سائٹ ری سیٹ کا بٹن سیٹنگز کے سب سے نیچے ہے۔ ہر بٹن کے نیچے اس کا استعمال اردو میں لکھا ہے۔ ℹ️ دوبارہ دبائیں تو اردو ہٹ جائے گی۔';
  if(old){if(old.textContent!==t)old.textContent=t;return}
  const d=document.createElement('div');d.className='uh ban';d.dir='rtl';d.textContent=t;d.style.cssText='background:var(--soft);border-radius:14px;padding:10px 12px;margin:8px 0';app.insertBefore(d,app.firstChild)}catch(e){}}}
{const hb=document.getElementById('uhb');if(hb){hb.setAttribute('aria-label','Help');hb.title='Help'}ceHelpBtn()}

/* ===== Instant tap feedback: the pressed button pulses at once until its (async) action finishes; no double taps ===== */
(function(){
 var CUR=null,SKIP={uiConfirm:1,toast:1,closeW:1,sheet:1};
 document.addEventListener('click',function(e){var t=e.target;CUR=(t&&t.closest)?t.closest('button,a.b,a.g,[role="button"]'):null;setTimeout(function(){CUR=null},0)},true);
 function wrapName(n){
  if(SKIP[n])return;var f=window[n];
  if(typeof f!=='function'||f.__tapfx||!f.constructor||f.constructor.name!=='AsyncFunction')return;
  var w=function(){
   var b=CUR;if(b&&!b.isConnected)b=null;
   if(b){b.__nw=(b.__nw||0)+1;b.classList.add('ce-wait');b.setAttribute('aria-busy','true')}
   var done=function(){if(b){b.__nw=Math.max(0,(b.__nw||1)-1);if(!b.__nw){b.classList.remove('ce-wait');b.removeAttribute('aria-busy')}}};
   var r;try{r=f.apply(this,arguments)}catch(x){done();throw x}
   if(r&&typeof r.then==='function')r.then(done,done);else done();
   return r};
  w.__tapfx=1;try{Object.defineProperty(w,'name',{value:n})}catch(e){}
  try{window[n]=w}catch(e){}
 }
 function scan(){
  document.querySelectorAll('[onclick]:not([data-tfx])').forEach(function(el){
   el.setAttribute('data-tfx','1');
   var s=el.getAttribute('onclick')||'',re=/([A-Za-z_$][\w$]*)\s*\(/g,m;
   while((m=re.exec(s)))wrapName(m[1])})}
 var raf=0;
 try{new MutationObserver(function(){if(raf)return;raf=requestAnimationFrame(function(){raf=0;try{scan()}catch(e){}})}).observe(document.body||document.documentElement,{childList:true,subtree:true})}catch(e){}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',scan);else scan();
})();

/* ===== Team: owner / manager / viewer (YouTube-style roles) ===== */
var TEAM=null,TEAMDRAFT={email:'',role:'manager'};
function teamLoad(){return sb.rpc('staff_list').then(r=>{if(r.error){TEAM={staff:[],invites:[],err:r.error.message}}else TEAM=r.data||{staff:[],invites:[]};teamPaint()})}
function teamPaint(){const c=document.getElementById('teamc');if(!c)return;const d=teamDraftRead();c.innerHTML=teamHtml();const e=document.getElementById('tm_email'),r=document.getElementById('tm_role');if(e)e.value=d.email;if(r)r.value=d.role;if(typeof ceHelp==='function')ceHelp()}
function teamDraftRead(){const e=document.getElementById('tm_email'),r=document.getElementById('tm_role');if(e)TEAMDRAFT.email=e.value;if(r)TEAMDRAFT.role=r.value;return TEAMDRAFT}
function teamHtml(){
 const t=TEAM,mem=(t&&t.staff)||[],all=(t&&t.invites)||[],pend=all.filter(i=>i.status==='pending'),dec=all.filter(i=>i.status==='declined');
 let h='<b>👥 Team</b><div class="mute" style="margin:4px 0 10px">Invite a Gmail as Manager or Viewer. The person sees Accept or Decline inside the app when they log in with that Gmail.</div>';
 h+='<div class="mute" style="margin-bottom:10px"><b>Manager:</b> approves deposits, withdrawals and proofs, replies to chats, blocks users, closes tasks. <b>Viewer:</b> only looks, changes nothing. Settings, points, new tasks, draws and reset stay with you.</div>';
 if(!t)h+='<div class="mute">Loading…</div>';
 else if(t.err)h+='<div class="mute">Team could not load: '+esc(t.err)+'. Run the latest security_fixes.sql in Supabase first.</div>';
 else{
  h+=mem.map(m=>`<div class="row" style="margin-top:8px"><div><b>${esc(m.name||'')}</b> <span class="tag">${esc(m.role)}</span><div class="mute">${esc(m.email||'')}</div></div><div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">${m.role==='manager'?B('o','Make viewer',`teamRole('${m.id}','viewer')`):B('o','Make manager',`teamRole('${m.id}','manager')`)}${B('no','Remove member',`teamRemove('${m.id}')`)}</div></div>`).join('');
  h+=pend.map(i=>`<div class="row" style="margin-top:8px"><div><b>${esc(i.email)}</b> <span class="tag">${esc(i.role)}</span><div class="mute">Waiting for Accept</div></div>${B('no','Revoke',`teamRevoke(${+i.id})`)}</div>`).join('');
  h+=dec.slice(0,3).map(i=>`<div class="row mute" style="margin-top:8px"><span>${esc(i.email)} declined (${esc(i.role)})</span></div>`).join('');
  if(!mem.length&&!pend.length)h+='<div class="mute" style="margin-top:6px">No team members yet.</div>'}
 h+='<label>Gmail to invite</label><input id="tm_email" type="email" inputmode="email" autocomplete="off" placeholder="name@gmail.com" oninput="teamDraftRead()"><label>Role</label><select id="tm_role" onchange="teamDraftRead()"><option value="manager">Manager</option><option value="viewer">Viewer (view only)</option></select><div style="margin-top:10px">'+B('ok','Send invite','teamInvite()')+'</div>';
 return h}
function teamCard(){const app=document.getElementById('app');if(!app||document.getElementById('teamc'))return;const c=document.createElement('div');c.className='card';c.id='teamc';c.innerHTML=teamHtml();const h=app.querySelector('h1');if(h)h.insertAdjacentElement('afterend',c);else app.insertBefore(c,app.firstChild);
 const e=document.getElementById('tm_email'),r=document.getElementById('tm_role');if(e)e.value=TEAMDRAFT.email;if(r)r.value=TEAMDRAFT.role;if(!TEAM)teamLoad()}
async function teamInvite(){const d=teamDraftRead(),em=(d.email||'').trim().toLowerCase();
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){toast('Enter a valid Gmail');return}
 if(!await uiConfirm('Send this invite?',em+'\nRole: '+(d.role==='manager'?'Manager':'Viewer (view only)')+'\n\nThe person must log in to the app with this exact Gmail and press Accept.','Send invite'))return;
 const k='staff_invite'+em;if(RBUSY[k])return;RBUSY[k]=1;
 try{const{error}=await sb.rpc('staff_invite',{p_email:em,p_role:d.role});if(error){toast(error.message);return}TEAMDRAFT.email='';toast('Invite sent');await teamLoad()}finally{delete RBUSY[k]}}
async function teamRole(id,role){if(!await uiConfirm('Change role?','New role: '+(role==='manager'?'Manager':'Viewer (view only)'),'Change'))return;
 const{error}=await sb.rpc('staff_set_role',{p_user:id,p_role:role});if(error){toast(error.message);return}toast('Role changed');await teamLoad()}
async function teamRemove(id){if(!await uiConfirm('Remove from team?','This person loses all access to the admin panel at once.','Remove',true))return;
 const{error}=await sb.rpc('staff_remove',{p_user:id});if(error){toast(error.message);return}toast('Removed');await teamLoad()}
async function teamRevoke(id){if(!await uiConfirm('Cancel this invite?','The person will no longer see it.','Cancel invite',true))return;
 const{error}=await sb.rpc('staff_revoke',{p_id:id});if(error){toast(error.message);return}toast('Invite cancelled');await teamLoad()}
function teamUI(){
 const r=window.ROLE;if(!r)return;const app=document.getElementById('app');if(!app)return;
 if(r!=='owner'){
  const nav=document.getElementById('nav');if(nav)nav.querySelectorAll('button').forEach(b=>{if(/tab='(settings|reset)'/.test(b.getAttribute('onclick')||''))b.remove()});
  const rs=document.getElementById('rsb');if(rs)rs.remove();
  ['tt','dt','adj_p'].forEach(id=>{const e=document.getElementById(id),c=e&&e.closest('.card');if(c)c.remove()});
  app.querySelectorAll('button').forEach(b=>{if(/clearChat|cancelDraw/.test(b.getAttribute('onclick')||''))b.remove()});
  const sub=document.querySelector('.ah .as');if(sub&&!sub.dataset.rl){sub.dataset.rl=1;sub.textContent='Control room · '+(r==='manager'?'Manager':'Viewer')}
  const h=document.querySelector('.ah');if(h&&!document.getElementById('lgo'))h.insertAdjacentHTML('beforeend','<button id="lgo" class="o" aria-label="Log out" style="padding:6px 12px;font-size:13px" onclick="sb.auth.signOut().then(()=>location.href=\'index.html\')">Log out</button>');
  if(r==='viewer'&&!document.getElementById('vwb'))app.insertAdjacentHTML('afterbegin','<div id="vwb" class="card" style="padding:10px 12px;margin:0 0 10px"><b>👁 View only</b><div class="mute">You can look at everything here but cannot change anything.</div></div>')}
 else if(tab==='settings'){teamCard();if(!document.getElementById('rstz'))app.insertAdjacentHTML('beforeend','<div class="card" id="rstz" style="border-color:var(--bad)"><b>⚠ Danger zone</b><div class="mute" style="margin:4px 0 10px">Wipe every user and all their data and start the website from zero. Only your owner account and your settings stay.</div><button class="no" onclick="tab=\'reset\';draw();scrollTo(0,0)">⚠ Reset the whole website</button></div>')}}
{const _dT=draw;draw=function(){const r=window.ROLE;if(r&&r!=='owner'&&(tab==='settings'||tab==='reset'))tab='inbox';_dT.apply(this,arguments);try{teamUI()}catch(e){}}}
/* viewer: any button that would change something just says "view only" (the server refuses too) */
document.addEventListener('click',function(e){if(window.ROLE!=='viewer')return;const b=e.target&&e.target.closest&&e.target.closest('#app button,#app a.b');if(!b)return;const o=b.getAttribute('onclick')||'';
 if(/rpc\(|payDlg|blk\(|pub|save|clearChat|ce(Save|Set|Up|Gp|Add|Reset)|cleanNow|createDraw|closeDraw|cancelDraw|pickW|rstStart|applyAdj|setAdj|Chat\.(send|act|pick)|review|team[A-Z]|markPaid|hide|show/.test(o)&&!/showEntries|openU|openT/.test(o)){e.preventDefault();e.stopImmediatePropagation();toast('View only: this role cannot change anything')}},true);
{const st=document.createElement('style');st.textContent='body.role-viewer #chb{display:none!important}';document.head.appendChild(st)}

Object.assign(CE_HELP,{
 'send invite':'اس جی میل کو دعوت بھیجیں۔ وہ شخص ایپ میں اسی جی میل سے لاگ اِن کرے گا تو اسے قبول یا رد کرنے کا آپشن ملے گا۔',
 'make viewer':'اس ممبر کو صرف دیکھنے والا بنا دیں۔ وہ کچھ بدل نہیں سکے گا۔',
 'make manager':'اس ممبر کو مینیجر بنا دیں۔ وہ ڈپازٹ، ودڈرا اور ثبوت منظور کر سکے گا اور چیٹ کا جواب دے سکے گا۔',
 'remove member':'اس ممبر کی ایڈمن پینل تک رسائی فوراً ختم کر دیں۔',
 'revoke':'بھیجی ہوئی دعوت واپس لے لیں۔',
 'log out':'اس اکاؤنٹ سے باہر نکلیں۔'});
['send invite','make viewer','make manager','remove member','revoke','log out'].forEach(k=>{if(CE_HELP_KEYS.indexOf(k)<0)CE_HELP_KEYS.push(k)});CE_HELP_KEYS.sort((a,b)=>b.length-a.length);
CE_TABHELP.settings+=' ٹیم: یہاں سے جی میل پر مینیجر یا ویور کی دعوت بھیجیں۔';


/* ===== Inbox hub: tiles with counts; each tile opens its own page ===== */
var IBX='';
const IBX_DEF=[['dep','📥','Deposits','Money users sent you'],['wd','📤','Withdrawals','Users asking to be paid'],['rev','🧩','Tasks to review','Tasks users want published'],['proof','🧾','Proofs','Proofs for your own tasks']];
function ibx(k){IBX=k;draw();scrollTo(0,0)}
function ibxView(html){
 try{
  const parts=html.split('<h2>'),head=parts[0],secs=parts.slice(1);
  if(secs.length!==4)return html;
  const body=secs.map(x=>x.slice(x.indexOf('</h2>')+5)),cnt=secs.map(x=>{const m=/\((\d+)\)/.exec(x.slice(0,x.indexOf('</h2>')));return m?+m[1]:0});
  const i=IBX_DEF.findIndex(d=>d[0]===IBX);
  if(i>=0){const d=IBX_DEF[i];
   return `<div class="row" style="margin-top:6px"><button class="o" onclick="ibx('')">← Back</button>${B('o','Refresh','load()')}</div><h1 style="margin:10px 0 4px">${d[1]} ${d[2]} (${cnt[i]})</h1>`+(cnt[i]?body[i]:`<div class="card" style="text-align:center;padding:26px 14px"><div style="font-size:34px">✅</div><b>All clear</b><div class="mute">Nothing is waiting here.</div></div>`)}
  const tot=cnt.reduce((a,b)=>a+b,0);
  return head+`<div class="ibx">${IBX_DEF.map((d,k)=>`<button class="ibt${cnt[k]?' has':''}" onclick="ibx('${d[0]}')"><span class="ic">${d[1]}</span> <b>${d[2]}</b> <i class="cn">${cnt[k]}</i> <span class="mute">${cnt[k]?'Tap to review':'All clear ✓'}</span></button>`).join('')}</div>`+(tot?'':'<div class="mute" style="text-align:center;margin:4px 0 12px">Nothing is waiting for you right now. 🎉</div>')
 }catch(e){return html}}
{const _dI=draw;draw=function(){if(tab!=='inbox')IBX='';_dI.apply(this,arguments)}}
{const st=document.createElement('style');st.textContent='.ibx{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:10px 0 14px}.ibt{position:relative;display:flex!important;flex-direction:column;align-items:flex-start;gap:3px;padding:16px 14px!important;min-height:112px;border-radius:18px!important;border:1px solid var(--line)!important;background:var(--card)!important;color:var(--ink)!important;text-align:left;font:inherit;box-shadow:none!important;transition:transform .12s}.ibt:active{transform:scale(.97)}.ibt .ic{font-size:28px;line-height:1}.ibt b{font-size:15px;margin-top:6px}.ibt .mute{font-size:12px}.ibt .cn{position:absolute;top:12px;right:12px;min-width:28px;height:28px;padding:0 8px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:var(--soft);color:var(--ink);font-style:normal;font-weight:800;font-size:14px}.ibt.has{border-color:var(--gold,#f3c969)!important}.ibt.has .cn{background:var(--bad,#e5484d);color:#fff}';document.head.appendChild(st)}
Object.assign(CE_HELP,{
 'deposits':'ڈپازٹ کا صفحہ کھولیں۔ یہاں صارفین کے بھیجے ہوئے پیسے منظور یا مسترد کریں۔',
 'withdrawals':'ودڈرا کا صفحہ کھولیں۔ یہاں صارفین کی رقم نکلوانے کی درخواستیں ہیں۔',
 'tasks to review':'صارفوں کے بنائے ہوئے ٹاسک کا صفحہ کھولیں۔ منظور ہونے پر ٹاسک سب کو نظر آتا ہے۔',
 'proofs':'آپ کے اپنے ٹاسک کے ثبوتوں کا صفحہ کھولیں۔ منظوری پر صارف کو پوائنٹس ملتے ہیں۔',
 '← back':'اس صفحے سے واپس ان باکس کے بٹنوں پر جائیں۔'});
['deposits','withdrawals','tasks to review','proofs','← back'].forEach(k=>{if(CE_HELP_KEYS.indexOf(k)<0)CE_HELP_KEYS.push(k)});CE_HELP_KEYS.sort((a,b)=>b.length-a.length);
CE_TABHELP.inbox='ان باکس: سب سے اوپر ویب سائٹ کا حساب (ڈیش بورڈ)، اس کے نیچے ڈپازٹ، ودڈرا، ٹاسک اور ثبوت کے بٹن جن پر ہندسہ بتاتا ہے کتنے کام باقی ہیں۔ بٹن دبائیں تو الگ صفحہ کھلتا ہے۔';

/* ===== guide-default.js: built-in guide pages (English + Urdu). The admin can edit, add, delete and add pictures. ===== */
window.CE_GUIDE_DEF=[
 {t:'Welcome to CrownEarn 👑',b:'Complete simple tasks, collect points and withdraw your earnings to JazzCash or Easypaisa.\nThis short guide shows you how everything works. It takes one minute.',tu:'کراؤن ارن میں خوش آمدید 👑',bu:'آسان ٹاسک مکمل کریں، پوائنٹس جمع کریں اور اپنی کمائی جاز کیش یا ایزی پیسہ میں نکلوائیں۔\nیہ مختصر گائیڈ بتاتی ہے کہ سب کچھ کیسے چلتا ہے۔ اس میں صرف ایک منٹ لگتا ہے۔'},
 {t:'1. Do tasks ✅',b:'- Open the Tasks tab and pick a task.\n- Follow the steps exactly as written.\n- Send your proof, for example a screenshot.\n- When your proof is approved, the points are added to your wallet.',tu:'1. ٹاسک کریں ✅',bu:'- ٹاسک والا ٹیب کھولیں اور کوئی ٹاسک چنیں۔\n- جو مراحل لکھے ہیں بالکل ویسے کریں۔\n- اپنا ثبوت بھیجیں، مثلاً اسکرین شاٹ۔\n- ثبوت منظور ہوتے ہی پوائنٹس آپ کے والیٹ میں آ جاتے ہیں۔'},
 {t:'2. Daily bonus 🎁',b:'Open the app every day and claim your daily bonus.\nKeep your streak going to earn more.',tu:'2. روزانہ بونس 🎁',bu:'ہر روز ایپ کھولیں اور اپنا روزانہ بونس لیں۔\nلگاتار آتے رہیں گے تو زیادہ ملے گا۔'},
 {t:'3. Invite friends 🤝',b:'Share your referral code from the Refer tab.\nYou earn a bonus when your friend joins with your code. The exact reward is shown in the Refer tab.',tu:'3. دوستوں کو بلائیں 🤝',bu:'ریفر والے ٹیب سے اپنا ریفرل کوڈ شیئر کریں۔\nآپ کا دوست آپ کے کوڈ سے شامل ہو تو آپ کو بونس ملتا ہے۔ اصل انعام ریفر والے ٹیب میں لکھا ہوتا ہے۔'},
 {t:'4. Lucky draw 🎟️',b:'Join a lucky draw from the Draw tab.\nWhen the draw closes, a winner is picked and gets a notification.',tu:'4. لکی ڈرا 🎟️',bu:'ڈرا والے ٹیب سے کسی لکی ڈرا میں شامل ہوں۔\nڈرا بند ہونے پر ایک فاتح چنا جاتا ہے اور اسے نوٹیفکیشن ملتی ہے۔'},
 {t:'5. Wallet and withdrawals 💳',b:'- Your points are worth the PKR amount shown at the top of the Withdraw screen.\n- Open Wallet, press Withdraw, choose the amount and JazzCash or Easypaisa.\n- Check the summary, then confirm.\n- Our team reviews every request. The expected time is shown on the screen.',tu:'5. والیٹ اور رقم نکلوانا 💳',bu:'- آپ کے پوائنٹس کی رقم ودڈرا اسکرین کے اوپر لکھی ہوتی ہے۔\n- والیٹ کھولیں، ودڈرا دبائیں، رقم اور جاز کیش یا ایزی پیسہ چنیں۔\n- خلاصہ دیکھیں، پھر تصدیق کریں۔\n- ہماری ٹیم ہر درخواست جانچتی ہے۔ متوقع وقت اسکرین پر لکھا ہوتا ہے۔'},
 {t:'6. Stay safe 🔒',b:'- Never share your password or any code you receive.\n- Use one account per person.\n- Fake or copied proofs lead to a ban.\n- Need help? Tap the customer service button in the app.',tu:'6. محفوظ رہیں 🔒',bu:'- اپنا پاس ورڈ یا موصول ہونے والا کوئی کوڈ کسی کو نہ بتائیں۔\n- ہر شخص کا صرف ایک اکاؤنٹ ہو۔\n- جعلی یا نقل شدہ ثبوت پر اکاؤنٹ بند ہو سکتا ہے۔\n- مدد چاہیے؟ ایپ میں کسٹمر سروس کا بٹن دبائیں۔'}
];

/* ===== admin v24: header nav (App / Log out), role badge, Settings hub ===== */
var SSEC='';
const SS_DEF=[['team','👥','Team','Managers and viewers'],['guide','📖','Guide pages','What users see after login'],['terms','📜','Terms &amp; Conditions','Rules users accept'],['contact','💬','Support contacts','WhatsApp and email']];
{const st=document.createElement('style');st.textContent=
'.ah{flex-wrap:wrap}#hnav{display:flex;gap:6px;margin-inline-start:auto;align-items:center}#hnav button{padding:6px 11px;font-size:13px;white-space:nowrap}#hnav #uhb{margin:0}'
+'.rb{display:inline-block;margin-inline-start:6px;padding:1px 9px;border-radius:99px;font-size:11px;font-weight:800;background:linear-gradient(135deg,var(--gold),var(--gd));color:#2b1c00;vertical-align:middle}.rb.m{background:linear-gradient(135deg,#6a4cf5,#4b33c4);color:#fff}.rb.v{background:var(--soft);color:var(--ink);border:1px solid var(--line)}'
+'.ssg{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}.sst{display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:start;padding:14px;border-radius:20px;background:var(--card);border:2px solid var(--line);color:var(--ink);box-shadow:0 6px 18px rgba(0,0,0,.12)}.sst .i{font-size:24px}.sst b{font-size:15px}.sst span.m{font-size:12px;color:var(--mute)}'
+'.ssb{display:flex;align-items:center;gap:10px;margin:10px 0}'
+'#app:not([data-ss])>#teamc,#app:not([data-ss])>#ce-gp,#app:not([data-ss])>#ce-terms-ed,#app:not([data-ss])>#ce-contact{display:none!important}'
+['team:#teamc','guide:#ce-gp','terms:#ce-terms-ed','contact:#ce-contact'].map(x=>{const[k,i]=x.split(':');return '#app[data-ss="'+k+'"]>:not(h1):not(#ssb):not('+i+'){display:none!important}'}).join('');
document.head.appendChild(st)}
function ssOpen(k){SSEC=k;ssApply();scrollTo(0,0)}
function ssApply(){const app=document.getElementById('app');if(!app)return;
 if(tab!=='settings'||(window.ROLE&&window.ROLE!=='owner')){delete app.dataset.ss;['sshub','ssb'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});return}
 const h=app.querySelector('h1');if(!h)return;['sshub','ssb'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});
 if(SSEC){app.dataset.ss=SSEC;const d=SS_DEF.find(x=>x[0]===SSEC)||SS_DEF[0];h.insertAdjacentHTML('afterend','<div id="ssb" class="ssb"><button class="o" onclick="ssOpen(\'\')">← Settings</button><b>'+d[1]+' '+d[2]+'</b></div>')}
 else{delete app.dataset.ss;h.insertAdjacentHTML('afterend','<div id="sshub" class="ssg">'+SS_DEF.map(d=>'<button class="sst" aria-label="'+d[2].replace(/&amp;/g,'&')+'" onclick="ssOpen(\''+d[0]+'\')"><span class="i">'+d[1]+'</span><b>'+d[2]+'</b><span class="m">'+d[3]+'</span></button>').join('')+'</div>')}}
function hdrNav(){const h=document.querySelector('.ah');if(!h)return;let n=document.getElementById('hnav');
 if(!n){n=document.createElement('div');n.id='hnav';h.appendChild(n)}
 const u=document.getElementById('uhb');if(u&&u.parentNode!==n)n.appendChild(u);
 const old=document.getElementById('lgo');if(old)old.remove();
 if(!document.getElementById('happ'))n.insertAdjacentHTML('afterbegin','<button id="happ" class="o" aria-label="Back to app" onclick="location.href=\'index.html\'">← App</button>');
 if(!document.getElementById('hout'))n.insertAdjacentHTML('beforeend','<button id="hout" class="o" aria-label="Log out" onclick="sb.auth.signOut().then(()=>location.href=\'index.html\')">Log out</button>');
 const r=window.ROLE,sub=document.querySelector('.ah .as');
 if(r&&sub&&!sub.querySelector('.rb')){if(r!=='owner')sub.textContent='Control room';sub.insertAdjacentHTML('beforeend','<span class="rb '+(r==='manager'?'m':r==='viewer'?'v':'')+'">'+(r==='owner'?'👑 Owner':r==='manager'?'🛡 Manager':'👁 Viewer')+'</span>')}}
{const _d24=draw;draw=function(){if(tab!=='settings')SSEC='';_d24.apply(this,arguments);try{hdrNav();ssApply();const a=document.getElementById('app');if(a){[...a.querySelectorAll('.card')].forEach(c=>{if(c.querySelector(':scope>button[onclick*="signOut"]')&&c.querySelector('a[href="index.html"]'))c.remove()})}}catch(e){}}}
Object.assign(CE_HELP,{'← app':'ایپ پر واپس جائیں۔ آپ لاگ اِن ہی رہتے ہیں۔','log out':'ایڈمن پینل سے لاگ آؤٹ ہوں۔','team':'ٹیم کا صفحہ: مینیجر یا ویور کو دعوت بھیجیں، ان کا درجہ بدلیں یا انہیں ہٹائیں۔','guide pages':'لاگ اِن کے بعد صارفین کو دکھائی جانے والی گائیڈ کے صفحے بدلیں، نئے صفحے اور تصویر جوڑیں۔','terms & conditions':'رجسٹریشن پر صارفین جو شرائط مانتے ہیں ان کا متن بدلیں۔','support contacts':'کسٹمر سروس کے لیے وٹس ایپ نمبر اور ای میل بدلیں۔','← settings':'سیٹنگز کے بٹنوں پر واپس جائیں۔'});
['← app','log out','team','guide pages','terms & conditions','support contacts','← settings'].forEach(k=>{if(CE_HELP_KEYS.indexOf(k)<0)CE_HELP_KEYS.push(k)});CE_HELP_KEYS.sort((a,b)=>b.length-a.length);

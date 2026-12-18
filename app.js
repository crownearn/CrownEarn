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
  pearl:`html body .lk{--lkc:#2563eb;box-shadow:0 14px 34px rgba(37,99,235,.16)!important;border:1px solid #c5d6ff!important}html body .lk:before{inset:7px;border-radius:17px;background:none!important;border:1px solid rgba(37,99,235,.16)}html body .lkrow:before,html body .lkrow:after{display:none}html body .lkrow{border-top:1px dashed rgba(37,99,235,.38)}html body .lkpn{background:linear-gradient(180deg,#fff,#f1f6ff);border:1px solid #d3e1ff;box-shadow:0 2px 10px rgba(37,99,235,.08),inset 0 1px 0 #fff}html body .lkm2 span{background:#e8f0ff;border-color:#c9daff;color:#1d4ed8}html body .lkt{margin:-16px -14px 10px;padding:11px 14px;background:linear-gradient(90deg,#2563eb,#06b6d4);border-radius:21px 21px 0 0;color:#fff}html body .lkt b,html body .lkg{background:none;-webkit-text-fill-color:#fff;color:#fff}html body .lkt:before{background:linear-gradient(90deg,transparent,#fff)}html body .lkt:after{background:linear-gradient(270deg,transparent,#fff)}html body .lk:before{inset:5px;border-radius:18px}html #app button.g:not(.hero *):not(.wc *):not(.mc *),html #sheet button.g,html .ov button.g{background:linear-gradient(135deg,#1d4ed8,#0e7490)!important;color:#fff!important}html #app .tp button.on,html #app .tp button.on *,html #app .tp button.on i{color:#fff!important;-webkit-text-fill-color:#fff!important;text-shadow:none}html #app .tx.in>b{color:#15803d!important}html #app .tx.out>b{color:#c62839!important}html .rw{color:#8a5a00}`,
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
  html body:not(.adm) nav{padding:0}
  html body:not(.adm) nav div{border-radius:0;max-width:none;width:100%;padding:6px 10px calc(8px + env(safe-area-inset-bottom,0px));background:#06041a;border:0;border-top:1px solid rgba(0,229,255,.6);box-shadow:0 -8px 24px rgba(0,229,255,.18);clip-path:none}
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
  html body:not(.adm) nav{padding:0}
  html body:not(.adm) nav div{max-width:none;width:100%;border-radius:22px 22px 0 0;padding:8px 18px calc(10px + env(safe-area-inset-bottom,0px));background:rgba(42,15,34,.97);border:0;border-top:1px solid rgba(255,107,154,.4);justify-content:space-around;box-shadow:0 -10px 28px rgba(255,107,154,.25)}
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
  html .tp button,html .ms button{color:#0f1b33}html .tp button.on,html .ms button.on,html .tp button.on i{color:#fff}
  html body button.clr{color:#c0263f;background:#ffe3e8;border-color:rgba(192,38,63,.4)}
  html .actt{background:#fff;border:1px solid rgba(15,27,51,.1);color:#0f1b33}
  html .actt small{background:#2563eb;color:#fff}
  html input,html select,html textarea{background:#fff;color:#0f1b33;border:1px solid rgba(15,27,51,.18)}
  html .sh,html .win{background:#fff;color:#0f1b33}
  html .days b{background:#eef2fa;color:#6b7a99}
  html .brand{color:#1d4ed8}html .brand i{background:linear-gradient(135deg,#2563eb,#06b6d4);color:#fff;box-shadow:none}
  html body:not(.adm) nav{padding:0}
  html body:not(.adm) nav div{max-width:none;width:100%;background:#fff;border:0;border-top:1px solid rgba(15,27,51,.1);border-radius:22px 22px 0 0;padding:6px 10px calc(8px + env(safe-area-inset-bottom,0px));box-shadow:0 -8px 26px rgba(15,27,51,.14)}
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
  html body:not(.adm) nav{padding:0}
  html body:not(.adm) nav div{max-width:none;width:100%;border-radius:22px 22px 0 0;padding:6px 12px calc(8px + env(safe-area-inset-bottom,0px));background:rgba(18,10,38,.97);border:0;border-top:1px solid rgba(196,181,253,.35);box-shadow:0 -10px 30px rgba(139,92,246,.3)}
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
/* ===== chat.js ===== */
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
const QS={withdraw:['How do I withdraw?','پیسے کیسے نکلوائیں؟'],deposit:['How do I deposit?','ڈیپازٹ کیسے کریں؟'],rejected:['My proof was rejected','میرا ثبوت رد ہو گیا'],referral:['How does referral work?','ریفرل کیسے کام کرتا ہے؟'],agent:['Talk to an agent','ایجنٹ سے بات کریں']};
const lg=()=>{try{return localStorage.getItem('lang')==='ur'?1:0}catch(e){return 0}};
async function chips(){const q=$c('chq');if(!q)return;q.innerHTML=Object.keys(QS).map(k=>`<button onclick="Chat.faq('${k}')">${QS[k][lg()]}</button>`).join('');
 const h=$c('chh');if(!h)return;if(HRS===null&&typeof D!=='undefined'&&D&&D.cfg&&D.cfg.support_hours)HRS=D.cfg.support_hours;try{if(HRS===null){const{data}=await sb.from('settings').select('text_value').eq('key','support_hours').maybeSingle();HRS=(data&&data.text_value)||''}}catch(e){HRS=''}
 if(HRS)h.textContent=(lg()?'⏰ سپورٹ کے اوقات: ':'⏰ Support hours: ')+HRS}
async function faq(k){if(busy||me!=='user')return;busy=true;const r=await sb.rpc('bot_faq',{p_key:k,p_lang:lg()?'ur':'en'});busy=false;if(r.error){toast(r.error.message);return}await load(true)}
function menu(id){const m=list.find(x=>x.id===id);if(!m)return;const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:60;display:flex;align-items:flex-end;justify-content:center';o.onclick=e=>{if(e.target===o)o.remove()};
 const can=m.kind==='text'&&Date.now()-new Date(m.created_at)<9e5;
 o.innerHTML=`<div style="background:var(--card);color:var(--ink);width:100%;max-width:520px;border-radius:22px 22px 0 0;padding:16px;display:grid;gap:8px">${can?'<button class="o" id="mE">✏️ Edit (within 15 minutes)</button>':''}<button class="o" id="mD" style="color:#e0475b">🗑 Delete</button><button class="o" id="mC">Cancel</button></div>`;document.body.appendChild(o);
 const e2=$c('mE');if(e2)e2.onclick=()=>{ED=id;o.remove();const i=$c('chi');i.value=m.body;i.placeholder='Editing message…';i.focus();typing()};
 $c('mD').onclick=async()=>{o.remove();const r=await sb.rpc('delete_message',{p_id:id});if(r.error)toast(r.error.message);else load()};
 $c('mC').onclick=()=>o.remove()}
return{open,close,typing,act,send,stop,menu,play,pick,view,faq,ref:v=>{ref=v}}})();
;
/* ===== sfx.js ===== */
/* CrownEarn sounds + vibration.
   Only a few special moments make a sound (success popup, daily bonus, lucky draw join,
   new notification, errors). Everything is synthesised with Web Audio, so there are no sound files.
   One switch (the speaker button at the top) turns sound and vibration on or off. */
(function () {
  if (window.SFX) return;
  var KEY = 'ce_sfx', on = true, ctx = null;
  on = true; /* sound is always on (device volume / silent mode decides) */
  var AC = window.AudioContext || window.webkitAudioContext;

  function ac() {
    if (!AC) return null;
    try {
      if (!ctx) ctx = new AC();
      if (ctx.state === 'suspended') ctx.resume();
    } catch (e) { return null; }
    return ctx;
  }

  var mst = null;
  function master(c) {
    if (mst && mst.c === c) return mst.n;
    var g = c.createGain(); g.gain.value = 2.1;
    var k = c.createDynamicsCompressor(); k.threshold.value = -14; k.ratio.value = 4; k.attack.value = 0.003; k.release.value = 0.2;
    g.connect(k); k.connect(c.destination); mst = { c: c, n: g }; return g;
  }
  /* one soft note: frequency, start offset, length, wave, loudness, optional glide-to frequency */
  function note(c, f, at, len, type, vol, to) {
    var t0 = c.currentTime + at, o = c.createOscillator(), g = c.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(f, t0);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t0 + len);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + len);
    o.connect(g); g.connect(master(c));
    o.start(t0); o.stop(t0 + len + 0.03);
  }

  var SND = {
    /* happy popup (request sent, task sent) */
    win: function (c) { [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) { note(c, f, i * 0.085, 0.32, 'triangle', 0.09); }); note(c, 1318.5, 0.36, 0.45, 'sine', 0.05); },
    /* coin ping (daily bonus) */
    coin: function (c) { note(c, 988, 0, 0.09, 'square', 0.035); note(c, 1319, 0.08, 0.38, 'square', 0.035); note(c, 1976, 0.08, 0.3, 'sine', 0.04); },
    /* lucky draw joined: sparkling rise */
    join: function (c) { [523.25, 659.25, 783.99, 1046.5, 1318.5, 1568].forEach(function (f, i) { note(c, f, i * 0.07, 0.28, 'triangle', 0.075); }); note(c, 2093, 0.46, 0.5, 'sine', 0.04); },
    /* small confirmation */
    success: function (c) { note(c, 659.25, 0, 0.14, 'triangle', 0.08); note(c, 987.77, 0.1, 0.26, 'triangle', 0.08); },
    /* new notification: two-note bell */
    notify: function (c) { note(c, 880, 0, 0.35, 'sine', 0.09); note(c, 1318.5, 0.14, 0.55, 'sine', 0.07); },
    /* something went wrong: soft low thud, not harsh */
    error: function (c) { note(c, 220, 0, 0.18, 'sine', 0.09, 150); note(c, 165, 0.14, 0.24, 'sine', 0.08, 110); }
  };

  var VIB = {
    win: [25, 40, 25, 40, 60], coin: [18, 30, 18], join: [20, 40, 20, 40, 20, 40, 70],
    success: [20, 40, 20], notify: [30, 60, 30], error: [70, 50, 70]
  };

  function play(name) {
    if (!on) return;
    try { if (navigator.vibrate && VIB[name]) navigator.vibrate(VIB[name]); } catch (e) {}
    try { var c = ac(); if (c && SND[name]) SND[name](c); } catch (e) {}
  }

  function label(b) { if (b) b.textContent = on ? '🔊' : '🔇'; }

  window.SFX = {
    play: play,
    isOn: function () { return on; },
    toggle: function () { return true; }
  };

  /* Browsers only allow sound after the first tap: prepare the audio engine on the first touch */
  var arm = function () { ac(); document.removeEventListener('pointerdown', arm, true); };
  document.addEventListener('pointerdown', arm, true);
})();
;
/* ===== app.js ===== */
/* ===== app1 ===== */
const SB_URL='https://moumogjmoawzxgdpilyl.supabase.co',SB_KEY='sb_publishable_qkWWMMgwtQV9SqvY3FcBKw_MsaNjdTt';
window.addEventListener('error',e=>{const a=document.getElementById('app');if(a&&a.textContent.trim()==='Loading…')a.innerHTML='<div class="card">Something went wrong.<div class="mute">'+String(e.message).replace(/</g,'&lt;')+'</div></div>'});
if(typeof supabase==='undefined'){document.getElementById('app').innerHTML='<div class="card"><b>Could not load the app library.</b><div class="mute">Your network blocked a script file. Try Wi-Fi or mobile data, then reload the page.</div></div>';throw new Error('library missing')}
const sb=supabase.createClient(SB_URL,SB_KEY);
const $=id=>document.getElementById(id)
const L=(e,u)=>{try{return localStorage.getItem('lang')==='ur'?u:e}catch(x){return e}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TIER=lv=>lv>=10?['Diamond','#bfe9ff','#2a7fb8']:lv>=6?['Platinum','#e8e8f5','#6b6b8a']:lv>=3?['Gold','#ffe9ad','#8a5a00']:['Bronze','#f0c9a0','#7a4a1e'];
const tierBadge=lv=>{const[nm,bg,fg]=TIER(lv);return `<span style="display:inline-flex;align-items:center;gap:4px;font-size:11px;font-weight:800;padding:2px 9px 2px 6px;border-radius:99px;background:${bg};color:${fg};white-space:nowrap"><svg width="11" height="11" viewBox="0 0 100 100" aria-hidden="true"><path d="M14 72L8 30l24 20 18-30 18 30 24-20-6 42z" fill="${fg}"/></svg>${nm}</span>`};

const emptyCard=(icon,msg)=>`<div class="card mute" style="text-align:center;padding:26px 16px"><div style="font-size:30px;margin-bottom:8px;opacity:.75">${icon}</div>${esc(msg)}</div>`;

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

const REF=(new URLSearchParams(location.search).get('ref')||(()=>{try{return localStorage.getItem('ref')}catch(e){return ''}})()||'').slice(0,12);
try{if(REF)localStorage.setItem('ref',REF)}catch(e){}
let U=null,P=null,D={cfg:{},refs:[]},tab='home',M='JazzCash',T='App install',mode=REF?'signup':'login',shown=0;
const rate=()=>+(D.cfg.pkr_per_point??0.01),rs=p=>Math.round(p*rate()),MINW=()=>{const t=window.CE&&CE.tiers&&CE.tiers.length?CE.tiers.filter(x=>+x.a>0):[];return t.length?Math.min(...t.map(x=>Math.ceil(((+x.a||0)+(+x.f||0))/rate()))):(D.cfg.min_withdraw_points||1000)};
const ICON={'App install':'📲','Sign up':'📝','Survey':'📋','Other':'⭐'};
const KIND={daily_bonus:'Daily bonus',task_reward:'Task reward',deposit:'Deposit',withdraw_request:'Withdrawal',withdraw_refund:'Withdrawal refund',task_created:'Task created',task_refund:'Task refund',referral:'Friend commission',referral_bonus:'Friend bonus'};
const mascotSvg=s=>`<img src="logo-mark.svg?v=17" width="${s}" height="${s}" class="mas" alt="" style="object-fit:contain">`;
const mascot=(s,k)=>{const u=window.CE&&CE.logo?CE.logo(k||'main'):'';return u?`<img src="${esc(u)}" width="${s}" height="${s}" class="mas" alt="" style="object-fit:contain;border-radius:22%">`:mascotSvg(s)};
function toast(m){
 const bad=/error|not enough|invalid|cannot|can't|fail|reject|already|wrong|must|blocked|please enter|please tick|enter a|do not match/i.test(m);
 const ic=bad?'✕':'✓';
 const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');
 d.style.cssText='display:flex;align-items:center;gap:10px;text-align:left';
 d.innerHTML='<span style="flex:none;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font:800 13px/1 inherit;color:#fff;background:'+(bad?'#e0304a':'#1fae4b')+'">'+ic+'</span><span style="flex:1">'+esc(m)+'</span>';
 document.body.appendChild(d);setTimeout(()=>{d.style.opacity='0';d.style.transform='translate(-50%,-6px)';setTimeout(()=>d.remove(),200)},3200)
}
function boom(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=document.createElement('div');c.className='cf';for(let i=0;i<44;i++){const s=document.createElement('i');s.style.cssText=`left:${Math.random()*100}%;background:${['#ffc83d','#6a4cf5','#16b980','#ff6b8b','#4dabf7'][i%5]};animation-delay:${Math.random()*.4}s;transform:rotate(${Math.random()*360}deg)`;c.appendChild(s)}document.body.appendChild(c);setTimeout(()=>c.remove(),2400)}
function countTo(el,to){const from=shown;let t0=null;shown=to;const first=!countTo.d;countTo.d=1;if(first||from===to||matchMedia('(prefers-reduced-motion:reduce)').matches){el.textContent=to;return}
const f=t=>{if(!t0)t0=t;const k=Math.min(1,(t-t0)/800);el.textContent=Math.round(from+(to-from)*k);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
function win(a,b,snd){$('sheet').innerHTML=`<div class="ov mid" onclick="closeW()"><div class="win">${mascot(110)}<div class="hd">${a}</div><div class="mute">${b}</div><button class="g w" style="margin-top:14px">Awesome!</button></div></div>`;boom();try{window.SFX&&SFX.play(snd||'win')}catch(e){}}
const closeW=()=>$('sheet').innerHTML='';
const go=t=>{tab=t;draw();scrollTo(0,0)};
function pick(b,fn){b.parentNode.querySelectorAll('button').forEach(x=>x.className='');b.className='on';fn()}
function sheet(t,sub,inner,btn,call){$('sheet').innerHTML=`<div class="ov" onclick="if(event.target===this)closeW()"><div class="sh"><div class="hd">${t}</div><div class="mute">${sub}</div>${inner}${btn?`<button class="g w" style="margin-top:14px" onclick="${call}">${btn}</button>`:''}</div></div>`}
const PL={JazzCash:`<img class="pl" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHAAAABwCAMAAADxPgR5AAAAYFBMVEX///////7//v7//v3//f3//vv//Pv/9uT+3ab/0Tn/zgn/xw3/xwz/xgv/xgr/xgf/xAz/wwD8uVH2f2PyUkPwNjTuJyvuJinuJSjuJCjuIyfuIybuICXtGiLtFyDtExhQ9QDAAAAEEklEQVR42u2ZbZOyIBSG0UQwU2NFXkzh///LB2zbyoRcpf3wDPeHHWe26eq8cfAcAKKioqKioqKioqK26gATeHD+N83yu7I0AC+5/oVLsDyfE7I8281DXwVGC8jrVyOEcXsVxghNP2OXPxNUEkKaAtvnR5yF4ZZ2F6VvUkNHW2TdvB0IQUHKsqwJscgfI7MMpLhlltELzhg3Mn/6QemBmg/m6XaPFuRU13Vp7CwQSBLw7TRMzXdzLmT/KCmYVHpC7gQa5ImUVyONwxBVivNn2E2Cq9E4Nt8LNMjGGglzkLcXxUXvFJe6wyDdDayrkpTIelP3vPeKDardljpPQGMkqXE7Kib9PN6bQG5LnBmwrhpCxzfmCakvLc5BEGBdnY50FF53TjkDwP6kuclLlGKqimxrJVpgOQPWp85JFCZbcrDjQF0Cno9nPiynDR/6HUXvtNAQl4F8ZHjHseYEGuJiGMXA0C7znECDXHCqvAx4L88FXDRR6P08p4X1uZubyHS7n+d26YuJYqQh7jROC1+iKFQAh/pcOjORB3Gouce4gc+1KAeUZp8EztLGGhiC5wE++9REMM0/DTzfgTZFQ9y6vS41QQxcg2+Aj4URqCbeAOufrJH21P64S+tjN4hbCLv888Dz8afxC0UD8fzAn7rgKlAVrrXwb4APMeTGpX8AvGepjWEgQV8dsntZBMtS6DtpHtrTgAL5FPrO0kHcm0Wgs3tttwjWnUzLf323eEnSKYhhzrYEoLKpHCHk/WMDDnN6wwSvaYdTYQS5Yfhy5vkVKkyDOiSoql0enV27Fc3yjxo4vwizAFGEADtT9Cllbk14ZxihO0WXXmbsCb7rJmV4nlNm4fVw500KgnxN7w32vuaxb16D9zD2pjaybQOog4mfh+cYKsiLaf0bAmmHv7hunI336BybSKkp+i3yYHDGnbWjIOrKOxhiSra/QtoRLMLGnZUDV70ZffGL7nAO1nYra91XSWqXO6v6SBXzzvYkGzVdO9sz7ahoSOMyz85oMer0m/Gl5KOxcsWxkyQJbkjlxNkBLbbz57cDWtFpuqIkD+DL4Fy5+T1nh+Z72kExbxyF7lYdrMiZK6eHTUKaWiNH19RbsF7biemKGCbmMKvKF2Y17S2qAsPvNQKY1ghaSTbbItg1ghi1bPG6LLVrn4qYnCnLU3WVeawaQuppG/SwKElBjumg1YUzLoSUUgjOmRiUHqflzMoR0VSDhd39kGaSfSLllZbAl1VQS5nSWo3jMIzKPjHaTjWY/eIMtUxcFEVpVRRfGOXX69TLai29rp9aSjsjStt2+mG/nAff7IDIKE9uG8TFz94uMandHd4eN8zbEgjh43Pi+axdV6Yvj5sa1FXrPpwagaioqKioqKioqP9D/wD0id5UP+RGMgAAAABJRU5ErkJggg==" width="26" height="26" alt="" decoding="async">`,Easypaisa:`<img class="pl" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHAAAABwCAMAAADxPgR5AAAAYFBMVEX////+//7+/v79/f38/v38/Pzs7+7L3dN4zZwLwlcJw1cIwlcIwlUJwlMGw1Yov2gLwFcKwVcIwVUGv1NMr3YAsUddg20rKysFBQUDAwMBAgIBAQEAAQABAAAAAAIAAAC3BvZ3AAAGnklEQVR42u1Z53qDOBAE0RFgUURTLn7/t7zZFe64CDv34z5vki8OMR7N7myR8Lyvfe1rX/va1762wUQQHS0Q/wHY1ZUo+jNQsYDFSZL2sDRNkpgu/A1mQGgRoIZxfzQzDD2DfhwyCMAMYBZmGtmmmf8c+jT+MKQAu8SiAcaYE8N5GmfGJMiP4TEcHDktlK7MTBMWAsgPaRb0YoIbV9EWovj/kH6GJIKXwpmT2T80A0iQjD6AF/Vg9wSODCyH5G1EuHPYT/P+JRv347uIjDfuX7VpP6VvIQZueHDr/BbHQDjiAdEAMdheO+/hGXPfq0O8NR8jr1/HM8bM/LOunH6jUyMvMeNqYRltDZhRTldAp3lbGNH6kBCrZYxL6mgXc5uhcGoQfMqhExfqPk3imLsitaqVN22hCIWO83wtQdRo23MPRkX92g2jGTYIdYXguDd9wq0Ys4zg0QZyTBYlnzetDamBlB8vtG/MRKUSaOJ6DuiZ49m7twj1luDIzSBYGz0Y8Wf++TnJxpWhEJDofM6PVr2+7CCIBzMDcJ4XRIPk94RrDp7wkOOMFwWPvAGGhzvM3jmIFx41HL/7s6CAoPfmDBBrdUwM4dFHnACfNAHhoUSwS39/f20QHbtU5KXnEXwmu0jAH+eAoztgf15GEcJEBI8D8BZD4V1qdHpM0Er6EtAthoGXXAxp8z4V0VNJ/5BofheXuAFSCM89uh/jB5M8StxgJvvGsxvEG2XGjH10b48kjrXtokG55f2VZnjDkkaWDNftQ+x4txhf47nX0ttCOlEbPDWmgMzCxunt3OPcLQ7N/kw4M5EYB269B9dGMVrwuL/phxtqN2RKfdVcTvI2UcbhaMzsdo+zpeND6ePt9gXj09XFaWWPs4HgobjN68P1PE9s88p0amiL+rAsrZp/RDTGafDmxrlxewFE7IacATfNwVHk2zgOPHZSA351a7EFDxJNOeq8VyOxvgyIBOndjzMA2MdcTahqIT3A8sf8A3sGhxCkG45PAKgtRTqWSHrOteeAfK6waVdBgLtY+KcTEzgUCfgI0IxvHGNgoNmBYng6grJnQmbZK13Nx5R403I2JDZtRX0C1MkBkafD46kXHXpRytP+kLHsJmrkbrJxr+17AQC7KPAvzvVi8BzW9oujPWsjtYTBRsROK31RL4Qdgu3BJZVtawO2bkliO6XgAnVapYOFXqqV0leKw47/sP4oXiw6FAphg58m3jESbkVNq7rVtxq3p8/iYp45HkOHULdGKEPhzjDRLSjqe1klaHdIo4a4FnerdxtIQqYKPsUPEF+NiR/6iLxsQDL2fOeG3xFgRhxfvNe3gVe1Ki1J39WnuFUVWG740r2M19YVVpljnZ2jXxEOraXKMtXqLn7hXrwB/GSRWStYPG4+xf15DsRGK9zrP2QpQi/C+8GNvslyEo/w3ep3W9a4VRJJOrq4K/YA9JIdQpDnucwtorIad/CqEJ0uFa01zxXFhDwU3vD0A7oUp1qXRVFUVbUgAlDtnLYXnIp1DjdZv+qOyyV8C+O5m17wByap0m1WZoQHRElLJIap26xIqiurDOum9WaV1qpLLw+h7IOaTlORIKUsgLgDCm+PHfVln0KoJRnFEZ+IUqf1rqPnTYulabdrGY6CnUkJvKapy7qulXSL4Ek3DEgEVN1kWUWg1uyrVlKqK5llQJFNKwsANjVKRupexKmElxTEow5qiU/Oq4PRf/DZ+FJFIWXbtjm7BBTRTYVzn/LDAAWuzPOCWIIDC5+0jzjlRYNfSANcBTcANm0jmxL0ZF3pnetBlA2jHyM3mmIB5BRhvpI9TYCFrOuCrAFBYIJdhvjtki1dkU8UdxrRYUDWuyTJZ3AtORfXgNS0FlC2TQGGiOhmPEbstJSlykEKAiSD94pKNuRRCe4lcCjlG1k1iq7VVH034i2ISpWqIClkFpAZ1eADQnAivSBAWeNX3b6FZx+taV2VCm6t6xNgURNhiiXkAvEglkgciWRJvc3PSZYCQJW5VaS/M8CmaZAnDMjOBZ7KpCZ64t2nliEX57YipyIXQU2yT5HxNamFnInMqAFHrf4Djyyp/VDFrJB0lP6UdiiY9WIoNBU1Mb2jpvuRh7I+QaaYxtul4MChDVFtKHJScZnlDhZ6HzL7UL1TVD7hUsuU3dsSGDUSz3Vweiae0B4EdTt9ady1fO/JFLIV0m4vqDGRcauK+XIYeH9gvgjXaKDz+97fmQjCCFOG72PaiKIw+FOwr33ta1/72tf+p/Yv9QAm0nQ14GgAAAAASUVORK5CYII=" width="26" height="26" alt="" decoding="async">`};
const mbtn=(m,on,cb)=>`<button class="${on?'on':''}" onclick="pick(this,()=>{M='${m}';${cb||''}})">${PL[m]}<span>${m}</span></button>`;
const MSF=cb=>`<div class="ms">${mbtn('JazzCash',1,cb)}${mbtn('Easypaisa',0,cb)}</div>`,MS=MSF('');
async function rpc(n,a){const{error}=await sb.rpc(n,a);if(error){try{window.SFX&&SFX.play('error')}catch(e){}toast(error.message);return false}await load();return true}
const devId=()=>{try{let d=localStorage.getItem('ce_dev');if(!d){d=(window.crypto&&crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2,14));localStorage.setItem('ce_dev',d)}return d}catch(e){return ''}};
async function load(){
 if(!window.__dv){window.__dv=1;Promise.resolve(sb.rpc('register_device',{p_dev:devId()})).catch(()=>{})}
 const q=(t,f)=>f(sb.from(t).select('*'));
 const[a,b,c,d,e,f,g,h]=await Promise.all([
  sb.from('profiles').select('*').eq('id',U.id).single(),sb.from('settings').select('*'),
  sb.from('tasks').select('*').order('id',{ascending:false}),sb.from('submissions').select('*').order('id',{ascending:false}),
  sb.from('deposits').select('*').eq('user_id',U.id).order('id',{ascending:false}),
  sb.from('withdrawals').select('*').eq('user_id',U.id).order('id',{ascending:false}),
  sb.from('ledger').select('*').eq('user_id',U.id).order('id',{ascending:false}).limit(30),sb.rpc('get_referrals')]);
 if(a.error||!a.data){$('app').innerHTML=`<div class="card">Could not load your account.<div class="mute">${esc(a.error?.message||'Profile not found')}</div><button class="o w" style="margin-top:10px" onclick="logout()">Log out</button></div>`;return}
 P=a.data;D.cfg=Object.fromEntries((b.data||[]).map(x=>[x.key,+x.value]));D.tasks=c.data||[];D.subs=d.data||[];D.deps=e.data||[];D.wds=f.data||[];D.led=g.data||[];D.refs=h.data||[];draw()}
async function logout(){await sb.auth.signOut();location.reload()}
/* ---------- auth ---------- */
const EYE='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',EYE0='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path d="M3 3l18 18"/></svg>';
const PWF=(id,ph,ac)=>`<div class="pwb"><input id="${id}" type="password" placeholder="${ph}" autocomplete="${ac}"><button type="button" class="eye" aria-label="Show password" onclick="togglePw('${id}',this)">${EYE}</button></div>`;
async function openChangePw(){
 if($('cpw'))return;
 const d=document.createElement('div');d.id='cpw';d.className='ov';d.style.cssText='z-index:45;display:flex;align-items:center;justify-content:center;padding:18px';
 d.onclick=e=>{if(e.target===d)d.remove()};
 d.innerHTML=`<div class="sh" style="width:100%;max-width:360px;border-radius:22px;padding:20px"><div class="row"><div class="hd">${L('Change password','پاس ورڈ بدلیں')}</div><button class="o" style="padding:4px 12px" onclick="$('cpw').remove()" aria-label="Close">✕</button></div>
 <label>${L('Current password','موجودہ پاس ورڈ')}</label>${PWF('opw','Your current password','current-password')}
 <label>${L('New password','نیا پاس ورڈ')}</label>${PWF('npw','8+ characters','new-password')}
 <label>${L('Confirm new password','نئے پاس ورڈ کی تصدیق')}</label>${PWF('npw2','Re-enter the new password','new-password')}
 <button class="g w" style="margin-top:14px" onclick="doChangePw()">${L('Update password','پاس ورڈ اپڈیٹ کریں')}</button></div>`;
 document.body.appendChild(d);
}
async function doChangePw(){
 const op=$('opw').value,p=$('npw').value,p2=$('npw2').value;
 if(!op){toast(L('Enter your current password','اپنا موجودہ پاس ورڈ لکھیں'));return}
 if(p.length<8){toast(L('Password must be at least 8 characters','پاس ورڈ کم از کم 8 حروف کا ہو'));return}
 if(p!==p2){toast(L('Passwords do not match','دونوں پاس ورڈ ایک جیسے نہیں ہیں'));return}
 let ct;try{ct=await ceCaptcha()}catch(e){toast(e.message);return}
 const{error:ve}=await sb.auth.signInWithPassword({email:U.email,password:op,options:{captchaToken:ct}});
 if(ve){toast(L('Current password is incorrect','موجودہ پاس ورڈ غلط ہے'));return}
 const{error}=await sb.auth.updateUser({password:p});
 if(error){toast(error.message);return}
 if($('cpw'))$('cpw').remove();
 toast(L('Password updated','پاس ورڈ اپڈیٹ ہو گیا'));
}
let fpEmail='';
async function openForgotPw(){
 if($('fpw'))return;
 const d=document.createElement('div');d.id='fpw';d.className='ov';d.style.cssText='z-index:45;display:flex;align-items:center;justify-content:center;padding:18px';
 d.onclick=e=>{if(e.target===d)d.remove()};
 document.body.appendChild(d);fpStep1(d);
}
function fpStep1(d){
 d.innerHTML=`<div class="sh" style="width:100%;max-width:360px;border-radius:22px;padding:20px"><div class="row"><div class="hd">${L('Reset password','پاس ورڈ ری سیٹ کریں')}</div><button class="o" style="padding:4px 12px" onclick="$('fpw').remove()" aria-label="Close">\u2715</button></div>
 <div class="mute" style="margin:6px 0 10px">${L('We will email you a 6-digit code.','ہم آپ کو ای میل پر 6 ہندسوں کا کوڈ بھیجیں گے۔')}</div>
 <label>${L('Email','ای میل')}</label><input id="fpem" type="email" placeholder="you@email.com" value="${esc(($('em')&&$('em').value)||'')}">
 <button class="g w" style="margin-top:14px" onclick="fpSendOtp()">${L('Send code','کوڈ بھیجیں')}</button></div>`;
}
let fpBusy=false,fpLast=0,fpVerified=false;
function fpStat(k,msg){const e=$('fpst');if(!e)return;
 const c={sending:'var(--mute)',sent:'#16b980',err:'#e0475b'}[k]||'var(--mute)';
 e.style.color=c;e.innerHTML=(k==='sending'?'<span class="fpspin"></span>':k==='sent'?'\u2713 ':'')+esc(msg||'')+(k==='err'?` <a onclick="fpStep1($('fpw'))" style="text-decoration:underline">${L('Change email','ای میل بدلیں')}</a>`:'')}
async function fpSendOtp(resend){
 if(fpBusy){toast(L('Please wait, sending the code...','براہ کرم رکیں، کوڈ بھیجا جا رہا ہے...'));return}
 const inp=$('fpem'),em=resend===true?(fpEmail||''):((inp&&inp.value)||fpEmail||'').trim();
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){toast(L('Enter a valid email','درست ای میل لکھیں'));return}
 const wait=60-Math.floor((Date.now()-fpLast)/1000);
 if(resend===true&&wait>0){toast(L('Please wait '+wait+' seconds before asking for a new code','نیا کوڈ مانگنے سے پہلے '+wait+' سیکنڈ رکیں'));return}
 fpBusy=true;
 try{
  const d=$('fpw');
  /* screen changes at once; the e-mail is sent while the person already sees the code screen */
  if(d&&!$('fpotp')){fpEmail=em;fpStep2(d)}
  fpStat('sending',L('Sending the code... this can take up to 30 seconds.','کوڈ بھیجا جا رہا ہے... اس میں 30 سیکنڈ تک لگ سکتے ہیں۔'));
  let ct;try{ct=await ceCaptcha()}catch(e){fpStat('err',e.message);return}
  const{error}=await sb.auth.resetPasswordForEmail(em,ct?{captchaToken:ct}:undefined);
  if(error){fpStat('err',/rate|limit|seconds/i.test(error.message)?L('Too many requests. Wait a few minutes and try again.','بہت زیادہ درخواستیں ہو گئیں۔ چند منٹ بعد دوبارہ کوشش کریں۔'):error.message);return}
  fpEmail=em;fpLast=Date.now();fpVerified=false;
  fpStat('sent',L('Code sent. Use the NEWEST email, a new code cancels the old one.','کوڈ بھیج دیا۔ سب سے نئی ای میل کا کوڈ استعمال کریں، نیا کوڈ پرانے کو ختم کر دیتا ہے۔'));
  try{const o=$('fpotp');if(o)o.focus()}catch(e){}
 }finally{fpBusy=false}
}
function fpStep2(d){
 d.innerHTML=`<div class="sh" style="width:100%;max-width:360px;border-radius:22px;padding:20px"><div class="row"><div class="hd">${L('Enter the code','کوڈ درج کریں')}</div><button class="o" style="padding:4px 12px" onclick="$('fpw').remove()" aria-label="Close">\u2715</button></div>
 <div class="mute" style="margin:6px 0 4px">${L('Code sent to','کوڈ بھیجا گیا')} ${esc(fpEmail)}</div>
 <div id="fpst" class="mute" style="margin:0 0 8px;font-size:13px;min-height:18px"></div>
 <label>${L('Code from your email','ای میل میں آیا کوڈ')}</label><input id="fpotp" inputmode="numeric" autocomplete="one-time-code" maxlength="14" placeholder="123456" style="letter-spacing:6px;font-size:20px;text-align:center">
 <label>${L('New password','نیا پاس ورڈ')}</label>${PWF('fppw1','8+ characters','new-password')}
 <label>${L('Confirm new password','نئے پاس ورڈ کی تصدیق')}</label>${PWF('fppw2','Re-enter the new password','new-password')}
 <button class="g w" style="margin-top:14px" onclick="fpFinish()">${L('Reset password','پاس ورڈ ری سیٹ کریں')}</button>
 <div class="mute" style="margin-top:10px;text-align:center"><a onclick="fpSendOtp(true)">${L('Resend code','کوڈ دوبارہ بھیجیں')}</a></div></div>`;
}
async function fpFinish(){
 if(fpBusy)return;
 const otp=($('fpotp').value||'').replace(/\D/g,''),p=$('fppw1').value,p2=$('fppw2').value;
 if(!fpVerified&&!/^\d{6,10}$/.test(otp)){toast(L('Enter the code from your email','ای میل میں آیا کوڈ درج کریں'));return}
 if(p.length<8){toast(L('Password must be at least 8 characters','پاس ورڈ کم از کم 8 حروف کا ہو'));return}
 if(p!==p2){toast(L('Passwords do not match','دونوں پاس ورڈ ایک جیسے نہیں ہیں'));return}
 fpBusy=true;
 try{
  /* a code works only ONCE. If the password step fails afterwards, the person is already verified, so we do not ask Supabase for the code again */
  if(!fpVerified){
   const{error:ve}=await sb.auth.verifyOtp({email:fpEmail,token:otp,type:'recovery'});
   if(ve){toast(/expired|invalid/i.test(ve.message)?L('Wrong or expired code. Use the code from the NEWEST email, or ask for a new code.','کوڈ غلط ہے یا ختم ہو چکا۔ سب سے نئی ای میل کا کوڈ استعمال کریں یا نیا کوڈ منگوائیں۔'):ve.message);return}
   fpVerified=true;
  }
  const{error}=await sb.auth.updateUser({password:p});
  if(error){toast(/different|same/i.test(error.message)?L('The new password must be different from the old one. The code is already accepted, just type another password.','نیا پاس ورڈ پرانے سے مختلف ہو۔ کوڈ قبول ہو چکا ہے، بس دوسرا پاس ورڈ لکھیں۔'):error.message+(L(' (code already accepted, just fix the password and press the button again)',' (کوڈ قبول ہو چکا ہے، پاس ورڈ ٹھیک کر کے دوبارہ بٹن دبائیں)')));return}
  fpVerified=false;
  if($('fpw'))$('fpw').remove();
  try{window.SFX&&SFX.play('success')}catch(e){}
  toast(L('Password changed ✅','پاس ورڈ بدل گیا ✅'));
 }finally{fpBusy=false}
}

function togglePw(id,b){const i=$(id),s=i.type==='password';i.type=s?'text':'password';b.innerHTML=s?EYE0:EYE;b.setAttribute('aria-label',s?'Hide password':'Show password')}
function guideHtml(t){const o=[];let ul=[];const fl=()=>{if(ul.length){o.push('<ul>'+ul.map(x=>'<li>'+x+'</li>').join('')+'</ul>');ul=[]}};String(t||'').split(/\r?\n/).forEach(l=>{l=l.trim();if(!l){fl();return}if(l.startsWith('# ')){fl();o.push('<h3>'+esc(l.slice(2))+'</h3>')}else if(l.startsWith('- ')){ul.push(esc(l.slice(2)))}else{fl();o.push('<p>'+esc(l)+'</p>')}});fl();return o.join('')}
async function guideGet(){const c0=window.__gd;if(c0){if(Date.now()-c0.t>=3e5&&!window.__gdb){window.__gdb=1;_guideFetch().then(()=>{window.__gdb=0},()=>{window.__gdb=0})}return c0}return _guideFetch()}
async function _guideFetch(){try{const{data}=await sb.from('settings').select('key,text_value').in('key',['help_guide','help_guide_ur','guide_mode','guide_images','guide_pages']);const m=Object.fromEntries((data||[]).map(r=>[r.key,r.text_value||'']));window.__gd={t:Date.now(),en:m.help_guide||'',ur:m.help_guide_ur||'',mode:m.guide_mode||'text',images:(m.guide_images||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean),pages:(()=>{try{const a=JSON.parse(m.guide_pages||'[]');return Array.isArray(a)?a:[]}catch(e){return[]}})()}}catch(e){window.__gd={t:Date.now(),en:'',ur:'',mode:'text',images:[],pages:[]}}return window.__gd}
const guideTxt=g=>{let ur=false;try{ur=localStorage.getItem('lang')==='ur'}catch(e){}return ur?(g.ur||g.en):(g.en||g.ur)};

function guideSlides(g){
 if(g.pages&&g.pages.length){let ur=false;try{ur=localStorage.getItem('lang')==='ur'}catch(e){}return g.pages.map(pg=>{const t=ur?(pg.tu||pg.te):(pg.te||pg.tu),x=ur?(pg.xu||pg.xe):(pg.xe||pg.xu);return (t?'<h3>'+esc(t)+'</h3>':'')+(pg.i?'<img src="'+esc(logoUrl(pg.i))+'" alt="" style="width:100%;max-height:300px;object-fit:contain;border-radius:14px;display:block;margin:6px 0 10px">':'')+guideHtml(x||'')})}
 if(g.mode==='image'&&g.images&&g.images.length)return g.images.map(u=>'<img src="'+esc(u)+'" alt="" style="width:100%;border-radius:16px;display:block" loading="lazy">');
 const t=guideTxt(g);if(!t)return[];
 const parts=t.split(/\n(?=# )/).map(x=>x.trim()).filter(Boolean);
 return (parts.length?parts:[t]).map(p=>guideHtml(p));
}
function _obOpen(){if(window.__obShown)return;let t=0;try{t=+localStorage.getItem('ce_ob_pend')||0;localStorage.removeItem('ce_ob_pend')}catch(e){}if(!t||Date.now()-t>18e5)return;window.__obShown=1;showOnboarding()}
async function showOnboarding(){
 try{
  let g=await guideGet();let slides=guideSlides(g);if(!slides.length){try{window.__gd=null;g=await guideGet();slides=guideSlides(g)}catch(e){}}if(!slides.length)return;
  let i=0;
  const id='vob';if(document.getElementById(id))return;
  const wrap=document.createElement('div');wrap.id=id;
  wrap.style.cssText='position:fixed;inset:0;z-index:95;background:rgba(2,6,20,.9);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:18px';
  document.body.appendChild(wrap);
  const paint=()=>{
   const dots=slides.map((_,k)=>'<span style="width:'+(k===i?'18px':'6px')+';height:6px;border-radius:99px;background:'+(k===i?'linear-gradient(90deg,#ffe9ad,#f3c969)':'rgba(255,255,255,.22)')+';transition:.2s"></span>').join('');
   wrap.innerHTML='<div style="width:100%;max-width:380px;max-height:86vh;display:flex;flex-direction:column;background:var(--card,#0c1530);border:1px solid var(--gold,#f3c969);border-radius:26px;box-shadow:0 18px 50px rgba(0,0,0,.55),0 0 0 1px rgba(243,201,105,.2);overflow:hidden">'
    +'<div style="display:flex;align-items:center;gap:8px;padding:16px 16px 0"><span style="width:30px;height:30px;border-radius:9px;background:linear-gradient(145deg,#ffe9ad,#f3c969);display:grid;place-items:center;flex:none"><img src="logo-mark.svg?v=17" width="20" height="22" alt="" style="object-fit:contain"></span><b style="color:var(--ink,#eaf0ff);flex:1">How CrownEarn works</b><button id="'+id+'x" aria-label="Skip" style="background:none;border:0;color:var(--mute,#8d9abd);font-size:20px;line-height:1;cursor:pointer;padding:4px 6px">\u2715</button></div>'
    +'<div style="flex:1;overflow:auto;padding:14px 18px" class="gd">'+slides[i]+'</div>'
    +'<div style="padding:14px 18px 18px">'
    +'<div style="display:flex;justify-content:center;gap:6px;margin-bottom:14px">'+dots+'</div>'
    +'<div style="display:flex;gap:10px">'
    +(i>0?'<button id="'+id+'b" style="flex:1;border:1px solid var(--line,rgba(255,255,255,.16));background:transparent;color:var(--ink,#eaf0ff);border-radius:13px;padding:12px 0;font:700 14px inherit;cursor:pointer">Back</button>':'')
    +'<button id="'+id+'n" style="flex:2;border:0;border-radius:13px;padding:12px 0;font:700 14px inherit;cursor:pointer;color:#4a3200;background:linear-gradient(135deg,#ffe9ad,#f3c969)">'+(i<slides.length-1?'Next':'Get started')+'</button>'
    +'</div></div></div>';
   document.getElementById(id+'x').onclick=close_;
   const bk=document.getElementById(id+'b');if(bk)bk.onclick=()=>{i--;paint()};
   document.getElementById(id+'n').onclick=()=>{if(i<slides.length-1){i++;paint()}else close_()};
  };
  const close_=()=>{const w=document.getElementById(id);if(w)w.remove()};
  wrap.onclick=e=>{if(e.target===wrap)close_()};
  paint();
 }catch(e){}
}

async function openGuide(){const gg=await guideGet(),t=guideTxt(gg),hasP=!!(gg.pages&&gg.pages.length);if(!t&&!hasP){_openHelpChat();return}if($('gdp'))return;const d=document.createElement('div');d.id='gdp';d.className='ov';d.style.cssText='z-index:40;display:flex;align-items:center;justify-content:center;padding:16px';d.onclick=e=>{if(e.target===d)d.remove()};d.innerHTML='<div class="sh" style="width:100%;max-width:420px;max-height:84vh;border-radius:22px;display:flex;flex-direction:column;overflow:hidden"><div class="row" style="padding:14px 14px 0"><div class="hd" style="font-size:20px">How to use CrownEarn</div><button class="o" style="padding:4px 12px" onclick="$(\'gdp\').remove()" aria-label="Close">✕</button></div><div class="gd" style="flex:1;overflow:auto;padding:10px 14px">'+(hasP?guideSlides(gg).join('<hr style="border:0;border-top:1px solid var(--line);margin:14px 0">'):guideHtml(t))+'</div><div style="padding:12px 14px 16px;border-top:1px solid var(--line)"><button class="g w" onclick="$(\'gdp\').remove();_openHelpChat()">💬 Chat with Customer Service</button></div></div>';document.body.appendChild(d)}
let ptTimer=0,ptI=0;
function payToast(list){ptTimer=(ptTimer||0)+1;const gen=ptTimer;const old=document.getElementById('ptoast');if(old)old.remove();if(!list||!list.length)return;
 const mask=n=>{const c=Array.from(String(n||'?').trim())[0]||'?';return c.toUpperCase()+'\u2022\u2022\u2022'};
 const alive=()=>gen===ptTimer&&document.getElementById('proof');
 const step=()=>{if(!alive()){const o=document.getElementById('ptoast');if(o)o.remove();return}
  const p=list[ptI%list.length];ptI++;let t=document.getElementById('ptoast');if(!t){t=document.createElement('div');t.id='ptoast';t.className='ptoast';t.setAttribute('aria-live','polite');document.body.appendChild(t)}
  const m=mask(p.name);t.innerHTML='<span class="pa">'+esc(m.charAt(0))+'</span><span class="pt"><span class="pl">'+L('Withdrawal','ودڈرا')+'</span><span class="pn"><bdi>'+esc(m)+'</bdi><i class="pdots"></i><b>PKR '+esc(p.amt)+'</b></span></span><span class="pk">\u2713</span>';
  requestAnimationFrame(()=>requestAnimationFrame(()=>t.classList.add('on')));
  setTimeout(()=>{if(gen!==ptTimer)return;t.classList.remove('on');setTimeout(()=>{if(gen===ptTimer)step()},1300)},3600)};
 setTimeout(()=>{if(gen===ptTimer)step()},1500)}
async function proofLoad(){try{const[a,b,c]=await Promise.all([sb.rpc('public_stats'),sb.rpc('recent_payouts'),sb.from('settings').select('text_value').eq('key','proof_list').maybeSingle()]);let pk=[];try{pk=JSON.parse((c&&c.data&&c.data.text_value)||'[]')}catch(x){}const st=Array.isArray(a.data)?a.data[0]:a.data,list=(Array.isArray(pk)&&pk.length)?pk.map(x=>({name:x.n,amt:x.a})):(Array.isArray(b.data)?b.data:[]),e=$('proof');if(!e)return;const n=st&&+st.paid_count||0,tot=st&&Math.round(+st.paid_total)||0;if(!n&&!list.length)return;
 e.innerHTML=(n?`<div class="proof"><span class="vseal" title="${L('Verified from our records','ہمارے ریکارڈ سے تصدیق شدہ')}">✓ ${L('Verified','تصدیق شدہ')}</span> ${L(`<b>${n}</b> withdrawals paid · PKR <b>${tot}</b> sent to members`,`<b>${n}</b> ودڈرا ادا ہوئے، کل <b>${tot}</b> روپے ممبرز کو بھیجے گئے`)}</div>`:'')+`<div class="paywith"><span>Withdraw to</span>${PL.JazzCash}${PL.Easypaisa}</div>`;payToast(list)}catch(e){}}
function auth(){$('nav').innerHTML='';$('app').innerHTML=`<div class="card" style="text-align:center;margin-top:30px">${mascot(96,'login')}<div class="hd" style="font-size:30px">CrownEarn</div><div class="mute">Complete tasks. Earn rewards. Withdraw to PKR.</div><div style="text-align:start">${mode==='signup'?`<label>Your name</label><input id="nm" placeholder="Name"><label>Referral code (optional)</label><input id="rf" value="${esc(REF)}" placeholder="Optional">`:''}<label>Email</label><input id="em" type="email" placeholder="you@email.com" autocomplete="email"><label>Password</label>${PWF('pw',mode==='signup'?'8+ characters':'Password',mode==='signup'?'new-password':'current-password')}${mode==='signup'?'<label>Confirm password</label>'+PWF('pw2','Re-enter your password','new-password'):'<div style="text-align:end;margin-top:6px"><a onclick="openForgotPw()" style="font-size:13px;color:var(--pri)">'+L('Forgot password?','پاس ورڈ بھول گئے؟')+'</a></div>'}</div><button class="g w" style="margin-top:16px" onclick="doAuth()">${mode==='signup'?'Create account':'Log in'}</button><p class="mute" style="margin-top:12px">${mode==='signup'?'Already have an account?':'New here?'} <a href="#" onclick="mode='${mode==='signup'?'login':'signup'}';auth();return false" style="color:var(--pri);font-weight:700">${mode==='signup'?'Log in':'Create account'}</a></p><div id="proof"></div></div>`;proofLoad();googleBtn()}
const GSVG='<svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.2 5.5-4.7 7.2l7.6 5.9c4.4-4.1 6.9-10.1 6.9-17.6z"/><path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.4 0 20.1 0 24s.9 7.6 2.6 10.8l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>';
async function googleBtn(){try{const{data}=await sb.from('settings').select('value').eq('key','google_login').maybeSingle();if(!data||+data.value!==1)return;const b=document.querySelector('#app button.g.w');if(!b||document.getElementById('gb'))return;b.insertAdjacentHTML('afterend','<div id="gb"><div class="orsep"><span>'+L('or','یا')+'</span></div><button type="button" class="gbtn" onclick="googleLogin()">'+GSVG+'<span>'+L('Continue with Google','گوگل کے ساتھ جاری رکھیں')+'</span></button></div>')}catch(e){}}
async function googleLogin(){{const ag=$('ce_agree');if(mode==='signup'&&ag&&!ag.checked){toast(L('Please tick "I agree" to the Terms & Conditions','براہِ کرم شرائط و ضوابط پر اتفاق کا نشان لگائیں'));return}}try{if(mode==='signup'&&REF)localStorage.setItem('ce_ref',REF)}catch(e){}try{localStorage.setItem('ce_ob_pend',String(Date.now()))}catch(e){}const{error}=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname}});if(error){try{localStorage.removeItem('ce_ob_pend')}catch(e){}toast(error.message)}}
async function applyRef(){try{const r=localStorage.getItem('ce_ref');if(r){localStorage.removeItem('ce_ref');await sb.rpc('apply_referral',{p_ref:r})}}catch(e){}}
async function doAuth(){const em=$('em').value.trim(),pw=$('pw').value;
 if(!em||pw.length<6){toast('Enter your email and a password of 6+ characters');return}
 if(mode==='signup'){if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){toast('Enter a valid email');return}
  if(pw.length<8){toast(L('Password must be at least 8 characters','پاس ورڈ کم از کم 8 حروف کا ہو'));return}
  if(pw!==$('pw2').value){toast('Passwords do not match');return}
  {const ag=$('ce_agree');if(ag&&!ag.checked){toast(L('Please tick "I agree" to the Terms & Conditions','براہِ کرم شرائط و ضوابط پر اتفاق کا نشان لگائیں'));ag.focus();return}}
  let ct;try{ct=await ceCaptcha()}catch(e){toast(e.message);return}
  const{data,error}=await sb.auth.signUp({email:em,password:pw,options:{captchaToken:ct,data:{name:($('nm').value.trim()||'Friend').slice(0,40),ref:($('rf').value||'').trim(),dev:devId()}}});
  if(error){toast(ceAuthErr(error));return}
  if(!data.session){toast('Check your email to confirm, then log in');mode='login';auth();return}U=data.user}
 else{let ct;try{ct=await ceCaptcha()}catch(e){toast(e.message);return}const{data,error}=await sb.auth.signInWithPassword({email:em,password:pw,options:{captchaToken:ct}});if(error){toast(ceAuthErr(error));return}U=data.user}
 await load();window.__obShown=1;showOnboarding()}
/* ---------- tasks ---------- */
const avail=()=>D.tasks.filter(t=>t.status==='live'&&t.owner!==U.id&&t.done_count<t.slots);
function taskCard(t,k){const s=D.subs.find(x=>x.task_id===t.id&&x.user_id===U.id);
 const b=!s?`<button onclick="openS(${t.id})">Submit proof</button>`:s.status==='pending'?'<span class="tag">Under review</span>':s.status==='approved'?'<span class="tag">Done ✔</span>':'<span class="tag" style="background:#ffe0e6;color:#c0392b">Rejected</span>';
 return `<div class="card"><div class="gr"><span class="ic c${k%4}">${ICON[t.kind]||'⭐'}</span><div>${esc(t.title)}</div></div><div class="row" style="margin-top:10px"><span class="rw">+${t.reward_points} pts · PKR ${rs(t.reward_points)}</span><span class="gr" style="gap:8px">${t.link?`<a class="bt" href="${esc(t.link)}" target="_blank" rel="noopener noreferrer">Open</a>`:''}${b}</span></div>${HOW(t)}</div>`}
const openS=id=>sheet('Submit proof','Do the task first, then paste a screenshot link or your username on that site.','<label>Proof</label><input id="pf" placeholder="Link or username">','Send proof',`sendS(${id})`);
async function sendS(id){const v=$('pf').value.trim();if(v.length<3){toast('Enter your proof');return}
 if(await rpc('submit_task',{p_task:id,p_proof:v})){closeW();try{window.SFX&&SFX.play('success')}catch(e){}toast('Proof sent. Points arrive after review.')}}
/* ---------- views ---------- */
function homeView(){const today=new Date(Date.now()+18e6).toISOString().slice(0,10),yest=new Date(Date.now()+18e6-864e5).toISOString().slice(0,10);
 const cl=P.last_claim===today,alive=cl||P.last_claim===yest,n=cl?P.streak:(alive?P.streak+1:1),filled=cl?((n-1)%7+1):((n-1)%7),bonus=n%7===0?200:(D.cfg.daily_bonus||50);
 const left=Math.max(0,MINW()-P.points),pct=Math.min(100,P.points/MINW()*100),av=avail();
 const days=[...Array(7)].map((_,i)=>`<b class="${i<filled?'d':(i===filled&&!cl?'t':'')}">${i<filled?'✔':(i===6?'🎁':i+1)}</b>`).join('');
 return `<div class="top"><div><div class="brand" aria-label="CrownEarn"><i class="lg"><img src="logo-mark.svg?v=17" alt="" width="40" height="43"></i><span class="bn">CrownEarn</span></div><div class="hd">Hello, ${esc(P.name)} 👋</div><div class="mute">How much will you earn today?</div></div><span class="chip">🪙 ${P.points}</span></div>
<div class="hero"><div class="hr"><div><small>Your earnings</small><div class="big"><span style="font-size:20px">PKR </span><span id="cnt">0</span></div></div>${mascot(92)}</div><div class="pb"><i style="width:${pct}%"></i></div><div class="bub">${left>0?`CrownEarn says: Great job! Only ${left} points left to withdraw 💪`:'CrownEarn says: Wow! You can withdraw now 🎉'}</div></div>
<div class="card"><div class="row"><b>Daily bonus 🎁</b><span class="tag">${alive?P.streak:0}-day streak 🔥</span></div><div class="days">${days}</div><button class="${cl?'o':'g'} w" ${cl?'disabled':''} onclick="claim()">${cl?'Come back tomorrow':'Claim daily bonus +'+bonus}</button></div>
<div class="qa"><button onclick="go('wallet')"><span class="ib"><svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg></span>Withdraw</button><button onclick="go('refer')"><span class="ib"><svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.5 3-6 6-6s6 2.5 6 6M16 5a3.5 3.5 0 0 1 0 6.5M18 14c2 .8 3 2.8 3 6"/></svg></span>Referral</button><button onclick="window.LuckyDraw&&LuckyDraw.open()"><span class="ib"><svg viewBox="0 0 24 24"><path d="M4 9h16v4H4zM6 13v7h12v-7M12 9v11M12 9c-3 0-4-4-1-4 2 0 1 4 1 4zm0 0c3 0 4-4 1-4-2 0-1 4-1 4z"/></svg></span>Lucky Draw</button></div>
<div class="sec">Tasks for you</div>${av.slice(0,2).map(taskCard).join('')||emptyCard('📭','No tasks right now. Check back soon!')}${av.length?'<button class="o w" style="margin-top:12px" onclick="go(\'tasks\')">See all tasks</button>':''}`}

/* ===== app2 ===== */
function tasksView(){const av=avail();return `<div class="hd" style="margin:4px 2px">Tasks 📋</div><div class="mute" style="margin:0 2px">${av.length} available · every proof is reviewed</div>${av.map(taskCard).join('')||emptyCard('📭','No tasks right now. Check back soon!')}`}
function calc(){const p=+$('pr').value||0,n=+$('nw').value||0;$('sm').innerHTML=`Total cost: <b>PKR ${p*n}</b>`}
async function mk(){const t=$('tt').value.trim(),l=$('lk').value.trim(),p=+$('pr').value,n=+$('nw').value;
 if(t.length<5){toast('Enter a task title');return}if(!/^https?:\/\/.{4,}/.test(l)){toast('Enter a valid link starting with https://');return}
 const mp=D.cfg.min_task_price||2,mn=D.cfg.min_task_slots||5;if(!(p>=mp)||!(n>=mn)){toast('Minimum is PKR '+mp+' per task and '+mn+' people');return}
 if(p*n>P.credit_pkr){toast('Not enough credit. Please deposit first.');openD();return}
 if(await rpc('create_task',{p_title:t,p_kind:T,p_link:l,p_price:p,p_slots:n}))win('Task submitted 📣','It goes live after the admin reviews it')}
const ST={review:'Under review',live:'Live ✅',closed:'Completed',rejected:'Rejected'};
function createView(){const mine=D.tasks.filter(t=>t.owner===U.id),ids=new Set(mine.map(t=>t.id)),rev=D.subs.filter(s=>s.status==='pending'&&ids.has(s.task_id)&&s.user_id!==U.id);
 return `<div class="hd" style="margin:4px 2px">Add your task 📣</div><div class="mute" style="margin:0 2px">Paste your link, set the price, and people will complete it for you</div>
<div class="card row"><span>Task credit: <b>PKR ${P.credit_pkr}</b></span><button class="g" onclick="openD()">Deposit</button></div>
<div class="card"><label style="margin-top:0">Task type</label><div class="tp">${Object.keys(ICON).map(x=>`<button class="${T===x?'on':''}" onclick="pick(this,()=>T='${x}')">${x}</button>`).join('')}</div>
<div class="warn">App installs, sign-ups and surveys work best. Follow, subscribe or view tasks on YouTube or TikTok can break their policies.</div>
<label>Task title</label><input id="tt" maxlength="80" placeholder="e.g. Install my app and open it"><label>Link</label><input id="lk" placeholder="https://">
<div class="two"><div><label>Price per task (PKR)</label><input id="pr" inputmode="numeric" value="5" oninput="calc()"></div><div><label>Number of people</label><input id="nw" inputmode="numeric" value="20" oninput="calc()"></div></div>
<div class="sum" id="sm">Total cost: <b>PKR 100</b></div><button class="g w" style="margin-top:14px" onclick="mk()">Create task</button></div>
${rev.length?`<div class="sec">Proofs to review</div>${rev.map(s=>{const t=mine.find(x=>x.id===s.task_id);return `<div class="card"><b>${esc(t.title)}</b><div class="mute" style="word-break:break-all">Proof: ${esc(s.proof)}</div><div class="two" style="margin-top:10px"><button onclick="rv(${s.id},true)">Approve</button><button class="o" onclick="rv(${s.id},false)">Reject</button></div></div>`}).join('')}`:''}
${mine.length?`<div class="sec">My tasks</div>${mine.map(m=>`<div class="card"><div class="row"><b>${esc(m.title)}</b><span class="tag">${esc(m.kind)}</span></div><div class="mute">PKR ${m.price_pkr} per task · ${m.slots} people · ${ST[m.status]}</div><div class="pb" style="background:var(--soft);height:12px"><i style="width:${m.done_count/m.slots*100}%"></i></div><div class="mute">${m.done_count} / ${m.slots} done</div>${m.status==='live'&&m.done_count<m.slots?`<button class="o" style="margin-top:10px" onclick="closeMine(${m.id})">${L('Close task & refund','ٹاسک بند کریں اور رقم واپس لیں')}</button>`:''}</div>`).join('')}`:''}`}
const closeMine=async id=>{const m=D.tasks.find(x=>x.id===id);if(!m)return;const left=m.slots-m.done_count;
 if(!await uiConfirm(L('Close this task?','یہ ٹاسک بند کریں؟'),L(`The ${left} unused spots will be refunded: PKR ${m.price_pkr*left} back to your task credit.`,`باقی ${left} جگہوں کے PKR ${m.price_pkr*left} آپ کے ٹاسک کریڈٹ میں واپس آ جائیں گے۔`),L('Close & refund','بند کریں اور رقم لیں'),true))return;
 const{data,error}=await sb.rpc('owner_close_task',{p_id:id});if(error){toast(error.message);return}
 await load();toast(L(`Task closed. PKR ${data} refunded.`,`ٹاسک بند ہو گیا۔ PKR ${data} واپس مل گئے۔`))};
const rv=async(id,ok)=>{if(await rpc('review_submission',{p_id:id,p_ok:ok}))toast(ok?'Approved. Points sent to the user.':'Rejected.')};
async function claim(){const b=document.querySelector('.days+button');if(b)b.disabled=true;
 const{data,error}=await sb.rpc('claim_bonus');if(error){toast(error.message);if(b)b.disabled=false;return}await load();win('Daily bonus claimed 🎁','+'+data+' points · keep your streak going!','coin')}
const openW=()=>{M='JazzCash';sheet('Withdraw',`You will receive: <b>PKR ${rs(P.points)}</b>`,MS+'<label>Account number</label><input id="ph" inputmode="numeric" maxlength="11" placeholder="03XXXXXXXXX"><div class="mute" style="margin-top:6px">Double-check your number before sending.</div>','Send request','confirmW()')};
async function confirmW(){const n=$('ph').value.trim();if(P.points<MINW()){toast('Minimum withdrawal is '+MINW()+' points');return}if(!/^03\d{9}$/.test(n)){toast('Enter a valid number, like 03001234567');return}
 const v=P.points;if(await rpc('request_withdraw',{p_method:M,p_account:n,p_points:v})){closeW();win('Request sent ✅','After review, PKR '+rs(v)+' will reach your '+M)}}
const openD=()=>{M='JazzCash';sheet('Make a deposit','Send the money, enter the transaction ID, and your credit is added after review.',MS+`<div class="sum">Send money to this number:<br><b dir="ltr">${esc(D.cfg.pay_number||'03XX-XXXXXXX')}</b></div><label>Amount (PKR)</label><input id="da" inputmode="numeric" placeholder="500"><label>Transaction ID</label><input id="dt" placeholder="1234567890">`,'Send request','reqD()')};
async function reqD(){const a=+$('da').value,t=$('dt').value.trim();if(!(a>=(D.cfg.min_deposit||100))){toast('Minimum deposit is PKR '+(D.cfg.min_deposit||100));return}if(t.length<6){toast('Enter the transaction ID');return}
 if(await rpc('request_deposit',{p_method:M,p_amount:a,p_txn:t})){closeW();tab='wallet';draw();try{window.SFX&&SFX.play('success')}catch(e){}toast('Request sent. Waiting for approval.')}}
const TAG={pending:'<span class="tag">Pending</span>',approved:'<span class="tag">Approved ✔</span>',paid:'<span class="tag">Paid ✔</span>',rejected:'<span class="tag" style="background:#ffe0e6;color:#c0392b">Rejected</span>'};
const refLink=()=>location.origin+location.pathname+'?ref='+P.ref_code;
function copyRef(){const l=refLink();(navigator.clipboard?navigator.clipboard.writeText(l):Promise.reject()).then(()=>toast('Link copied'),()=>prompt('Copy your link:',l))}
function inviteCard(){if(!P.ref_code)return '';const earned=D.refs.reduce((a,x)=>a+(+x.earned||0),0),msg='Join CrownEarn: complete simple tasks and earn PKR. '+refLink();
 return `<div class="sec">${L('Invite friends 🤝','دوستوں کو بلائیں 🤝')}</div><div class="card"><div>${L(`Earn <b>${D.cfg.referral_percent??10}%</b> of every task your friends complete, for as long as they use the app, plus <b>${D.cfg.referral_first_bonus??100} pts</b> when a friend completes ${D.cfg.referral_min_tasks||3} tasks.`,`آپ کے دوستوں کے ہر مکمل ٹاسک کا <b>${D.cfg.referral_percent??10}%</b> آپ کو ملے گا، جب تک وہ ایپ استعمال کریں۔ اس کے علاوہ جب کوئی دوست ${D.cfg.referral_min_tasks||3} ٹاسک مکمل کرے تو <b>${D.cfg.referral_first_bonus??100} پوائنٹس</b> بھی ملیں گے۔`)}</div><div class="sum" style="word-break:break-all"><b dir="ltr">${esc(refLink())}</b></div><div class="two"><button class="g" onclick="copyRef()">Copy link</button><a class="bt" style="text-align:center" href="https://wa.me/?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener noreferrer">WhatsApp</a></div><div class="mute" style="margin-top:8px">Your code: <b>${esc(P.ref_code)}</b> · ${D.refs.length} friends · ${earned} pts earned</div>${D.refs.map(x=>`<div class="row mute" style="margin-top:6px"><span>${esc(x.name)} · ${new Date(x.joined).toLocaleDateString()}</span><b>+${x.earned} pts</b></div>`).join('')}</div>`}
const tabs=[['home','🏠','Home'],['tasks','📋','Tasks'],['create','➕','Add Task'],['wallet','👤','Profile']];
function draw(){if(!P)return;$('app').innerHTML={home:homeView,tasks:tasksView,create:createView,wallet:walletView}[tab]();
 const c=$('cnt');if(c)countTo(c,rs(P.points));
 $('nav').innerHTML='<div>'+tabs.map(t=>`<button class="${tab===t[0]?'on':''}" onclick="go('${t[0]}')"><span>${t[1]}</span>${t[2]}</button>`).join('')+'</div>'}
(async()=>{try{const{data}=await Promise.race([sb.auth.getSession(),new Promise((_,r)=>setTimeout(()=>r(new Error('Timed out reaching the database. Check your internet.')),10000))]);if(data.session){U=data.session.user;await applyRef();await load();_obOpen()}else auth()}
catch(e){$('app').innerHTML=`<div class="card">Cannot reach the database.<div class="mute">${esc(e.message)}</div></div>`}})();

/* ===== app3 ===== */
/* CrownEarn extras: screenshot proofs, task pictures, Help chat, fresh deposit number */
let unread=0,helpRef='General',flt='All';
document.head.insertAdjacentHTML('beforeend','<meta name="theme-color" content="#6a4cf5"><link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Ccircle cx=%2750%27 cy=%2750%27 r=%2744%27 fill=%27%23ffc83d%27 stroke=%27%23d99a00%27 stroke-width=%276%27/%3E%3Ccircle cx=%2738%27 cy=%2745%27 r=%275%27 fill=%27%234a3200%27/%3E%3Ccircle cx=%2762%27 cy=%2745%27 r=%275%27 fill=%27%234a3200%27/%3E%3Cpath d=%27M40 58Q50 70 60 58%27 stroke=%27%234a3200%27 stroke-width=%274%27 fill=%27none%27/%3E%3C/svg%3E">');
tabs.length=0;tabs.push(['home','🏠','Home'],['tasks','📋','Tasks'],['refer','🤝','Referral'],['wallet','👛','Wallet']);
function inviteCard(){return ''}



const shrink=async(f,mx=1280,q=.72)=>{const b=await createImageBitmap(f),s=Math.min(1,mx/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*s);c.height=Math.round(b.height*s);c.getContext('2d').drawImage(b,0,0,c.width,c.height);return new Promise(r=>c.toBlob(r,'image/jpeg',q))};
const logoUrl=p=>sb.storage.from('logos').getPublicUrl(p).data.publicUrl;
function proofHtml(p){p=String(p||'');if(!p.startsWith('file:'))return esc(p);const[f,...n]=p.slice(5).split('|');return `<button class="o" style="padding:4px 12px" onclick="viewP('${esc(f)}')">View screenshot</button> ${esc(n.join(' '))}`}
async function viewP(f){const{data,error}=await sb.storage.from('proofs').createSignedUrl(f,300);if(error){toast(error.message);return}const d=document.createElement('div');d.className='ov mid';d.onclick=()=>d.remove();d.innerHTML=`<img src="${data.signedUrl}" alt="Proof screenshot" style="max-width:100%;max-height:90vh;border-radius:14px">`;document.body.appendChild(d)}
function taskCard(t,k){const s=D.subs.find(x=>x.task_id===t.id&&x.user_id===U.id);
 const b=!s?`<button onclick="openS2(${t.id})">Submit proof</button>`:s.status==='pending'?'<span class="tag">Under review</span>':s.status==='approved'?'<span class="tag">Done ✔</span>':`<span style="text-align:right"><span class="tag" style="background:#ffe0e6;color:#c0392b">Rejected</span>${s.reason?`<div class="mute" style="font-size:12px;max-width:140px">${esc(s.reason)}</div>`:''}${(s.tries||1)<3?`<div style="margin-top:4px"><button onclick="openS2(${t.id})" style="padding:4px 12px;font-size:13px">Try again</button></div>`:''}</span>`;
 const ic=t.logo?`<img class="ic" alt="" src="${esc(logoUrl(t.logo))}" style="object-fit:cover;padding:0">`:`<span class="ic c${k%4}">${ICON[t.kind]||'⭐'}</span>`;
 return `<div class="card"><div class="gr">${ic}<div>${esc(t.title)}</div></div><div class="row" style="margin-top:10px"><span class="rw">+${t.reward_points} pts · PKR ${rs(t.reward_points)}</span><span class="gr" style="gap:8px">${t.link?`<a class="bt" href="${esc(t.link)}" target="_blank" rel="noopener noreferrer">Open</a>`:''}${b}</span></div>${HOW(t)}</div>`}
const HOW=t=>(t&&(t.steps||t.example))?`<details class="how"><summary>📋 ${L('How to do it','کیسے کرنا ہے')}</summary>${t.steps?`<div class="hw">${esc(t.steps)}</div>`:''}${t.example?`<img class="hx" alt="" src="${esc(logoUrl(t.example))}" onclick="Chat.view(this.src)">`:''}</details>`:'';
const openS2=id=>sheet('Submit proof','Do the task first, then upload a screenshot that shows it is done.',(()=>{const t=D.tasks.find(x=>x.id===id);return t?HOW(t).replace('<details class="how">','<details class="how" open>'):''})()+'<label>Screenshot</label><input id="pf" type="file" accept="image/*"><label>Note (optional)</label><input id="pn" maxlength="80" placeholder="Username or comment">','Send proof',`sendS2(${id})`);
async function sendS2(id){const f=$('pf').files[0];if(!f){toast('Choose a screenshot first');return}
 const btn=document.querySelector('.sh .g'),reset=()=>{btn.disabled=false;btn.textContent='Send proof'};btn.disabled=true;btn.textContent='Uploading…';
 try{const h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',await f.arrayBuffer()))].map(x=>x.toString(16).padStart(2,'0')).join(''),blob=await shrink(f),path=U.id+'/'+Date.now()+'.jpg',up=await sb.storage.from('proofs').upload(path,blob,{contentType:'image/jpeg'});if(up.error)throw up.error;
  const note=($('pn').value||'').trim().replace(/\|/g,' ');
  if(await rpc('submit_task',{p_task:id,p_proof:'file:'+path+(note?'|'+note:''),p_hash:h})){closeW();try{window.SFX&&SFX.play('success')}catch(e){}toast('Proof sent. Points arrive after review.')}else reset()}
 catch(e){toast(e.message||'Upload failed');reset()}}
async function mk(){const t=$('tt').value.trim(),l=$('lk').value.trim(),p=+$('pr').value,n=+$('nw').value,f=$('lg')&&$('lg').files[0];
 if(t.length<5){toast('Enter a task title');return}if(!/^https?:\/\/.{4,}/.test(l)){toast('Enter a valid link starting with https://');return}
 if(!(p>=2)||!(n>=5)){toast('Minimum is PKR 2 per task and 5 people');return}
 if(p*n>P.credit_pkr){toast('Not enough credit. Please deposit first.');openD2();return}
 let logo=null;if(f){const path=U.id+'/'+Date.now()+'.jpg',up=await sb.storage.from('logos').upload(path,await shrink(f,320,.8),{contentType:'image/jpeg'});if(up.error){toast(up.error.message);return}logo=path}
 const st=($('st')&&$('st').value.trim())||'',ex=$('ex')&&$('ex').files[0];let exPath=null;if(ex){const path=U.id+'/ex_'+Date.now()+'.jpg',up=await sb.storage.from('logos').upload(path,await shrink(ex,900,.82),{contentType:'image/jpeg'});if(up.error){toast(up.error.message);return}exPath=path}
  const{data:tid,error:ce}=await sb.rpc('create_task',{p_title:t,p_kind:T,p_link:l,p_price:p,p_slots:n,p_logo:logo});if(ce){toast(ce.message);return}
  if(st||exPath){const r2=await sb.rpc('set_task_info',{p_id:tid,p_steps:st,p_example:exPath});if(r2.error)toast(r2.error.message)}
  await load();win('Task submitted 📣','It goes live after the admin reviews it')}
async function openD2(){M='JazzCash';let n='';try{const{data}=await sb.from('settings').select('text_value').eq('key','pay_number').single();n=(data&&data.text_value)||''}catch(e){}
 sheet('Make a deposit','Send the money, enter the transaction ID, and your credit is added after review.',MS+`<div class="sum">Send money to this number:<br><b dir="ltr">${esc(n||'03XX-XXXXXXX')}</b></div><label>Amount (PKR)</label><input id="da" inputmode="numeric" placeholder="500"><label>Transaction ID</label><input id="dt" placeholder="1234567890">`,'Send request','reqD()')}
function tasksView(){const all=avail(),av=flt==='All'?all:all.filter(t=>t.kind===flt);return `<div class="hd" style="margin:4px 2px">Tasks 📋</div><div class="mute" style="margin:0 2px">${all.length} available · every proof is reviewed</div><div class="tp">${['All',...Object.keys(ICON)].map(x=>`<button class="${flt===x?'on':''}" onclick="flt='${x}';draw()">${x}</button>`).join('')}</div>${av.map(taskCard).join('')||emptyCard('📭','No tasks in this category right now.')}`}
const legalView=()=>`<div class="hd" style="margin:4px 2px">Terms and Privacy</div><div class="card"><b>Terms of use</b><p class="mute">• CrownEarn is a task platform. Points are earned only for tasks that are reviewed and approved.<br>• One person, one account. Fake accounts and repeated or false proofs lead to a permanent ban and loss of points.<br>• Withdrawals are reviewed and paid manually to JazzCash or Easypaisa. The minimum withdrawal and the rate are shown in the app and may change.<br>• Deposits are used only to pay for tasks you create. Rejected tasks are refunded to your task credit.<br>• Do not post tasks that break the rules of other platforms, or that are illegal, adult or misleading.<br>• We may reject proofs, tasks or withdrawals that look fraudulent.</p></div><div class="card"><b>Privacy</b><p class="mute">• We store your name, email, task activity, balances and messages so the app can work.<br>• Proof screenshots and voice notes are private. Only you, the task owner (for proofs) and the admin can see them.<br>• We do not sell your data. We never ask for your password or card details.<br>• Paid withdrawals may appear in the Recent payouts list with a masked name (like A***) and the amount.<br>• To delete your account or data, message us in Help.</p></div><button class="o w" onclick="go('wallet')">Back</button>`;
async function fetchHours(){try{const{data}=await sb.from('settings').select('text_value').eq('key','support_hours').single();const e=$('shrs');if(e&&data&&data.text_value){e.textContent=data.text_value;D.cfg.support_hours=data.text_value}}catch(e){}}
function helpView(){return `<div class="hd" style="margin:4px 2px">Help and support 💬</div><div class="card"><b>Support hours</b><div class="mute" id="shrs">${esc(D.cfg.support_hours||'Daily 6 PM to 10 PM (Pakistan time)')}</div><div class="mute">You can write at any time. We reply during support hours.</div></div><div class="tp">${['General','Withdrawal','Deposit','Task'].map(x=>`<button class="${helpRef===x?'on':''}" onclick="pick(this,()=>{helpRef='${x}';Chat.ref(helpRef)})">${x}</button>`).join('')}</div><div id="chat"></div>`}
const NI={home:'<svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/></svg>',tasks:'<svg viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4v2h6V4M9 13l2 2 4-4"/></svg>',refer:'<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.5 3-6 6-6s6 2.5 6 6M16 5a3.5 3.5 0 0 1 0 6.5M18 14c2 .8 3 2.8 3 6"/></svg>',wallet:'<svg viewBox="0 0 24 24"><path d="M4 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 7l11-3v3M16 14h2"/></svg>'};
const navDraw=()=>{$('nav').innerHTML='<div>'+tabs.map(t=>`<button class="${tab===t[0]?'on':''}" onclick="go('${t[0]}')"><span>${NI[t[0]]||t[1]}</span>${t[2]}</button>`).join('')+'</div>';if(window.fabBadge)fabBadge()};
function patch(){if(P.is_blocked)$('app').insertAdjacentHTML('afterbegin','<div class="warn" style="background:#ffe0e6;color:#8a1f2b">'+L('🚫 Your account is blocked. You cannot submit tasks, deposit or withdraw. Please contact support in Help.','🚫 آپ کا اکاؤنٹ بلاک ہے۔ آپ ٹاسک جمع نہیں کر سکتے اور ڈپازٹ یا ودڈرا بھی نہیں کر سکتے۔ براہِ کرم ہیلپ میں سپورٹ سے رابطہ کریں۔')+'</div>');
 if(tab==='home'&&window.homeExtras){$('app').insertAdjacentHTML('afterbegin','<div id="ann"></div>');$('app').insertAdjacentHTML('beforeend','<div id="hx"></div>');homeExtras()}
 document.querySelectorAll('[onclick="openD()"]').forEach(b=>b.setAttribute('onclick','openD2()'));
 document.querySelectorAll('#app .mute').forEach(e=>{const t=e.textContent;if(t.startsWith('Proof: file:'))e.innerHTML='Proof: '+proofHtml(t.slice(7))});
 const paid=D.wds.filter(w=>w.status==='paid');if(tab==='wallet'){if(paid.length){const bd=[...document.querySelectorAll('#app .sec')].find(e=>e.textContent==='My badges');if(bd)bd.insertAdjacentHTML('beforebegin','<div class="sec">Payment receipts</div>'+paid.map(w=>`<div class="card"><b>✅ PKR ${w.amount_pkr} paid via ${esc(w.method)}</b><div class="mute">${w.note?'Transaction ID: '+esc(w.note):'Payment sent'} · ${new Date(w.created_at).toLocaleDateString()}</div></div>`).join(''))}$('app').insertAdjacentHTML('beforeend','<p class="mute" style="text-align:center;margin-top:14px"><a href="#" onclick="go(\'legal\');return false" style="color:var(--pri)">Terms and Privacy</a></p>')}
 const tt=$('tt');if(tab==='create'&&tt&&!$('lg')){const lb=tt.previousElementSibling;if(lb)lb.insertAdjacentHTML('beforebegin','<label>Task picture (app icon, game logo or video thumbnail)</label><input id="lg" type="file" accept="image/*"><label>How should people do it? (steps, optional)</label><textarea id="st" rows="3" maxlength="800" placeholder="1. Open the link  2. Do this  3. Take a screenshot"></textarea><label>Example screenshot (optional)</label><input id="ex" type="file" accept="image/*">')}}
function draw(){if(!P)return;const V={home:homeView,tasks:tasksView,create:createView,wallet:walletView,help:helpView,legal:legalView,refer:()=>window.referView?referView():'<div class="card skel"><div class="sk-l" style="width:55%"></div><div class="sk-l" style="width:85%"></div><div class="sk-l" style="width:70%"></div></div>'};$('app').innerHTML=V[tab]();const c=$('cnt');if(c)countTo(c,rs(P.points));patch();navDraw();
 if(window.patch2)patch2();if(window.mountFab)mountFab()}
async function chkUnread(){if(!U)return;const{count}=await sb.from('messages').select('id',{count:'exact',head:true}).eq('user_id',U.id).eq('sender','admin').eq('seen',false);const n=count||0;if(n!==unread){unread=n;navDraw()}}
const markSeenLocal=async()=>{try{if(!U)return;const{data}=await sb.from('messages').select('created_at').eq('user_id',U.id).eq('sender','admin').order('created_at',{ascending:false}).limit(1);const t=data&&data[0]?+new Date(data[0].created_at)+1000:Date.now();localStorage.setItem('chatSeenAt',new Date(t).toISOString())}catch(e){}};
window.onChatSeen=()=>{unread=0;navDraw();markSeenLocal()};
setInterval(()=>{if(U&&!document.hidden)chkUnread()},12000);

/* ===== lucky ===== */
/* (also holds the Urdu text for "Try again") CrownEarn Lucky Draw v3: card on the Home screen + draw page. Load after chat.js in index.html */
(function(){
if(window.LuckyDraw)return;
const L=(e,u)=>{try{return localStorage.getItem('lang')==='ur'?u:e}catch(x){return e}};
try{Object.assign(KIND,{draw_entry:'Lucky draw entry',draw_win:'Lucky draw prize',draw_refund:'Lucky draw refund',admin_adjust:'Admin adjustment',mission:'Mission reward'})}catch(e){}
(function w(){if(!window.LangAdd)return setTimeout(w,60);LangAdd({
'Lucky Draw':'لکی ڈرا','Try again':'دوبارہ کوشش کریں','Open draws':'کھلے ڈرا','Past winners':'پچھلے فاتح','Your points:':'آپ کے پوائنٹس:',
'Join':'شامل ہوں','Join now':'ابھی شامل ہوں','Joined ✔':'شامل ✔','Joined ✔ Good luck 🍀':'شامل ✔ نصیب اچھا ہو 🍀','View all draws':'سب ڈرا دیکھیں',
'Entries closed':'انٹریاں بند','Winner coming soon':'فاتح کا اعلان جلد ہوگا','Free entry':'مفت انٹری','Next draw coming soon ✨':'اگلا ڈرا جلد آ رہا ہے ✨',
'No draws right now. Check back soon!':'ابھی کوئی ڈرا نہیں۔ جلد دوبارہ دیکھیں!','No winners yet.':'ابھی کوئی فاتح نہیں۔',
'🎉 Congratulations! You won a lucky draw.':'🎉 مبارک ہو! آپ لکی ڈرا جیت گئے۔','How it works':'یہ کیسے کام کرتا ہے',
'Tap Join. When entries close, the winner is chosen and the prize points are added to their account.':'شامل ہوں دبائیں۔ انٹریاں بند ہونے پر فاتح چنا جاتا ہے اور انعام کے پوائنٹس اس کے اکاؤنٹ میں شامل ہو جاتے ہیں۔',
'Lucky draw entry':'لکی ڈرا انٹری','Lucky draw prize':'لکی ڈرا انعام','Lucky draw refund':'لکی ڈرا کی واپسی','Admin adjustment':'ایڈمن کی تبدیلی'},
[[/^🏆 (\d+) pts · PKR ([\d.]+)$/,(a,b)=>`🏆 ${a} پوائنٹس · ${b} روپے`],[/^🏆 (\d+) pts$/,n=>`🏆 ${n} پوائنٹس`],[/^≈ PKR ([\d.]+)$/,x=>`≈ ${x} روپے`],
[/^Entry: (\d+) pts$/,n=>`انٹری: ${n} پوائنٹس`],[/^(\d+) joined$/,n=>`${n} شامل`],[/^Ends: (.+)$/,x=>`اختتام: ${x}`],[/^\+(\d+) pts$/,n=>`+${n} پوائنٹس`],
[/^🎉 (.+) won (\d+) pts$/,(n,p)=>`🎉 ${n} نے ${p} پوائنٹس جیتے`]])})();
let B=null;
const css=`.lk{position:relative;overflow:hidden;margin:14px 0;padding:16px 14px 14px;border-radius:22px;text-align:center;color:#fff;background:radial-gradient(circle at 50% 0%,#7a45ff 0%,#4a22b8 45%,#1d0b4d 100%);border:2px solid #ffd54a;box-shadow:0 0 0 3px rgba(255,213,74,.25),0 10px 28px rgba(106,76,245,.45),0 0 26px rgba(255,213,74,.35)}
.lk:after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.3) 50%,transparent 65%);transform:translateX(-120%);animation:lksh 3.6s ease-in-out infinite;pointer-events:none}
.lkt{display:flex;align-items:center;justify-content:center;gap:8px;font-size:22px}
.lkt b,.lkg{background:linear-gradient(90deg,#ffe27a,#fff6c9,#ffbf1f);-webkit-background-clip:text;background-clip:text;color:transparent;font-weight:800}
.lkv{background:linear-gradient(180deg,#ffe27a,#ffbf1f);color:#4a2d00;border-radius:99px;padding:2px 10px;font-size:12px;font-weight:800}
.lkreels{display:flex;justify-content:center;gap:8px;margin:12px 0}
.lkr{width:46px;height:54px;border-radius:12px;background:#fff;overflow:hidden;box-shadow:inset 0 0 0 2px #ffd54a,0 4px 10px rgba(0,0,0,.35)}
.lkr div{display:flex;flex-direction:column;animation:lksp 2.2s linear infinite}
.lkr span{height:54px;line-height:54px;text-align:center;font-size:30px}
.lkp{font-size:34px;font-weight:800;color:#ffd54a;text-shadow:0 0 14px rgba(255,213,74,.7),0 2px 0 #8a5a00;line-height:1.1}
.lkn{opacity:.85;font-size:14px}.lkd{font-weight:700;font-size:17px;margin-top:6px}.lkm2{font-size:13px;opacity:.85;margin:2px 0 12px}
.lkrow{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
.lkb{background:linear-gradient(180deg,#ffe27a,#ffbf1f);color:#4a2d00;border:0;border-radius:14px;padding:10px 18px;font-weight:800;box-shadow:0 4px 0 #c78a00;cursor:pointer}
.lko{background:rgba(255,255,255,.14);color:#fff;border:1.5px solid rgba(255,255,255,.4);border-radius:14px;padding:10px 14px;font-weight:700;cursor:pointer}
.lkj{padding:10px 14px;border-radius:14px;background:rgba(22,185,128,.9);font-weight:800}.lkw{margin-top:10px;font-size:13px;color:#ffe9a6}
.lks{position:absolute;font-style:normal;font-size:16px;animation:lktw 2.2s ease-in-out infinite;pointer-events:none}
.lkgift{display:flex;justify-content:center;align-items:center;gap:10px;margin:10px 0 12px;height:74px}
.lkgift span{display:block;filter:drop-shadow(0 6px 10px rgba(0,0,0,.4))}
.lkg2{font-size:58px;animation:lkbob 2.4s ease-in-out infinite;filter:drop-shadow(0 0 16px rgba(255,213,74,.75))!important}
.lkg1,.lkg3{font-size:34px;opacity:.95}.lkg1{transform:rotate(-16deg)}.lkg3{transform:rotate(16deg)}
@keyframes lkbob{0%,100%{transform:translateY(2px) scale(1)}50%{transform:translateY(-7px) scale(1.07)}}
.lkimg{height:90px;max-width:80%;object-fit:cover;border-radius:16px;border:2px solid #ffd54a;box-shadow:0 8px 20px rgba(0,0,0,.45)}
@keyframes lktw{0%,100%{opacity:.25;transform:scale(.8)}50%{opacity:1;transform:scale(1.2)}}
@keyframes lksh{55%,100%{transform:translateX(120%)}}@keyframes lksp{to{transform:translateY(-50%)}}
@media(prefers-reduced-motion:reduce){.lk:after,.lkg2,.lks{animation:none}}`;
document.head.insertAdjacentHTML('beforeend','<style id="lkcss">'+css+'</style>');
const rsF=p=>{try{return rs(p)}catch(e){return Math.round(p*.01)}};
const when=t=>new Date(t).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'});
const ready=()=>typeof P!=='undefined'&&P&&typeof sb!=='undefined';
const isOpen=d=>d.status==='open'&&!(d.ends_at&&new Date(d.ends_at)<Date.now());
const IT=d=>{const p=String((d&&d.title)||'').split('|');if(p.length<2)return null;const im=(p[1]||'').trim();const ok=/^(https:\/\/[^\s"'<>]+|[\w][\w./-]*)$/.test(im);return{n:p[0].trim(),img:ok?(im.startsWith('http')?im:logoUrl(im)):''}};
const EM=['🍒','7️⃣','💎','🍀','👑','🎁'];
const reel=(o,s)=>{const l=[...EM.slice(o),...EM.slice(0,o)];return `<div class="lkr"><div style="animation-duration:${s}s">${[...l,...l].map(e=>`<span>${e}</span>`).join('')}</div></div>`};
function homeHtml(){const d=((B&&B.draws)||[]).filter(isOpen).sort((a,b)=>b.prize_points-a.prize_points)[0],w=((B&&B.winners)||[])[0];
 const it=d?IT(d):null;const body=d?`${d.prize_points>0?`<div class="lkp">🏆 ${d.prize_points} pts</div><div class="lkn">≈ PKR ${rsF(d.prize_points)}</div>`:'<div class="lkp" style="font-size:26px">🎁 Special prize</div>'}<div class="lkd">${esc(it?it.n:d.title)}</div><div class="lkm2"><span>${d.entry_cost>0?'Entry: '+d.entry_cost+' pts':'Free entry'}</span> · <span>${d.entries} joined</span></div>`:'<div class="lkd" style="margin:14px 0 12px">Next draw coming soon ✨</div>';
 const act=d?(d.joined?'<span class="lkj">Joined ✔ Good luck 🍀</span>':`<button class="lkb" onclick="LuckyDraw.join(${d.id})">Join now 🍀</button>`):'';
 return `<div class="lk" id="lkHome"><i class="lks" style="top:10px;left:14px">✨</i><i class="lks" style="top:16px;right:16px;animation-delay:.6s">💎</i><i class="lks" style="bottom:56px;left:10px;animation-delay:1.1s">⭐</i><i class="lks" style="bottom:70px;right:12px;animation-delay:1.6s">✨</i>
<div class="lkt"><span>👑</span><b>Lucky Draw</b><span>👑</span></div><div class="lkpn">${it&&it.img?`<div class="lkgift" style="height:150px;padding:0;overflow:hidden"><img class="lkimg" style="width:100%;height:100%;object-fit:cover;border-radius:14px" src="${esc(it.img)}" alt="" onerror="this.style.display='none'"></div>`:'<div class="lkgift"><span class="lkg1">🎟️</span><span class="lkg2">🎁</span><span class="lkg3">🎟️</span></div>'}${body}</div>
<div class="lkrow">${act}<button class="lko" onclick="LuckyDraw.open()">View all draws</button></div>${w?`<div class="lkw">🎉 ${esc(w.name)} won ${w.prize_points>0?w.prize_points+' pts':'a prize'}</div>`:''}</div>`}
function inject(force){const app=document.getElementById('app');if(!app||!B)return;const qa=app.querySelector('.qa');if(!qa||!app.querySelector('.hero'))return;
 const ex=document.getElementById('lkHome');if(ex&&!force)return;if(ex)ex.remove();qa.insertAdjacentHTML('afterend',homeHtml())}
function card(d){const open=isOpen(d),it=IT(d);
 const act=d.joined?'<span class="tag">Joined ✔</span>':open?`<button onclick="LuckyDraw.join(${d.id})">Join</button>`:'<span class="tag">Entries closed</span>';
 return `<div class="card"><div class="gr">${it&&it.img?`<img src="${esc(it.img)}" alt="" onerror="this.style.display='none'" style="width:96px;height:54px;border-radius:12px;object-fit:cover;flex:none;border:2px solid #ffd54a">`:'<span class="ic c1">🎁</span>'}<div><b>${esc(it?it.n:d.title)}</b><div class="mute">${d.entry_cost>0?'Entry: '+d.entry_cost+' pts':'Free entry'}</div></div></div>
<div class="row" style="margin-top:10px"><span class="rw">${d.prize_points>0?'🏆 '+d.prize_points+' pts · PKR '+rsF(d.prize_points):'🎁 Special prize'}</span>${act}</div>
<div class="mute" style="margin-top:6px">${d.entries} joined</div>${d.ends_at?`<div class="mute">Ends: ${when(d.ends_at)}</div>`:''}${!open&&d.joined?'<div class="mute">Winner coming soon</div>':''}</div>`}
const wn=w=>`<div class="card row"><div><b>${esc(String(w.title).split('|')[0].trim())}</b><div class="mute">${esc(w.name)}${w.me?' (you)':''}</div></div><span class="rw">${(String(w.title).includes('|')||!(w.prize_points>0))?'🎁':'+'+w.prize_points+' pts'}</span></div>`;
function paint(){const e=document.getElementById('ldb');if(!e||!ready())return;const ds=(B&&B.draws)||[],ws=(B&&B.winners)||[];
 e.innerHTML=`<div class="row"><div class="hd gr" style="font-size:20px">🎰 <span class="lkg">Lucky Draw</span></div><button class="o" style="padding:4px 12px" onclick="LuckyDraw.close()" aria-label="Close">✕</button></div>
<div class="mute">Your points: <b>${P.points}</b></div>
${ws.some(w=>w.me)?'<div class="sum">🎉 Congratulations! You won a lucky draw.</div>':''}
<div class="sec">Open draws</div>${ds.map(card).join('')||'<div class="card mute">No draws right now. Check back soon!</div>'}
<div class="sec">Past winners</div>${ws.map(wn).join('')||'<div class="card mute">No winners yet.</div>'}
<div class="sum" style="margin-top:14px"><b>How it works</b><div class="mute">Tap Join. When entries close, the winner is chosen and the prize points are added to their account.</div></div>`}
/* --- winner celebration: shown once when the site is opened after winning --- */
(function(){const st=document.createElement('style');st.textContent=`#cewin{position:fixed;inset:0;z-index:97;display:flex;align-items:center;justify-content:center;padding:20px;background:radial-gradient(circle at 50% 35%,rgba(48,34,0,.93),rgba(2,6,20,.97));overflow:hidden;animation:cwIn .5s ease}
#cewin .rays{position:absolute;width:140vmax;height:140vmax;left:50%;top:38%;margin:-70vmax 0 0 -70vmax;background:repeating-conic-gradient(rgba(255,200,60,.17) 0 8deg,transparent 8deg 20deg);-webkit-mask-image:radial-gradient(circle,#000 0,transparent 55%);mask-image:radial-gradient(circle,#000 0,transparent 55%);animation:cwSpin 26s linear infinite;pointer-events:none}
#cewin .box{position:relative;text-align:center;max-width:340px;width:100%;padding:26px 20px 22px;border-radius:28px;border:1.5px solid #f3c969;background:linear-gradient(160deg,rgba(20,32,76,.96),rgba(6,12,36,.98));box-shadow:0 0 60px rgba(243,201,105,.35),0 22px 50px rgba(0,0,0,.6);animation:cwPop .7s cubic-bezier(.2,1.4,.4,1)}
#cewin img.cl{width:92px;height:auto;animation:cwBob 2.2s ease-in-out infinite;filter:drop-shadow(0 0 22px rgba(255,200,60,.85))}
#cewin .vip{display:inline-block;margin-top:6px;padding:3px 14px;border-radius:99px;font:800 12px/1.6 system-ui,sans-serif;letter-spacing:2px;color:#4a3200;background:linear-gradient(135deg,#ffe9ad,#f3c969)}
#cewin h2{margin:10px 0 4px;font-size:29px;font-weight:900;background:linear-gradient(90deg,#ffe9ad,#f3c969,#fff3c4,#f3c969);-webkit-background-clip:text;background-clip:text;color:transparent}
#cewin .nm{font-weight:800;font-size:17px;color:#eaf0ff;overflow-wrap:anywhere}
#cewin .pz{margin:14px 0 6px;padding:12px;border-radius:16px;background:rgba(243,201,105,.12);border:1px dashed rgba(243,201,105,.6);color:#ffe9a6;font-weight:800;font-size:18px;overflow-wrap:anywhere}
#cewin .sb{color:#9fb0d8;font-size:13px;line-height:1.7;margin:6px 0 14px}
#cewin button{width:100%;border:0;border-radius:14px;padding:13px 0;font:800 16px inherit;cursor:pointer;color:#4a3200;background:linear-gradient(135deg,#ffe9ad,#f3c969)}
@keyframes cwIn{from{opacity:0}to{opacity:1}}@keyframes cwPop{from{opacity:0;transform:scale(.6) translateY(30px)}to{opacity:1;transform:none}}
@keyframes cwBob{0%,100%{transform:translateY(2px) scale(1)}50%{transform:translateY(-7px) scale(1.06)}}@keyframes cwSpin{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){#cewin,#cewin .box,#cewin img.cl,#cewin .rays{animation:none}}`;document.head.appendChild(st)})();
function seenWin(id){if(window.__sw&&window.__sw.has(String(id)))return true;try{return(localStorage.getItem('ceWon')||'').split(',').includes(String(id))}catch(e){return false}}
function markWin(id){try{if(window.__sw)window.__sw.add(String(id));const a=(localStorage.getItem('ceWon')||'').split(',').filter(Boolean);a.push(String(id));localStorage.setItem('ceWon',a.slice(-30).join(','))}catch(e){}try{sb.rpc('mark_win_seen',{p_id:+id}).then(()=>{},()=>{})}catch(e){}}
function checkWin(tries){
 if(!ready()||document.getElementById('cewin'))return;
 if(!window.__swLoaded){if(!window.__swP)window.__swP=Promise.resolve(sb.rpc('my_seen_wins')).then(r=>{window.__sw=new Set(((r&&r.data)||[]).map(String));window.__swLoaded=1},()=>{window.__sw=new Set();window.__swLoaded=1});window.__swP.then(()=>checkWin(tries));return}
 const w=((B&&B.winners)||[]).find(x=>x.me&&!seenWin(x.id)&&(!x.drawn_at||Date.now()-new Date(x.drawn_at)<12096e5));
 if(!w)return;
 if(document.getElementById('vob')){if((tries||0)<30)setTimeout(()=>checkWin((tries||0)+1),2000);return}
 markWin(w.id);
 const it=IT(w),nm=esc(it?it.n:String(w.title).split('|')[0].trim()),pts=+w.prize_points||0;
 const prize=pts>0?'🏆 +'+pts+' '+L('points','پوائنٹس'):'🎁 '+nm;
 const sub=pts>0?L('Your prize points have been added to your account.','آپ کے انعام کے پوائنٹس آپ کے اکاؤنٹ میں شامل ہو چکے ہیں۔'):L('Please contact Customer Service in Help to receive your prize.','انعام وصول کرنے کے لیے ہیلپ میں کسٹمر سروس سے رابطہ کریں۔');
 const o=document.createElement('div');o.id='cewin';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
 o.innerHTML='<div class="rays"></div><div class="box"><img class="cl" src="logo-mark.svg?v=17" alt=""><div><span class="vip">VIP WINNER</span></div><h2>'+L('Congratulations!','مبارک ہو!')+'</h2><div class="nm">'+esc((P&&P.name)||'')+'</div><div class="mute" style="margin-top:6px">'+L('You won the Lucky Draw','آپ لکی ڈرا جیت گئے ہیں')+(pts>0?' · '+nm:'')+'</div>'+(it&&it.img?'<img src="'+esc(it.img)+'" alt="" onerror="this.style.display=\'none\'" style="width:100%;max-height:170px;object-fit:cover;border-radius:14px;margin-top:12px;border:2px solid #f3c969">':'')+'<div class="pz">'+prize+'</div><div class="sb">'+sub+'</div><button id="cewinx">'+L('Awesome! 🎉','شکریہ! 🎉')+'</button></div>';
 document.body.appendChild(o);
 try{window.SFX?SFX.play('join'):(navigator.vibrate&&navigator.vibrate([30,60,30]))}catch(e){}
 try{boom();setTimeout(boom,800);setTimeout(boom,1700)}catch(e){}
 const x=document.getElementById('cewinx');if(x)x.onclick=()=>o.remove();
 try{if(typeof load==='function')load()}catch(e){}
}
async function loadB(silent){try{const{data,error}=await sb.rpc('draw_board');if(error)throw error;B=data||{draws:[],winners:[]};inject(true);paint();try{checkWin()}catch(e){}}catch(e){if(!silent)toast(e.message||'Error')}}
function open(){if(document.getElementById('ld'))return;const d=document.createElement('div');d.id='ld';d.className='ov';d.style.zIndex=40;d.onclick=e=>{if(e.target===d)close()};d.innerHTML='<div class="sh" id="ldb" style="padding:14px"></div>';document.body.appendChild(d);paint();loadB()}
function close(){const d=document.getElementById('ld');if(d)d.remove()}
async function join(id){const d=((B&&B.draws)||[]).find(x=>x.id===id);if(!d)return;
 if(d.entry_cost>0&&!await uiConfirm(L('Join this draw?','اس ڈرا میں شامل ہوں؟'),L(`Join this draw for ${d.entry_cost} points?`,`${d.entry_cost} پوائنٹس میں اس ڈرا میں شامل ہوں؟`),L('Join','شامل ہوں')))return;
 const{error}=await sb.rpc('enter_draw',{p_draw:id});if(error){toast(error.message);return}
 try{window.SFX?SFX.play('join'):(navigator.vibrate&&navigator.vibrate(15))}catch(e){}try{boom()}catch(e){}
 toast(L('You joined the draw. Good luck! 🍀','آپ ڈرا میں شامل ہو گئے۔ نصیب اچھا ہو! 🍀'));
 try{if(typeof load==='function')await load()}catch(e){}await loadB()}
window.LuckyDraw={open,close,join};
let q=0;const app=document.getElementById('app');
if(app&&window.MutationObserver)new MutationObserver(()=>{if(q)return;q=1;requestAnimationFrame(()=>{q=0;inject()})}).observe(app,{childList:true});
(function init(){if(ready())loadB(true);else setTimeout(init,700)})();
setInterval(()=>{if(!document.hidden&&ready())loadB(true)},45000);
})();

/* ===== ui2 ===== */
/* CrownEarn UI 2: Referral page, floating Help button with chat panel */





const WA=`<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>`;
function referView(){
 const pct=D.cfg.referral_percent??10,fb=+D.cfg.referral_first_bonus||0,R=D.refs||[],earned=R.reduce((a,x)=>a+(+x.earned||0),0),act=R.filter(x=>+x.tasks>0).length;
 const link=refLink(),msg='Join CrownEarn: complete simple tasks and earn PKR. '+link;
 return `<div class="hd" style="margin:4px 2px">Referral 🤝</div><div class="mute" style="margin:0 2px">Invite friends. Earn commission whenever they earn.</div>
<div class="hero" style="display:block;text-align:center"><small>Your commission</small><div class="big">${pct}%</div><small>of every task your friends complete, for as long as they use the app${fb?`<br>+ ${fb} pts when a friend completes ${D.cfg.referral_min_tasks||3} tasks`:''}</small></div>
<div class="grid3"><div class="card"><b>${R.length}</b><span class="mute">Friends</span></div><div class="card"><b>${act}</b><span class="mute">Active</span></div><div class="card"><b>${earned}</b><span class="mute">Pts earned</span></div></div>
<div class="card"><b>Your link</b><div class="sum" style="word-break:break-all"><b dir="ltr">${esc(link)}</b></div><div class="two"><button class="g" onclick="copyRef()">Copy link</button><a href="https://wa.me/?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener noreferrer" style="background:#25d366;color:#fff;display:inline-flex;align-items:center;justify-content:center;gap:8px;font-weight:700;border-radius:14px;padding:10px 14px;text-decoration:none;border-bottom:4px solid #1a9e4b">${WA} WhatsApp</a></div><div class="mute" style="margin-top:8px">Your code: <b>${esc(P.ref_code)}</b></div></div>
<div class="card"><b>How it works</b><div class="mute">1. Send your link to a friend, for example on WhatsApp.<br>2. They sign up and complete tasks.<br>3. You get ${pct}% extra on every approved task. For example, a friend earns 500 pts and you get ${Math.floor(500*pct/100)} pts. It does not reduce their earnings.</div></div>
<div class="sec">Your friends (${R.length})</div>${R.map(x=>`<div class="card"><div class="row"><b>${esc(x.name)} <span class="mute">· ID ${esc(x.fid||'')}</span></b><span class="rw">+${x.earned} pts</span></div><div class="mute">Joined ${new Date(x.joined).toLocaleDateString()} · ${x.tasks??0} tasks done${+x.tasks>0?' · active':' · not started yet'}</div></div>`).join('')||'<div class="card mute">No friends yet. Share your link to get started.</div>'}`}
const AGENT=n=>`<svg width="${n}" height="${n}" viewBox="0 0 64 64" aria-hidden="true"><path d="M12 62c0-12 9-18 20-18s20 6 20 18z" fill="#6a4cf5"/><rect x="28" y="40" width="8" height="8" rx="3" fill="#f2c09a"/><circle cx="32" cy="30" r="15" fill="#ffd9b3"/><path d="M17 29c0-10 6-17 15-17s15 7 15 17c-3-6-8-9-15-9s-12 3-15 9z" fill="#4a3200"/><path d="M15 31v-3c0-11 7-19 17-19s17 8 17 19v3" fill="none" stroke="#2b2b3a" stroke-width="3.5" stroke-linecap="round"/><rect x="10" y="28" width="7" height="12" rx="3.5" fill="#2b2b3a"/><rect x="47" y="28" width="7" height="12" rx="3.5" fill="#2b2b3a"/><path d="M50.5 39c0 7-6 10-13 10" fill="none" stroke="#2b2b3a" stroke-width="2.5" stroke-linecap="round"/><circle cx="36.5" cy="49" r="3" fill="#2b2b3a"/><circle cx="26.5" cy="31" r="2" fill="#4a3200"/><circle cx="37.5" cy="31" r="2" fill="#4a3200"/><ellipse cx="23" cy="36" rx="3" ry="2" fill="#ff9aa2" opacity=".7"/><ellipse cx="41" cy="36" rx="3" ry="2" fill="#ff9aa2" opacity=".7"/><path d="M27 38c2.5 3 7.5 3 10 0" fill="none" stroke="#4a3200" stroke-width="2" stroke-linecap="round"/></svg>`;
function fabBadge(){const b=$('fbd');if(b){b.style.display=unread?'inline-block':'none';b.textContent=''}}
function mountFab(){if(!P||$('fab'))return;document.body.insertAdjacentHTML('beforeend',`<button id="fab" aria-label="Customer service" onclick="openHelp()" style="position:fixed;right:14px;bottom:calc(82px + env(safe-area-inset-bottom,0px));height:52px;border-radius:26px;border:0;background:linear-gradient(135deg,#ffe9ad,#f3c969);color:#4a3200;box-shadow:0 10px 26px rgba(243,201,105,.45),inset 0 1px 0 rgba(255,255,255,.5);z-index:25;display:flex;align-items:center;gap:7px;padding:0 14px 0 10px;font-weight:800;font-size:11px;line-height:1.15"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4a3200" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.6L4 20l1-4.2A8.5 8.5 0 1 1 21 11.5Z"/><circle cx="9" cy="11.5" r="1" fill="#4a3200" stroke="none"/><circle cx="13" cy="11.5" r="1" fill="#4a3200" stroke="none"/><circle cx="17" cy="11.5" r="1" fill="#4a3200" stroke="none"/></svg><span style="text-align:left">Customer<br>Service</span><i class="bdg" id="fbd" style="position:absolute;top:-4px;right:-4px;display:none"></i><i class="dot-live" aria-hidden="true" style="border-color:#ffe9ad"></i></button>`);fabBadge();setTimeout(function(){try{guideGet()}catch(e){}},200)}
function openHelp(){if($('hp')||!window.Chat)return;const d=document.createElement('div');d.id='hp';d.className='ov';d.style.zIndex=40;d.onclick=e=>{if(e.target===d)closeHelp()};
 d.innerHTML=`<div class="sh" style="padding:14px"><div class="row"><div class="hd gr" style="font-size:20px">${AGENT(30)} Customer Service</div><button class="o" style="padding:4px 12px" onclick="closeHelp()" aria-label="Close">✕</button></div>${helpView().replace(/<div class="hd"[^>]*>.*?<\/div>/,'')}</div>`;
 document.body.appendChild(d);Chat.open($('chat'),U.id,'user',helpRef);fetchHours()}
function closeHelp(){if(window.Chat)Chat.close();const d=$('hp');if(d)d.remove()}
function patch2(){if(tab==='wallet'){const bd=[...document.querySelectorAll('#app .sec')].find(e=>e.textContent==='My badges');if(bd){const c=bd.nextElementSibling;if(c)c.remove();bd.remove()}}}

/* ===== extras ===== */
/* CrownEarn Home extras: announcement, missions, weekly top earners, recent payouts */
async function homeExtras(){
 const[a,b,r,mi]=await Promise.all([sb.from('settings').select('text_value').eq('key','announcement').single(),sb.rpc('weekly_board'),sb.rpc('recent_payouts'),Promise.resolve(sb.rpc('my_missions')).catch(()=>({error:1}))]);
 if(tab!=='home')return;
 const an=a.data&&a.data.text_value,e1=$('ann');if(e1&&an)e1.innerHTML=`<div class="card" style="border:2px solid var(--gold)"><b>📢 Announcement</b><div style="overflow-wrap:anywhere;white-space:pre-wrap;margin-top:4px">${esc(an)}</div></div>`;
 const bd=b.data||{},top=bd.top||[],me=bd.me,pay=Array.isArray(r.data)?r.data:[],hx=$('hx');if(!hx)return;
 const medal=i=>['🥇','🥈','🥉'][i]||(i+1)+'.';
 const done=D.subs.filter(s=>s.user_id===U.id&&s.status==='approved').length,mine=D.tasks.filter(t=>t.owner===U.id).length;
 const M=[['🌱','Complete your first task',done,1],['⭐','Complete 5 tasks',done,5],['🔥','Keep a 3-day streak',P.streak,3],['🤝','Invite a friend',D.refs.length,1],['📣','Give your first task',mine,1],['💸','Make your first withdrawal',D.wds.length,1]];
 const open=M.filter(m=>m[2]<m[3]).slice(0,3),st=P.streak,BG=[['🌱','First task',done>=1],['🔥','3-day streak',st>=3],['💸','First withdrawal',D.wds.length>=1],['🏆','Gold member',done>=3]],lv=1+Math.floor((done*100+st*20)/200);
 hx.innerHTML=`<div class="sec">Missions</div>${(mi&&!mi.error&&Array.isArray(mi.data))?ceMissionCards(mi.data):open.map(m=>`<div class="card"><div class="row"><span>${m[0]} ${m[1]}</span><span class="tag">${Math.min(m[2],m[3])}/${m[3]}</span></div><div class="pb" style="background:var(--soft);height:10px"><i style="width:${Math.min(100,m[2]/m[3]*100)}%"></i></div></div>`).join('')||'<div class="card mute">All missions complete. Well done! 🎉</div>'}
<div class="sec">Top earners this week 🏆</div><div class="card">${top.length?top.map((t,i)=>`<div class="row" style="${t.me?'font-weight:700':''}"><span>${medal(i)} ${esc(t.name)}${t.me?' (you)':''}</span><span class="mute">${t.pts} pts</span></div>`).join(''):'<div class="mute">No one yet. Complete a task to be first!</div>'}${me&&!top.some(t=>t.me)?`<div class="mute" style="margin-top:6px">You: #${me.rank} · ${me.pts} pts</div>`:''}</div>
<div class="sec">My badges · Level ${lv}</div><div class="card"><div class="bd">${BG.map(b=>`<div class="${b[2]?'on':''}"><span>${b[0]}</span>${b[1]}</div>`).join('')}</div></div>
${pay.length?`<div class="sec">Recent payouts ✅</div>${pay.map(p=>`<div class="card row"><span>${esc(p.name)}</span><span class="rw">PKR ${p.amt} paid</span></div>`).join('')}`:''}`}


/* ===== Blocked account: full-screen red page with the reason the admin wrote ===== */
function ceBlockPage(){try{
 const old=document.getElementById('blkpg');
 if(!P||!P.is_blocked){if(old)old.remove();document.body.classList.remove('blkon');return}
 if(window.__blkHide){if(old)old.remove();document.body.classList.remove('blkon');return}
 const why=(P.block_reason||'').trim(),h=`<div class="blk-card"><div class="blk-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7.5 3v5.5c0 4.6-3.1 8.1-7.5 9.5-4.4-1.4-7.5-4.9-7.5-9.5V6L12 3z"/><path d="M9 9l6 6M15 9l-6 6"/></svg></div>
<h1 class="blk-t">${L('Your account is blocked','آپ کا اکاؤنٹ بلاک کر دیا گیا ہے')}</h1>
<div class="blk-l">${L('Reason','بلاک ہونے کی وجہ')}</div>
<div class="blk-r">${why?esc(why):L('Please contact support to learn the reason.','وجہ جاننے کے لیے سپورٹ سے رابطہ کریں۔')}</div>
<div class="blk-n">${L('While blocked you cannot submit tasks, deposit or withdraw.','بلاک کے دوران آپ ٹاسک جمع نہیں کر سکتے، ڈپازٹ یا ودڈرا نہیں کر سکتے۔')}</div>
<button class="blk-b" onclick="ceBlockHelp()">${L('Contact support','سپورٹ سے رابطہ کریں')}</button>
<button class="blk-b o" onclick="logout()">${L('Log out','لاگ آؤٹ')}</button></div>`;
 let d=old;if(!d){d=document.createElement('div');d.id='blkpg';d.setAttribute('role','alertdialog');d.setAttribute('aria-modal','true');document.body.appendChild(d)}
 if(d.dataset.k!==h){d.innerHTML=h;d.dataset.k=h}
 document.body.classList.add('blkon')}catch(e){}}
function ceBlockHelp(){window.__blkHide=1;ceBlockPage();try{go('help')}catch(e){}}
{const _bd=draw;draw=function(){const r=_bd.apply(this,arguments);ceBlockPage();return r}}

/* ===== Missions on Home (set by the admin) ===== */
const ceUr=()=>{try{return localStorage.getItem('lang')==='ur'}catch(e){return false}};
const CE_MR={tasks:['Complete tasks','ٹاسک مکمل کریں'],friends:['Invite friends','دوستوں کو بلائیں'],active_friends:['Friends who finish a task','وہ دوست جو ٹاسک مکمل کریں'],streak:['Daily login streak (days)','روزانہ لاگ اِن کا سلسلہ (دن)'],earn_points:['Earn points from tasks','ٹاسک سے پوائنٹس کمائیں']};
function ceLeft(sec){sec=Math.max(0,Math.floor(sec));const d=Math.floor(sec/86400),h=Math.floor(sec%86400/3600),m=Math.floor(sec%3600/60),s=sec%60;return d?`${d}d ${h}h`:h?`${h}h ${m}m`:`${m}m ${String(s).padStart(2,'0')}s`}
function ceDurTxt(min){if(!min)return'';if(min%1440===0){const n=min/1440;return n+(n>1?' days':' day')}if(min%60===0){const n=min/60;return n+(n>1?' hours':' hour')}return min+' min'}
function ceMissionCards(list){
 const rank={active:0,idle:1,completed:2,expired:3};
 const ms=list.slice().sort((x,y)=>(rank[x.status]-rank[y.status])||0);
 if(!ms.length)return '<div class="card mute">'+L('No missions right now. Check back soon!','ابھی کوئی مشن نہیں۔ جلد دوبارہ دیکھیں!')+'</div>';
 return ms.map(m=>{
  const t=(ceUr()&&m.title_ur)?m.title_ur:m.title,rules=m.rules||[],done=m.status==='completed',exp=m.status==='expired',act=m.status==='active';
  const rows=rules.map(r=>{const lab=(CE_MR[r.type]||[r.type,r.type])[ceUr()?1:0],pct=Math.min(100,Math.round((r.value||0)/r.target*100));
   return `<div style="margin-top:8px"><div class="row" style="font-size:13px"><span>${esc(lab)}</span><span class="mute">${Math.min(r.value||0,r.target)}/${r.target}</span></div><div class="pb" style="background:var(--soft);height:8px"><i style="width:${pct}%"></i></div></div>`}).join('');
  let foot='';
  if(done)foot=`<div style="margin-top:10px;font-weight:700">✅ ${L('Completed','مکمل')}${m.reward>0?' · +'+m.reward+' '+L('points','پوائنٹس'):''}</div>`;
  else if(exp)foot=`<div class="mute" style="margin-top:10px">⏰ ${L('Time is up','وقت ختم ہو گیا')}</div>`;
  else if(act&&m.left_seconds!=null)foot=`<div class="mute" style="margin-top:10px">⏳ <b data-mexp="${Date.now()+m.left_seconds*1000}">${ceLeft(m.left_seconds)}</b> ${L('left','باقی')}</div>`;
  else if(act&&m.window_minutes)foot=`<div class="mute" style="margin-top:10px">⏱ ${L('You have '+ceDurTxt(m.window_minutes)+' once you start. The timer begins with your first action.','شروع کرنے کے بعد آپ کے پاس '+ceDurTxt(m.window_minutes)+' ہوں گے۔ ٹائمر آپ کے پہلے عمل سے شروع ہو گا۔')}</div>`;
  if(m.status==='idle'&&m.start_mode==='tap')foot=`<button class="w" style="margin-top:10px" onclick="ceMStart(${m.id},this)">${L('Start mission','مشن شروع کریں')}${m.window_minutes?' · '+ceDurTxt(m.window_minutes):''}</button>`;
  return `<div class="card" style="${done||exp?'opacity:.85':''}"><div class="row"><span><b>${esc(m.icon||'🎯')} ${esc(t)}</b></span>${m.reward>0?`<span class="tag">+${m.reward} ${L('pts','پوائنٹس')}</span>`:''}</div>${rows}${foot}</div>`}).join('')}
async function ceMStart(id,b){if(b){b.disabled=true}try{const{error}=await sb.rpc('start_mission',{p_id:id});if(error){toast(error.message);if(b)b.disabled=false;return}}catch(e){toast('Network error. Try again');if(b)b.disabled=false;return}
 if(typeof homeExtras==='function')homeExtras()}
if(!window.__mtick){window.__mtick=setInterval(()=>{try{document.querySelectorAll('[data-mexp]').forEach(e=>{const l=(+e.dataset.mexp-Date.now())/1000;e.textContent=l<=0?'0m 00s':ceLeft(l);if(l<=0&&!e.dataset.done){e.dataset.done=1;if(typeof homeExtras==='function'&&tab==='home')setTimeout(homeExtras,1500)}})}catch(e){}},1000)}

/* ===== Captcha (Cloudflare Turnstile). Works only when window.CE_TURNSTILE has a site key; empty = off.
   The check runs quietly in the background as soon as the login screen opens, so pressing the button is instant.
   Only when Cloudflare needs a tap does a small clean window appear. ===== */
var CAP={w:null,tok:null,wait:[],err:false,host:null,loading:null};
function ceCapMsg(){return L('Security check failed. Check your internet and try again.','سکیورٹی چیک ناکام ہو گیا۔ انٹرنیٹ چیک کر کے دوبارہ کوشش کریں۔')}
function ceTsLoad(){if(window.turnstile)return Promise.resolve();if(_tsP)return _tsP;_tsP=new Promise((res,rej)=>{if(document.getElementById('ce-ts')){const t0=Date.now();(function w(){if(window.turnstile)res();else if(Date.now()-t0>20000){_tsP=null;rej(new Error('load'))}else setTimeout(w,40)})();return}const s=document.createElement('script');s.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';s.async=true;s.onload=()=>res();s.onerror=()=>{_tsP=null;rej(new Error('load'))};document.head.appendChild(s)});return _tsP}
var _tsP=null;
function ceCapShow(on){if(CAP.host)CAP.host.classList.toggle('show',!!on)}
function ceCapFlush(ok,v){const w=CAP.wait;CAP.wait=[];w.forEach(x=>{clearTimeout(x.t);ok?x.res(v):x.rej(new Error(ceCapMsg()))})}
async function ceCapStart(){
 const key=window.CE_TURNSTILE||'';if(!key||CAP.w!==null||CAP.loading)return;
 CAP.loading=ceTsLoad().then(()=>{
  const h=document.createElement('div');h.id='cecap';
  h.innerHTML='<div class="cecap-c"><div class="cecap-t">'+L('Quick security check','سکیورٹی چیک')+'</div><div class="cecap-s">'+L('Please confirm you are human','براہِ کرم تصدیق کریں کہ آپ انسان ہیں')+'</div><div class="cecap-w"></div></div>';
  document.body.appendChild(h);CAP.host=h;
  CAP.w=window.turnstile.render(h.querySelector('.cecap-w'),{sitekey:key,appearance:'interaction-only',theme:'auto',
   callback:t=>{CAP.tok=t;CAP.err=false;ceCapShow(false);ceCapFlush(true,t)},
   'before-interactive-callback':()=>ceCapShow(true),
   'after-interactive-callback':()=>ceCapShow(false),
   'expired-callback':()=>{CAP.tok=null;try{window.turnstile.reset(CAP.w)}catch(e){}},
   'timeout-callback':()=>{try{window.turnstile.reset(CAP.w)}catch(e){}},
   'error-callback':()=>{CAP.tok=null;CAP.err=true;ceCapShow(false);ceCapFlush(false)}});
 }).catch(()=>{CAP.loading=null;CAP.err=true;ceCapFlush(false)})}
async function ceCaptcha(){
 const key=window.CE_TURNSTILE||'';if(!key)return undefined;
 ceCapStart();
 const take=()=>{const t=CAP.tok;CAP.tok=null;setTimeout(()=>{try{window.turnstile.reset(CAP.w)}catch(e){}},50);return t};
 if(CAP.tok)return take();
 if(CAP.err&&CAP.w!==null){CAP.err=false;try{window.turnstile.reset(CAP.w)}catch(e){}}
 else if(CAP.err&&CAP.w===null){CAP.err=false;CAP.loading=null;ceCapStart()}
 return new Promise((res,rej)=>{const x={res:t=>res(take()),rej,t:setTimeout(()=>{CAP.wait=CAP.wait.filter(y=>y!==x);rej(new Error(ceCapMsg()))},60000)};CAP.wait.push(x)})}
{const _au=auth;auth=function(){try{ceCapStart()}catch(e){}return _au.apply(this,arguments)}}
function ceAuthErr(e){const m=(e&&e.message)||String(e||'');if(/captcha/i.test(m)){try{if(CAP.w!==null)window.turnstile.reset(CAP.w)}catch(x){}return L('Security check failed. ','سکیورٹی چیک ناکام ہو گیا۔ ')+m}return m}
/* ===== lang ===== */
/* CrownEarn Urdu: language switch, right-to-left layout, translations (part 1: main screens) */
(()=>{
const T={'Home':'ہوم','Tasks':'ٹاسکس','Add Task':'ٹاسک دیں','Referral':'ریفرل','Wallet':'والٹ',
'How much will you earn today?':'آج کتنا کمائیں گے؟','Your earnings':'آپ کی کمائی','PKR':'روپے',
'CrownEarn says: Wow! You can withdraw now':'پیسو کہتا ہے: واہ! اب آپ ودڈرا کر سکتے ہیں','Daily bonus':'روزانہ بونس','Come back tomorrow':'کل پھر آئیں',
'Deposit':'ڈپازٹ','Add task':'ٹاسک دیں','Withdraw':'ودڈرا','Tasks for you':'آپ کے لیے ٹاسکس','Open':'کھولیں','Under review':'جانچ جاری','See all tasks':'سب ٹاسکس دیکھیں','Submit proof':'ثبوت دیں','Done ✔':'مکمل ✔','Rejected':'رد',
'No tasks right now. Check back soon!':'ابھی کوئی ٹاسک نہیں۔ جلد دوبارہ دیکھیں!','All':'سب','App install':'ایپ انسٹال','Sign up':'سائن اپ','Survey':'سروے','Other':'دیگر','No tasks in this category right now.':'اس قسم میں ابھی کوئی ٹاسک نہیں۔',
'My earnings (withdrawable)':'میری کمائی (ودڈرا کے قابل)','Task credit (deposit)':'ٹاسک کریڈٹ (ڈپازٹ)','Use it to give tasks to others':'دوسروں کو ٹاسک دینے کے لیے','My requests':'میری درخواستیں','Pending':'انتظار میں','Paid ✔':'ادا ✔','Approved ✔':'منظور ✔',
'My badges':'میرے بیجز','First task':'پہلا ٹاسک','3-day streak':'3 دن کا سلسلہ','First withdrawal':'پہلا ودڈرا','Gold member':'گولڈ ممبر','Transactions':'لین دین','Task reward':'ٹاسک کا انعام','Daily bonus ':'روزانہ بونس','Withdrawal':'ودڈرا','Withdrawal refund':'ودڈرا کی واپسی','Task created':'ٹاسک بنایا','Task refund':'ٹاسک کی واپسی','Friend commission':'دوست کا کمیشن','Friend bonus':'دوست کا بونس',
'Log out':'لاگ آؤٹ','Open Admin Panel':'ایڈمن پینل کھولیں','Payment receipts':'ادائیگی کی رسیدیں','Payment sent':'ادائیگی بھیج دی گئی','Terms and Privacy':'شرائط اور پرائیویسی','No transactions yet.':'ابھی کوئی لین دین نہیں۔',
'Invite friends. Earn commission whenever they earn.':'دوستوں کو بلائیں۔ جب وہ کمائیں تو آپ کو کمیشن ملے۔','Your commission':'آپ کا کمیشن','of every task your friends complete, for as long as they use the app':'آپ کے دوستوں کے ہر مکمل ٹاسک کا، جب تک وہ ایپ استعمال کریں',
'Friends':'دوست','Active':'فعال','Pts earned':'کمائے پوائنٹس','Your link':'آپ کا لنک','Copy link':'لنک کاپی کریں','WhatsApp':'واٹس ایپ','Your code:':'آپ کا کوڈ:','How it works':'کیسے کام کرتا ہے',
'1. Send your link to a friend, for example on WhatsApp.':'1. اپنا لنک دوست کو بھیجیں، مثلاً واٹس ایپ پر۔','2. They sign up and complete tasks.':'2. وہ سائن اپ کر کے ٹاسک مکمل کرتے ہیں۔','No friends yet. Share your link to get started.':'ابھی کوئی دوست نہیں۔ شروع کرنے کے لیے اپنا لنک بھیجیں۔',
'Customer':'کسٹمر','Service':'سروس','Customer Service':'کسٹمر سروس','Support hours':'سپورٹ کے اوقات','You can write at any time. We reply during support hours.':'آپ کسی بھی وقت لکھ سکتے ہیں۔ ہم سپورٹ کے اوقات میں جواب دیں گے۔',
'General':'عمومی','Task':'ٹاسک','Message':'پیغام','🔒 Messages are cleared after 24 hours':'🔒 پیغام 24 گھنٹے بعد صاف ہو جاتے ہیں','No messages yet. Say hello 👋':'ابھی کوئی پیغام نہیں۔ سلام کریں 👋','Today':'آج','Yesterday':'کل',
'Missions':'مشنز','Complete your first task':'اپنا پہلا ٹاسک مکمل کریں','Complete 5 tasks':'5 ٹاسک مکمل کریں','Keep a 3-day streak':'3 دن کا سلسلہ رکھیں','Invite a friend':'دوست کو بلائیں','Give your first task':'اپنا پہلا ٹاسک دیں','Make your first withdrawal':'اپنا پہلا ودڈرا کریں',
'Top earners this week':'ہفتے کے بہترین کمانے والے','Recent payouts':'حالیہ ادائیگیاں','No one yet. Complete a task to be first!':'ابھی کوئی نہیں۔ ٹاسک مکمل کر کے پہلے بنیں!','All missions complete. Well done!':'سب مشن مکمل۔ شاباش!','Announcement':'اعلان'};
const P=[[/^Hello, (.+) 👋$/,n=>`السلام علیکم ${n} 👋`],[/^CrownEarn says: Great job! Only (\d+) points left to withdraw 💪$/,n=>`پیسو کہتا ہے: شاباش! ودڈرا میں بس ${n} پوائنٹس باقی 💪`],
[/^(\d+)-day streak 🔥$/,n=>`${n} دن کا سلسلہ 🔥`],[/^Claim daily bonus \+(\d+)$/,n=>`روزانہ بونس لیں +${n}`],[/^([+-]?\d+) pts · PKR (\d+)$/,(a,b)=>`${a} پوائنٹس · ${b} روپے`],
[/^(\d+) available · every proof is reviewed$/,n=>`${n} دستیاب · ہر ثبوت کی جانچ ہوتی ہے`],[/^(.+) · Level (\d+)$/,(n,l)=>`${n} · لیول ${l}`],[/^(\d+) tasks done · (\d+) withdrawals$/,(a,b)=>`${a} ٹاسک مکمل · ${b} ودڈرا`],
[/^(\d+) pts · (\d+) pts = PKR 1$/,(a,b)=>`${a} پوائنٹس · ${b} پوائنٹ = 1 روپیہ`],[/^Earn (\d+) more points to withdraw$/,n=>`ودڈرا کے لیے ${n} پوائنٹس اور کمائیں`],
[/^PKR (\d+)$/,n=>`${n} روپے`],[/^\+PKR (\d+)$/,n=>`+${n} روپے`],[/^([+-]?\d+) pts$/,n=>`${n} پوائنٹس`],[/^✅ PKR (\d+) paid via (.+)$/,(n,m)=>`✅ ${n} روپے ادا (${m} کے ذریعے)`],[/^Transaction ID: (.+)$/,x=>`ٹرانزیکشن آئی ڈی: ${x}`],
[/^\+ (\d+) pts when a friend completes (\d+) tasks$/,(n,k)=>`+ ${n} پوائنٹس جب دوست ${k} ٹاسک مکمل کرے`],
[/^3\. You get (\d+)% extra on every approved task\. For example, a friend earns 500 pts and you get (\d+) pts\. It does not reduce their earnings\.$/,(a,b)=>`3. آپ کو ہر منظور شدہ ٹاسک پر ${a}% اضافی ملتا ہے۔ مثلاً دوست 500 پوائنٹس کمائے تو آپ کو ${b} ملتے ہیں۔ اس سے ان کی کمائی کم نہیں ہوتی۔`],
[/^Your friends \((\d+)\)$/,n=>`آپ کے دوست (${n})`],[/^· ID (.+)$/,x=>`· آئی ڈی ${x}`],[/^Joined (.+) · (\d+) tasks done · (active|not started yet)$/,(d,n,a)=>`شامل ہوئے ${d} · ${n} ٹاسک مکمل · ${a==='active'?'فعال':'ابھی شروع نہیں کیا'}`],
[/^My badges · Level (\d+)$/,n=>`میرے بیجز · لیول ${n}`],[/^(.+) \(you\)$/,n=>`${n} (آپ)`],[/^You: #(\d+) · (\d+) pts$/,(r,p)=>`آپ: #${r} · ${p} پوائنٹس`]];
window.LangAdd=(t,p)=>{Object.assign(T,t);if(p)P.push(...p)};
const tr=s=>{const k=s.trim();if(!k)return null;if(lang!=='ur'&&lang!=='en'&&window.CE_TR)return window.CE_TR(lang,k);if(T[k]!=null)return T[k];for(const[r,f]of P){const m=k.match(r);if(m)return f(...m.slice(1))}
 let m=k.match(/^([^\sA-Za-z0-9+\-.:(#]+) (.+)$/);if(m&&T[m[2]]!=null)return m[1]+' '+T[m[2]];
 m=k.match(/^(.+?) ([^\sA-Za-z0-9+\-.:)]+)$/);if(m&&T[m[1]]!=null)return T[m[1]]+' '+m[2];return null};
let lang='en';try{lang=localStorage.getItem('lang')||'en'}catch(e){}
function one(n){const k=n.__en!=null?n.__en:n.nodeValue;let out=k;if(lang!=='en'){const t=tr(k);if(t!=null)out=k.match(/^\s*/)[0]+t+k.match(/\s*$/)[0]}if(out!==n.nodeValue){if(n.__en==null)n.__en=k;n.nodeValue=out}}
function attrs(root){root.querySelectorAll('[placeholder],[aria-label]').forEach(e=>{for(const a of['placeholder','aria-label']){if(!e.hasAttribute(a))continue;const k=e['__'+a]!=null?e['__'+a]:e.getAttribute(a),t=lang!=='en'?tr(k):null,v=t!=null?t:k;if(v!==e.getAttribute(a)){if(e['__'+a]==null)e['__'+a]=k;e.setAttribute(a,v)}}})}
function apply(){const root=document.body;if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const p=n.parentNode&&n.parentNode.nodeName;if(p==='SCRIPT'||p==='STYLE')continue;one(n)}attrs(root);btn()}
function btn(){const a=document.getElementById('app');if(!a||document.getElementById('lt'))return;a.insertAdjacentHTML('afterbegin',`<div id="lt" style="display:flex;justify-content:flex-end;gap:8px"><button class="o" style="padding:2px 12px;font-size:13px;border-bottom-width:2px" onclick="Lang.toggle()" aria-label="Language">🌐 ${lang==='ur'?'English':'اردو'}</button></div>`)}
function mode(){const h=document.documentElement;h.lang=lang;h.dir=(lang==='ur'||lang==='ar')?'rtl':'ltr';if((lang==='ur'||lang==='ar')&&!document.getElementById('lgs')){document.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;600;700&display=swap"><style id="lgs">html[dir=rtl] body,html[dir=rtl] button,html[dir=rtl] input,html[dir=rtl] .hd,html[dir=rtl] .sec,html[dir=rtl] .big{font-family:"Noto Naskh Arabic","Sora",system-ui,sans-serif}html[dir=rtl] input:not([inputmode]){text-align:start;unicode-bidi:plaintext}html[dir=rtl] body{line-height:1.8}</style>')}}
function set(l){lang=l;try{localStorage.setItem('lang',l)}catch(e){}mode();const b=document.getElementById('lt');if(b)b.remove();apply()}
window.Lang={toggle:()=>{if(window.CE_PICK)CE_PICK();else{try{localStorage.setItem('lang',lang==='ur'?'en':'ur')}catch(e){}location.reload()}},set,tr};
let q=false;const go=()=>{if(q)return;q=true;requestAnimationFrame(()=>{q=false;apply()})};
mode();apply();if(window.MutationObserver)new MutationObserver(go).observe(document.body,{childList:true,subtree:true,characterData:true});
})();

/* ===== lang2 ===== */
/* CrownEarn Urdu part 2: Add Task form, login, terms, sheets, messages and errors */
(function w(){if(!window.LangAdd)return setTimeout(w,60);
const ST={'Under review':'جانچ جاری','Live ✅':'لائیو ✅','Completed':'مکمل','Rejected':'رد'};
LangAdd({
'Add your task':'اپنا ٹاسک دیں','Paste your link, set the price, and people will complete it for you':'اپنا لنک ڈالیں، قیمت طے کریں، لوگ آپ کا ٹاسک مکمل کریں گے','Task credit:':'ٹاسک کریڈٹ:','Task type':'ٹاسک کی قسم',
'App installs, sign-ups and surveys work best. Follow, subscribe or view tasks on YouTube or TikTok can break their policies.':'ایپ انسٹال، سائن اپ اور سروے بہتر چلتے ہیں۔ یوٹیوب یا ٹک ٹاک پر فالو، سبسکرائب یا ویوز کے ٹاسک ان کی پالیسی کے خلاف ہو سکتے ہیں۔',
'Task title':'ٹاسک کا عنوان','Link':'لنک','Price per task (PKR)':'قیمت فی ٹاسک (روپے)','Number of people':'لوگوں کی تعداد','Total cost:':'کل خرچ:','Create task':'ٹاسک بنائیں','Proofs to review':'جانچ کے لیے ثبوت','Approve':'منظور','Reject':'رد کریں','My tasks':'میرے ٹاسکس','Proof:':'ثبوت:','View screenshot':'اسکرین شاٹ دیکھیں',
'Task picture (app icon, game logo or video thumbnail)':'ٹاسک کی تصویر (ایپ آئیکن، گیم لوگو یا ویڈیو تھمب نیل)','e.g. Install my app and open it':'مثلاً: میرا ایپ انسٹال کریں اور کھولیں',
'Terms of use':'استعمال کی شرائط','Privacy':'پرائیویسی','Back':'واپس',
'• CrownEarn is a task platform. Points are earned only for tasks that are reviewed and approved.':'• کراؤن ارن ایک ٹاسک پلیٹ فارم ہے۔ پوائنٹس صرف ان ٹاسکس پر ملتے ہیں جن کی جانچ ہو کر منظوری ہو۔',
'• One person, one account. Fake accounts and repeated or false proofs lead to a permanent ban and loss of points.':'• ایک شخص، ایک اکاؤنٹ۔ جعلی اکاؤنٹ اور بار بار یا جھوٹے ثبوت پر مستقل پابندی لگے گی اور پوائنٹس ضبط ہوں گے۔',
'• Withdrawals are reviewed and paid manually to JazzCash or Easypaisa. The minimum withdrawal and the rate are shown in the app and may change.':'• ودڈرا کی جانچ ہوتی ہے اور ادائیگی ہاتھ سے JazzCash یا Easypaisa پر کی جاتی ہے۔ کم از کم ودڈرا اور ریٹ ایپ میں دکھائے جاتے ہیں اور بدل سکتے ہیں۔',
'• Deposits are used only to pay for tasks you create. Rejected tasks are refunded to your task credit.':'• ڈپازٹ صرف آپ کے بنائے ہوئے ٹاسکس کی ادائیگی کے لیے استعمال ہوتا ہے۔ رد شدہ ٹاسک کی رقم آپ کے ٹاسک کریڈٹ میں واپس آ جاتی ہے۔',
'• Do not post tasks that break the rules of other platforms, or that are illegal, adult or misleading.':'• ایسے ٹاسک نہ بنائیں جو دوسرے پلیٹ فارمز کے اصولوں کے خلاف ہوں، یا غیر قانونی، غیر اخلاقی یا گمراہ کن ہوں۔',
'• We may reject proofs, tasks or withdrawals that look fraudulent.':'• ہم مشکوک ثبوت، ٹاسک یا ودڈرا رد کر سکتے ہیں۔',
'• We store your name, email, task activity, balances and messages so the app can work.':'• ایپ چلانے کے لیے ہم آپ کا نام، ای میل، ٹاسک کی سرگرمی، بیلنس اور پیغامات محفوظ رکھتے ہیں۔',
'• Proof screenshots and voice notes are private. Only you, the task owner (for proofs) and the admin can see them.':'• ثبوت کے اسکرین شاٹ اور وائس پیغام نجی ہیں۔ صرف آپ، ٹاسک کا مالک (ثبوت کے لیے) اور ایڈمن انہیں دیکھ سکتے ہیں۔',
'• We do not sell your data. We never ask for your password or card details.':'• ہم آپ کا ڈیٹا نہیں بیچتے۔ ہم آپ کا پاس ورڈ یا کارڈ کی تفصیل کبھی نہیں مانگتے۔',
'• Paid withdrawals may appear in the Recent payouts list with a masked name (like A***) and the amount.':'• ادا شدہ ودڈرا "حالیہ ادائیگیاں" میں چھپے ہوئے نام (جیسے A***) اور رقم کے ساتھ نظر آ سکتے ہیں۔',
'• To delete your account or data, message us in Help.':'• اکاؤنٹ یا ڈیٹا مٹانے کے لیے Customer Service میں پیغام کریں۔',
'Complete tasks. Earn rewards. Withdraw to PKR.':'ٹاسک کریں۔ انعام کمائیں۔ روپوں میں نکالیں۔','Email':'ای میل','Password':'پاس ورڈ','Log in':'لاگ اِن','New here?':'نئے ہیں؟','Create account':'اکاؤنٹ بنائیں','Your name':'آپ کا نام','Referral code (optional)':'ریفرل کوڈ (اختیاری)','Already have an account?':'پہلے سے اکاؤنٹ ہے؟',
'6+ characters':'6 یا زیادہ حروف','Name':'نام','Optional':'اختیاری','Link or username':'لنک یا یوزرنیم','Username or comment':'یوزرنیم یا تبصرہ',
'You will receive:':'آپ کو ملیں گے:','Account number':'اکاؤنٹ نمبر','Double-check your number before sending.':'بھیجنے سے پہلے اپنا نمبر دوبارہ دیکھ لیں۔','Send request':'درخواست بھیجیں',
'Do the task first, then upload a screenshot that shows it is done.':'پہلے ٹاسک کریں، پھر اسکرین شاٹ اپلوڈ کریں جو ثبوت ہو کہ کام ہو گیا۔','Screenshot':'اسکرین شاٹ','Note (optional)':'نوٹ (اختیاری)','Send proof':'ثبوت بھیجیں','Awesome!':'شاباش!','Uploading…':'اپلوڈ ہو رہا ہے…',
'Make a deposit':'ڈپازٹ کریں','Send the money, enter the transaction ID, and your credit is added after review.':'رقم بھیجیں، ٹرانزیکشن آئی ڈی لکھیں، جانچ کے بعد آپ کا کریڈٹ شامل ہو جائے گا۔','Send money to this number:':'اس نمبر پر رقم بھیجیں:','Amount (PKR)':'رقم (روپے)','Transaction ID':'ٹرانزیکشن آئی ڈی',
'Recording… tap send when done':'ریکارڈنگ… ختم ہو تو بھیجیں دبائیں','🚫 This message was deleted':'🚫 یہ پیغام مٹا دیا گیا','✏️ Edit (within 15 minutes)':'✏️ ایڈٹ (15 منٹ کے اندر)','🗑 Delete':'🗑 ڈیلیٹ','Cancel':'منسوخ','Editing message…':'پیغام ایڈٹ ہو رہا ہے…',
'Request sent':'درخواست بھیج دی گئی','Task submitted':'ٹاسک جمع ہو گیا','Daily bonus claimed':'روزانہ بونس مل گیا','Link copied':'لنک کاپی ہو گیا','It goes live after the admin reviews it':'ایڈمن کی جانچ کے بعد یہ لائیو ہو جائے گا',
'Proof sent. Points arrive after review.':'ثبوت بھیج دیا گیا۔ جانچ کے بعد پوائنٹس ملیں گے۔','Request sent. Waiting for approval.':'درخواست بھیج دی گئی۔ منظوری کا انتظار ہے۔','Choose a screenshot first':'پہلے اسکرین شاٹ چنیں','Enter your proof':'اپنا ثبوت لکھیں',
'Enter a task title':'ٹاسک کا عنوان لکھیں','Enter a valid link starting with https://':'درست لنک لکھیں جو https:// سے شروع ہو','Minimum is PKR 2 per task and 5 people':'کم از کم 2 روپے فی ٹاسک اور 5 لوگ','Not enough credit. Please deposit first.':'کریڈٹ کم ہے۔ پہلے ڈپازٹ کریں۔',
'Enter a valid number, like 03001234567':'درست نمبر لکھیں، جیسے 03001234567','Enter the transaction ID':'ٹرانزیکشن آئی ڈی لکھیں','Enter your email and a password of 6+ characters':'اپنی ای میل اور 6 یا زیادہ حروف کا پاس ورڈ لکھیں','Check your email to confirm, then log in':'تصدیق کے لیے اپنی ای میل دیکھیں، پھر لاگ اِن کریں',
'Please allow the microphone to send voice messages':'وائس پیغام بھیجنے کے لیے مائیک کی اجازت دیں','Hold on a little longer':'تھوڑا اور ریکارڈ کریں','Could not play this message':'یہ پیغام چل نہیں سکا',
'Login required':'پہلے لاگ اِن کریں','Not enough credit':'کریڈٹ کم ہے','Not enough points':'پوائنٹس کم ہیں','Invalid account number':'اکاؤنٹ نمبر درست نہیں','Task not available':'ٹاسک دستیاب نہیں','You cannot do your own task':'آپ اپنا ٹاسک خود نہیں کر سکتے','Task is full':'ٹاسک بھر چکا ہے',
'This account is blocked. Please contact support in Help.':'یہ اکاؤنٹ بلاک ہے۔ براہ کرم Customer Service سے رابطہ کریں۔','This screenshot was already used. Please upload your own new screenshot.':'یہ اسکرین شاٹ پہلے استعمال ہو چکا ہے۔ اپنا نیا اسکرین شاٹ اپلوڈ کریں۔',
'Too many messages. Please wait a while.':'بہت زیادہ پیغام۔ تھوڑی دیر انتظار کریں۔','You can edit within 15 minutes':'آپ 15 منٹ کے اندر ایڈٹ کر سکتے ہیں','Invalid login credentials':'ای میل یا پاس ورڈ غلط ہے','User already registered':'یہ ای میل پہلے سے رجسٹرڈ ہے','Email not confirmed':'ای میل کی تصدیق نہیں ہوئی',
'Invalid title or link':'عنوان یا لنک درست نہیں','Message must be 1 to 500 characters':'پیغام 1 سے 500 حروف کا ہونا چاہیے'
},[
[/^PKR (\d+) per task · (\d+) people · (.+)$/,(a,b,s)=>`${a} روپے فی ٹاسک · ${b} لوگ · ${ST[s]||s}`],[/^(\d+) \/ (\d+) done$/,(a,b)=>`${a} / ${b} مکمل`],[/^edited · (.+)$/,x=>`ایڈٹ شدہ · ${x}`],
[/^After review, PKR (\d+) will reach your (.+)$/,(n,m)=>`جانچ کے بعد ${n} روپے آپ کے ${m} میں آئیں گے`],[/^\+(\d+) points · keep your streak going!$/,n=>`+${n} پوائنٹس · سلسلہ جاری رکھیں!`],
[/^Minimum deposit is PKR (\d+)$/,n=>`کم از کم ڈپازٹ ${n} روپے ہے`],[/^Minimum withdrawal is (\d+) points$/,n=>`کم از کم ودڈرا ${n} پوائنٹس ہے`]]);
if(window.Lang)Lang.set((function(){try{return localStorage.getItem('lang')||'en'}catch(e){return'en'}})());
})();

/* ===== notify ===== */
/* CrownEarn notifications: bell, list, live updates (English and Urdu) */
(()=>{
const lg=()=>{try{return localStorage.getItem('lang')==='ur'?'ur':'en'}catch(e){return'en'}};
const TPL={
deposit_ok:{en:d=>['Deposit approved ✅',`PKR ${d.amt} was added to your task credit.`],ur:d=>['ڈپازٹ منظور ✅',`${d.amt} روپے آپ کے ٹاسک کریڈٹ میں شامل ہو گئے۔`]},
deposit_no:{en:d=>['Deposit rejected ❌','We could not verify your deposit. Please check the transaction ID or contact Customer Service.'],ur:d=>['ڈپازٹ رد ❌','ہم آپ کا ڈپازٹ تصدیق نہیں کر سکے۔ ٹرانزیکشن آئی ڈی دیکھیں یا کسٹمر سروس سے رابطہ کریں۔']},
wd_paid:{en:d=>['Withdrawal paid 💸',`PKR ${d.amt} was sent to your ${d.method}.${d.txn?' Transaction ID: '+d.txn:''}`],ur:d=>['ودڈرا ادا ہو گیا 💸',`${d.amt} روپے آپ کے ${d.method} میں بھیج دیے گئے۔${d.txn?' ٹرانزیکشن آئی ڈی: '+d.txn:''}`]},
wd_no:{en:d=>['Withdrawal rejected ❌',`Your ${d.pts} points were returned to your balance. Contact Customer Service for details.`],ur:d=>['ودڈرا رد ❌',`آپ کے ${d.pts} پوائنٹس آپ کے بیلنس میں واپس آ گئے۔ تفصیل کے لیے کسٹمر سروس سے رابطہ کریں۔`]},
proof_ok:{en:d=>['Task approved ✅',`+${d.pts} points for "${d.title}".`],ur:d=>['ٹاسک منظور ✅',`"${d.title}" کے +${d.pts} پوائنٹس مل گئے۔`]},
proof_no:{en:d=>['Proof rejected ❌',`"${d.title}"${d.reason?': '+d.reason:'.'}`],ur:d=>['ثبوت رد ❌',`"${d.title}"${d.reason?': '+d.reason:'۔'}`]},
task_live:{en:d=>['Your task is live ⭐',`"${d.title}" was approved and is now visible to everyone.`],ur:d=>['آپ کا ٹاسک لائیو ہو گیا ⭐',`"${d.title}" منظور ہو گیا اور اب سب کو نظر آ رہا ہے۔`]},
task_no:{en:d=>['Task rejected ❌',`"${d.title}" was not approved. PKR ${d.amt} was returned to your task credit.`],ur:d=>['ٹاسک رد ❌',`"${d.title}" منظور نہیں ہوا۔ ${d.amt} روپے آپ کے ٹاسک کریڈٹ میں واپس آ گئے۔`]},
blocked:{en:()=>['Account blocked 🚫','Please contact Customer Service.'],ur:()=>['اکاؤنٹ بلاک 🚫','براہ کرم کسٹمر سروس سے رابطہ کریں۔']},
unblocked:{en:()=>['Account unblocked ✅','You can use the app again.'],ur:()=>['اکاؤنٹ بحال ✅','اب آپ ایپ دوبارہ استعمال کر سکتے ہیں۔']},
draw_win:{en:d=>['You won the Lucky Draw! 🏆',d.pts>0?`"${d.title}": +${d.pts} points were added to your account.`:`"${d.title}": please contact Customer Service to receive your prize.`],ur:d=>['آپ لکی ڈرا جیت گئے! 🏆',d.pts>0?`"${d.title}": ${d.pts} پوائنٹس آپ کے اکاؤنٹ میں شامل ہو گئے۔`:`"${d.title}": انعام وصول کرنے کے لیے کسٹمر سروس سے رابطہ کریں۔`]},
adjust:{en:d=>[(+d.pts>0||+d.pkr>0)?'Balance added 💰':'Balance adjusted',[(+d.pts?((+d.pts>0?'+':'')+d.pts+' points'):''),(+d.pkr?((+d.pkr>0?'+':'')+'PKR '+d.pkr+' credit'):'')].filter(Boolean).join(' and ')+(d.note?' · '+d.note:'')],ur:d=>[(+d.pts>0||+d.pkr>0)?'بیلنس میں اضافہ 💰':'بیلنس میں تبدیلی',[(+d.pts?((+d.pts>0?'+':'')+d.pts+' پوائنٹس'):''),(+d.pkr?((+d.pkr>0?'+':'')+d.pkr+' روپے کریڈٹ'):'')].filter(Boolean).join(' اور ')+(d.note?' · '+d.note:'')]},
announcement:{en:d=>['Announcement 📢',d.text],ur:d=>['اعلان 📢',d.text]},
admin_dep:{en:d=>['New deposit 💳',`PKR ${d.amt} via ${d.method}. Open the admin panel to review.`],ur:d=>['نیا ڈپازٹ 💳',`${d.method} کے ذریعے ${d.amt} روپے۔ جانچ کے لیے ایڈمن پینل کھولیں۔`]},
admin_wd:{en:d=>['New withdrawal request 💸',`PKR ${d.amt} to ${d.method}. Open the admin panel to pay it.`],ur:d=>['ودڈرا کی نئی درخواست 💸',`${d.method} پر ${d.amt} روپے۔ ادائیگی کے لیے ایڈمن پینل کھولیں۔`]},
mission_ok:{en:d=>['Mission complete! 🎯',`"${d.title}"`+(d.pts>0?`: +${d.pts} points were added to your account.`:' is complete.')],ur:d=>['مشن مکمل! 🎯',`"${d.title_ur||d.title}"`+(d.pts>0?`: ${d.pts} پوائنٹس آپ کے اکاؤنٹ میں شامل ہو گئے۔`:' مکمل ہو گیا۔')]}};
const fmt=n=>{const t=TPL[n.kind];return t?t[lg()](n.data||{}):['Notification','']};
const ready=()=>typeof P!=='undefined'&&P&&typeof sb!=='undefined';
const keep=()=>((typeof D!=='undefined'&&D.cfg&&+D.cfg.notif_keep_days)||2)*864e5;
const cutAt=()=>{let c=0;try{c=+localStorage.getItem('ntClear')||0}catch(e){}return Math.max(Date.now()-keep(),c)};
function lazyClean(){try{const k='ntClean',l=+localStorage.getItem(k)||0;if(Date.now()-l>216e5){localStorage.setItem(k,String(Date.now()));sb.rpc('cleanup_old')}}catch(e){}}
let N=[],raf=0;
const unread=()=>{const t=new Date(P.notif_read_at||0);return N.filter(n=>new Date(n.created_at)>t).length};
function badge(){const b=document.getElementById('bdgN');if(!b||!ready())return;const u=unread();b.style.display=u?'inline-block':'none';b.textContent=''}
async function load(){if(!ready())return;const{data,error}=await sb.from('notifications').select('*').order('id',{ascending:false}).limit(40);if(error)return;const c=cutAt();N=(data||[]).filter(n=>new Date(n.created_at)>c);badge();lazyClean()}
function ensure(){if(!ready())return;const row=document.getElementById('lt'),b=document.getElementById('bell');
 if(b){if(row&&b.parentNode!==row){row.insertAdjacentElement('afterbegin',b);row.style.gap='6px';const nb=document.getElementById('nb');if(nb)nb.remove()}return}
 const html='<button id="bell" class="o" aria-label="Notifications" onclick="Notify.open()" style="padding:2px 10px;font-size:15px;border-bottom-width:2px">🔔<i class="bdg" id="bdgN" style="display:none;margin-left:2px"></i></button>';
 if(row){row.insertAdjacentHTML('afterbegin',html);row.style.gap='6px'}else{const a=document.getElementById('app');if(a)a.insertAdjacentHTML('afterbegin','<div id="nb" style="display:flex;justify-content:flex-end">'+html+'</div>')}badge()}
const when=d=>new Date(d).toLocaleString([],{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
async function open(){if(!ready())return;await load();const t0=new Date(P.notif_read_at||0),ur=lg()==='ur';
 const dy=Math.round(keep()/864e5),nt=N.length?`<div class="row" style="margin:6px 0"><span class="mute" style="font-size:12px;flex:1">${ur?dy+' دن سے پرانے نوٹیفکیشن خود ہٹ جاتے ہیں':'Older than '+dy+' day(s) are removed automatically'}</span><button class="clr" onclick="Notify.clear()"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>${ur?'سب صاف کریں':'Clear all'}</button></div>`:'';
 const o=document.createElement('div');o.id='nl';o.className='ov';o.style.zIndex=40;o.onclick=e=>{if(e.target===o)o.remove()};
 o.innerHTML=`<div class="sh" style="padding:14px"><div class="row"><div class="hd" style="font-size:20px">🔔 ${ur?'نوٹیفکیشن':'Notifications'}</div><button class="o" style="padding:4px 12px" aria-label="Close" onclick="document.getElementById('nl').remove()">✕</button></div>${nt}${N.length?N.map(n=>{const[a,b]=fmt(n),nw=new Date(n.created_at)>t0;return `<div class="card" style="${nw?'border-color:var(--gold);border-width:2px':''}"><b>${esc(a)}</b><div>${esc(b)}</div><div class="mute" style="font-size:12px">${when(n.created_at)}</div></div>`}).join(''):`<div class="card mute">${ur?'ابھی کوئی نوٹیفکیشن نہیں۔':'No notifications yet.'}</div>`}</div>`;
 document.body.appendChild(o);
 if(unread()){await sb.rpc('mark_notifs_read');P.notif_read_at=new Date().toISOString();badge()}}
async function clear(){try{localStorage.setItem('ntClear',String(Date.now()))}catch(e){}await sb.rpc('clear_my_notifs');N=[];if(typeof P!=='undefined'&&P)P.notif_read_at=new Date().toISOString();badge();const o=document.getElementById('nl');if(o)o.remove();if(typeof toast==='function')toast(lg()==='ur'?'نوٹیفکیشن صاف ہو گئے':'Notifications cleared')}
window.Notify={open,load,clear};
const iv=setInterval(()=>{if(!ready())return;clearInterval(iv);load();
 try{sb.channel('notif'+Date.now()).on('postgres_changes',{event:'INSERT',schema:'public',table:'notifications'},p=>{load();const[a]=fmt(p.new);try{if(!document.hidden&&window.SFX)SFX.play('notify')}catch(e){}if(typeof toast==='function')toast(a)}).subscribe()}catch(e){}},500);
setInterval(()=>{if(ready()&&!document.hidden)load()},30000);
if(window.MutationObserver)new MutationObserver(()=>{if(raf)return;raf=1;requestAnimationFrame(()=>{raf=0;ensure()})}).observe(document.body,{childList:true,subtree:true});
})();

/* ===== alerts ===== */
/* CrownEarn phone alerts (they also arrive when the app is closed) */
(()=>{
const lg=()=>{try{return localStorage.getItem('lang')==='ur'?'ur':'en'}catch(e){return'en'}};
const S={en:{on:'Turn on phone alerts',off:'Turn off',is:'✅ Phone alerts are on',no:'Alerts are blocked. Allow notifications for this app in your phone settings.',na:'Phone alerts are not supported here. On iPhone, install the app to the Home Screen first.',hint:'Get alerts for payments, approvals and announcements even when the app is closed.',err:'Could not turn on alerts. Try again.'},
ur:{on:'فون پر الرٹ آن کریں',off:'بند کریں',is:'✅ فون الرٹ آن ہیں',no:'الرٹ بلاک ہیں۔ اپنے فون کی سیٹنگز میں اس ایپ کے نوٹیفکیشن کی اجازت دیں۔',na:'یہاں فون الرٹ ممکن نہیں۔ آئی فون پر پہلے ایپ کو ہوم اسکرین پر لگائیں۔',hint:'ادائیگی، منظوری اور اعلان کے الرٹ ایپ بند ہونے پر بھی ملیں۔',err:'الرٹ آن نہیں ہو سکے۔ دوبارہ کوشش کریں۔'}};
const ok=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
const ready=()=>typeof P!=='undefined'&&P&&typeof sb!=='undefined';
const key=s=>{const b=atob((s+'='.repeat((4-s.length%4)%4)).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from([...b].map(c=>c.charCodeAt(0)))};
const cur=async()=>(await navigator.serviceWorker.ready).pushManager.getSubscription();
async function save(s){const j=s.toJSON();const r=await sb.rpc('save_push_sub',{p_endpoint:j.endpoint,p_p256dh:j.keys.p256dh,p_auth:j.keys.auth,p_lang:lg()});if(r&&r.error)throw r.error}
async function vkey(){let k=(typeof D!=='undefined'&&D.cfg&&D.cfg.vapid_public)||'';if(!k){const{data}=await sb.from('settings').select('text_value').eq('key','vapid_public').single();k=data&&data.text_value}return k}
const sameKey=(a,b)=>{try{const x=new Uint8Array(a),y=b;if(x.length!==y.length)return false;for(let i=0;i<x.length;i++)if(x[i]!==y[i])return false;return true}catch(e){return true}};
async function fresh(k){const r=await navigator.serviceWorker.ready;let s=await r.pushManager.getSubscription();
 if(s){const sk=s.options&&s.options.applicationServerKey;if(sk&&!sameKey(sk,key(k))){try{await s.unsubscribe()}catch(e){}s=null}}
 if(!s)s=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key(k)});return s}
async function on(){const t=S[lg()];try{if(await Notification.requestPermission()!=='granted'){render();return}
 const k=await vkey();
 if(!k){toast(t.err);return}
 const s=await fresh(k);
 await save(s);render()}catch(e){toast(t.err+' ('+String((e&&e.message)||e).slice(0,80)+')')}}
async function off(){try{const s=await cur();if(s){const ep=s.endpoint;await s.unsubscribe();await sb.rpc('drop_push_sub',{p_endpoint:ep})}}catch(e){}render()}
async function render(){const box=document.getElementById('pa');if(!box)return;const t=S[lg()];let h;
 if(!ok())h=`<div class="mute">${t.na}</div>`;
 else if(Notification.permission==='denied')h=`<div class="mute">${t.no}</div>`;
 else{const s=await cur().catch(()=>null);h=s&&Notification.permission==='granted'?`<div class="row"><b>${t.is}</b><button class="o" style="padding:4px 12px" onclick="Alerts.off()">${t.off}</button></div>`:`<div class="mute" style="margin-bottom:8px">${t.hint}</div><button class="g w" onclick="Alerts.on()">🔔 ${t.on}</button>`}
 box.innerHTML=h}
window.Alerts={on,off};
let raf=0;new MutationObserver(()=>{if(raf)return;raf=1;requestAnimationFrame(()=>{raf=0;const sh=document.querySelector('#nl .sh');if(false&&sh&&!document.getElementById('pa')){sh.firstElementChild.insertAdjacentHTML('afterend','<div class="card" id="pa" style="margin-top:10px"></div>');render()}})}).observe(document.body,{childList:true,subtree:true});
const iv=setInterval(async()=>{if(!ready())return;clearInterval(iv);if(ok()&&Notification.permission==='granted'){try{const k=await vkey();const s=k?await fresh(k):await cur();if(s)await save(s)}catch(e){}}},1500);
})();

/* ===== names ===== */
/* CrownEarn: account name for deposits and withdrawals */
const acctMem=()=>{try{return JSON.parse(localStorage.getItem('acct')||'{}')}catch(e){return{}}};
const acctSave=o=>{try{localStorage.setItem('acct',JSON.stringify({...acctMem(),...o}))}catch(e){}};
let ACC={};
function showAcct(){const k=M==='Easypaisa'?'easy':'jazz',num=ACC['pay_'+k+'_number'],nm=ACC['pay_'+k+'_name'],e=$('acct');if(e)e.innerHTML=num?`Send money to this account:<br>Number: <b dir="ltr">${esc(num)}</b><br>Account name: <b>${esc(nm||'-')}</b>`:'Not set yet. Please contact Customer Service.'}
async function openD2(){M='JazzCash';ACC={};try{const{data}=await sb.from('settings').select('key,text_value').in('key',['pay_jazz_number','pay_jazz_name','pay_easy_number','pay_easy_name']);(data||[]).forEach(r=>{ACC[r.key]=r.text_value||''})}catch(e){}
 sheet('Make a deposit','Send the money, enter the transaction ID, and your credit is added after review.',MSF('showAcct()')+`<div class="sum" id="acct"></div><label>Amount (PKR)</label><input id="da" inputmode="numeric" placeholder="500"><label>Transaction ID</label><input id="dt" placeholder="1234567890">`,'Send request','reqD()');showAcct()}
let WSEL=null;
const wdOpts=()=>((window.CE&&CE.tiers)||[]).filter(x=>+x.a>0);
const wdPts=x=>Math.ceil(((+x.a||0)+(+x.f||0))/rate());
function wdPick(i){WSEL=i;const o=wdOpts()[i];document.querySelectorAll('#wdt button').forEach((b,j)=>b.classList.toggle('on',j===i));
 const e=$('wsum');if(e&&o){const f=+o.f||0;e.innerHTML=L('You receive','آپ کو ملے گا')+': <b>PKR '+o.a+'</b>'+(f>0?'<br>'+L('Fee','فیس')+': PKR '+f+'<br>'+L('Taken from your earnings','آپ کی کمائی سے کٹے گا')+': <b>PKR '+(+o.a+f)+'</b>':'<br>'+L('No fee','کوئی فیس نہیں'))}}
const openW2=()=>{M='JazzCash';const m=acctMem(),o=wdOpts();WSEL=null;
 const grid=o.length?`<div class="sum" style="margin-top:2px">🪙 ${P.points} ${L('points','پوائنٹس')} = <b>PKR ${rs(P.points)}</b></div><label>${L('Choose an amount','رقم منتخب کریں')}</label><div class="wdt" id="wdt">${o.map((x,i)=>{const ok=P.points>=wdPts(x),f=+x.f||0;return `<button ${ok?'':'disabled'} onclick="wdPick(${i})"><b>PKR ${esc(x.a)}</b><small>${f>0?L('Fee','فیس')+' '+f:L('No fee','کوئی فیس نہیں')}</small></button>`}).join('')}</div><div class="sum" id="wsum">${L('Pick an amount above','اوپر سے رقم منتخب کریں')}</div>`:'';
 sheet('Withdraw',o.length?`Your balance: <b>PKR ${rs(P.points)}</b>`:`You will receive: <b>PKR ${rs(P.points)}</b>`,grid+MS+`${CE.eta?'<div class="mute" style="margin-top:8px">⏱ '+esc(CE.eta)+'</div>':''}<label>Account name (the name on your account)</label><input id="wn" maxlength="60" placeholder="Name" value="${esc(m.name||'')}"><label>Account number</label><input id="ph" inputmode="numeric" maxlength="11" placeholder="03XXXXXXXXX" value="${esc(m.num||'')}"><div class="mute" style="margin-top:6px">Double-check your name and number before sending.</div>`,'Send request','confirmW()')};
async function confirmW(){const n=$('ph').value.trim(),nm=$('wn').value.trim(),o=wdOpts();
 if(o.length){const x=o[WSEL];if(!x){toast(L('Cannot continue: choose an amount first','آگے نہیں بڑھ سکتے: پہلے رقم منتخب کریں'));return}
  if(P.points<wdPts(x)){toast('Not enough points');return}
  if(nm.length<3){toast('Enter your account name');return}if(!/^03\d{9}$/.test(n)){toast('Enter a valid number, like 03001234567');return}
  const fee=+x.f||0,pts=wdPts(x);
  if(!await uiConfirm(L('Confirm withdrawal','نکلوانے کی تصدیق'),L(`You receive: PKR ${x.a}\nFee: PKR ${fee}\nPoints deducted: ${pts}\nTo: ${M} · ${n}\nName: ${nm}\n\nIf the request is rejected, your points come back.`,`آپ کو ملے گا: PKR ${x.a}\nفیس: PKR ${fee}\nکٹنے والے پوائنٹس: ${pts}\nاکاؤنٹ: ${M} · ${n}\nنام: ${nm}\n\nدرخواست رد ہوئی تو پوائنٹس واپس آ جائیں گے۔`),L('Confirm & send','تصدیق کریں اور بھیجیں')))return;
  if(window.WBUSY)return;window.WBUSY=1;let ok=false;try{ok=await rpc('request_withdraw_tier',{p_method:M,p_account:n,p_name:nm,p_amount:+x.a})}finally{window.WBUSY=0}
  if(ok){acctSave({name:nm,num:n});closeW();win('Request sent ✅','After review, PKR '+x.a+' will reach your '+M)}return}
 if(P.points<MINW()){toast('Minimum withdrawal is '+MINW()+' points');return}
 if(nm.length<3){toast('Enter your account name');return}if(!/^03\d{9}$/.test(n)){toast('Enter a valid number, like 03001234567');return}
 const v=P.points;
 if(!await uiConfirm(L('Confirm withdrawal','نکلوانے کی تصدیق'),L(`You receive: PKR ${rs(v)}\nPoints deducted: ${v}\nTo: ${M} · ${n}\nName: ${nm}\n\nIf the request is rejected, your points come back.`,`آپ کو ملے گا: PKR ${rs(v)}\nکٹنے والے پوائنٹس: ${v}\nاکاؤنٹ: ${M} · ${n}\nنام: ${nm}\n\nدرخواست رد ہوئی تو پوائنٹس واپس آ جائیں گے۔`),L('Confirm & send','تصدیق کریں اور بھیجیں')))return;
 if(window.WBUSY)return;window.WBUSY=1;let ok=false;try{ok=await rpc('request_withdraw',{p_method:M,p_account:n,p_points:v,p_name:nm})}finally{window.WBUSY=0}
 if(ok){acctSave({name:nm,num:n});closeW();win('Request sent ✅','After review, PKR '+rs(v)+' will reach your '+M)}}
new MutationObserver(()=>{document.querySelectorAll('[onclick="openW()"]').forEach(b=>b.setAttribute('onclick','openW2()'))}).observe(document.body,{childList:true,subtree:true});
(function w(){if(!window.LangAdd)return setTimeout(w,100);LangAdd({'Not set yet. Please contact Customer Service.':'ابھی مقرر نہیں۔ کسٹمر سروس سے رابطہ کریں۔','Send money to this account:':'اس اکاؤنٹ پر رقم بھیجیں:','Number:':'نمبر:','Account name:':'اکاؤنٹ کا نام:','Account name (the name on your account)':'اکاؤنٹ کا نام (آپ کے اکاؤنٹ پر لکھا نام)','Double-check your name and number before sending.':'بھیجنے سے پہلے اپنا نام اور نمبر دوبارہ دیکھ لیں۔','Enter your account name':'اپنے اکاؤنٹ کا نام لکھیں'})})();

/* ===== tidy ===== */
/* CrownEarn tidy-up: Profile tabs (Withdrawals, Deposits, Receipts, History) with Show more, Tasks Show more, hide announcement. Loaded by notify.js */
(function(){
if(window.Tidy)return;
const FIRST=5,STEP=10,TASKS=8;
const L=(e,u)=>{try{return localStorage.getItem('lang')==='ur'?u:e}catch(x){return e}};
const css=`.tdh{display:none}.tdm{margin:10px 0}.tp button i{font-style:normal;opacity:.8;margin-inline-start:4px;font-size:12px}.tdx{position:absolute;top:2px;right:4px;background:none;border:0;box-shadow:none;color:var(--mute);padding:2px 10px;font-size:18px}`;
document.head.insertAdjacentHTML('beforeend','<style id="tdcss">'+css+'</style>');
(function w(){if(!window.LangAdd)return setTimeout(w,60);LangAdd({'My activity':'میری سرگرمی','Withdrawals':'ودڈرا','Deposits':'ڈپازٹ','Receipts':'رسیدیں','History':'ہسٹری',
'No withdrawals yet.':'ابھی کوئی ودڈرا نہیں۔','No deposits yet.':'ابھی کوئی ڈپازٹ نہیں۔','No receipts yet.':'ابھی کوئی رسید نہیں۔','No transactions yet.':'ابھی کوئی لین دین نہیں۔'},
[[/^Show more \((\d+)\)$/,n=>`مزید دکھائیں (${n})`]])})();
const dt=d=>new Date(d).toLocaleDateString([],{day:'numeric',month:'short'});
const row=(w,x)=>`<div class="card row tx ${w==='Withdraw'?'out':'in'}"><span>${w} <b>PKR ${x.amount_pkr}</b> <span class="mute">${esc(x.method)}</span><div class="mute" style="font-size:12px">${dt(x.created_at)}${w==='Withdraw'&&x.status==='paid'&&x.note?' · ID: '+esc(x.note):''}</div></span>${TAG[x.status]}</div>`;
const rcpt=w=>`<div class="card rcp"><b>✅ PKR ${w.amount_pkr} paid via ${esc(w.method)}</b><div class="mute">${w.note?'Transaction ID: '+esc(w.note):'Payment sent'} · ${new Date(w.created_at).toLocaleDateString()}</div></div>`;
const led=x=>`<div class="card row tx ${(x.points<0||x.pkr<0)?'out':'in'}"><span>${KIND[x.kind]||esc(x.kind)}<div class="mute">${esc(x.note||'')}</div></span><b style="color:${(x.points<0||x.pkr<0)?'#e0475b':'var(--mint)'}">${x.points?(x.points>0?'+':'')+x.points+' pts':(x.pkr>0?'+':'')+'PKR '+x.pkr}</b></div>`;
function panel(k,items,empty,on){
 const ic={wd:'📤',dp:'📥',rc:'✅',tx:'📒'}[k]||'📂';
 (window.__tidyData=window.__tidyData||{})[k]=items;(window.__tidyEmpty=window.__tidyEmpty||{})[k]=empty;
 return `<div id="tp_${k}" ${on?'':'hidden'}>${items.slice(0,FIRST).map(h=>`<div>${h}</div>`).join('')||emptyCard(ic,empty)}${items.length>FIRST?`<button class="o w tdm" onclick="Tidy.viewAll('${k}')">${L('View all','سب دیکھیں')} (${items.length})</button>`:''}</div>`}
const ACCT_BTNS=()=>`<button class="actt acc" onclick="openChangePw()"><span class="acti"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></span><b>${L('Change password','پاس ورڈ بدلیں')}</b></button><button class="actt acc out" onclick="logout()"><span class="acti"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg></span><b>${L('Log out','لاگ آؤٹ')}</b></button>`;
function wallet(){
 const can=P.points>=MINW(),pct=Math.min(100,P.points/MINW()*100),done=D.subs.filter(s=>s.user_id===U.id&&s.status==='approved').length,today=new Date(Date.now()+18e6).toISOString().slice(0,10),yest=new Date(Date.now()+18e6-864e5).toISOString().slice(0,10),alive=P.last_claim===today||P.last_claim===yest,st=alive?P.streak:0,lv=1+Math.floor((done*100+st*20)/200);
 const wd=D.wds.map(x=>row('Withdraw',x)),dp=D.deps.map(x=>row('Deposit',x)),rc=D.wds.filter(w=>w.status==='paid').map(rcpt),tx=D.led.map(led);
 const T=[['wd','📤','Withdrawals',wd,'No withdrawals yet.'],['dp','📥','Deposits',dp,'No deposits yet.'],['rc','✅','Receipts',rc,'No receipts yet.'],['tx','📒','History',tx,'No transactions yet.']];
 const cur=(window.__wt&&T.some(t=>t[0]===window.__wt))?window.__wt:(wd.length?'wd':rc.length?'rc':dp.length?'dp':'tx');
 return `<div class="card gr" style="margin-top:4px">${mascot(64)}<div style="flex:1"><div class="hd" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">${esc(P.name)} <span class="mute" style="font-size:13px;font-weight:600">Level ${lv}</span> ${tierBadge(lv)}</div><div class="mute">${done} tasks done · ${D.wds.length} withdrawals</div></div></div>
<div class="wc" style="margin-top:14px"><small>My earnings (withdrawable)</small><div class="big"><span style="font-size:20px">PKR </span><span id="cnt">0</span></div><small>${P.points} pts · ${Math.round(1/rate())} pts = PKR 1</small>${(()=>{const pp=D.subs.filter(x=>x.user_id===U.id&&x.status==='pending').reduce((a,x)=>{const tk=D.tasks.find(y=>y.id===x.task_id);return a+(tk?tk.reward_points:0)},0);return (pp?`<small style="display:block;margin-top:4px">⏳ ${L('Under review','جانچ جاری')}: +${pp} pts (PKR ${rs(pp)})</small>`:'')+(CE.eta?`<small style="display:block;margin-top:2px">⏱ ${esc(CE.eta)}</small>`:'')})()}<div class="pb"><i style="width:${pct}%"></i></div><button class="g w" style="margin-top:12px" ${can?'':'disabled'} onclick="openW()">Withdraw</button>${can?'':`<div style="font-size:13px;margin-top:6px;text-align:center">Earn ${MINW()-P.points} more points to withdraw</div>`}</div>
<div class="mc"><small>Task credit (deposit)</small><div class="big"><span style="font-size:20px">PKR </span>${P.credit_pkr}</div><small>Use it to give tasks to others</small><div class="two" style="margin-top:12px"><button class="g" onclick="openD()">Deposit</button><button class="o" onclick="go('create')">Add task</button></div></div>
<div class="sec">${L('Withdrawals & deposits','رقم نکلوانا اور ڈپازٹ')}</div>
${(()=>{const c2=window.__wt==='dp'?'dp':window.__wt==='wd'?'wd':((wd.length||!dp.length)?'wd':'dp');return `<div class="tp tdtabs" id="tdtabs"><button class="${c2==='wd'?'on':''}" onclick="Tidy.show('wd')">${L('Withdrawals','رقم نکلوانا')} <i>${wd.length}</i></button><button class="${c2==='dp'?'on':''}" onclick="Tidy.show('dp')">${L('Deposits','ڈپازٹ')} <i>${dp.length}</i></button></div>${panel('wd',wd,'No withdrawals yet.',c2==='wd')}${panel('dp',dp,'No deposits yet.',c2==='dp')}`})()}
<div class="sec">${L('Revenue details','آمدنی کی تفصیل')}</div>
${(window.__tidyData=window.__tidyData||{},window.__tidyEmpty=window.__tidyEmpty||{},window.__tidyData.tx=tx,window.__tidyEmpty.tx='No transactions yet.','')}<div id="rvd">${tx.slice(0,6).map(h=>`<div>${h}</div>`).join('')||emptyCard('📒','No transactions yet.')}${tx.length>6?`<button class="o w tdm" onclick="Tidy.viewAll('tx')">${L('View all','سب دیکھیں')} (${tx.length})</button>`:''}</div>
${inviteCard()}
${(P.is_admin||window.__staff)?'<a class="bt" style="display:block;text-align:center;margin-top:14px" href="admin.html">Open Admin Panel</a>':''}`}
window.walletView=wallet;
function show(k){window.__wt=k;document.querySelectorAll('[id^="tp_"]').forEach(p=>{p.hidden=p.id!=='tp_'+k});
 const b=document.querySelectorAll('#tdtabs button'),ks=['wd','dp'];b.forEach((x,i)=>x.classList.toggle('on',ks[i]===k))}
const TIDY_T={wd:'Withdrawals',dp:'Deposits',rc:'Receipts',tx:'History'},TIDY_TU={wd:'رقم نکلوانا',dp:'ڈپازٹ',rc:'رسیدیں',tx:'ہسٹری'};
function viewAll(k){
 const items=(window.__tidyData&&window.__tidyData[k])||[],empty=(window.__tidyEmpty&&window.__tidyEmpty[k])||'',ic={wd:'📤',dp:'📥',rc:'✅',tx:'📒'}[k]||'📂';
 if(document.getElementById('vall'))return;
 const d=document.createElement('div');d.id='vall';d.style.cssText='position:fixed;inset:0;z-index:40;background:var(--bg,#0a0e1d);display:flex;flex-direction:column';
 d.innerHTML=`<div style="display:flex;align-items:center;gap:10px;padding:14px 16px;padding-top:calc(14px + env(safe-area-inset-top,0px));border-bottom:1px solid var(--line);background:var(--card,#0c1530)"><button onclick="document.getElementById('vall').remove()" aria-label="Back" style="background:none;border:0;color:var(--ink);font-size:20px;padding:4px 8px;cursor:pointer">←</button><b style="font-size:18px;flex:1">${ic} ${L(TIDY_T[k]||'List',TIDY_TU[k]||'فہرست')}</b><span class="mute">${items.length}</span></div><div style="flex:1;overflow:auto;padding:12px 14px 30px">${items.map(h=>`<div>${h}</div>`).join('')||emptyCard(ic,empty)}</div>`;
 document.body.appendChild(d);
}
function moreTasks(){const app=document.getElementById('app'),h=[...app.querySelectorAll(':scope>.card.tdh')];h.slice(0,TASKS).forEach(e=>e.classList.remove('tdh'));
 const b=document.getElementById('tdt'),left=h.length-TASKS;if(!b)return;if(left>0)b.textContent='Show more ('+left+')';else b.remove()}
function tasksPager(app){const tp=app.querySelector('.tp');if(!tp||tp.dataset.tdp)return;tp.dataset.tdp='1';const cs=[];for(let e=tp.nextElementSibling;e;e=e.nextElementSibling)if(e.classList.contains('card'))cs.push(e);
 if(cs.length<=TASKS)return;cs.slice(TASKS).forEach(e=>e.classList.add('tdh'));cs[cs.length-1].insertAdjacentHTML('afterend',`<button id="tdt" class="o w tdm" onclick="Tidy.moreTasks()">Show more (${cs.length-TASKS})</button>`)}
const annTxt=c=>{const d=c.querySelector(':scope>div');return d?d.textContent.trim():''};
function annDismiss(app){const c=app.querySelector('#ann .card');if(!c||c.dataset.tdx)return;c.dataset.tdx='1';let d='';try{d=localStorage.getItem('annX')||''}catch(e){}
 if(d&&d===annTxt(c)){c.remove();return}c.style.position='relative';c.insertAdjacentHTML('afterbegin','<button class="tdx" aria-label="Hide" onclick="Tidy.hideAnn(this)">✕</button>')}
function hideAnn(b){const c=b.closest('.card');try{localStorage.setItem('annX',annTxt(c))}catch(e){}c.remove()}
/* Customer Service badge: count only NEW admin messages from the last 24 hours, and mark everything as read when the chat opens */
window.chkUnread=async function(){if(typeof U==='undefined'||!U)return;
 const{count}=await sb.from('messages').select('id',{count:'exact',head:true}).eq('user_id',U.id).eq('sender','admin').eq('seen',false).gt('created_at',new Date(Math.max(Date.now()-864e5,+new Date((()=>{try{return localStorage.getItem('chatSeenAt')}catch(e){return 0}})()||0))).toISOString());
 const n=count||0;if(n!==unread){unread=n;navDraw()}};
if(window.Chat&&!Chat.__tidy){const op=Chat.open;Chat.open=function(el,t,who,r){const x=op.apply(this,arguments);
 if(who==='user'){try{Promise.resolve(sb.rpc('mark_read',{p_user:t})).then(()=>{if(window.onChatSeen)onChatSeen()})}catch(e){}}return x};Chat.__tidy=1}
window.Tidy={show,moreTasks,hideAnn,viewAll};
let q=0;const app=document.getElementById('app');
if(app&&window.MutationObserver)new MutationObserver(()=>{if(q)return;q=1;requestAnimationFrame(()=>{q=0;if(typeof tab==='undefined')return;if(tab==='tasks')tasksPager(app);if(tab==='home')annDismiss(app)})}).observe(app,{childList:true,subtree:true});
})();

/* ===== login page additions: Urdu ===== */
(function w(){if(!window.LangAdd)return setTimeout(w,60);LangAdd({
'Confirm email':'ای میل کی تصدیق','Confirm password':'پاس ورڈ کی تصدیق','Re-enter your email':'ای میل دوبارہ لکھیں','Re-enter your password':'پاس ورڈ دوبارہ لکھیں',
'Show password':'پاس ورڈ دکھائیں','Hide password':'پاس ورڈ چھپائیں','Emails do not match':'دونوں ای میل ایک جیسی نہیں ہیں','Passwords do not match':'دونوں پاس ورڈ ایک جیسے نہیں ہیں','Enter a valid email':'درست ای میل لکھیں',
'withdrawals paid':'ودڈرا ادا ہو چکے','sent to members':'ممبرز کو بھیجے گئے','Withdraw to':'یہاں نکلوائیں',
'How are withdrawals paid?':'ودڈرا کی ادائیگی کیسے ہوتی ہے؟','Withdrawals are reviewed and paid manually to your JazzCash or Easypaisa number during support hours.':'ودڈرا کی جانچ ہوتی ہے اور سپورٹ کے اوقات میں آپ کے جاز کیش یا ایزی پیسہ نمبر پر ہاتھ سے ادائیگی کی جاتی ہے۔',
'What is the minimum withdrawal?':'کم از کم ودڈرا کتنا ہے؟','It is shown inside the app on the Wallet screen and may change.':'یہ ایپ کے اندر والٹ والی سکرین پر لکھا ہوتا ہے اور بدل بھی سکتا ہے۔',
'Can I use one number for several accounts?':'کیا ایک نمبر کئی اکاؤنٹس کے لیے استعمال ہو سکتا ہے؟','No. One JazzCash or Easypaisa number can be paid to one account only.':'نہیں۔ ایک جاز کیش یا ایزی پیسہ نمبر پر صرف ایک اکاؤنٹ کو ادائیگی ہو سکتی ہے۔',
'How do I contact support?':'سپورٹ سے رابطہ کیسے کروں؟','After you log in, tap the Customer Service button to chat with us.':'لاگ اِن کے بعد کسٹمر سروس کا بٹن دبا کر ہم سے چیٹ کریں۔'})})();

/* ===== help guide: Customer Service button shows the guide first ===== */
const _openHelpChat=openHelp;
openHelp=function(){if(arguments.length||$('hp')||$('gdp'))return _openHelpChat.apply(this,arguments);openGuide()};
(function w(){if(!window.LangAdd)return setTimeout(w,60);LangAdd({'How to use CrownEarn':'کراؤن ارن کیسے استعمال کریں','Chat with Customer Service':'کسٹمر سروس سے چیٹ کریں'})})();
(function w2(){if(!window.LangAdd)return setTimeout(w2,60);LangAdd({'6+ characters':'کم از کم 6 حروف','8+ characters':'کم از کم 8 حروف','Proof':'ثبوت','Close':'بند کریں','Skip':'چھوڑیں','Verified':'تصدیق شدہ','Verified from our records':'ہمارے ریکارڈ سے تصدیق شدہ','Customer service':'کسٹمر سروس','Language':'زبان','Notifications':'نوٹیفکیشن','Hide':'چھپائیں','Help and support':'مدد اور سپورٹ','Invite friends':'دوستوں کو بلائیں','Join now':'ابھی شامل ہوں','Something went wrong.':'کچھ غلط ہو گیا۔','Could not load your account.':'آپ کا اکاؤنٹ لوڈ نہیں ہو سکا۔','Cannot reach the database.':'ڈیٹا بیس سے رابطہ نہیں ہو سکا۔','Forgot password?':'پاس ورڈ بھول گئے؟','withdrawals paid':'ودڈرا ادا ہو چکے','sent to members':'ممبرز کو بھیجے گئے','Withdraw to':'ادائیگی یہاں ملے گی'})})();

/* ===== CrownEarn v21: admin-controlled logos, design, texts and withdrawal options ===== */
(function(){
 if(window.CE)return;
 const KEYS=['wd_eta','wd_tiers','ui_config','ui_layout','logo_main','logo_login','logo_loading','logo_admin'];
 const CE=window.CE={eta:'',tiers:[],ui:{},l:{},lay:{},sig:''};
 const toUrl=v=>{v=String(v||'').trim();if(!v)return '';if(/^https:\/\//.test(v))return v;
  if(v.includes('/'))return sb.storage.from('logos').getPublicUrl(v).data.publicUrl;
  return /^[\w.-]+\.(png|jpe?g|webp|svg)$/i.test(v)?v:''};
 CE.logo=k=>CE.l[k]||'';
 try{const c=JSON.parse(localStorage.getItem('ce_ui')||'{}');CE.l=c.l||{};CE.tiers=Array.isArray(c.t)?c.t:[];CE.ui=c.u||{};CE.lay=c.y||{}}catch(e){}
 const hex=c=>/^#[0-9a-f]{6}$/i.test(c||'')?c:'';
 CE.css=()=>{const u=CE.ui||{},r=Math.max(4,Math.min(32,+u.r||0)),c1=hex(u.c1),c2=hex(u.c2),c3=hex(u.c3);let o=(window.CE_THEME_CSS&&u.th)?CE_THEME_CSS(u.th):'';
  if(c1||c2||c3){o+=':root:root:root:root{'+(c1?'--pri:'+c1+';':'')+((c1||c2)?'--grad:linear-gradient(135deg,'+(c1||'#5b8dff')+','+(c2||c1||'#8a5cff')+');':'')+(c3?'--gold:'+c3+';':'')+'}'}
  const B='#app button.g,#app button.o,#app button.w,#sheet button.g,#sheet button.w,#sheet button.o,#app a.bt,.mc .two button';
  if(r)o+=B+',.actt,.wdt button{border-radius:'+r+'px}';
  if(u.s==='s')o+=B+'{padding:6px 12px;font-size:13px}';
  if(u.s==='l')o+=B+'{padding:14px 22px;font-size:17px}';
  if(u.st==='s')o+='#app button.g,#app button.w,#sheet button.g,#sheet button.w,.mc .two button.g{background:var(--pri);box-shadow:none}';
  if(u.st==='o')o+='#app button.g,#app button.w,#sheet button.g,#sheet button.w,.mc .two button.g{background:transparent;color:var(--pri);border:2px solid var(--pri);box-shadow:none}';
  return o};
 const styleEl=()=>{let e=document.getElementById('ce-ui');if(!e){e=document.createElement('style');e.id='ce-ui';document.head.appendChild(e)}return e};
 CE.applyCss=()=>{try{styleEl().textContent=CE.css();const m=document.querySelector('meta[name=theme-color]');if(m&&window.CE_THEME_TC)m.setAttribute('content',CE_THEME_TC((CE.ui||{}).th))}catch(e){}};
 CE.texts=()=>(CE.ui&&Array.isArray(CE.ui.tx)?CE.ui.tx:[]).filter(x=>x&&x.f&&String(x.t??'')!==''&&!String(x.t).includes(x.f));
 let busy=0;
 CE.applyTexts=root=>{const T=CE.texts();if(!T.length||busy)return;busy=1;
  try{for(const r of (root?[root]:[document.getElementById('app'),document.getElementById('nav'),document.getElementById('sheet')]))if(r){const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const p=n.parentNode&&n.parentNode.nodeName;if(p==='SCRIPT'||p==='STYLE'||p==='TEXTAREA')continue;let v=n.nodeValue,ch=0;for(const x of T){if(v.includes(x.f)){v=v.split(x.f).join(x.t);ch=1}}if(ch)n.nodeValue=v}}}catch(e){}
  busy=0};
 CE.applyLogos=()=>{try{const u=CE.logo('main');document.querySelectorAll('.brand i').forEach(i=>{if(u){if(!i.dataset.ce){i.dataset.ce=i.innerHTML;}i.innerHTML='<img src="'+esc(u)+'" alt="" style="width:100%;height:100%;object-fit:contain;border-radius:8px">';i.style.background='none';i.style.boxShadow='none'}else if(i.dataset.ce){i.innerHTML=i.dataset.ce;i.style.background='';i.style.boxShadow=''}})}catch(e){}};

 /* ---- install the app ---- */
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();CE.bip=e;try{if(typeof P!=='undefined'&&P&&typeof draw==='function')draw()}catch(x){}});
 window.addEventListener('appinstalled',()=>{CE.bip=null;try{draw()}catch(x){}});
 CE.install=async()=>{const e=CE.bip;if(!e)return;e.prompt();try{await e.userChoice}catch(x){}CE.bip=null;try{draw()}catch(x){}};
 CE.instCard=()=>{try{if(!CE.bip||tab!=='home'||localStorage.getItem('ce_inst_x')==='1'||document.getElementById('ce-inst'))return;const a=document.getElementById('app');if(!a)return;const u=localStorage.getItem('lang')==='ur';
  a.insertAdjacentHTML('afterbegin',`<div class="card" id="ce-inst" style="display:flex;align-items:center;gap:10px;padding:10px 12px;margin-top:8px"><span style="font-size:22px">📲</span><div style="flex:1;font-weight:700;font-size:14px">${u?'ایپ کو فون میں انسٹال کریں':'Install the CrownEarn app'}</div><button class="g" style="padding:7px 14px;font-size:13px" onclick="CE.install()">${u?'انسٹال':'Install'}</button><button class="o" aria-label="Close" style="padding:4px 9px;font-size:13px" onclick="localStorage.setItem('ce_inst_x','1');this.parentNode.remove()">✕</button></div>`)}catch(x){}};
 /* ---- tasks screen: Open | In review | Completed ---- */
 window.__tf=window.__tf||'open';
 tasksView=function(){const me=U.id,mine=D.subs.filter(x=>x.user_id===me),sOf=t=>mine.find(x=>x.task_id===t.id);
  const open=avail().filter(t=>{const s=sOf(t);return !s||s.status==='rejected'}),rev=mine.filter(x=>x.status==='pending'),done=mine.filter(x=>x.status==='approved');
  const tk=id=>D.tasks.find(t=>t.id===id),row=(s,ic)=>{const t=tk(s.task_id);return t?taskCard(t):`<div class="card row"><span>${ic} ${esc((t&&t.title)||('Task #'+s.task_id))}</span><span class="tag">${s.status}</span></div>`};
  const TB=[['open',L('Open','کھلے'),open.length],['rev',L('In review','جانچ میں'),rev.length],['done',L('Completed','مکمل'),done.length]],cur=TB.some(x=>x[0]===window.__tf)?window.__tf:'open';
  const body=cur==='open'?(open.map(taskCard).join('')||emptyCard('📭','No tasks right now. Check back soon!')):cur==='rev'?(rev.map(s=>row(s,'⏳')).join('')||emptyCard('⏳','Nothing is under review right now.')):(done.map(s=>row(s,'✅')).join('')||emptyCard('✅','No completed tasks yet.'));
  return `<div class="hd" style="margin:4px 2px">Tasks 📋</div><div class="mute" style="margin:0 2px">${open.length} ${L('available','دستیاب')} · ${L('every proof is reviewed','ہر ثبوت کی جانچ ہوتی ہے')}</div><div class="tdtabs" style="margin-top:10px">${TB.map(x=>`<button class="${cur===x[0]?'on':''}" onclick="window.__tf='${x[0]}';draw()">${x[1]} <i>${x[2]}</i></button>`).join('')}</div>${body}`};
 /* ---- account menu: change password and log out ---- */
 window.openAcct=()=>{const u=(()=>{try{return localStorage.getItem('lang')==='ur'}catch(e){return false}})();
  sheet(u?'اکاؤنٹ':'Account',esc((typeof P!=='undefined'&&P&&P.name)||'')+((typeof U!=='undefined'&&U&&U.email)?' · '+esc(U.email):''),
   `<button class="o w" style="margin-top:12px;width:100%" onclick="closeW();openChangePw()">🔒 ${u?'پاس ورڈ بدلیں':'Change password'}</button><button class="o w" style="margin-top:8px;width:100%;color:#ff8c8c" onclick="closeW();logout()">🚪 ${u?'لاگ آؤٹ':'Log out'}</button>`,u?'بند کریں':'Close','closeW()')};
 CE.mountAcct=()=>{try{const lt=document.getElementById('lt');if(!lt||typeof P==='undefined'||!P||document.getElementById('acctb'))return;lt.insertAdjacentHTML('beforeend','<button id="acctb" class="o" aria-label="Account" onclick="openAcct()" style="padding:2px 10px;font-size:15px;border-bottom-width:2px">⚙️</button>');lt.style.gap='6px'}catch(e){}};
 /* ---- page editor rules: rename / hide / move buttons (set by the admin in editor mode) ---- */
 CE.SEL='button,a.bt,a.b,[role=button]';
 const roots=()=>['app','nav','sheet','fab'].map(i=>document.getElementById(i)).filter(Boolean);
 CE.editables=()=>{const o=[];roots().forEach(r=>{if(r.matches(CE.SEL))o.push(r);r.querySelectorAll(CE.SEL).forEach(e=>{if(!e.closest('#ce-bar,#ce-ep'))o.push(e)})});return o};
 const ctx=el=>{const r=el.closest('#nav,#sheet,#fab');if(r)return r.id;return typeof tab!=='undefined'?String(tab):'app'};
 const sigOf=el=>{if(el.dataset.ceS)return el.dataset.ceS;const oc=(el.getAttribute('onclick')||'').replace(/\s+/g,' ').trim();
  const t=el.id?'#'+el.id:oc?oc.slice(0,70):(el.getAttribute('aria-label')||(el.textContent||'').trim().replace(/\s+/g,' ').slice(0,30));el.dataset.ceS=t;return t};
 CE.labelNode=el=>{const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const pe=n.parentNode;if(pe&&pe.closest&&pe.closest('small,em'))continue;if(/\p{L}/u.test(n.nodeValue))return n}return null};

 CE.hasLay=()=>{const l=CE.lay||{};return !!(Object.keys(l.r||{}).length||Object.keys(l.o||{}).length||(l.m||[]).length||(l.c||[]).length)};
 /* ---- buttons made in the editor ---- */
 const SAFE_OC=/^[A-Za-z_$][\w$.]*\((?:[\w'"$.,\s-]*)\)$/;
 CE.safeOc=x=>SAFE_OC.test(String(x||'').trim());
 const clean=h=>String(h||'').replace(/<script[\s\S]*?<\/script>/gi,'').replace(/\son\w+\s*=\s*("[^"]*"|'[^']*')/gi,'');
 CE.designs=[['main','Main / مین'],['outline','Outline / کنارہ'],['green','Green / سبز'],['red','Red / سرخ'],['gold','Gold / سنہری'],['glass','Glass / شیشہ'],['wide','Big / بڑا'],['tile','Tile / ٹائل'],['pill','Pill / گولی'],['icon','Round icon / گول آئیکن'],['link','Text link / لکھائی']];
 CE.btnHtml=(c,pv)=>{const oc=pv?'':' onclick="CE.run(\''+esc(c.id)+'\')"',id=pv?'':' data-ce-c="'+esc(c.id)+'"',Lb=esc(c.l||''),I=esc(c.i||''),T=(I?I+' ':'')+Lb,G='grid-column:1/-1;margin-top:8px;width:100%;';
  if(c.kind==='clone'){const o=CE.safeOc(c.oc)?' onclick="'+esc(c.oc)+'"':'';return '<button class="'+esc(c.cls||'')+'"'+o+id+'>'+clean(c.html)+'</button>'}
  switch(c.d){
   case 'outline':return '<button class="o w"'+oc+id+' style="'+G+'">'+T+'</button>';
   case 'green':return '<button class="ok w"'+oc+id+' style="'+G+'">'+T+'</button>';
   case 'red':return '<button class="no w"'+oc+id+' style="'+G+'">'+T+'</button>';
   case 'gold':return '<button class="g w"'+oc+id+' style="'+G+'background:linear-gradient(135deg,#ffe9ad,#f3c969);color:#2a1d00">'+T+'</button>';
   case 'glass':return '<button class="o w"'+oc+id+' style="'+G+'background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.3);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)">'+T+'</button>';
   case 'wide':return '<button class="g w"'+oc+id+' style="'+G+'padding:16px;font-size:17px;border-radius:18px">'+T+'</button>';
   case 'tile':return '<button class="actt"'+oc+id+'><span class="acti">'+(I||'⭐')+'</span><b>'+Lb+'</b></button>';
   case 'pill':return '<button class="o"'+oc+id+' style="border-radius:99px;padding:7px 16px;font-size:13px;margin-top:8px">'+T+'</button>';
   case 'icon':return '<button class="g"'+oc+id+' aria-label="'+Lb+'" style="width:48px;height:48px;border-radius:50%;padding:0;font-size:22px;margin-top:8px">'+(I||'⭐')+'</button>';
   case 'link':return '<button class="o"'+oc+id+' style="background:none;border:0;box-shadow:none;text-decoration:underline;padding:6px 8px;margin-top:8px">'+T+'</button>';
   default:return '<button class="g w"'+oc+id+' style="'+G+'">'+T+'</button>'}};
 CE.run=id=>{if(window.CE_EDITING)return;const c=((CE.lay||{}).c||[]).find(x=>x.id===id);if(!c)return;const a=c.a||{},v=String(a.v||''),w=String(a.w||'');
  try{switch(a.t){
   case 'go':if(['home','tasks','refer','wallet','create'].includes(v))go(v);break;
   case 'deposit':typeof openD2==='function'?openD2():openD();break;
   case 'withdraw':openW2();break;
   case 'help':openHelp();break;
   case 'invite':copyRef();break;
   case 'draw':LuckyDraw.open();break;
   case 'notify':Notify.open();break;
   case 'changepw':openChangePw();break;
   case 'lang':Lang.toggle();break;
   case 'logout':logout();break;
   case 'admin':location.href='admin.html';break;
   case 'link':if(/^https:\/\/[^\s]+$/i.test(v))window.open(v,'_blank','noopener');break;
   case 'wa':{const n=v.replace(/\D/g,'');if(n.length>=8)window.open('https://wa.me/'+n,'_blank','noopener')}break;
   case 'tel':{const n=v.replace(/[^\d+]/g,'');if(n)location.href='tel:'+n}break;
   case 'msg':win(esc(v),esc(w));break;
   case 'copy':(navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject()).then(()=>toast('Copied')).catch(()=>{});break}
  }catch(e){}};
 CE.applyLayout=()=>{try{const L=CE.lay||{},R=L.r||{},O=L.o||{},M=L.m||[],C=L.c||[],app=document.getElementById('app'),curTab=typeof tab!=='undefined'?String(tab):'app';
  const compute=()=>{const cnt={},pc={},par=new Map(),K=new Map();
   CE.editables().forEach(el=>{const c=ctx(el),kk=c+':'+sigOf(el);cnt[kk]=(cnt[kk]||0)+1;const k=kk+'#'+cnt[kk];el.dataset.ceK=k;K.set(k,el);
    const r=R[k]||{},n=CE.labelNode(el);
    if(n){if(el.dataset.ceO===undefined)el.dataset.ceO=n.nodeValue;if(r.n&&n.nodeValue!==r.n)n.nodeValue=r.n}
    el.classList.toggle('ce-hid',!!r.h);
    const p=el.parentNode;if(!par.has(p)){const cl=(typeof p.className==='string'?p.className:'').split(' ')[0],b=p.id?'#'+p.id:(cl||p.tagName),bk=c+':'+b;pc[bk]=(pc[bk]||0)+1;par.set(p,bk+'#'+pc[bk])}
    el.dataset.cePk=par.get(p)});
   return{K,par}};
  let{K,par}=compute(),moved=0;
  /* custom buttons: remove stale ones, create / place the rest */
  document.querySelectorAll('[data-ce-c]').forEach(e=>{const c=C.find(z=>z.id===e.dataset.ceC);if(!c||!c.w||c.x!==curTab)e.remove()});
  if(app)C.forEach(c=>{if(!c.w||c.x!==curTab)return;let el=document.querySelector('[data-ce-c="'+c.id+'"]');
   if(!el){const t=document.createElement('div');t.innerHTML=CE.btnHtml(c);el=t.firstElementChild;if(!el)return;app.appendChild(el);moved=1}
   const a=c.w.t==='@end'?null:K.get(c.w.t);
   if(a&&a!==el&&app.contains(a)){if(c.w.s==='b'){if(a.previousElementSibling!==el){a.before(el);moved=1}}else if(a.nextElementSibling!==el){a.after(el);moved=1}}
   else if(!a&&app.lastElementChild!==el){app.appendChild(el);moved=1}});
  if(moved){const r=compute();K=r.K;par=r.par}
  /* order inside a group (earlier / later) */
  for(const [p,pk] of par){const list=O[pk];if(!list)continue;const ch=[...p.children],mine=ch.filter(c=>c.dataset&&c.dataset.ceK&&list.includes(c.dataset.ceK));if(mine.length<2)continue;
   const tgt=list.map(k=>mine.find(c=>c.dataset.ceK===k)).filter(Boolean);mine.forEach(c=>{if(!tgt.includes(c))tgt.push(c)});
   if(tgt.every((c,i)=>c===mine[i]))continue;
   const slots=mine.map(c=>ch.indexOf(c)),nc=ch.slice();slots.forEach((pos,i)=>{nc[pos]=tgt[i]});nc.forEach(c=>p.appendChild(c))}
  /* moves to another place on the same screen */
  if(app&&M.length){let any=0;M.forEach(m=>{const el=K.get(m.k);if(!el||!app.contains(el))return;const a=m.t==='@end'?null:K.get(m.t);
   if(a&&a!==el&&app.contains(a)){if(m.s==='b'){if(a.previousElementSibling!==el){a.before(el);any=1}}else if(a.nextElementSibling!==el){a.after(el);any=1}}
   else if(!a&&m.t==='@end'&&app.lastElementChild!==el){app.appendChild(el);any=1}});
   if(any)compute()}
 }catch(e){}};
 CE.maybeEditor=()=>{if(window.__ceEd||!/[?&]edit=1/.test(location.search))return;if(typeof P==='undefined'||!P||!P.is_admin)return;window.__ceEd=1;const s=document.createElement('script');s.src='editor.js?v=4';document.body.appendChild(s)};
 CE._r0=async()=>{try{const{data,error}=await sb.from('settings').select('key,text_value').in('key',KEYS);if(error||!data)return;
  const g=Object.fromEntries(data.map(r=>[r.key,r.text_value||'']));let ch=0;
  if('wd_tiers' in g){let t=[];try{t=JSON.parse(g.wd_tiers||'[]');if(!Array.isArray(t))t=[]}catch(e){t=[]}t=t.filter(x=>x&&+x.a>0).map(x=>({a:+x.a,f:Math.max(0,+x.f||0)})).sort((a,b)=>a.a-b.a);if(JSON.stringify(t)!==JSON.stringify(CE.tiers)){CE.tiers=t;ch=1}}
  if('ui_config' in g){let u={};try{u=JSON.parse(g.ui_config||'{}')||{}}catch(e){u={}}if(JSON.stringify(u)!==JSON.stringify(CE.ui)){CE.ui=u;ch=1}}
  if('wd_eta' in g&&g.wd_eta!==CE.eta){CE.eta=g.wd_eta;ch=1}
  if('ui_layout' in g&&!window.CE_EDITING){let y={};try{y=JSON.parse(g.ui_layout||'{}')||{}}catch(e){y={}}if(JSON.stringify(y)!==JSON.stringify(CE.lay)){CE.lay=y;ch=1}}
  for(const [k,n] of [['logo_main','main'],['logo_login','login'],['logo_loading','loading'],['logo_admin','admin']])if(k in g){const v=toUrl(g[k]);if(v!==(CE.l[n]||'')){CE.l[n]=v;ch=1}}
  try{if(!window.CE_EDITING)localStorage.setItem('ce_ui',JSON.stringify({l:CE.l,t:CE.tiers,u:CE.ui,y:CE.lay,css:CE.css(),tc:window.CE_THEME_TC?CE_THEME_TC((CE.ui||{}).th):''}))}catch(e){}
  CE.applyCss();
  if(ch){if(typeof P!=='undefined'&&P&&typeof draw==='function')draw();else if(typeof U!=='undefined'&&!U&&typeof auth==='function'&&document.querySelector('#app .card input#em')&&!document.getElementById('em').value&&!(document.getElementById('pw')||{}).value)auth();CE.applyLayout();CE.applyTexts();CE.applyLogos()}
 }catch(e){}};
 CE.refresh=async()=>{try{await CE._r0()}finally{window.__ceCfg=1}};
 CE.applyCss();
 /* after every screen draw: swap logos, apply texts, and refresh the admin settings now and then */
 const _d=draw;let last=0;
 draw=function(){_d.apply(this,arguments);CE.instCard();CE.mountAcct();setTimeout(CE.mountAcct,400);CE.applyLogos();CE.applyLayout();CE.applyTexts();CE.maybeEditor();if(Date.now()-last>60000){last=Date.now();setTimeout(CE.refresh,0)}};
 /* popups and other late changes */
 if(window.MutationObserver){let q=0;new MutationObserver(()=>{if(q||(!CE.texts().length&&!CE.hasLay()&&!window.CE_EDITING))return;q=1;requestAnimationFrame(()=>{q=0;CE.applyLayout();CE.applyTexts()})}).observe(document.body,{childList:true,subtree:true,characterData:false})}
 CE.refresh();
})();
;
/* ===== alerts-ui.js ===== */
/* CrownEarn - phone alerts UI
   1) Pretty "Turn on alerts" card, permanently inside the bell (notifications) panel
   2) Top banner after every app open / login / sign-up: install app + turn on alerts
   3) Coin sound + "+points" pop when points are added while the app is open
   Extra file only: everything is wrapped in try/catch, so if anything fails the site keeps working. */
(function () {
  try {
    var $ = function (id) { return document.getElementById(id); };
    var lg = function () { try { return localStorage.getItem('lang') === 'ur' ? 'ur' : 'en'; } catch (e) { return 'en'; } };

    var TXT = {
      en: {
        ttl: 'Phone alerts',
        sub: 'Get payments, approvals and offers even when the app is closed.',
        on: 'Turn on alerts', off: 'Turn off', is: 'Alerts are on',
        isSub: 'You will get alerts even when the app is closed.',
        no: 'Alerts are blocked. Allow notifications for this app in your phone settings.',
        ios: 'On iPhone: tap Share, then "Add to Home Screen". Open the app from there and turn on alerts.',
        na: 'Phone alerts are not supported in this browser.',
        inst: 'Install app', instSub: 'Add CrownEarn to your home screen.',
        pts: 'points added'
      },
      ur: {
        ttl: 'فون الرٹ',
        sub: 'ایپ بند ہونے پر بھی ادائیگی، منظوری اور آفرز کے الرٹ ملیں۔',
        on: 'الرٹ آن کریں', off: 'بند کریں', is: 'الرٹ آن ہیں',
        isSub: 'ایپ بند ہونے پر بھی آپ کو الرٹ ملیں گے۔',
        no: 'الرٹ بلاک ہیں۔ اپنے فون کی سیٹنگز میں اس ایپ کے نوٹیفکیشن کی اجازت دیں۔',
        ios: 'آئی فون پر: Share دبائیں، پھر "Add to Home Screen" چنیں۔ ایپ وہاں سے کھولیں اور الرٹ آن کریں۔',
        na: 'اس براؤزر میں فون الرٹ ممکن نہیں۔',
        inst: 'ایپ انسٹال کریں', instSub: 'CrownEarn کو اپنی ہوم اسکرین پر لگائیں۔',
        pts: 'پوائنٹس شامل ہوئے'
      }
    };

    /* ---------- styles ---------- */
    var css = '' +
      '#ib{display:none!important}' + /* purana install banner chhupa dete hain, nayi banner mein install bhi hai */
      '.ca-card{margin:10px 0;padding:14px;border-radius:18px;color:#fff;background:linear-gradient(135deg,#6a4cf5,#9b5cff 60%,#c77dff);box-shadow:0 8px 22px rgba(106,76,245,.35)}' +
      '.ca-card.ca-green{background:linear-gradient(135deg,#12994a,#2fd08a);box-shadow:0 8px 22px rgba(18,153,74,.3)}' +
      '.ca-card.ca-grey{background:#8a87a3;box-shadow:none}' +
      '.ca-row{display:flex;align-items:center;gap:12px}' +
      '.ca-bell{flex:none;width:46px;height:46px;border-radius:50%;background:rgba(255,255,255,.22);display:grid;place-items:center;font-size:24px;transform-origin:50% 12%;animation:ca-ring 2.6s ease-in-out infinite}' +
      '@keyframes ca-ring{0%,60%,100%{transform:rotate(0)}64%{transform:rotate(14deg)}68%{transform:rotate(-12deg)}72%{transform:rotate(9deg)}76%{transform:rotate(-6deg)}80%{transform:rotate(0)}}' +
      '.ca-t{flex:1;min-width:0}.ca-t b{display:block;font-size:15px}.ca-t span{display:block;font-size:12.5px;opacity:.93;line-height:1.4;margin-top:2px}' +
      '.ca-btns{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}' +
      '.ca-btn{flex:1;min-width:120px;border:0;border-radius:999px;padding:11px 18px;font:inherit;font-weight:800;background:#fff;color:#5a3de0;box-shadow:0 4px 12px rgba(0,0,0,.18);cursor:pointer}' +
      '.ca-btn:active{transform:scale(.96)}.ca-btn[disabled]{opacity:.6}' +
      '.ca-btn.ghost{background:rgba(255,255,255,.2);color:#fff;box-shadow:none;flex:none;min-width:0;padding:8px 14px;font-weight:700}' +
      '#ca-top{position:fixed;left:10px;right:10px;top:calc(env(safe-area-inset-top,0px) + 10px);z-index:45;max-width:520px;margin:0 auto;animation:ca-in .35s ease}' +
      '#ca-top .ca-card{margin:0;position:relative}' +
      '#ca-x{position:absolute;top:6px;right:8px;border:0;background:rgba(255,255,255,.2);color:#fff;width:26px;height:26px;border-radius:50%;font-size:14px;line-height:1;cursor:pointer}' +
      '[dir=rtl] #ca-x{right:auto;left:8px}' +
      '@keyframes ca-in{from{opacity:0;transform:translateY(-14px)}to{opacity:1;transform:none}}' +
      '.ca-pop{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:70;padding:12px 20px;border-radius:999px;font-weight:800;font-size:16px;color:#4a3400;background:linear-gradient(135deg,#ffd86b,#ffb300);box-shadow:0 10px 26px rgba(255,179,0,.5);animation:ca-pop 2.6s ease forwards;pointer-events:none;white-space:nowrap}' +
      '@keyframes ca-pop{0%{opacity:0;transform:translate(-50%,24px) scale(.8)}12%{opacity:1;transform:translate(-50%,0) scale(1.08)}22%{transform:translate(-50%,0) scale(1)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-30px)}}' +
      '@media (prefers-reduced-motion:reduce){.ca-bell,#ca-top,.ca-pop{animation:none}}';
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);

    /* ---------- helpers ---------- */
    var sup = function () { return 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window; };
    var standalone = function () { try { return matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; } catch (e) { return false; } };
    var isIos = function () { return /iphone|ipad|ipod/i.test(navigator.userAgent); };
    var appReady = function () { return typeof P !== 'undefined' && P && typeof sb !== 'undefined'; };
    var canInstall = function () { return !standalone() && typeof dip !== 'undefined' && !!dip; };

    function regReady() {
      return Promise.race([
        navigator.serviceWorker.ready,
        new Promise(function (_, rej) { setTimeout(rej, 4000); })
      ]);
    }
    function alertState() {
      if (!sup()) return Promise.resolve({ sup: false });
      if (Notification.permission === 'denied') return Promise.resolve({ sup: true, denied: true });
      return regReady().then(function (r) { return r.pushManager.getSubscription(); })
        .then(function (s) { return { sup: true, on: !!s && Notification.permission === 'granted' }; })
        .catch(function () { return { sup: true, on: false }; });
    }
    function mk(html, cls, id) {
      var d = document.createElement('div');
      if (cls) d.className = cls;
      if (id) d.id = id;
      d.innerHTML = html;
      return d;
    }
    function bellHtml(icon) { return '<div class="ca-bell">' + icon + '</div>'; }

    /* ---------- card inside the bell panel (always there) ---------- */
    function drawCard() {
      var box = $('ca-card');
      if (!box) return;
      var t = TXT[lg()];
      alertState().then(function (s) {
        if (!$('ca-card')) return;
        var h, cls = 'ca-card';
        if (!s.sup) {
          if (isIos() && !standalone()) { h = '<div class="ca-row">' + bellHtml('📲') + '<div class="ca-t" dir="auto"><b>' + t.ttl + '</b><span>' + t.ios + '</span></div></div>'; }
          else { cls += ' ca-grey'; h = '<div class="ca-row">' + bellHtml('🔕') + '<div class="ca-t" dir="auto"><b>' + t.ttl + '</b><span>' + t.na + '</span></div></div>'; }
        } else if (s.denied) {
          cls += ' ca-grey';
          h = '<div class="ca-row">' + bellHtml('🔕') + '<div class="ca-t" dir="auto"><b>' + t.ttl + '</b><span>' + t.no + '</span></div></div>';
        } else if (s.on) {
          cls += ' ca-green';
          h = '<div class="ca-row">' + bellHtml('✅') + '<div class="ca-t" dir="auto"><b>' + t.is + '</b><span>' + t.isSub + '</span></div><button class="ca-btn ghost" id="ca-off">' + t.off + '</button></div>';
        } else {
          h = '<div class="ca-row">' + bellHtml('🔔') + '<div class="ca-t" dir="auto"><b>' + t.ttl + '</b><span>' + t.sub + '</span></div></div>' +
              '<div class="ca-btns"><button class="ca-btn" id="ca-on">🔔 ' + t.on + '</button></div>';
        }
        box.className = cls;
        box.innerHTML = h;
        var bOn = $('ca-on'), bOff = $('ca-off');
        if (bOn) bOn.onclick = function () { turnOn(bOn, drawCard); };
        if (bOff) bOff.onclick = function () { turnOff(bOff, drawCard); };
      });
    }
    function turnOn(btn, done) {
      btn.disabled = true;
      var p;
      try { p = window.Alerts && Alerts.on ? Alerts.on() : null; } catch (e) { p = null; }
      Promise.resolve(p).catch(function () { }).then(function () { btn.disabled = false; done(); hideTopIfDone(); });
    }
    function turnOff(btn, done) {
      btn.disabled = true;
      var p;
      try { p = window.Alerts && Alerts.off ? Alerts.off() : null; } catch (e) { p = null; }
      Promise.resolve(p).catch(function () { }).then(function () { btn.disabled = false; done(); });
    }

    var raf = 0;
    new MutationObserver(function () {
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        var sh = document.querySelector('#nl .sh');
        if (sh && sh.firstElementChild && !$('ca-card')) {
          var d = document.createElement('div');
          d.id = 'ca-card';
          sh.firstElementChild.insertAdjacentElement('afterend', d);
          drawCard();
        }
      });
    }).observe(document.body, { childList: true, subtree: true });

    /* ---------- top banner: install + alerts (every app open / login / sign-up) ---------- */
    var topEl = null, topTimer = 0;
    function hideTop() { if (topTimer) { clearTimeout(topTimer); topTimer = 0; } if (topEl) { topEl.remove(); topEl = null; } }
    function hideTopIfDone() { if (!topEl) return; alertState().then(function (s) { if (s.on || s.denied) hideTop(); }); }

    function showTop() {
      if (topEl || !appReady()) return;
      alertState().then(function (s) {
        if (topEl) return;
        var t = TXT[lg()];
        var needAlerts = s.sup && !s.on && !s.denied;
        var needInstall = canInstall();
        var iosHint = isIos() && !standalone() && !s.sup;
        if (!needAlerts && !needInstall && !iosHint) return;

        var title = needAlerts ? t.ttl : (needInstall ? t.inst : t.ttl);
        var sub = needAlerts ? t.sub : (needInstall ? t.instSub : t.ios);
        var btns = '';
        if (needAlerts) btns += '<button class="ca-btn" id="ca-t-on">🔔 ' + t.on + '</button>';
        if (needInstall) btns += '<button class="ca-btn' + (needAlerts ? ' ghost' : '') + '" id="ca-t-inst">📲 ' + t.inst + '</button>';
        var html = '<div class="ca-card"><button id="ca-x" aria-label="Close">✕</button>' +
          '<div class="ca-row">' + bellHtml(needAlerts ? '🔔' : '📲') + '<div class="ca-t" dir="auto"><b>' + title + '</b><span>' + sub + '</span></div></div>' +
          (btns ? '<div class="ca-btns">' + btns + '</div>' : '') + '</div>';
        topEl = mk(html, '', 'ca-top');
        document.body.appendChild(topEl);

        $('ca-x').onclick = hideTop;
        var bOn = $('ca-t-on'), bIn = $('ca-t-inst');
        if (bOn) bOn.onclick = function () { turnOn(bOn, function () { }); };
        if (bIn) bIn.onclick = function () {
          try { var e = dip; e.prompt(); Promise.resolve(e.userChoice).catch(function () { }).then(hideTop); } catch (x) { hideTop(); }
        };
        topTimer = setTimeout(hideTop, 25000); /* khud hat jata hai, tang nahi karta */
      });
    }
    addEventListener('appinstalled', hideTop);

    /* ---------- coin sound ---------- */
    var AC = null;
    function ctx() {
      var C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      if (!AC) AC = new C();
      if (AC.state === 'suspended') { try { AC.resume(); } catch (e) { } }
      return AC;
    }
    /* browser pehle touch ke baad hi awaaz allow karta hai */
    ['pointerdown', 'touchstart', 'keydown'].forEach(function (ev) {
      addEventListener(ev, function () { try { ctx(); } catch (e) { } }, { once: true, passive: true });
    });
    function coin() {
      try {
        var a = ctx();
        if (!a) return;
        var t0 = a.currentTime + 0.02;
        var note = function (f, s, d, type, v) {
          var o = a.createOscillator(), g = a.createGain();
          o.type = type; o.frequency.value = f;
          g.gain.setValueAtTime(0.0001, t0 + s);
          g.gain.exponentialRampToValueAtTime(v, t0 + s + 0.012);
          g.gain.exponentialRampToValueAtTime(0.0001, t0 + s + d);
          o.connect(g); g.connect(a.destination);
          o.start(t0 + s); o.stop(t0 + s + d + 0.05);
        };
        /* teen sikkon ki khanak (har ek pichhli se oonchi) phir chamak */
        [[0, 0], [0.14, 3], [0.28, 7]].forEach(function (x) {
          var k = Math.pow(2, x[1] / 12);
          note(988 * k, x[0], 0.10, 'square', 0.05);
          note(1319 * k, x[0] + 0.07, 0.40, 'triangle', 0.16);
          note(2637 * k, x[0] + 0.07, 0.30, 'sine', 0.05);
        });
        [2093, 2637, 3136, 4186].forEach(function (f, i) { note(f, 0.5 + i * 0.05, 0.25, 'sine', 0.04); });
        if (navigator.vibrate) navigator.vibrate([40, 30, 40]);
      } catch (e) { }
    }
    function coinPop(n) {
      var d = document.createElement('div');
      d.className = 'ca-pop';
      d.textContent = '🪙 +' + n + ' ' + TXT[lg()].pts;
      document.body.appendChild(d);
      setTimeout(function () { d.remove(); }, 2700);
    }

    /* points milte hi (notification aate hi) awaaz + pop */
    var listening = false;
    function listen() {
      if (listening || !appReady()) return;
      listening = true;
      try {
        sb.channel('coins' + Date.now()).on('postgres_changes',
          { event: 'INSERT', schema: 'public', table: 'notifications' },
          function (p) {
            var n = (p && p.new) || {}, d = n.data || {};
            if (n.kind === 'proof_ok' && +d.pts > 0) { coin(); coinPop(d.pts); }
          }).subscribe();
      } catch (e) { listening = false; }
    }

    /* ---------- when to show ---------- */
    var lastUser = null;
    setInterval(function () {
      try {
        if (!appReady()) { lastUser = null; return; }
        listen();
        if (lastUser !== P.id) { lastUser = P.id; setTimeout(showTop, 1200); }
      } catch (e) { }
    }, 1500);

    window.CEAlerts = { coin: coin, showTop: showTop, hideTop: hideTop };
  } catch (e) { try { console.warn('alerts-ui', e); } catch (x) { } }
})();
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
/* ===== ui-patch.js ===== */
/* CrownEarn - UI patch (extra file, app.js is NOT changed)
   1) The Settings (gear) button no longer disappears and comes back when you change pages
   2) Language button moved from the top row into Settings
   3) Settings sheet redesigned with nicer icons
   4) Lucky Draw: slot-machine icon replaced with a ticket
   Everything is wrapped in try/catch: if something fails, the site keeps working as before. */
(function () {
  try {
    var $ = function (id) { return document.getElementById(id); };
    var isUr = function () { try { return localStorage.getItem('lang') === 'ur'; } catch (e) { return false; } };
    var escH = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

    /* ---------- styles ---------- */
    var css = '' +
      '#lt button[onclick*="Lang.toggle"]{display:none!important}' + /* language button now lives in Settings */
      '.ce-set{display:flex;flex-direction:column;gap:10px;margin-top:14px}' +
      '.ce-row{all:unset;box-sizing:border-box;width:100%;display:flex;align-items:center;gap:12px;padding:12px;border-radius:16px;cursor:pointer;color:inherit;background:rgba(127,127,170,.13);border:1px solid rgba(127,127,170,.18);-webkit-tap-highlight-color:transparent;transition:transform .12s,background .12s}' +
      '.ce-row:active{transform:scale(.98);background:rgba(127,127,170,.22)}' +
      '.ce-ic{flex:none;width:42px;height:42px;border-radius:13px;display:grid;place-items:center;color:#fff;background:linear-gradient(135deg,var(--c1),var(--c2));box-shadow:0 6px 14px rgba(0,0,0,.18)}' +
      '.ce-ic svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' +
      '.ce-tx{flex:1;min-width:0;display:block}' +
      '.ce-tx b{display:block;font-size:15px;font-weight:700}' +
      '.ce-tx small{display:block;font-size:12px;opacity:.7;margin-top:2px}' +
      '.ce-ch{flex:none;font-size:22px;opacity:.5;line-height:1}' +
      '[dir=rtl] .ce-ch{transform:scaleX(-1)}' +
      '.ce-row.ce-danger .ce-tx b{color:#ff6b6b}' +
      /* customer service: purana hamesha-chalne wala hara nuqta band; sirf unread par nishan */
      '#fab .dot-live{display:none!important}' +
      '#fbd{min-width:12px;height:12px;padding:0!important;border:2px solid #fff;box-sizing:content-box}' +
      /* WhatsApp / Email buttons */
      '.ce-ct{display:flex;flex-direction:column;gap:8px}' +
      '.ce-ct.ce-ct-top{flex-direction:row;margin:10px 0 4px}' +
      '.ce-cbtn{flex:1;display:flex;align-items:center;justify-content:center;gap:10px;padding:13px 16px;border-radius:999px;font-weight:800;font-size:14.5px;text-decoration:none;color:#fff;box-shadow:0 6px 16px rgba(0,0,0,.22);-webkit-tap-highlight-color:transparent}' +
      '.ce-cbtn:active{transform:scale(.97)}' +
      '.ce-cbtn svg{flex:none;width:22px;height:22px;fill:currentColor}' +
      '.ce-ct-top .ce-cbtn{padding:10px 12px;font-size:13px;gap:7px}' +
      '.ce-wa{background:linear-gradient(135deg,#25d366,#128c7e)}' +
      '.ce-em{background:linear-gradient(135deg,#3b82f6,#6366f1)}' +
      /* login screen: terms line */
      '.ce-terms{margin-top:12px;font-size:12.5px;opacity:.85;text-align:center;line-height:1.6}' +
      '.ce-agree{display:flex;gap:10px;align-items:center;justify-content:center;cursor:pointer;text-align:start;font-weight:600}.ce-agree input{-webkit-appearance:none;appearance:none;width:24px;height:24px;min-width:24px;padding:0;margin:0;flex:none;border-radius:8px;border:2px solid #9aa8cf!important;background:#fff!important;box-shadow:none!important;cursor:pointer;position:relative;transition:background .15s,border-color .15s,transform .1s}'+
      '.ce-agree input:active{transform:scale(.92)}html body #app .ce-agree input:checked,.ce-agree input:checked{background:linear-gradient(135deg,#3b6cff,#7b5cff)!important;border-color:transparent!important}'+
      '.ce-agree input:checked:after{content:"";position:absolute;left:7px;top:2.5px;width:6px;height:12px;border:solid #fff;border-width:0 2.6px 2.6px 0;transform:rotate(45deg)}.ce-agree input:focus-visible{outline:3px solid rgba(91,141,255,.45);outline-offset:2px}' +
      '.ce-terms a{color:var(--pri,#6a4cf5);font-weight:700;text-decoration:underline}' +
      '.ce-tbody{max-height:62vh;overflow:auto;text-align:start;margin-top:10px}';
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);

    /* ---------- 1) gear button: put it back immediately, before the screen is painted ---------- */
    new MutationObserver(function () {
      try {
        if ($('lt') && !$('acctb') && window.CE && typeof CE.mountAcct === 'function') CE.mountAcct();
      } catch (e) { }
    }).observe(document.body, { childList: true, subtree: true });

    /* ---------- 2+3) Settings sheet ---------- */
    var I = {
      globe: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.6 2.7 3.9 5.7 3.9 9s-1.3 6.3-3.9 9c-2.6-2.7-3.9-5.7-3.9-9S9.4 5.7 12 3z"/></svg>',
      lock: '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1" fill="currentColor"/></svg>',
      bell: '<svg viewBox="0 0 24 24"><path d="M6 9a6 6 0 0 1 12 0c0 6 2 7.5 2 7.5H4S6 15 6 9z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>',
      down: '<svg viewBox="0 0 24 24"><path d="M12 4v11"/><path d="M7.5 11 12 15.5 16.5 11"/><path d="M5 20h14"/></svg>',
      out: '<svg viewBox="0 0 24 24"><path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4"/><path d="M15 8l4 4-4 4"/><path d="M19 12H9"/></svg>'
    };
    function row(icon, c1, c2, title, sub, onclick, extra) {
      return '<button class="ce-row' + (extra ? ' ' + extra : '') + '" style="--c1:' + c1 + ';--c2:' + c2 + '" onclick="' + onclick + '">' +
        '<span class="ce-ic">' + icon + '</span>' +
        '<span class="ce-tx"><b>' + title + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '</span>' +
        '<span class="ce-ch">›</span></button>';
    }
    function soundRow(u) {
      var on = !(window.SFX && !SFX.isOn());
      return '<div class="ce-row ce-snd" role="switch" tabindex="0" aria-checked="' + on + '" style="--c1:#ec4899;--c2:#f59e0b" onclick="window.SFX&&SFX.toggle();var o=window.SFX?SFX.isOn():false;this.setAttribute(\'aria-checked\',o);this.querySelector(\'.ce-sw\').classList.toggle(\'on\',o)">' +
        '<span class="ce-ic"><svg viewBox="0 0 24 24"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg></span>' +
        '<span class="ce-tx"><b>' + (u ? 'آواز اور وائبریشن' : 'Sound & vibration') + '</b><small>' + (u ? 'انعام، لکی ڈرا اور نوٹیفکیشن کی آواز' : 'Prize, lucky draw and alert sounds') + '</small></span>' +
        '<span class="ce-sw' + (on ? ' on' : '') + '"><i></i></span></div>';
    }
    function openSettings() {
      var u = isUr();
      var who = '';
      try {
        who = escH((typeof P !== 'undefined' && P && P.name) || '') + ((typeof U !== 'undefined' && U && U.email) ? ' \u00b7 ' + escH(U.email) : '');
      } catch (e) { }
      var h = '<div class="ce-set">' +
        row(I.globe, '#3b82f6', '#22d3ee', u ? 'زبان' : 'Language', (window.CE_LANGNAME?CE_LANGNAME():(u ? 'اردو' : 'English')), "Lang.toggle()", "ce-lang") +
        row(I.globe, '#10b981', '#34d399', u ? 'ہمارے بارے میں اور رابطہ' : 'About and contact', '', "closeW();CE_about()") +
        row(I.lock, '#7c4dff', '#c77dff', u ? 'پاس ورڈ بدلیں' : 'Change password', '', "closeW();openChangePw()") +
        row(I.bell, '#f59e0b', '#fbbf24', u ? 'فون الرٹ' : 'Phone alerts', u ? 'الرٹ آن یا بند کریں' : 'Turn alerts on or off', "closeW();window.Notify&&Notify.open()") +
        ((window.CE && CE.bip) ? row(I.down, '#12994a', '#2fd08a', u ? 'ایپ انسٹال کریں' : 'Install app', u ? 'ہوم اسکرین پر لگائیں' : 'Add to your home screen', "closeW();CE.install()") : '') +
        row(I.out, '#e11d48', '#fb7185', u ? 'لاگ آؤٹ' : 'Log out', '', "closeW();logout()", 'ce-danger') +
        '</div><div style="text-align:center;font-size:11px;opacity:.55;margin-top:12px">CrownEarn \u00b7 build 88</div>';
      sheet(u ? 'سیٹنگز' : 'Settings', who, h, '', '');
    }
    function install() { window.openAcct = openSettings; }
    install();
    /* agar app.js ne baad mein purana wala wapas rakh diya to dobara laga dete hain */
    setTimeout(install, 1000); setTimeout(install, 3000); setTimeout(install, 8000);

    /* ---------- 5) customer service: WhatsApp + Email buttons (set by admin) ---------- */
    var WA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>';
    var MAIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1.6 2L12 12.6 19.4 7H4.6zM4 8.6V17h16V8.6l-8 6-8-6z"/></svg>';
    var CT = { t: 0, wa: '', em: '' };
    function loadContacts() {
      if (Date.now() - CT.t < 300000 || typeof sb === 'undefined') return Promise.resolve();
      return Promise.resolve(sb.from('settings').select('key,text_value').in('key', ['support_whatsapp', 'support_email']))
        .then(function (r) {
          var m = {};
          ((r && r.data) || []).forEach(function (x) { m[x.key] = (x.text_value || '').trim(); });
          if (r && r.error) return;
          var logged = (typeof U !== 'undefined' && U);
          CT = { t: logged ? Date.now() : 0, wa: m.support_whatsapp || '', em: m.support_email || '' };
        }).catch(function () { });
    }
    function waLink(v) {
      v = (v || '').trim();
      if (!v) return '';
      if (/^https:\/\/(wa\.me|api\.whatsapp\.com|chat\.whatsapp\.com)\//i.test(v)) return v;
      var d = v.replace(/[^0-9]/g, '');
      return d.length >= 7 ? 'https://wa.me/' + d : '';
    }
    function mailLink(v) {
      v = (v || '').trim();
      return /^[^@\s<>"']+@[^@\s<>"']+\.[^@\s<>"']+$/.test(v) ? 'mailto:' + v : '';
    }
    function contactHtml() {
      var u = isUr(), w = waLink(CT.wa), e = mailLink(CT.em), h = '';
      if (w) h += '<a class="ce-cbtn ce-wa" href="' + escH(w) + '" target="_blank" rel="noopener">' + WA + '<span>' + (u ? 'واٹس ایپ پر رابطہ کریں' : 'Contact on WhatsApp') + '</span></a>';
      if (e) h += '<a class="ce-cbtn ce-em" href="' + escH(e) + '">' + MAIL + '<span>' + (u ? 'ای میل پر رابطہ کریں' : 'Contact by Email') + '</span></a>';
      return h;
    }
    function mountContacts() {
      if (!$('gdp') && !$('hp')) return;
      var _run = function () {
        var html = contactHtml();
        if (!html) return;
        var g = $('gdp');
        if (g && !g.querySelector('.ce-ct')) {
          var b = g.querySelector('button[onclick*="_openHelpChat"]');
          if (b && b.parentNode) {
            var p = b.parentNode, d = document.createElement('div');
            p.style.display = 'flex'; p.style.flexDirection = 'column'; p.style.gap = '8px';
            d.className = 'ce-ct'; d.innerHTML = html;
            p.appendChild(d);
          }
        }
        var h = $('hp');
        if (h && !h.querySelector('.ce-ct')) {
          var row = h.querySelector('.sh > .row');
          if (row) {
            var d2 = document.createElement('div');
            d2.className = 'ce-ct ce-ct-top'; d2.innerHTML = html;
            row.insertAdjacentElement('afterend', d2);
          }
        }
      };
      /* cached: buttons are added in the same frame as the sheet; otherwise wait for the data */
      if (CT.t) { _run(); loadContacts(); } else loadContacts().then(_run);
    }
    /* load the contact buttons early so Customer Service opens complete */
    [0, 1500, 4000, 9000, 20000].forEach(function (ms) { setTimeout(function () { try { loadContacts(); } catch (e) { } }, ms); });
    setInterval(function () { try { loadContacts(); } catch (e) { } }, 240000);
    (function () {
      var _oh = window.openHelp;
      if (typeof _oh !== 'function' || _oh.__ct) return;
      var w = function () {
        var self = this, a = arguments;
        if (CT.t) return _oh.apply(self, a);
        return Promise.race([loadContacts(), new Promise(function (r) { setTimeout(r, 1200); })]).then(function () { return _oh.apply(self, a); });
      };
      w.__ct = 1; window.openHelp = w;
    })();
    new MutationObserver(function () {
      try { mountContacts(); } catch (e) { }
    }).observe(document.body, { childList: true, subtree: true });

    /* ---------- 6) guide pages after login/register: admin controls them (edit, add, delete, pictures) ---------- */
    var GPG = { t: 0, v: undefined };
    function pagesGet() {
      if (GPG.v !== undefined) {
        if (Date.now() - GPG.t >= 60000 && !GPG.b) { GPG.b = 1; pagesFetch().then(function () { GPG.b = 0; }, function () { GPG.b = 0; }); }
        return Promise.resolve(GPG.v);
      }
      return pagesFetch();
    }
    function pagesFetch() {
      if (typeof sb === 'undefined') return Promise.resolve(null);
      return Promise.resolve(sb.from('settings').select('text_value').eq('key', 'guide_pages').maybeSingle())
        .then(function (r) {
          var v = null, tv = r && r.data && r.data.text_value;
          if (typeof tv === 'string' && tv.trim()) { try { var a = JSON.parse(tv); if (Array.isArray(a)) v = a; } catch (e) { } }
          GPG = { t: Date.now(), v: v };
          return v;
        }).catch(function () { return GPG.v === undefined ? null : GPG.v; });
    }
    function pgPick(p, ur) {
      var useUr = ur && (p.tu || p.bu);
      return { t: String((useUr ? (p.tu || p.t) : p.t) || '').trim(), b: String((useUr ? (p.bu || '') : (p.b || '')) || '').trim() };
    }
    function pgText(pages, ur) {
      return pages.map(function (p) { var x = pgPick(p, ur); return (x.t ? '# ' + x.t + '\n' : '') + x.b; })
        .filter(function (t) { return t.trim(); }).join('\n\n');
    }
    function pgImg(v) {
      v = String(v || '').trim();
      if (!v) return '';
      if (/^https:\/\/[^\s"'<>]+$/.test(v)) return v;
      if (/^[\w][\w.\/-]*$/.test(v) && typeof logoUrl === 'function') return logoUrl(v);
      return '';
    }
    function pgHtml(p) {
      var x = pgPick(p, isUr()), h = '', im = pgImg(p.img);
      if (im) h += '<div style="padding:5px;border-radius:20px;background:linear-gradient(145deg,var(--gold,#f3c969),rgba(243,201,105,.25));box-shadow:0 10px 26px rgba(0,0,0,.35);margin-bottom:12px"><img src="' + escH(im) + '" alt="" style="width:100%;max-height:260px;object-fit:cover;border-radius:15px;display:block;background:var(--card,#0c1530)" loading="lazy"></div>';
      var body = (x.t ? '# ' + x.t + '\n' : '') + x.b;
      if (body.trim() && typeof guideHtml === 'function') h += guideHtml(body);
      return h;
    }
    function installGuide() {
      if (window.__ceGuide) return;
      if (typeof guideGet !== 'function' || typeof guideSlides !== 'function') return;
      var og = guideGet, os = guideSlides;
      window.guideGet = async function () {
        var g = await og(), p = await pagesGet();
        if (!p || !p.length) {
          p = null;
          /* admin has not set pages: old text guide if he wrote one, otherwise the built-in guide */
          var hasOld = !!((g && (g.en || g.ur)) || (g && g.mode === 'image' && g.images && g.images.length));
          if (hasOld || !window.CE_GUIDE_DEF) return g;
          p = window.CE_GUIDE_DEF;
        }
        return Object.assign({}, g, { pages: p, mode: 'text', en: pgText(p, false), ur: pgText(p, true) });
      };
      window.guideSlides = function (g) {
        if (g && g.pages && g.pages.length) return g.pages.map(pgHtml).filter(function (h) { return h; });
        return os(g);
      };
      window.__ceGuide = 1;
    }
    installGuide(); setTimeout(installGuide, 500); setTimeout(installGuide, 2000); setTimeout(installGuide, 6000);

    /* ---------- 7) Terms & Conditions on the login screen ---------- */
    var TM = { t: 0, en: '', ur: '' };
    function termsGet() {
      if (Date.now() - TM.t < 60000 || typeof sb === 'undefined') return Promise.resolve();
      return Promise.resolve(sb.from('settings').select('key,text_value').in('key', ['terms_text', 'terms_text_ur']))
        .then(function (r) {
          var m = {};
          ((r && r.data) || []).forEach(function (x) { m[x.key] = (x.text_value || '').trim(); });
          TM = { t: Date.now(), en: m.terms_text || '', ur: m.terms_text_ur || '' };
        }).catch(function () { });
    }
    window.CE_openTerms = function () {
      termsGet().then(function () {
        var u = isUr(), d = window.CE_TERMS || {};
        var txt = u ? (TM.ur || d.ur || TM.en || d.en || '') : (TM.en || d.en || '');
        if (!txt) return;
        var body = '<div class="ce-tbody gd">' + (typeof guideHtml === 'function' ? guideHtml(txt) : escH(txt)) + '</div>';
        if (typeof sheet === 'function') sheet(u ? 'شرائط و ضوابط' : 'Terms & Conditions', '', body, u ? 'بند کریں' : 'Close', 'closeW()');
      });
    };
    function mountTerms() {
      var pr = $('proof');
      if (!pr || document.querySelector('.ce-terms')) return;
      var u = isUr(), signup = (typeof mode !== 'undefined' && mode === 'signup');
      var line = u
        ? (signup ? 'اکاؤنٹ بنانے کا مطلب ہے کہ آپ ہماری ' : 'لاگ اِن کرنے کا مطلب ہے کہ آپ ہماری ') + '<a href="#" onclick="CE_openTerms();return false">شرائط و ضوابط</a> سے متفق ہیں۔'
        : (signup ? 'By creating an account you agree to our ' : 'By logging in you agree to our ') + '<a href="#" onclick="CE_openTerms();return false">Terms &amp; Conditions</a>.';
      var d = document.createElement('div');
      d.className = 'ce-terms';
      if (signup) {
        d.innerHTML = '<label class="ce-agree"><input type="checkbox" id="ce_agree"><span>' + (u
          ? 'میں <a href="#" onclick="CE_openTerms();return false">شرائط و ضوابط</a> سے اتفاق کرتا ہوں'
          : 'I agree to the <a href="#" onclick="CE_openTerms();return false">Terms &amp; Conditions</a>') + '</span></label>';
      } else d.innerHTML = line;
      var cb = signup ? document.querySelector('#app button.g.w') : null;
      if (cb && cb.parentNode) cb.parentNode.insertBefore(d, cb); else pr.parentNode.insertBefore(d, pr);
    }
    var traf = 0;
    new MutationObserver(function () {
      if (traf) return;
      traf = requestAnimationFrame(function () { traf = 0; try { mountTerms(); } catch (e) { } });
    }).observe(document.body, { childList: true, subtree: true });

    /* ---------- 4) lucky draw icon: slot machine -> ticket ---------- */
    function swapIcon(root) {
      try {
        var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n, hit = [];
        while ((n = w.nextNode())) if (n.nodeValue.indexOf('\uD83C\uDFB0') !== -1) hit.push(n);
        hit.forEach(function (t) { t.nodeValue = t.nodeValue.split('\uD83C\uDFB0').join('\uD83C\uDF9F\uFE0F'); });
      } catch (e) { }
    }
    new MutationObserver(function (list) {
      try {
        list.forEach(function (m) {
          m.addedNodes.forEach(function (nd) { if (nd.nodeType === 1) swapIcon(nd); });
        });
      } catch (e) { }
    }).observe(document.body, { childList: true, subtree: true });
    swapIcon(document.body);
  } catch (e) { try { console.warn('ui-patch', e); } catch (x) { } }
})();
/* Close (X) button in the corner of every bottom sheet */
(function(){
  function addX(sh){
    if(!sh||sh.querySelector(':scope>.xcl')||sh.querySelector('button[aria-label="Close"]'))return;
    var ov=sh.closest('.ov');if(!ov)return;
    var b=document.createElement('button');b.type='button';b.className='xcl';b.setAttribute('aria-label','Close');b.textContent='\u2715';
    b.onclick=function(e){e.stopPropagation();if(ov.parentNode&&ov.parentNode.id==='sheet'&&typeof closeW==='function')closeW();else ov.click()};
    sh.insertBefore(b,sh.firstChild);
  }
  function scan(){document.querySelectorAll('.ov>.sh').forEach(addX)}
  try{new MutationObserver(scan).observe(document.body,{childList:true,subtree:true})}catch(e){}
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){var x=document.querySelector('.ov>.sh>.xcl');if(x)x.click()}});
  scan();
})();
;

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

/* ===== Admin team invitations (Manager / Viewer): Accept or Decline inside the app ===== */
(function(){
 var ST={uid:null,t:0,busy:0};
 try{
  TPL.staff_invite={en:function(d){return['Admin team invitation 👥','You were invited to be '+(d.role==='viewer'?'a Viewer':'a Manager')+' of the CrownEarn admin panel. Open the app to accept or decline.']},ur:function(d){return['ایڈمن ٹیم کی دعوت 👥','آپ کو کراؤن ارن ایڈمن پینل کا '+(d.role==='viewer'?'ویور':'مینیجر')+' بننے کی دعوت ملی ہے۔ قبول یا رد کرنے کے لیے ایپ کھولیں۔']}};
  TPL.staff_reply={en:function(d){return[d.ok?'Invitation accepted ✅':'Invitation declined',(d.email||'')+' '+(d.ok?'accepted':'declined')+' the '+(d.role==='viewer'?'Viewer':'Manager')+' invitation.']},ur:function(d){return[d.ok?'دعوت قبول ہو گئی ✅':'دعوت رد ہو گئی',(d.email||'')+(d.ok?' نے ':' نے ')+(d.role==='viewer'?'ویور':'مینیجر')+' کی دعوت '+(d.ok?'قبول کر لی۔':'رد کر دی۔')]}};
 }catch(e){}
 function close(){var w=document.getElementById('stfm');if(w)w.remove()}
 function modal(inv){
  if(document.getElementById('stfm'))return;
  var vw=inv.role==='viewer',roleTxt=vw?L('Viewer','ویور'):L('Manager','مینیجر'),who=inv.invited_by_name?esc(inv.invited_by_name):L('The owner','مالک');
  var can=vw?L('You will be able to look at the admin panel but not change anything.','آپ ایڈمن پینل دیکھ سکیں گے مگر کچھ بدل نہیں سکیں گے۔'):L('You will be able to approve deposits, withdrawals and proofs, reply to chats and block users.','آپ ڈپازٹ، ودڈرا اور ثبوت منظور کر سکیں گے، چیٹ کا جواب دے سکیں گے اور یوزر بلاک کر سکیں گے۔');
  var w=document.createElement('div');w.id='stfm';
  w.style.cssText='position:fixed;inset:0;z-index:95;background:rgba(2,6,20,.78);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:20px';
  w.innerHTML='<div role="dialog" aria-modal="true" aria-label="Admin team invitation" style="width:100%;max-width:350px;background:var(--card,#0c1530);color:var(--ink,#fff);border:1px solid var(--gold,#f3c969);border-radius:24px;padding:24px 20px;text-align:center;box-shadow:0 16px 46px rgba(0,0,0,.55)"><div id="stfb"><div style="font-size:38px;line-height:1">👥</div><div style="font-weight:800;font-size:19px;margin:10px 0 6px">'+L('Admin team invitation','ایڈمن ٹیم کی دعوت')+'</div><div style="font-size:15px;line-height:1.6">'+who+' '+L('invited you to be a','نے آپ کو')+' <b>'+roleTxt+'</b> '+L('of the CrownEarn admin panel.','بننے کی دعوت دی ہے۔')+'</div><div class="mute" style="margin-top:8px;font-size:13px;line-height:1.6">'+can+'</div><div style="display:flex;gap:10px;margin-top:18px"><button id="stfn" style="flex:1;padding:13px 8px;border-radius:14px;border:1px solid var(--line,#31406b);background:transparent;color:inherit;font-weight:700;font-size:15px">'+L('Decline','رد کریں')+'</button><button id="stfy" style="flex:1;padding:13px 8px;border-radius:14px;border:0;background:linear-gradient(135deg,#ffe9ad,#f3c969);color:#4a3200;font-weight:800;font-size:15px">'+L('Accept','قبول کریں')+'</button></div><button id="stfl" style="margin-top:12px;background:none;border:0;color:inherit;opacity:.7;font-size:13px;padding:6px">'+L('Decide later','بعد میں')+'</button></div></div>';
  document.body.appendChild(w);
  var busy=0;
  function answer(ok){
   if(busy)return;busy=1;var y=document.getElementById('stfy'),n=document.getElementById('stfn');if(y)y.disabled=true;if(n)n.disabled=true;(ok?y:n).style.opacity='.6';
   sb.rpc('staff_respond',{p_id:inv.id,p_accept:ok}).then(function(r){
    if(r.error){busy=0;if(y)y.disabled=false;if(n)n.disabled=false;(ok?y:n).style.opacity='1';toast(r.error.message);return}
    if(!ok){close();toast(L('Invitation declined','دعوت رد کر دی گئی'));return}
    window.__staff=inv.role;
    var b=document.getElementById('stfb');if(b)b.innerHTML='<div style="font-size:42px;line-height:1">✅</div><div style="font-weight:800;font-size:19px;margin:10px 0 6px">'+L('You are now a','آپ اب')+' '+roleTxt+'</div><div class="mute" style="font-size:14px;line-height:1.6">'+L('Open the admin panel from the button below, or from your Wallet.','نیچے والے بٹن سے یا والیٹ سے ایڈمن پینل کھولیں۔')+'</div><a href="admin.html" style="display:block;margin-top:16px;padding:13px;border-radius:14px;background:linear-gradient(135deg,#ffe9ad,#f3c969);color:#4a3200;font-weight:800;text-decoration:none">'+L('Open Admin Panel','ایڈمن پینل کھولیں')+'</a><button id="stfc" style="margin-top:10px;background:none;border:0;color:inherit;opacity:.7;font-size:13px;padding:6px">'+L('Close','بند کریں')+'</button>';
    var c=document.getElementById('stfc');if(c)c.onclick=close;
    try{draw()}catch(e){}
   },function(){busy=0;if(y)y.disabled=false;if(n)n.disabled=false;toast(L('No connection. Try again.','کنکشن نہیں ہے۔ دوبارہ کوشش کریں۔'))})}
  document.getElementById('stfy').onclick=function(){answer(true)};
  document.getElementById('stfn').onclick=function(){answer(false)};
  document.getElementById('stfl').onclick=close}
 window.staffInit=function(){
  try{
   if(!P||typeof sb==="undefined"||ST.busy)return;
   if(ST.uid===P.id&&Date.now()-ST.t<60000)return;
   ST.busy=1;ST.uid=P.id;ST.t=Date.now();
   Promise.all([sb.rpc('staff_role'),sb.rpc('staff_my_invites')]).then(function(a){
    ST.busy=0;var role=a[0]&&!a[0].error?a[0].data:null,inv=a[1]&&!a[1].error?(a[1].data||[]):[];
    var was=window.__staff;window.__staff=(role&&role!=='owner')?role:null;
    if(was!==window.__staff){try{draw()}catch(e){}}
    if(inv.length&&!P.is_admin)modal(inv[0])
   },function(){ST.busy=0})
  }catch(e){ST.busy=0}};
 document.addEventListener('visibilitychange',function(){if(!document.hidden)try{staffInit()}catch(e){}});
 if(typeof mountFab==='function'){var _mf=mountFab;mountFab=function(){_mf.apply(this,arguments);try{staffInit()}catch(e){}}}
})();


/* ===== Opening splash: the app shows the crown at once and opens only when theme, logos, fonts and the first screen are ready ===== */
(function(){
 var t0=Date.now(),done=0,cached=false,MAX=4500,waiting=0;
 try{cached=!!localStorage.getItem('ce_ui')}catch(e){}
 function hide(){if(done)return;done=1;clearInterval(iv);var s=document.getElementById('ce-splash');if(!s)return;s.classList.add('out');setTimeout(function(){try{s.remove()}catch(e){}},700)}
 function ready(){var a=document.getElementById('app');return !!a&&!a.querySelector('.ld0')&&a.children.length>0}
 function check(){
  if(done)return;var el=Date.now()-t0;
  if(el>MAX){hide();return}
  if(!(ready()&&(window.__ceCfg||cached)))return;
  var imgs=[].slice.call(document.images).filter(function(i){return !i.complete&&i.getAttribute('src')});
  var fl=document.fonts&&document.fonts.status==='loading';
  if(!imgs.length&&!fl){hide();return}
  if(waiting)return;waiting=1;
  var rest=Math.max(300,Math.min(1400,MAX-el));
  var all=Promise.all(imgs.map(function(i){return new Promise(function(r){i.addEventListener('load',r);i.addEventListener('error',r)})})).then(function(){return document.fonts?document.fonts.ready:0});
  Promise.race([all,new Promise(function(r){setTimeout(r,rest)})]).then(hide,hide)}
 var iv=setInterval(check,70);window.ceReveal=hide;check();
})();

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

/* ===== Tasks page: Website tasks / Users' tasks / My tasks ===== */
var TFLT='all';
{const st=document.createElement('style');st.id='ce-tf-css';st.textContent='.tfb{display:flex;gap:6px;margin:12px 0 6px;overflow-x:auto;padding-bottom:2px;scrollbar-width:none}.tfb::-webkit-scrollbar{display:none}.tfb button{flex:1 0 auto;display:flex;gap:6px;align-items:center;justify-content:center;white-space:nowrap;padding:8px 12px;border-radius:99px;background:var(--card);border:1px solid var(--line);color:var(--mute);font-size:13px;font-weight:700;box-shadow:none}.tfb button.on{background:var(--grad,var(--pri));color:#fff;border-color:transparent}.tfb i{font-style:normal;font-size:11px;padding:1px 7px;border-radius:99px;background:rgba(127,127,127,.25)}.tfh{display:flex;align-items:center;gap:8px;margin:16px 2px 6px;font-weight:800}.tfh span{font-size:12px;font-weight:600;color:var(--mute)}';document.head.appendChild(st)}
function tfSet(k){TFLT=k;try{window.SFX&&SFX.play('tap')}catch(e){}draw()}
function mineCard(m){return `<div class="card"><div class="row"><b>${esc(m.title)}</b><span class="tag">${esc(m.kind)}</span></div><div class="mute">PKR ${m.price_pkr} per task · ${m.slots} people · ${ST[m.status]||esc(m.status)}</div><div class="pb" style="background:var(--soft);height:12px"><i style="width:${m.slots?m.done_count/m.slots*100:0}%"></i></div><div class="mute">${m.done_count} / ${m.slots} done</div>${m.status==='live'&&m.done_count<m.slots?`<button class="o" style="margin-top:10px" onclick="closeMine(${m.id})">${L('Close task & refund','ٹاسک بند کریں اور رقم واپس لیں')}</button>`:''}</div>`}
function tasksViewTabs(){
 const av=avail(),site=av.filter(t=>!t.owner),usr=av.filter(t=>t.owner&&t.owner!==U.id),mine=D.tasks.filter(t=>t.owner===U.id),ms=D.subs.filter(x=>x.user_id===U.id),rev=ms.filter(x=>x.status==='pending'),dn=ms.filter(x=>x.status==='approved');
 const tabs=[['all',L('All','سب'),av.length],['site',L('Website','ویب سائٹ'),site.length],['users',L('Users','صارفین'),usr.length],['mine',L('My tasks','میرے ٹاسک'),mine.length],['rev',L('In review','جانچ میں'),rev.length],['done',L('Completed','مکمل'),dn.length]];
 const bar='<div class="tfb" role="tablist">'+tabs.map(t=>`<button role="tab" aria-selected="${TFLT===t[0]}" class="${TFLT===t[0]?'on':''}" onclick="tfSet('${t[0]}')">${t[1]}<i>${t[2]}</i></button>`).join('')+'</div>';
 const head=`<div class="hd" style="margin:4px 2px">${L('Tasks','ٹاسک')} 📋</div><div class="mute" style="margin:0 2px">${av.length} ${L('available · every proof is reviewed','دستیاب · ہر ثبوت کی جانچ ہوتی ہے')}</div>`+bar;
 const sec=(ic,t,sub,n)=>`<div class="tfh">${ic} ${t}<span>${sub}</span></div>`;
 let body='';
 const subRow=(x,ic)=>{const t=D.tasks.find(k=>k.id===x.task_id);return t?taskCard(t):`<div class="card row"><span>${ic} ${esc('Task #'+x.task_id)}</span><span class="tag">${esc(x.status)}</span></div>`};
 if(TFLT==='rev'){body=rev.map(x=>subRow(x,'⏳')).join('')||emptyCard('⏳',L('Nothing is under review right now.','ابھی کچھ جانچ میں نہیں۔'))}
 else if(TFLT==='done'){body=dn.map(x=>subRow(x,'✅')).join('')||emptyCard('✅',L('No completed tasks yet.','ابھی کوئی ٹاسک مکمل نہیں۔'))}
 else if(TFLT==='mine'){
  body=`<button class="g w" style="margin:6px 0 10px" onclick="go('create')">＋ ${L('Add your task','اپنا ٹاسک شامل کریں')}</button>`+(mine.length?mine.map(mineCard).join(''):emptyCard('📣',L('You have not added any task yet.','آپ نے ابھی کوئی ٹاسک شامل نہیں کیا۔')));
 }else if(TFLT==='site'){body=site.map(taskCard).join('')||emptyCard('🌐',L('No website tasks right now. Check back soon!','ابھی ویب سائٹ کے ٹاسک نہیں ہیں۔ جلد دوبارہ دیکھیں!'))}
 else if(TFLT==='users'){body=usr.map(taskCard).join('')||emptyCard('👥',L('No tasks from users right now.','ابھی صارفین کے کوئی ٹاسک نہیں۔'))}
 else{
  body=(site.length?sec('🌐',L('Website tasks','ویب سائٹ کے ٹاسک'),site.length+'')+site.map(taskCard).join(''):'')+(usr.length?sec('👥',L("Users' tasks",'صارفین کے ٹاسک'),usr.length+'')+usr.map(taskCard).join(''):'');
  if(!body)body=emptyCard('📭',L('No tasks right now. Check back soon!','ابھی کوئی ٹاسک نہیں۔ جلد دوبارہ دیکھیں!'));
 }
 return head+body}
tasksView=tasksViewTabs;

/* ===== More languages (hi, bn, ar, id, tr, es): dictionaries + picker ===== */
(function(){
const D={"hi":{"n":"हिन्दी","d":{"Home":"होम","Tasks":"टास्क","Add Task":"टास्क जोड़ें","Referral":"रेफरल","Wallet":"वॉलेट","How much will you earn today?":"आज आप कितना कमाएँगे?","Your earnings":"आपकी कमाई","PKR":"PKR","CrownEarn says: Wow! You can withdraw now":"CrownEarn कहता है: वाह! अब आप निकासी कर सकते हैं","Daily bonus":"दैनिक बोनस","Come back tomorrow":"कल फिर आएँ","Deposit":"जमा करें","Add task":"टास्क जोड़ें","Withdraw":"निकासी","Tasks for you":"आपके लिए टास्क","Open":"खोलें","Under review":"समीक्षा में","See all tasks":"सभी टास्क देखें","Submit proof":"प्रूफ भेजें","Done ✔":"पूरा ✔","Rejected":"अस्वीकृत","No tasks right now. Check back soon!":"अभी कोई टास्क नहीं है। जल्द ही फिर देखें!","All":"सभी","App install":"ऐप इंस्टॉल","Sign up":"साइन अप","Survey":"सर्वे","Other":"अन्य","No tasks in this category right now.":"इस श्रेणी में अभी कोई टास्क नहीं है।","My earnings (withdrawable)":"मेरी कमाई (निकासी योग्य)","Task credit (deposit)":"टास्क क्रेडिट (जमा)","Use it to give tasks to others":"दूसरों को टास्क देने के लिए इस्तेमाल करें","My requests":"मेरे अनुरोध","Pending":"लंबित","Paid ✔":"भुगतान हुआ ✔","Approved ✔":"स्वीकृत ✔","My badges":"मेरे बैज","First task":"पहला टास्क","3-day streak":"3 दिन की लगातार सीरीज़","First withdrawal":"पहली निकासी","Gold member":"गोल्ड मेंबर","Transactions":"लेन-देन","Task reward":"टास्क इनाम","Daily bonus ":"दैनिक बोनस","Withdrawal":"निकासी","Withdrawal refund":"निकासी की वापसी","Task created":"टास्क बनाया","Task refund":"टास्क की वापसी","Friend commission":"दोस्त का कमीशन","Friend bonus":"दोस्त का बोनस","Log out":"लॉग आउट","Open Admin Panel":"एडमिन पैनल खोलें","Payment receipts":"भुगतान रसीदें","Payment sent":"भुगतान भेज दिया गया","Terms and Privacy":"शर्तें और गोपनीयता","No transactions yet.":"अभी कोई लेन-देन नहीं।","Invite friends. Earn commission whenever they earn.":"दोस्तों को बुलाएँ। जब वे कमाएँ, आपको कमीशन मिले।","Your commission":"आपका कमीशन","of every task your friends complete, for as long as they use the app":"आपके दोस्तों के हर पूरे टास्क पर, जब तक वे ऐप इस्तेमाल करें","Friends":"दोस्त","Active":"सक्रिय","Pts earned":"कमाए पॉइंट्स","Your link":"आपका लिंक","Copy link":"लिंक कॉपी करें","WhatsApp":"व्हाट्सऐप","Your code:":"आपका कोड:","How it works":"यह कैसे काम करता है","1. Send your link to a friend, for example on WhatsApp.":"1. अपना लिंक किसी दोस्त को भेजें, जैसे व्हाट्सऐप पर।","2. They sign up and complete tasks.":"2. वे साइन अप करके टास्क पूरे करते हैं।","No friends yet. Share your link to get started.":"अभी कोई दोस्त नहीं। शुरू करने के लिए अपना लिंक शेयर करें।","Customer":"कस्टमर","Service":"सर्विस","Customer Service":"कस्टमर सर्विस","Support hours":"सपोर्ट का समय","You can write at any time. We reply during support hours.":"आप किसी भी समय लिख सकते हैं। हम सपोर्ट के समय में जवाब देते हैं।","General":"सामान्य","Task":"टास्क","Message":"संदेश","🔒 Messages are cleared after 24 hours":"🔒 संदेश 24 घंटे बाद मिट जाते हैं","No messages yet. Say hello 👋":"अभी कोई संदेश नहीं। नमस्ते कहें 👋","Today":"आज","Yesterday":"कल","Missions":"मिशन","Complete your first task":"अपना पहला टास्क पूरा करें","Complete 5 tasks":"5 टास्क पूरे करें","Keep a 3-day streak":"3 दिन की सीरीज़ बनाए रखें","Invite a friend":"दोस्त को बुलाएँ","Give your first task":"अपना पहला टास्क दें","Make your first withdrawal":"अपनी पहली निकासी करें","Top earners this week":"इस हफ़्ते के टॉप कमाने वाले","Recent payouts":"हाल के भुगतान","No one yet. Complete a task to be first!":"अभी कोई नहीं। टास्क पूरा करके पहले बनें!","All missions complete. Well done!":"सभी मिशन पूरे। शाबाश!","Announcement":"घोषणा","Add your task":"अपना टास्क जोड़ें","Paste your link, set the price, and people will complete it for you":"अपना लिंक डालें, कीमत तय करें, और लोग आपका टास्क पूरा करेंगे","Task credit:":"टास्क क्रेडिट:","Task type":"टास्क का प्रकार","Task title":"टास्क का शीर्षक","Link":"लिंक","Price per task (PKR)":"प्रति टास्क कीमत (PKR)","Number of people":"लोगों की संख्या","Total cost:":"कुल खर्च:","Create task":"टास्क बनाएँ","Proofs to review":"जाँचने के लिए प्रूफ","Approve":"मंज़ूर करें","Reject":"अस्वीकार करें","My tasks":"मेरे टास्क","Proof:":"प्रूफ:","View screenshot":"स्क्रीनशॉट देखें","Task picture (app icon, game logo or video thumbnail)":"टास्क की तस्वीर (ऐप आइकन, गेम लोगो या वीडियो थंबनेल)","e.g. Install my app and open it":"जैसे: मेरा ऐप इंस्टॉल करके खोलें","Terms of use":"उपयोग की शर्तें","Privacy":"गोपनीयता","Back":"वापस","Complete tasks. Earn rewards. Withdraw to PKR.":"टास्क करें। इनाम कमाएँ। PKR में निकालें।","Email":"ईमेल","Password":"पासवर्ड","Log in":"लॉग इन","New here?":"यहाँ नए हैं?","Create account":"खाता बनाएँ","Your name":"आपका नाम","Referral code (optional)":"रेफरल कोड (वैकल्पिक)","Already have an account?":"क्या पहले से खाता है?","6+ characters":"6+ अक्षर","Name":"नाम","Optional":"वैकल्पिक","Link or username":"लिंक या यूज़रनेम","Username or comment":"यूज़रनेम या टिप्पणी","You will receive:":"आपको मिलेगा:","Account number":"खाता नंबर","Double-check your number before sending.":"भेजने से पहले अपना नंबर दोबारा जाँच लें।","Send request":"अनुरोध भेजें","Do the task first, then upload a screenshot that shows it is done.":"पहले टास्क करें, फिर पूरा होने का स्क्रीनशॉट अपलोड करें।","Screenshot":"स्क्रीनशॉट","Note (optional)":"नोट (वैकल्पिक)","Send proof":"प्रूफ भेजें","Awesome!":"बहुत बढ़िया!","Uploading…":"अपलोड हो रहा है…","Make a deposit":"जमा करें","Send the money, enter the transaction ID, and your credit is added after review.":"पैसे भेजें, ट्रांज़ैक्शन आईडी डालें, और समीक्षा के बाद आपका क्रेडिट जुड़ जाएगा।","Send money to this number:":"इस नंबर पर पैसे भेजें:","Amount (PKR)":"राशि (PKR)","Transaction ID":"ट्रांज़ैक्शन आईडी","Recording… tap send when done":"रिकॉर्डिंग… पूरा होने पर भेजें दबाएँ","🚫 This message was deleted":"🚫 यह संदेश हटा दिया गया","✏️ Edit (within 15 minutes)":"✏️ बदलें (15 मिनट के अंदर)","🗑 Delete":"🗑 हटाएँ","Cancel":"रद्द करें","Editing message…":"संदेश बदला जा रहा है…","Request sent":"अनुरोध भेज दिया गया","Task submitted":"टास्क जमा हो गया","Daily bonus claimed":"दैनिक बोनस मिल गया","Link copied":"लिंक कॉपी हो गया","It goes live after the admin reviews it":"एडमिन की समीक्षा के बाद यह लाइव होगा","Proof sent. Points arrive after review.":"प्रूफ भेज दिया गया। समीक्षा के बाद पॉइंट्स मिलेंगे।","Request sent. Waiting for approval.":"अनुरोध भेज दिया गया। मंज़ूरी का इंतज़ार है।","Choose a screenshot first":"पहले स्क्रीनशॉट चुनें","Enter your proof":"अपना प्रूफ लिखें","Enter a task title":"टास्क का शीर्षक लिखें","Enter a valid link starting with https://":"https:// से शुरू होने वाला सही लिंक डालें","Minimum is PKR 2 per task and 5 people":"न्यूनतम प्रति टास्क PKR 2 और 5 लोग हैं","Not enough credit. Please deposit first.":"क्रेडिट कम है। पहले जमा करें।","Enter a valid number, like 03001234567":"सही नंबर डालें, जैसे 03001234567","Enter the transaction ID":"ट्रांज़ैक्शन आईडी डालें","Enter your email and a password of 6+ characters":"अपना ईमेल और 6+ अक्षरों का पासवर्ड डालें","Check your email to confirm, then log in":"पुष्टि के लिए अपना ईमेल देखें, फिर लॉग इन करें","Please allow the microphone to send voice messages":"वॉइस संदेश भेजने के लिए माइक्रोफ़ोन की अनुमति दें","Hold on a little longer":"थोड़ी देर और दबाए रखें","Could not play this message":"यह संदेश चल नहीं सका","Login required":"पहले लॉग इन करें","Not enough credit":"क्रेडिट कम है","Not enough points":"पॉइंट्स कम हैं","Invalid account number":"खाता नंबर गलत है","Task not available":"टास्क उपलब्ध नहीं है","You cannot do your own task":"आप अपना ही टास्क नहीं कर सकते","Task is full":"टास्क भर चुका है","This account is blocked. Please contact support in Help.":"यह खाता ब्लॉक है। कृपया सहायता में सपोर्ट से संपर्क करें।","This screenshot was already used. Please upload your own new screenshot.":"यह स्क्रीनशॉट पहले इस्तेमाल हो चुका है। कृपया अपना नया स्क्रीनशॉट डालें।","Too many messages. Please wait a while.":"बहुत ज़्यादा संदेश। कृपया थोड़ी देर रुकें।","You can edit within 15 minutes":"आप 15 मिनट के अंदर बदल सकते हैं","Invalid login credentials":"लॉगिन की जानकारी गलत है","User already registered":"उपयोगकर्ता पहले से पंजीकृत है","Email not confirmed":"ईमेल की पुष्टि नहीं हुई","Invalid title or link":"शीर्षक या लिंक सही नहीं है","Message must be 1 to 500 characters":"संदेश 1 से 500 अक्षरों का होना चाहिए","Not set yet. Please contact Customer Service.":"अभी सेट नहीं है। कृपया कस्टमर सर्विस से संपर्क करें।","Send money to this account:":"इस खाते में पैसे भेजें:","Number:":"नंबर:","Account name:":"खाते का नाम:","Account name (the name on your account)":"खाते का नाम (आपके खाते पर लिखा नाम)","Double-check your name and number before sending.":"भेजने से पहले अपना नाम और नंबर दोबारा जाँच लें।","Enter your account name":"अपने खाते का नाम डालें","My activity":"मेरी गतिविधि","Withdrawals":"निकासी","Deposits":"जमा","Receipts":"रसीदें","History":"इतिहास","No withdrawals yet.":"अभी कोई निकासी नहीं।","No deposits yet.":"अभी कोई जमा नहीं।","No receipts yet.":"अभी कोई रसीद नहीं।","Confirm email":"ईमेल की पुष्टि करें","Confirm password":"पासवर्ड की पुष्टि करें","Re-enter your email":"अपना ईमेल दोबारा लिखें","Re-enter your password":"अपना पासवर्ड दोबारा लिखें","Show password":"पासवर्ड दिखाएँ","Hide password":"पासवर्ड छिपाएँ","Emails do not match":"ईमेल मेल नहीं खाते","Passwords do not match":"पासवर्ड मेल नहीं खाते","Enter a valid email":"सही ईमेल डालें","withdrawals paid":"निकासी का भुगतान हुआ","sent to members":"सदस्यों को भेजा गया","Withdraw to":"इसमें निकालें","How are withdrawals paid?":"निकासी का भुगतान कैसे होता है?","Withdrawals are reviewed and paid manually to your JazzCash or Easypaisa number during support hours.":"निकासी की समीक्षा होती है और सपोर्ट के समय में आपके JazzCash या Easypaisa नंबर पर हाथ से भुगतान होता है।","What is the minimum withdrawal?":"न्यूनतम निकासी कितनी है?","It is shown inside the app on the Wallet screen and may change.":"यह ऐप में वॉलेट स्क्रीन पर दिखती है और बदल सकती है।","Can I use one number for several accounts?":"क्या मैं एक नंबर कई खातों के लिए इस्तेमाल कर सकता हूँ?","No. One JazzCash or Easypaisa number can be paid to one account only.":"नहीं। एक JazzCash या Easypaisa नंबर पर सिर्फ़ एक खाते का भुगतान हो सकता है।","How do I contact support?":"सपोर्ट से कैसे संपर्क करूँ?","After you log in, tap the Customer Service button to chat with us.":"लॉग इन करने के बाद कस्टमर सर्विस बटन दबाकर हमसे चैट करें।","How to use CrownEarn":"CrownEarn कैसे इस्तेमाल करें","Chat with Customer Service":"कस्टमर सर्विस से चैट करें","8+ characters":"8+ अक्षर","Proof":"प्रूफ","Close":"बंद करें","Skip":"छोड़ें","Verified":"सत्यापित","Verified from our records":"हमारे रिकॉर्ड से सत्यापित","Customer service":"कस्टमर सर्विस","Language":"भाषा","Notifications":"सूचनाएँ","Hide":"छिपाएँ","Help and support":"सहायता","Invite friends":"दोस्तों को बुलाएँ","Join now":"अभी जुड़ें","Something went wrong.":"कुछ गलत हो गया।","Could not load your account.":"आपका खाता लोड नहीं हो सका।","Cannot reach the database.":"डेटाबेस से संपर्क नहीं हो पा रहा।","Forgot password?":"पासवर्ड भूल गए?","Lucky Draw":"लकी ड्रा","Try again":"फिर कोशिश करें","Open draws":"खुले ड्रा","Past winners":"पिछले विजेता","Your points:":"आपके पॉइंट्स:","Join":"शामिल हों","Joined ✔":"शामिल ✔","Joined ✔ Good luck 🍀":"शामिल ✔ शुभकामनाएँ 🍀","View all draws":"सभी ड्रा देखें","Entries closed":"एंट्री बंद","Winner coming soon":"विजेता जल्द घोषित होगा","Free entry":"मुफ़्त एंट्री","Next draw coming soon ✨":"अगला ड्रा जल्द आ रहा है ✨","No draws right now. Check back soon!":"अभी कोई ड्रा नहीं। जल्द ही फिर देखें!","No winners yet.":"अभी कोई विजेता नहीं।","🎉 Congratulations! You won a lucky draw.":"🎉 बधाई हो! आपने लकी ड्रा जीता।","Tap Join. When entries close, the winner is chosen and the prize points are added to their account.":"शामिल हों दबाएँ। एंट्री बंद होने पर विजेता चुना जाता है और इनाम के पॉइंट्स उसके खाते में जुड़ जाते हैं।","Lucky draw entry":"लकी ड्रा एंट्री","Lucky draw prize":"लकी ड्रा इनाम","Lucky draw refund":"लकी ड्रा वापसी","Admin adjustment":"एडमिन समायोजन","Change password":"पासवर्ड बदलें","Current password":"मौजूदा पासवर्ड","New password":"नया पासवर्ड","Confirm new password":"नए पासवर्ड की पुष्टि करें","Update password":"पासवर्ड अपडेट करें","Enter your current password":"अपना मौजूदा पासवर्ड डालें","Password must be at least 8 characters":"पासवर्ड कम से कम 8 अक्षर का होना चाहिए","Current password is incorrect":"मौजूदा पासवर्ड गलत है","Password updated":"पासवर्ड अपडेट हो गया","Reset password":"पासवर्ड रीसेट करें","We will email you a 6-digit code.":"हम आपको 6 अंकों का कोड ईमेल करेंगे।","Send code":"कोड भेजें","Change email":"ईमेल बदलें","Please wait, sending the code...":"कृपया रुकें, कोड भेजा जा रहा है...","Sending the code... this can take up to 30 seconds.":"कोड भेजा जा रहा है... इसमें 30 सेकंड तक लग सकते हैं।","Too many requests. Wait a few minutes and try again.":"बहुत ज़्यादा अनुरोध। कुछ मिनट रुककर फिर कोशिश करें।","Code sent. Use the NEWEST email, a new code cancels the old one.":"कोड भेज दिया गया। सबसे नए ईमेल का इस्तेमाल करें, नया कोड पुराने को रद्द कर देता है।","Enter the code":"कोड डालें","Code sent to":"कोड भेजा गया:","Code from your email":"आपके ईमेल का कोड","Resend code":"कोड दोबारा भेजें","Enter the code from your email":"अपने ईमेल का कोड डालें","Wrong or expired code. Use the code from the NEWEST email, or ask for a new code.":"कोड गलत है या समाप्त हो गया। सबसे नए ईमेल का कोड इस्तेमाल करें, या नया कोड मँगवाएँ।","The new password must be different from the old one. The code is already accepted, just type another password.":"नया पासवर्ड पुराने से अलग होना चाहिए। कोड स्वीकार हो चुका है, बस दूसरा पासवर्ड लिखें।"," (code already accepted, just fix the password and press the button again)":" (कोड स्वीकार हो चुका है, बस पासवर्ड ठीक करके बटन फिर दबाएँ)","Password changed ✅":"पासवर्ड बदल गया ✅","withdrew":"निकासी की","or":"या","Continue with Google":"Google से जारी रखें","Please tick \"I agree\" to the Terms & Conditions":"कृपया शर्तों और नियमों के लिए \"मैं सहमत हूँ\" पर टिक करें","Close task & refund":"टास्क बंद करें और रिफ़ंड लें","Close this task?":"यह टास्क बंद करें?","Close & refund":"बंद करें और रिफ़ंड लें","Invite friends 🤝":"दोस्तों को बुलाएँ 🤝","How to do it":"कैसे करें","🚫 Your account is blocked. You cannot submit tasks, deposit or withdraw. Please contact support in Help.":"🚫 आपका खाता ब्लॉक है। आप टास्क जमा, जमा या निकासी नहीं कर सकते। कृपया सहायता में सपोर्ट से संपर्क करें।","points":"पॉइंट्स","Your prize points have been added to your account.":"आपके इनाम के पॉइंट्स आपके खाते में जोड़ दिए गए हैं।","Please contact Customer Service in Help to receive your prize.":"इनाम पाने के लिए कृपया सहायता में कस्टमर सर्विस से संपर्क करें।","Congratulations!":"बधाई हो!","You won the Lucky Draw":"आपने लकी ड्रा जीता","Awesome! 🎉":"शानदार! 🎉","Join this draw?":"इस ड्रा में शामिल हों?","You joined the draw. Good luck! 🍀":"आप ड्रा में शामिल हो गए। शुभकामनाएँ! 🍀","You receive":"आपको मिलेगा","Fee":"शुल्क","Taken from your earnings":"आपकी कमाई से कटेगा","No fee":"कोई शुल्क नहीं","Choose an amount":"राशि चुनें","Pick an amount above":"ऊपर से राशि चुनें","Cannot continue: choose an amount first":"आगे नहीं बढ़ सकते: पहले राशि चुनें","Confirm withdrawal":"निकासी की पुष्टि करें","Confirm & send":"पुष्टि करें और भेजें","View all":"सभी देखें","Withdrawals & deposits":"निकासी और जमा","Revenue details":"कमाई का विवरण","In review":"समीक्षा में","Completed":"पूरा हुआ","available":"उपलब्ध","every proof is reviewed":"हर प्रूफ की समीक्षा होती है","Viewer":"व्यूअर","Manager":"मैनेजर","The owner":"मालिक","You will be able to look at the admin panel but not change anything.":"आप एडमिन पैनल देख सकेंगे पर कुछ बदल नहीं सकेंगे।","You will be able to approve deposits, withdrawals and proofs, reply to chats and block users.":"आप जमा, निकासी और प्रूफ मंज़ूर कर सकेंगे, चैट का जवाब दे सकेंगे और यूज़र ब्लॉक कर सकेंगे।","Admin team invitation":"एडमिन टीम का निमंत्रण","invited you to be a":"ने आपको बनने के लिए आमंत्रित किया:","of the CrownEarn admin panel.":"CrownEarn एडमिन पैनल का।","Decline":"अस्वीकार करें","Accept":"स्वीकार करें","Decide later":"बाद में तय करें","Invitation declined":"निमंत्रण अस्वीकार किया गया","You are now a":"अब आप हैं","Open the admin panel from the button below, or from your Wallet.":"नीचे दिए बटन से या अपने वॉलेट से एडमिन पैनल खोलें।","No connection. Try again.":"कनेक्शन नहीं है। फिर कोशिश करें।","Website":"वेबसाइट","Users":"यूज़र","available · every proof is reviewed":"उपलब्ध · हर प्रूफ की समीक्षा होती है","Nothing is under review right now.":"अभी कुछ भी समीक्षा में नहीं है।","No completed tasks yet.":"अभी कोई टास्क पूरा नहीं हुआ।","You have not added any task yet.":"आपने अभी कोई टास्क नहीं जोड़ा।","No website tasks right now. Check back soon!":"अभी कोई वेबसाइट टास्क नहीं है। जल्द ही फिर देखें!","No tasks from users right now.":"अभी यूज़र्स के कोई टास्क नहीं हैं।","Website tasks":"वेबसाइट के टास्क","Users' tasks":"यूज़र्स के टास्क","About and contact":"हमारे बारे में और संपर्क","Terms & Conditions":"नियम और शर्तें","About CrownEarn":"CrownEarn के बारे में","Contact us":"हमसे संपर्क करें","Your safety":"आपकी सुरक्षा","CrownEarn is a task platform. Complete simple tasks such as app installs, sign-ups and surveys, earn points, and withdraw to JazzCash or Easypaisa after review.":"CrownEarn एक टास्क प्लेटफ़ॉर्म है। ऐप इंस्टॉल, साइन अप और सर्वे जैसे आसान टास्क करें, पॉइंट्स कमाएँ, और समीक्षा के बाद JazzCash या Easypaisa में निकालें।","Create a free account.":"मुफ़्त खाता बनाएँ।","Pick a task, do it, and send a screenshot as proof.":"टास्क चुनें, उसे करें और प्रूफ के तौर पर स्क्रीनशॉट भेजें।","A person checks your proof and your points are added.":"एक व्यक्ति आपका प्रूफ जाँचता है और आपके पॉइंट्स जुड़ जाते हैं।","Withdraw your earnings to JazzCash or Easypaisa.":"अपनी कमाई JazzCash या Easypaisa में निकालें।","We never ask for your password, card details or PIN.":"हम आपसे कभी पासवर्ड, कार्ड की जानकारी या पिन नहीं माँगते।","One person, one account.":"एक व्यक्ति, एक खाता।","Proofs and messages are private.":"प्रूफ और संदेश निजी हैं।","Contact details will be added soon. After you log in, use the Customer Service chat.":"संपर्क की जानकारी जल्द जोड़ी जाएगी। लॉग इन करने के बाद कस्टमर सर्विस चैट इस्तेमाल करें।"},"p":{"0":"नमस्ते, $1 👋","1":"CrownEarn कहता है: शाबाश! निकासी में बस $1 पॉइंट्स बाकी 💪","2":"$1 दिन की सीरीज़ 🔥","3":"दैनिक बोनस लें +$1","4":"$1 पॉइंट्स · PKR $2","5":"$1 उपलब्ध · हर प्रूफ की समीक्षा होती है","6":"$1 · लेवल $2","7":"$1 टास्क पूरे · $2 निकासी","9":"निकासी के लिए $1 पॉइंट्स और कमाएँ","10":"PKR $1","11":"+PKR $1","12":"$1 पॉइंट्स","13":"✅ PKR $1 का भुगतान, $2 के ज़रिये","14":"ट्रांज़ैक्शन आईडी: $1","17":"आपके दोस्त ($1)","20":"मेरे बैज · लेवल $1","21":"$1 (आप)","23":"PKR $1 प्रति टास्क · $2 लोग · $3","24":"$1 / $2 पूरे","26":"समीक्षा के बाद PKR $1 आपके $2 में पहुँचेंगे","27":"+$1 पॉइंट्स · अपनी सीरीज़ जारी रखें!","28":"न्यूनतम जमा PKR $1 है","29":"न्यूनतम निकासी $1 पॉइंट्स है","30":"और दिखाएँ ($1)","31":"🏆 $1 पॉइंट्स · PKR $2","32":"🏆 $1 पॉइंट्स","33":"≈ PKR $1","34":"एंट्री: $1 पॉइंट्स","35":"$1 शामिल","36":"समाप्त: $1","37":"+$1 पॉइंट्स","38":"🎉 $1 ने $2 पॉइंट्स जीते","8":"$1 पॉइंट्स · $2 पॉइंट = PKR 1"}},"bn":{"n":"বাংলা","d":{"Home":"হোম","Tasks":"টাস্ক","Add Task":"টাস্ক যোগ করুন","Referral":"রেফারেল","Wallet":"ওয়ালেট","How much will you earn today?":"আজ কত আয় করবেন?","Your earnings":"আপনার আয়","CrownEarn says: Wow! You can withdraw now":"CrownEarn বলছে: দারুণ! এখন আপনি উত্তোলন করতে পারেন","Daily bonus":"দৈনিক বোনাস","Come back tomorrow":"কাল আবার আসুন","Deposit":"জমা","Add task":"টাস্ক যোগ করুন","Withdraw":"উত্তোলন","Tasks for you":"আপনার জন্য টাস্ক","Open":"খুলুন","Under review":"পর্যালোচনায়","See all tasks":"সব টাস্ক দেখুন","Submit proof":"প্রমাণ পাঠান","Done ✔":"সম্পন্ন ✔","Rejected":"বাতিল","No tasks right now. Check back soon!":"এখন কোনো টাস্ক নেই। শীঘ্রই আবার দেখুন!","All":"সব","App install":"অ্যাপ ইনস্টল","Sign up":"সাইন আপ","Survey":"সার্ভে","Other":"অন্যান্য","No tasks in this category right now.":"এই ধরনে এখন কোনো টাস্ক নেই।","My earnings (withdrawable)":"আমার আয় (উত্তোলনযোগ্য)","Task credit (deposit)":"টাস্ক ক্রেডিট (জমা)","Use it to give tasks to others":"অন্যদের টাস্ক দিতে ব্যবহার করুন","My requests":"আমার অনুরোধ","Pending":"অপেক্ষমাণ","Paid ✔":"পরিশোধিত ✔","Approved ✔":"অনুমোদিত ✔","My badges":"আমার ব্যাজ","Transactions":"লেনদেন","Task reward":"টাস্কের পুরস্কার","Withdrawal":"উত্তোলন","Log out":"লগ আউট","Open Admin Panel":"অ্যাডমিন প্যানেল খুলুন","Terms and Privacy":"শর্ত ও গোপনীয়তা","No transactions yet.":"এখনো কোনো লেনদেন নেই।","Invite friends. Earn commission whenever they earn.":"বন্ধুদের ডাকুন। তারা আয় করলেই আপনি কমিশন পাবেন।","Your commission":"আপনার কমিশন","Friends":"বন্ধু","Active":"সক্রিয়","Your link":"আপনার লিংক","Copy link":"লিংক কপি করুন","Your code:":"আপনার কোড:","How it works":"এটি কীভাবে কাজ করে","Customer Service":"কাস্টমার সার্ভিস","Support hours":"সাপোর্টের সময়","General":"সাধারণ","Task":"টাস্ক","Message":"বার্তা","Today":"আজ","Yesterday":"গতকাল","Missions":"মিশন","Top earners this week":"এই সপ্তাহের সেরা আয়কারী","Recent payouts":"সাম্প্রতিক পেমেন্ট","Announcement":"ঘোষণা","Add your task":"আপনার টাস্ক যোগ করুন","Task type":"টাস্কের ধরন","Task title":"টাস্কের শিরোনাম","Link":"লিংক","Price per task (PKR)":"প্রতি টাস্কের মূল্য (PKR)","Number of people":"মানুষের সংখ্যা","Total cost:":"মোট খরচ:","Create task":"টাস্ক তৈরি করুন","Approve":"অনুমোদন করুন","Reject":"প্রত্যাখ্যান করুন","My tasks":"আমার টাস্ক","Terms of use":"ব্যবহারের শর্তাবলি","Privacy":"গোপনীয়তা","Back":"ফিরে যান","Complete tasks. Earn rewards. Withdraw to PKR.":"টাস্ক করুন। পুরস্কার আয় করুন। PKR-এ তুলুন।","Email":"ইমেইল","Password":"পাসওয়ার্ড","Log in":"লগ ইন","New here?":"নতুন এখানে?","Create account":"অ্যাকাউন্ট খুলুন","Your name":"আপনার নাম","Referral code (optional)":"রেফারেল কোড (ঐচ্ছিক)","Already have an account?":"আগে থেকেই অ্যাকাউন্ট আছে?","Name":"নাম","Optional":"ঐচ্ছিক","Account number":"অ্যাকাউন্ট নম্বর","Send request":"অনুরোধ পাঠান","Screenshot":"স্ক্রিনশট","Send proof":"প্রমাণ পাঠান","Awesome!":"চমৎকার!","Uploading…":"আপলোড হচ্ছে…","Make a deposit":"জমা করুন","Amount (PKR)":"পরিমাণ (PKR)","Transaction ID":"ট্রানজ্যাকশন আইডি","Cancel":"বাতিল","Request sent":"অনুরোধ পাঠানো হয়েছে","Task submitted":"টাস্ক জমা হয়েছে","Daily bonus claimed":"দৈনিক বোনাস পেয়েছেন","Link copied":"লিংক কপি হয়েছে","Proof sent. Points arrive after review.":"প্রমাণ পাঠানো হয়েছে। পর্যালোচনার পর পয়েন্ট পাবেন।","Request sent. Waiting for approval.":"অনুরোধ পাঠানো হয়েছে। অনুমোদনের অপেক্ষায়।","Enter a task title":"টাস্কের শিরোনাম লিখুন","Enter a valid link starting with https://":"https:// দিয়ে শুরু হওয়া সঠিক লিংক দিন","Not enough credit. Please deposit first.":"ক্রেডিট যথেষ্ট নয়। আগে জমা করুন।","Enter a valid number, like 03001234567":"সঠিক নম্বর দিন, যেমন 03001234567","Enter the transaction ID":"ট্রানজ্যাকশন আইডি দিন","Login required":"আগে লগ ইন করুন","Not enough credit":"ক্রেডিট যথেষ্ট নয়","Not enough points":"পয়েন্ট যথেষ্ট নয়","Invalid account number":"অ্যাকাউন্ট নম্বর সঠিক নয়","Task not available":"টাস্কটি পাওয়া যাচ্ছে না","You cannot do your own task":"আপনি নিজের টাস্ক করতে পারবেন না","Task is full":"টাস্ক পূর্ণ হয়ে গেছে","This account is blocked. Please contact support in Help.":"এই অ্যাকাউন্ট ব্লক করা আছে। অনুগ্রহ করে সহায়তায় সাপোর্টের সাথে যোগাযোগ করুন।","Too many messages. Please wait a while.":"অনেক বেশি বার্তা। কিছুক্ষণ অপেক্ষা করুন।","Invalid login credentials":"লগইনের তথ্য সঠিক নয়","User already registered":"ব্যবহারকারী আগেই নিবন্ধিত","Email not confirmed":"ইমেইল নিশ্চিত করা হয়নি","Withdrawals":"উত্তোলন","Deposits":"জমা","History":"ইতিহাস","No withdrawals yet.":"এখনো কোনো উত্তোলন নেই।","No deposits yet.":"এখনো কোনো জমা নেই।","Confirm email":"ইমেইল নিশ্চিত করুন","Confirm password":"পাসওয়ার্ড নিশ্চিত করুন","Show password":"পাসওয়ার্ড দেখান","Hide password":"পাসওয়ার্ড লুকান","Emails do not match":"ইমেইল মেলেনি","Passwords do not match":"পাসওয়ার্ড মেলেনি","Enter a valid email":"সঠিক ইমেইল দিন","Withdraw to":"যেখানে তুলবেন","Close":"বন্ধ করুন","Skip":"এড়িয়ে যান","Language":"ভাষা","Notifications":"বিজ্ঞপ্তি","Help and support":"সহায়তা","Invite friends":"বন্ধুদের ডাকুন","Join now":"এখনই যোগ দিন","Something went wrong.":"কিছু ভুল হয়েছে।","Could not load your account.":"আপনার অ্যাকাউন্ট লোড করা যায়নি।","Forgot password?":"পাসওয়ার্ড ভুলে গেছেন?","Lucky Draw":"লাকি ড্র","Try again":"আবার চেষ্টা করুন","Open draws":"চলমান ড্র","Past winners":"আগের বিজয়ীরা","Your points:":"আপনার পয়েন্ট:","Join":"যোগ দিন","Joined ✔":"যোগ দিয়েছেন ✔","Joined ✔ Good luck 🍀":"যোগ দিয়েছেন ✔ শুভকামনা 🍀","View all draws":"সব ড্র দেখুন","Entries closed":"এন্ট্রি বন্ধ","Winner coming soon":"বিজয়ী শীঘ্রই ঘোষণা হবে","Free entry":"বিনামূল্যে এন্ট্রি","Next draw coming soon ✨":"পরবর্তী ড্র শীঘ্রই আসছে ✨","No draws right now. Check back soon!":"এখন কোনো ড্র নেই। শীঘ্রই আবার দেখুন!","No winners yet.":"এখনো কোনো বিজয়ী নেই।","🎉 Congratulations! You won a lucky draw.":"🎉 অভিনন্দন! আপনি লাকি ড্র জিতেছেন।","Change password":"পাসওয়ার্ড পরিবর্তন করুন","Current password":"বর্তমান পাসওয়ার্ড","New password":"নতুন পাসওয়ার্ড","Confirm new password":"নতুন পাসওয়ার্ড নিশ্চিত করুন","Update password":"পাসওয়ার্ড আপডেট করুন","Password updated":"পাসওয়ার্ড আপডেট হয়েছে","Reset password":"পাসওয়ার্ড রিসেট করুন","Send code":"কোড পাঠান","Change email":"ইমেইল পরিবর্তন করুন","Enter the code":"কোড দিন","Resend code":"কোড আবার পাঠান","Password changed ✅":"পাসওয়ার্ড বদলেছে ✅","Continue with Google":"Google দিয়ে চালিয়ে যান","Close task & refund":"টাস্ক বন্ধ করে ফেরত নিন","Close this task?":"এই টাস্ক বন্ধ করবেন?","Close & refund":"বন্ধ করুন ও ফেরত নিন","Invite friends 🤝":"বন্ধুদের ডাকুন 🤝","Congratulations!":"অভিনন্দন!","You won the Lucky Draw":"আপনি লাকি ড্র জিতেছেন","Awesome! 🎉":"দারুণ! 🎉","Join this draw?":"এই ড্রতে যোগ দেবেন?","You joined the draw. Good luck! 🍀":"আপনি ড্রতে যোগ দিয়েছেন। শুভকামনা! 🍀","You receive":"আপনি পাবেন","Fee":"ফি","No fee":"কোনো ফি নেই","Choose an amount":"পরিমাণ বেছে নিন","Confirm withdrawal":"উত্তোলন নিশ্চিত করুন","Confirm & send":"নিশ্চিত করে পাঠান","View all":"সব দেখুন","Withdrawals & deposits":"উত্তোলন ও জমা","In review":"পর্যালোচনায়","Completed":"সম্পন্ন","available":"উপলব্ধ","Website":"ওয়েবসাইট","Users":"ব্যবহারকারী","Website tasks":"ওয়েবসাইটের টাস্ক","Users' tasks":"ব্যবহারকারীদের টাস্ক","About and contact":"আমাদের সম্পর্কে ও যোগাযোগ","Terms & Conditions":"শর্তাবলি","About CrownEarn":"CrownEarn সম্পর্কে","Contact us":"যোগাযোগ করুন","Your safety":"আপনার নিরাপত্তা","CrownEarn is a task platform. Complete simple tasks such as app installs, sign-ups and surveys, earn points, and withdraw to JazzCash or Easypaisa after review.":"CrownEarn একটি টাস্ক প্ল্যাটফর্ম। অ্যাপ ইনস্টল, সাইন আপ ও সার্ভের মতো সহজ টাস্ক করুন, পয়েন্ট আয় করুন, এবং পর্যালোচনার পর JazzCash বা Easypaisa-তে তুলুন।","Create a free account.":"বিনামূল্যে অ্যাকাউন্ট খুলুন।","Pick a task, do it, and send a screenshot as proof.":"একটি টাস্ক বেছে নিন, করুন এবং প্রমাণ হিসেবে স্ক্রিনশট পাঠান।","A person checks your proof and your points are added.":"একজন ব্যক্তি আপনার প্রমাণ দেখেন এবং পয়েন্ট যোগ হয়।","Withdraw your earnings to JazzCash or Easypaisa.":"আপনার আয় JazzCash বা Easypaisa-তে তুলুন।","We never ask for your password, card details or PIN.":"আমরা কখনো আপনার পাসওয়ার্ড, কার্ডের তথ্য বা পিন চাই না।","One person, one account.":"একজন ব্যক্তি, একটি অ্যাকাউন্ট।","Proofs and messages are private.":"প্রমাণ ও বার্তা গোপন থাকে।","Contact details will be added soon. After you log in, use the Customer Service chat.":"যোগাযোগের তথ্য শীঘ্রই যোগ হবে। লগ ইনের পর কাস্টমার সার্ভিস চ্যাট ব্যবহার করুন।"},"p":{"0":"হ্যালো, $1 👋","2":"$1 দিনের ধারা 🔥","3":"দৈনিক বোনাস নিন +$1","4":"$1 পয়েন্ট · PKR $2","5":"$1 উপলব্ধ · প্রতিটি প্রমাণ পর্যালোচনা হয়","9":"উত্তোলনের জন্য আরও $1 পয়েন্ট আয় করুন","10":"PKR $1","11":"+PKR $1","12":"$1 পয়েন্ট","13":"✅ PKR $1 পরিশোধ হয়েছে $2 দিয়ে","14":"ট্রানজ্যাকশন আইডি: $1","17":"আপনার বন্ধুরা ($1)","21":"$1 (আপনি)","23":"PKR $1 প্রতি টাস্ক · $2 জন · $3","24":"$1 / $2 সম্পন্ন","28":"সর্বনিম্ন জমা PKR $1","29":"সর্বনিম্ন উত্তোলন $1 পয়েন্ট","30":"আরও দেখুন ($1)","31":"🏆 $1 পয়েন্ট · PKR $2","32":"🏆 $1 পয়েন্ট","33":"≈ PKR $1","34":"এন্ট্রি: $1 পয়েন্ট","35":"$1 জন যোগ দিয়েছেন","36":"শেষ: $1","37":"+$1 পয়েন্ট","38":"🎉 $1 জিতেছেন $2 পয়েন্ট","7":"$1 টাস্ক সম্পন্ন · $2 উত্তোলন","8":"$1 পয়েন্ট · $2 পয়েন্ট = PKR 1"}},"ar":{"n":"العربية","d":{"Home":"الرئيسية","Tasks":"المهام","Add Task":"إضافة مهمة","Referral":"الإحالة","Wallet":"المحفظة","How much will you earn today?":"كم ستربح اليوم؟","Your earnings":"أرباحك","CrownEarn says: Wow! You can withdraw now":"يقول CrownEarn: رائع! يمكنك السحب الآن","Daily bonus":"المكافأة اليومية","Come back tomorrow":"عد غدًا","Deposit":"إيداع","Add task":"إضافة مهمة","Withdraw":"سحب","Tasks for you":"مهام لك","Open":"فتح","Under review":"قيد المراجعة","See all tasks":"عرض كل المهام","Submit proof":"إرسال الإثبات","Done ✔":"تم ✔","Rejected":"مرفوض","No tasks right now. Check back soon!":"لا توجد مهام الآن. عد قريبًا!","All":"الكل","App install":"تثبيت تطبيق","Sign up":"تسجيل","Survey":"استبيان","Other":"أخرى","No tasks in this category right now.":"لا توجد مهام في هذه الفئة الآن.","My earnings (withdrawable)":"أرباحي (قابلة للسحب)","Task credit (deposit)":"رصيد المهام (إيداع)","Use it to give tasks to others":"استخدمه لإعطاء مهام للآخرين","My requests":"طلباتي","Pending":"قيد الانتظار","Paid ✔":"تم الدفع ✔","Approved ✔":"تمت الموافقة ✔","My badges":"شاراتي","Transactions":"المعاملات","Task reward":"مكافأة المهمة","Withdrawal":"سحب","Log out":"تسجيل الخروج","Open Admin Panel":"فتح لوحة الإدارة","Terms and Privacy":"الشروط والخصوصية","No transactions yet.":"لا توجد معاملات بعد.","Invite friends. Earn commission whenever they earn.":"ادعُ أصدقاءك. اربح عمولة كلما ربحوا.","Your commission":"عمولتك","Friends":"الأصدقاء","Active":"نشط","Your link":"رابطك","Copy link":"نسخ الرابط","Your code:":"رمزك:","How it works":"كيف يعمل","Customer Service":"خدمة العملاء","Support hours":"ساعات الدعم","General":"عام","Task":"مهمة","Message":"رسالة","Today":"اليوم","Yesterday":"أمس","Missions":"المهام الخاصة","Top earners this week":"أفضل الرابحين هذا الأسبوع","Recent payouts":"أحدث المدفوعات","Announcement":"إعلان","Add your task":"أضف مهمتك","Task type":"نوع المهمة","Task title":"عنوان المهمة","Link":"الرابط","Price per task (PKR)":"السعر لكل مهمة (PKR)","Number of people":"عدد الأشخاص","Total cost:":"التكلفة الإجمالية:","Create task":"إنشاء مهمة","Approve":"موافقة","Reject":"رفض","My tasks":"مهامي","Terms of use":"شروط الاستخدام","Privacy":"الخصوصية","Back":"رجوع","Complete tasks. Earn rewards. Withdraw to PKR.":"أنجز المهام. اربح المكافآت. اسحب بـ PKR.","Email":"البريد الإلكتروني","Password":"كلمة المرور","Log in":"تسجيل الدخول","New here?":"جديد هنا؟","Create account":"إنشاء حساب","Your name":"اسمك","Referral code (optional)":"رمز الإحالة (اختياري)","Already have an account?":"لديك حساب بالفعل؟","Name":"الاسم","Optional":"اختياري","Account number":"رقم الحساب","Send request":"إرسال الطلب","Screenshot":"لقطة شاشة","Send proof":"إرسال الإثبات","Awesome!":"رائع!","Uploading…":"جارٍ الرفع…","Make a deposit":"إيداع","Amount (PKR)":"المبلغ (PKR)","Transaction ID":"رقم المعاملة","Cancel":"إلغاء","Request sent":"تم إرسال الطلب","Task submitted":"تم إرسال المهمة","Daily bonus claimed":"تم استلام المكافأة اليومية","Link copied":"تم نسخ الرابط","Proof sent. Points arrive after review.":"تم إرسال الإثبات. ستصلك النقاط بعد المراجعة.","Request sent. Waiting for approval.":"تم إرسال الطلب. بانتظار الموافقة.","Enter a task title":"أدخل عنوان المهمة","Enter a valid link starting with https://":"أدخل رابطًا صحيحًا يبدأ بـ https://","Not enough credit. Please deposit first.":"الرصيد غير كافٍ. أودِع أولًا.","Enter a valid number, like 03001234567":"أدخل رقمًا صحيحًا، مثل 03001234567","Enter the transaction ID":"أدخل رقم المعاملة","Login required":"يلزم تسجيل الدخول","Not enough credit":"الرصيد غير كافٍ","Not enough points":"النقاط غير كافية","Invalid account number":"رقم الحساب غير صالح","Task not available":"المهمة غير متاحة","You cannot do your own task":"لا يمكنك تنفيذ مهمتك الخاصة","Task is full":"المهمة مكتملة العدد","This account is blocked. Please contact support in Help.":"هذا الحساب محظور. يرجى التواصل مع الدعم من المساعدة.","Too many messages. Please wait a while.":"رسائل كثيرة جدًا. يرجى الانتظار قليلًا.","Invalid login credentials":"بيانات الدخول غير صحيحة","User already registered":"المستخدم مسجل بالفعل","Email not confirmed":"لم يتم تأكيد البريد الإلكتروني","Withdrawals":"السحوبات","Deposits":"الإيداعات","History":"السجل","No withdrawals yet.":"لا توجد سحوبات بعد.","No deposits yet.":"لا توجد إيداعات بعد.","Confirm email":"تأكيد البريد الإلكتروني","Confirm password":"تأكيد كلمة المرور","Show password":"إظهار كلمة المرور","Hide password":"إخفاء كلمة المرور","Emails do not match":"البريدان غير متطابقين","Passwords do not match":"كلمتا المرور غير متطابقتين","Enter a valid email":"أدخل بريدًا إلكترونيًا صحيحًا","Withdraw to":"السحب إلى","Close":"إغلاق","Skip":"تخطي","Language":"اللغة","Notifications":"الإشعارات","Help and support":"المساعدة والدعم","Invite friends":"ادعُ الأصدقاء","Join now":"انضم الآن","Something went wrong.":"حدث خطأ ما.","Could not load your account.":"تعذر تحميل حسابك.","Forgot password?":"نسيت كلمة المرور؟","Lucky Draw":"السحب المحظوظ","Try again":"حاول مرة أخرى","Open draws":"السحوبات المفتوحة","Past winners":"الفائزون السابقون","Your points:":"نقاطك:","Join":"انضم","Joined ✔":"تم الانضمام ✔","Joined ✔ Good luck 🍀":"تم الانضمام ✔ حظًا سعيدًا 🍀","View all draws":"عرض كل السحوبات","Entries closed":"أُغلق التسجيل","Winner coming soon":"سيُعلن الفائز قريبًا","Free entry":"دخول مجاني","Next draw coming soon ✨":"السحب القادم قريبًا ✨","No draws right now. Check back soon!":"لا توجد سحوبات الآن. عد قريبًا!","No winners yet.":"لا يوجد فائزون بعد.","🎉 Congratulations! You won a lucky draw.":"🎉 تهانينا! لقد ربحت السحب المحظوظ.","Change password":"تغيير كلمة المرور","Current password":"كلمة المرور الحالية","New password":"كلمة المرور الجديدة","Confirm new password":"تأكيد كلمة المرور الجديدة","Update password":"تحديث كلمة المرور","Password updated":"تم تحديث كلمة المرور","Reset password":"إعادة تعيين كلمة المرور","Send code":"إرسال الرمز","Change email":"تغيير البريد الإلكتروني","Enter the code":"أدخل الرمز","Resend code":"إعادة إرسال الرمز","Password changed ✅":"تم تغيير كلمة المرور ✅","Continue with Google":"المتابعة عبر Google","Close task & refund":"إغلاق المهمة واسترداد المبلغ","Close this task?":"إغلاق هذه المهمة؟","Close & refund":"إغلاق واسترداد","Invite friends 🤝":"ادعُ الأصدقاء 🤝","Congratulations!":"تهانينا!","You won the Lucky Draw":"لقد ربحت السحب المحظوظ","Awesome! 🎉":"رائع! 🎉","Join this draw?":"الانضمام إلى هذا السحب؟","You joined the draw. Good luck! 🍀":"لقد انضممت إلى السحب. حظًا سعيدًا! 🍀","You receive":"ستحصل على","Fee":"الرسوم","No fee":"بدون رسوم","Choose an amount":"اختر مبلغًا","Confirm withdrawal":"تأكيد السحب","Confirm & send":"تأكيد وإرسال","View all":"عرض الكل","Withdrawals & deposits":"السحوبات والإيداعات","In review":"قيد المراجعة","Completed":"مكتملة","available":"متاحة","Website":"الموقع","Users":"المستخدمون","Website tasks":"مهام الموقع","Users' tasks":"مهام المستخدمين","About and contact":"من نحن والتواصل","Terms & Conditions":"الشروط والأحكام","About CrownEarn":"عن CrownEarn","Contact us":"تواصل معنا","Your safety":"أمانك","CrownEarn is a task platform. Complete simple tasks such as app installs, sign-ups and surveys, earn points, and withdraw to JazzCash or Easypaisa after review.":"CrownEarn منصة مهام. أنجز مهام بسيطة مثل تثبيت التطبيقات والتسجيل والاستبيانات، واربح نقاطًا، واسحبها إلى JazzCash أو Easypaisa بعد المراجعة.","Create a free account.":"أنشئ حسابًا مجانيًا.","Pick a task, do it, and send a screenshot as proof.":"اختر مهمة، أنجزها، وأرسل لقطة شاشة كإثبات.","A person checks your proof and your points are added.":"يراجع شخص إثباتك وتُضاف نقاطك.","Withdraw your earnings to JazzCash or Easypaisa.":"اسحب أرباحك إلى JazzCash أو Easypaisa.","We never ask for your password, card details or PIN.":"لا نطلب منك أبدًا كلمة المرور أو بيانات البطاقة أو الرقم السري.","One person, one account.":"شخص واحد، حساب واحد.","Proofs and messages are private.":"الإثباتات والرسائل خاصة.","Contact details will be added soon. After you log in, use the Customer Service chat.":"ستُضاف بيانات التواصل قريبًا. بعد تسجيل الدخول استخدم محادثة خدمة العملاء."},"p":{"0":"مرحبًا، $1 👋","2":"سلسلة $1 يوم 🔥","3":"احصل على المكافأة اليومية +$1","4":"$1 نقطة · PKR $2","5":"$1 متاحة · تتم مراجعة كل إثبات","9":"اربح $1 نقطة أخرى للسحب","10":"PKR $1","11":"+PKR $1","12":"$1 نقطة","13":"✅ تم دفع PKR $1 عبر $2","14":"رقم المعاملة: $1","17":"أصدقاؤك ($1)","21":"$1 (أنت)","23":"PKR $1 لكل مهمة · $2 أشخاص · $3","24":"$1 / $2 مكتملة","28":"الحد الأدنى للإيداع PKR $1","29":"الحد الأدنى للسحب $1 نقطة","30":"عرض المزيد ($1)","31":"🏆 $1 نقطة · PKR $2","32":"🏆 $1 نقطة","33":"≈ PKR $1","34":"الدخول: $1 نقطة","35":"انضم $1","36":"ينتهي: $1","37":"+$1 نقطة","38":"🎉 فاز $1 بـ $2 نقطة","7":"$1 مهمة منجزة · $2 سحب","8":"$1 نقطة · $2 نقطة = PKR 1"}},"id":{"n":"Bahasa Indonesia","d":{"Home":"Beranda","Tasks":"Tugas","Add Task":"Tambah Tugas","Referral":"Referral","Wallet":"Dompet","How much will you earn today?":"Berapa yang akan kamu hasilkan hari ini?","Your earnings":"Penghasilanmu","CrownEarn says: Wow! You can withdraw now":"CrownEarn berkata: Wow! Kamu sudah bisa menarik dana","Daily bonus":"Bonus harian","Come back tomorrow":"Kembali besok","Deposit":"Deposit","Add task":"Tambah tugas","Withdraw":"Tarik dana","Tasks for you":"Tugas untukmu","Open":"Buka","Under review":"Sedang ditinjau","See all tasks":"Lihat semua tugas","Submit proof":"Kirim bukti","Done ✔":"Selesai ✔","Rejected":"Ditolak","No tasks right now. Check back soon!":"Belum ada tugas. Cek lagi nanti!","All":"Semua","App install":"Instal aplikasi","Sign up":"Daftar","Survey":"Survei","Other":"Lainnya","No tasks in this category right now.":"Belum ada tugas di kategori ini.","My earnings (withdrawable)":"Penghasilanku (bisa ditarik)","Task credit (deposit)":"Kredit tugas (deposit)","Use it to give tasks to others":"Gunakan untuk memberi tugas ke orang lain","My requests":"Permintaanku","Pending":"Menunggu","Paid ✔":"Dibayar ✔","Approved ✔":"Disetujui ✔","My badges":"Lencanaku","Transactions":"Transaksi","Task reward":"Hadiah tugas","Withdrawal":"Penarikan","Log out":"Keluar","Open Admin Panel":"Buka Panel Admin","Terms and Privacy":"Syarat dan Privasi","No transactions yet.":"Belum ada transaksi.","Invite friends. Earn commission whenever they earn.":"Undang teman. Dapatkan komisi setiap kali mereka menghasilkan.","Your commission":"Komisimu","Friends":"Teman","Active":"Aktif","Your link":"Tautanmu","Copy link":"Salin tautan","Your code:":"Kodemu:","How it works":"Cara kerjanya","Customer Service":"Layanan Pelanggan","Support hours":"Jam dukungan","General":"Umum","Task":"Tugas","Message":"Pesan","Today":"Hari ini","Yesterday":"Kemarin","Missions":"Misi","Top earners this week":"Penghasil teratas minggu ini","Recent payouts":"Pembayaran terbaru","Announcement":"Pengumuman","Add your task":"Tambahkan tugasmu","Task type":"Jenis tugas","Task title":"Judul tugas","Link":"Tautan","Price per task (PKR)":"Harga per tugas (PKR)","Number of people":"Jumlah orang","Total cost:":"Total biaya:","Create task":"Buat tugas","Approve":"Setujui","Reject":"Tolak","My tasks":"Tugasku","Terms of use":"Ketentuan penggunaan","Privacy":"Privasi","Back":"Kembali","Complete tasks. Earn rewards. Withdraw to PKR.":"Selesaikan tugas. Dapatkan hadiah. Tarik ke PKR.","Email":"Email","Password":"Kata sandi","Log in":"Masuk","New here?":"Baru di sini?","Create account":"Buat akun","Your name":"Namamu","Referral code (optional)":"Kode referral (opsional)","Already have an account?":"Sudah punya akun?","Name":"Nama","Optional":"Opsional","Account number":"Nomor akun","Send request":"Kirim permintaan","Screenshot":"Tangkapan layar","Send proof":"Kirim bukti","Awesome!":"Keren!","Uploading…":"Mengunggah…","Make a deposit":"Lakukan deposit","Amount (PKR)":"Jumlah (PKR)","Transaction ID":"ID transaksi","Cancel":"Batal","Request sent":"Permintaan terkirim","Task submitted":"Tugas terkirim","Daily bonus claimed":"Bonus harian diterima","Link copied":"Tautan disalin","Proof sent. Points arrive after review.":"Bukti terkirim. Poin masuk setelah ditinjau.","Request sent. Waiting for approval.":"Permintaan terkirim. Menunggu persetujuan.","Enter a task title":"Masukkan judul tugas","Enter a valid link starting with https://":"Masukkan tautan valid yang diawali https://","Not enough credit. Please deposit first.":"Kredit tidak cukup. Silakan deposit dulu.","Enter a valid number, like 03001234567":"Masukkan nomor valid, seperti 03001234567","Enter the transaction ID":"Masukkan ID transaksi","Login required":"Harus masuk dulu","Not enough credit":"Kredit tidak cukup","Not enough points":"Poin tidak cukup","Invalid account number":"Nomor akun tidak valid","Task not available":"Tugas tidak tersedia","You cannot do your own task":"Kamu tidak bisa mengerjakan tugasmu sendiri","Task is full":"Tugas sudah penuh","This account is blocked. Please contact support in Help.":"Akun ini diblokir. Silakan hubungi dukungan di Bantuan.","Too many messages. Please wait a while.":"Terlalu banyak pesan. Mohon tunggu sebentar.","Invalid login credentials":"Data login tidak valid","User already registered":"Pengguna sudah terdaftar","Email not confirmed":"Email belum dikonfirmasi","Withdrawals":"Penarikan","Deposits":"Deposit","History":"Riwayat","No withdrawals yet.":"Belum ada penarikan.","No deposits yet.":"Belum ada deposit.","Confirm email":"Konfirmasi email","Confirm password":"Konfirmasi kata sandi","Show password":"Tampilkan kata sandi","Hide password":"Sembunyikan kata sandi","Emails do not match":"Email tidak cocok","Passwords do not match":"Kata sandi tidak cocok","Enter a valid email":"Masukkan email yang valid","Withdraw to":"Tarik ke","Close":"Tutup","Skip":"Lewati","Language":"Bahasa","Notifications":"Notifikasi","Help and support":"Bantuan dan dukungan","Invite friends":"Undang teman","Join now":"Gabung sekarang","Something went wrong.":"Terjadi kesalahan.","Could not load your account.":"Tidak dapat memuat akunmu.","Forgot password?":"Lupa kata sandi?","Lucky Draw":"Undian Beruntung","Try again":"Coba lagi","Open draws":"Undian terbuka","Past winners":"Pemenang sebelumnya","Your points:":"Poinmu:","Join":"Ikut","Joined ✔":"Sudah ikut ✔","Joined ✔ Good luck 🍀":"Sudah ikut ✔ Semoga beruntung 🍀","View all draws":"Lihat semua undian","Entries closed":"Pendaftaran ditutup","Winner coming soon":"Pemenang segera diumumkan","Free entry":"Gratis ikut","Next draw coming soon ✨":"Undian berikutnya segera hadir ✨","No draws right now. Check back soon!":"Belum ada undian. Cek lagi nanti!","No winners yet.":"Belum ada pemenang.","🎉 Congratulations! You won a lucky draw.":"🎉 Selamat! Kamu memenangkan undian beruntung.","Change password":"Ubah kata sandi","Current password":"Kata sandi saat ini","New password":"Kata sandi baru","Confirm new password":"Konfirmasi kata sandi baru","Update password":"Perbarui kata sandi","Password updated":"Kata sandi diperbarui","Reset password":"Atur ulang kata sandi","Send code":"Kirim kode","Change email":"Ubah email","Enter the code":"Masukkan kode","Resend code":"Kirim ulang kode","Password changed ✅":"Kata sandi diubah ✅","Continue with Google":"Lanjutkan dengan Google","Close task & refund":"Tutup tugas dan kembalikan dana","Close this task?":"Tutup tugas ini?","Close & refund":"Tutup dan kembalikan dana","Invite friends 🤝":"Undang teman 🤝","Congratulations!":"Selamat!","You won the Lucky Draw":"Kamu memenangkan Undian Beruntung","Awesome! 🎉":"Keren! 🎉","Join this draw?":"Ikut undian ini?","You joined the draw. Good luck! 🍀":"Kamu sudah ikut undian. Semoga beruntung! 🍀","You receive":"Kamu menerima","Fee":"Biaya","No fee":"Tanpa biaya","Choose an amount":"Pilih jumlah","Confirm withdrawal":"Konfirmasi penarikan","Confirm & send":"Konfirmasi dan kirim","View all":"Lihat semua","Withdrawals & deposits":"Penarikan dan deposit","In review":"Sedang ditinjau","Completed":"Selesai","available":"tersedia","Website":"Situs web","Users":"Pengguna","Website tasks":"Tugas situs web","Users' tasks":"Tugas pengguna","About and contact":"Tentang dan kontak","Terms & Conditions":"Syarat dan Ketentuan","About CrownEarn":"Tentang CrownEarn","Contact us":"Hubungi kami","Your safety":"Keamananmu","CrownEarn is a task platform. Complete simple tasks such as app installs, sign-ups and surveys, earn points, and withdraw to JazzCash or Easypaisa after review.":"CrownEarn adalah platform tugas. Selesaikan tugas mudah seperti instal aplikasi, pendaftaran, dan survei, dapatkan poin, lalu tarik ke JazzCash atau Easypaisa setelah ditinjau.","Create a free account.":"Buat akun gratis.","Pick a task, do it, and send a screenshot as proof.":"Pilih tugas, kerjakan, lalu kirim tangkapan layar sebagai bukti.","A person checks your proof and your points are added.":"Seseorang memeriksa buktimu dan poinmu ditambahkan.","Withdraw your earnings to JazzCash or Easypaisa.":"Tarik penghasilanmu ke JazzCash atau Easypaisa.","We never ask for your password, card details or PIN.":"Kami tidak pernah meminta kata sandi, detail kartu, atau PIN-mu.","One person, one account.":"Satu orang, satu akun.","Proofs and messages are private.":"Bukti dan pesan bersifat pribadi.","Contact details will be added soon. After you log in, use the Customer Service chat.":"Detail kontak akan segera ditambahkan. Setelah masuk, gunakan chat Layanan Pelanggan."},"p":{"0":"Halo, $1 👋","2":"Rutin $1 hari 🔥","3":"Ambil bonus harian +$1","4":"$1 poin · PKR $2","5":"$1 tersedia · setiap bukti ditinjau","9":"Dapatkan $1 poin lagi untuk menarik dana","10":"PKR $1","11":"+PKR $1","12":"$1 poin","13":"✅ PKR $1 dibayar lewat $2","14":"ID transaksi: $1","17":"Temanmu ($1)","21":"$1 (kamu)","23":"PKR $1 per tugas · $2 orang · $3","24":"$1 / $2 selesai","28":"Deposit minimum PKR $1","29":"Penarikan minimum $1 poin","30":"Tampilkan lebih banyak ($1)","31":"🏆 $1 poin · PKR $2","32":"🏆 $1 poin","33":"≈ PKR $1","34":"Biaya ikut: $1 poin","35":"$1 ikut","36":"Berakhir: $1","37":"+$1 poin","38":"🎉 $1 menang $2 poin","7":"$1 tugas selesai · $2 penarikan","8":"$1 poin · $2 poin = PKR 1"}},"tr":{"n":"Türkçe","d":{"Home":"Ana sayfa","Tasks":"Görevler","Add Task":"Görev ekle","Referral":"Davet","Wallet":"Cüzdan","How much will you earn today?":"Bugün ne kadar kazanacaksın?","Your earnings":"Kazancın","CrownEarn says: Wow! You can withdraw now":"CrownEarn diyor ki: Harika! Artık para çekebilirsin","Daily bonus":"Günlük bonus","Come back tomorrow":"Yarın tekrar gel","Deposit":"Para yatır","Add task":"Görev ekle","Withdraw":"Para çek","Tasks for you":"Senin için görevler","Open":"Aç","Under review":"İncelemede","See all tasks":"Tüm görevleri gör","Submit proof":"Kanıt gönder","Done ✔":"Tamam ✔","Rejected":"Reddedildi","No tasks right now. Check back soon!":"Şu an görev yok. Yakında tekrar bak!","All":"Tümü","App install":"Uygulama yükleme","Sign up":"Kayıt ol","Survey":"Anket","Other":"Diğer","No tasks in this category right now.":"Bu kategoride şu an görev yok.","My earnings (withdrawable)":"Kazancım (çekilebilir)","Task credit (deposit)":"Görev kredisi (yatırılan)","Use it to give tasks to others":"Başkalarına görev vermek için kullan","My requests":"Taleplerim","Pending":"Beklemede","Paid ✔":"Ödendi ✔","Approved ✔":"Onaylandı ✔","My badges":"Rozetlerim","Transactions":"İşlemler","Task reward":"Görev ödülü","Withdrawal":"Para çekme","Log out":"Çıkış yap","Open Admin Panel":"Yönetici panelini aç","Terms and Privacy":"Şartlar ve Gizlilik","No transactions yet.":"Henüz işlem yok.","Invite friends. Earn commission whenever they earn.":"Arkadaşlarını davet et. Onlar kazandıkça sen komisyon kazan.","Your commission":"Komisyonun","Friends":"Arkadaşlar","Active":"Aktif","Your link":"Bağlantın","Copy link":"Bağlantıyı kopyala","Your code:":"Kodun:","How it works":"Nasıl çalışır","Customer Service":"Müşteri Hizmetleri","Support hours":"Destek saatleri","General":"Genel","Task":"Görev","Message":"Mesaj","Today":"Bugün","Yesterday":"Dün","Missions":"Görevler","Top earners this week":"Bu haftanın en çok kazananları","Recent payouts":"Son ödemeler","Announcement":"Duyuru","Add your task":"Görevini ekle","Task type":"Görev türü","Task title":"Görev başlığı","Link":"Bağlantı","Price per task (PKR)":"Görev başına fiyat (PKR)","Number of people":"Kişi sayısı","Total cost:":"Toplam maliyet:","Create task":"Görev oluştur","Approve":"Onayla","Reject":"Reddet","My tasks":"Görevlerim","Terms of use":"Kullanım şartları","Privacy":"Gizlilik","Back":"Geri","Complete tasks. Earn rewards. Withdraw to PKR.":"Görev yap. Ödül kazan. PKR olarak çek.","Email":"E-posta","Password":"Şifre","Log in":"Giriş yap","New here?":"Burada yeni misin?","Create account":"Hesap oluştur","Your name":"Adın","Referral code (optional)":"Davet kodu (isteğe bağlı)","Already have an account?":"Zaten hesabın var mı?","Name":"Ad","Optional":"İsteğe bağlı","Account number":"Hesap numarası","Send request":"Talep gönder","Screenshot":"Ekran görüntüsü","Send proof":"Kanıt gönder","Awesome!":"Harika!","Uploading…":"Yükleniyor…","Make a deposit":"Para yatır","Amount (PKR)":"Tutar (PKR)","Transaction ID":"İşlem kimliği","Cancel":"İptal","Request sent":"Talep gönderildi","Task submitted":"Görev gönderildi","Daily bonus claimed":"Günlük bonus alındı","Link copied":"Bağlantı kopyalandı","Proof sent. Points arrive after review.":"Kanıt gönderildi. Puanlar inceleme sonrası gelir.","Request sent. Waiting for approval.":"Talep gönderildi. Onay bekleniyor.","Enter a task title":"Bir görev başlığı gir","Enter a valid link starting with https://":"https:// ile başlayan geçerli bir bağlantı gir","Not enough credit. Please deposit first.":"Kredi yetersiz. Önce para yatır.","Enter a valid number, like 03001234567":"Geçerli bir numara gir, örneğin 03001234567","Enter the transaction ID":"İşlem kimliğini gir","Login required":"Giriş yapmalısın","Not enough credit":"Kredi yetersiz","Not enough points":"Puan yetersiz","Invalid account number":"Hesap numarası geçersiz","Task not available":"Görev kullanılamıyor","You cannot do your own task":"Kendi görevini yapamazsın","Task is full":"Görev dolu","This account is blocked. Please contact support in Help.":"Bu hesap engellendi. Lütfen Yardım bölümünden destekle iletişime geç.","Too many messages. Please wait a while.":"Çok fazla mesaj. Lütfen biraz bekle.","Invalid login credentials":"Giriş bilgileri geçersiz","User already registered":"Kullanıcı zaten kayıtlı","Email not confirmed":"E-posta onaylanmadı","Withdrawals":"Para çekme","Deposits":"Para yatırma","History":"Geçmiş","No withdrawals yet.":"Henüz para çekme yok.","No deposits yet.":"Henüz para yatırma yok.","Confirm email":"E-postayı onayla","Confirm password":"Şifreyi onayla","Show password":"Şifreyi göster","Hide password":"Şifreyi gizle","Emails do not match":"E-postalar eşleşmiyor","Passwords do not match":"Şifreler eşleşmiyor","Enter a valid email":"Geçerli bir e-posta gir","Withdraw to":"Şuraya çek","Close":"Kapat","Skip":"Atla","Language":"Dil","Notifications":"Bildirimler","Help and support":"Yardım ve destek","Invite friends":"Arkadaşlarını davet et","Join now":"Hemen katıl","Something went wrong.":"Bir şeyler ters gitti.","Could not load your account.":"Hesabın yüklenemedi.","Forgot password?":"Şifreni mi unuttun?","Lucky Draw":"Şans Çekilişi","Try again":"Tekrar dene","Open draws":"Açık çekilişler","Past winners":"Geçmiş kazananlar","Your points:":"Puanların:","Join":"Katıl","Joined ✔":"Katıldın ✔","Joined ✔ Good luck 🍀":"Katıldın ✔ Bol şans 🍀","View all draws":"Tüm çekilişleri gör","Entries closed":"Katılım kapandı","Winner coming soon":"Kazanan yakında açıklanacak","Free entry":"Ücretsiz katılım","Next draw coming soon ✨":"Sonraki çekiliş yakında ✨","No draws right now. Check back soon!":"Şu an çekiliş yok. Yakında tekrar bak!","No winners yet.":"Henüz kazanan yok.","🎉 Congratulations! You won a lucky draw.":"🎉 Tebrikler! Şans çekilişini kazandın.","Change password":"Şifreyi değiştir","Current password":"Mevcut şifre","New password":"Yeni şifre","Confirm new password":"Yeni şifreyi onayla","Update password":"Şifreyi güncelle","Password updated":"Şifre güncellendi","Reset password":"Şifreyi sıfırla","Send code":"Kod gönder","Change email":"E-postayı değiştir","Enter the code":"Kodu gir","Resend code":"Kodu yeniden gönder","Password changed ✅":"Şifre değiştirildi ✅","Continue with Google":"Google ile devam et","Close task & refund":"Görevi kapat ve iade al","Close this task?":"Bu görev kapatılsın mı?","Close & refund":"Kapat ve iade al","Invite friends 🤝":"Arkadaşlarını davet et 🤝","Congratulations!":"Tebrikler!","You won the Lucky Draw":"Şans Çekilişini kazandın","Awesome! 🎉":"Harika! 🎉","Join this draw?":"Bu çekilişe katılınsın mı?","You joined the draw. Good luck! 🍀":"Çekilişe katıldın. Bol şans! 🍀","You receive":"Alacağın tutar","Fee":"Ücret","No fee":"Ücret yok","Choose an amount":"Bir tutar seç","Confirm withdrawal":"Para çekmeyi onayla","Confirm & send":"Onayla ve gönder","View all":"Tümünü gör","Withdrawals & deposits":"Para çekme ve yatırma","In review":"İncelemede","Completed":"Tamamlandı","available":"mevcut","Website":"Web sitesi","Users":"Kullanıcılar","Website tasks":"Web sitesi görevleri","Users' tasks":"Kullanıcı görevleri","About and contact":"Hakkımızda ve iletişim","Terms & Conditions":"Şartlar ve Koşullar","About CrownEarn":"CrownEarn hakkında","Contact us":"Bize ulaşın","Your safety":"Güvenliğin","CrownEarn is a task platform. Complete simple tasks such as app installs, sign-ups and surveys, earn points, and withdraw to JazzCash or Easypaisa after review.":"CrownEarn bir görev platformudur. Uygulama yükleme, kayıt ve anket gibi basit görevleri yap, puan kazan ve incelemeden sonra JazzCash veya Easypaisa'ya çek.","Create a free account.":"Ücretsiz hesap oluştur.","Pick a task, do it, and send a screenshot as proof.":"Bir görev seç, yap ve kanıt olarak ekran görüntüsü gönder.","A person checks your proof and your points are added.":"Bir kişi kanıtını kontrol eder ve puanların eklenir.","Withdraw your earnings to JazzCash or Easypaisa.":"Kazancını JazzCash veya Easypaisa'ya çek.","We never ask for your password, card details or PIN.":"Senden asla şifre, kart bilgisi veya PIN istemeyiz.","One person, one account.":"Bir kişi, bir hesap.","Proofs and messages are private.":"Kanıtlar ve mesajlar gizlidir.","Contact details will be added soon. After you log in, use the Customer Service chat.":"İletişim bilgileri yakında eklenecek. Giriş yaptıktan sonra Müşteri Hizmetleri sohbetini kullan."},"p":{"0":"Merhaba, $1 👋","2":"$1 günlük seri 🔥","3":"Günlük bonusu al +$1","4":"$1 puan · PKR $2","5":"$1 mevcut · her kanıt incelenir","9":"Para çekmek için $1 puan daha kazan","10":"PKR $1","11":"+PKR $1","12":"$1 puan","13":"✅ PKR $1 ödendi, $2 ile","14":"İşlem kimliği: $1","17":"Arkadaşların ($1)","21":"$1 (sen)","23":"Görev başına PKR $1 · $2 kişi · $3","24":"$1 / $2 tamamlandı","28":"Minimum yatırma PKR $1","29":"Minimum çekim $1 puan","30":"Daha fazla göster ($1)","31":"🏆 $1 puan · PKR $2","32":"🏆 $1 puan","33":"≈ PKR $1","34":"Katılım: $1 puan","35":"$1 katıldı","36":"Bitiş: $1","37":"+$1 puan","38":"🎉 $1 kişi $2 puan kazandı","7":"$1 görev tamamlandı · $2 çekim","8":"$1 puan · $2 puan = PKR 1"}},"es":{"n":"Español","d":{"Home":"Inicio","Tasks":"Tareas","Add Task":"Añadir tarea","Referral":"Referidos","Wallet":"Cartera","How much will you earn today?":"¿Cuánto ganarás hoy?","Your earnings":"Tus ganancias","CrownEarn says: Wow! You can withdraw now":"CrownEarn dice: ¡Genial! Ya puedes retirar","Daily bonus":"Bonus diario","Come back tomorrow":"Vuelve mañana","Deposit":"Depositar","Add task":"Añadir tarea","Withdraw":"Retirar","Tasks for you":"Tareas para ti","Open":"Abrir","Under review":"En revisión","See all tasks":"Ver todas las tareas","Submit proof":"Enviar prueba","Done ✔":"Hecho ✔","Rejected":"Rechazada","No tasks right now. Check back soon!":"No hay tareas ahora. ¡Vuelve pronto!","All":"Todas","App install":"Instalar app","Sign up":"Registro","Survey":"Encuesta","Other":"Otras","No tasks in this category right now.":"No hay tareas en esta categoría ahora.","My earnings (withdrawable)":"Mis ganancias (retirables)","Task credit (deposit)":"Crédito de tareas (depósito)","Use it to give tasks to others":"Úsalo para dar tareas a otros","My requests":"Mis solicitudes","Pending":"Pendiente","Paid ✔":"Pagado ✔","Approved ✔":"Aprobado ✔","My badges":"Mis insignias","Transactions":"Movimientos","Task reward":"Recompensa de tarea","Withdrawal":"Retiro","Log out":"Cerrar sesión","Open Admin Panel":"Abrir panel de administración","Terms and Privacy":"Términos y privacidad","No transactions yet.":"Aún no hay movimientos.","Invite friends. Earn commission whenever they earn.":"Invita a tus amigos. Gana comisión cada vez que ellos ganen.","Your commission":"Tu comisión","Friends":"Amigos","Active":"Activo","Your link":"Tu enlace","Copy link":"Copiar enlace","Your code:":"Tu código:","How it works":"Cómo funciona","Customer Service":"Atención al cliente","Support hours":"Horario de soporte","General":"General","Task":"Tarea","Message":"Mensaje","Today":"Hoy","Yesterday":"Ayer","Missions":"Misiones","Top earners this week":"Mejores ganadores de la semana","Recent payouts":"Pagos recientes","Announcement":"Anuncio","Add your task":"Añade tu tarea","Task type":"Tipo de tarea","Task title":"Título de la tarea","Link":"Enlace","Price per task (PKR)":"Precio por tarea (PKR)","Number of people":"Número de personas","Total cost:":"Costo total:","Create task":"Crear tarea","Approve":"Aprobar","Reject":"Rechazar","My tasks":"Mis tareas","Terms of use":"Términos de uso","Privacy":"Privacidad","Back":"Atrás","Complete tasks. Earn rewards. Withdraw to PKR.":"Haz tareas. Gana recompensas. Retira en PKR.","Email":"Correo electrónico","Password":"Contraseña","Log in":"Iniciar sesión","New here?":"¿Eres nuevo?","Create account":"Crear cuenta","Your name":"Tu nombre","Referral code (optional)":"Código de referido (opcional)","Already have an account?":"¿Ya tienes una cuenta?","Name":"Nombre","Optional":"Opcional","Account number":"Número de cuenta","Send request":"Enviar solicitud","Screenshot":"Captura de pantalla","Send proof":"Enviar prueba","Awesome!":"¡Genial!","Uploading…":"Subiendo…","Make a deposit":"Hacer un depósito","Amount (PKR)":"Monto (PKR)","Transaction ID":"ID de transacción","Cancel":"Cancelar","Request sent":"Solicitud enviada","Task submitted":"Tarea enviada","Daily bonus claimed":"Bonus diario recibido","Link copied":"Enlace copiado","Proof sent. Points arrive after review.":"Prueba enviada. Los puntos llegan tras la revisión.","Request sent. Waiting for approval.":"Solicitud enviada. Esperando aprobación.","Enter a task title":"Escribe un título para la tarea","Enter a valid link starting with https://":"Escribe un enlace válido que empiece con https://","Not enough credit. Please deposit first.":"Crédito insuficiente. Deposita primero.","Enter a valid number, like 03001234567":"Escribe un número válido, como 03001234567","Enter the transaction ID":"Escribe el ID de transacción","Login required":"Debes iniciar sesión","Not enough credit":"Crédito insuficiente","Not enough points":"Puntos insuficientes","Invalid account number":"Número de cuenta no válido","Task not available":"Tarea no disponible","You cannot do your own task":"No puedes hacer tu propia tarea","Task is full":"La tarea está llena","This account is blocked. Please contact support in Help.":"Esta cuenta está bloqueada. Contacta con soporte desde Ayuda.","Too many messages. Please wait a while.":"Demasiados mensajes. Espera un momento.","Invalid login credentials":"Credenciales de acceso no válidas","User already registered":"El usuario ya está registrado","Email not confirmed":"Correo no confirmado","Withdrawals":"Retiros","Deposits":"Depósitos","History":"Historial","No withdrawals yet.":"Aún no hay retiros.","No deposits yet.":"Aún no hay depósitos.","Confirm email":"Confirmar correo","Confirm password":"Confirmar contraseña","Show password":"Mostrar contraseña","Hide password":"Ocultar contraseña","Emails do not match":"Los correos no coinciden","Passwords do not match":"Las contraseñas no coinciden","Enter a valid email":"Escribe un correo válido","Withdraw to":"Retirar a","Close":"Cerrar","Skip":"Omitir","Language":"Idioma","Notifications":"Notificaciones","Help and support":"Ayuda y soporte","Invite friends":"Invitar amigos","Join now":"Únete ahora","Something went wrong.":"Algo salió mal.","Could not load your account.":"No se pudo cargar tu cuenta.","Forgot password?":"¿Olvidaste tu contraseña?","Lucky Draw":"Sorteo de la suerte","Try again":"Reintentar","Open draws":"Sorteos abiertos","Past winners":"Ganadores anteriores","Your points:":"Tus puntos:","Join":"Participar","Joined ✔":"Participas ✔","Joined ✔ Good luck 🍀":"Participas ✔ Buena suerte 🍀","View all draws":"Ver todos los sorteos","Entries closed":"Inscripción cerrada","Winner coming soon":"El ganador se anunciará pronto","Free entry":"Entrada gratis","Next draw coming soon ✨":"Próximo sorteo pronto ✨","No draws right now. Check back soon!":"No hay sorteos ahora. ¡Vuelve pronto!","No winners yet.":"Aún no hay ganadores.","🎉 Congratulations! You won a lucky draw.":"🎉 ¡Felicidades! Ganaste un sorteo.","Change password":"Cambiar contraseña","Current password":"Contraseña actual","New password":"Nueva contraseña","Confirm new password":"Confirmar nueva contraseña","Update password":"Actualizar contraseña","Password updated":"Contraseña actualizada","Reset password":"Restablecer contraseña","Send code":"Enviar código","Change email":"Cambiar correo","Enter the code":"Escribe el código","Resend code":"Reenviar código","Password changed ✅":"Contraseña cambiada ✅","Continue with Google":"Continuar con Google","Close task & refund":"Cerrar tarea y reembolsar","Close this task?":"¿Cerrar esta tarea?","Close & refund":"Cerrar y reembolsar","Invite friends 🤝":"Invitar amigos 🤝","Congratulations!":"¡Felicidades!","You won the Lucky Draw":"Ganaste el sorteo de la suerte","Awesome! 🎉":"¡Genial! 🎉","Join this draw?":"¿Participar en este sorteo?","You joined the draw. Good luck! 🍀":"Ya participas en el sorteo. ¡Buena suerte! 🍀","You receive":"Recibes","Fee":"Comisión","No fee":"Sin comisión","Choose an amount":"Elige un monto","Confirm withdrawal":"Confirmar retiro","Confirm & send":"Confirmar y enviar","View all":"Ver todo","Withdrawals & deposits":"Retiros y depósitos","In review":"En revisión","Completed":"Completadas","available":"disponibles","Website":"Sitio web","Users":"Usuarios","Website tasks":"Tareas del sitio","Users' tasks":"Tareas de usuarios","About and contact":"Acerca de y contacto","Terms & Conditions":"Términos y condiciones","About CrownEarn":"Acerca de CrownEarn","Contact us":"Contáctanos","Your safety":"Tu seguridad","CrownEarn is a task platform. Complete simple tasks such as app installs, sign-ups and surveys, earn points, and withdraw to JazzCash or Easypaisa after review.":"CrownEarn es una plataforma de tareas. Completa tareas simples como instalar apps, registros y encuestas, gana puntos y retira a JazzCash o Easypaisa tras la revisión.","Create a free account.":"Crea una cuenta gratis.","Pick a task, do it, and send a screenshot as proof.":"Elige una tarea, hazla y envía una captura como prueba.","A person checks your proof and your points are added.":"Una persona revisa tu prueba y se añaden tus puntos.","Withdraw your earnings to JazzCash or Easypaisa.":"Retira tus ganancias a JazzCash o Easypaisa.","We never ask for your password, card details or PIN.":"Nunca te pedimos tu contraseña, datos de tarjeta ni PIN.","One person, one account.":"Una persona, una cuenta.","Proofs and messages are private.":"Las pruebas y los mensajes son privados.","Contact details will be added soon. After you log in, use the Customer Service chat.":"Los datos de contacto se añadirán pronto. Tras iniciar sesión, usa el chat de Atención al cliente."},"p":{"0":"Hola, $1 👋","2":"Racha de $1 días 🔥","3":"Reclamar bonus diario +$1","4":"$1 pts · PKR $2","5":"$1 disponibles · cada prueba se revisa","9":"Gana $1 puntos más para retirar","10":"PKR $1","11":"+PKR $1","12":"$1 pts","13":"✅ PKR $1 pagados por $2","14":"ID de transacción: $1","17":"Tus amigos ($1)","21":"$1 (tú)","23":"PKR $1 por tarea · $2 personas · $3","24":"$1 / $2 hechas","28":"El depósito mínimo es PKR $1","29":"El retiro mínimo es $1 puntos","30":"Mostrar más ($1)","31":"🏆 $1 pts · PKR $2","32":"🏆 $1 pts","33":"≈ PKR $1","34":"Entrada: $1 pts","35":"$1 participan","36":"Termina: $1","37":"+$1 pts","38":"🎉 $1 ganó $2 pts","7":"$1 tareas hechas · $2 retiros","8":"$1 puntos · $2 puntos = PKR 1"}},"fr":{"n":"Français","d":{"Home":"Accueil","Tasks":"Tâches","Add Task":"Ajouter une tâche","Referral":"Parrainage","Wallet":"Portefeuille","How much will you earn today?":"Combien allez-vous gagner aujourd'hui ?","Your earnings":"Vos gains","CrownEarn says: Wow! You can withdraw now":"CrownEarn dit : Bravo ! Vous pouvez retirer","Daily bonus":"Bonus quotidien","Come back tomorrow":"Revenez demain","Deposit":"Dépôt","Add task":"Ajouter une tâche","Withdraw":"Retirer","Tasks for you":"Tâches pour vous","Open":"Ouvrir","Under review":"En cours de vérification","See all tasks":"Voir toutes les tâches","Submit proof":"Envoyer la preuve","Done ✔":"Terminé ✔","Rejected":"Refusée","No tasks right now. Check back soon!":"Aucune tâche pour le moment. Revenez bientôt !","All":"Toutes","App install":"Installation d'app","Sign up":"Inscription","Survey":"Sondage","Other":"Autre","No tasks in this category right now.":"Aucune tâche dans cette catégorie pour le moment.","My earnings (withdrawable)":"Mes gains (retirables)","Task credit (deposit)":"Crédit de tâches (dépôt)","Use it to give tasks to others":"À utiliser pour donner des tâches aux autres","My requests":"Mes demandes","Pending":"En attente","Paid ✔":"Payé ✔","Approved ✔":"Approuvé ✔","My badges":"Mes badges","Transactions":"Transactions","Task reward":"Récompense de tâche","Withdrawal":"Retrait","Log out":"Se déconnecter","Open Admin Panel":"Ouvrir le panneau d'administration","Terms and Privacy":"Conditions et confidentialité","No transactions yet.":"Aucune transaction pour le moment.","Invite friends. Earn commission whenever they earn.":"Invitez vos amis. Gagnez une commission chaque fois qu'ils gagnent.","Your commission":"Votre commission","Friends":"Amis","Active":"Actif","Your link":"Votre lien","Copy link":"Copier le lien","Your code:":"Votre code :","How it works":"Comment ça marche","Customer Service":"Service client","Support hours":"Horaires du support","General":"Général","Task":"Tâche","Message":"Message","Today":"Aujourd'hui","Yesterday":"Hier","Missions":"Missions","Top earners this week":"Meilleurs gagnants de la semaine","Recent payouts":"Derniers paiements","Announcement":"Annonce","Add your task":"Ajoutez votre tâche","Task type":"Type de tâche","Task title":"Titre de la tâche","Link":"Lien","Price per task (PKR)":"Prix par tâche (PKR)","Number of people":"Nombre de personnes","Total cost:":"Coût total :","Create task":"Créer la tâche","Approve":"Approuver","Reject":"Refuser","My tasks":"Mes tâches","Terms of use":"Conditions d'utilisation","Privacy":"Confidentialité","Back":"Retour","Complete tasks. Earn rewards. Withdraw to PKR.":"Faites des tâches. Gagnez des récompenses. Retirez en PKR.","Email":"E-mail","Password":"Mot de passe","Log in":"Se connecter","New here?":"Nouveau ici ?","Create account":"Créer un compte","Your name":"Votre nom","Referral code (optional)":"Code de parrainage (facultatif)","Already have an account?":"Vous avez déjà un compte ?","Name":"Nom","Optional":"Facultatif","Account number":"Numéro de compte","Send request":"Envoyer la demande","Screenshot":"Capture d'écran","Send proof":"Envoyer la preuve","Awesome!":"Génial !","Uploading…":"Envoi en cours…","Make a deposit":"Faire un dépôt","Amount (PKR)":"Montant (PKR)","Transaction ID":"ID de transaction","Cancel":"Annuler","Request sent":"Demande envoyée","Task submitted":"Tâche envoyée","Daily bonus claimed":"Bonus quotidien récupéré","Link copied":"Lien copié","Proof sent. Points arrive after review.":"Preuve envoyée. Les points arrivent après vérification.","Request sent. Waiting for approval.":"Demande envoyée. En attente d'approbation.","Enter a task title":"Saisissez un titre de tâche","Enter a valid link starting with https://":"Saisissez un lien valide commençant par https://","Not enough credit. Please deposit first.":"Crédit insuffisant. Faites d'abord un dépôt.","Enter a valid number, like 03001234567":"Saisissez un numéro valide, par exemple 03001234567","Enter the transaction ID":"Saisissez l'ID de transaction","Login required":"Connexion requise","Not enough credit":"Crédit insuffisant","Not enough points":"Points insuffisants","Invalid account number":"Numéro de compte invalide","Task not available":"Tâche indisponible","You cannot do your own task":"Vous ne pouvez pas faire votre propre tâche","Task is full":"La tâche est complète","This account is blocked. Please contact support in Help.":"Ce compte est bloqué. Contactez le support dans l'aide.","Too many messages. Please wait a while.":"Trop de messages. Veuillez patienter un instant.","Invalid login credentials":"Identifiants de connexion invalides","User already registered":"Utilisateur déjà inscrit","Email not confirmed":"E-mail non confirmé","Withdrawals":"Retraits","Deposits":"Dépôts","History":"Historique","No withdrawals yet.":"Aucun retrait pour le moment.","No deposits yet.":"Aucun dépôt pour le moment.","Confirm email":"Confirmer l'e-mail","Confirm password":"Confirmer le mot de passe","Show password":"Afficher le mot de passe","Hide password":"Masquer le mot de passe","Emails do not match":"Les e-mails ne correspondent pas","Passwords do not match":"Les mots de passe ne correspondent pas","Enter a valid email":"Saisissez un e-mail valide","Withdraw to":"Retirer vers","Close":"Fermer","Skip":"Passer","Language":"Langue","Notifications":"Notifications","Help and support":"Aide et support","Invite friends":"Inviter des amis","Join now":"Rejoindre","Something went wrong.":"Une erreur s'est produite.","Could not load your account.":"Impossible de charger votre compte.","Forgot password?":"Mot de passe oublié ?","Lucky Draw":"Tirage au sort","Try again":"Réessayer","Open draws":"Tirages ouverts","Past winners":"Gagnants précédents","Your points:":"Vos points :","Join":"Participer","Joined ✔":"Inscrit ✔","Joined ✔ Good luck 🍀":"Inscrit ✔ Bonne chance 🍀","View all draws":"Voir tous les tirages","Entries closed":"Inscriptions closes","Winner coming soon":"Le gagnant sera annoncé bientôt","Free entry":"Participation gratuite","Next draw coming soon ✨":"Prochain tirage bientôt ✨","No draws right now. Check back soon!":"Aucun tirage pour le moment. Revenez bientôt !","No winners yet.":"Aucun gagnant pour le moment.","🎉 Congratulations! You won a lucky draw.":"🎉 Félicitations ! Vous avez gagné un tirage au sort.","Change password":"Changer le mot de passe","Current password":"Mot de passe actuel","New password":"Nouveau mot de passe","Confirm new password":"Confirmer le nouveau mot de passe","Update password":"Mettre à jour le mot de passe","Password updated":"Mot de passe mis à jour","Reset password":"Réinitialiser le mot de passe","Send code":"Envoyer le code","Change email":"Changer l'e-mail","Enter the code":"Saisissez le code","Resend code":"Renvoyer le code","Password changed ✅":"Mot de passe modifié ✅","Continue with Google":"Continuer avec Google","Close task & refund":"Fermer la tâche et rembourser","Close this task?":"Fermer cette tâche ?","Close & refund":"Fermer et rembourser","Invite friends 🤝":"Inviter des amis 🤝","Congratulations!":"Félicitations !","You won the Lucky Draw":"Vous avez gagné le tirage au sort","Awesome! 🎉":"Génial ! 🎉","Join this draw?":"Participer à ce tirage ?","You joined the draw. Good luck! 🍀":"Vous participez au tirage. Bonne chance ! 🍀","You receive":"Vous recevez","Fee":"Frais","No fee":"Sans frais","Choose an amount":"Choisissez un montant","Confirm withdrawal":"Confirmer le retrait","Confirm & send":"Confirmer et envoyer","View all":"Tout voir","Withdrawals & deposits":"Retraits et dépôts","In review":"En cours de vérification","Completed":"Terminées","available":"disponibles","Website":"Site web","Users":"Utilisateurs","Website tasks":"Tâches du site","Users' tasks":"Tâches des utilisateurs","About and contact":"À propos et contact","Terms & Conditions":"Conditions générales","About CrownEarn":"À propos de CrownEarn","Contact us":"Nous contacter","Your safety":"Votre sécurité","CrownEarn is a task platform. Complete simple tasks such as app installs, sign-ups and surveys, earn points, and withdraw to JazzCash or Easypaisa after review.":"CrownEarn est une plateforme de tâches. Réalisez des tâches simples (installation d'apps, inscriptions, sondages), gagnez des points et retirez vers JazzCash ou Easypaisa après vérification.","Create a free account.":"Créez un compte gratuit.","Pick a task, do it, and send a screenshot as proof.":"Choisissez une tâche, réalisez-la et envoyez une capture d'écran comme preuve.","A person checks your proof and your points are added.":"Une personne vérifie votre preuve et vos points sont ajoutés.","Withdraw your earnings to JazzCash or Easypaisa.":"Retirez vos gains vers JazzCash ou Easypaisa.","We never ask for your password, card details or PIN.":"Nous ne demandons jamais votre mot de passe, vos données de carte ou votre code PIN.","One person, one account.":"Une personne, un compte.","Proofs and messages are private.":"Les preuves et les messages sont privés.","Contact details will be added soon. After you log in, use the Customer Service chat.":"Les coordonnées seront ajoutées bientôt. Après connexion, utilisez le chat du service client."},"p":{"0":"Bonjour, $1 👋","2":"Série de $1 jours 🔥","3":"Récupérer le bonus quotidien +$1","4":"$1 pts · PKR $2","5":"$1 disponibles · chaque preuve est vérifiée","7":"$1 tâches faites · $2 retraits","8":"$1 pts · $2 pts = PKR 1","9":"Gagnez encore $1 points pour retirer","10":"PKR $1","11":"+PKR $1","12":"$1 pts","13":"✅ PKR $1 payés via $2","14":"ID de transaction : $1","17":"Vos amis ($1)","21":"$1 (vous)","23":"PKR $1 par tâche · $2 personnes · $3","24":"$1 / $2 terminées","28":"Le dépôt minimum est de PKR $1","29":"Le retrait minimum est de $1 points","30":"Afficher plus ($1)","31":"🏆 $1 pts · PKR $2","32":"🏆 $1 pts","33":"≈ PKR $1","34":"Entrée : $1 pts","35":"$1 inscrits","36":"Fin : $1","37":"+$1 pts","38":"🎉 $1 a gagné $2 pts"}},"pt":{"n":"Português","d":{"Home":"Início","Tasks":"Tarefas","Add Task":"Adicionar tarefa","Referral":"Indicações","Wallet":"Carteira","How much will you earn today?":"Quanto você vai ganhar hoje?","Your earnings":"Seus ganhos","CrownEarn says: Wow! You can withdraw now":"CrownEarn diz: Uau! Você já pode sacar","Daily bonus":"Bônus diário","Come back tomorrow":"Volte amanhã","Deposit":"Depósito","Add task":"Adicionar tarefa","Withdraw":"Sacar","Tasks for you":"Tarefas para você","Open":"Abrir","Under review":"Em análise","See all tasks":"Ver todas as tarefas","Submit proof":"Enviar comprovante","Done ✔":"Concluída ✔","Rejected":"Rejeitada","No tasks right now. Check back soon!":"Nenhuma tarefa no momento. Volte em breve!","All":"Todas","App install":"Instalação de app","Sign up":"Cadastro","Survey":"Pesquisa","Other":"Outras","No tasks in this category right now.":"Nenhuma tarefa nesta categoria no momento.","My earnings (withdrawable)":"Meus ganhos (disponíveis para saque)","Task credit (deposit)":"Crédito de tarefas (depósito)","Use it to give tasks to others":"Use para dar tarefas a outras pessoas","My requests":"Minhas solicitações","Pending":"Pendente","Paid ✔":"Pago ✔","Approved ✔":"Aprovado ✔","My badges":"Minhas medalhas","Transactions":"Transações","Task reward":"Recompensa da tarefa","Withdrawal":"Saque","Log out":"Sair","Open Admin Panel":"Abrir painel de administração","Terms and Privacy":"Termos e privacidade","No transactions yet.":"Nenhuma transação ainda.","Invite friends. Earn commission whenever they earn.":"Convide amigos. Ganhe comissão sempre que eles ganharem.","Your commission":"Sua comissão","Friends":"Amigos","Active":"Ativo","Your link":"Seu link","Copy link":"Copiar link","Your code:":"Seu código:","How it works":"Como funciona","Customer Service":"Atendimento ao cliente","Support hours":"Horário do suporte","General":"Geral","Task":"Tarefa","Message":"Mensagem","Today":"Hoje","Yesterday":"Ontem","Missions":"Missões","Top earners this week":"Maiores ganhadores da semana","Recent payouts":"Pagamentos recentes","Announcement":"Aviso","Add your task":"Adicione sua tarefa","Task type":"Tipo de tarefa","Task title":"Título da tarefa","Link":"Link","Price per task (PKR)":"Preço por tarefa (PKR)","Number of people":"Número de pessoas","Total cost:":"Custo total:","Create task":"Criar tarefa","Approve":"Aprovar","Reject":"Rejeitar","My tasks":"Minhas tarefas","Terms of use":"Termos de uso","Privacy":"Privacidade","Back":"Voltar","Complete tasks. Earn rewards. Withdraw to PKR.":"Faça tarefas. Ganhe recompensas. Saque em PKR.","Email":"E-mail","Password":"Senha","Log in":"Entrar","New here?":"Novo por aqui?","Create account":"Criar conta","Your name":"Seu nome","Referral code (optional)":"Código de indicação (opcional)","Already have an account?":"Já tem uma conta?","Name":"Nome","Optional":"Opcional","Account number":"Número da conta","Send request":"Enviar solicitação","Screenshot":"Captura de tela","Send proof":"Enviar comprovante","Awesome!":"Incrível!","Uploading…":"Enviando…","Make a deposit":"Fazer um depósito","Amount (PKR)":"Valor (PKR)","Transaction ID":"ID da transação","Cancel":"Cancelar","Request sent":"Solicitação enviada","Task submitted":"Tarefa enviada","Daily bonus claimed":"Bônus diário recebido","Link copied":"Link copiado","Proof sent. Points arrive after review.":"Comprovante enviado. Os pontos chegam após a análise.","Request sent. Waiting for approval.":"Solicitação enviada. Aguardando aprovação.","Enter a task title":"Digite um título para a tarefa","Enter a valid link starting with https://":"Digite um link válido que comece com https://","Not enough credit. Please deposit first.":"Crédito insuficiente. Faça um depósito primeiro.","Enter a valid number, like 03001234567":"Digite um número válido, como 03001234567","Enter the transaction ID":"Digite o ID da transação","Login required":"É necessário entrar","Not enough credit":"Crédito insuficiente","Not enough points":"Pontos insuficientes","Invalid account number":"Número de conta inválido","Task not available":"Tarefa indisponível","You cannot do your own task":"Você não pode fazer a sua própria tarefa","Task is full":"A tarefa está cheia","This account is blocked. Please contact support in Help.":"Esta conta está bloqueada. Fale com o suporte em Ajuda.","Too many messages. Please wait a while.":"Mensagens demais. Aguarde um momento.","Invalid login credentials":"Credenciais de login inválidas","User already registered":"Usuário já cadastrado","Email not confirmed":"E-mail não confirmado","Withdrawals":"Saques","Deposits":"Depósitos","History":"Histórico","No withdrawals yet.":"Nenhum saque ainda.","No deposits yet.":"Nenhum depósito ainda.","Confirm email":"Confirmar e-mail","Confirm password":"Confirmar senha","Show password":"Mostrar senha","Hide password":"Ocultar senha","Emails do not match":"Os e-mails não coincidem","Passwords do not match":"As senhas não coincidem","Enter a valid email":"Digite um e-mail válido","Withdraw to":"Sacar para","Close":"Fechar","Skip":"Pular","Language":"Idioma","Notifications":"Notificações","Help and support":"Ajuda e suporte","Invite friends":"Convidar amigos","Join now":"Participe agora","Something went wrong.":"Algo deu errado.","Could not load your account.":"Não foi possível carregar sua conta.","Forgot password?":"Esqueceu a senha?","Lucky Draw":"Sorteio da Sorte","Try again":"Tentar de novo","Open draws":"Sorteios abertos","Past winners":"Vencedores anteriores","Your points:":"Seus pontos:","Join":"Participar","Joined ✔":"Participando ✔","Joined ✔ Good luck 🍀":"Participando ✔ Boa sorte 🍀","View all draws":"Ver todos os sorteios","Entries closed":"Inscrições encerradas","Winner coming soon":"Vencedor em breve","Free entry":"Participação grátis","Next draw coming soon ✨":"Próximo sorteio em breve ✨","No draws right now. Check back soon!":"Nenhum sorteio no momento. Volte em breve!","No winners yet.":"Nenhum vencedor ainda.","🎉 Congratulations! You won a lucky draw.":"🎉 Parabéns! Você ganhou um sorteio.","Change password":"Alterar senha","Current password":"Senha atual","New password":"Nova senha","Confirm new password":"Confirmar nova senha","Update password":"Atualizar senha","Password updated":"Senha atualizada","Reset password":"Redefinir senha","Send code":"Enviar código","Change email":"Alterar e-mail","Enter the code":"Digite o código","Resend code":"Reenviar código","Password changed ✅":"Senha alterada ✅","Continue with Google":"Continuar com o Google","Close task & refund":"Encerrar tarefa e reembolsar","Close this task?":"Encerrar esta tarefa?","Close & refund":"Encerrar e reembolsar","Invite friends 🤝":"Convidar amigos 🤝","Congratulations!":"Parabéns!","You won the Lucky Draw":"Você ganhou o Sorteio da Sorte","Awesome! 🎉":"Incrível! 🎉","Join this draw?":"Participar deste sorteio?","You joined the draw. Good luck! 🍀":"Você entrou no sorteio. Boa sorte! 🍀","You receive":"Você recebe","Fee":"Taxa","No fee":"Sem taxa","Choose an amount":"Escolha um valor","Confirm withdrawal":"Confirmar saque","Confirm & send":"Confirmar e enviar","View all":"Ver tudo","Withdrawals & deposits":"Saques e depósitos","In review":"Em análise","Completed":"Concluídas","available":"disponíveis","Website":"Site","Users":"Usuários","Website tasks":"Tarefas do site","Users' tasks":"Tarefas dos usuários","About and contact":"Sobre e contato","Terms & Conditions":"Termos e Condições","About CrownEarn":"Sobre a CrownEarn","Contact us":"Fale conosco","Your safety":"Sua segurança","CrownEarn is a task platform. Complete simple tasks such as app installs, sign-ups and surveys, earn points, and withdraw to JazzCash or Easypaisa after review.":"A CrownEarn é uma plataforma de tarefas. Faça tarefas simples, como instalar apps, cadastros e pesquisas, ganhe pontos e saque para JazzCash ou Easypaisa após a análise.","Create a free account.":"Crie uma conta grátis.","Pick a task, do it, and send a screenshot as proof.":"Escolha uma tarefa, faça e envie uma captura de tela como comprovante.","A person checks your proof and your points are added.":"Uma pessoa confere seu comprovante e seus pontos são adicionados.","Withdraw your earnings to JazzCash or Easypaisa.":"Saque seus ganhos para JazzCash ou Easypaisa.","We never ask for your password, card details or PIN.":"Nunca pedimos sua senha, dados de cartão ou PIN.","One person, one account.":"Uma pessoa, uma conta.","Proofs and messages are private.":"Comprovantes e mensagens são privados.","Contact details will be added soon. After you log in, use the Customer Service chat.":"Os dados de contato serão adicionados em breve. Depois de entrar, use o chat do atendimento ao cliente."},"p":{"0":"Olá, $1 👋","2":"Sequência de $1 dias 🔥","3":"Resgatar bônus diário +$1","4":"$1 pts · PKR $2","5":"$1 disponíveis · todo comprovante é analisado","7":"$1 tarefas feitas · $2 saques","8":"$1 pts · $2 pts = PKR 1","9":"Ganhe mais $1 pontos para sacar","10":"PKR $1","11":"+PKR $1","12":"$1 pts","13":"✅ PKR $1 pagos via $2","14":"ID da transação: $1","17":"Seus amigos ($1)","21":"$1 (você)","23":"PKR $1 por tarefa · $2 pessoas · $3","24":"$1 / $2 concluídas","28":"O depósito mínimo é PKR $1","29":"O saque mínimo é $1 pontos","30":"Mostrar mais ($1)","31":"🏆 $1 pts · PKR $2","32":"🏆 $1 pts","33":"≈ PKR $1","34":"Entrada: $1 pts","35":"$1 participam","36":"Termina: $1","37":"+$1 pts","38":"🎉 $1 ganhou $2 pts"}},"ru":{"n":"Русский","d":{"Home":"Главная","Tasks":"Задания","Add Task":"Добавить задание","Referral":"Рефералы","Wallet":"Кошелёк","How much will you earn today?":"Сколько вы заработаете сегодня?","Your earnings":"Ваш заработок","CrownEarn says: Wow! You can withdraw now":"CrownEarn: Отлично! Теперь можно вывести средства","Daily bonus":"Ежедневный бонус","Come back tomorrow":"Приходите завтра","Deposit":"Пополнение","Add task":"Добавить задание","Withdraw":"Вывод","Tasks for you":"Задания для вас","Open":"Открыть","Under review":"На проверке","See all tasks":"Все задания","Submit proof":"Отправить подтверждение","Done ✔":"Готово ✔","Rejected":"Отклонено","No tasks right now. Check back soon!":"Сейчас заданий нет. Загляните позже!","All":"Все","App install":"Установка приложения","Sign up":"Регистрация","Survey":"Опрос","Other":"Другое","No tasks in this category right now.":"В этой категории пока нет заданий.","My earnings (withdrawable)":"Мой заработок (доступно для вывода)","Task credit (deposit)":"Кредит для заданий (пополнение)","Use it to give tasks to others":"Используйте, чтобы давать задания другим","My requests":"Мои заявки","Pending":"В ожидании","Paid ✔":"Выплачено ✔","Approved ✔":"Одобрено ✔","My badges":"Мои награды","Transactions":"Операции","Task reward":"Награда за задание","Withdrawal":"Вывод","Log out":"Выйти","Open Admin Panel":"Открыть панель администратора","Terms and Privacy":"Условия и конфиденциальность","No transactions yet.":"Пока нет операций.","Invite friends. Earn commission whenever they earn.":"Приглашайте друзей. Получайте комиссию, когда они зарабатывают.","Your commission":"Ваша комиссия","Friends":"Друзья","Active":"Активен","Your link":"Ваша ссылка","Copy link":"Копировать ссылку","Your code:":"Ваш код:","How it works":"Как это работает","Customer Service":"Служба поддержки","Support hours":"Часы работы поддержки","General":"Общее","Task":"Задание","Message":"Сообщение","Today":"Сегодня","Yesterday":"Вчера","Missions":"Миссии","Top earners this week":"Лучшие за неделю","Recent payouts":"Последние выплаты","Announcement":"Объявление","Add your task":"Добавьте своё задание","Task type":"Тип задания","Task title":"Название задания","Link":"Ссылка","Price per task (PKR)":"Цена за задание (PKR)","Number of people":"Количество человек","Total cost:":"Общая стоимость:","Create task":"Создать задание","Approve":"Одобрить","Reject":"Отклонить","My tasks":"Мои задания","Terms of use":"Условия использования","Privacy":"Конфиденциальность","Back":"Назад","Complete tasks. Earn rewards. Withdraw to PKR.":"Выполняйте задания. Получайте награды. Выводите в PKR.","Email":"Эл. почта","Password":"Пароль","Log in":"Войти","New here?":"Впервые здесь?","Create account":"Создать аккаунт","Your name":"Ваше имя","Referral code (optional)":"Реферальный код (необязательно)","Already have an account?":"Уже есть аккаунт?","Name":"Имя","Optional":"Необязательно","Account number":"Номер счёта","Send request":"Отправить заявку","Screenshot":"Скриншот","Send proof":"Отправить подтверждение","Awesome!":"Отлично!","Uploading…":"Загрузка…","Make a deposit":"Пополнить баланс","Amount (PKR)":"Сумма (PKR)","Transaction ID":"ID транзакции","Cancel":"Отмена","Request sent":"Заявка отправлена","Task submitted":"Задание отправлено","Daily bonus claimed":"Ежедневный бонус получен","Link copied":"Ссылка скопирована","Proof sent. Points arrive after review.":"Подтверждение отправлено. Баллы придут после проверки.","Request sent. Waiting for approval.":"Заявка отправлена. Ожидает одобрения.","Enter a task title":"Введите название задания","Enter a valid link starting with https://":"Введите корректную ссылку, начинающуюся с https://","Not enough credit. Please deposit first.":"Недостаточно средств. Сначала пополните баланс.","Enter a valid number, like 03001234567":"Введите корректный номер, например 03001234567","Enter the transaction ID":"Введите ID транзакции","Login required":"Требуется вход","Not enough credit":"Недостаточно средств","Not enough points":"Недостаточно баллов","Invalid account number":"Неверный номер счёта","Task not available":"Задание недоступно","You cannot do your own task":"Нельзя выполнять собственное задание","Task is full":"Задание заполнено","This account is blocked. Please contact support in Help.":"Этот аккаунт заблокирован. Обратитесь в поддержку через раздел «Помощь».","Too many messages. Please wait a while.":"Слишком много сообщений. Подождите немного.","Invalid login credentials":"Неверные данные для входа","User already registered":"Пользователь уже зарегистрирован","Email not confirmed":"Эл. почта не подтверждена","Withdrawals":"Выводы","Deposits":"Пополнения","History":"История","No withdrawals yet.":"Выводов пока нет.","No deposits yet.":"Пополнений пока нет.","Confirm email":"Подтвердите эл. почту","Confirm password":"Подтвердите пароль","Show password":"Показать пароль","Hide password":"Скрыть пароль","Emails do not match":"Адреса почты не совпадают","Passwords do not match":"Пароли не совпадают","Enter a valid email":"Введите корректный адрес эл. почты","Withdraw to":"Вывести на","Close":"Закрыть","Skip":"Пропустить","Language":"Язык","Notifications":"Уведомления","Help and support":"Помощь и поддержка","Invite friends":"Пригласить друзей","Join now":"Участвовать","Something went wrong.":"Что-то пошло не так.","Could not load your account.":"Не удалось загрузить ваш аккаунт.","Forgot password?":"Забыли пароль?","Lucky Draw":"Розыгрыш","Try again":"Повторить","Open draws":"Открытые розыгрыши","Past winners":"Прошлые победители","Your points:":"Ваши баллы:","Join":"Участвовать","Joined ✔":"Вы участвуете ✔","Joined ✔ Good luck 🍀":"Вы участвуете ✔ Удачи 🍀","View all draws":"Все розыгрыши","Entries closed":"Приём участников закрыт","Winner coming soon":"Победитель скоро будет объявлен","Free entry":"Бесплатное участие","Next draw coming soon ✨":"Следующий розыгрыш скоро ✨","No draws right now. Check back soon!":"Сейчас розыгрышей нет. Загляните позже!","No winners yet.":"Победителей пока нет.","🎉 Congratulations! You won a lucky draw.":"🎉 Поздравляем! Вы выиграли в розыгрыше.","Change password":"Сменить пароль","Current password":"Текущий пароль","New password":"Новый пароль","Confirm new password":"Подтвердите новый пароль","Update password":"Обновить пароль","Password updated":"Пароль обновлён","Reset password":"Сбросить пароль","Send code":"Отправить код","Change email":"Сменить эл. почту","Enter the code":"Введите код","Resend code":"Отправить код ещё раз","Password changed ✅":"Пароль изменён ✅","Continue with Google":"Продолжить через Google","Close task & refund":"Закрыть задание и вернуть средства","Close this task?":"Закрыть это задание?","Close & refund":"Закрыть и вернуть средства","Invite friends 🤝":"Пригласить друзей 🤝","Congratulations!":"Поздравляем!","You won the Lucky Draw":"Вы выиграли в розыгрыше","Awesome! 🎉":"Отлично! 🎉","Join this draw?":"Участвовать в этом розыгрыше?","You joined the draw. Good luck! 🍀":"Вы участвуете в розыгрыше. Удачи! 🍀","You receive":"Вы получите","Fee":"Комиссия","No fee":"Без комиссии","Choose an amount":"Выберите сумму","Confirm withdrawal":"Подтвердите вывод","Confirm & send":"Подтвердить и отправить","View all":"Показать все","Withdrawals & deposits":"Выводы и пополнения","In review":"На проверке","Completed":"Завершённые","available":"доступно","Website":"Сайт","Users":"Пользователи","Website tasks":"Задания сайта","Users' tasks":"Задания пользователей","About and contact":"О нас и контакты","Terms & Conditions":"Условия и положения","About CrownEarn":"О CrownEarn","Contact us":"Связаться с нами","Your safety":"Ваша безопасность","CrownEarn is a task platform. Complete simple tasks such as app installs, sign-ups and surveys, earn points, and withdraw to JazzCash or Easypaisa after review.":"CrownEarn — платформа заданий. Выполняйте простые задания (установка приложений, регистрации, опросы), зарабатывайте баллы и выводите их на JazzCash или Easypaisa после проверки.","Create a free account.":"Создайте бесплатный аккаунт.","Pick a task, do it, and send a screenshot as proof.":"Выберите задание, выполните его и отправьте скриншот как подтверждение.","A person checks your proof and your points are added.":"Человек проверяет ваше подтверждение, и баллы зачисляются.","Withdraw your earnings to JazzCash or Easypaisa.":"Выводите заработок на JazzCash или Easypaisa.","We never ask for your password, card details or PIN.":"Мы никогда не просим ваш пароль, данные карты или PIN-код.","One person, one account.":"Один человек — один аккаунт.","Proofs and messages are private.":"Подтверждения и сообщения конфиденциальны.","Contact details will be added soon. After you log in, use the Customer Service chat.":"Контактные данные будут добавлены позже. После входа используйте чат службы поддержки."},"p":{"0":"Здравствуйте, $1 👋","2":"Серия: $1 дн. 🔥","3":"Получить ежедневный бонус +$1","4":"$1 баллов · PKR $2","5":"Доступно: $1 · каждое подтверждение проверяется","7":"Выполнено заданий: $1 · выводов: $2","8":"$1 баллов · $2 баллов = PKR 1","9":"Заработайте ещё $1 баллов для вывода","10":"PKR $1","11":"+PKR $1","12":"$1 баллов","13":"✅ PKR $1 выплачено через $2","14":"ID транзакции: $1","17":"Ваши друзья ($1)","21":"$1 (вы)","23":"PKR $1 за задание · $2 чел. · $3","24":"$1 / $2 выполнено","28":"Минимальное пополнение — PKR $1","29":"Минимальный вывод — $1 баллов","30":"Показать ещё ($1)","31":"🏆 $1 баллов · PKR $2","32":"🏆 $1 баллов","33":"≈ PKR $1","34":"Участие: $1 баллов","35":"Участвуют: $1","36":"Завершится: $1","37":"+$1 баллов","38":"🎉 $1 выиграл(а) $2 баллов"}},"sw":{"n":"Kiswahili","d":{"Home":"Mwanzo","Tasks":"Kazi","Add Task":"Ongeza Kazi","Referral":"Rufaa","Wallet":"Pochi","How much will you earn today?":"Utapata kiasi gani leo?","Your earnings":"Mapato yako","CrownEarn says: Wow! You can withdraw now":"CrownEarn inasema: Hongera! Sasa unaweza kutoa pesa","Daily bonus":"Bonasi ya kila siku","Come back tomorrow":"Rudi kesho","Deposit":"Weka pesa","Add task":"Ongeza kazi","Withdraw":"Toa pesa","Tasks for you":"Kazi kwa ajili yako","Open":"Fungua","Under review":"Inakaguliwa","See all tasks":"Ona kazi zote","Submit proof":"Tuma uthibitisho","Done ✔":"Imekamilika ✔","Rejected":"Imekataliwa","No tasks right now. Check back soon!":"Hakuna kazi kwa sasa. Rudi baadaye!","All":"Zote","App install":"Kusakinisha programu","Sign up":"Kujisajili","Survey":"Utafiti","Other":"Nyingine","No tasks in this category right now.":"Hakuna kazi katika kundi hili kwa sasa.","My earnings (withdrawable)":"Mapato yangu (yanayoweza kutolewa)","Task credit (deposit)":"Salio la kazi (amana)","Use it to give tasks to others":"Litumie kuwapa wengine kazi","My requests":"Maombi yangu","Pending":"Inasubiri","Paid ✔":"Imelipwa ✔","Approved ✔":"Imeidhinishwa ✔","My badges":"Beji zangu","Transactions":"Miamala","Task reward":"Zawadi ya kazi","Withdrawal":"Utoaji wa pesa","Log out":"Ondoka","Open Admin Panel":"Fungua Paneli ya Msimamizi","Terms and Privacy":"Masharti na Faragha","No transactions yet.":"Bado hakuna miamala.","Invite friends. Earn commission whenever they earn.":"Waalike marafiki. Pata kamisheni kila wanapopata mapato.","Your commission":"Kamisheni yako","Friends":"Marafiki","Active":"Hai","Your link":"Kiungo chako","Copy link":"Nakili kiungo","Your code:":"Msimbo wako:","How it works":"Jinsi inavyofanya kazi","Customer Service":"Huduma kwa Wateja","Support hours":"Saa za msaada","General":"Jumla","Task":"Kazi","Message":"Ujumbe","Today":"Leo","Yesterday":"Jana","Missions":"Misheni","Top earners this week":"Wanaopata zaidi wiki hii","Recent payouts":"Malipo ya hivi karibuni","Announcement":"Tangazo","Add your task":"Ongeza kazi yako","Task type":"Aina ya kazi","Task title":"Kichwa cha kazi","Link":"Kiungo","Price per task (PKR)":"Bei kwa kila kazi (PKR)","Number of people":"Idadi ya watu","Total cost:":"Gharama jumla:","Create task":"Unda kazi","Approve":"Idhinisha","Reject":"Kataa","My tasks":"Kazi zangu","Terms of use":"Masharti ya matumizi","Privacy":"Faragha","Back":"Rudi","Complete tasks. Earn rewards. Withdraw to PKR.":"Fanya kazi. Pata zawadi. Toa pesa kwa PKR.","Email":"Barua pepe","Password":"Nenosiri","Log in":"Ingia","New here?":"Mgeni hapa?","Create account":"Fungua akaunti","Your name":"Jina lako","Referral code (optional)":"Msimbo wa rufaa (hiari)","Already have an account?":"Tayari una akaunti?","Name":"Jina","Optional":"Hiari","Account number":"Nambari ya akaunti","Send request":"Tuma ombi","Screenshot":"Picha ya skrini","Send proof":"Tuma uthibitisho","Awesome!":"Safi sana!","Uploading…":"Inapakia…","Make a deposit":"Weka pesa","Amount (PKR)":"Kiasi (PKR)","Transaction ID":"Kitambulisho cha muamala","Cancel":"Ghairi","Request sent":"Ombi limetumwa","Task submitted":"Kazi imewasilishwa","Daily bonus claimed":"Bonasi ya kila siku imepokelewa","Link copied":"Kiungo kimenakiliwa","Proof sent. Points arrive after review.":"Uthibitisho umetumwa. Pointi zitaingia baada ya ukaguzi.","Request sent. Waiting for approval.":"Ombi limetumwa. Linasubiri idhini.","Enter a task title":"Weka kichwa cha kazi","Enter a valid link starting with https://":"Weka kiungo sahihi kinachoanza na https://","Not enough credit. Please deposit first.":"Salio halitoshi. Tafadhali weka pesa kwanza.","Enter a valid number, like 03001234567":"Weka nambari sahihi, kama 03001234567","Enter the transaction ID":"Weka kitambulisho cha muamala","Login required":"Unahitaji kuingia","Not enough credit":"Salio halitoshi","Not enough points":"Pointi hazitoshi","Invalid account number":"Nambari ya akaunti si sahihi","Task not available":"Kazi haipatikani","You cannot do your own task":"Huwezi kufanya kazi yako mwenyewe","Task is full":"Kazi imejaa","This account is blocked. Please contact support in Help.":"Akaunti hii imezuiwa. Tafadhali wasiliana na msaada kupitia Msaada.","Too many messages. Please wait a while.":"Ujumbe mwingi sana. Tafadhali subiri kidogo.","Invalid login credentials":"Taarifa za kuingia si sahihi","User already registered":"Mtumiaji tayari amesajiliwa","Email not confirmed":"Barua pepe haijathibitishwa","Withdrawals":"Utoaji wa pesa","Deposits":"Amana","History":"Historia","No withdrawals yet.":"Bado hakuna utoaji wa pesa.","No deposits yet.":"Bado hakuna amana.","Confirm email":"Thibitisha barua pepe","Confirm password":"Thibitisha nenosiri","Show password":"Onyesha nenosiri","Hide password":"Ficha nenosiri","Emails do not match":"Barua pepe hazilingani","Passwords do not match":"Nenosiri hazilingani","Enter a valid email":"Weka barua pepe sahihi","Withdraw to":"Toa kwenda","Close":"Funga","Skip":"Ruka","Language":"Lugha","Notifications":"Arifa","Help and support":"Msaada na usaidizi","Invite friends":"Alika marafiki","Join now":"Jiunge sasa","Something went wrong.":"Kuna tatizo limetokea.","Could not load your account.":"Imeshindwa kupakia akaunti yako.","Forgot password?":"Umesahau nenosiri?","Lucky Draw":"Bahati Nasibu","Try again":"Jaribu tena","Open draws":"Droo zilizo wazi","Past winners":"Washindi waliopita","Your points:":"Pointi zako:","Join":"Jiunge","Joined ✔":"Umejiunga ✔","Joined ✔ Good luck 🍀":"Umejiunga ✔ Bahati njema 🍀","View all draws":"Ona droo zote","Entries closed":"Usajili umefungwa","Winner coming soon":"Mshindi atatangazwa hivi karibuni","Free entry":"Kushiriki bure","Next draw coming soon ✨":"Droo ijayo hivi karibuni ✨","No draws right now. Check back soon!":"Hakuna droo kwa sasa. Rudi baadaye!","No winners yet.":"Bado hakuna washindi.","🎉 Congratulations! You won a lucky draw.":"🎉 Hongera! Umeshinda bahati nasibu.","Change password":"Badilisha nenosiri","Current password":"Nenosiri la sasa","New password":"Nenosiri jipya","Confirm new password":"Thibitisha nenosiri jipya","Update password":"Sasisha nenosiri","Password updated":"Nenosiri limesasishwa","Reset password":"Weka upya nenosiri","Send code":"Tuma msimbo","Change email":"Badilisha barua pepe","Enter the code":"Weka msimbo","Resend code":"Tuma msimbo tena","Password changed ✅":"Nenosiri limebadilishwa ✅","Continue with Google":"Endelea na Google","Close task & refund":"Funga kazi na urudishiwe pesa","Close this task?":"Funga kazi hii?","Close & refund":"Funga na urudishiwe pesa","Invite friends 🤝":"Alika marafiki 🤝","Congratulations!":"Hongera!","You won the Lucky Draw":"Umeshinda Bahati Nasibu","Awesome! 🎉":"Safi sana! 🎉","Join this draw?":"Jiunge na droo hii?","You joined the draw. Good luck! 🍀":"Umejiunga na droo. Bahati njema! 🍀","You receive":"Unapokea","Fee":"Ada","No fee":"Hakuna ada","Choose an amount":"Chagua kiasi","Confirm withdrawal":"Thibitisha utoaji wa pesa","Confirm & send":"Thibitisha na utume","View all":"Ona zote","Withdrawals & deposits":"Utoaji wa pesa na amana","In review":"Inakaguliwa","Completed":"Zilizokamilika","available":"zinapatikana","Website":"Tovuti","Users":"Watumiaji","Website tasks":"Kazi za tovuti","Users' tasks":"Kazi za watumiaji","About and contact":"Kuhusu na mawasiliano","Terms & Conditions":"Sheria na Masharti","About CrownEarn":"Kuhusu CrownEarn","Contact us":"Wasiliana nasi","Your safety":"Usalama wako","CrownEarn is a task platform. Complete simple tasks such as app installs, sign-ups and surveys, earn points, and withdraw to JazzCash or Easypaisa after review.":"CrownEarn ni jukwaa la kazi. Fanya kazi rahisi kama kusakinisha programu, kujisajili na tafiti, pata pointi, kisha toa pesa kwenda JazzCash au Easypaisa baada ya ukaguzi.","Create a free account.":"Fungua akaunti bila malipo.","Pick a task, do it, and send a screenshot as proof.":"Chagua kazi, ifanye, kisha tuma picha ya skrini kama uthibitisho.","A person checks your proof and your points are added.":"Mtu hukagua uthibitisho wako na pointi zako huongezwa.","Withdraw your earnings to JazzCash or Easypaisa.":"Toa mapato yako kwenda JazzCash au Easypaisa.","We never ask for your password, card details or PIN.":"Hatuombi kamwe nenosiri lako, taarifa za kadi au PIN.","One person, one account.":"Mtu mmoja, akaunti moja.","Proofs and messages are private.":"Uthibitisho na jumbe ni za faragha.","Contact details will be added soon. After you log in, use the Customer Service chat.":"Taarifa za mawasiliano zitaongezwa hivi karibuni. Baada ya kuingia, tumia gumzo la Huduma kwa Wateja."},"p":{"0":"Habari, $1 👋","2":"Mfululizo wa siku $1 🔥","3":"Chukua bonasi ya kila siku +$1","4":"Pointi $1 · PKR $2","5":"$1 zinapatikana · kila uthibitisho hukaguliwa","7":"Kazi $1 zimekamilika · utoaji $2","8":"Pointi $1 · Pointi $2 = PKR 1","9":"Pata pointi $1 zaidi ili kutoa pesa","10":"PKR $1","11":"+PKR $1","12":"Pointi $1","13":"✅ PKR $1 zimelipwa kupitia $2","14":"Kitambulisho cha muamala: $1","17":"Marafiki zako ($1)","21":"$1 (wewe)","23":"PKR $1 kwa kazi · watu $2 · $3","24":"$1 / $2 zimekamilika","28":"Amana ya chini ni PKR $1","29":"Utoaji wa chini ni pointi $1","30":"Onyesha zaidi ($1)","31":"🏆 Pointi $1 · PKR $2","32":"🏆 Pointi $1","33":"≈ PKR $1","34":"Kuingia: pointi $1","35":"$1 wamejiunga","36":"Inaisha: $1","37":"+Pointi $1","38":"🎉 $1 ameshinda pointi $2"}},"tl":{"n":"Filipino","d":{"Home":"Home","Tasks":"Mga Gawain","Add Task":"Magdagdag ng Gawain","Referral":"Referral","Wallet":"Wallet","How much will you earn today?":"Magkano ang kikitain mo ngayon?","Your earnings":"Ang kinita mo","CrownEarn says: Wow! You can withdraw now":"Sabi ng CrownEarn: Wow! Puwede ka nang mag-withdraw","Daily bonus":"Pang-araw-araw na bonus","Come back tomorrow":"Bumalik bukas","Deposit":"Deposito","Add task":"Magdagdag ng gawain","Withdraw":"Mag-withdraw","Tasks for you":"Mga gawain para sa iyo","Open":"Buksan","Under review":"Sinusuri","See all tasks":"Tingnan ang lahat ng gawain","Submit proof":"Ipadala ang patunay","Done ✔":"Tapos na ✔","Rejected":"Tinanggihan","No tasks right now. Check back soon!":"Wala pang gawain ngayon. Balikan mamaya!","All":"Lahat","App install":"Pag-install ng app","Sign up":"Mag-sign up","Survey":"Survey","Other":"Iba pa","No tasks in this category right now.":"Wala pang gawain sa kategoryang ito.","My earnings (withdrawable)":"Aking kita (maaaring i-withdraw)","Task credit (deposit)":"Task credit (deposito)","Use it to give tasks to others":"Gamitin para magbigay ng gawain sa iba","My requests":"Mga request ko","Pending":"Nakabinbin","Paid ✔":"Nabayaran ✔","Approved ✔":"Aprubado ✔","My badges":"Mga badge ko","Transactions":"Mga transaksyon","Task reward":"Gantimpala sa gawain","Withdrawal":"Withdrawal","Log out":"Mag-log out","Open Admin Panel":"Buksan ang Admin Panel","Terms and Privacy":"Mga Tuntunin at Privacy","No transactions yet.":"Wala pang transaksyon.","Invite friends. Earn commission whenever they earn.":"Mag-imbita ng mga kaibigan. Kumita ng komisyon tuwing kumikita sila.","Your commission":"Ang komisyon mo","Friends":"Mga kaibigan","Active":"Aktibo","Your link":"Ang link mo","Copy link":"Kopyahin ang link","Your code:":"Ang code mo:","How it works":"Paano ito gumagana","Customer Service":"Customer Service","Support hours":"Oras ng suporta","General":"Pangkalahatan","Task":"Gawain","Message":"Mensahe","Today":"Ngayon","Yesterday":"Kahapon","Missions":"Mga misyon","Top earners this week":"Pinakamalaking kumita ngayong linggo","Recent payouts":"Mga kamakailang bayad","Announcement":"Anunsyo","Add your task":"Idagdag ang gawain mo","Task type":"Uri ng gawain","Task title":"Pamagat ng gawain","Link":"Link","Price per task (PKR)":"Presyo bawat gawain (PKR)","Number of people":"Bilang ng tao","Total cost:":"Kabuuang gastos:","Create task":"Gumawa ng gawain","Approve":"Aprubahan","Reject":"Tanggihan","My tasks":"Mga gawain ko","Terms of use":"Mga tuntunin ng paggamit","Privacy":"Privacy","Back":"Bumalik","Complete tasks. Earn rewards. Withdraw to PKR.":"Gumawa ng gawain. Kumita ng gantimpala. Mag-withdraw sa PKR.","Email":"Email","Password":"Password","Log in":"Mag-log in","New here?":"Bago ka rito?","Create account":"Gumawa ng account","Your name":"Pangalan mo","Referral code (optional)":"Referral code (opsyonal)","Already have an account?":"May account ka na ba?","Name":"Pangalan","Optional":"Opsyonal","Account number":"Account number","Send request":"Ipadala ang request","Screenshot":"Screenshot","Send proof":"Ipadala ang patunay","Awesome!":"Galing!","Uploading…":"Ina-upload…","Make a deposit":"Mag-deposito","Amount (PKR)":"Halaga (PKR)","Transaction ID":"Transaction ID","Cancel":"Kanselahin","Request sent":"Naipadala ang request","Task submitted":"Naipasa ang gawain","Daily bonus claimed":"Nakuha ang daily bonus","Link copied":"Nakopya ang link","Proof sent. Points arrive after review.":"Naipadala ang patunay. Darating ang points pagkatapos ng review.","Request sent. Waiting for approval.":"Naipadala ang request. Hinihintay ang pag-apruba.","Enter a task title":"Maglagay ng pamagat ng gawain","Enter a valid link starting with https://":"Maglagay ng wastong link na nagsisimula sa https://","Not enough credit. Please deposit first.":"Kulang ang credit. Mag-deposito muna.","Enter a valid number, like 03001234567":"Maglagay ng wastong numero, tulad ng 03001234567","Enter the transaction ID":"Ilagay ang transaction ID","Login required":"Kailangang mag-log in","Not enough credit":"Kulang ang credit","Not enough points":"Kulang ang points","Invalid account number":"Hindi wasto ang account number","Task not available":"Hindi available ang gawain","You cannot do your own task":"Hindi mo magagawa ang sarili mong gawain","Task is full":"Puno na ang gawain","This account is blocked. Please contact support in Help.":"Naka-block ang account na ito. Makipag-ugnayan sa suporta sa Help.","Too many messages. Please wait a while.":"Masyadong maraming mensahe. Maghintay sandali.","Invalid login credentials":"Maling impormasyon sa pag-log in","User already registered":"Rehistrado na ang user","Email not confirmed":"Hindi pa kumpirmado ang email","Withdrawals":"Mga withdrawal","Deposits":"Mga deposito","History":"Kasaysayan","No withdrawals yet.":"Wala pang withdrawal.","No deposits yet.":"Wala pang deposito.","Confirm email":"Kumpirmahin ang email","Confirm password":"Kumpirmahin ang password","Show password":"Ipakita ang password","Hide password":"Itago ang password","Emails do not match":"Hindi magkapareho ang mga email","Passwords do not match":"Hindi magkapareho ang mga password","Enter a valid email":"Maglagay ng wastong email","Withdraw to":"I-withdraw sa","Close":"Isara","Skip":"Laktawan","Language":"Wika","Notifications":"Mga notification","Help and support":"Tulong at suporta","Invite friends":"Mag-imbita ng mga kaibigan","Join now":"Sumali na","Something went wrong.":"May nangyaring mali.","Could not load your account.":"Hindi ma-load ang account mo.","Forgot password?":"Nakalimutan ang password?","Lucky Draw":"Lucky Draw","Try again":"Subukan muli","Open draws":"Mga bukas na draw","Past winners":"Mga nakaraang nanalo","Your points:":"Ang points mo:","Join":"Sumali","Joined ✔":"Nakasali ✔","Joined ✔ Good luck 🍀":"Nakasali ✔ Good luck 🍀","View all draws":"Tingnan ang lahat ng draw","Entries closed":"Sarado na ang pagsali","Winner coming soon":"Malapit nang ianunsyo ang nanalo","Free entry":"Libreng pagsali","Next draw coming soon ✨":"Malapit na ang susunod na draw ✨","No draws right now. Check back soon!":"Wala pang draw ngayon. Balikan mamaya!","No winners yet.":"Wala pang nanalo.","🎉 Congratulations! You won a lucky draw.":"🎉 Congratulations! Nanalo ka sa lucky draw.","Change password":"Palitan ang password","Current password":"Kasalukuyang password","New password":"Bagong password","Confirm new password":"Kumpirmahin ang bagong password","Update password":"I-update ang password","Password updated":"Na-update ang password","Reset password":"I-reset ang password","Send code":"Magpadala ng code","Change email":"Palitan ang email","Enter the code":"Ilagay ang code","Resend code":"Ipadala muli ang code","Password changed ✅":"Napalitan ang password ✅","Continue with Google":"Magpatuloy gamit ang Google","Close task & refund":"Isara ang gawain at i-refund","Close this task?":"Isara ang gawaing ito?","Close & refund":"Isara at i-refund","Invite friends 🤝":"Mag-imbita ng mga kaibigan 🤝","Congratulations!":"Congratulations!","You won the Lucky Draw":"Nanalo ka sa Lucky Draw","Awesome! 🎉":"Galing! 🎉","Join this draw?":"Sumali sa draw na ito?","You joined the draw. Good luck! 🍀":"Sumali ka na sa draw. Good luck! 🍀","You receive":"Matatanggap mo","Fee":"Bayad","No fee":"Walang bayad","Choose an amount":"Pumili ng halaga","Confirm withdrawal":"Kumpirmahin ang withdrawal","Confirm & send":"Kumpirmahin at ipadala","View all":"Tingnan lahat","Withdrawals & deposits":"Mga withdrawal at deposito","In review":"Sinusuri","Completed":"Tapos na","available":"available","Website":"Website","Users":"Mga user","Website tasks":"Mga gawain ng website","Users' tasks":"Mga gawain ng users","About and contact":"Tungkol sa amin at contact","Terms & Conditions":"Mga Tuntunin at Kundisyon","About CrownEarn":"Tungkol sa CrownEarn","Contact us":"Makipag-ugnayan sa amin","Your safety":"Ang kaligtasan mo","CrownEarn is a task platform. Complete simple tasks such as app installs, sign-ups and surveys, earn points, and withdraw to JazzCash or Easypaisa after review.":"Ang CrownEarn ay isang task platform. Gumawa ng simpleng gawain tulad ng pag-install ng app, pag-sign up at survey, kumita ng points, at mag-withdraw sa JazzCash o Easypaisa pagkatapos ng review.","Create a free account.":"Gumawa ng libreng account.","Pick a task, do it, and send a screenshot as proof.":"Pumili ng gawain, gawin ito, at magpadala ng screenshot bilang patunay.","A person checks your proof and your points are added.":"Susuriin ng isang tao ang patunay mo at idadagdag ang points mo.","Withdraw your earnings to JazzCash or Easypaisa.":"I-withdraw ang kita mo sa JazzCash o Easypaisa.","We never ask for your password, card details or PIN.":"Hindi kami kailanman hihingi ng password, detalye ng card o PIN mo.","One person, one account.":"Isang tao, isang account.","Proofs and messages are private.":"Pribado ang mga patunay at mensahe.","Contact details will be added soon. After you log in, use the Customer Service chat.":"Idadagdag na lang ang contact details sa lalong madaling panahon. Pagkatapos mag-log in, gamitin ang chat ng Customer Service."},"p":{"0":"Kumusta, $1 👋","2":"$1-araw na streak 🔥","3":"Kunin ang daily bonus +$1","4":"$1 points · PKR $2","5":"$1 available · sinusuri ang bawat patunay","7":"$1 gawain ang natapos · $2 withdrawal","8":"$1 points · $2 points = PKR 1","9":"Kumita pa ng $1 points para makapag-withdraw","10":"PKR $1","11":"+PKR $1","12":"$1 points","13":"✅ PKR $1 ang nabayaran sa $2","14":"Transaction ID: $1","17":"Mga kaibigan mo ($1)","21":"$1 (ikaw)","23":"PKR $1 bawat gawain · $2 tao · $3","24":"$1 / $2 tapos na","28":"Ang minimum na deposito ay PKR $1","29":"Ang minimum na withdrawal ay $1 points","30":"Magpakita pa ($1)","31":"🏆 $1 points · PKR $2","32":"🏆 $1 points","33":"≈ PKR $1","34":"Pagsali: $1 points","35":"$1 ang sumali","36":"Matatapos: $1","37":"+$1 points","38":"🎉 Nanalo si $1 ng $2 points"}},"vi":{"n":"Tiếng Việt","d":{"Home":"Trang chủ","Tasks":"Nhiệm vụ","Add Task":"Thêm nhiệm vụ","Referral":"Giới thiệu","Wallet":"Ví","How much will you earn today?":"Hôm nay bạn sẽ kiếm được bao nhiêu?","Your earnings":"Thu nhập của bạn","CrownEarn says: Wow! You can withdraw now":"CrownEarn nói: Tuyệt vời! Bạn đã có thể rút tiền","Daily bonus":"Thưởng hằng ngày","Come back tomorrow":"Ngày mai quay lại nhé","Deposit":"Nạp tiền","Add task":"Thêm nhiệm vụ","Withdraw":"Rút tiền","Tasks for you":"Nhiệm vụ dành cho bạn","Open":"Mở","Under review":"Đang xét duyệt","See all tasks":"Xem tất cả nhiệm vụ","Submit proof":"Gửi bằng chứng","Done ✔":"Hoàn thành ✔","Rejected":"Bị từ chối","No tasks right now. Check back soon!":"Hiện chưa có nhiệm vụ. Hãy quay lại sau!","All":"Tất cả","App install":"Cài đặt ứng dụng","Sign up":"Đăng ký","Survey":"Khảo sát","Other":"Khác","No tasks in this category right now.":"Hiện chưa có nhiệm vụ trong danh mục này.","My earnings (withdrawable)":"Thu nhập của tôi (có thể rút)","Task credit (deposit)":"Tín dụng nhiệm vụ (tiền nạp)","Use it to give tasks to others":"Dùng để giao nhiệm vụ cho người khác","My requests":"Yêu cầu của tôi","Pending":"Đang chờ","Paid ✔":"Đã thanh toán ✔","Approved ✔":"Đã duyệt ✔","My badges":"Huy hiệu của tôi","Transactions":"Giao dịch","Task reward":"Phần thưởng nhiệm vụ","Withdrawal":"Rút tiền","Log out":"Đăng xuất","Open Admin Panel":"Mở Bảng quản trị","Terms and Privacy":"Điều khoản và Quyền riêng tư","No transactions yet.":"Chưa có giao dịch nào.","Invite friends. Earn commission whenever they earn.":"Mời bạn bè. Nhận hoa hồng mỗi khi họ kiếm tiền.","Your commission":"Hoa hồng của bạn","Friends":"Bạn bè","Active":"Đang hoạt động","Your link":"Liên kết của bạn","Copy link":"Sao chép liên kết","Your code:":"Mã của bạn:","How it works":"Cách hoạt động","Customer Service":"Chăm sóc khách hàng","Support hours":"Giờ hỗ trợ","General":"Chung","Task":"Nhiệm vụ","Message":"Tin nhắn","Today":"Hôm nay","Yesterday":"Hôm qua","Missions":"Nhiệm vụ đặc biệt","Top earners this week":"Người kiếm nhiều nhất tuần này","Recent payouts":"Thanh toán gần đây","Announcement":"Thông báo","Add your task":"Thêm nhiệm vụ của bạn","Task type":"Loại nhiệm vụ","Task title":"Tiêu đề nhiệm vụ","Link":"Liên kết","Price per task (PKR)":"Giá mỗi nhiệm vụ (PKR)","Number of people":"Số người","Total cost:":"Tổng chi phí:","Create task":"Tạo nhiệm vụ","Approve":"Duyệt","Reject":"Từ chối","My tasks":"Nhiệm vụ của tôi","Terms of use":"Điều khoản sử dụng","Privacy":"Quyền riêng tư","Back":"Quay lại","Complete tasks. Earn rewards. Withdraw to PKR.":"Làm nhiệm vụ. Nhận thưởng. Rút về PKR.","Email":"Email","Password":"Mật khẩu","Log in":"Đăng nhập","New here?":"Bạn mới đến đây?","Create account":"Tạo tài khoản","Your name":"Tên của bạn","Referral code (optional)":"Mã giới thiệu (không bắt buộc)","Already have an account?":"Đã có tài khoản?","Name":"Tên","Optional":"Không bắt buộc","Account number":"Số tài khoản","Send request":"Gửi yêu cầu","Screenshot":"Ảnh chụp màn hình","Send proof":"Gửi bằng chứng","Awesome!":"Tuyệt!","Uploading…":"Đang tải lên…","Make a deposit":"Nạp tiền","Amount (PKR)":"Số tiền (PKR)","Transaction ID":"Mã giao dịch","Cancel":"Hủy","Request sent":"Đã gửi yêu cầu","Task submitted":"Đã nộp nhiệm vụ","Daily bonus claimed":"Đã nhận thưởng hằng ngày","Link copied":"Đã sao chép liên kết","Proof sent. Points arrive after review.":"Đã gửi bằng chứng. Điểm sẽ được cộng sau khi xét duyệt.","Request sent. Waiting for approval.":"Đã gửi yêu cầu. Đang chờ phê duyệt.","Enter a task title":"Nhập tiêu đề nhiệm vụ","Enter a valid link starting with https://":"Nhập liên kết hợp lệ bắt đầu bằng https://","Not enough credit. Please deposit first.":"Không đủ tín dụng. Vui lòng nạp tiền trước.","Enter a valid number, like 03001234567":"Nhập số hợp lệ, ví dụ 03001234567","Enter the transaction ID":"Nhập mã giao dịch","Login required":"Cần đăng nhập","Not enough credit":"Không đủ tín dụng","Not enough points":"Không đủ điểm","Invalid account number":"Số tài khoản không hợp lệ","Task not available":"Nhiệm vụ không khả dụng","You cannot do your own task":"Bạn không thể làm nhiệm vụ của chính mình","Task is full":"Nhiệm vụ đã đủ người","This account is blocked. Please contact support in Help.":"Tài khoản này đã bị khóa. Vui lòng liên hệ hỗ trợ trong mục Trợ giúp.","Too many messages. Please wait a while.":"Quá nhiều tin nhắn. Vui lòng chờ một lát.","Invalid login credentials":"Thông tin đăng nhập không hợp lệ","User already registered":"Người dùng đã được đăng ký","Email not confirmed":"Email chưa được xác nhận","Withdrawals":"Rút tiền","Deposits":"Nạp tiền","History":"Lịch sử","No withdrawals yet.":"Chưa có lần rút tiền nào.","No deposits yet.":"Chưa có lần nạp tiền nào.","Confirm email":"Xác nhận email","Confirm password":"Xác nhận mật khẩu","Show password":"Hiện mật khẩu","Hide password":"Ẩn mật khẩu","Emails do not match":"Email không khớp","Passwords do not match":"Mật khẩu không khớp","Enter a valid email":"Nhập email hợp lệ","Withdraw to":"Rút về","Close":"Đóng","Skip":"Bỏ qua","Language":"Ngôn ngữ","Notifications":"Thông báo","Help and support":"Trợ giúp và hỗ trợ","Invite friends":"Mời bạn bè","Join now":"Tham gia ngay","Something went wrong.":"Đã xảy ra lỗi.","Could not load your account.":"Không thể tải tài khoản của bạn.","Forgot password?":"Quên mật khẩu?","Lucky Draw":"Quay thưởng may mắn","Try again":"Thử lại","Open draws":"Lượt quay đang mở","Past winners":"Người thắng trước đây","Your points:":"Điểm của bạn:","Join":"Tham gia","Joined ✔":"Đã tham gia ✔","Joined ✔ Good luck 🍀":"Đã tham gia ✔ Chúc may mắn 🍀","View all draws":"Xem tất cả lượt quay","Entries closed":"Đã đóng đăng ký","Winner coming soon":"Sắp công bố người thắng","Free entry":"Tham gia miễn phí","Next draw coming soon ✨":"Lượt quay tiếp theo sắp diễn ra ✨","No draws right now. Check back soon!":"Hiện chưa có lượt quay. Hãy quay lại sau!","No winners yet.":"Chưa có người thắng.","🎉 Congratulations! You won a lucky draw.":"🎉 Chúc mừng! Bạn đã trúng thưởng may mắn.","Change password":"Đổi mật khẩu","Current password":"Mật khẩu hiện tại","New password":"Mật khẩu mới","Confirm new password":"Xác nhận mật khẩu mới","Update password":"Cập nhật mật khẩu","Password updated":"Đã cập nhật mật khẩu","Reset password":"Đặt lại mật khẩu","Send code":"Gửi mã","Change email":"Đổi email","Enter the code":"Nhập mã","Resend code":"Gửi lại mã","Password changed ✅":"Đã đổi mật khẩu ✅","Continue with Google":"Tiếp tục với Google","Close task & refund":"Đóng nhiệm vụ và hoàn tiền","Close this task?":"Đóng nhiệm vụ này?","Close & refund":"Đóng và hoàn tiền","Invite friends 🤝":"Mời bạn bè 🤝","Congratulations!":"Chúc mừng!","You won the Lucky Draw":"Bạn đã trúng Quay thưởng may mắn","Awesome! 🎉":"Tuyệt! 🎉","Join this draw?":"Tham gia lượt quay này?","You joined the draw. Good luck! 🍀":"Bạn đã tham gia lượt quay. Chúc may mắn! 🍀","You receive":"Bạn nhận được","Fee":"Phí","No fee":"Không mất phí","Choose an amount":"Chọn số tiền","Confirm withdrawal":"Xác nhận rút tiền","Confirm & send":"Xác nhận và gửi","View all":"Xem tất cả","Withdrawals & deposits":"Rút tiền và nạp tiền","In review":"Đang xét duyệt","Completed":"Đã hoàn thành","available":"khả dụng","Website":"Trang web","Users":"Người dùng","Website tasks":"Nhiệm vụ của trang web","Users' tasks":"Nhiệm vụ của người dùng","About and contact":"Giới thiệu và liên hệ","Terms & Conditions":"Điều khoản và Điều kiện","About CrownEarn":"Về CrownEarn","Contact us":"Liên hệ với chúng tôi","Your safety":"An toàn của bạn","CrownEarn is a task platform. Complete simple tasks such as app installs, sign-ups and surveys, earn points, and withdraw to JazzCash or Easypaisa after review.":"CrownEarn là nền tảng nhiệm vụ. Làm các nhiệm vụ đơn giản như cài ứng dụng, đăng ký và khảo sát, kiếm điểm, rồi rút về JazzCash hoặc Easypaisa sau khi được xét duyệt.","Create a free account.":"Tạo tài khoản miễn phí.","Pick a task, do it, and send a screenshot as proof.":"Chọn nhiệm vụ, thực hiện và gửi ảnh chụp màn hình làm bằng chứng.","A person checks your proof and your points are added.":"Một người sẽ kiểm tra bằng chứng và điểm của bạn được cộng.","Withdraw your earnings to JazzCash or Easypaisa.":"Rút thu nhập về JazzCash hoặc Easypaisa.","We never ask for your password, card details or PIN.":"Chúng tôi không bao giờ hỏi mật khẩu, thông tin thẻ hoặc mã PIN của bạn.","One person, one account.":"Một người, một tài khoản.","Proofs and messages are private.":"Bằng chứng và tin nhắn được giữ riêng tư.","Contact details will be added soon. After you log in, use the Customer Service chat.":"Thông tin liên hệ sẽ sớm được bổ sung. Sau khi đăng nhập, hãy dùng chat Chăm sóc khách hàng."},"p":{"0":"Xin chào, $1 👋","2":"Chuỗi $1 ngày 🔥","3":"Nhận thưởng hằng ngày +$1","4":"$1 điểm · PKR $2","5":"$1 khả dụng · mọi bằng chứng đều được xét duyệt","7":"$1 nhiệm vụ xong · $2 lần rút","8":"$1 điểm · $2 điểm = PKR 1","9":"Kiếm thêm $1 điểm để rút tiền","10":"PKR $1","11":"+PKR $1","12":"$1 điểm","13":"✅ Đã thanh toán PKR $1 qua $2","14":"Mã giao dịch: $1","17":"Bạn bè của bạn ($1)","21":"$1 (bạn)","23":"PKR $1 mỗi nhiệm vụ · $2 người · $3","24":"$1 / $2 hoàn thành","28":"Số tiền nạp tối thiểu là PKR $1","29":"Số tiền rút tối thiểu là $1 điểm","30":"Hiện thêm ($1)","31":"🏆 $1 điểm · PKR $2","32":"🏆 $1 điểm","33":"≈ PKR $1","34":"Phí tham gia: $1 điểm","35":"$1 người tham gia","36":"Kết thúc: $1","37":"+$1 điểm","38":"🎉 $1 đã thắng $2 điểm"}}};
const RX=["^Hello, (.+) 👋$", "^CrownEarn says: Great job! Only (\\d+) points left to withdraw 💪$", "^(\\d+)-day streak 🔥$", "^Claim daily bonus \\+(\\d+)$", "^([+-]?\\d+) pts · PKR (\\d+)$", "^(\\d+) available · every proof is reviewed$", "^(.+) · Level (\\d+)$", "^(\\d+) tasks done · (\\d+) withdrawals$", "^(\\d+) pts · (\\d+) pts = PKR 1$", "^Earn (\\d+) more points to withdraw$", "^PKR (\\d+)$", "^\\+PKR (\\d+)$", "^([+-]?\\d+) pts$", "^✅ PKR (\\d+) paid via (.+)$", "^Transaction ID: (.+)$", "^\\+ (\\d+) pts when a friend completes (\\d+) tasks$", "^3\\. You get (\\d+)% extra on every approved task\\. For example, a friend earns 500 pts and you get (\\d+) pts\\. It does not reduce their earnings\\.$", "^Your friends \\((\\d+)\\)$", "^· ID (.+)$", "^Joined (.+) · (\\d+) tasks done · (active|not started yet)$", "^My badges · Level (\\d+)$", "^(.+) \\(you\\)$", "^You: #(\\d+) · (\\d+) pts$", "^PKR (\\d+) per task · (\\d+) people · (.+)$", "^(\\d+) \\/ (\\d+) done$", "^edited · (.+)$", "^After review, PKR (\\d+) will reach your (.+)$", "^\\+(\\d+) points · keep your streak going!$", "^Minimum deposit is PKR (\\d+)$", "^Minimum withdrawal is (\\d+) points$", "^Show more \\((\\d+)\\)$", "^🏆 (\\d+) pts · PKR ([\\d.]+)$", "^🏆 (\\d+) pts$", "^≈ PKR ([\\d.]+)$", "^Entry: (\\d+) pts$", "^(\\d+) joined$", "^Ends: (.+)$", "^\\+(\\d+) pts$", "^🎉 (.+) won (\\d+) pts$"].map(s=>new RegExp(s));
const ORDER=['en','ur','hi','bn','ar','id','tr','es','fr','pt','ru','sw','tl','vi'],NAMES={en:'English',ur:'اردو'};
for(const c in D)NAMES[c]=D[c].n;
const tr=(lang,k)=>{const x=D[lang];if(!x)return null;if(x.d[k]!=null)return x.d[k];
 for(const i in x.p){const m=k.match(RX[i]);if(m)return x.p[i].replace(/\$(\d)/g,(_,d)=>{let v=m[+d];if(+i===23&&d==='3'){const t=tr(lang,v);if(t!=null)v=t}return v})}
 let m=k.match(/^([^\sA-Za-z0-9+\-.:(#]+) (.+)$/);if(m&&x.d[m[2]]!=null)return m[1]+' '+x.d[m[2]];
 m=k.match(/^(.+?) ([^\sA-Za-z0-9+\-.:)]+)$/);if(m&&x.d[m[1]]!=null)return x.d[m[1]]+' '+m[2];return null};
window.CE_TR=tr;
window.CE_LANGNAME=()=>{let l='en';try{l=localStorage.getItem('lang')||'en'}catch(e){}return NAMES[l]||'English'};
window.CE_SETLANG=c=>{try{localStorage.setItem('lang',c)}catch(e){}location.reload()};
window.CE_PICK=()=>{let cur='en';try{cur=localStorage.getItem('lang')||'en'}catch(e){}
 const rows=ORDER.map(c=>`<button class="${c===cur?'g':'o'} w" style="margin:0;padding:12px 10px;display:flex;justify-content:space-between;align-items:center;gap:6px;text-align:start;font-size:14px" onclick="CE_SETLANG('${c}')"><span>${NAMES[c]}</span><span>${c===cur?'✔':''}</span></button>`).join('');
 sheet('🌐 Language','','<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px">'+rows+'</div>','','')};
})();

/* ===== About / Contact (login page footer + settings row) ===== */
(function(){
const U=()=>{try{return localStorage.getItem('lang')==='ur'}catch(e){return false}};
const T=(e,u)=>U()?u:e;
const okMail=x=>/^[^\s@]{1,64}@[^\s@]{1,200}\.[^\s@]{2,}$/.test(x||'');
window.CE_about=async function(){
 let c={};try{const r=await sb.rpc('public_contact');if(r&&r.data&&typeof r.data==='object')c=r.data}catch(e){}
 const em=String(c.em||'').trim(),wa=String(c.wa||'').replace(/[^\d]/g,'');
 const li=a=>a.map(x=>`<li style="margin:6px 0">${x}</li>`).join('');
 const btns=[];
 if(okMail(em))btns.push(`<a class="o w" style="display:block;text-align:center;margin:6px 0;text-decoration:none" href="mailto:${esc(em)}">✉️ ${esc(em)}</a>`);
 if(wa.length>=8&&wa.length<=15)btns.push(`<a class="o w" style="display:block;text-align:center;margin:6px 0;text-decoration:none" href="https://wa.me/${wa}" target="_blank" rel="noopener">💬 WhatsApp</a>`);
 const contact=btns.length?btns.join(''):`<div class="mute">${T('Contact details will be added soon. After you log in, use the Customer Service chat.','رابطے کی تفصیل جلد شامل ہوگی۔ لاگ اِن کے بعد کسٹمر سروس چیٹ استعمال کریں۔')}</div>`;
 const html=`<div class="gd" style="text-align:start">
 <p>${T('CrownEarn is a task platform. Complete simple tasks such as app installs, sign-ups and surveys, earn points, and withdraw to JazzCash or Easypaisa after review.','کراؤن ارن ایک ٹاسک پلیٹ فارم ہے۔ ایپ انسٹال، سائن اپ اور سروے جیسے آسان ٹاسک کریں، پوائنٹس کمائیں، اور جانچ کے بعد JazzCash یا Easypaisa میں نکلوائیں۔')}</p>
 <b>${T('How it works','یہ کیسے کام کرتا ہے')}</b>
 <ol style="margin:6px 0 10px;padding-inline-start:20px">${li([T('Create a free account.','مفت اکاؤنٹ بنائیں۔'),T('Pick a task, do it, and send a screenshot as proof.','ٹاسک چنیں، کریں، اور ثبوت کا اسکرین شاٹ بھیجیں۔'),T('A person checks your proof and your points are added.','ایک شخص آپ کا ثبوت جانچتا ہے اور پوائنٹس شامل ہو جاتے ہیں۔'),T('Withdraw your earnings to JazzCash or Easypaisa.','کمائی JazzCash یا Easypaisa میں نکلوائیں۔')])}</ol>
 <b>${T('Your safety','آپ کی حفاظت')}</b>
 <ul style="margin:6px 0 10px;padding-inline-start:20px">${li([T('We never ask for your password, card details or PIN.','ہم آپ سے کبھی پاس ورڈ، کارڈ کی تفصیل یا پن نہیں مانگتے۔'),T('One person, one account.','ایک شخص، ایک اکاؤنٹ۔'),T('Proofs and messages are private.','ثبوت اور پیغام نجی ہیں۔')])}</ul>
 <b>${T('Contact us','ہم سے رابطہ')}</b>${contact}
 <button class="o w" style="margin-top:8px" onclick="closeW();CE_openTerms&&CE_openTerms()">${T('Terms & Conditions','شرائط و ضوابط')}</button></div>`;
 sheet(T('About CrownEarn','کراؤن ارن کے بارے میں'),'',html,T('Close','بند کریں'),'closeW()');
};
function foot(){
 const c=document.querySelector('#app .card');if(!c||document.getElementById('ce-foot'))return;
 c.insertAdjacentHTML('beforeend',`<div id="ce-foot" style="margin-top:14px;padding-top:12px;border-top:1px solid var(--line,rgba(128,128,160,.25));display:flex;justify-content:center;gap:18px;flex-wrap:wrap;font-size:13px"><a href="#" onclick="CE_about();return false" style="color:var(--pri)">${T('About and contact','ہمارے بارے میں اور رابطہ')}</a></div>`);
}
const _auth=window.auth||auth;
window.auth=auth=function(){_auth.apply(this,arguments);try{foot()}catch(e){}};
})();

/* ===== Accessibility: give every unlabeled field an aria-label (from its label or placeholder) ===== */
(function(){
let t=0;
function run(){t=0;try{document.querySelectorAll('input:not([type=hidden]):not([type=checkbox]):not([type=file]):not([aria-label]),select:not([aria-label]),textarea:not([aria-label])').forEach(e=>{
 if(e.labels&&e.labels.length)return;
 let l='',p=e.previousElementSibling;
 while(p&&!l){if(p.tagName==='LABEL')l=p.textContent;p=p.previousElementSibling}
 if(!l&&e.parentElement&&e.parentElement.previousElementSibling&&e.parentElement.previousElementSibling.tagName==='LABEL')l=e.parentElement.previousElementSibling.textContent;
 l=(l||e.placeholder||e.name||'').trim();if(l)e.setAttribute('aria-label',l.slice(0,60))})}catch(x){}}
try{new MutationObserver(()=>{if(!t)t=setTimeout(run,250)}).observe(document.body,{childList:true,subtree:true})}catch(e){}
})();
try{console.log('%cSTOP!','color:#d4182d;font-size:40px;font-weight:800');console.log('%cThis console is for developers. If someone told you to paste something here, they are trying to steal your account or money. Do not paste anything.','font-size:15px')}catch(e){}

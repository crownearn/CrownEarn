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
  html .tp button,html .ms button{color:#0f1b33}html .tp button.on,html .ms button.on,html .tp button.on i{color:#fff}html .tp button.on,html .ms button.on{background:linear-gradient(135deg,#2563eb,#06b6d4);border-color:transparent}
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
  html .qa{grid-template-columns:repeat(4,1fr);gap:0;border:1px solid rgba(255,255,255,.14);border-radius:4px}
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

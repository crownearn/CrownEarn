/* CrownEarn website themes.
   Used by the app (index.html) and by the admin panel (admin.html).
   To add a new theme later: copy one block below, change id, names and colours. Nothing else needs to change. */
(function(){
 const T=[];
 const A=(c,a)=>'rgba('+c+','+a+')';
 /* Builds the full CSS of one theme from its colours */
 const build=p=>{
  const G=p.g,G2=p.g2,G3=p.g3,H=p.hero;
  let o=(p.imp?'@import url("'+p.imp+'");':'')+':root:root:root:root{--bg:'+p.bg+';--card:'+p.card+';--ink:'+p.ink+';--mute:'+p.mute+';--pri:'+p.pri+';--pd:'+p.pd+';--gold:'+p.gold+';--gd:'+(p.gd||p.pd)+';--cy:'+p.cy+';--line:'+p.line+';--soft:'+A(G,.16)+';--grad:linear-gradient(135deg,'+p.pri+','+p.sec+')}'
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
  if(p.bt)o+='#app button.g,#app button.w,#sheet button.g,#sheet button.w,#app a.b:not(.o),body:not(.adm) nav button.on,body.adm nav button.on{color:'+p.bt+'}';
  if(p.fab)o+='html #fab{background:'+p.fab[0]+'!important;color:'+p.fab[1]+'!important;border-color:transparent!important;box-shadow:0 10px 26px '+A(p.fab[2],.45)+'!important}html #fab svg{stroke:'+p.fab[1]+'!important}html #fab svg circle{fill:'+p.fab[1]+'!important}';
  return o+(p.x||'')};
 const add=p=>T.push(p);


 /* Theme 1: the original look */
 add({id:'aurora',n:1,en:'Aurora Glass',ur:'اورورا گلاس',de:'Floating glass menu, round glowing cards (the original design)',du:'تیرتا شیشے کا مینو، گول چمکدار کارڈ (اصل ڈیزائن)',sw:['#5b8dff','#8a5cff','#050a1a'],css:''});

 /* Theme 2: gold on black, like a private bank card */
 add({id:'royal',n:2,en:'Royal Gold',ur:'شاہی سنہری',de:'Luxury bank-card look: gold foil card, flat menu bar, serif headings, shining gold buttons',du:'بینک کارڈ جیسا شاہی انداز: سنہری کارڈ، سیدھی مینو پٹی، خوبصورت عنوان، چمکتے سنہری بٹن',sw:['#f3c969','#e3a93a','#0a0805'],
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
 add({id:'neon',n:3,en:'Neon Arcade',ur:'نیون آرکیڈ',de:'Game-style: cut-corner panels, slanted buttons, hexagon logo, glowing grid background',du:'گیم جیسا انداز: کٹے کونوں والے پینل، ترچھے بٹن، چھے کونوں والا لوگو، چمکتا جال',sw:['#00e5ff','#ff2bd6','#04030c'],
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
 add({id:'emerald',n:4,topnav:true,en:'Emerald Bank',ur:'زمرد بینک',de:'Fintech app: menu tabs on TOP, shortcuts as full-width rows, flat clean cards',du:'بینکنگ ایپ جیسا: مینو اوپر، شارٹ کٹ لمبی پٹیوں میں، سادہ صاف کارڈ',sw:['#34d399','#059669','#03120d'],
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
 add({id:'rose',n:5,en:'Rose Sunset',ur:'گلابی شام',de:'Very round and soft: pill buttons, big rounded cards, round icon-only dock menu',du:'بہت گول اور نرم: گولی جیسے بٹن، بڑے گول کارڈ، صرف آئیکن والا گول مینو',sw:['#ff6b9a','#ff9a5c','#14060f'],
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

 window.CE_THEMES=T;
 window.CE_THEME_CSS=id=>{const t=T.find(x=>x.id===id);if(!t)return '';return t.css!==undefined?t.css:build(t)};
 window.CE_THEME_BG=id=>{const t=T.find(x=>x.id===id);return t&&t.bg?t.bg:'#050a1a'};
})();

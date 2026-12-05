/* CrownEarn website themes.
   Used by the app (index.html) and by the admin panel (admin.html).
   To add a new theme later: copy one block below, change id, names and colours. Nothing else needs to change. */
(function(){
 const T=[];
 const A=(c,a)=>'rgba('+c+','+a+')';
 /* Builds the full CSS of one theme from its colours */
 const build=p=>{
  const G=p.g,G2=p.g2,G3=p.g3,H=p.hero;
  let o=':root:root:root:root{--bg:'+p.bg+';--card:'+p.card+';--ink:'+p.ink+';--mute:'+p.mute+';--pri:'+p.pri+';--pd:'+p.pd+';--gold:'+p.gold+';--gd:'+(p.gd||p.pd)+';--cy:'+p.cy+';--line:'+p.line+';--soft:'+A(G,.16)+';--grad:linear-gradient(135deg,'+p.pri+','+p.sec+')}'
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
  if(p.fab)o+='#fab{background:'+p.fab[0]+'!important;color:'+p.fab[1]+'!important;box-shadow:0 10px 26px '+A(p.fab[2],.45)+'!important}#fab svg{stroke:'+p.fab[1]+'!important}#fab svg circle{fill:'+p.fab[1]+'!important}';
  return o+(p.x||'')};
 const add=p=>T.push(p);

 /* 1. Default: the original look */
 add({id:'aurora',en:'Aurora Glass',ur:'اورورا گلاس',de:'Blue and violet glass, the original look',du:'نیلا اور بنفشی شیشہ، اصل ڈیزائن',sw:['#5b8dff','#8a5cff','#050a1a'],css:''});

 /* 2. Gold on black */
 add({id:'royal',en:'Royal Gold',ur:'شاہی سنہری',de:'Black and gold, like a crown',du:'کالا اور سنہری، تاج جیسا',sw:['#f3c969','#e3a93a','#0a0805'],
  bg:'#0a0805',card:'#1a150b',card2:'#1b160c',ink:'#fff6df',mute:'#b3a37a',pri:'#f3c969',pd:'#c9962a',sec:'#e3a93a',gold:'#ffd978',cy:'#ffe9ad',line:'rgba(255,230,160,.14)',
  g:'243,201,105',g2:'227,169,58',g3:'255,233,173',hero:['#c99a35','#5a3b0a','#1a1206'],nav:'rgba(26,20,10,.8)',grad2:'linear-gradient(135deg,#ffe9ad,#f3c969)',bt:'#2a1d00',
  fab:['linear-gradient(135deg,#ffe9ad,#f3c969)','#4a3200','243,201,105']});

 /* 3. Dark with bright cyan and pink glow */
 add({id:'neon',en:'Neon Night',ur:'نیون نائٹ',de:'Dark with glowing cyan and pink',du:'اندھیرا، چمکتا نیلا اور گلابی',sw:['#00e5ff','#ff2bd6','#04030c'],
  bg:'#04030c',card:'#0e0b22',card2:'#100c26',ink:'#f2f0ff',mute:'#9a94c4',pri:'#00e5ff',pd:'#00a9c0',sec:'#ff2bd6',gold:'#ffd84d',cy:'#7df9ff',line:'rgba(125,249,255,.16)',cb:'rgba(0,229,255,.3)',
  g:'0,229,255',g2:'255,43,214',g3:'125,249,255',hero:['#7a1fff','#2a0f6b','#0a0620'],nav:'rgba(12,8,30,.82)',grad2:'linear-gradient(135deg,#7df9ff,#ff7be9)',bt:'#04121a',
  fab:['linear-gradient(135deg,#00e5ff,#ff2bd6)','#04121a','0,229,255'],
  x:'.card,.stl,.grp{box-shadow:0 0 18px rgba(0,229,255,.08),inset 0 1px 0 rgba(255,255,255,.06)}'});

 /* 4. Deep green and mint */
 add({id:'emerald',en:'Emerald Money',ur:'زمرد سبز',de:'Deep green with mint buttons',du:'گہرا سبز، پودینے جیسے بٹن',sw:['#34d399','#059669','#03120d'],
  bg:'#03120d',card:'#0b2a1f',card2:'#0d2f23',ink:'#e8fff5',mute:'#8fb8a8',pri:'#34d399',pd:'#059669',sec:'#059669',gold:'#f3c969',cy:'#a7f3d0',line:'rgba(167,243,208,.14)',
  g:'52,211,153',g2:'5,150,105',g3:'167,243,208',hero:['#10b981','#065f46','#022c22'],nav:'rgba(6,30,22,.8)',grad2:'linear-gradient(135deg,#a7f3d0,#34d399)',bt:'#03221a',
  fab:['linear-gradient(135deg,#a7f3d0,#34d399)','#03221a','52,211,153']});

 /* 5. Dark rose and orange */
 add({id:'rose',en:'Rose Sunset',ur:'گلابی شام',de:'Warm pink and orange on dark plum',du:'گہرے بینگنی پر گرم گلابی اور نارنجی',sw:['#ff6b9a','#ff9a5c','#14060f'],
  bg:'#14060f',card:'#2a0f22',card2:'#2d1125',ink:'#fff0f5',mute:'#c9a0b4',pri:'#ff6b9a',pd:'#d93d72',sec:'#ff9a5c',gold:'#ffd27a',cy:'#ffc2d9',line:'rgba(255,194,217,.15)',
  g:'255,107,154',g2:'255,154,92',g3:'255,194,217',hero:['#ff5f8f','#a62a5c','#2a0a1e'],nav:'rgba(40,12,32,.82)',grad2:'linear-gradient(135deg,#ffc2d9,#ff8fb3)',bt:'#3a0a20',
  fab:['linear-gradient(135deg,#ffc2d9,#ff8fb3)','#3a0a20','255,107,154']});

 window.CE_THEMES=T;
 window.CE_THEME_CSS=id=>{const t=T.find(x=>x.id===id);if(!t)return '';return t.css!==undefined?t.css:build(t)};
 window.CE_THEME_BG=id=>{const t=T.find(x=>x.id===id);return t&&t.bg?t.bg:'#050a1a'};
})();

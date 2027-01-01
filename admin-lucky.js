/* CrownEarn admin - "Lucky Lucky Winner": a VIP picker that only CHOOSES a name at random.
   It never gives a prize or changes anything. The admin then gives the bonus / picks the draw winner by hand.
   The spin is painted on one canvas, so the same canvas is recorded into a downloadable video (WebM). */
;(function(){
 var S={list:[],src:'draw',did:0,draws:[],busy:false,phase:'idle',pos:0,win:-1,t0:0,tw:0,total:0,dur:10500,raf:0,rec:null,chunks:[],url:'',mime:'',parts:[],last:[],layout:null,loading:false};
 var W=720,H=1080,GOLD='#f3c969',NAVY='#0b1b3d';
 function $l(id){return document.getElementById(id)}
 function rnd(n){/* unbiased random integer 0..n-1 */
  try{var a=new Uint32Array(1),lim=Math.floor(4294967296/n)*n;do{crypto.getRandomValues(a)}while(a[0]>=lim);return a[0]%n}catch(e){return Math.floor(Math.random()*n)}}
 function css(){if($l('lw-css'))return;var s=document.createElement('style');s.id='lw-css';s.textContent=
  '#lw{position:fixed;inset:0;z-index:9000;background:radial-gradient(circle at 50% 0%,#1c3a7a,#060d20 70%);overflow:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:12px 12px 90px;color:#fff}'+
  '#lw .lwb{max-width:460px;margin:0 auto}#lw .lwh{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px}#lw .lwh b{font-size:18px;color:'+GOLD+'}'+
  '#lw .lwh button{width:auto!important;margin:0!important;padding:9px 16px!important}'+
  '#lw canvas{display:block;width:100%;height:auto;border-radius:22px;border:1.5px solid rgba(243,201,105,.55);box-shadow:0 20px 50px -20px rgba(0,0,0,.8);background:#0b1b3d}'+
  '#lw .ufc{background:rgba(255,255,255,.10)!important;color:#fff!important;border:1.5px solid rgba(243,201,105,.45)!important}#lw .ufc.on{background:linear-gradient(135deg,#1d4ed8,#0e7490)!important;border-color:transparent!important}#lw .lwt{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 8px}#lw select{width:100%;margin:6px 0 8px;padding:11px;border-radius:12px;font-size:15px}'+
  '#lw .mute{color:#aab6d6;font-size:13px;margin:4px 0 8px}#lw .lwa{display:flex;gap:10px;margin:12px 0;flex-wrap:wrap}#lw .lwa button{flex:1;min-width:140px;margin:0!important;height:50px;font-size:16px}'+
  '#lw .lwr{margin-top:10px;padding:14px;border-radius:18px;background:rgba(255,255,255,.07);border:1px solid rgba(243,201,105,.4)}#lw .lwr b{color:'+GOLD+'}'+
  '.lwc{border:1.5px solid rgba(243,201,105,.6)!important;background:linear-gradient(135deg,rgba(243,201,105,.16),rgba(29,78,216,.08))!important}.lwc .ok{margin-top:10px}';
  document.head.appendChild(s)}
 /* ---------- people ---------- */
 async function loadDraws(){try{var r=await sb.from('draws').select('id,title,status').order('id',{ascending:false}).limit(60);S.draws=r.data||[]}catch(e){S.draws=[]}}
 async function loadList(){
  S.loading=true;var out=[],seen={};
  try{
   if(S.src==='draw'){
    var ids=S.did?[S.did]:S.draws.map(function(d){return d.id});
    for(var i=0;i<ids.length;i++){var r=await sb.rpc('admin_draw_entries',{p_draw:ids[i]});(r.data||[]).forEach(function(e){if(!e||seen[e.uid])return;seen[e.uid]=1;out.push({id:e.uid,name:e.uname||'Member',email:e.uemail||''})})}
   }else{
    for(var from=0;from<5000;from+=1000){
     var q=sb.from('profiles').select('id,name,email,is_admin,is_blocked,is_deleted').eq('is_admin',false).order('created_at',{ascending:true}).range(from,from+999),q2;
     q2=await q;if(q2.error&&/is_deleted/.test(q2.error.message||'')){q2=await sb.from('profiles').select('id,name,email,is_admin,is_blocked').eq('is_admin',false).order('created_at',{ascending:true}).range(from,from+999)}
     var d=q2.data||[];d.forEach(function(p){if(p.is_blocked||p.is_deleted||seen[p.id])return;seen[p.id]=1;out.push({id:p.id,name:p.name||'Member',email:p.email||''})});
     if(d.length<1000)break}
   }
  }catch(e){toast((e&&e.message)||'Could not load the names')}
  S.list=out;S.loading=false;S.layout=null;S.phase='idle';S.win=-1;note();paint(0)}
 function note(){var n=$l('lw_n');if(!n)return;n.textContent=S.loading?'Loading names…':(S.list.length+' '+(S.src==='draw'?'lucky draw players':'members')+(S.list.length<2?' - need at least 2 to spin':''));var g=$l('lw_go');if(g)g.disabled=S.loading||S.busy||S.list.length<2}
 /* ---------- drawing ---------- */
 function layout(){
  if(S.layout&&S.layout.n===S.list.length)return S.layout;
  var n=Math.max(1,S.list.length),gx=30,gy=200,gw=660,gh=730,gap=n>120?3:n>40?5:9,best=null;
  for(var c=1;c<=28;c++){var rows=Math.ceil(n/c),cw=(gw-(c-1)*gap)/c,ch=(gh-(rows-1)*gap)/rows;if(cw<6||ch<6)continue;var sc=Math.min(cw/2.1,ch);if(!best||sc>best.sc)best={c:c,rows:rows,cw:cw,ch:ch,sc:sc}}
  if(!best){best={c:28,rows:Math.ceil(n/28),cw:20,ch:8,sc:8}}
  var d=(best.ch>=62&&best.cw>=150)?2:(best.ch>=30&&best.cw>=84)?1:0;
  S.layout={n:n,gx:gx,gy:gy,gap:gap,c:best.c,rows:best.rows,cw:best.cw,ch:best.ch,detail:d};return S.layout}
 function rr(x,c,y,w,h,r){x.beginPath();x.moveTo(c+r,y);x.arcTo(c+w,y,c+w,y+h,r);x.arcTo(c+w,y+h,c,y+h,r);x.arcTo(c,y+h,c,y,r);x.arcTo(c,y,c+w,y,r);x.closePath()}
 function fit(x,t,mw){t=String(t||'');if(x.measureText(t).width<=mw)return t;while(t.length>1&&x.measureText(t+'…').width>mw)t=t.slice(0,-1);return t+'…'}
 function crown(x,cx,cy,s,a){x.save();x.translate(cx,cy);x.scale(s,s);x.globalAlpha=a==null?1:a;var g=x.createLinearGradient(0,-30,0,30);g.addColorStop(0,'#fff1b8');g.addColorStop(.5,'#f3c969');g.addColorStop(1,'#b07a12');x.fillStyle=g;x.beginPath();x.moveTo(-34,22);x.lineTo(-40,-18);x.lineTo(-18,0);x.lineTo(0,-30);x.lineTo(18,0);x.lineTo(40,-18);x.lineTo(34,22);x.closePath();x.fill();x.fillStyle='#8a5a06';x.fillRect(-34,22,68,9);x.fillStyle='#e11d48';x.beginPath();x.arc(0,-2,5,0,7);x.fill();x.restore()}
 function cellXY(i){var L=layout(),r=Math.floor(i/L.c),c=i%L.c,cnt=(r===L.rows-1)?(L.n-r*L.c):L.c,off=(L.c-cnt)*(L.cw+L.gap)/2;return{x:L.gx+off+c*(L.cw+L.gap),y:L.gy+r*(L.ch+L.gap)}}
 function paint(now){
  var cv=$l('lw_c');if(!cv)return;var x=cv.getContext('2d'),L=layout();
  var bg=x.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#16306b');bg.addColorStop(.55,'#0b1b3d');bg.addColorStop(1,'#060d20');x.fillStyle=bg;x.fillRect(0,0,W,H);
  /* frame */
  x.strokeStyle='rgba(243,201,105,.75)';x.lineWidth=4;rr(x,14,14,W-28,H-28,30);x.stroke();x.strokeStyle='rgba(243,201,105,.25)';x.lineWidth=1.5;rr(x,24,24,W-48,H-48,24);x.stroke();
  /* header */
  crown(x,W/2,72,1.25);x.textAlign='center';x.fillStyle=GOLD;x.font='900 36px system-ui,Segoe UI,Arial';x.fillText('LUCKY  WINNER',W/2,138);
  x.fillStyle='rgba(255,255,255,.7)';x.font='600 19px system-ui,Arial';x.fillText('CrownEarn  ·  '+S.list.length+(S.src==='draw'?' lucky draw players':' members'),W/2,170);
  /* cells */
  var sel=S.phase==='idle'?-1:Math.floor(S.pos)%Math.max(1,S.list.length);if(S.phase==='win')sel=S.win;
  for(var i=0;i<S.list.length;i++){
   var p=cellXY(i),u=S.list[i],on=(i===sel),d=(sel-i+S.list.length)%S.list.length,trail=S.phase==='spin'&&d>0&&d<4?(4-d)/4:0;
   rr(x,p.x,p.y,L.cw,L.ch,Math.min(10,L.ch/4));
   if(on){var g=x.createLinearGradient(p.x,p.y,p.x,p.y+L.ch);g.addColorStop(0,'#fff1b8');g.addColorStop(1,'#f3c969');x.save();x.shadowColor='rgba(255,214,102,.95)';x.shadowBlur=26;x.fillStyle=g;x.fill();x.restore()}
   else{x.fillStyle=trail?'rgba(243,201,105,'+(.12+trail*.3)+')':'rgba(255,255,255,.075)';x.fill();x.strokeStyle='rgba(243,201,105,.30)';x.lineWidth=1;x.stroke()}
   if(L.detail>=1){
    var fs=Math.max(9,Math.min(L.detail===2?26:20,L.ch*(L.detail===2?.30:.42)));x.textAlign='center';x.fillStyle=on?NAVY:'#fff';x.font='800 '+fs+'px system-ui,Arial';
    if(L.detail===2){x.fillText(fit(x,u.name,L.cw-14),p.x+L.cw/2,p.y+L.ch*.44);x.font='600 '+Math.max(9,fs*.62)+'px system-ui,Arial';x.fillStyle=on?'#3a2a00':'rgba(255,255,255,.7)';x.fillText(fit(x,u.email,L.cw-14),p.x+L.cw/2,p.y+L.ch*.76)}
    else x.fillText(fit(x,u.name,L.cw-8),p.x+L.cw/2,p.y+L.ch/2+fs/3)}
  }
  /* footer */
  x.textAlign='center';x.font='600 18px system-ui,Arial';x.fillStyle='rgba(255,255,255,.55)';x.fillText(new Date().toLocaleString([],{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}),W/2,H-48);
  if(S.phase==='spin'){x.fillStyle=GOLD;x.font='800 24px system-ui,Arial';x.fillText('Choosing…',W/2,H-86)}
  /* winner overlay */
  if(S.phase==='win'){
   var t=(now-S.tw)/1000,u2=S.list[S.win]||{name:'',email:''},k=Math.min(1,t/.6),e=1-Math.pow(1-k,3);
   x.save();x.fillStyle='rgba(4,9,24,'+(.78*e)+')';x.fillRect(0,0,W,H);
   x.translate(W/2,H/2);for(var r=0;r<16;r++){x.rotate(Math.PI/8);x.fillStyle='rgba(243,201,105,'+(.10*e)+')';x.beginPath();x.moveTo(0,0);x.lineTo(-60,-520);x.lineTo(60,-520);x.closePath();x.fill()}
   x.restore();x.save();x.translate(W/2,H/2);x.scale(.6+.4*e,.6+.4*e);x.globalAlpha=e;
   var cg=x.createLinearGradient(0,-190,0,190);cg.addColorStop(0,'#fff6cf');cg.addColorStop(1,'#f3c969');x.shadowColor='rgba(255,214,102,.9)';x.shadowBlur=40;rr(x,-300,-190,600,380,34);x.fillStyle=cg;x.fill();x.shadowBlur=0;
   x.strokeStyle='#8a5a06';x.lineWidth=3;rr(x,-286,-176,572,352,26);x.stroke();
   crown(x,0,-118,1.5);x.fillStyle='#7a4d00';x.textAlign='center';x.font='800 24px system-ui,Arial';x.fillText('W I N N E R',0,-52);
   x.fillStyle=NAVY;var fs2=46;x.font='900 '+fs2+'px system-ui,Arial';while(x.measureText(u2.name).width>540&&fs2>20){fs2-=2;x.font='900 '+fs2+'px system-ui,Arial'}x.fillText(u2.name,0,22);
   var f3=26;x.font='700 '+f3+'px system-ui,Arial';while(x.measureText(u2.email).width>540&&f3>12){f3-=1;x.font='700 '+f3+'px system-ui,Arial'}x.fillStyle='#3a2a00';x.fillText(u2.email,0,76);
   x.font='700 20px system-ui,Arial';x.fillStyle='#7a4d00';x.fillText('CrownEarn Lucky Winner',0,140);x.restore();
   /* confetti */
   if(!S.parts.length){for(var q=0;q<110;q++)S.parts.push({x:Math.random()*W,y:-Math.random()*H*.6,vx:(Math.random()-.5)*2,vy:2+Math.random()*4,s:5+Math.random()*9,c:['#f3c969','#fff1b8','#e11d48','#38bdf8','#22c55e'][q%5],r:Math.random()*6})}
   S.parts.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.r+=.15;if(p.y>H+20){p.y=-20;p.x=Math.random()*W}x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()})
  }
 }
 /* ---------- spin ---------- */
 function ease(x){return 1-Math.pow(1-x,4)}
 function frame(now){
  S.raf=requestAnimationFrame(frame);
  if(S.phase==='spin'){var k=Math.min(1,(now-S.t0)/S.dur);S.pos=S.total*ease(k);if(k>=1){S.pos=S.total;S.phase='win';S.tw=now;S.parts=[];S.win=S.total%S.list.length;done1()}}
  else if(S.phase==='win'&&now-S.tw>5200&&S.rec){stopRec()}
  paint(now)}
 function pickMime(){var c=['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm','video/mp4'];for(var i=0;i<c.length;i++){try{if(window.MediaRecorder&&MediaRecorder.isTypeSupported(c[i]))return c[i]}catch(e){}}return ''}
 function startRec(){
  S.rec=null;S.chunks=[];if(S.url){try{URL.revokeObjectURL(S.url)}catch(e){}S.url=''}
  try{var cv=$l('lw_c');if(!cv.captureStream||!window.MediaRecorder)return;S.mime=pickMime();var st=cv.captureStream(30);
   var r=new MediaRecorder(st,S.mime?{mimeType:S.mime,videoBitsPerSecond:4000000}:{videoBitsPerSecond:4000000});
   r.ondataavailable=function(e){if(e.data&&e.data.size)S.chunks.push(e.data)};
   r.onstop=function(){try{var b=new Blob(S.chunks,{type:(S.mime||'video/webm').split(';')[0]});S.url=URL.createObjectURL(b);S.size=b.size}catch(e){}S.rec=null;S.busy=false;result()};
   r.start(250);S.rec=r}catch(e){S.rec=null}}
 function stopRec(){try{if(S.rec&&S.rec.state!=='inactive')S.rec.stop()}catch(e){S.rec=null;S.busy=false;result()}}
 function done1(){result(true)}
 function result(rec){
  var r=$l('lw_r');if(!r)return;var u=S.list[S.win];if(!u)return;
  var can=!!S.url,wait=(rec&&S.rec)||(!S.url&&S.rec);
  r.innerHTML='<div class="lwr"><div>🏆 <b>'+esc(u.name)+'</b></div><div class="mute" style="margin:2px 0 8px">'+esc(u.email)+'</div>'+
   '<div class="mute">This only chose a name. Nothing was given. Now you decide: give a bonus or pick the draw winner yourself.</div>'+
   '<div class="lwa"><button class="ok" onclick="ceLwOpen(\''+esc(u.id)+'\')">Open this member</button><button class="o" onclick="ceLwCopy()">Copy email</button></div>'+
   '<div class="lwa">'+(can?'<button class="ok" onclick="ceLwDl()">⬇ Download video</button>':'<button class="o" disabled>'+(window.MediaRecorder?'Saving video…':'Video not supported on this browser')+'</button>')+'<button class="o" onclick="ceLwSpin()">Spin again</button></div></div>';
  var g=$l('lw_go');if(g){g.disabled=S.busy||S.list.length<2;g.textContent=S.phase==='win'?'🎯 Spin again':'🎯 Spin'}}
 window.ceLwSpin=function(){
  if(S.busy||S.loading||S.list.length<2){if(S.list.length<2)toast('Need at least 2 names');return}
  S.busy=true;var n=S.list.length,laps=Math.max(3,Math.ceil(44/n))+(rnd(2)),win=rnd(n);S.win=-1;S.total=laps*n+win;S.pos=0;S.phase='spin';S.parts=[];
  var r=$l('lw_r');if(r)r.innerHTML='';var g=$l('lw_go');if(g)g.disabled=true;
  startRec();S.t0=performance.now()+300;S.phase='spin';
  var cv=$l('lw_c');if(cv&&cv.scrollIntoView)cv.scrollIntoView({block:'center',behavior:'smooth'})}
 window.ceLwSrc=function(s){if(S.busy||S.src===s)return;S.src=s;var a=$l('lw_s1'),b=$l('lw_s2');if(a)a.classList.toggle('on',s==='draw');if(b)b.classList.toggle('on',s==='all');var d=$l('lw_d');if(d)d.style.display=s==='draw'?'':'none';var r=$l('lw_r');if(r)r.innerHTML='';loadList()};
 window.ceLwDraw=function(v){if(S.busy)return;S.did=Number(v)||0;var r=$l('lw_r');if(r)r.innerHTML='';loadList()};
 window.ceLwDl=function(){if(!S.url)return;var a=document.createElement('a'),d=new Date(),p=function(n){return String(n).padStart(2,'0')};a.href=S.url;a.download='CrownEarn-lucky-winner-'+d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+'-'+p(d.getHours())+p(d.getMinutes())+(/mp4/.test(S.mime)?'.mp4':'.webm');document.body.appendChild(a);a.click();a.remove()};
 window.ceLwCopy=function(){var u=S.list[S.win];if(!u)return;try{navigator.clipboard.writeText(u.email).then(function(){toast('Email copied')},function(){toast(u.email)})}catch(e){toast(u.email)}};
 window.ceLwOpen=async function(id){ceLwClose();var u=S.list.find(function(x){return x.id===id});try{tab='users';UQ=(u&&u.email||'').replace(/[^\p{L}\p{N}@.\-_ ]/gu,'');UO=null;await fetchUsers();UO=id;if(!UR.some(function(x){return x.id===id})){UO=null}else{try{await fetchDetail(id)}catch(e){}}draw()}catch(e){try{draw()}catch(x){}}};
 window.ceLwClose=function(){cancelAnimationFrame(S.raf);S.raf=0;try{if(S.rec&&S.rec.state!=='inactive'){S.rec.onstop=null;S.rec.stop()}}catch(e){}S.rec=null;S.busy=false;S.phase='idle';if(S.url){try{URL.revokeObjectURL(S.url)}catch(e){}S.url=''}var o=$l('lw');if(o)o.remove()};
 window.ceLucky=async function(){
  css();ceLwClose();S.src='draw';S.did=0;S.list=[];S.layout=null;
  var o=document.createElement('div');o.id='lw';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
  o.innerHTML='<div class="lwb"><div class="lwh"><b>🎯 Lucky Lucky Winner</b><button class="o" onclick="ceLwClose()">Close</button></div>'+
   '<div class="lwt"><button type="button" id="lw_s1" class="ufc on" onclick="ceLwSrc(\'draw\')">Lucky draw players</button><button type="button" id="lw_s2" class="ufc" onclick="ceLwSrc(\'all\')">All members</button></div>'+
   '<select id="lw_d" onchange="ceLwDraw(this.value)" aria-label="Choose a lucky draw"><option value="0">All lucky draws</option></select><div id="lw_n" class="mute">Loading names…</div>'+
   '<canvas id="lw_c" width="'+W+'" height="'+H+'"></canvas><div class="lwa"><button class="ok" id="lw_go" onclick="ceLwSpin()" disabled>🎯 Spin</button></div><div id="lw_r"></div></div>';
  document.body.appendChild(o);paint(0);S.raf=requestAnimationFrame(frame);
  await loadDraws();var sel=$l('lw_d');if(sel)sel.innerHTML='<option value="0">All lucky draws</option>'+S.draws.map(function(d){return '<option value="'+d.id+'">'+esc(d.title||('Draw '+d.id))+(d.status==='drawn'?' (finished)':'')+'</option>'}).join('');
  await loadList()};
 /* ---------- entry cards on Users and Draw tabs ---------- */
 var card='<div class="card lwc"><b>🎯 Lucky Lucky Winner</b><div class="mute" style="margin-top:4px">A VIP name picker with a recorded video. It only chooses a name - you give the prize yourself.</div><button class="ok" onclick="ceLucky()">🎯 Lucky Lucky Winner</button></div>';
 css();
 function addCard(){try{if(typeof tab==='undefined'||(tab!=='users'&&tab!=='draws'))return;var app=document.getElementById('app');if(!app||app.querySelector('.lwc'))return;var h=app.querySelector('h1');if(!h)return;var row=h.closest('.row')||h;row.insertAdjacentHTML('afterend',card)}catch(e){}}
 var _draw=window.draw;if(typeof _draw==='function'){window.draw=function(){var r=_draw.apply(this,arguments);addCard();return r}}
 /* Urdu help for the new buttons */
 try{var H1={'lucky lucky winner':'ایک VIP نام چننے والا۔ یہ صرف ایک نام چنتا ہے، انعام خود نہیں دیتا۔ سپن کی ویڈیو بھی بنتی ہے جسے ڈاؤن لوڈ کر سکتے ہیں۔','spin':'نام چننے کے لیے سپن چلاتا ہے۔ جہاں رکے وہی نام چنا جاتا ہے۔','spin again':'دوبارہ سپن چلاتا ہے اور نیا نام چنتا ہے۔','download video':'سپن کی ریکارڈ شدہ ویڈیو اپنے فون میں محفوظ کرتا ہے۔','open this member':'چنے گئے ممبر کو Users میں کھولتا ہے تاکہ آپ اسے بونس دے سکیں۔','copy email':'چنے گئے ممبر کی ای میل کاپی کرتا ہے۔','lucky draw players':'صرف وہ ممبرز جنہوں نے لکی ڈرا میں حصہ لیا۔','all members':'ویب سائٹ کے تمام ممبرز (بلاک اور ڈیلیٹ شدہ کے بغیر)۔','close':'یہ حصہ بند کر دیتا ہے۔ آپ کی محفوظ شدہ سیٹنگز وہیں رہتی ہیں۔'};
  Object.keys(H1).forEach(function(k){if(!CE_HELP[k])CE_HELP[k]=H1[k];if(CE_HELP_KEYS.indexOf(k)<0)CE_HELP_KEYS.push(k)});CE_HELP_KEYS.sort(function(a,b){return b.length-a.length})}catch(e){}
})();

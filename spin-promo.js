/* ===== spin-promo.js (member): Lucky spin (every spin costs points set by the owner) and Promo codes ===== */
(function(){
 var SP={on:false,boxes:[],price:0,used:0,max:0,claimed:false,t:0,busy:false,spinning:false};
 var COL=['#f5b301','#2563eb','#10b981','#e11d48','#8b5cf6','#f97316','#0ea5e9','#84cc16'];
 function fetchSpin(){
  if(typeof sb==='undefined'||typeof P==='undefined'||!P||SP.busy||Date.now()-SP.t<30000)return;
  SP.busy=true;SP.t=Date.now();
  sb.rpc('spin_info').then(function(r){SP.busy=false;if(r&&r.data){var d=r.data;SP.on=!!d.on;SP.boxes=Array.isArray(d.boxes)?d.boxes:[];SP.claimed=!!d.claimed;SP.price=Number(d.price)||0;SP.used=Number(d.used)||0;SP.max=Number(d.max)||0;patch()}},function(){SP.busy=false})}
 function patch(){
  try{
   if(typeof tab==='undefined'||tab!=='home')return;
   var q=document.querySelector('.qa');if(!q)return;
   var old=q.querySelector('.spt2');
   if(!(SP.on&&SP.boxes.length>=2)){if(old){old.remove();var w=q.querySelector('.spw0');if(w)w.style.display=''}return}
   var wd=q.querySelector('button[onclick*="wallet"]');
   if(wd&&!old){wd.classList.add('spw0');wd.style.display='none';
    wd.insertAdjacentHTML('beforebegin','<button class="spt2" onclick="spinOpen()"><span class="ib spib"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17M6 6l12 12M18 6L6 18"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/></svg></span>'+L('Lucky Spin','لکی اسپن')+'<i class="spf"></i></button>');old=q.querySelector('.spt2')}
   if(old){var f=old.querySelector('.spf');if(f){f.textContent=SP.claimed?L('Tomorrow','کل'):SP.price+' '+L('pts','پوائنٹ');f.className='spf'+(SP.claimed?' done':'')}}
  }catch(e){}}
 onHook('draw',function(){patch();fetchSpin()});

 function wheel(){
  var n=SP.boxes.length,seg=360/n,r=118,cx=140,cy=140,s='',bulbs='';
  var C2=['#ffd24a','#3b82f6','#34d399','#fb7185','#a78bfa','#fb923c','#38bdf8','#a3e635'];
  for(var i=0;i<n;i++){
   var a0=(i*seg-90)*Math.PI/180,a1=((i+1)*seg-90)*Math.PI/180,x0=cx+r*Math.cos(a0),y0=cy+r*Math.sin(a0),x1=cx+r*Math.cos(a1),y1=cy+r*Math.sin(a1);
   var am=((i+.5)*seg-90)*Math.PI/180,tx=cx+r*.68*Math.cos(am),ty=cy+r*.68*Math.sin(am),rot=(i+.5)*seg,c=COL[i%COL.length];if(rot>90&&rot<270)rot+=180;
   s+='<path d="M'+cx+' '+cy+' L'+x0.toFixed(1)+' '+y0.toFixed(1)+' A'+r+' '+r+' 0 0 1 '+x1.toFixed(1)+' '+y1.toFixed(1)+' Z" fill="url(#sg'+(i%COL.length)+')" stroke="rgba(255,255,255,.85)" stroke-width="1.6"/>'
    +'<text x="'+tx.toFixed(1)+'" y="'+ty.toFixed(1)+'" transform="rotate('+rot+' '+tx.toFixed(1)+' '+ty.toFixed(1)+')" text-anchor="middle" dominant-baseline="middle" fill="#fff" stroke="rgba(0,0,0,.28)" stroke-width=".6" paint-order="stroke" font-weight="800" font-size="'+(n>6?17:21)+'">'+esc(String(SP.boxes[i]))+'</text>'}
  var defs='<defs>'+COL.map(function(c,k){return '<radialGradient id="sg'+k+'" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="'+c+'" stop-opacity=".78"/><stop offset=".55" stop-color="'+c+'"/><stop offset="1" stop-color="'+c+'"/></radialGradient>'}).join('')
   +'<radialGradient id="sring" cx="50%" cy="30%" r="80%"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#f3c969"/><stop offset="1" stop-color="#b8860b"/></radialGradient><radialGradient id="shub" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e5e7eb"/></radialGradient></defs>';
  for(var k=0;k<n*2;k++){var a=(k*(360/(n*2))-90)*Math.PI/180;bulbs+='<circle class="spb2 b'+(k%2)+'" cx="'+(cx+(r+11)*Math.cos(a)).toFixed(1)+'" cy="'+(cy+(r+11)*Math.sin(a)).toFixed(1)+'" r="3.2" fill="#fffbe0"/>'}
  return '<div class="spw"><svg class="spt" viewBox="0 0 280 300" aria-hidden="true"><path d="M126 6h28l-14 26z" fill="url(#sring)" stroke="#8a5a00" stroke-width="1.5"/></svg><svg id="spsvg" viewBox="0 0 280 280" role="img" aria-label="Lucky spin wheel">'+defs
   +'<circle cx="140" cy="140" r="136" fill="url(#sring)"/><circle cx="140" cy="140" r="124" fill="#7a4e00" opacity=".35"/>'+bulbs+'<g id="spg" style="transform-origin:140px 140px">'+s+'</g>'
   +'<circle cx="140" cy="140" r="22" fill="url(#sring)" stroke="#8a5a00" stroke-width="2"/><circle cx="140" cy="140" r="14" fill="url(#shub)"/><text x="140" y="141" text-anchor="middle" dominant-baseline="middle" font-size="14">👑</text></svg></div>'}
 window.spinOpen=function(){
  if(!SP.on||SP.boxes.length<2){toast(L('The lucky spin is not available right now','لکی اسپن ابھی دستیاب نہیں'));return}
  if(SP.claimed){toast(L('You reached the spin limit for today. Come back tomorrow.','آج کی اسپن حد پوری ہو گئی۔ کل پھر آئیں۔'));return}
  if(P&&Number(P.points||0)<SP.price){toast(L('Not enough points for a spin','اسپن کے لیے پوائنٹس کم ہیں'));return}
  sheet('🎰 '+L('Lucky spin','لکی اسپن'),L('Each spin costs','ہر اسپن کی قیمت')+' '+SP.price+' '+L('points. The prize is added to your points.','پوائنٹس ہے۔ انعام آپ کے پوائنٹس میں شامل ہوگا۔'),wheel()+'<div class="mute" style="text-align:center;margin-top:6px">'+L('Your points','آپ کے پوائنٹس')+': <b>'+Number((P&&P.points)||0)+'</b>'+(SP.max>0?' · '+L('Spins today','آج کے اسپن')+': '+SP.used+'/'+SP.max:'')+'</div>',L('Spin for','گھمائیں')+' '+SP.price+' '+L('pts','پوائنٹ'),'spinGo()')};
 window.spinGo=async function(){
  if(SP.spinning)return;SP.spinning=true;
  var btn=document.querySelector('.sh .g');if(btn){btn.disabled=true;btn.textContent='…'}
  var r=await sb.rpc('spin_wheel');
  if(r.error){SP.spinning=false;toast(r.error.message);if(btn){btn.disabled=false;btn.textContent=L('Spin for','گھمائیں')+' '+SP.price+' '+L('pts','پوائنٹ')}return}
  var d=r.data||{},n=SP.boxes.length,seg=360/n,g=document.getElementById('spg'),
   reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,
   deg=360*5-(Number(d.index)+.5)*seg;
  if(g){g.style.transition=reduce?'none':'transform 4.4s cubic-bezier(.12,.7,.1,1)';g.style.transform='rotate('+deg+'deg)'}
  SP.used++;if(SP.max>0&&SP.used>=SP.max)SP.claimed=true;
  setTimeout(async function(){
   SP.spinning=false;SP.t=0;
   try{await load()}catch(e){}
   win('🎰 '+(Number(d.points)>0?L('You won!','مبارک ہو!'):L('Better luck next time','اگلی بار قسمت آزمائیں')),(Number(d.points)>0?'+'+d.points+' '+L('points','پوائنٹس'):L('This time it was 0 points.','اس بار 0 پوائنٹس نکلے۔')))},reduce?200:4700)};

 window.promoCard=function(){
  return '<div class="pcard"><div class="pcl"><span class="pci">🎟</span><div><b>'+L('Promo code','پرومو کوڈ')+'</b><small>'+L('Got a code from CrownEarn? Paste it to get points.','کراؤن ارن سے کوڈ ملا ہے؟ یہاں لکھیں اور پوائنٹس پائیں۔')+'</small></div></div>'
   +'<div class="pcr"><input id="pcw" maxlength="24" autocapitalize="characters" autocomplete="off" aria-label="'+L('Promo code','پرومو کوڈ')+'" placeholder="CE-XXXXXX"><button class="g" onclick="promoGo(\'pcw\')">'+L('Redeem','لگائیں')+'</button></div></div>'};
 window.promoGo=async function(id){
  var i=document.getElementById(id||'pcw'),c=(i&&i.value||'').trim();if(!c){toast(L('Enter a promo code','پرومو کوڈ لکھیں'));return}
  var btn=i&&i.parentNode&&i.parentNode.querySelector('button');if(btn)btn.disabled=true;
  var r=await sb.rpc('redeem_promo',{p_code:c});
  if(btn)btn.disabled=false;
  if(r.error){toast(r.error.message);return}
  if(i)i.value='';
  try{await load()}catch(e){}
  win('🎟 '+L('Promo code applied','پرومو کوڈ لگ گیا'),'+'+r.data+' '+L('points added to your account','پوائنٹس آپ کے اکاؤنٹ میں شامل ہو گئے'))};

 /* welcome bonus: the member gets it when the app is installed (or opened as an installed app) */
 var WL={done:false,busy:false,need:true,pts:0};
 function isApp(){try{return matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: window-controls-overlay)').matches||navigator.standalone===true}catch(e){return false}}
 function welcomeCheck(){
  if(WL.done||WL.busy||typeof sb==='undefined'||typeof P==='undefined'||!P||P.is_admin)return;
  if(document.querySelector('.ov,#gdp'))return;
  WL.busy=true;
  sb.rpc('welcome_info').then(function(r){WL.busy=false;WL.done=true;var d=r&&r.data;if(!d||!d.show)return;WL.pts=d.points;WL.need=d.need_install!==false;
   if(!WL.need||isApp())welcomeShow('claim');else welcomeShow('install')},function(){WL.busy=false})}
 function welcomeShow(mode){
  var old=document.getElementById('wlc');if(old)old.remove();
  var ios=/iphone|ipad|ipod/i.test(navigator.userAgent),can=!!(window.CE&&CE.bip);
  var o=document.createElement('div');o.id='wlc';o.className='ov';o.style.cssText='z-index:60;display:flex;align-items:center;justify-content:center;padding:20px';
  var sub,btn;
  if(mode==='claim'){sub=L('A welcome bonus is waiting for you','آپ کے لیے ویلکم بونس تیار ہے');btn='<button class="g w" id="wlcb" onclick="welcomeClaim()">'+L('Claim bonus','بونس حاصل کریں')+'</button>'}
  else{sub=L('Install the app on your phone and get your welcome bonus','ایپ اپنے فون میں انسٹال کریں اور ویلکم بونس حاصل کریں');
   btn=can?'<button class="g w" id="wlcb" onclick="welcomeInstall()">📲 '+L('Install app & get bonus','ایپ انسٹال کریں اور بونس لیں')+'</button>'
    :'<div class="wlch">'+(ios?L('Tap the Share button, then “Add to Home Screen”. Open the app from your home screen and the bonus arrives.','شیئر بٹن دبائیں، پھر "Add to Home Screen" چنیں۔ ہوم اسکرین سے ایپ کھولتے ہی بونس مل جائے گا۔')
      :L('Open your browser menu and choose “Install app” or “Add to Home screen”. Open the app and the bonus arrives.','براؤزر مینو کھولیں اور "Install app" یا "Add to Home screen" چنیں۔ ایپ کھولتے ہی بونس مل جائے گا۔'))+'</div>'}
  o.innerHTML='<div class="wlcb" role="dialog" aria-modal="true" aria-label="Welcome bonus"><div class="wlcg" aria-hidden="true">🎁</div><div class="wlct">'+L('Welcome to CrownEarn!','کراؤن ارن میں خوش آمدید!')+'</div><div class="wlcs">'+sub+'</div><div class="wlcp">+'+WL.pts+' <small>'+L('points','پوائنٹس')+'</small></div>'+btn+'<button class="wlcx" onclick="document.getElementById(\'wlc\').remove()">'+L('Later','بعد میں')+'</button></div>';
  document.body.appendChild(o);try{window.SFX&&SFX.play('success')}catch(e){}}
 async function welcomeGive(inst,quiet){
  var r=await sb.rpc('claim_welcome',{p_installed:!!inst});
  if(r.error){if(!quiet)toast(r.error.message);return false}
  var o=document.getElementById('wlc');if(o)o.remove();
  WL.done=true;try{await load()}catch(e){}
  win('🎁 '+L('Welcome bonus claimed','ویلکم بونس مل گیا'),'+'+r.data+' '+L('points added to your account','پوائنٹس آپ کے اکاؤنٹ میں شامل ہو گئے'));return true}
 window.welcomeClaim=async function(){
  var b=document.getElementById('wlcb');if(b)b.disabled=true;
  var ok=await welcomeGive(isApp()||!WL.need);if(!ok&&b)b.disabled=false};
 window.welcomeInstall=async function(){
  var e=window.CE&&CE.bip;if(!e){welcomeShow('install');return}
  var b=document.getElementById('wlcb');if(b)b.disabled=true;
  try{e.prompt();var c=await e.userChoice;CE.bip=null;
   if(c&&c.outcome==='accepted'){try{localStorage.setItem('ce_wl_inst','1')}catch(x){}setTimeout(function(){welcomeGive(true)},600);return}}catch(x){}
  if(b)b.disabled=false};
 /* the browser says the app was installed -> give the bonus */
 addEventListener('appinstalled',function(){
  try{localStorage.setItem('ce_wl_inst','1')}catch(x){}
  setTimeout(function(){if(typeof sb!=='undefined'&&typeof P!=='undefined'&&P&&!P.is_admin)welcomeGive(true,true)},800)});
 onHook('draw',welcomeCheck);

 /* online status: tell the server once a minute while the app is open */
 function ping(){if(document.hidden||typeof sb==='undefined'||typeof P==='undefined'||!P)return;try{sb.rpc('touch_seen').then(function(){},function(){})}catch(e){}}
 setInterval(ping,60000);document.addEventListener('visibilitychange',function(){if(!document.hidden)ping()});setTimeout(ping,4000);

 var st=document.createElement('style');
 st.textContent='.spor{text-align:center;color:var(--mute);font-size:12px;margin:8px 0 6px}.spn{font-size:12px;text-align:center;margin-top:6px}'
  +'.spw{position:relative;width:min(300px,84vw);margin:18px auto 6px}.spw svg#spsvg{width:100%;height:auto;display:block;filter:drop-shadow(0 12px 20px rgba(0,0,0,.28))}'
  +'.spt{position:absolute;left:50%;top:-12px;width:30%;transform:translateX(-50%);z-index:3;filter:drop-shadow(0 3px 3px rgba(0,0,0,.35))}'
  +'.spb2{animation:spbl 1.2s infinite}.spb2.b1{animation-delay:.6s}@keyframes spbl{50%{opacity:.35}}@media(prefers-reduced-motion:reduce){.spb2{animation:none}}'
  +'.pcard{margin:12px 0;padding:14px;border-radius:20px;background:linear-gradient(135deg,rgba(243,201,105,.22),rgba(91,141,255,.14));border:1.5px dashed rgba(243,201,105,.9);position:relative;overflow:hidden}'
  +'.pcard:before,.pcard:after{content:"";position:absolute;top:50%;width:18px;height:18px;border-radius:50%;background:var(--bg,#fff);transform:translateY(-50%);border:1.5px dashed rgba(243,201,105,.9)}.pcard:before{left:-10px}.pcard:after{right:-10px}'
  +'.pcl{display:flex;gap:12px;align-items:center}.pci{width:44px;height:44px;border-radius:14px;display:grid;place-items:center;font-size:24px;background:linear-gradient(135deg,#ffe9ad,#f3c969);box-shadow:0 8px 16px -8px rgba(184,134,11,.8);flex:none}.pcl b{display:block;font-size:16px}.pcl small{display:block;opacity:.7;font-size:12.5px;line-height:1.4}'
  +'.pcr{display:flex;gap:8px;margin-top:12px}.pcr input{flex:1;min-width:0;margin:0!important;height:46px;text-transform:uppercase;letter-spacing:2px;text-align:center;font-weight:800;font-size:16px;border-radius:14px!important}.pcr button{height:46px;padding:0 20px;border-radius:14px}'
  +'.wlcb{width:100%;max-width:340px;border-radius:28px;padding:26px 22px 18px;text-align:center;background:linear-gradient(160deg,#fff8e1,#fff 55%);color:#2b2100;box-shadow:0 30px 60px -20px rgba(0,0,0,.6),0 0 0 1px rgba(243,201,105,.6);animation:wlin .5s cubic-bezier(.2,1.3,.4,1)}'
  +'@keyframes wlin{from{transform:scale(.7);opacity:0}}@media(prefers-reduced-motion:reduce){.wlcb{animation:none}}'
  +'.wlcg{font-size:64px;line-height:1;filter:drop-shadow(0 8px 10px rgba(184,134,11,.4))}.wlct{font-size:21px;font-weight:800;margin-top:8px}.wlcs{opacity:.7;font-size:14px;margin-top:4px}.wlcp{font-size:46px;font-weight:900;margin:12px 0 14px;background:linear-gradient(135deg,#b8860b,#f3c969);-webkit-background-clip:text;background-clip:text;color:transparent}.wlcp small{font-size:15px;font-weight:700;-webkit-text-fill-color:#8a5a00}.wlch{font-size:13px;line-height:1.8;opacity:.85;margin:6px 0 4px}.wlcx{background:none;border:0;box-shadow:none;color:#8a6d2a;margin-top:8px;font-size:13px;padding:8px}';
 document.head.appendChild(st);
})();

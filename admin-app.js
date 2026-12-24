/* ===== admin-app.js: install the panel as an app, admin phone alerts, admin password, own login screen ===== */
(function(){
 /* ----- app manifest + service worker (same sw.js as the main app: it also shows push alerts) ----- */
 try{
  if('serviceWorker' in navigator)addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})});
 }catch(e){}
 var IP=null;
 addEventListener('beforeinstallprompt',function(e){e.preventDefault();IP=e;try{if(typeof tab!=='undefined'&&tab==='settings')draw()}catch(x){}});
 addEventListener('appinstalled',function(){IP=null;try{toast('App installed')}catch(e){}});
 var standalone=function(){return (window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true};
 var isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent);

 /* ----- gentle reminder when no admin lock is set ----- */
 function lockHint(){
  try{
   var app=document.getElementById('app');if(!app||typeof tab==='undefined'||tab!=='inbox'||(typeof IBX!=='undefined'&&IBX)||document.getElementById('lkhint'))return;
   if(!window.CEL||CEL.status().on||window.ROLE&&window.ROLE!=='owner')return;
   if(localStorage.getItem('adm_lockhint')==='1')return;
   var d=document.createElement('div');d.id='lkhint';d.className='card';d.style.cssText='display:flex;align-items:center;gap:10px;margin:0 0 10px;flex-wrap:wrap';
   d.innerHTML='<span style="font-size:22px">🔐</span><div style="flex:1;min-width:150px"><b>Protect this panel</b><div class="mute" style="font-size:12px">Set a PIN, pattern or fingerprint so it asks for a code every time it opens.</div></div><button class="g" aria-label="set the admin lock" onclick="tab=\'settings\';shOpen(\'safe\');SO[\'lock\']=true;draw()">Set it</button><button class="o" aria-label="hide this reminder" onclick="try{localStorage.setItem(\'adm_lockhint\',\'1\')}catch(e){}this.parentNode.remove()">Not now</button>';
   var h1=app.querySelector('h1');if(h1)h1.insertAdjacentElement('afterend',d);else app.insertBefore(d,app.firstChild);
  }catch(e){}}
 setInterval(lockHint,1200);

 /* ----- push helpers ----- */
 var pushOk=function(){return 'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window};
 var key=function(s){var b=atob((s+'='.repeat((4-s.length%4)%4)).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(b.split('').map(function(c){return c.charCodeAt(0)}))};
 var PS={on:false,known:false};
 function pushState(){
  if(!pushOk()||Notification.permission!=='granted'){PS={on:false,known:true};return Promise.resolve()}
  return navigator.serviceWorker.ready.then(function(r){return r.pushManager.getSubscription()}).then(function(s){PS={on:!!s,known:true};if((typeof tab!=='undefined'&&tab==='settings')&&window.draw)try{draw()}catch(e){}}).catch(function(){PS={on:false,known:true}})}
 window.ceAlertsOn=async function(){
  try{
   if(!pushOk()){toast('This browser cannot show phone alerts. On iPhone, add the panel to the Home Screen first.');return}
   if(await Notification.requestPermission()!=='granted'){toast('Alerts are blocked. Allow notifications for this site in the browser settings.');return}
   var k=(D.st.find(function(x){return x.key==='vapid_public'})||{}).text_value;
   if(!k){var q=await sb.from('settings').select('text_value').eq('key','vapid_public').single();k=q.data&&q.data.text_value}
   if(!k){toast('Alert key is missing on the server');return}
   var r=await navigator.serviceWorker.ready,s=await r.pushManager.getSubscription();
   if(!s)s=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key(k)});
   var j=s.toJSON();var res=await sb.rpc('save_push_sub',{p_endpoint:j.endpoint,p_p256dh:j.keys.p256dh,p_auth:j.keys.auth,p_lang:'en'});
   if(res&&res.error)throw res.error;
   toast('Phone alerts are on for this device');PS={on:true,known:true};draw()
  }catch(e){toast('Could not turn on alerts: '+String((e&&e.message)||e).slice(0,80))}};
 window.ceAlertsOff=async function(){
  try{var r=await navigator.serviceWorker.ready,s=await r.pushManager.getSubscription();if(s){var ep=s.endpoint;await s.unsubscribe();await sb.rpc('drop_push_sub',{p_endpoint:ep})}}catch(e){}
  PS={on:false,known:true};toast('Phone alerts are off for this device');draw()};
 window.ceInstall=async function(){
  if(IP){IP.prompt();try{await IP.userChoice}catch(e){}IP=null;draw();return}
  toast(isIOS?'On iPhone: tap Share, then "Add to Home Screen"':'Open the browser menu (⋮) and choose "Install app" or "Add to Home screen"')};

 /* ----- alert switches (rows are created by SQL section 33) ----- */
 var AN=[['an_proof','🧾','New task proof from a member'],['an_task','⭐','New task waiting for review'],['an_dep','💳','New deposit'],['an_wd','💸','New withdrawal request'],['an_chat','💬','New chat message'],['an_user','👤','New member joined'],['an_dispute','⚖️','Proof dispute / appeal']];
 window.ceAnToggle=async function(k,v){await rpc('set_setting',{p_key:k,p_value:v},v?'Alert turned on':'Alert turned off')};
 window.CEAPP=function(){
  if(!PS.known)pushState();
  var sv0=function(k){return (D.st.find(function(x){return x.key===k})||{})};
  var has=sv0('an_proof').key!==undefined;
  var inst=standalone()?'<div class="row"><b>✅ Running as an app</b></div>':'<div class="mute hlp">Install the panel on your phone or computer. It opens full screen like its own app with its own icon, and you can open it any time.</div><button class="g w" style="margin-top:8px" onclick="ceInstall()">📲 Install the admin app</button>'+(isIOS?'<div class="mute hlp" style="margin-top:6px">iPhone: tap the Share button, then "Add to Home Screen".</div>':'');
  var ph=!pushOk()?'<div class="mute hlp">This browser cannot show phone alerts.'+(isIOS?' On iPhone, install the panel to the Home Screen first.':'')+'</div>':PS.on?'<div class="row"><b style="color:#12994a">✅ Phone alerts are on for this device</b><button class="o" onclick="ceAlertsOff()">Turn off</button></div>':'<div class="mute hlp">Get an alert on this device for every event below, even when the panel is closed. Alerts go only to your owner account, not to members or managers.</div><button class="g w" style="margin-top:8px" onclick="ceAlertsOn()">🔔 Turn on phone alerts</button>';
  var rows=has?AN.map(function(a){var on=Number(sv0(a[0]).value)!==0;return '<div class="row" style="padding:6px 0;gap:10px;align-items:center"><span style="flex:1;min-width:0">'+a[1]+' '+a[2]+'</span><button class="'+(on?'ok':'o')+'" aria-label="alert switch" style="min-width:64px" onclick="ceAnToggle(\''+a[0]+'\','+(on?0:1)+')">'+(on?'On':'Off')+'</button></div>'}).join(''):'<div class="mute hlp" style="color:#e11d48">To use the alert switches, run SQL section 33 once, then reload this page.</div>';
  var oo=has&&Number(sv0('an_owner_only').value)===0;
  var own=has?'<div class="row" style="padding:6px 0;gap:10px;align-items:center"><span style="flex:1;min-width:0">👑 Send alerts to the owner only</span><button class="'+(oo?'o':'ok')+'" aria-label="owner only switch" style="min-width:64px" onclick="ceAnToggle(\'an_owner_only\','+(oo?1:0)+')">'+(oo?'Off (managers too)':'On')+'</button></div>':'';
  return '<div class="card"><b>Admin app</b><div style="margin-top:8px">'+inst+'</div></div>'
   +'<div class="card"><b>Admin alerts</b><div style="margin-top:8px">'+ph+'</div><div style="margin-top:10px">'+rows+own+'</div></div>'
   +'<div class="card"><b>Admin password</b><div class="mute hlp" style="margin-top:6px">Choose your own password for this admin account. You can then sign in to the panel with your email and password (for example inside the installed app) as well as with Google. Use at least 8 characters.</div>'
   +'<label for="apw1">New password</label><input id="apw1" type="password" autocomplete="new-password" placeholder="At least 8 characters"><label for="apw2">Repeat the new password</label><input id="apw2" type="password" autocomplete="new-password"><button class="g w" style="margin-top:8px" onclick="ceSetPw()">Save the password</button></div>'};
 window.ceSetPw=async function(){
  var a=(document.getElementById('apw1')||{}).value||'',b=(document.getElementById('apw2')||{}).value||'';
  if(a.length<8){toast('Use at least 8 characters');return}
  if(a!==b){toast('The two passwords do not match');return}
  var r=await sb.auth.updateUser({password:a});
  if(r.error){toast(r.error.message);return}
  document.getElementById('apw1').value='';document.getElementById('apw2').value='';toast('Password saved. You can use it to sign in.')};

 /* ----- own login screen (used when no saved login exists, for example in the installed app) ----- */
 window.ceAdminLogin=function(){
  var app=document.getElementById('app');if(!app)return;
  app.innerHTML='<div class="card" style="max-width:420px;margin:40px auto"><div class="hd">CrownEarn Admin</div><div class="mute">Sign in with your admin account.</div>'
   +'<label for="al_em">Email</label><input id="al_em" type="email" autocomplete="username" inputmode="email"><label for="al_pw">Password</label><input id="al_pw" type="password" autocomplete="current-password">'
   +'<button class="g w" style="margin-top:10px" id="al_go">Sign in</button><button class="o w" style="margin-top:8px" id="al_gg">Continue with Google</button>'
   +'<button class="o w" style="margin-top:8px" id="al_fp">Forgot the password?</button><div class="mute hlp" style="margin-top:8px" id="al_msg"></div></div>';
  var msg=function(t){document.getElementById('al_msg').textContent=t};
  document.getElementById('al_go').onclick=async function(){
   var em=document.getElementById('al_em').value.trim(),pw=document.getElementById('al_pw').value;
   if(!em||!pw){msg('Enter your email and password');return}
   msg('Signing in…');var r=await sb.auth.signInWithPassword({email:em,password:pw});
   if(r.error){msg(r.error.message);return}location.reload()};
  document.getElementById('al_pw').addEventListener('keydown',function(e){if(e.key==='Enter')document.getElementById('al_go').click()});
  document.getElementById('al_gg').onclick=async function(){
   var r=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname}});if(r.error)msg(r.error.message)};
  document.getElementById('al_fp').onclick=async function(){
   var em=document.getElementById('al_em').value.trim();if(!em){msg('Type your email first, then press this again');return}
   var r=await sb.auth.resetPasswordForEmail(em,{redirectTo:location.origin+location.pathname.replace('admin.html','index.html')});
   msg(r.error?r.error.message:'If this email has an account, a reset link was sent.')};
 };
})();

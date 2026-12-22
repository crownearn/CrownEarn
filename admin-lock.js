/* ===== admin-lock.js: a lock screen for the admin panel (PIN, pattern, fingerprint or face).
   It is a lock on THIS phone or computer: it asks for the code every time the panel is opened, even when the
   Gmail login is already saved. The panel keeps loading behind the lock, so it is ready when you unlock.
   The code is never stored as text: only a salted, slow hash is kept in this browser.
   Real account security is still the email login (and the two-step login if you turned it on). ===== */
(function(){
 var KEY='adm_lock',TRY='adm_lock_try';
 var enc=new TextEncoder();
 var hex=function(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return('0'+x.toString(16)).slice(-2)}).join('')};
 var unhex=function(h){var a=new Uint8Array(h.length/2);for(var i=0;i<a.length;i++)a[i]=parseInt(h.substr(i*2,2),16);return a};
 var b64=function(b){var s='',u=new Uint8Array(b);for(var i=0;i<u.length;i++)s+=String.fromCharCode(u[i]);return btoa(s)};
 var unb64=function(s){var r=atob(s),u=new Uint8Array(r.length);for(var i=0;i<r.length;i++)u[i]=r.charCodeAt(i);return u};
 var rd=function(){try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){return null}};
 var wr=function(c){try{if(c)localStorage.setItem(KEY,JSON.stringify(c));else localStorage.removeItem(KEY)}catch(e){}};
 async function hash(code,salt){
  var k=await crypto.subtle.importKey('raw',enc.encode(code),'PBKDF2',false,['deriveBits']);
  return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:unhex(salt),iterations:100000},k,256))}
 function newSalt(){return hex(crypto.getRandomValues(new Uint8Array(16)))}
 function same(a,b){if(a.length!==b.length)return false;var d=0;for(var i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0}
 var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};

 /* ---------- wrong-try limiter (kept in this browser) ---------- */
 function tries(){try{return JSON.parse(localStorage.getItem(TRY)||'{}')}catch(e){return{}}}
 function waitLeft(){var t=tries();return Math.max(0,Math.ceil(((t.until||0)-Date.now())/1000))}
 function fail(){var t=tries(),n=(t.n||0)+1,o={n:n};if(n>=5)o.until=Date.now()+Math.min(900,30*Math.pow(2,Math.floor(n/5)-1))*1000;try{localStorage.setItem(TRY,JSON.stringify(o))}catch(e){}}
 function pass(){try{localStorage.removeItem(TRY)}catch(e){}}

 async function check(kind,code){
  var c=rd();if(!c||c.t!==kind)return false;
  if(waitLeft()>0)return false;
  var ok=same(await hash(code,c.s),c.h);if(ok)pass();else fail();return ok}

 /* ---------- small keypad and pattern widgets, used by the lock screen and by the setup windows ---------- */
 function keypad(host,o){
  var v='';host.innerHTML='<div class="alp" aria-live="polite"></div><div class="alg">'+[1,2,3,4,5,6,7,8,9,'⌫',0,'✓'].map(function(k){return'<button type="button" class="alk" data-k="'+k+'" aria-label="'+(k==='⌫'?'Delete':k==='✓'?'Done':k)+'">'+k+'</button>'}).join('')+'</div>';
  var dots=host.querySelector('.alp');
  function paint(){var n=Math.max(o.len||6,v.length);dots.innerHTML=Array.apply(null,Array(n)).map(function(_,i){return'<i class="'+(i<v.length?'on':'')+'"></i>'}).join('')}
  function done(){if(v.length<4)return;var x=v;v='';paint();o.done(x)}
  host.addEventListener('click',function(e){var b=e.target.closest('button[data-k]');if(!b)return;var k=b.getAttribute('data-k');
   if(k==='⌫')v=v.slice(0,-1);else if(k==='✓')return done();else if(v.length<6)v+=k;paint();if(o.len&&v.length===o.len&&o.auto)done()});
  paint();return{clear:function(){v='';paint()}}}
 function pattern(host,o){
  host.innerHTML='<div class="alpat" style="touch-action:none"><svg viewBox="0 0 240 240" aria-hidden="true"><polyline fill="none"/></svg>'+[0,1,2,3,4,5,6,7,8].map(function(i){return'<span class="alpd" data-i="'+i+'" style="left:'+(20+(i%3)*100-18)+'px;top:'+(20+Math.floor(i/3)*100-18)+'px"></span>'}).join('')+'</div>';
  var box=host.querySelector('.alpat'),line=box.querySelector('polyline'),seq=[],drag=false,pt=null;
  var pos=function(i){return[20+(i%3)*100,20+Math.floor(i/3)*100]};
  function draw(){var p=seq.map(function(i){return pos(i).join(',')});if(drag&&pt)p.push(pt.join(','));line.setAttribute('points',p.join(' '));box.querySelectorAll('.alpd').forEach(function(d){d.classList.toggle('on',seq.indexOf(+d.getAttribute('data-i'))>=0)})}
  function at(e){var r=box.getBoundingClientRect(),k=240/r.width,x=(e.clientX-r.left)*k,y=(e.clientY-r.top)*k;pt=[x,y];
   for(var i=0;i<9;i++){var p=pos(i);if(Math.hypot(p[0]-x,p[1]-y)<30&&seq.indexOf(i)<0){seq.push(i);if(navigator.vibrate)try{navigator.vibrate(8)}catch(_){}}}draw()}
  box.addEventListener('dragstart',function(e){e.preventDefault()});box.addEventListener('selectstart',function(e){e.preventDefault()});box.addEventListener('pointerdown',function(e){e.preventDefault();drag=true;seq=[];try{box.setPointerCapture(e.pointerId)}catch(_){}at(e)});
  box.addEventListener('pointermove',function(e){if(drag)at(e)});
  var end=function(){if(!drag)return;drag=false;pt=null;draw();var s=seq.slice();setTimeout(function(){seq=[];draw()},350);if(s.length>=4)o.done(s.join('-'));else if(s.length)o.short&&o.short()};
  box.addEventListener('pointerup',end);box.addEventListener('pointercancel',end);return{clear:function(){seq=[];draw()}}}

 /* ---------- the lock screen ---------- */
 var ov=null,hiddenAt=0;
 function unlock(){if(ov){ov.remove();ov=null}document.documentElement.classList.remove('adm-locked')}
 function lock(){
  var c=rd();if(!c||ov)return;
  ov=document.createElement('div');ov.id='adm-lock';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Admin panel is locked');
  ov.innerHTML='<div class="alc"><div class="ali" aria-hidden="true">🔒</div><b>Admin panel locked</b><div class="alm" id="alm" role="status">'+(c.t==='pin'?'Enter your PIN':'Draw your pattern')+'</div><div id="alw"></div>'
   +(c.bio?'<button type="button" class="alb" id="alb">👆 Use fingerprint or face</button>':'')+'<button type="button" class="alf" id="alf">Forgot the code? Log out</button></div>';
  document.documentElement.appendChild(ov);document.documentElement.classList.add('adm-locked');
  var msg=ov.querySelector('#alm'),host=ov.querySelector('#alw');
  var bad=function(t){msg.textContent=t;msg.classList.add('bad');ov.querySelector('.alc').classList.remove('shake');void ov.offsetWidth;ov.querySelector('.alc').classList.add('shake');setTimeout(function(){msg.classList.remove('bad');msg.textContent=waitLeft()>0?'Wait '+waitLeft()+' seconds':(c.t==='pin'?'Enter your PIN':'Draw your pattern')},1800)};
  var go=async function(code){if(waitLeft()>0){bad('Too many tries. Wait '+waitLeft()+' seconds');return}
   if(await check(c.t,code))unlock();else bad(waitLeft()>0?'Too many tries. Wait '+waitLeft()+' seconds':'Wrong code. Try again')};
  if(c.t==='pin')keypad(host,{len:c.n,auto:true,done:go});else pattern(host,{done:go,short:function(){bad('Connect at least 4 dots')}});
  var bb=ov.querySelector('#alb');if(bb)bb.onclick=async function(){if(await bioCheck(c))unlock();else bad('Fingerprint did not match')};
  ov.querySelector('#alf').onclick=function(){
   if(!confirm('Log out of the admin panel and remove the lock from this device? You can set a new lock after you log in again.'))return;
   wr(null);pass();unlock();try{sb.auth.signOut()}catch(e){location.reload()}};
  if(c.bio&&waitLeft()===0)setTimeout(function(){if(ov&&bb)bb.focus()},50)}

 /* ---------- fingerprint / face (built into the phone; no data leaves the phone) ---------- */
 async function bioCheck(c){
  try{var r=await navigator.credentials.get({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),allowCredentials:[{id:unb64(c.bio),type:'public-key',transports:['internal']}],userVerification:'required',timeout:60000}});return !!r}catch(e){return false}}
 async function bioAvailable(){try{return !!(window.PublicKeyCredential&&await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable())}catch(e){return false}}
 async function bioEnable(){
  var c=rd();if(!c)throw new Error('Set a PIN or pattern first');
  var cred=await navigator.credentials.create({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),rp:{name:'CrownEarn admin'},user:{id:crypto.getRandomValues(new Uint8Array(16)),name:'admin',displayName:'Admin'},pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'discouraged'},timeout:60000,attestation:'none'}});
  c.bio=b64(cred.rawId);wr(c);return true}

 /* ---------- public API used by the Settings card ---------- */
 window.CEL={
  status:function(){var c=rd();return c?{on:true,type:c.t,bio:!!c.bio,after:c.after==null?60:c.after}:{on:false}},
  setPin:async function(pin){if(!/^\d{4,6}$/.test(pin))throw new Error('PIN must be 4 to 6 digits');var s=newSalt(),o=rd()||{};wr({t:'pin',s:s,h:await hash(pin,s),n:pin.length,after:o.after==null?60:o.after,bio:o.bio||null})},
  setPattern:async function(seq){if(!/^\d(-\d){3,8}$/.test(seq))throw new Error('Pattern needs at least 4 dots');var s=newSalt(),o=rd()||{};wr({t:'pat',s:s,h:await hash(seq,s),after:o.after==null?60:o.after,bio:o.bio||null})},
  setAfter:function(sec){var c=rd();if(c){c.after=sec;wr(c)}},
  enableBio:bioEnable,bioAvailable:bioAvailable,
  off:function(){wr(null);pass()},
  lockNow:function(){lock()},
  widgets:{keypad:keypad,pattern:pattern},isLocked:function(){return !!ov}};

 /* ---------- when to lock ---------- */
 lock();
 document.addEventListener('visibilitychange',function(){
  var c=rd();if(!c)return;
  if(document.hidden){hiddenAt=Date.now();return}
  var after=c.after==null?60:c.after;if(hiddenAt&&(Date.now()-hiddenAt)/1000>=after)lock()});
 window.addEventListener('pageshow',function(e){if(e.persisted)lock()});

 var st=document.createElement('style');
 st.textContent='html.adm-locked body>*:not(#adm-lock){filter:blur(14px);pointer-events:none;user-select:none}'
 +'#adm-lock{position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;padding:20px;background:var(--bg,#0b0b14);color:var(--ink,#fff);font-family:system-ui,sans-serif}'
 +'#adm-lock .alc{width:100%;max-width:320px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:10px}#adm-lock .ali{font-size:40px}'
 +'#adm-lock .alm{min-height:20px;font-size:14px;opacity:.8}#adm-lock .alm.bad{color:#ff6b81;opacity:1;font-weight:700}'
 +'.alc.shake{animation:alsh .4s}@keyframes alsh{20%{transform:translateX(-9px)}40%{transform:translateX(9px)}60%{transform:translateX(-6px)}80%{transform:translateX(6px)}}'
 +'.alp{display:flex;gap:10px;justify-content:center;min-height:16px;margin:4px 0 8px}.alp i{width:13px;height:13px;border-radius:50%;border:2px solid currentColor;opacity:.5}.alp i.on{background:currentColor;opacity:1}'
 +'.alg{display:grid;grid-template-columns:repeat(3,72px);gap:12px;justify-content:center}.alk{width:72px;height:72px;border-radius:50%;border:1px solid rgba(128,128,160,.4);background:rgba(128,128,160,.14);color:inherit;font-size:24px;font-weight:600;cursor:pointer;touch-action:manipulation}.alk:active{background:rgba(128,128,160,.4)}'
 +'.alpat{user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;position:relative;width:240px;height:240px;margin:6px auto}.alpat svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.alpat polyline{stroke:var(--pri,#6d5dfc);stroke-width:5;stroke-linecap:round;stroke-linejoin:round}'
 +'.alpd{position:absolute;width:36px;height:36px;border-radius:50%;border:2px solid rgba(128,128,160,.6);background:rgba(128,128,160,.16)}.alpd::after{content:"";position:absolute;inset:11px;border-radius:50%;background:currentColor;opacity:.55}.alpd.on{border-color:var(--pri,#6d5dfc);background:rgba(109,93,252,.3)}'
 +'#adm-lock .alb{margin-top:6px;width:100%;padding:13px;border-radius:14px;border:0;font-weight:800;font-size:15px;color:#3b2a00;background:linear-gradient(135deg,#fff1b8,#f3c969 50%,#e0a63a);cursor:pointer}'
 +'#adm-lock .alf{margin-top:8px;background:none;border:0;color:inherit;opacity:.6;text-decoration:underline;font-size:13px;cursor:pointer}';
 document.head.appendChild(st);
})();

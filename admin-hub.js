/* ===== admin-hub.js: Settings is split into 8 tool boxes (each opens as its own page) and has a search box.
   Also holds the "Admin lock" card (PIN / pattern / fingerprint). ===== */
(function(){
 var h=function(s){return esc(s==null?'':s)};
 var HUBS=[
  ['money','💰','c0','Money','Point value, withdrawals, deposits, referral, daily bonus, task fee',['wallet','wdopt','wdm','pay','referral','bonus','tasks']],
  ['earn','🎁','c3','Earning tools','Offerwall partners, missions, levels, register bonus, lucky spin and promo codes',['offers','missions','lvl','regb','spin','promo']],
  ['spec','🎉','c3','Special days','Eid, winter, new year: greeting, special missions and special lucky draw',['spec']],
  ['tools','🧰','c0','Growth and insights','Offerwall report, week compare, approve many, activity log, backup reminder',['tools']],
  ['look','🎨','c1','Website look','Theme, design, editor, instruction pages and guide videos',['theme','design','editor','gpages','gv']],
  ['talk','📣','c2','Messages and texts','Announcement, support, terms, privacy, questions and contacts',['news','terms','texts','contacts']],
  ['app','📲','c2','Phone alerts and password','Phone alerts for every event and your admin password',['app','appinfo']],
  ['safe','🛡️','c1','Safety and team','Admin lock, two-step login, maintenance, backup, reports, cleanup and team',['lock','mfa','safety','clean','team']]];
 var SH='',REG={},TIT={};
 try{SH=sessionStorage.getItem('adm_sh')||''}catch(e){}
 var setSH=function(v){SH=v;try{sessionStorage.setItem('adm_sh',v)}catch(e){}};

 /* ----- Admin lock card ----- */
 window.CELu=function(){
  var s=CEL.status();
  var row=function(l,t,fn,c){return '<button class="'+(c||'o')+'" onclick="'+fn+'">'+l+'</button>'};
  return '<div class="card"><b>Admin lock: '+(s.on?'<span style="color:#12994a">ON ('+(s.type==='pin'?'PIN':'pattern')+(s.bio?' + fingerprint':'')+')</span>':'<span style="color:#e11d48">OFF</span>')+'</b>'
   +'<div class="mute hlp">The panel asks for your code every time it is opened on this phone or computer, even if your Gmail login is saved. It keeps loading behind the lock. The lock only protects this device; it does not replace your email login.</div>'
   +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">'+row('🔢 '+(s.on&&s.type==='pin'?'Change PIN':'Set a PIN'),'',"celSetup('pin')")+row('⭕ '+(s.on&&s.type==='pat'?'Change pattern':'Set a pattern'),'',"celSetup('pat')")+'</div>'
   +(s.on?'<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">'+row('👆 '+(s.bio?'Fingerprint is on':'Add fingerprint or face'),'',"celBio()")+row('🔒 Lock now','',"CEL.lockNow()")+'</div>'
    +'<label for="cel_after" style="margin-top:10px">Ask for the code again after leaving the panel for</label><select id="cel_after" onchange="CEL.setAfter(+this.value);toast(\'Saved\')">'+[[0,'Immediately'],[60,'1 minute'],[300,'5 minutes'],[900,'15 minutes'],[3600,'1 hour']].map(function(o){return '<option value="'+o[0]+'"'+(o[0]===s.after?' selected':'')+'>'+o[1]+'</option>'}).join('')+'</select>'
    +'<button class="no w" style="margin-top:10px" onclick="celOff()">Turn the lock off</button>':'')+'</div>'};
 window.celOff=async function(){if(!await uiConfirm('Turn the lock off?','The panel will open without a code on this device.','Turn off',true))return;CEL.off();toast('Lock is off');draw()};
 window.celBio=async function(){
  if(!await CEL.bioAvailable()){toast('This device has no fingerprint or face lock available here');return}
  try{await CEL.enableBio();toast('Fingerprint is on');draw()}catch(e){toast('Could not turn it on: '+((e&&e.message)||'cancelled'))}};
 window.celSetup=function(kind){
  var first=null,step=1,title=kind==='pin'?'Set a PIN':'Set a pattern';
  var say=function(t){var m=document.getElementById('celmsg');if(m)m.textContent=t};
  xmOpen(title,'<div style="text-align:center"><div id="celmsg" class="mute" style="min-height:22px;margin-bottom:6px"></div><div id="celw"></div></div>');
  var xm=document.getElementById('xm');if(xm)xm.style.alignItems='center';
  var next=async function(code){
   if(step===1){first=code;step=2;say(kind==='pin'?'Enter the same PIN again':'Draw the same pattern again');return}
   if(code!==first){step=1;first=null;say('They did not match. Start again: '+(kind==='pin'?'choose a PIN (4 to 6 digits)':'draw a pattern'));return}
   try{if(kind==='pin')await CEL.setPin(code);else await CEL.setPattern(code);xmClose();toast(kind==='pin'?'PIN saved':'Pattern saved');draw()}catch(e){say((e&&e.message)||'Could not save')}};
  say(kind==='pin'?'Choose a PIN (4 to 6 digits), then press ✓':'Draw a pattern with at least 4 dots');
  var w=document.getElementById('celw');
  if(kind==='pin')CEL.widgets.keypad(w,{done:next});else CEL.widgets.pattern(w,{done:next,short:function(){say('Connect at least 4 dots')}})};

 /* ----- splitting the old long Settings page into tool boxes ----- */
 function keyOf(el){
  if(el.matches&&el.matches('details.grp')){var m=/SO\['(\w+)'\]/.exec(el.getAttribute('ontoggle')||'');return m?m[1]:'other'}
  if(el.id==='ce-gp')return 'gpages';if(el.id==='ce-terms-ed')return 'terms';if(el.id==='ce-contact')return 'contacts';
  if(el.classList.contains('ssg'))return 'team';
  var t=el.textContent||'';
  if(/Log out/.test(t)&&el.querySelector('button[onclick*="signOut"]'))return 'signout';
  if(/Terms/i.test(t))return 'terms';
  if(/WhatsApp|contact/i.test(t))return 'contacts';
  if(/Guide pages/i.test(t))return 'gpages';
  return 'other'}
 function titleOf(el){var s=el.querySelector&&el.querySelector('.sec');return s?s.textContent.trim():(el.textContent||'').trim().replace(/\s+/g,' ').slice(0,60)}

 var _sv=settingsV;
 settingsV=function(){
  var base=_sv();
  var teamG=grp('team','👥','c0','Team','Invite managers and viewers by Gmail, change roles',(typeof teamHtml==='function'?'<div class="card" id="teamc">'+teamHtml()+'</div>':''));
  setTimeout(function(){try{if(typeof teamLoad==='function'&&!window.TEAM)teamLoad();else if(typeof teamPaint==='function')teamPaint()}catch(e){}},50);
  var appG=grp('app','📲','c2','Phone alerts and password','Phone alerts for every event, your own admin password',window.CEAPP?CEAPP():'');
  var lockG=appG+teamG+grp('lock','🔐','c1','Admin lock','PIN, pattern or fingerprint to open this panel',CELu());
  window.CE_HUB=true;var cards='';try{cards=window.CE_CARDS?window.CE_CARDS():''}catch(e){}
  var doc=new DOMParser().parseFromString('<body>'+base+cards+lockG+'</body>','text/html');
  REG={};TIT={};var sign='';
  Array.prototype.forEach.call(doc.body.children,function(el){
   if(el.tagName==='H1')return;if(el.id==='sshub'||el.id==='ssb'||el.id==='teamc'||(el.classList&&el.classList.contains('ssg'))||(el.querySelector&&el.querySelector('#sshub,#g_en,#g_ur,#gmode')))return;var k=keyOf(el);
   if(k==='signout'){sign=el.outerHTML;return}
   if(k==='other'){k='contacts'}
   var tag=el.tagName==='DETAILS'?el.outerHTML:el.outerHTML;
   REG[k]=(REG[k]||'')+tag;TIT[k]=(TIT[k]?TIT[k]+' ':'')+titleOf(el)});
  var known={};HUBS.forEach(function(x){x[5].forEach(function(k){known[k]=1})});
  Object.keys(REG).forEach(function(k){if(!known[k])HUBS.filter(function(x){return x[0]==='talk'})[0][5].push(k),known[k]=1});
  var q='<div class="shs"><span aria-hidden="true">🔍</span><input id="shq" type="search" placeholder="Search settings, e.g. withdraw, logo, backup" aria-label="Search settings" autocomplete="off" oninput="shSearch(this.value)"><button class="o" id="shx" style="display:none" onclick="shClear()" aria-label="Clear search">✕</button></div><div id="sres"></div>';
  var cur=HUBS.filter(function(x){return x[0]===SH})[0];
  if(!cur){
   var tiles=HUBS.map(function(x){var n=x[5].filter(function(k){return REG[k]}).length;
    return '<button class="sht" aria-label="'+x[3]+'" onclick="shOpen(\''+x[0]+'\')"><span class="ic '+x[2]+'">'+x[1]+'</span><b>'+x[3]+'</b><small>'+x[4]+'</small><i aria-hidden="true">›</i></button>'}).join('');
   return '<h1>Settings</h1>'+q+'<div id="shub" class="shub">'+tiles+'</div>'+sign}
  var body=cur[5].map(function(k){return REG[k]||''}).join('');
  return '<div class="shp"><button class="o" onclick="shOpen(\'\')" style="margin-bottom:8px">← Settings</button><h1 style="margin-top:4px">'+cur[1]+' '+cur[3]+'</h1><div class="mute hlp" style="margin:-6px 0 10px">'+cur[4]+'</div>'+body+'</div>'+sign};

 window.CE_SH=function(){return SH};
 window.shOpen=function(k){if(!k){try{SO={}}catch(e){}}setSH(k);draw();scrollTo(0,0)};
 window.shClear=function(){var i=document.getElementById('shq');if(i)i.value='';shSearch('')};
 window.shSearch=function(v){
  v=String(v||'').trim().toLowerCase();var r=document.getElementById('sres'),hub=document.getElementById('shub'),x=document.getElementById('shx');if(!r)return;
  if(x)x.style.display=v?'':'none';
  if(!v){r.innerHTML='';if(hub)hub.style.display='';return}
  if(hub)hub.style.display='none';
  var out=[];
  HUBS.forEach(function(hb){hb[5].forEach(function(k){var html=REG[k];if(!html)return;
   var tmp=document.createElement('div');tmp.innerHTML=html;var text=(tmp.textContent||'').toLowerCase()+' '+(TIT[k]||'').toLowerCase();
   Array.prototype.forEach.call(tmp.querySelectorAll('input,textarea'),function(i){text+=' '+(i.getAttribute('placeholder')||'').toLowerCase()});
   if(text.indexOf(v)>=0){tmp.querySelectorAll('details').forEach(function(d){d.setAttribute('open','')});out.push('<div class="shr"><div class="shc">'+hb[1]+' '+hb[3]+'</div>'+tmp.innerHTML+'</div>')}})});
  r.innerHTML=out.length?out.join(''):'<div class="card mute" style="text-align:center">Nothing found for "'+h(v)+'". Try a shorter word.</div>'};

 var css=document.createElement('style');
 css.textContent='.shs{position:relative;display:flex;align-items:center;gap:8px;margin:2px 0 14px;padding:0 6px 0 14px;border-radius:18px;background:linear-gradient(135deg,rgba(243,201,105,.18),rgba(109,93,252,.14));border:1px solid rgba(243,201,105,.5);box-shadow:0 8px 22px -14px rgba(224,166,58,.9)}'
 +'.shs input{flex:1;min-width:0;border:0!important;background:transparent!important;box-shadow:none!important;padding:14px 4px!important;margin:0!important;font-size:15px}.shs input:focus{outline:none}.shs button{padding:6px 10px}'
 +'.shub{display:grid;grid-template-columns:1fr 1fr;gap:10px}.sht{all:unset;box-sizing:border-box;position:relative;display:flex;flex-direction:column;gap:6px;padding:14px 14px 16px;border-radius:20px;cursor:pointer;background:var(--card,rgba(128,128,160,.12));border:1px solid var(--line,rgba(128,128,160,.28));min-height:128px}'
 +'.sht:focus-visible{outline:2px solid var(--pri,#6d5dfc)}.sht:active{transform:scale(.98)}.sht .ic{width:44px;height:44px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:22px}.sht b{font-size:15px}.sht small{opacity:.7;font-size:12px;line-height:1.4}.sht i{position:absolute;inset-inline-end:12px;top:12px;font-style:normal;font-size:22px;opacity:.5}'
 +'.shr{margin-bottom:6px}.shc{font-size:11px;letter-spacing:.08em;font-weight:800;opacity:.6;margin:10px 2px 6px;text-transform:uppercase}.shp>.shc{display:none}'
 +'@media (max-width:340px){.shub{grid-template-columns:1fr}}';
 document.head.appendChild(css);
 /* switching bottom tabs always starts that page fresh: hub list closed, sections folded */
 document.addEventListener('click',function(e){try{var b=e.target.closest&&e.target.closest('#nav button');if(b){SO={};setSH('')}}catch(x){}},true);
})();

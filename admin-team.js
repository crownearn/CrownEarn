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
 let h='<b>👥 Team</b><div class="mute" style="margin:4px 0 10px">Invite a Gmail as Owner, Manager or Viewer. You can have as many owners as you like. The person sees Accept or Decline inside the app when they log in with that Gmail.</div>';
 h+='<div class="mute" style="margin-bottom:10px"><b>Owner:</b> full control, the same as you (settings, points, reset, other owners). Only invite people you fully trust. <b>Manager:</b> approves deposits, withdrawals and proofs, replies to chats, blocks users, closes tasks. <b>Viewer:</b> only looks, changes nothing. Settings, points, new tasks, draws and reset stay with you.</div>';
 if(!t)h+='<div class="mute">Loading…</div>';
 else if(t.err)h+='<div class="mute">Team could not load: '+esc(t.err)+'. Run the latest security_fixes.sql in Supabase first.</div>';
 else{
  h+=mem.map(m=>m.role==='owner'?`<div class="row" style="margin-top:8px"><div><b>${esc(m.name||'')}</b> <span class="tag" style="background:#fff3c4;color:#8a5a00">👑 owner</span>${m.me?' <span class="tag">you</span>':''}<div class="mute">${esc(m.email||'')}</div></div><div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">${m.me?'':B('no','Remove owner',`teamDemote('${m.id}')`)}</div></div>`:`<div class="row" style="margin-top:8px"><div><b>${esc(m.name||'')}</b> <span class="tag">${esc(m.role)}</span><div class="mute">${esc(m.email||'')}</div></div><div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">${m.role==='manager'?B('o','Make viewer',`teamRole('${m.id}','viewer')`):B('o','Make manager',`teamRole('${m.id}','manager')`)}${B('no','Remove member',`teamRemove('${m.id}')`)}</div></div>`).join('');
  h+=pend.map(i=>`<div class="row" style="margin-top:8px"><div><b>${esc(i.email)}</b> <span class="tag">${esc(i.role)}</span><div class="mute">Waiting for Accept</div></div>${B('no','Revoke',`teamRevoke(${+i.id})`)}</div>`).join('');
  h+=dec.slice(0,3).map(i=>`<div class="row mute" style="margin-top:8px"><span>${esc(i.email)} declined (${esc(i.role)})</span></div>`).join('');
  if(!mem.length&&!pend.length)h+='<div class="mute" style="margin-top:6px">No team members yet.</div>'}
 h+='<label>Gmail to invite</label><input id="tm_email" type="email" inputmode="email" autocomplete="off" placeholder="name@gmail.com" oninput="teamDraftRead()"><label>Role</label><select id="tm_role" onchange="teamDraftRead()"><option value="owner">Owner (full control)</option><option value="manager">Manager</option><option value="viewer">Viewer (view only)</option></select><div style="margin-top:10px">'+B('ok','Send invite','teamInvite()')+'</div>';
 return h}
function teamCard(){const app=document.getElementById('app');if(!app||document.getElementById('teamc'))return;const c=document.createElement('div');c.className='card';c.id='teamc';c.innerHTML=teamHtml();const h=app.querySelector('h1');if(h)h.insertAdjacentElement('afterend',c);else app.insertBefore(c,app.firstChild);
 const e=document.getElementById('tm_email'),r=document.getElementById('tm_role');if(e)e.value=TEAMDRAFT.email;if(r)r.value=TEAMDRAFT.role;if(!TEAM)teamLoad()}
async function teamInvite(){const d=teamDraftRead(),em=(d.email||'').trim().toLowerCase();
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){toast('Enter a valid Gmail');return}
 if(!await uiConfirm('Send this invite?',em+'\nRole: '+(d.role==='owner'?'OWNER (full control, same as you)':d.role==='manager'?'Manager':'Viewer (view only)')+'\n\nThe person must log in to the app with this exact Gmail and press Accept.','Send invite'))return;
 const k='staff_invite'+em;if(RBUSY[k])return;RBUSY[k]=1;
 try{const{error}=await sb.rpc('staff_invite',{p_email:em,p_role:d.role});if(error){toast(error.message);return}TEAMDRAFT.email='';toast('Invite sent');await teamLoad()}finally{delete RBUSY[k]}}
async function teamRole(id,role){if(!await uiConfirm('Change role?','New role: '+(role==='manager'?'Manager':'Viewer (view only)'),'Change'))return;
 const{error}=await sb.rpc('staff_set_role',{p_user:id,p_role:role});if(error){toast(error.message);return}toast('Role changed');await teamLoad()}
async function teamDemote(id){if(!await uiConfirm('Remove this owner?','They lose all owner access at once. They stay a normal member.','Remove owner',true))return;
 const{error}=await sb.rpc('staff_demote_owner',{p_user:id});if(error){toast(error.message);return}toast('Owner removed');await teamLoad()}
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
 else if(tab==='settings'){if(!window.CE_HUB)teamCard();const shx=window.CE_SH?CE_SH():'';if(window.CE_HUB&&shx!==''&&shx!=='safe'){const z=document.getElementById('rstz');if(z)z.remove()}else if(!document.getElementById('rstz'))app.insertAdjacentHTML('beforeend','<div class="card" id="rstz" style="border-color:var(--bad)"><b>⚠ Danger zone</b><div class="mute" style="margin:4px 0 10px">Wipe every user and all their data and start the website from zero. Only your owner account and your settings stay.</div><button class="no" onclick="tab=\'reset\';draw();scrollTo(0,0)">⚠ Reset the whole website</button></div>')}}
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
const IBX_DEF=[['dep','📥','Deposits','Money users sent you'],['wd','📤','Withdrawals','Users asking to be paid'],['rev','🧩','Tasks to review','Tasks users want published'],['proof','🧾','Proofs','Proofs for your own tasks'],['disp','⚖️','Rejected by owners','Check a task owner\'s rejection']];
function ibx(k){IBX=k;draw();scrollTo(0,0)}
function ibxView(html){
 try{
  const parts=html.split('<h2>'),head=parts[0],secs=parts.slice(1);
  if(secs.length!==5)return html;
  const body=secs.map(x=>x.slice(x.indexOf('</h2>')+5)),cnt=secs.map(x=>{const m=/\((\d+)\)/.exec(x.slice(0,x.indexOf('</h2>')));return m?+m[1]:0});
  const i=IBX_DEF.findIndex(d=>d[0]===IBX);
  if(i>=0){const d=IBX_DEF[i];
   return `<div class="row" style="margin-top:6px"><button class="o" onclick="ibx('')">← Back</button>${B('o','Refresh','load()')}</div><h1 style="margin:10px 0 4px">${d[1]} ${d[2]} (${cnt[i]})</h1>`+(cnt[i]?body[i]:`<div class="card" style="text-align:center;padding:26px 14px"><div style="font-size:34px">✅</div><b>All clear</b><div class="mute">Nothing is waiting here.</div></div>`)}
  const tot=cnt.reduce((a,b)=>a+b,0);
  return head+`<div class="ibx">${IBX_DEF.map((d,k)=>`<button class="ibt${cnt[k]?' has':''}" onclick="ibx('${d[0]}')"><span class="ic">${d[1]}</span> <b>${d[2]}</b> <i class="cn">${cnt[k]}</i> <span class="mute">${cnt[k]?'Tap to review':'All clear ✓'}</span></button>`).join('')}</div>`+(tot?'':'<div class="mute" style="text-align:center;margin:4px 0 12px">Nothing is waiting for you right now. 🎉</div>')
 }catch(e){return html}}
{const _dI=draw;draw=function(){if(tab!=='inbox')IBX='';_dI.apply(this,arguments)}}
{const st=document.createElement('style');st.textContent='.ibx{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:10px 0 14px}.ibt{position:relative;display:flex!important;flex-direction:column;align-items:flex-start;gap:3px;padding:16px 14px!important;min-height:112px;border-radius:18px!important;border:1px solid var(--line)!important;background:var(--card)!important;color:var(--ink)!important;text-align:left;font:inherit;box-shadow:none!important;transition:transform .12s}.ibt:active{transform:scale(.97)}.ibt .ic{font-size:28px;line-height:1}.ibt b{font-size:15px;margin-top:6px}.ibt .mute{font-size:12px}.ibt .cn{position:absolute;top:12px;right:12px;min-width:28px;height:28px;padding:0 8px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:var(--soft);color:var(--ink);font-style:normal;font-weight:800;font-size:14px}.ibt.has{border-color:var(--gold,#f3c969)!important}.ibt.has .cn{background:var(--bad,#e5484d);color:#fff}.ibt:last-child:nth-child(odd){grid-column:1/-1;flex-direction:row;flex-wrap:wrap;align-items:center;column-gap:14px;min-height:0;padding:14px 56px 14px 16px!important;background:linear-gradient(135deg,color-mix(in srgb,var(--gold,#f3c969) 14%,var(--card)),var(--card))!important}.ibt:last-child:nth-child(odd) .ic{font-size:30px}.ibt:last-child:nth-child(odd) b{margin:0;flex:1 1 auto}.ibt:last-child:nth-child(odd) .mute{flex:1 0 100%;padding-inline-start:44px;margin-top:-2px}.ibt:last-child:nth-child(odd) .cn{top:50%;transform:translateY(-50%)}';document.head.appendChild(st)}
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
 if(window.CE_HUB||tab!=='settings'||(window.ROLE&&window.ROLE!=='owner')){delete app.dataset.ss;['sshub','ssb'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});return}
 const h=app.querySelector('h1');if(!h)return;['sshub','ssb'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});
 if(SSEC){app.dataset.ss=SSEC;const d=SS_DEF.find(x=>x[0]===SSEC)||SS_DEF[0];h.insertAdjacentHTML('afterend','<div id="ssb" class="ssb"><button class="o" onclick="ssOpen(\'\')">← Settings</button><b>'+d[1]+' '+d[2]+'</b></div>')}
 else{delete app.dataset.ss;h.insertAdjacentHTML('afterend','<div id="sshub" class="ssg">'+SS_DEF.map(d=>'<button class="sst" aria-label="'+d[2].replace(/&amp;/g,'&')+'" onclick="ssOpen(\''+d[0]+'\')"><span class="i">'+d[1]+'</span><b>'+d[2]+'</b><span class="m">'+d[3]+'</span></button>').join('')+'</div>')}}
function hdrNav(){const h=document.querySelector('.ah');if(!h)return;let n=document.getElementById('hnav');
 if(!n){n=document.createElement('div');n.id='hnav';h.appendChild(n)}
 const u=document.getElementById('uhb');if(u&&u.parentNode!==n)n.appendChild(u);
 const old=document.getElementById('lgo');if(old)old.remove();
 {const o=document.getElementById('happ');if(o)o.remove()}
 if(!document.getElementById('hout'))n.insertAdjacentHTML('beforeend','<button id="hout" class="o" aria-label="Log out" onclick="sb.auth.signOut().then(()=>location.href=\'index.html\')">Log out</button>');
 const r=window.ROLE,sub=document.querySelector('.ah .as');
 if(r&&sub&&!sub.querySelector('.rb')){if(r!=='owner')sub.textContent='Control room';sub.insertAdjacentHTML('beforeend','<span class="rb '+(r==='manager'?'m':r==='viewer'?'v':'')+'">'+(r==='owner'?'👑 Owner':r==='manager'?'🛡 Manager':'👁 Viewer')+'</span>')}}
{const _d24=draw;draw=function(){if(tab!=='settings')SSEC='';_d24.apply(this,arguments);try{hdrNav();ssApply();const a=document.getElementById('app');if(a){[...a.querySelectorAll('.card')].forEach(c=>{if(c.querySelector(':scope>button[onclick*="signOut"]')&&c.querySelector('a[href="index.html"]'))c.remove()})}}catch(e){}}}
Object.assign(CE_HELP,{'← app':'ایپ پر واپس جائیں۔ آپ لاگ اِن ہی رہتے ہیں۔','log out':'ایڈمن پینل سے لاگ آؤٹ ہوں۔','team':'ٹیم کا صفحہ: مینیجر یا ویور کو دعوت بھیجیں، ان کا درجہ بدلیں یا انہیں ہٹائیں۔','guide pages':'لاگ اِن کے بعد صارفین کو دکھائی جانے والی گائیڈ کے صفحے بدلیں، نئے صفحے اور تصویر جوڑیں۔','terms & conditions':'رجسٹریشن پر صارفین جو شرائط مانتے ہیں ان کا متن بدلیں۔','support contacts':'کسٹمر سروس کے لیے وٹس ایپ نمبر اور ای میل بدلیں۔','← settings':'سیٹنگز کے بٹنوں پر واپس جائیں۔'});
['← app','log out','team','guide pages','terms & conditions','support contacts','← settings'].forEach(k=>{if(CE_HELP_KEYS.indexOf(k)<0)CE_HELP_KEYS.push(k)});CE_HELP_KEYS.sort((a,b)=>b.length-a.length);

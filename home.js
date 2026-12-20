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
function mountFabButton(){if(!P||$('fab'))return;document.body.insertAdjacentHTML('beforeend',`<button id="fab" aria-label="Customer service" onclick="openHelp()" style="position:fixed;right:14px;bottom:calc(82px + env(safe-area-inset-bottom,0px));height:52px;border-radius:26px;border:0;background:linear-gradient(135deg,#ffe9ad,#f3c969);color:#4a3200;box-shadow:0 10px 26px rgba(243,201,105,.45),inset 0 1px 0 rgba(255,255,255,.5);z-index:25;display:flex;align-items:center;gap:7px;padding:0 14px 0 10px;font-weight:800;font-size:11px;line-height:1.15"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4a3200" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.6L4 20l1-4.2A8.5 8.5 0 1 1 21 11.5Z"/><circle cx="9" cy="11.5" r="1" fill="#4a3200" stroke="none"/><circle cx="13" cy="11.5" r="1" fill="#4a3200" stroke="none"/><circle cx="17" cy="11.5" r="1" fill="#4a3200" stroke="none"/></svg><span style="text-align:left">Customer<br>Service</span><i class="bdg" id="fbd" style="position:absolute;top:-4px;right:-4px;display:none"></i><i class="dot-live" aria-hidden="true" style="border-color:#ffe9ad"></i></button>`);fabBadge();setTimeout(function(){try{guideGet()}catch(e){}},200)}
function openHelpChat(){if($('hp')||!window.Chat)return;const d=document.createElement('div');d.id='hp';d.className='ov';d.style.zIndex=40;d.onclick=e=>{if(e.target===d)closeHelp()};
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
onHook('draw',ceBlockPage);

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
 /* waiting for Cloudflare: show the seconds so the person knows what is slow, and open the check window after 6 s */
 const t0=Date.now(),bEl=()=>{const o=document.getElementById('cebusy');return o&&o.classList.contains('on')?o.querySelector('b'):null},prev=(bEl()||{}).textContent;
 const iv=setInterval(()=>{const s=Math.round((Date.now()-t0)/1000),b=bEl();if(b&&s>=3)b.textContent=L('Security check… ','سکیورٹی چیک… ')+s+'s';if(s>=6)ceCapShow(true)},1000);
 const done=()=>{clearInterval(iv);try{localStorage.setItem('ce_cap_ms',String(Date.now()-t0))}catch(e){}const b=bEl();if(b&&prev!=null)b.textContent=prev};
 return new Promise((res,rej)=>{const x={res:t=>{done();res(take())},rej:e=>{done();rej(e)},t:setTimeout(()=>{CAP.wait=CAP.wait.filter(y=>y!==x);done();ceCapShow(false);try{if(CAP.w!==null)window.turnstile.reset(CAP.w)}catch(e){}rej(new Error(ceCapMsg()))},40000)};CAP.wait.push(x)})}
onHook('authPre',ceCapStart);
/* start the check as soon as the page opens (not only when the login button is pressed) when nobody is signed in */
try{if(!Object.keys(localStorage).some(k=>/^sb-.*-auth-token$/.test(k)))window.addEventListener('load',()=>setTimeout(ceCapStart,0))}catch(e){}
function ceAuthErr(e){const m=(e&&e.message)||String(e||'');if(/captcha/i.test(m)){try{if(CAP.w!==null)window.turnstile.reset(CAP.w)}catch(x){}return L('Security check failed. ','سکیورٹی چیک ناکام ہو گیا۔ ')+m}return m}

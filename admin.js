/* ===== admin ===== */
const SB_URL='https://moumogjmoawzxgdpilyl.supabase.co',SB_KEY='sb_publishable_qkWWMMgwtQV9SqvY3FcBKw_MsaNjdTt';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* ===== VIP confirm dialog (replaces native confirm()) ===== */
function uiConfirm(title,msg,okTxt,danger){
 okTxt=okTxt||'OK';
 return new Promise(res=>{
  const id='vc'+Date.now()+Math.random().toString(36).slice(2,6);
  const wrap=document.createElement('div');wrap.id=id;
  wrap.style.cssText='position:fixed;inset:0;z-index:90;background:rgba(2,6,20,.72);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:20px';
  wrap.innerHTML='<div style="width:100%;max-width:340px;background:var(--card,#0c1530);border:1px solid var(--gold,#f3c969);border-radius:24px;padding:24px 20px;text-align:center;box-shadow:0 16px 46px rgba(0,0,0,.55),0 0 0 1px rgba(243,201,105,.22);animation:vcIn .18s ease-out">'
   +'<div style="width:54px;height:54px;margin:0 auto 12px;border-radius:50%;background:linear-gradient(145deg,#ffe9ad,#f3c969);display:flex;align-items:center;justify-content:center;box-shadow:0 6px 16px rgba(243,201,105,.45)">'
   +'<svg width="26" height="26" viewBox="0 0 100 100" aria-hidden="true"><path d="M14 72L8 30l24 20 18-30 18 30 24-20-6 42z" fill="#8a5a00"/><rect x="14" y="76" width="72" height="12" rx="5" fill="#8a5a00"/></svg></div>'
   +'<div style="font-weight:800;font-size:17px;margin-bottom:6px;color:var(--ink,#eaf0ff)">'+esc(title)+'</div>'
   +'<div style="color:var(--mute,#8d9abd);font-size:14px;white-space:pre-line;line-height:1.6">'+esc(msg)+'</div>'
   +'<div style="display:flex;gap:10px;margin-top:18px">'
   +'<button id="'+id+'c" style="flex:1;border:1px solid var(--line,rgba(255,255,255,.16));background:transparent;color:var(--ink,#eaf0ff);border-radius:13px;padding:11px 0;font:700 14px inherit;cursor:pointer">Cancel</button>'
   +'<button id="'+id+'o" style="flex:1;border:0;border-radius:13px;padding:11px 0;font:700 14px inherit;cursor:pointer;color:'+(danger?'#fff':'#4a3200')+';background:'+(danger?'linear-gradient(135deg,#ff6b7e,#e0304a)':'linear-gradient(135deg,#ffe9ad,#f3c969)')+'">'+esc(okTxt)+'</button>'
   +'</div></div>';
  document.body.appendChild(wrap);
  const done=v=>{wrap.remove();res(v)};
  wrap.onclick=e=>{if(e.target===wrap)done(false)};
  document.getElementById(id+'c').onclick=()=>done(false);
  document.getElementById(id+'o').onclick=()=>done(true);
 });
}

function toast(m){const d=document.createElement('div');d.className='toast';d.textContent=m;document.body.appendChild(d);setTimeout(()=>d.remove(),3000)}
let sb,tab='inbox',D={dep:[],wd:[],tasks:[],subs:[],users:[],st:[],name:{},task:{}};
const NUM={pkr_per_point:'PKR per point (0.01 means PKR 10 per 1000 pts)',fee_percent:'Platform fee % on user tasks',min_withdraw_points:'Minimum withdrawal (points)',min_deposit:'Minimum deposit (PKR)',daily_bonus:'Daily bonus (points)',referral_percent:'Referral commission %',referral_first_bonus:'Referral bonus (points)',referral_min_tasks:'Tasks a friend must finish before the bonus',min_task_price:'Minimum reward per task for user-made tasks (PKR)',min_task_slots:'Minimum people per user-made task',wd_max_per_day:'Most withdrawals one user can request per day (0 = no limit)',wd_max_pkr_day:'Most money one user can withdraw per day, PKR (0 = no limit)'};
const nm=id=>esc(D.name[id]||'User');
const B=(c,t,fn)=>`<button class="${c}" onclick="${fn}">${t}</button>`;
const empty='<div class="mute">Nothing pending</div>';
const RBUSY={};
const RCONF={
 review_deposit:a=>a.p_ok?['Approve this deposit?','Task credit will be added to the user.','Approve',false]:['Reject this deposit?','The user will not receive any credit.','Reject',true],
 review_withdraw:a=>a.p_ok?null:['Reject and refund?','The points go back to the user.','Reject & refund',true],
 review_submission:a=>a.p_ok?['Approve this proof?','The user will receive the reward points.','Approve',false]:null,
 review_task:a=>a.p_ok?['Approve this task?','It will go live for all users.','Approve',false]:['Reject this task?','The owner credit is refunded.','Reject',true],
 admin_close_draw:()=>['Close entries?','No one can join this draw after this.','Close entries',true]
};
async function rpc(n,a,msg){const k=n+JSON.stringify(a||{});if(RBUSY[k])return;
 const c=RCONF[n]&&RCONF[n](a||{});if(c&&!await uiConfirm(c[0],c[1],c[2],c[3]))return;
 if(RBUSY[k])return;RBUSY[k]=1;
 try{const{error}=await sb.rpc(n,a);if(error){toast(error.message);return}toast(msg||'Done');await load()}finally{delete RBUSY[k]}}
async function load(){
 const[pr,dp,wd,tk,sm,st]=await Promise.all([
  sb.from('profiles').select('id,name,points,credit_pkr,is_admin,created_at,flag').order('created_at',{ascending:false}).limit(300),
  sb.from('deposits').select('*').eq('status','pending').order('id'),
  sb.from('withdrawals').select('*').eq('status','pending').order('id'),
  sb.from('tasks').select('*').order('id',{ascending:false}).limit(200),
  sb.from('submissions').select('*').eq('status','pending').order('id').limit(200),
  sb.from('settings').select('*')]);
 if(pr.error)pr.data=(await sb.from('profiles').select('id,name,points,credit_pkr,is_admin,created_at').order('created_at',{ascending:false}).limit(300)).data;
 D={users:pr.data||[],dep:dp.data||[],wd:wd.data||[],tasks:tk.data||[],subs:sm.data||[],st:st.data||[]};
 D.name=Object.fromEntries(D.users.map(u=>[u.id,u.name]));D.flagged=Object.fromEntries(D.users.filter(u=>u.flag).map(u=>[u.id,1]));D.task=Object.fromEntries(D.tasks.map(t=>[t.id,t]));if(window.loadX)await loadX();draw()}
function inbox(){
 const rev=D.tasks.filter(t=>t.status==='review'),ps=D.subs.filter(s=>(D.task[s.task_id]||{}).owner===null);
 return `<div class="row"><h1>Inbox</h1>${B('o','Refresh','load()')}</div>
<h2>Deposits (${D.dep.length})</h2>${D.dep.map(d=>`<div class="card"><div class="row"><b>PKR ${d.amount_pkr}</b><span class="tag">${esc(d.method)}</span></div><div class="mute">${nm(d.user_id)} ${B('o','Message',`openT('${d.user_id}','Deposit PKR ${d.amount_pkr}')`)} · Txn ID: <b>${esc(d.txn_id)}</b></div><div class="row" style="margin-top:8px">${B('ok','Approve',`rpc('review_deposit',{p_id:${d.id},p_ok:true},'Credit added')`)}${B('no','Reject',`rpc('review_deposit',{p_id:${d.id},p_ok:false},'Rejected')`)}</div></div>`).join('')||empty}
<h2>Withdrawals (${D.wd.length})</h2>${D.wd.map(w=>`<div class="card"><div class="row"><b>PKR ${w.amount_pkr}</b><span class="tag">${esc(w.method)}</span></div><div class="mute">${nm(w.user_id)} ${D.flagged&&D.flagged[w.user_id]?'<span class="tag" style="background:#ffe0e6;color:#8a1f2b">⚠ shared device</span>':''} ${B('o','Message',`openT('${w.user_id}','Withdrawal PKR ${w.amount_pkr}')`)} · Send to: <b>${esc(w.account_no)}</b> · Name: <b>${esc(w.account_name||'-')}</b></div><div class="hlp mute">Send the money first, then press Mark paid.</div><div class="row" style="margin-top:8px">${B('ok','Mark paid',`rpc('review_withdraw',{p_id:${w.id},p_ok:true},'Marked paid')`)}${B('no','Reject and refund',`rpc('review_withdraw',{p_id:${w.id},p_ok:false},'Refunded to user')`)}</div></div>`).join('')||empty}
<h2>Tasks to review (${rev.length})</h2>${rev.map(t=>`<div class="card"><b>${esc(t.title)}</b><div class="mute">${nm(t.owner)} ${B('o','Message',`openT('${t.owner}','Task: ${esc(t.title).slice(0,25)}')`)} · ${esc(t.kind)} · PKR ${t.price_pkr} x ${t.slots} = PKR ${t.price_pkr*t.slots}</div><div class="mute"><a href="${esc(t.link)}" target="_blank" rel="noopener noreferrer" style="color:var(--pri)">${esc(t.link)}</a></div><div class="row" style="margin-top:8px">${B('ok','Approve',`rpc('review_task',{p_id:${t.id},p_ok:true},'Task is live')`)}${B('no','Reject',`rpc('review_task',{p_id:${t.id},p_ok:false},'Rejected and credit refunded')`)}</div></div>`).join('')||empty}
<h2>Proofs for your tasks (${ps.length})</h2>${ps.map(s=>`<div class="card"><b>${esc((D.task[s.task_id]||{}).title)}</b><div class="mute">${nm(s.user_id)} ${B('o','Message',`openT('${s.user_id}','Proof review')`)} · Proof: ${proofHtml(s.proof)}</div><div class="row" style="margin-top:8px">${B('ok','Approve',`rpc('review_submission',{p_id:${s.id},p_ok:true},'Points sent')`)}${B('no','Reject',`rpc('review_submission',{p_id:${s.id},p_ok:false},'Rejected')`)}</div></div>`).join('')||empty}`}
async function pub(){const t=$('tt').value.trim(),l=$('lk').value.trim(),p=+$('rp').value,n=+$('sl').value;
 if(t.length<5){toast('Enter a title');return}if(!/^https?:\/\/.{4,}/.test(l)){toast('Enter a link starting with https://');return}
 if(!(p>0)||!(n>0)){toast('Enter reward points and number of people');return}
 await rpc('admin_add_task',{p_title:t,p_kind:$('kd').value,p_link:l,p_points:p,p_slots:n},'Task published')}
function tasksV(){return `<h1>Add a task</h1><div class="card"><label>Type</label><select id="kd"><option>App install</option><option>Sign up</option><option>Survey</option><option>Other</option></select><label>Title</label><input id="tt" maxlength="80" placeholder="e.g. Install the app and open it"><label>Link</label><input id="lk" placeholder="https://"><label>Reward for the worker (points)</label><input id="rp" inputmode="numeric" value="500"><label>How many people can do it</label><input id="sl" inputmode="numeric" value="1000"><div style="margin-top:12px">${B('ok','Publish task','pub()')}</div></div>
<h2>All tasks</h2>${D.tasks.map(t=>`<div class="card"><div class="row"><b>${esc(t.title)}</b><span class="tag">${esc(t.status)}</span></div><div class="mute">${t.owner?nm(t.owner):'Platform'} · ${t.reward_points} pts · ${t.done_count} / ${t.slots} done</div>${!t.owner&&t.status==='live'?`<div style="margin-top:8px">${B('o','Close task',`rpc('admin_close_task',{p_id:${t.id}},'Closed')`)}</div>`:''}</div>`).join('')}`}
function usersV(){return `<h1>Users (${D.users.length})</h1>${D.users.map(u=>`<div class="card row"><div><b>${esc(u.name)}</b> ${u.is_admin?'<span class="tag">admin</span>':''} ${u.flag?'<span class="tag" style="background:#ffe0e6;color:#8a1f2b">⚠ shared device</span>':''}<div class="mute">Joined ${new Date(u.created_at).toLocaleDateString()}</div></div><div class="mute" style="text-align:right">${u.points} pts<br>Credit PKR ${u.credit_pkr}</div></div>`).join('')}`}
const sv=k=>D.st.find(x=>x.key===k)||{};
async function saveS(k){await rpc('set_setting',{p_key:k,p_value:+$('s_'+k).value},'Saved')}
async function saveGuide(l){await rpc('set_help_guide',{p_lang:l,p_text:$('g_'+l).value},'Saved')}
async function saveGMode(){await rpc('set_guide_setting',{p_key:'guide_mode',p_val:$('gmode').value},'Saved')}
async function saveGImg(){await rpc('set_guide_setting',{p_key:'guide_images',p_val:$('gimg').value},'Saved')}
async function savePay(){await rpc('set_text_setting',{p_key:'pay_number',p_text:$('s_pay').value.trim()},'Saved')}
function settingsV(){return `<h1>Settings</h1><div class="card"><label style="margin-top:0">Deposit number shown to users</label><input id="s_pay" value="${esc(sv('pay_number').text_value||'')}" placeholder="03001234567 (Account name)"><div style="margin-top:8px">${B('ok','Save','savePay()')}</div></div><div class="card"><label style="margin-top:0">Support hours shown to users</label><input id="s_sh" value="${esc(sv('support_hours').text_value||'')}" placeholder="Daily 6 PM to 10 PM"><div style="margin-top:8px">${B('ok','Save','saveSH()')}</div></div>`+`<div class="card"><label style="margin-top:0">How-to guide shown to users (English)</label><textarea id="g_en" rows="14" style="width:100%;min-height:260px">${esc(sv('help_guide').text_value||'')}</textarea><div class="hlp mute" style="margin:6px 0">Start a line with # for a heading, with - for a bullet. Leave a blank line between paragraphs.</div><div>${B('ok','Save',"saveGuide('en')")}</div></div><div class="card"><label style="margin-top:0">How-to guide shown to users (Urdu)</label><textarea id="g_ur" rows="14" dir="rtl" style="width:100%;text-align:right;min-height:260px">${esc(sv('help_guide_ur').text_value||'')}</textarea><div class="mute" style="margin:6px 0">Start a line with # for a heading, with - for a bullet. Leave a blank line between paragraphs.</div><div>${B('ok','Save',"saveGuide('ur')")}</div></div><div class="card"><label style="margin-top:0">Onboarding screen shown after login/register</label><div class="hlp mute" style="margin-bottom:8px">Choose text (uses the guide above) or your own picture(s). It appears every time a user logs in or registers — not on a normal app reopen.</div><select id="gmode" style="width:100%;padding:10px;border-radius:12px;margin-bottom:8px"><option value="text" ${sv('guide_mode').text_value!=="image"?"selected":""}>Text (from the guide above)</option><option value="image" ${sv('guide_mode').text_value==="image"?"selected":""}>Picture(s) I upload</option></select>${B('ok','Save mode',"saveGMode()")}<label style="margin-top:14px">Picture URLs (one per line, one slide each)</label><textarea id="gimg" rows="5" style="width:100%">${esc(sv('guide_images').text_value||'')}</textarea><div class="hlp mute" style="margin:6px 0">Paste a direct image link per line, e.g. from an image host. Used only when "Picture(s)" is selected above.</div><div>${B('ok','Save pictures',"saveGImg()")}</div></div>`+Object.keys(NUM).map(k=>`<div class="card"><label style="margin-top:0">${NUM[k]}</label><div class="row" style="flex-wrap:nowrap"><input id="s_${k}" inputmode="decimal" value="${esc(sv(k).value)}">${B('ok','Save',`saveS('${k}')`)}</div></div>`).join('')+`
<div class="card"><button class="o" onclick="sb.auth.signOut().then(()=>location.href='index.html')">Log out</button> <a class="b o" href="index.html" style="background:var(--line);color:var(--ink)">Back to app</a></div>`}
function draw(){$('app').innerHTML={inbox,tasks:tasksV,users:usersV,msgs:msgsV,settings:settingsV}[tab]();
 const n=D.dep.length+D.wd.length+D.tasks.filter(t=>t.status==='review').length+D.subs.filter(s=>(D.task[s.task_id]||{}).owner===null).length;
 $('nav').innerHTML=[['inbox','Inbox'+(n?' ('+n+')':'')],['tasks','Tasks'],['users','Users'],['msgs','Messages'+(window.unreadA&&unreadA()?' ('+unreadA()+')':'')],['settings','Settings']].map(t=>`<button class="${tab===t[0]?'on':''}" onclick="tab='${t[0]}';draw();scrollTo(0,0)">${t[1]}</button>`).join('')}
(async()=>{try{
 if(typeof supabase==='undefined'){$('app').innerHTML='<div class="card"><b>Could not load the library.</b><div class="mute">Try Wi-Fi or mobile data, then refresh.</div></div>';return}
 sb=supabase.createClient(SB_URL,SB_KEY);
 const{data:{session}}=await sb.auth.getSession();
 if(!session){$('app').innerHTML='<div class="card"><b>Please log in first.</b><p class="mute">Open the main app, log in with your admin account, then come back here.</p><a class="b" href="index.html">Open the app</a></div>';return}
 const{data:me}=await sb.from('profiles').select('is_admin').eq('id',session.user.id).single();
 if(!me||!me.is_admin){$('app').innerHTML='<div class="card"><b>Admins only.</b><p class="mute">This account is not an admin yet.</p></div>';return}
 await load()}catch(e){$('app').innerHTML=`<div class="card">${esc(e.message)}</div>`}})();

/* ===== chat ===== */
/* CrownEarn chat: voice notes, edit, delete, ticks, live updates (shared by app and admin) */
window.Chat=(()=>{
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $c=id=>document.getElementById(id);
const ic=(p,s=22)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${p}"/></svg>`;
const MIC=ic('M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z'),SEND=ic('M2 21l21-9L2 3v7l15 2-15 2z'),TRASH=ic('M6 19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z'),PLAY=ic('M8 5v14l11-7z',18),CLIP=ic('M16.5 6v11.5a4 4 0 0 1-8 0V5a2.5 2.5 0 0 1 5 0v10.5a1 1 0 0 1-2 0V6H10v9.5a2.5 2.5 0 0 0 5 0V5a4 4 0 0 0-8 0v12.5a5.5 5.5 0 0 0 11 0V6h-1.5z'),PAUSE=ic('M6 5h4v14H6zm8 0h4v14h-4z',18);
let me='user',tid=null,ref='',list=[],rec=null,chunks=[],t0=0,tm=null,ch=null,busy=false,ED=null,stream=null,AU=null,pt=null,HRS=null;const cache={};
const st=document.createElement('style');st.textContent=`.chw{border:1px solid var(--line);border-radius:16px;overflow:hidden;background:var(--card)}#chl{height:46vh;overflow:auto;padding:8px 10px;background:var(--soft,var(--bg))}.chb{max-width:82%;margin:3px 0;padding:6px 10px 4px;border-radius:14px;font-size:15px;line-height:1.4;word-break:break-word;width:fit-content}.chb.me{margin-left:auto;background:var(--pri);color:#fff;border-bottom-right-radius:4px}.chb.th{margin-right:auto;background:var(--card);color:var(--ink);border:1px solid var(--line);border-bottom-left-radius:4px}.chm{font-size:11px;opacity:.75;text-align:right;margin-top:2px}.chd{text-align:center;margin:10px 0 4px}.chd span{font-size:12px;background:var(--card);color:var(--mute);padding:2px 10px;border-radius:99px}.chbar{display:flex;gap:8px;align-items:center;padding:8px;border-top:1px solid var(--line)}.chbar input{flex:1;border-radius:99px!important;margin:0!important}.chbar button{width:44px;height:44px;padding:0;border-radius:50%;border:0;display:grid;place-items:center;flex:none;background:var(--pri);color:#fff}.chbar button.gh{background:var(--line);color:var(--mute)}.chrec{flex:1;display:flex;align-items:center;gap:8px;font-weight:700}.chdot{width:10px;height:10px;border-radius:50%;background:#e0475b;animation:chp 1s infinite}@keyframes chp{50%{opacity:.25}}@media(prefers-reduced-motion:reduce){.chdot{animation:none}}.chhint{font-weight:400;font-size:13px;color:var(--mute)}.chv{display:flex;align-items:center;gap:8px;min-width:200px}.chv button{width:38px;height:38px;border-radius:50%;padding:0;border:0;display:grid;place-items:center;flex:none}.chb.me .chv button{background:#fff;color:var(--pri)}.chb.th .chv button{background:var(--pri);color:#fff}.chbars{display:flex;align-items:center;gap:2px;height:28px;flex:1}.chbars i{width:3px;border-radius:2px;background:currentColor;opacity:.35}.chbars i.on{opacity:1}.chbar button:focus-visible,.chv button:focus-visible{outline:3px solid var(--gold,#ffc83d);outline-offset:2px}.bdg{background:#25d366;color:#fff;border-radius:99px;font-size:11px;font-style:normal;padding:0 6px;margin-left:3px;font-weight:700}.chq{display:flex;gap:6px;overflow-x:auto;padding:8px 8px 2px;border-top:1px solid var(--line);scrollbar-width:none}.chq::-webkit-scrollbar{display:none}.chq button{flex:none;width:auto;height:auto;display:block;font-size:13px;line-height:1.3;padding:6px 12px;border-radius:99px;background:var(--soft,var(--bg));color:var(--pri);border:1.5px solid var(--line);border-bottom-width:1.5px;white-space:nowrap}.chq button:active{transform:none;background:var(--line)}.chk{vertical-align:-1px;margin-inline-start:3px}.chmed{min-width:150px;min-height:90px;display:grid;place-items:center;border-radius:10px;overflow:hidden;background:rgba(0,0,0,.18)}.chmed img,.chmed video{max-width:100%;max-height:260px;display:block;border-radius:10px}.chmed img{cursor:zoom-in}`;document.head.appendChild(st);
const fmt=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const clock=d=>new Date(d).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
const day=d=>{const a=new Date(d).toDateString();return a===new Date().toDateString()?'Today':a===new Date(Date.now()-864e5).toDateString()?'Yesterday':new Date(d).toLocaleDateString([],{day:'numeric',month:'short'})};
const wave=id=>Array.from({length:30},(_,i)=>`<i style="height:${5+((id*37+i*53)%19)}px"></i>`).join('');
const TK=on=>`<svg class="chk" width="19" height="12" viewBox="0 0 19 12.5" fill="none" stroke="${on?'#4fd1ff':'currentColor'}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${on?'Seen':'Delivered'}"><path d="M1.2 6.8L4.6 10.2L11 2.6"/><path d="M9.2 9.6L9.8 10.2L16.4 2.6"/></svg>`;
function bubble(m){const mine=m.sender===me;
 const body=m.deleted?'<i style="opacity:.7">🚫 This message was deleted</i>':(m.kind==='image'||m.kind==='video')?`<div class="chmed" data-mid="${m.id}">⏳</div>`:m.kind==='voice'?`<div class="chv" data-vid="${m.id}"><button aria-label="Play voice message" onclick="event.stopPropagation();Chat.play(${m.id},this)">${PLAY}</button><div class="chbars">${wave(m.id)}</div><span class="chvd" style="font-size:12px;min-width:30px">${fmt(m.dur||0)}</span></div>`:E(m.body);
 const tick=mine&&!m.deleted?' '+TK(m.seen):'';
 return `<div class="chb ${mine?'me':'th'}" ${mine&&!m.deleted?`onclick="Chat.menu(${m.id})"`:''}>${m.ref?`<div style="font-size:11px;opacity:.75">${E(m.ref)}</div>`:''}${body}<div class="chm">${m.edited&&!m.deleted?'edited · ':''}${clock(m.created_at)}${tick}</div></div>`}
function draw(stick){const l=$c('chl');if(!l)return;const near=stick||l.scrollHeight-l.scrollTop-l.clientHeight<80;let h='<div class="chd"><span>'+(me==='admin'?'Only you can clear this chat':'🔒 Messages are cleared after 24 hours')+'</span></div>',d='';list.forEach(m=>{const k=day(m.created_at);if(k!==d){d=k;h+=`<div class="chd"><span>${k}</span></div>`}h+=bubble(m)});l.innerHTML=h+(list.length?'':'<div class="chd"><span>No messages yet. Say hello 👋</span></div>');if(near)l.scrollTop=l.scrollHeight;
 if(AU){const b=document.querySelector('[data-vid="'+AU.id+'"] button');if(b){AU.btn=b;b.innerHTML=AU.a.paused?PLAY:PAUSE}}hydrate()}
async function load(stick){if(!tid)return;let q=sb.from('messages').select('*').eq('user_id',tid);if(me==='user')q=q.gte('created_at',new Date(Date.now()-864e5).toISOString());const{data}=await q.order('id');list=data||[];draw(stick);
 if(list.some(m=>m.sender!==me&&!m.seen)&&!document.hidden){await sb.rpc('mark_read',{p_user:tid});if(window.onChatSeen)onChatSeen()}}
function bar(){const b=$c('chb');if(!b)return;b.innerHTML=`<button class="gh" aria-label="Attach picture" onclick="document.getElementById('chf').click()">${CLIP}</button><input id="chf" type="file" accept="image/*" hidden onchange="Chat.pick(this)"><input id="chi" maxlength="500" placeholder="Message" oninput="Chat.typing()" onkeydown="if(event.key==='Enter')Chat.send()"><button id="cha" aria-label="Record voice message" onclick="Chat.act()">${MIC}</button>`}

async function pick(inp){const f=inp.files&&inp.files[0];inp.value='';if(!f||busy||!tid)return;
 const isV=false,isI=f.type.startsWith('image/');if(!isI){toast('Only pictures can be sent');return}
 busy=true;toast('Sending…');
 try{let blob=f,type=f.type,ext=(f.name.split('.').pop()||'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,5);
  if(isI){const bm=await createImageBitmap(f),s=Math.min(1,1280/Math.max(bm.width,bm.height)),c=document.createElement('canvas');c.width=Math.round(bm.width*s);c.height=Math.round(bm.height*s);c.getContext('2d').drawImage(bm,0,0,c.width,c.height);blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.82));type='image/jpeg';ext='jpg'}
  else{if(!['mp4','webm','mov','m4v'].includes(ext))ext=type.includes('webm')?'webm':'mp4'}
  const path=tid+'/'+Date.now()+'.'+ext,up=await sb.storage.from('chatmedia').upload(path,blob,{contentType:type});
  if(up.error){busy=false;toast(up.error.message);return}
  const k=isV?'video':'image',x=me==='admin'?await sb.rpc('admin_media',{p_user:tid,p_path:path,p_kind:k,p_ref:ref||null}):await sb.rpc('send_media',{p_path:path,p_kind:k,p_ref:ref||null});
  busy=false;if(x.error)toast(x.error.message);else load(true)}catch(e){busy=false;toast('Could not send this file')}}
function view(u){const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.9);z-index:70;display:flex;align-items:center;justify-content:center;padding:10px';d.onclick=()=>d.remove();d.innerHTML='<img src="'+E(u)+'" alt="" style="max-width:100%;max-height:100%;border-radius:10px">';document.body.appendChild(d)}
async function hydrate(){document.querySelectorAll('#chl .chmed[data-mid]:not([data-ok])').forEach(async el=>{const id=+el.dataset.mid,m=list.find(x=>x.id===id);if(!m||!m.audio_path)return;el.dataset.ok='1';let url=cache[id];
 if(!url){const{data,error}=await sb.storage.from('chatmedia').createSignedUrl(m.audio_path,3600);if(error){el.textContent='⚠️';return}url=cache[id]=data.signedUrl}
 el.innerHTML=m.kind==='video'?'<video src="'+E(url)+'" controls playsinline preload="metadata" onclick="event.stopPropagation()"></video>':'<img src="'+E(url)+'" alt="" onclick="event.stopPropagation();Chat.view(\''+E(url)+'\')">'})}
function typing(){const i=$c('chi'),a=$c('cha');if(i&&a&&!rec){const t=!!i.value.trim();a.innerHTML=t?SEND:MIC;a.setAttribute('aria-label',t?'Send message':'Record voice message')}}
function stopAudio(){if(AU){AU.a.pause();const b=AU.btn;if(b)b.innerHTML=PLAY;mark(0);AU=null}}
function mark(p){if(!AU)return;const v=AU.btn&&AU.btn.closest('.chv');if(!v)return;const bs=v.querySelectorAll('.chbars i'),n=Math.round(p*bs.length);bs.forEach((x,i)=>x.classList.toggle('on',i<n))}
function close(){if(ch){sb.removeChannel(ch);ch=null}if(pt){clearInterval(pt);pt=null}if(rec)stop(false);stopAudio();tid=null}
function open(el,t,who,r){close();me=who;tid=t;ref=r||'';ED=null;
 el.innerHTML='<div class="chw"><div id="chl"></div>'+(who==='user'?'<div class="chq" id="chq"></div><div class="chhint" id="chh" style="padding:4px 12px 0"></div>':'')+'<div class="chbar" id="chb"></div></div>';bar();load(true);if(who==='user')chips();
 ch=sb.channel('chat'+t+Date.now()).on('postgres_changes',{event:'*',schema:'public',table:'messages',filter:'user_id=eq.'+t},()=>load()).subscribe();
 pt=setInterval(()=>{if(tid&&!document.hidden&&!rec&&list.some(m=>m.sender===me&&!m.seen))load()},4000)}
async function send(){const i=$c('chi'),b=i&&i.value.trim();if(!b||busy)return;busy=true;let r;
 if(ED){r=await sb.rpc('edit_message',{p_id:ED,p_body:b});ED=null;i.placeholder='Message'}
 else r=me==='admin'?await sb.rpc('admin_reply',{p_user:tid,p_body:b,p_ref:ref||null}):await sb.rpc('send_message',{p_body:b,p_ref:ref||null});
 busy=false;if(r.error){toast(r.error.message);return}i.value='';typing();await load(true)}
function act(){const i=$c('chi');if(i&&i.value.trim())send();else start()}
async function start(){stopAudio();try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){toast('Please allow the microphone to send voice messages');return}
 const mt=['audio/webm;codecs=opus','audio/webm','audio/mp4','audio/ogg'].find(t=>window.MediaRecorder&&MediaRecorder.isTypeSupported(t))||'';
 rec=new MediaRecorder(stream,mt?{mimeType:mt}:{});chunks=[];rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};rec.start();t0=Date.now();
 $c('chb').innerHTML=`<button class="gh" aria-label="Cancel recording" onclick="Chat.stop(false)">${TRASH}</button><div class="chrec"><i class="chdot"></i><span id="cht">0:00</span><span class="chhint">Recording… tap send when done</span></div><button aria-label="Send voice message" onclick="Chat.stop(true)">${SEND}</button>`;
 tm=setInterval(()=>{const s=Math.round((Date.now()-t0)/1000),t=$c('cht');if(t)t.textContent=fmt(s);if(s>=120)stop(true)},500)}
function stop(sendIt){if(!rec)return;clearInterval(tm);const r=rec,dur=Math.round((Date.now()-t0)/1000),type=(r.mimeType||'audio/webm').split(';')[0];rec=null;
 r.onstop=async()=>{stream.getTracks().forEach(t=>t.stop());bar();if(!sendIt)return;if(dur<1){toast('Hold on a little longer');return}
  const path=tid+'/'+Date.now()+'.'+(type.includes('mp4')?'m4a':type.includes('ogg')?'ogg':'webm'),up=await sb.storage.from('voice').upload(path,new Blob(chunks,{type}),{contentType:type});
  if(up.error){toast(up.error.message);return}
  const x=me==='admin'?await sb.rpc('admin_voice',{p_user:tid,p_path:path,p_dur:dur,p_ref:ref||null}):await sb.rpc('send_voice',{p_path:path,p_dur:dur,p_ref:ref||null});
  if(x.error)toast(x.error.message);else load(true)};r.stop()}
async function play(id,btn){
 if(AU&&AU.id===id){if(AU.a.paused){AU.a.play();btn.innerHTML=PAUSE}else{AU.a.pause();btn.innerHTML=PLAY}return}
 stopAudio();const m=list.find(x=>x.id===id);if(!m)return;let url=cache[id];
 if(!url){const{data,error}=await sb.storage.from('voice').createSignedUrl(m.audio_path,3600);if(error){toast(error.message);return}url=cache[id]=data.signedUrl}
 const a=new Audio(url);AU={id,a,btn};btn.innerHTML=PAUSE;
 a.ontimeupdate=()=>{if(!AU)return;mark(a.duration?a.currentTime/a.duration:0);const v=AU.btn&&AU.btn.closest('.chv'),d=v&&v.querySelector('.chvd');if(d)d.textContent=fmt(Math.round(a.currentTime))};
 a.onended=()=>{if(!AU)return;const v=AU.btn&&AU.btn.closest('.chv'),d=v&&v.querySelector('.chvd');AU.btn.innerHTML=PLAY;mark(0);if(d)d.textContent=fmt(m.dur||0);AU=null};
 a.play().catch(()=>{toast('Could not play this message');stopAudio()})}
const QS={withdraw:['How do I withdraw?','پیسے کیسے نکلوائیں؟'],deposit:['How do I deposit?','ڈیپازٹ کیسے کریں؟'],rejected:['My proof was rejected','میرا ثبوت رد ہو گیا'],referral:['How does referral work?','ریفرل کیسے کام کرتا ہے؟'],agent:['Talk to an agent','ایجنٹ سے بات کریں']};
const lg=()=>{try{return localStorage.getItem('lang')==='ur'?1:0}catch(e){return 0}};
async function chips(){const q=$c('chq');if(!q)return;q.innerHTML=Object.keys(QS).map(k=>`<button onclick="Chat.faq('${k}')">${QS[k][lg()]}</button>`).join('');
 const h=$c('chh');if(!h)return;try{if(HRS===null){const{data}=await sb.from('settings').select('text_value').eq('key','support_hours').maybeSingle();HRS=(data&&data.text_value)||''}}catch(e){HRS=''}
 if(HRS)h.textContent=(lg()?'⏰ سپورٹ کے اوقات: ':'⏰ Support hours: ')+HRS}
async function faq(k){if(busy||me!=='user')return;busy=true;const r=await sb.rpc('bot_faq',{p_key:k,p_lang:lg()?'ur':'en'});busy=false;if(r.error){toast(r.error.message);return}await load(true)}
function menu(id){const m=list.find(x=>x.id===id);if(!m)return;const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:60;display:flex;align-items:flex-end;justify-content:center';o.onclick=e=>{if(e.target===o)o.remove()};
 const can=m.kind==='text'&&Date.now()-new Date(m.created_at)<9e5;
 o.innerHTML=`<div style="background:var(--card);color:var(--ink);width:100%;max-width:520px;border-radius:22px 22px 0 0;padding:16px;display:grid;gap:8px">${can?'<button class="o" id="mE">✏️ Edit (within 15 minutes)</button>':''}<button class="o" id="mD" style="color:#e0475b">🗑 Delete</button><button class="o" id="mC">Cancel</button></div>`;document.body.appendChild(o);
 const e2=$c('mE');if(e2)e2.onclick=()=>{ED=id;o.remove();const i=$c('chi');i.value=m.body;i.placeholder='Editing message…';i.focus();typing()};
 $c('mD').onclick=async()=>{o.remove();const r=await sb.rpc('delete_message',{p_id:id});if(r.error)toast(r.error.message);else load()};
 $c('mC').onclick=()=>o.remove()}
return{open,close,typing,act,send,stop,menu,play,pick,view,faq,ref:v=>{ref=v}}})();

/* ===== admin2 ===== */
/* Admin extras: messages (chat), screenshot viewing, users with email, task pictures */
let TH=null,TR='',MG=[],EM={},ST={},BL={};

function unreadA(){return MG.filter(m=>m.sender==='user'&&!m.seen).length}
const unreadOf=id=>MG.filter(m=>m.user_id===id&&m.sender==='user'&&!m.seen).length;
async function loadX(){const[m,e]=await Promise.all([sb.from('messages').select('*').order('id').limit(1500),sb.from('profiles').select('id,email,is_blocked')]);MG=m.data||[];EM=Object.fromEntries((e.data||[]).map(x=>[x.id,x.email||'']));BL=Object.fromEntries((e.data||[]).map(x=>[x.id,!!x.is_blocked]));try{ST=(await sb.rpc('admin_stats')).data||{}}catch(x){}}
const shrink=async(f,mx=320,q=.8)=>{const b=await createImageBitmap(f),s=Math.min(1,mx/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*s);c.height=Math.round(b.height*s);c.getContext('2d').drawImage(b,0,0,c.width,c.height);return new Promise(r=>c.toBlob(r,'image/jpeg',q))};
const logoUrl=p=>sb.storage.from('logos').getPublicUrl(p).data.publicUrl;
const IT=d=>{const p=String((d&&d.title)||'').split('|');if(p.length<2)return null;const im=(p[1]||'').trim();const ok=/^(https:\/\/[^\s"'<>]+|[\w][\w./-]*)$/.test(im);return{n:p[0].trim(),img:ok?(im.startsWith('http')?im:logoUrl(im)):''}};
function proofHtml(p){p=String(p||'');if(!p.startsWith('file:'))return esc(p);const[f,...n]=p.slice(5).split('|');return `<button class="o" style="padding:4px 12px" onclick="viewP('${esc(f)}')">View screenshot</button> ${esc(n.join(' '))}`}
async function viewP(f){const{data,error}=await sb.storage.from('proofs').createSignedUrl(f,300);if(error){toast(error.message);return}const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.85);z-index:20;display:flex;align-items:center;justify-content:center;padding:10px';d.onclick=()=>d.remove();d.innerHTML=`<img src="${data.signedUrl}" alt="Proof screenshot" style="max-width:100%;max-height:100%;border-radius:10px">`;document.body.appendChild(d)}
async function openT(u,r){TH=u;TR=r||'';tab='msgs';draw();scrollTo(0,0)}
const prev=m=>m.deleted?'Message deleted':m.kind==='voice'?'🎤 Voice message':m.kind==='image'?'📷 Photo':m.kind==='video'?'🎥 Video':esc(m.body.slice(0,60));
function msgsV(){
 if(TH){const u=D.users.find(x=>x.id===TH)||{};return `<div class="row"><h1>${esc(u.name||'User')}</h1><span>${B('no','Clear chat',`clearChat('${TH}')`)} ${B('o','Back','TH=null;draw()')}</span></div><div class="mute">${esc(EM[TH]||'')} · ${u.points||0} pts · Credit PKR ${u.credit_pkr||0}</div>${TR?`<div class="mute">About: <b>${esc(TR)}</b></div>`:''}<div id="chat" style="margin-top:10px"></div>`}
 const by={};MG.forEach(m=>{(by[m.user_id]=by[m.user_id]||[]).push(m)});
 const ids=Object.keys(by).sort((a,b)=>by[b][by[b].length-1].id-by[a][by[a].length-1].id);
 return `<div class="row"><h1>Messages</h1>${ids.length?B('no','Clear all chats','clearChat()'):''}</div>`+(ids.map(id=>{const l=by[id],last=l[l.length-1],un=unreadOf(id);return `<div class="card row" onclick="openT('${id}')" style="cursor:pointer"><div><b>${esc(D.name[id]||'User')}</b><div class="mute" style="${un?'font-weight:700;color:var(--ink)':''}">${last.sender==='admin'?'✓ ':''}${prev(last)}</div></div><div style="text-align:right"><div class="mute">${new Date(last.created_at).toLocaleDateString()}</div>${un?`<i class="bdg"></i>`:''}</div></div>`}).join('')||'<div class="mute">No messages yet</div>')}
function usersV(){return `<h1>Users (${D.users.length})</h1>`+D.users.map(u=>`<div class="card"><div class="row"><div><b>${esc(u.name)}</b> ${u.is_admin?'<span class="tag">admin</span>':''}${BL[u.id]?'<span class="tag" style="background:var(--bad);color:#fff">blocked</span>':''}<div class="mute">${esc(EM[u.id]||'')} · Joined ${new Date(u.created_at).toLocaleDateString()}</div></div><div class="mute" style="text-align:right">${u.points} pts<br>Credit PKR ${u.credit_pkr}</div></div><div style="margin-top:8px">${B('o','Message',`openT('${u.id}')`)} ${u.is_admin?'':BL[u.id]?B('ok','Unblock',`blk('${u.id}',false)`):B('no','Block',`blk('${u.id}',true)`)}</div></div>`).join('')}
async function saveSH(){await rpc('set_text_setting',{p_key:'support_hours',p_text:$('s_sh').value.trim()},'Saved')}
async function pub1(){const t=$('tt').value.trim(),l=$('lk').value.trim(),p=+$('rp').value,n=+$('sl').value,f=$('lg')&&$('lg').files[0];
 if(t.length<5){toast('Enter a title');return}if(!/^https?:\/\/.{4,}/.test(l)){toast('Enter a link starting with https://');return}
 if(!(p>0)||!(n>0)){toast('Enter reward points and number of people');return}
 let logo=null;if(f){const{data:{session}}=await sb.auth.getSession(),path=session.user.id+'/'+Date.now()+'.jpg',up=await sb.storage.from('logos').upload(path,await shrink(f),{contentType:'image/jpeg'});if(up.error){toast(up.error.message);return}logo=path}
 const st=($('st')&&$('st').value.trim())||'',ex=$('ex')&&$('ex').files[0];let exPath=null;if(ex){const{data:{session:s2}}=await sb.auth.getSession(),path=s2.user.id+'/ex_'+Date.now()+'.jpg',up=await sb.storage.from('logos').upload(path,await shrink(ex),{contentType:'image/jpeg'});if(up.error){toast(up.error.message);return}exPath=path}
 const{data:tid,error:pe}=await sb.rpc('admin_add_task',{p_title:t,p_kind:$('kd').value,p_link:l,p_points:p,p_slots:n,p_logo:logo});if(pe){toast(pe.message);return}
 if(st||exPath){const r2=await sb.rpc('set_task_info',{p_id:tid,p_steps:st,p_example:exPath});if(r2.error){toast(r2.error.message);return}}
 toast('Task published');await load();return true}
async function pub(){if(window.PUBBUSY)return;
 const t=($('tt')||{}).value?$('tt').value.trim():'',l=$('lk')?$('lk').value.trim():'',p=+($('rp')||{}).value,n=+($('sl')||{}).value;
 if(t.length<5){toast('Enter a title');return}if(!/^https?:\/\/.{4,}/.test(l)){toast('Enter a link starting with https://');return}
 if(!(p>0)||!(n>0)){toast('Enter reward points and number of people');return}
 window.PUBBUSY=1;const bt=document.querySelector('button[onclick="pub()"]');
 try{
  if(!await uiConfirm('Publish this task?',t+'\nReward: '+p+' points each\nPeople: '+n+'\nTotal: '+(p*n)+' points','Publish'))return;
  if(bt){bt.disabled=true;bt.dataset.t=bt.textContent;bt.textContent='Publishing...'}
  const ok=await pub1();
  if(ok){['tt','lk','st'].forEach(i=>{const e=$(i);if(e)e.value=''})}
 }finally{window.PUBBUSY=0;const b2=document.querySelector('button[onclick="pub()"]');if(b2){b2.disabled=false;if(b2.dataset.t)b2.textContent=b2.dataset.t}}}
async function payW(id){const n=prompt('Enter the transaction ID of the payment you sent (the user will see it as a receipt):');if(n===null)return;if(n.trim().length<4){toast('Please enter a valid transaction ID');return}await rpc('review_withdraw',{p_id:id,p_ok:true,p_note:n.trim()},'Marked paid')}
async function blk(u,b){if(!await uiConfirm(b?'Block this user?':'Unblock this user?',b?'They will not be able to submit tasks, deposit or withdraw.':'They will be able to use the app again.',b?'Block':'Unblock',b))return;await rpc('admin_block',{p_user:u,p_block:b},b?'User blocked':'User unblocked')}
async function rejW(id){const r=prompt('Reason for rejecting this proof (the user will see it):');if(r===null)return;await rpc('review_submission',{p_id:id,p_ok:false,p_reason:r.trim()||null},'Rejected')}
function statsHtml(){const r=+((D.st.find(x=>x.key==='pkr_per_point')||{}).value||0.01),s=ST||{},owed=Math.round((s.points||0)*r),sur=Math.round((s.dep_total||0)-(s.paid_total||0)-(s.credit||0)-owed);
 return `<div class="card"><b>Dashboard</b><div class="mute">Users: <b>${s.users||0}</b> (blocked ${s.blocked||0}) · Approved tasks (24h): <b>${s.done_today||0}</b></div><div class="mute">Deposited: <b>PKR ${s.dep_total||0}</b> · Paid out: <b>PKR ${s.paid_total||0}</b></div><div class="mute">Owed to users: points <b>PKR ${owed}</b> + task credit <b>PKR ${Math.round(s.credit||0)}</b></div><div class="mute">Waiting: deposits PKR ${s.pend_dep||0} · withdrawals PKR ${s.pend_wd||0}</div><div style="margin-top:6px;font-weight:700;color:${sur<0?'var(--bad)':'var(--ok)'}">Balance after paying everyone: PKR ${sur}${sur<0?' (more is owed than deposited)':''}</div></div>`}
const _inbox=inbox;inbox=function(){return statsHtml()+_inbox()};
function payCards(){return [['jazz','JazzCash'],['easy','Easypaisa']].map(([k,t])=>`<div class="card"><b>${t} account (shown to users when they deposit)</b><label>Number</label><input id="s_${k}n" inputmode="numeric" maxlength="11" value="${esc(sv('pay_'+k+'_number').text_value||'')}" placeholder="03XXXXXXXXX"><label>Account name</label><input id="s_${k}m" maxlength="60" value="${esc(sv('pay_'+k+'_name').text_value||'')}" placeholder="Name on your ${t} account"><div style="margin-top:8px">${B('ok','Save',`savePay2('${k}')`)}</div></div>`).join('')}
async function savePay2(k){const n=$('s_'+k+'n').value.trim(),m=$('s_'+k+'m').value.trim();for(const[key,val]of[['pay_'+k+'_number',n],['pay_'+k+'_name',m]]){const{error}=await sb.rpc('set_text_setting',{p_key:key,p_text:val});if(error){toast(error.message);return}}toast('Saved');await load()}
function announceCard(){return `<div class="card"><label style="margin-top:0">Announcement shown on every user's Home (leave empty to hide)</label><input id="s_an" maxlength="1000" value="${esc(sv('announcement').text_value||'')}" placeholder="e.g. New tasks added today!"><div style="margin-top:8px">${B('ok','Save','saveAnn()')}</div></div>`}
async function saveAnn(){await rpc('set_text_setting',{p_key:'announcement',p_text:$('s_an').value.trim()},'Announcement saved')}
const _sv=settingsV;settingsV=function(){return _sv().replace(/<div class="card"><label style="margin-top:0">Deposit number shown to users<\/label>.*?<\/div><\/div>/,'').replace('<h1>Settings</h1>','<h1>Settings</h1>'+payCards()+announceCard())};
const _draw=draw;
draw=function(){_draw();document.querySelectorAll('button[onclick*="review_submission"][onclick*="p_ok:false"]').forEach(b=>{const m=/p_id:(\d+)/.exec(b.getAttribute('onclick'));if(m)b.setAttribute('onclick','rejW('+m[1]+')')});document.querySelectorAll('button[onclick*="review_withdraw"][onclick*="p_ok:true"]').forEach(b=>{const m=/p_id:(\d+)/.exec(b.getAttribute('onclick'));if(m)b.setAttribute('onclick','payW('+m[1]+')')});if(window.Chat){if(tab==='msgs'&&TH)Chat.open($('chat'),TH,'admin',TR);else Chat.close()}
 const tt=$('tt');if(tab==='tasks'&&tt&&!$('lg')){const lb=tt.previousElementSibling;if(lb)lb.insertAdjacentHTML('beforebegin','<label>Task picture (app icon, game logo or video thumbnail)</label><input id="lg" type="file" accept="image/*"><label>How should people do it? (steps)</label><textarea id="st" rows="3" maxlength="800" placeholder="1. Open the link  2. Do this  3. Take a screenshot"></textarea><label>Example screenshot (optional)</label><input id="ex" type="file" accept="image/*">')}};
window.onChatSeen=async()=>{await loadX();const nb=document.querySelectorAll('#nav button')[3];if(nb)nb.textContent='Messages'+(unreadA()?' ('+unreadA()+')':'')};
setInterval(async()=>{if(!sb||document.hidden||!D.users.length)return;await loadX();const nb=document.querySelectorAll('#nav button')[3];if(nb)nb.textContent='Messages'+(unreadA()?' ('+unreadA()+')':'');if(tab==='msgs'&&!TH)draw()},15000);
async function clearChat(u){if(!await uiConfirm(u?'Delete this chat?':'Delete ALL chats?','This cannot be undone.','Delete',true))return;
 const{error}=await sb.rpc('admin_clear_chat',{p_user:u||null});if(error){toast(error.message);return}
 for(const bk of ['voice','chatmedia'])try{const b=sb.storage.from(bk),fl=u?[u]:((await b.list('',{limit:500})).data||[]).filter(f=>!f.id).map(f=>f.name);for(const f of fl){const{data:fs}=await b.list(f,{limit:500});if(fs&&fs.length)await b.remove(fs.map(x=>f+'/'+x.name))}}catch(e){}
 toast('Chat cleared');TH=null;await loadX();draw()}

/* ===== admin3 ===== */
/* Admin v3: Lucky Draw tab, user search + add/remove points, safer data loading. Load after admin2.js in admin.html */
let DR=[],DC={},EN={},OPEN=null,UR=[],UQ='',UO=null,UD={},NM={};
const UCOLS='id,name,email,points,credit_pkr,is_admin,is_blocked,created_at,streak';
async function fetchUsers(){const s=UQ.replace(/[^\p{L}\p{N}@.\-_ ]/gu,'').trim();
 let r=sb.from('profiles').select(UCOLS).order('created_at',{ascending:false}).limit(s.length>=2?30:20);
 if(s.length>=2)r=r.or('name.ilike.%'+s+'%,email.ilike.%'+s+'%');
 const{data,error}=await r;if(error){toast(error.message);return}
 UR=data||[];UR.forEach(u=>{EM[u.id]=u.email||'';NM[u.id]=u.name})}
async function fetchDetail(id){try{
 const[l,d,w,r]=await Promise.all([sb.from('ledger').select('*').eq('user_id',id).order('id',{ascending:false}).limit(8),
  sb.from('deposits').select('amount_pkr,status').eq('user_id',id).limit(500),
  sb.from('withdrawals').select('amount_pkr,status').eq('user_id',id).limit(500),
  sb.from('profiles').select('id',{count:'exact',head:true}).eq('referred_by',id)]);
 const sum=(a,st)=>(a.data||[]).filter(x=>x.status===st).reduce((t,x)=>t+Number(x.amount_pkr),0);
 UD[id]={led:l.data||[],dep:sum(d,'approved'),wd:sum(w,'paid'),wdp:sum(w,'pending'),refs:r.count||0}}catch(e){}}
loadX=async function(){try{
 const[m,sr,bl,dw]=await Promise.all([sb.from('messages').select('*').order('id',{ascending:false}).limit(1500),sb.rpc('admin_stats'),
  sb.from('profiles').select('id').eq('is_blocked',true).limit(1000),sb.from('draws').select('*').order('id',{ascending:false}).limit(50)]);
 MG=(m.data||[]).reverse();ST=sr.data||{};BL=Object.fromEntries((bl.data||[]).map(x=>[x.id,true]));DR=dw.data||[];
 try{const c=await sb.from('draw_entries').select('draw_id').limit(5000);DC={};(c.data||[]).forEach(x=>DC[x.draw_id]=(DC[x.draw_id]||0)+1)}catch(e){}
 await fetchUsers();
 D.users.forEach(u=>{NM[u.id]=u.name});
 const need=new Set();[...D.users,...UR].forEach(u=>need.add(u.id));MG.forEach(x=>need.add(x.user_id));
 [...D.dep,...D.wd,...D.subs].forEach(x=>need.add(x.user_id));D.tasks.forEach(x=>x.owner&&need.add(x.owner));DR.forEach(d=>d.winner_id&&need.add(d.winner_id));
 const miss=[...need].filter(id=>!(id in NM)||!(id in EM));
 for(let i=0;i<miss.length;i+=100){const r=await sb.from('profiles').select('id,name,email').in('id',miss.slice(i,i+100));(r.data||[]).forEach(p=>{NM[p.id]=p.name;EM[p.id]=p.email||''})}
 need.forEach(id=>{if(!(id in D.name)&&(id in NM))D.name[id]=NM[id]});
 if(UO)await fetchDetail(UO)}catch(e){console.error(e)}};
async function userSearch(q){UQ=q===undefined?$('uq').value.trim():q;UO=null;await fetchUsers();draw()}
async function openU(id){if(UO===id){UO=null;draw();return}UO=id;await fetchDetail(id);draw()}
const pr=()=>+(sv('pkr_per_point').value)||0.01;
function pv(){const v=+($('ap').value||0),e=$('apv');if(e)e.textContent=v?'= PKR '+(v*pr()).toFixed(2)+' (withdrawable)':''}
async function applyAdj(id){const p=Math.trunc(+($('ap').value||0)),c=+($('ac').value||0),n=$('an').value.trim(),u=UR.find(x=>x.id===id);
 if(!isFinite(p)||!isFinite(c)||(p===0&&c===0)){toast('Enter points or credit');return}if(n.length<3){toast('Enter a reason');return}
 if(!await uiConfirm('Confirm this change?','💰 Withdrawable points: '+p+(p?' (about PKR '+(p*pr()).toFixed(2)+')':'')+'\n🧾 Task credit: PKR '+c+'\nReason: '+n,'Apply'))return;
 await rpc('admin_adjust',{p_user:id,p_points:p,p_pkr:c,p_note:n},'Done')}
function detailV(u,d){return `<div style="margin-top:10px"><div class="mute">Deposited PKR ${d.dep} · Paid out PKR ${d.wd} · Pending PKR ${d.wdp} · Friends invited ${d.refs} · Streak ${u.streak||0}</div>
<div class="card" style="margin-top:8px"><b>Give or take away</b><div class="hlp mute">Use a minus sign (-) to take away.</div><label>💰 Withdrawable points (the user CAN withdraw these)</label><input id="ap" inputmode="numeric" placeholder="e.g. 10000 or -500" oninput="pv()"><div class="mute" id="apv" style="margin-top:4px"></div><div class="mute">1 PKR = ${Math.round(1/pr())} points</div><label>🧾 Task credit in PKR (only for adding tasks, CANNOT be withdrawn)</label><input id="ac" inputmode="decimal" placeholder="e.g. 100 or -100"><label>Reason (the user will see it)</label><input id="an" maxlength="100" placeholder="e.g. Contest prize"><div style="margin-top:8px">${B('ok','Apply',`applyAdj('${u.id}')`)}</div></div>
<div class="mute" style="margin:8px 0 4px">Recent activity</div>${d.led.map(l=>`<div class="row mute"><span>${esc(l.kind)}${l.note?' · '+esc(l.note):''}</span><span>${l.points?(l.points>0?'+':'')+l.points+' pts':''} ${Number(l.pkr)?'PKR '+l.pkr:''}</span></div>`).join('')||'<div class="mute">No activity</div>'}</div>`}
function userCard(u){const d=UD[u.id],open=UO===u.id;
 return `<div class="card"><div class="row"><div><b>${esc(u.name)}</b> ${u.is_admin?'<span class="tag">admin</span>':''}${u.is_blocked?'<span class="tag" style="background:var(--bad);color:#fff">blocked</span>':''}<div class="mute">${esc(u.email||'')} · Joined ${new Date(u.created_at).toLocaleDateString()}</div></div><div class="mute" style="text-align:right">${u.points} pts<br>Credit PKR ${u.credit_pkr}</div></div>
<div style="margin-top:8px">${B('o',open?'Hide':'Details',`openU('${u.id}')`)} ${B('o','Message',`openT('${u.id}')`)} ${u.is_admin?'':u.is_blocked?B('ok','Unblock',`blk('${u.id}',false)`):B('no','Block',`blk('${u.id}',true)`)}</div>${open&&d?detailV(u,d):''}</div>`}
usersV=function(){return `<h1>Users${ST.users?' ('+ST.users+')':''}</h1><div class="card"><input id="uq" value="${esc(UQ)}" placeholder="Search by name or email" onkeydown="if(event.key==='Enter')userSearch()"><div style="margin-top:8px">${B('ok','Search','userSearch()')} ${UQ?B('o','Clear',"userSearch('')"):''}</div></div><div class="mute" style="margin:6px 0">${UQ?'Results':'Newest users'}</div>`+(UR.map(userCard).join('')||'<div class="mute">No users found</div>')};
function entriesV(d){const l=EN[d.id]||[],done=d.status==='drawn';
 return `<div style="margin-top:8px">${l.map(e=>`<div class="card row"><div><b>${esc(e.uname)}</b><div class="mute">${esc(e.uemail||'')}</div></div>${!done?B('ok','Winner',`pickW(${d.id},'${e.uid}')`):d.winner_id===e.uid?'<span class="tag">🏆 Winner</span>':''}</div>`).join('')||'<div class="mute">No entries yet</div>'}</div>`}
function drawsV(){
 return `<h1>Lucky Draw</h1><div class="card"><label style="margin-top:0">Prize name (shown to users)</label><input id="dt" placeholder="Weekend lucky draw"><label>Prize picture (optional)</label><input id="di" type="file" accept="image/*"><label>Prize (points)</label><input id="dp" inputmode="numeric" placeholder="5000"><label>Entry cost (points, 0 = free)</label><input id="dc" inputmode="numeric" value="0"><label>Entries close at (optional)</label><input id="de" type="datetime-local"><div style="margin-top:10px">${B('ok','Create draw','createDraw()')}</div></div>`
 +(DR.map(d=>{const st=d.status==='drawn'?'Winner: '+nm(d.winner_id):d.status==='closed'?'Entries closed':'Open';const it=IT(d);
  return `<div class="card"><div class="row"><span class="gr" style="gap:8px">${it&&it.img?`<img src="${esc(it.img)}" alt="" onerror="this.style.display='none'" style="width:32px;height:32px;border-radius:9px;object-fit:cover;border:1px solid var(--gold)">`:''}<b>${esc(it?it.n:d.title)}</b></span><span class="tag">${st}</span></div><div class="mute">Prize ${d.prize_points} pts · Entry ${d.entry_cost} pts · ${DC[d.id]||0} joined${d.ends_at?' · closes '+new Date(d.ends_at).toLocaleString():''}</div><div class="row" style="margin-top:8px">${B('o',OPEN===d.id?'Hide entries':'Entries','showEntries('+d.id+')')}${d.status==='open'?B('o','Close entries','closeDraw('+d.id+')'):''}${d.status!=='drawn'?B('no','Cancel','cancelDraw('+d.id+')'):''}</div>${OPEN===d.id?entriesV(d):''}</div>`}).join('')||'<div class="mute" style="margin-top:10px">No draws yet</div>')}
async function createDraw(){const t=$('dt').value.trim(),p=+$('dp').value,c=+($('dc').value||0),e=$('de').value,f=$('di')&&$('di').files[0];
 if(t.length<3){toast('Enter a title');return}if(!(p>0)){toast('Enter the prize points');return}
 let title=t;
 if(f){const{data:{session}}=await sb.auth.getSession(),path=session.user.id+'/'+Date.now()+'.jpg',up=await sb.storage.from('logos').upload(path,await shrink(f),{contentType:'image/jpeg'});if(up.error){toast(up.error.message);return}title=t+' | '+path}
 await rpc('admin_create_draw',{p_title:title,p_prize:p,p_cost:c,p_ends:e?new Date(e).toISOString():null},'Draw created');$('di').value=''}
async function showEntries(id){if(OPEN===id){OPEN=null;draw();return}
 const{data,error}=await sb.rpc('admin_draw_entries',{p_draw:id});if(error){toast(error.message);return}EN[id]=data||[];OPEN=id;draw()}
async function closeDraw(id){await rpc('admin_close_draw',{p_id:id},'Entries closed')}
async function cancelDraw(id){if(!await uiConfirm('Cancel this draw?','Entry points will be refunded to everyone.','Cancel draw',true))return;await rpc('admin_cancel_draw',{p_id:id},'Draw cancelled')}
async function pickW(id,uid){const d=DR.find(x=>x.id===id),e=(EN[id]||[]).find(x=>x.uid===uid);if(!d)return;
 if(!await uiConfirm('Confirm winner?','Give '+d.prize_points+' points to '+(e?e.uname:'this user')+'?','Send prize'))return;
 await rpc('admin_pick_winner',{p_draw:id,p_user:uid},'Winner selected, points sent')}

/* ---- VIP dashboard tiles + settings grouped like the app (Wallet, Tasks, Referral...) ---- */
statsHtml=function(){const r=+((D.st.find(x=>x.key==='pkr_per_point')||{}).value||0.01),s=ST||{},owed=Math.round((s.points||0)*r),sur=Math.round((s.dep_total||0)-(s.paid_total||0)-(s.credit||0)-owed);
 const t=(i,v,l)=>`<div class="stl"><span>${i} ${l}</span><b>${v}</b></div>`;
 return `<div class="hd" style="margin-top:8px">Dashboard</div><div class="sg">${t('👥',s.users||0,'Users')}${t('✅',s.done_today||0,'Approved today')}${t('📥','PKR '+FN(s.dep_total||0),'Deposited')}${t('📤','PKR '+FN(s.paid_total||0),'Paid out')}${t('🪙','PKR '+FN(owed),'Owed (points)')}${t('🧾','PKR '+FN(Math.round(s.credit||0)),'Owed (task credit)')}${t('⏳','PKR '+FN(s.pend_dep||0),'Deposits waiting')}${t('💸','PKR '+FN(s.pend_wd||0),'Withdrawals waiting')}<div class="stl w2 ${sur<0?'bad':'good'}"><span>${sur<0?'⚠️ More is owed than deposited':'🏦 Balance after paying everyone'}</span><b>PKR ${FN(sur)}</b></div></div>${s.blocked?`<div class="mute" style="margin-top:6px">Blocked users: ${s.blocked}</div>`:''}`};
let SO={};
function grp(k,ic,cl,title,sub,body){const o=SO[k]===undefined?k==='wallet':SO[k];
 return `<details class="grp" ${o?'open':''} ontoggle="SO['${k}']=this.open"><summary><span class="ic ${cl}">${ic}</span><div><div class="sec">${title}</div><div class="mute hlp">${sub}</div></div></summary><div class="gb">${body}</div></details>`}
const numC=k=>`<div class="card"><label style="margin-top:0">${NUM[k]}</label><div class="row" style="flex-wrap:nowrap"><input id="s_${k}" inputmode="decimal" value="${esc(sv(k).value)}">${B('ok','Save',`saveS('${k}')`)}</div></div>`;
settingsV=function(){return `<h1>Settings</h1>`
 +grp('wallet','👛','c0','Wallet &amp; withdrawals','Point value, minimum withdrawal, minimum deposit',['pkr_per_point','min_withdraw_points','min_deposit','wd_max_per_day','wd_max_pkr_day'].map(numC).join(''))
 +grp('tasks','📋','c1','Tasks','Fee taken from tasks that users create',['fee_percent','min_task_price','min_task_slots'].map(numC).join(''))
 +grp('referral','🤝','c2','Referral','Commission and first-task bonus for inviting friends',['referral_percent','referral_first_bonus'].map(numC).join(''))
 +grp('bonus','🎁','c3','Daily bonus','Points users get for the daily claim',numC('daily_bonus'))
 +grp('pay','💳','c0','Payment accounts','Numbers shown to users when they deposit',payCards())
 +grp('news','📢','c1','Announcement &amp; support','Home announcement and support hours',announceCard()+`<div class="card"><label style="margin-top:0">Support hours shown to users</label><input id="s_sh" value="${esc(sv('support_hours').text_value||'')}" placeholder="Daily 6 PM to 10 PM"><div style="margin-top:8px">${B('ok','Save','saveSH()')}</div></div>`)
 +`<div class="card"><button class="o" onclick="sb.auth.signOut().then(()=>location.href='index.html')">Log out</button> <a class="b o" href="index.html">Back to app</a></div>`};
const _d3=draw;
draw=function(){const mine=tab==='draws';if(mine)tab='inbox';_d3();if(mine){tab='draws';$('app').innerHTML=drawsV()}
 const n=$('nav');if(n){if(mine)n.querySelectorAll('button.on').forEach(b=>b.classList.remove('on'));n.insertAdjacentHTML('beforeend',`<button class="${mine?'on':''}" onclick="tab='draws';draw();scrollTo(0,0)">Draw</button>`)}};

/* ===== admin4 ===== */
/* Admin: Auto cleanup settings (how many days to keep notifications and chat) + Clean now. Load after admin3.js in admin.html */
Object.assign(NUM,{notif_keep_days:'Delete notifications older than (days)',chat_keep_days:'Delete chat messages older than (days)'});
const _sv4=settingsV;
settingsV=function(){
 const g=grp('clean','🧹','c2','Auto cleanup','Keeps the app tidy: old notifications and chat messages are removed',numC('notif_keep_days')+numC('chat_keep_days')+`<div class="card"><div class="hlp mute">Cleanup runs by itself. You can also run it now.</div><div style="margin-top:8px">${B('o','Clean now','cleanNow()')}</div></div>`);
 const m='<div class="card"><button class="o" onclick="sb.auth.signOut()',h=_sv4();return h.includes(m)?h.replace(m,g+m):h+g};
async function cleanNow(){const{data,error}=await sb.rpc('cleanup_old',{p_force:true});if(error){toast(error.message);return}toast('Cleaned: '+(data||0)+' old items removed')}
setTimeout(()=>{try{sb.rpc('cleanup_old')}catch(e){}},5000);
/* New-activity badges: red number on each tab, count in the browser tab title, and a toast when something new arrives */
(function(){
 const st=document.createElement('style');
 st.textContent='nav button{position:relative}.nbg{position:absolute;top:0;right:calc(50% - 24px);min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:#e0475b;color:#fff;font:700 11px/18px sans-serif;font-style:normal;text-align:center;box-shadow:0 0 0 2px var(--card)}';
 document.head.appendChild(st);
 let prev=-1;const _d4=draw;
 draw=function(){_d4();const nav=document.getElementById('nav');if(!nav)return;let total=0;
  nav.querySelectorAll('button').forEach(b=>{const m=b.textContent.match(/\((\d+)\)/);
   if(m){total+=+m[1];b.innerHTML=b.innerHTML.replace(/\s*\(\d+\)/,'');b.insertAdjacentHTML('beforeend','<i class="nbg">'+m[1]+'</i>')}});
  document.title=(total?'('+total+') ':'')+'CrownEarn Admin';
  if(prev>=0&&total>prev&&typeof toast==='function')toast('🔔 New activity: '+(total-prev)+' new');
  prev=total};
})();

/* ===== Choose which paid withdrawals are shown to visitors ===== */
const _announceCard=announceCard;
announceCard=function(){return _announceCard()+`<div class="card"><label style="margin-top:0">Payouts shown on the login page (tap to show or hide)</label><div id="pubp" class="mute">Loading...</div></div>`};
async function loadPub(){const e=$('pubp');if(!e)return;const{data,error}=await sb.from('withdrawals').select('id,amount_pkr,method,show_public,user_id').eq('status','paid').order('id',{ascending:false}).limit(20);
 if(error){e.textContent=error.message;return}
 e.innerHTML=(data||[]).map(w=>`<div class="row" style="margin-top:6px"><span>PKR ${esc(w.amount_pkr)} · ${esc(w.method)} · ${nm(w.user_id)}</span>${B(w.show_public?'ok':'o',w.show_public?'Shown':'Hidden',`setPub(${w.id},${!w.show_public})`)}</div>`).join('')||'No paid withdrawals yet.'}
async function setPub(id,v){const{error}=await sb.rpc('admin_set_public',{p_id:id,p_show:v});if(error){toast(error.message);return}await loadPub()}
{const _d2=draw;draw=function(){_d2.apply(this,arguments);setTimeout(loadPub,0)}}

/* ===== CrownEarn v21 admin: Website design (logos, buttons, colours, texts) + Withdrawal options ===== */
const FN=n=>{const x=+n;return isFinite(x)?x.toLocaleString('en-US',{maximumFractionDigits:2}):n};
const ceUrl=v=>{v=String(v||'').trim();if(!v)return '';if(/^https:\/\//.test(v))return v;if(v.includes('/'))return sb.storage.from('logos').getPublicUrl(v).data.publicUrl;return /^[\w.-]+\.(png|jpe?g|webp|svg)$/i.test(v)?v:''};
const ceBi=(en,ur)=>`<b>${en}</b><div class="mute" dir="rtl" style="text-align:right">${ur}</div>`;
const ceJson=(k,d)=>{try{const v=JSON.parse(sv(k).text_value||'');return v===null||v===undefined?d:v}catch(e){return d}};
const cePng=async(f,mx)=>{const b=await createImageBitmap(f),s=Math.min(1,mx/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*s);c.height=Math.round(b.height*s);c.getContext('2d').drawImage(b,0,0,c.width,c.height);return new Promise(r=>c.toBlob(r,'image/png'))};
const CE_SLOTS=[['main','Main logo','مین لوگو','Home screen, profile and pop-ups','ہوم اسکرین، پروفائل اور پاپ اپ'],['login','Login page logo','لاگ اِن صفحے کا لوگو','Shown before sign in','لاگ اِن سے پہلے نظر آتا ہے'],['loading','Loading screen logo','لوڈنگ اسکرین کا لوگو','Shown while the app opens','ایپ کھلتے وقت نظر آتا ہے'],['admin','Admin panel logo','ایڈمن پینل کا لوگو','Top of this admin panel','اس ایڈمن پینل کے اوپر']];
function ceLogoCard(s){const k=s[0],v=sv('logo_'+k).text_value||'',u=ceUrl(v);
 return `<div class="card"><div class="lgs">${u?`<img class="pv" src="${esc(u)}" alt="">`:'<div class="none">—</div>'}<div style="flex:1;min-width:150px">${ceBi(s[1]+' / '+s[2],'')}<div class="mute hlp">${s[3]}</div><div class="mute hlp" dir="rtl" style="text-align:right">${s[4]}</div></div></div><input id="lf_${k}" type="file" accept="image/*" style="margin-top:10px"><div class="row" style="margin-top:8px;justify-content:flex-start">${B('ok','Upload / اپ لوڈ',`ceUpLogo('${k}')`)}${B('o','Use app icon / ایپ آئیکن',`ceSetLogo('${k}','icon-192.png')`)}${v?B('no','Remove / ہٹائیں',`ceSetLogo('${k}','')`):''}</div></div>`}
async function ceSetLogo(k,v){await rpc('set_text_setting',{p_key:'logo_'+k,p_text:v},'Saved / محفوظ ہو گیا')}
async function ceUpLogo(k){const f=($('lf_'+k)||{}).files&&$('lf_'+k).files[0];if(!f){toast('Choose a picture first / پہلے تصویر چنیں');return}
 try{const{data:{session}}=await sb.auth.getSession(),path=session.user.id+'/logo_'+k+'_'+Date.now()+'.png',up=await sb.storage.from('logos').upload(path,await cePng(f,512),{contentType:'image/png'});if(up.error){toast(up.error.message);return}await ceSetLogo(k,path)}catch(e){toast(e.message||'Upload failed')}}
function ceUi(){const u=ceJson('ui_config',{});return u&&typeof u==='object'?u:{}}
function ceTxRow(f,t){return `<div class="wrow"><input placeholder="Old text / پرانی تحریر" value="${esc(f||'')}" maxlength="80"><input placeholder="New text / نئی تحریر" value="${esc(t||'')}" maxlength="80"><button class="no" onclick="this.parentNode.remove()">✕</button></div>`}
function ceDesignCard(){const u=ceUi(),sel=(v,o)=>o.map(x=>`<option value="${x[0]}" ${v===x[0]?'selected':''}>${x[1]}</option>`).join(''),cc=!!(u.c1||u.c2||u.c3);
 return `<div class="card"><label style="margin-top:0">${ceBi('Button size','بٹن کا سائز')}</label><select id="ui_s">${sel(u.s||'m',[['s','Small / چھوٹا'],['m','Medium / درمیانہ'],['l','Large / بڑا']])}</select>
<label>${ceBi('Button corners (roundness)','بٹن کے کونے (گولائی)')}</label><input id="ui_r" type="range" min="4" max="32" value="${+u.r||14}">
<label>${ceBi('Button style','بٹن کا انداز')}</label><select id="ui_st">${sel(u.st||'g',[['g','Gradient / رنگوں کا امتزاج'],['s','Solid colour / سادہ رنگ'],['o','Outline / صرف کنارہ']])}</select>
<label style="display:flex;align-items:center;gap:8px"><input id="ui_cc" type="checkbox" style="width:auto" ${cc?'checked':''}><span>${ceBi('Change colours','رنگ بدلیں')}</span></label>
<div class="row" style="justify-content:flex-start;gap:14px;margin-top:6px"><label style="margin:0">Main / مین<br><input id="ui_c1" type="color" value="${u.c1||'#5b8dff'}" style="width:64px;padding:2px"></label><label style="margin:0">Second / دوسرا<br><input id="ui_c2" type="color" value="${u.c2||'#8a5cff'}" style="width:64px;padding:2px"></label><label style="margin:0">Gold / سنہری<br><input id="ui_c3" type="color" value="${u.c3||'#f3c969'}" style="width:64px;padding:2px"></label></div>
<div class="hlp mute" style="margin-top:10px">${'Change any word you see in the app: write the old text exactly, then the new text.'}</div><div class="hlp mute" dir="rtl" style="text-align:right">ایپ میں نظر آنے والا کوئی بھی لفظ بدلیں: پرانی تحریر ہو بہو لکھیں، پھر نئی تحریر۔</div>
<div id="ui_tx">${(Array.isArray(u.tx)?u.tx:[]).map(x=>ceTxRow(x.f,x.t)).join('')}</div>
<div class="row" style="justify-content:flex-start;margin-top:10px">${B('o','+ Add text / تحریر بڑھائیں','ceAddTx()')}${B('ok','Save design / محفوظ کریں','ceSaveUi()')}${B('no','Reset / ری سیٹ','ceResetUi()')}</div></div>`}
function ceAddTx(){$('ui_tx').insertAdjacentHTML('beforeend',ceTxRow('',''))}
function ceCollectUi(){const u={s:$('ui_s').value,r:+$('ui_r').value,st:$('ui_st').value};if(ceUi().th)u.th=ceUi().th;if($('ui_cc').checked){u.c1=$('ui_c1').value;u.c2=$('ui_c2').value;u.c3=$('ui_c3').value}
 const tx=[...document.querySelectorAll('#ui_tx .wrow')].map(r=>({f:r.children[0].value.trim(),t:r.children[1].value.trim()})).filter(x=>x.f&&x.t);if(tx.length)u.tx=tx;return u}
async function ceSaveUi(){const j=JSON.stringify(ceCollectUi());if(j.length>3900){toast('Too long, remove some texts / بہت لمبا ہے');return}await rpc('set_text_setting',{p_key:'ui_config',p_text:j},'Saved / محفوظ ہو گیا. Users see it after refresh')}
async function ceResetUi(){if(!await uiConfirm('Reset design? / ڈیزائن ری سیٹ کریں؟','Buttons, colours and texts return to the chosen theme look. Logos and the chosen theme stay.','Reset',true))return;await rpc('set_text_setting',{p_key:'ui_config',p_text:JSON.stringify(ceUi().th?{th:ceUi().th}:{})},'Reset / ری سیٹ ہو گیا')}
/* withdrawal options */
function ceWdRow(a,f){return `<div class="wrow"><input inputmode="decimal" placeholder="Amount PKR / رقم" value="${esc(a??'')}"><input inputmode="decimal" placeholder="Fee PKR / فیس" value="${esc(f??'')}"><button class="no" onclick="this.parentNode.remove()">✕</button></div>`}
function ceTiersCard(){let t=ceJson('wd_tiers',[]);if(!Array.isArray(t))t=[];
 return `<div class="card"><div class="hlp">The user picks one box. They <b>receive the Amount</b>; <b>Amount + Fee</b> is taken from their earnings. Example: 50 with fee 10 → user gets PKR 50 and PKR 60 leaves their balance. Fee 0 = no fee.</div><div class="hlp mute" dir="rtl" style="text-align:right;margin-top:6px">صارف ایک خانہ چنتا ہے۔ اسے <b>رقم</b> ملتی ہے اور اس کی کمائی سے <b>رقم + فیس</b> کٹتی ہے۔ مثال: 50 پر فیس 10 ہو تو صارف کو 50 روپے ملیں گے اور اس کے بیلنس سے 60 کٹیں گے۔ فیس 0 یعنی کوئی فیس نہیں۔</div>
<div class="row" style="margin-top:10px"><span class="mute">Amount PKR / رقم</span><span class="mute">Fee PKR / فیس</span></div><div id="wd_rows">${t.map(x=>ceWdRow(x.a,x.f||0)).join('')}</div>
<div class="row" style="justify-content:flex-start;margin-top:10px">${B('o','+ Add box / خانہ بڑھائیں','ceAddWd()')}${B('ok','Save / محفوظ کریں','ceSaveWd()')}</div>
<label>Payout time shown to users, e.g. "Paid in 3 to 5 days" / ادائیگی کا وقت</label><div class="row" style="flex-wrap:nowrap"><input id="wd_eta" maxlength="90" value="${esc(sv('wd_eta').text_value||'')}" placeholder="Paid in 3 to 5 days">${B('ok','Save / محفوظ کریں','ceSaveEta()')}</div><div class="hlp mute" style="margin-top:8px">If there are no boxes, users withdraw all their points, with the minimum from the Wallet settings. / اگر کوئی خانہ نہ ہو تو صارف اپنے سارے پوائنٹس نکلوائے گا۔</div></div>`}
async function ceSaveEta(){await rpc('set_text_setting',{p_key:'wd_eta',p_text:$('wd_eta').value.trim()},'Saved / محفوظ ہو گیا')}
function ceAddWd(){$('wd_rows').insertAdjacentHTML('beforeend',ceWdRow('',0))}
async function ceSaveWd(){const rows=[...document.querySelectorAll('#wd_rows .wrow')].map(r=>({a:+r.children[0].value,f:+r.children[1].value||0})).filter(x=>x.a>0);
 if(rows.some(x=>x.f<0)){toast('Fee cannot be negative / فیس منفی نہیں ہو سکتی');return}
 const seen={},list=rows.filter(x=>seen[x.a]?false:(seen[x.a]=1)).sort((a,b)=>a.a-b.a);
 if(!list.length&&!await uiConfirm('No boxes? / کوئی خانہ نہیں؟','Users will withdraw all their points again, without a fee.','Save',true))return;
 await rpc('set_text_setting',{p_key:'wd_tiers',p_text:JSON.stringify(list)},'Saved / محفوظ ہو گیا')}
/* website themes: tap a theme and the whole site changes */
function ceThemeCard(){const cur=ceUi().th||'aurora',T=window.CE_THEMES||[];
 if(!T.length)return '<div class="card mute">themes.js not loaded / تھیمز کی فائل نہیں ملی</div>';
 return `<div class="card hlp"><div>Pick a full design. The whole website changes, not just colours: menu position, cards, buttons, logo shape and fonts. To ask me for a change, just say the number, for example "Theme 3".</div><div class="hlp mute" dir="rtl" style="text-align:right;margin-top:6px">ایک مکمل ڈیزائن چنیں۔ پوری ویب سائٹ بدلتی ہے، صرف رنگ نہیں: مینو کی جگہ، کارڈ، بٹن، لوگو کی شکل اور فونٹ۔ مجھ سے تبدیلی کروانی ہو تو بس نمبر بتائیں، مثلاً "تھیم 3"۔</div></div>`
 +T.map(t=>{const on=t.id===cur;return `<div class="card" onclick="ceSetTheme('${t.id}')" style="cursor:pointer;padding:12px;border:2px solid ${on?'var(--gold)':'var(--line)'}"><div class="row" style="flex-wrap:nowrap;gap:12px;align-items:flex-start"><img src="theme-${t.n}.jpg" alt="" onerror="this.onerror=null;this.removeAttribute('src');this.style.height='160px';this.style.background='linear-gradient(135deg,${t.sw[0]},${t.sw[1]})'" style="flex:none;width:92px;border-radius:14px;border:2px solid ${t.sw[0]}"><div style="flex:1;min-width:0"><div style="font-size:20px;font-weight:800;color:var(--gold)">Theme ${t.n} / تھیم ${t.n}</div><b>${esc(t.en)} / ${esc(t.ur)}</b><div class="mute hlp" style="margin-top:4px">${esc(t.de)}</div><div class="mute hlp" dir="rtl" style="text-align:right">${esc(t.du)}</div><div style="margin-top:8px;font-weight:800;color:${on?'#22c55e':'var(--mute)'}">${on?'✓ Active / چالو':''}</div></div></div></div>`}).join('')}
async function ceSetTheme(id){const u=ceUi();u.th=id;await rpc('set_text_setting',{p_key:'ui_config',p_text:JSON.stringify(u)},'Theme saved / تھیم لگ گئی. Users see it after refresh')}
function ceAdminTheme(){try{let e=document.getElementById('ce-theme-adm');if(!e){e=document.createElement('style');e.id='ce-theme-adm';document.head.appendChild(e)}e.textContent='';}catch(x){}}
function ceEditorCard(){return `<div class="card"><div class="hlp">Open your real app in editor mode. Tap any button to <b>rename</b> it, <b>hide</b> it, or move it <b>earlier / later</b>. Press Save and everyone sees the change.</div><div class="hlp mute" dir="rtl" style="text-align:right;margin-top:6px">آپ کی اصل ایپ ایڈیٹر موڈ میں کھلے گی۔ کسی بھی بٹن کو دبائیں، اس کا <b>نام بدلیں</b>، اسے <b>ہٹائیں</b> یا <b>آگے پیچھے</b> کریں۔ پھر "محفوظ" دبائیں تو سب کو یہی نظر آئے گا۔</div><div class="row" style="justify-content:flex-start;margin-top:10px"><a class="b" href="index.html?edit=1">✏️ Open editor / ایڈیٹر کھولیں</a>${B('no','Reset all edits / سب ری سیٹ','ceResetLay()')}</div></div>`}
async function ceResetLay(){if(!await uiConfirm('Reset all edits? / سب ترمیمیں ری سیٹ؟','All renamed, hidden and moved buttons go back to the original.','Reset',true))return;await rpc('set_text_setting',{p_key:'ui_layout',p_text:'{}'},'Reset / ری سیٹ ہو گیا')}
if(SO.editor===undefined)SO.editor=true;
const _sv5=settingsV;
settingsV=function(){const g=grp('gpages','📖','c2','Instruction pages / ہدایات کے صفحات','Pages shown after login / لاگ اِن کے بعد آنے والے صفحے',ceGuideCard())+grp('editor','✏️','c1','Website editor / ویب سائٹ ایڈیٹر','Rename, hide and move buttons in the real app / اصل ایپ میں بٹن کا نام، جگہ اور ہٹانا',ceEditorCard())+grp('theme','🖌️','c2','Website theme / ویب سائٹ تھیم','Pick a full look for the whole site / پوری ویب سائٹ کا ڈیزائن چنیں',ceThemeCard())+grp('design','🎨','c1','Website design / ویب سائٹ ڈیزائن','Logos, buttons, colours, texts / لوگو، بٹن، رنگ، تحریر',CE_SLOTS.map(ceLogoCard).join('')+ceDesignCard())
 +grp('wdopt','💸','c0','Withdrawal options / ودڈرا کے خانے','Amounts and fees users can pick / صارف کے لیے رقم اور فیس',ceTiersCard());
 const m='<div class="card"><button class="o" onclick="sb.auth.signOut()',h=_sv5();return h.includes(m)?h.replace(m,g+m):h+g};
function ceAdminLogo(){try{const u=ceUrl(sv('logo_admin').text_value||''),i=document.querySelector('.ah img');if(i){if(u){i.style.display='';i.src=u}}}catch(e){}}
{const _d6=draw;draw=function(){_d6.apply(this,arguments);ceAdminLogo();ceAdminTheme()}}

/* ===== Help switch: shows how to use every button, in Urdu, under the button ===== */
const CE_HELP={
 'refresh':'تازہ ترین ڈیٹا دوبارہ لوڈ کرتا ہے۔',
 'message':'اس صارف کے ساتھ چیٹ کھولتا ہے۔',
 'approve':'ثبوت یا ڈپازٹ درست ہو تو منظور کریں۔ صارف کو اس کے پوائنٹس یا رقم مل جاتی ہے۔',
 'reject and refund':'ودڈرا کی درخواست مسترد کریں۔ صارف کے پوائنٹس اسے واپس مل جاتے ہیں۔',
 'reject':'ثبوت یا ڈپازٹ غلط ہو تو مسترد کریں۔ وجہ لکھ سکتے ہیں۔',
 'mark paid':'رقم صارف کو بھیجنے کے بعد اس کو "ادا شدہ" کریں۔ ٹرانزیکشن آئی ڈی لکھ سکتے ہیں۔',
 'publish task':'ٹاسک منظور کر کے صارفین کو دکھانا شروع کریں۔',
 'close task':'ٹاسک بند کریں تاکہ مزید لوگ اسے نہ کر سکیں۔',
 'save mode':'چنا ہوا موڈ محفوظ کریں۔',
 'save pictures':'چنی ہوئی تصویریں محفوظ کریں۔',
 'save design':'بٹن کا سائز، گولائی، رنگ اور الفاظ سب کے لیے محفوظ کریں۔',
 'save':'اوپر کے خانوں میں جو تبدیلی کی ہے اسے محفوظ کریں۔',
 'clear all chats':'سب صارفین کی ساری چیٹ اور فائلیں مٹا دیتا ہے۔ واپس نہیں آتیں۔',
 'clear chat':'اس صارف کی ساری چیٹ اور تصویریں/ویڈیوز مٹا دیتا ہے۔',
 'clear':'تلاش کا خانہ خالی کریں۔',
 'back':'پچھلی فہرست پر واپس جائیں۔',
 'unblock':'صارف کا بلاک ہٹائیں۔ وہ دوبارہ ٹاسک، ڈپازٹ اور ودڈرا کر سکے گا۔',
 'block':'صارف کو بلاک کریں۔ وہ ٹاسک، ڈپازٹ اور ودڈرا نہیں کر سکے گا۔',
 'apply':'لکھی ہوئی رقم یا پوائنٹس صارف کے اکاؤنٹ میں جمع یا کم کریں۔',
 'search':'نام یا ای میل سے صارف ڈھونڈیں۔',
 'winner':'لکی ڈرا کا فاتح چنیں۔',
 'create draw':'نیا لکی ڈرا شروع کریں۔',
 'close entries':'ڈرا میں مزید شرکت بند کریں۔',
 'cancel':'اس ڈرا کو منسوخ کریں۔',
 'draw':'ڈرا کی تفصیل اور شرکاء دیکھیں۔',
 'clean now':'پرانا غیر ضروری ڈیٹا ابھی صاف کریں۔',
 'upload':'اپنے فون سے تصویر چن کر لوگو لگائیں۔',
 'use app icon':'ایپ کا اصل آئیکن بطور لوگو لگائیں۔',
 'remove':'یہ لوگو ہٹائیں۔ اصل ڈیزائن واپس آ جائے گا۔',
 '+ add text':'الفاظ بدلنے کی نئی قطار جوڑیں۔',
 '+ add box':'ودڈرا کا نیا خانہ جوڑیں۔ رقم اور فیس لکھیں۔',
 'reset all edits':'ایڈیٹر کی ساری ترمیمیں ختم کر کے بٹن اصل حالت میں لائیں۔',
 'reset':'ڈیزائن کی تبدیلیاں ختم کر کے تھیم کا اصل انداز لائیں۔',
 'open editor':'اصل ایپ کھلتی ہے۔ بٹن دبا کر نام بدلیں، ہٹائیں، جگہ بدلیں یا نیا بٹن بنائیں۔',
 '+ add page':'ہدایات کا نیا صفحہ جوڑیں۔ ہر صفحے پر عنوان، متن اور تصویر ڈال سکتے ہیں۔',
 'save pages':'سارے ہدایتی صفحات محفوظ کریں۔ لاگ اِن کے بعد صارفین کو یہی نظر آئیں گے۔',
 'remove picture':'اس صفحے سے تصویر ہٹائیں۔',
 'move up':'اس صفحے کو اوپر لے جائیں۔',
 'move down':'اس صفحے کو نیچے لے جائیں۔',
 'delete page':'یہ صفحہ مٹا دیں۔',
 'view screenshot':'صارف کا بھیجا ہوا ثبوت بڑا کر کے دیکھیں۔',
 'log out':'ایڈمن پینل سے باہر نکلیں۔',
 'edit':'پیغام کا متن بدلیں۔ بھیجنے کے 15 منٹ تک ممکن ہے۔',
 'delete':'یہ پیغام مٹا دیں۔',
 'attach picture':'چیٹ میں تصویر بھیجیں۔',
 'record voice message':'آواز ریکارڈ کر کے بھیجیں۔'
};
const CE_HELP_KEYS=Object.keys(CE_HELP).sort((a,b)=>b.length-a.length);
function ceHelpFor(b){const raw=(b.getAttribute('aria-label')||b.textContent||'').split(' / ')[0].replace(/^[^A-Za-z+]+/,'').replace(/\s+/g,' ').trim().toLowerCase();if(!raw)return '';
 for(const k of CE_HELP_KEYS)if(raw===k||raw.startsWith(k+' ')||raw.startsWith(k+'('))return CE_HELP[k];return ''}
function ceHelp(){try{const on=localStorage.getItem('adm_help')==='1';document.body.classList.toggle('hlp-on',on);
 if(!on){document.querySelectorAll('.uh').forEach(e=>e.remove());return}
 document.querySelectorAll('#app button, #app a.b, #app a.bt').forEach(b=>{if(b.closest('.uh')||(b.nextElementSibling&&b.nextElementSibling.classList.contains('uh')))return;const h=ceHelpFor(b);if(!h)return;
  const d=document.createElement('div');d.className='uh';d.dir='rtl';d.textContent=h;b.insertAdjacentElement('afterend',d)})}catch(e){}}
function ceToggleHelp(){const on=localStorage.getItem('adm_help')==='1';try{localStorage.setItem('adm_help',on?'0':'1')}catch(e){}ceHelpBtn();ceHelp()}
function ceHelpBtn(){const b=document.getElementById('uhb');if(b){const on=localStorage.getItem('adm_help')==='1';b.textContent=on?'ℹ️ استعمال ✓':'ℹ️ استعمال';b.className=on?'ok':'o'}}
{const st=document.createElement('style');st.textContent=".hlp{display:none!important}body.hlp-on .hlp{display:block!important}.uh{font:500 13px/1.7 'Noto Naskh Arabic',serif;color:var(--mute);margin:3px 2px 10px;text-align:right}#uhb{padding:6px 12px;font-size:13px;margin-inline-start:auto;white-space:nowrap}";document.head.appendChild(st);
 const h=document.querySelector('.ah');if(h&&!document.getElementById('uhb')){h.insertAdjacentHTML('beforeend','<button id="uhb" class="o" onclick="ceToggleHelp()" aria-label="Help"></button>');ceHelpBtn()}
 const _d7=draw;draw=function(){_d7.apply(this,arguments);ceHelp()};
 if(window.MutationObserver){let q=0;new MutationObserver(()=>{if(q||localStorage.getItem('adm_help')!=='1')return;q=1;requestAnimationFrame(()=>{q=0;ceHelp()})}).observe(document.body,{childList:true,subtree:true})}
 ceHelp()}

/* ===== Instruction pages (shown after login): any number of pages, each with text and a picture ===== */
function ceGpRow(p){p=p||{};return `<div class="card gpg" data-img="${esc(p.i||'')}"><div class="row" style="flex-wrap:nowrap"><b style="flex:1">Page / صفحہ <span class="gpn"></span></b><button class="o" onclick="ceGpMove(this,-1)" aria-label="Move up">▲</button><button class="o" onclick="ceGpMove(this,1)" aria-label="Move down">▼</button><button class="no" onclick="ceGpDel(this)" aria-label="Delete page">🗑</button></div>
<label>Title (English)</label><input class="te" maxlength="80" value="${esc(p.te||'')}">
<label>عنوان (اردو)</label><input class="tu" dir="rtl" maxlength="80" value="${esc(p.tu||'')}">
<label>Text (English)</label><textarea class="xe" rows="4" maxlength="900">${esc(p.xe||'')}</textarea>
<label>متن (اردو)</label><textarea class="xu" dir="rtl" rows="4" maxlength="900">${esc(p.xu||'')}</textarea>
<label>Picture / تصویر</label><div class="lgs"><img class="pv gpi" alt="" ${p.i?'src="'+esc(ceUrl(p.i))+'"':'style="display:none"'}><div style="flex:1;min-width:150px"><input type="file" accept="image/*" onchange="ceGpUp(this)"><div style="margin-top:6px">${B('o','Remove picture / تصویر ہٹائیں','ceGpRm(this)')}</div></div></div></div>`}
function ceGpNum(){document.querySelectorAll('#gp_rows .gpg').forEach((r,i)=>{r.querySelector('.gpn').textContent=i+1})}
function ceGuideCard(){let a=ceJson('guide_pages',[]);if(!Array.isArray(a))a=[];
 return `<div class="hlp mute">These pages appear one by one after a user logs in, with Next and Back buttons. Add as many pages as you like, each with a title, text and a picture. If there are no pages here, the old text guide is used. / لاگ اِن کے بعد یہ صفحے ایک ایک کر کے آتے ہیں۔ جتنے چاہیں صفحے بنائیں۔ کوئی صفحہ نہ ہو تو پرانی تحریر والی ہدایات چلتی ہیں۔</div><div id="gp_rows">${a.map(ceGpRow).join('')}</div><div class="row" style="justify-content:flex-start;margin-top:10px">${B('o','+ Add page / صفحہ بڑھائیں','ceGpAdd()')}${B('ok','Save pages / صفحات محفوظ کریں','ceSaveGp()')}</div>`}
function ceGpAdd(){$('gp_rows').insertAdjacentHTML('beforeend',ceGpRow({}));ceGpNum();const l=$('gp_rows').lastElementChild;if(l)l.scrollIntoView({block:'center'})}
function ceGpDel(b){const r=b.closest('.gpg');if(r){r.remove();ceGpNum()}}
function ceGpMove(b,d){const r=b.closest('.gpg'),o=d<0?r.previousElementSibling:r.nextElementSibling;if(!o)return;if(d<0)o.before(r);else o.after(r);ceGpNum()}
function ceGpRm(b){const r=b.closest('.gpg');r.dataset.img='';const i=r.querySelector('.gpi');i.style.display='none';i.removeAttribute('src')}
async function ceGpUp(inp){const f=inp.files&&inp.files[0];if(!f)return;const r=inp.closest('.gpg');
 try{const{data:{session}}=await sb.auth.getSession(),path=session.user.id+'/gp_'+Date.now()+'.png',up=await sb.storage.from('logos').upload(path,await cePng(f,900),{contentType:'image/png'});if(up.error){toast(up.error.message);return}
  r.dataset.img=path;const i=r.querySelector('.gpi');i.src=ceUrl(path);i.style.display='';toast('Picture added / تصویر لگ گئی')}catch(e){toast(e.message||'Upload failed')}}
async function ceSaveGp(){const pages=[...document.querySelectorAll('#gp_rows .gpg')].map(r=>({te:r.querySelector('.te').value.trim(),tu:r.querySelector('.tu').value.trim(),xe:r.querySelector('.xe').value.trim(),xu:r.querySelector('.xu').value.trim(),i:r.dataset.img||''})).filter(p=>p.te||p.tu||p.xe||p.xu||p.i);
 const j=JSON.stringify(pages);if(j.length>11500){toast('Too much text or too many pages / مواد بہت زیادہ ہے');return}
 await rpc('set_guide_setting',{p_key:'guide_pages',p_val:j},'Saved / محفوظ ہو گیا ('+pages.length+')')}

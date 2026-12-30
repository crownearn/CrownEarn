/* ===== admin.js ===== */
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
  wrap.style.cssText='position:fixed;inset:0;z-index:99000;background:rgba(2,6,20,.72);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:20px';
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
const NUM={pkr_per_point:'PKR per point (0.01 means PKR 10 per 1000 pts)',usd_to_pkr:'US dollar in PKR (for the profit report, and offers paid in dollars)',offer_user_share:'Users\' share of offer earnings when a network pays in dollars (0.5 = 50%)',fee_percent:'Platform fee % on user tasks',min_withdraw_points:'Minimum withdrawal (points)',dep_need_shot:'Deposit needs a payment screenshot (1 = yes, 0 = no)',dep_max_pending:'Most deposit requests one member can have waiting at once',dep_max_amount:'Largest single deposit allowed (PKR)',wd_max_pending:'Most withdrawal requests one member can have waiting at once',wd_max_accounts:'Most withdrawal accounts one member can save',min_deposit:'Minimum deposit (PKR)',daily_bonus:'Daily bonus (points)',daily_bonus7:'7th day bonus (points)',spin_price:'Lucky spin price (points, 0 = spin closed)',review_auto_days:'Days before an unreviewed proof comes to admin (0 = off)',referral_percent:'Referral commission %',referral_first_bonus:'Referral bonus (points)',referral_min_tasks:'Tasks a friend must finish before the bonus',min_task_price:'Minimum reward per task for user-made tasks (PKR)',min_task_slots:'Minimum people per user-made task',wd_max_per_day:'Most withdrawals one user can request per day (0 = no limit)',wd_max_pkr_day:'Most money one user can withdraw per day, PKR (0 = no limit)'};
const nm=id=>esc(D.name[id]||'User');
const B=(c,t,fn)=>`<button class="${c}" onclick="${fn}">${t}</button>`;
const empty='<div class="mute">Nothing pending</div>';
var OWNER_RPC=/^(admin_adjust|admin_reset_all|admin_delete_task|admin_delete_closed_tasks|admin_add_task|admin_set_top|admin_allow_payout_number|admin_release_payout|admin_set_wd_methods|admin_create_draw|admin_cancel_draw|admin_clear_chat|admin_set_public|cleanup_old|set_(?!task_info$)[a-z_]+|staff_[a-z_]+)$/;
const RBUSY={};
const RCONF={
 review_deposit:a=>a.p_ok?['Approve this deposit?','Task credit will be added to the user.','Approve',false]:['Reject this deposit?','The user will not receive any credit.','Reject',true],
 review_withdraw:a=>a.p_ok?null:['Reject and refund?','The points go back to the user.','Reject & refund',true],
 review_submission:a=>a.p_ok?['Approve this proof?','The user will receive the reward points.','Approve',false]:null,
 review_task:a=>a.p_ok?['Approve this task?','It will go live for all users.','Approve',false]:['Reject this task?','The owner credit is refunded.','Reject',true],
 admin_close_draw:()=>['Close entries?','No one can join this draw after this.','Close entries',true]
};
async function rpc(n,a,msg){const k=n+JSON.stringify(a||{});if(RBUSY[k])return;
 if(window.ROLE==='viewer'){toast('View only: this role cannot change anything');return}
 if(window.ROLE==='manager'&&OWNER_RPC.test(n)){toast('Only the owner can do this');return}
 const c=RCONF[n]&&RCONF[n](a||{});if(c&&!await uiConfirm(c[0],c[1],c[2],c[3]))return;
 if(RBUSY[k])return;RBUSY[k]=1;
 try{const{error}=await sb.rpc(n,a);if(error){toast(error.message);return false}toast(msg||'Done');await load();return true}finally{delete RBUSY[k]}}
async function load(){
 const[pr,dp,wd,tk,sm,dq,st]=await Promise.all([
  sb.from('profiles').select('id,name,points,credit_pkr,is_admin,created_at,flag,last_seen').order('created_at',{ascending:false}).limit(300),
  sb.from('deposits').select('*').eq('status','pending').order('id'),
  sb.from('withdrawals').select('*').eq('status','pending').order('id'),
  sb.from('tasks').select('*').order('id',{ascending:false}).limit(200),
  sb.from('submissions').select('*').eq('status','pending').order('id').limit(200),
  sb.from('submissions').select('*').eq('status','rejected').not('rej_by','is',null).eq('admin_seen',false).order('appealed',{ascending:false}).order('id').limit(100),
  sb.from('settings').select('*')]);
 if(pr.error)pr.data=(await sb.from('profiles').select('id,name,points,credit_pkr,is_admin,created_at').order('created_at',{ascending:false}).limit(300)).data;
 D={users:pr.data||[],dep:dp.data||[],wd:wd.data||[],tasks:tk.data||[],subs:sm.data||[],disp:dq.error?[]:(dq.data||[]),st:st.data||[]};
 D.name=Object.fromEntries(D.users.map(u=>[u.id,u.name]));D.flagged=Object.fromEntries(D.users.filter(u=>u.flag).map(u=>[u.id,1]));D.task=Object.fromEntries(D.tasks.map(t=>[t.id,t]));if(window.loadX)await loadX();draw()}
function inbox(){
 const rev=D.tasks.filter(t=>t.status==='review'),ps=D.subs.filter(s=>((D.task[s.task_id]||{}).owner===null||(s.escalated_at&&s.escalated_at>=s.created_at)));
 return `<div class="row"><h1>Inbox</h1>${B('o','Refresh','load()')}</div>
<h2>Deposits (${D.dep.length})</h2>${D.dep.map(d=>`<div class="card"><div class="row"><b>PKR ${d.amount_pkr}</b><span class="tag">${esc(d.method)}</span></div><div class="mute">${nm(d.user_id)} ${B('o','Message',`openT('${d.user_id}','Deposit PKR ${d.amount_pkr}')`)} · Txn ID: <b>${/^SHOT-/.test(d.txn_id)?'none (screenshot only)':esc(d.txn_id)}</b></div>${d.proof?`<div style="margin-top:8px">${proofHtml(d.proof)}</div>`:'<div class="mute" style="margin-top:6px">No screenshot attached.</div>'}<div class="row" style="margin-top:8px">${B('ok','Approve',`rpc('review_deposit',{p_id:${d.id},p_ok:true},'Credit added')`)}${B('no','Reject',`rpc('review_deposit',{p_id:${d.id},p_ok:false},'Rejected')`)}</div></div>`).join('')||empty}
<h2>Withdrawals (${D.wd.length})</h2>${D.wd.map(w=>`<div class="card"><div class="row"><b>PKR ${w.amount_pkr}</b><span class="tag">${esc(w.method)}</span></div><div style="margin-top:4px"><b>${nm(w.user_id)}</b> ${D.flagged&&D.flagged[w.user_id]?'<span class="tag" style="background:#ffe0e6;color:#8a1f2b">⚠ shared device</span>':''}</div><div class="mute" style="margin-top:2px;overflow-wrap:anywhere">Send to: <b dir="ltr">${esc(w.account_no)}</b> ${B('o','📋 Copy number',`ceCopy('${esc(w.account_no).replace(/'/g,'')}','Number copied')`)} · Name: <b>${esc(w.account_name||'-')}</b></div><div style="margin-top:10px">${B('vip','👑 Full details',`xUser('${w.user_id}',${+w.amount_pkr||0})`)}</div><div class="hlp mute" style="margin-top:8px">Send the money first, then press Mark paid.</div><div class="row" style="margin-top:8px;gap:8px;flex-wrap:wrap">${B('ok','Mark paid',`rpc('review_withdraw',{p_id:${w.id},p_ok:true},'Marked paid')`)}${B('o','Message',`openT('${w.user_id}','Withdrawal PKR ${w.amount_pkr}')`)}${B('no','Reject and refund',`rpc('review_withdraw',{p_id:${w.id},p_ok:false},'Refunded to user')`)}</div></div>`).join('')||empty}
<h2>Tasks to review (${rev.length})</h2>${rev.map(t=>`<div class="card"><b>${esc(t.title)}</b><div class="mute">${nm(t.owner)} ${B('o','Message',`openT('${t.owner}','Task: ${esc(t.title).slice(0,25)}')`)} · ${esc(t.kind)} · PKR ${t.price_pkr} x ${t.slots} = PKR ${t.price_pkr*t.slots}</div><div class="mute"><a href="${esc(t.link)}" target="_blank" rel="noopener noreferrer" style="color:var(--pri)">${esc(t.link)}</a></div><div class="row" style="margin-top:8px">${B('ok','Approve',`rpc('review_task',{p_id:${t.id},p_ok:true},'Task is live')`)}${B('no','Reject',`rpc('review_task',{p_id:${t.id},p_ok:false},'Rejected and credit refunded')`)}</div></div>`).join('')||empty}
<h2>Proofs for your tasks (${ps.length})</h2>${ps.map(s=>`<div class="card"><b>${esc((D.task[s.task_id]||{}).title)}</b><div class="mute">${nm(s.user_id)} ${B('o','Message',`openT('${s.user_id}','Proof review')`)} · Proof: ${proofHtml(s.proof)}</div><div class="row" style="margin-top:8px">${B('ok','Approve',`rpc('review_submission',{p_id:${s.id},p_ok:true},'Points sent')`)}${B('no','Reject',`rpc('review_submission',{p_id:${s.id},p_ok:false},'Rejected')`)}</div></div>`).join('')||empty}
<h2>Rejected by owners (${(D.disp||[]).length})</h2>${(D.disp||[]).map(s=>{const t=D.task[s.task_id]||{};return `<div class="card"><div class="row"><b>${esc(t.title||'Task')}</b>${s.appealed?'<span class="tag" style="background:#fee2e2;color:#b91c1c">Worker asked for a check</span>':'<span class="tag">Owner rejected</span>'}</div><div class="mute">Owner: ${nm(t.owner)} ${B('o','Message owner',`openT('${t.owner}','Why did you reject a proof?')`)}</div><div class="mute">Worker: ${nm(s.user_id)} ${B('o','Message worker',`openT('${s.user_id}','Your rejected proof')`)}</div><div class="mute">Proof: ${proofHtml(s.proof)}</div><div class="mute"><b>Owner's reason:</b> ${esc(s.reason||'-')}</div>${s.appeal_note?`<div class="mute"><b>Worker says:</b> ${esc(s.appeal_note)}</div>`:''}<div class="mute" style="font-size:12px">If you approve: PKR ${t.price_pkr||0} is taken from the owner and the worker gets ${t.reward_points||0} points.</div><div class="row" style="margin-top:8px">${B('g','Approve and pay worker',`rpc('admin_decide_dispute',{p_id:${s.id},p_approve:true},'Approved. The worker was paid and the owner charged')`)}${B('o','Keep rejected',`rpc('admin_decide_dispute',{p_id:${s.id},p_approve:false},'Rejection kept')`)}</div></div>`}).join('')||empty}`}

function tasksV(){return `<h1>Add a task</h1><div class="card"><label>Type</label><select id="kd"><option>App install</option><option>Sign up</option><option>Survey</option><option>Other</option></select><label>Title</label><input id="tt" maxlength="80" placeholder="e.g. Install the app and open it"><label>Link</label><input id="lk" placeholder="https://"><label>Reward for the worker (points)</label><input id="rp" inputmode="numeric" value="500"><label>How many people can do it</label><input id="sl" inputmode="numeric" value="1000"><div style="margin-top:12px">${B('ok','Publish task','pub()')}</div></div>
<div class="row" style="margin-top:16px"><h2 style="margin:0">All tasks</h2>${D.tasks.some(t=>t.status==='closed'||t.status==='rejected')?B('o',`Delete finished (${D.tasks.filter(t=>t.status==='closed'||t.status==='rejected').length})`,`delClosed()`):''}</div>${D.tasks.map(t=>`<div class="card"><div class="row" style="gap:10px">${t.logo?`<img src="${logoUrl(t.logo)}" alt="" width="44" height="44" style="border-radius:12px;object-fit:cover;flex:none" onerror="this.style.display='none'">`:''}<b style="flex:1;min-width:0">${esc(t.title)}</b><span class="tag">${esc(t.status)}</span></div><div class="mute">${t.owner?nm(t.owner):'Platform'} · ${t.reward_points} pts · ${t.done_count} / ${t.slots} done</div>${!t.owner&&t.status==='live'?`<div style="margin-top:8px">${B('o','Close task',`rpc('admin_close_task',{p_id:${t.id}},'Closed')`)}</div>`:''}${t.status==='closed'||t.status==='rejected'?`<div style="margin-top:8px">${B('o','Delete',`delTask(${t.id})`)}</div>`:''}</div>`).join('')}`}
async function delTask(id){if(!await uiConfirm('Delete this task?','It disappears for everyone, together with its old proofs. This cannot be undone.','Delete',true))return;await rpc('admin_delete_task',{p_id:id},'Task deleted')}
async function delClosed(){if(!await uiConfirm('Delete all finished tasks?','Every closed or rejected task and its old proofs are removed. Live tasks stay. This cannot be undone.','Delete all',true))return;await rpc('admin_delete_closed_tasks',{},'Finished tasks deleted')}

const sv=k=>D.st.find(x=>x.key===k)||{};
async function saveS(k){await rpc('set_setting',{p_key:k,p_value:+$('s_'+k).value},'Saved')}





function draw(){$('app').innerHTML={inbox,tasks:tasksV,users:usersV,msgs:msgsV,settings:settingsV}[tab]();
 const n=D.dep.length+D.wd.length+(D.disp||[]).length+D.tasks.filter(t=>t.status==='review').length+D.subs.filter(s=>((D.task[s.task_id]||{}).owner===null||(s.escalated_at&&s.escalated_at>=s.created_at))).length;
 $('nav').innerHTML=[['inbox','Inbox'+(n?' ('+n+')':'')],['tasks','Tasks'],['users','Users'],['msgs','Chat'+(window.unreadA&&unreadA()?' ('+unreadA()+')':'')],['settings','Settings']].map(t=>`<button class="${tab===t[0]?'on':''}" onclick="tab='${t[0]}';draw();scrollTo(0,0)">${t[1]}</button>`).join('')}
/* ===== Two-step login gate: runs before anything else once a staff member has enrolled an authenticator app ===== */
async function ceMfaGate(){
 try{
  const a=await sb.auth.mfa.getAuthenticatorAssuranceLevel();
  if(a.error||!a.data||a.data.nextLevel!=='aal2'||a.data.currentLevel==='aal2')return true;
  const f=await sb.auth.mfa.listFactors();const fac=((f.data&&f.data.totp)||[]).find(x=>x.status==='verified');
  if(!fac)return true;
  return await new Promise(res=>{
   $('app').innerHTML='<div class="card" style="max-width:380px;margin:40px auto;text-align:center"><div style="font-size:34px">🔐</div><b style="font-size:18px">Two-step login</b>'
    +'<p class="mute" style="margin:6px 0 12px">Open your authenticator app and type the 6-digit code for CrownEarn.</p>'
    +'<input id="mfa_g" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="123456" aria-label="6-digit code" dir="ltr" style="text-align:center;font-size:24px;letter-spacing:.35em">'
    +'<div id="mfa_ge" class="mute" style="color:#e0304a;min-height:20px;margin-top:6px"></div>'
    +'<button class="g w" id="mfa_gb">Verify</button>'
    +'<button class="o w" style="margin-top:8px" onclick="sb.auth.signOut().then(()=>location.href=\'index.html\')">Log out</button></div>';
   const go=async()=>{const code=($('mfa_g').value||'').replace(/\s/g,'');if(!/^\d{6}$/.test(code)){$('mfa_ge').textContent='Type the 6 digits';return}
    $('mfa_gb').disabled=true;const r=await sb.auth.mfa.challengeAndVerify({factorId:fac.id,code});
    if(r.error){$('mfa_gb').disabled=false;$('mfa_ge').textContent='That code is not right. Try the newest code.';$('mfa_g').value='';$('mfa_g').focus();return}
    $('app').innerHTML='<div class="card mute">Loading…</div>';res(true)};
   $('mfa_gb').onclick=go;$('mfa_g').addEventListener('keydown',e=>{if(e.key==='Enter')go()});$('mfa_g').focus()})
 }catch(e){return true}}

/* Friendly names for ledger kinds, and draw titles without the picture path (admin side). */
const KINDA={register_bonus:'Register bonus',lucky_spin:'Lucky spin',spin_fee:'Spin price',promo:'Promo code',daily_bonus:'Daily bonus',task_reward:'Task reward',deposit:'Deposit',withdraw_request:'Withdrawal',withdraw_refund:'Withdrawal refund',task_created:'Task created',task_refund:'Task refund',referral:'Friend commission',referral_bonus:'Friend bonus',draw_entry:'Lucky draw entry',draw_win:'Lucky draw prize',draw_refund:'Lucky draw refund',admin_adjust:'Admin adjustment',mission:'Mission reward',offer_reversal:'Offer reversed'};
const kindA=l=>KINDA[l.kind]||String(l.kind||'').replace(/_/g,' ');
const noteA=l=>/^draw_/.test(l.kind||'')?String(l.note||'').split('|')[0].trim():(l.note||'');

async function ceCopy(t,m){t=String(t||'');try{await navigator.clipboard.writeText(t);toast(m||'Copied')}catch(e){try{const x=document.createElement('textarea');x.value=t;x.style.cssText='position:fixed;opacity:0';document.body.appendChild(x);x.select();document.execCommand('copy');x.remove();toast(m||'Copied')}catch(e2){toast(t)}}}

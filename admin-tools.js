/* ===== admin-tools.js: "Growth and insights" box: offerwall report, week compare, bulk approve, activity log, backup reminder ===== */
(function(){
 const money=n=>Number(n||0).toLocaleString('en-US',{maximumFractionDigits:2});
 const whenS=s=>{try{return new Date(s).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}catch(e){return ''}};
 const days=ts=>Math.floor((Date.now()-ts)/864e5);

 /* ---- activity log: the server already writes down the important actions (settings, withdrawals, draws, roles, resets). Owner reads it here ---- */
 window.tlLog=async function(){
  if(window.ROLE&&window.ROLE!=='owner'){toast('Only the owner can read the activity log');return}
  xmOpen('Activity log','<div class="mute">Loading…</div>');
  const r=await sb.rpc('admin_log_list');
  if(r.error){xmOpen('Activity log','<div class="card">Could not load: '+esc(r.error.message)+'<div class="mute">Run SQL part 5 (section 38) if it says the function does not exist.</div></div>');return}
  const d=r.data||[];
  xmOpen('Activity log (last '+d.length+')',d.length?d.map(x=>'<div class="card xmr"><div class="row" style="justify-content:space-between;gap:8px"><b>'+esc(x.action)+'</b><span class="mute" style="font-size:12px">'+whenS(x.at)+'</span></div><div class="mute">'+esc(x.actor_email||'?')+'</div><div class="mute" style="font-size:11px;word-break:break-all">'+esc(x.detail||'')+'</div></div>').join(''):'<div class="card mute">Nothing recorded yet.</div>')};

 /* ---- offerwall report by partner ---- */
 window.tlOffers=async function(){
  xmOpen('Offerwall report','<div class="mute">Loading…</div>');
  const r=await sb.rpc('admin_offer_events');
  if(r.error){xmOpen('Offerwall report','<div class="card">Could not load: '+esc(r.error.message)+'</div>');return}
  const d=r.data||[];if(!d.length){xmOpen('Offerwall report','<div class="card mute">No offer payments yet. This report fills in once a partner confirms offers.</div>');return}
  const by={};d.forEach(x=>{const k=x.network||'?',o=by[k]||(by[k]={n:0,usd:0,rev:0,pts:0,u:new Set()});const rv=/revers|charge/i.test(x.status||'');o.n++;if(rv)o.rev++;else{o.usd+=Number(x.payout_usd||0);o.pts+=Number(x.points||0)}o.u.add(x.user_id)});
  const rows=Object.keys(by).sort((a,b)=>by[b].usd-by[a].usd).map(k=>{const o=by[k],rate=o.n?Math.round(o.rev*100/o.n):0;
   return '<div class="card xmr"><div class="row" style="justify-content:space-between"><b>'+esc(k)+'</b><span class="tag">$'+money(o.usd)+'</span></div><div class="mute">'+o.n+' offers · '+o.u.size+' members · '+money(o.pts)+' pts paid out</div><div class="mute" style="color:'+(rate>=20?'#e11d48':'inherit')+'">Reversed: '+o.rev+' ('+rate+'%)'+(rate>=20?' ⚠ high, check this partner':'')+'</div></div>'}).join('');
  const tot=Object.values(by).reduce((a,o)=>a+o.usd,0);
  xmOpen('Offerwall report','<div class="mute" style="margin-bottom:8px">Based on the last '+d.length+' offer records. Total confirmed: <b>$'+money(tot)+'</b></div>'+rows)};

 /* ---- this week against last week ---- */
 window.tlWeek=async function(){
  xmOpen('This week vs last week','<div class="mute">Loading…</div>');
  const r=await sb.rpc('admin_report',{p_days:14});
  if(r.error||!r.data||!r.data.days){xmOpen('This week vs last week','<div class="card">Could not load the report.</div>');return}
  const ds=r.data.days.slice().sort((a,b)=>String(a.day)<String(b.day)?-1:1),a=ds.slice(-7),b=ds.slice(-14,-7);
  const sum=(l,k)=>l.reduce((s,x)=>s+(+x[k]||0),0);
  const M=[['New members','signups',''],['Deposits (PKR)','deposits',''],['Withdrawals paid (PKR)','withdrawals',''],['Offerwall (USD)','offer_usd','']];
  xmOpen('This week vs last week',M.map(m=>{const t=sum(a,m[1]),p=sum(b,m[1]),ch=p?Math.round((t-p)*100/p):(t?100:0),good=ch>=0;
   return '<div class="card xmr"><div class="mute">'+m[0]+'</div><div class="row" style="justify-content:space-between;align-items:baseline"><b style="font-size:22px">'+money(t)+'</b><span style="font-weight:800;color:'+(good?'#12994a':'#e11d48')+'">'+(ch>0?'▲ +':ch<0?'▼ ':'● ')+ch+'%</span></div><div class="mute" style="font-size:12px">last week: '+money(p)+'</div></div>'}).join('')+'<div class="mute" style="margin-top:6px;font-size:12px">Last 7 days compared with the 7 days before. Withdrawals are a cost, so more is not "better" there.</div>')};

 /* ---- approve many at once (deposits and proofs). Withdrawals stay one by one on purpose: each needs its own transaction ID ---- */
 const pend=()=>({dep:(D.dep||[]),subs:(D.subs||[]).filter(s=>(D.task[s.task_id]||{}).owner===null)});
 window.tlBulk=async function(kind){
  if(window.ROLE==='viewer'){toast('View only: this role cannot change anything');return}
  const p=pend(),list=kind==='dep'?p.dep:p.subs;
  if(!list.length){toast('Nothing is waiting here');return}
  const tot=kind==='dep'?' (total PKR '+money(list.reduce((s,x)=>s+(+x.amount_pkr||0),0))+')':'';
  if(!await uiConfirm('Approve all '+list.length+' '+(kind==='dep'?'deposits':'proofs')+'?','Check them first. This approves every one now'+tot+' and cannot be undone in one tap.','Approve all',false))return;
  let ok=0,bad=0;
  for(const x of list){try{const r=await sb.rpc(kind==='dep'?'review_deposit':'review_submission',{p_id:x.id,p_ok:true});if(r.error)bad++;else ok++}catch(e){bad++}}
  toast(ok+' approved'+(bad?', '+bad+' failed':''));try{await load()}catch(e){}};

 /* ---- backup reminder ---- */
 const bk=()=>{try{return +localStorage.getItem('ce_bk')||0}catch(e){return 0}};
 const bkLine=()=>{const t=bk();if(!t)return '<span style="color:#e11d48;font-weight:700">⚠ No backup made on this device yet</span>';const d=days(t);return d>=7?'<span style="color:#e11d48;font-weight:700">⚠ Last backup '+d+' days ago</span>':'<span style="color:#12994a;font-weight:700">✓ Last backup '+(d?d+' days ago':'today')+'</span>'};

 window.tlCard=function(){
  const p=pend(),B2=(c,l,f)=>'<button class="'+c+'" onclick="'+f+'">'+l+'</button>';
  return '<div class="card hlp">Useful extras: see how each offerwall partner performs, compare this week with last week, approve many items at once, read what the team changed, and keep your backups fresh.</div>'
   +'<div class="card"><b>Reports</b><div class="mute hlp">Both reports read your live data.</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">'+B2('o','Offerwall report','tlOffers()')+B2('o','Week compare','tlWeek()')+'</div></div>'
   +'<div class="card"><b>Approve many at once</b><div class="mute hlp">Waiting now: '+p.dep.length+' deposits, '+p.subs.length+' proofs. Withdrawals are not here on purpose: each one needs its own transaction ID.</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">'+B2('ok','Approve all deposits','tlBulk(\'dep\')')+B2('ok','Approve all proofs','tlBulk(\'subs\')')+'</div></div>'
   +'<div class="card"><b>Activity log</b><div class="mute hlp">The server writes down important actions (settings, withdrawals, draws, team roles, resets): who and when. Small actions such as approving one proof are not all recorded. Only the owner can read it.</div><div style="margin-top:8px">'+B2('o','Open activity log','tlLog()')+'</div></div>'
   +'<div class="card"><b>Backup</b><div class="mute" style="margin:4px 0 8px">'+bkLine()+'</div>'+B2('o','Download a backup now','xBackup()')+'</div>'};

 const _t=settingsV;
 settingsV=function(){const h=_t();const g=grp('tools','🧰','c0','Growth and insights','Offerwall report, week compare, approve many, activity log, backup reminder',tlCard());const m='<div class="card"><button class="o" onclick="sb.auth.signOut()';return h.includes(m)?h.replace(m,g+m):h+g};
})();

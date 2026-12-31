/* ===== admin-king.js: the admin Gmail lives only in the Control Room. Bell with the latest events, admin shown as King on top of the user list, "App" card in Settings ===== */
(function(){
 const whenS=s=>{try{return new Date(s).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}catch(e){return ''}};
 const ts=x=>{const t=new Date(x.created_at||x.at||x.updated_at||0).getTime();return isNaN(t)?0:t};
 const money=n=>Number(n||0).toLocaleString('en-US',{maximumFractionDigits:2});
 const pend=()=>{const rev=(D.tasks||[]).filter(t=>t.status==='review');return{dep:D.dep||[],wd:D.wd||[],subs:D.subs||[],rev:rev,disp:D.disp||[],chat:(typeof unreadA==='function'?unreadA():0)}};
 const cnt=()=>{const p=pend();return p.dep.length+p.wd.length+p.subs.length+p.rev.length+p.disp.length+p.chat};

 /* ---- the latest events, newest first ---- */
 function feed(){
  const f=[],p=pend(),weekAgo=Date.now()-7*864e5;
  p.dep.forEach(d=>f.push({t:ts(d),ic:'💳',x:'Deposit PKR '+money(d.amount_pkr)+' from '+nm(d.user_id),tab:'inbox'}));
  p.wd.forEach(w=>f.push({t:ts(w),ic:'💸',x:'Withdrawal request PKR '+money(w.amount_pkr||w.pkr)+' by '+nm(w.user_id),tab:'inbox'}));
  p.subs.forEach(s=>f.push({t:ts(s),ic:'🧾',x:'New task proof from '+nm(s.user_id),tab:'inbox'}));
  p.rev.forEach(t=>f.push({t:ts(t),ic:'⭐',x:'Task waiting for review: '+esc(t.title),tab:'inbox'}));
  p.disp.forEach(s=>f.push({t:ts(s),ic:'⚖️',x:'Proof dispute from '+nm(s.user_id),tab:'inbox'}));
  (D.users||[]).filter(u=>!u.is_admin&&ts(u)>weekAgo).slice(0,10).forEach(u=>f.push({t:ts(u),ic:'👤',x:'New member joined: '+esc(u.name||'Member'),tab:'users'}));
  if(p.chat)f.push({t:Date.now(),ic:'💬',x:p.chat+' unread chat message'+(p.chat>1?'s':''),tab:'msgs'});
  return f.sort((a,b)=>b.t-a.t).slice(0,40)}
 function alertCard(P0){
  const on=!!(P0&&P0.on),known=!!(P0&&P0.known),ok=('serviceWorker' in navigator)&&('PushManager' in window)&&('Notification' in window);
  const st=!ok?'<span class="mute" style="font-size:12px">This browser cannot show phone alerts.</span>':on?'<button class="o" onclick="ceAlertsOff()">Turn off</button>':'<button class="g" onclick="xmClose();window.ceAlertsOn&&ceAlertsOn()">Turn on</button>';
  return '<div class="card" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:10px"><div style="flex:1;min-width:150px"><b>Phone alerts '+(on?'<span style="color:#12994a">· On ✅</span>':(known?'· Off':''))+'</b><div class="mute" style="font-size:12px">'+(on?'This phone gets a sound and a banner for every new event.':'Get a sound and a banner on this phone for every new event.')+'</div></div>'+st+'</div>'}
 let BF=null;
 function bellBody(P0){const f=BF||feed();
  return alertCard(P0)+(f.length?f.map((x,i)=>'<button class="card bellr" onclick="xmClose();tab=\''+x.tab+'\';draw();scrollTo(0,0)"><span class="bl-ic">'+x.ic+'</span><span class="bl-tx">'+x.x+(x.t?'<small>'+whenS(x.t)+'</small>':'')+'</span><span class="bl-ch">›</span></button>').join(''):'<div class="card mute" style="text-align:center">✅ Nothing new. You are all caught up.</div>')}
 window.ceBellRefresh=function(){const m=document.getElementById('xm');if(!m||!/Notifications/.test(m.textContent||''))return;xmOpen('🔔 Notifications',bellBody(window.ceAlertsInfo&&ceAlertsInfo()))};
 window.ceBell=function(){
  BF=feed();xmOpen('🔔 Notifications',bellBody(window.ceAlertsInfo&&ceAlertsInfo()));
  if(window.ceAlertsCheck)ceAlertsCheck().then(function(){ceBellRefresh()})};
 function bell(){
  const n=document.getElementById('hnav');if(!n)return;
  let b=document.getElementById('hbell');
  if(!b){n.insertAdjacentHTML('afterbegin','<button id="hbell" class="o" aria-label="Notifications" onclick="ceBell()">🔔<i class="nbg" id="hbn"></i></button>');b=document.getElementById('hbell')}
  const c=cnt(),e=document.getElementById('hbn');if(e){e.textContent=c>99?'99+':c;e.style.display=c?'flex':'none'}}

 /* ---- the admin Gmail shown as King, always first ---- */
 const _uc=userCard;
 userCard=function(u){let h=_uc(u);if(!u.is_admin)return h;
  h=h.replace('class="card ucd"','class="card ucd king"').replace('<span class="tag">admin</span>','<span class="kingt">👑 Admin · King</span>').replace(/<span class="uav"([^>]*)>[^<]*<\/span>/,'<span class="uav"$1>👑</span>');return h};
 const _uv=usersV;
 usersV=function(){UR.sort((a,b)=>(b.is_admin?1:0)-(a.is_admin?1:0));return _uv()};
 const _fu=fetchUsers;
 fetchUsers=async function(){await _fu.apply(this,arguments);
  try{if(!UR.some(u=>u.is_admin)&&!UQ){const r=await sb.from('profiles').select(UCOLS).eq('is_admin',true).limit(3);if(r.data&&r.data.length){r.data.forEach(u=>{EM[u.id]=u.email||'';NM[u.id]=u.name});UR=r.data.concat(UR)}}}catch(e){}};

 /* ---- Settings: App card (link, build). The admin Gmail never opens the member app. ---- */
 const base=()=>location.origin+location.pathname.replace(/admin\.html$/,'').replace(/[^/]*$/,'');
 window.ceCopyAppLink=async function(){const l=base();try{await navigator.clipboard.writeText(l);toast('App link copied')}catch(e){toast(l)}};
 window.ceShareAppLink=async function(){const l=base();try{if(navigator.share){await navigator.share({title:'CrownEarn',url:l});return}}catch(e){return}ceCopyAppLink()};
 function appCard(){const l=base();
  return '<div class="card"><b>👑 App for members</b><div class="mute" style="margin:6px 0 8px">The members\' app runs with member Gmail accounts. Your admin Gmail opens only this Control Room, so the two never mix.</div>'
   +'<div class="card" style="word-break:break-all;font-size:13px;margin:0 0 8px">'+esc(l)+'</div>'
   +'<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="o" onclick="ceCopyAppLink()">Copy app link</button><button class="g" onclick="ceShareAppLink()">Share app link</button></div>'
   +'<div class="mute" style="margin-top:10px;font-size:12px">CrownEarn · build '+(window.CE_BUILD||'83')+'</div></div>'}
 const _s=settingsV;
 settingsV=function(){const h=_s();const g=grp('appinfo','📱','c2','App','Member app link, share and version',appCard());const m='<div class="card"><button class="o" onclick="sb.auth.signOut()';return h.includes(m)?h.replace(m,g+m):h+g};

 /* ---- look ---- */
 const st=document.createElement('style');st.textContent='nav button{overflow:visible!important}#hbell{position:relative;overflow:visible!important;font-size:18px;padding:8px 12px;margin-top:6px}#hbell .nbg{top:-5px;right:-5px}header,header *{overflow:visible}.bellr{display:flex;align-items:center;gap:12px;width:100%;text-align:left;margin:0 0 8px}.bellr .bl-ic{font-size:22px;flex:none}.bellr .bl-tx{flex:1;min-width:0;font-weight:600;color:var(--ink)!important;-webkit-text-fill-color:var(--ink);text-align:left}.bellr .bl-tx small{display:block;font-weight:400;opacity:.6;margin-top:2px}.bellr .bl-ch{opacity:.45;font-size:22px}.card.king{border:1.5px solid #e0a63a;background:linear-gradient(135deg,rgba(224,166,58,.18),rgba(224,166,58,.04));box-shadow:0 6px 18px rgba(224,166,58,.25)}.kingt{display:inline-block;padding:2px 10px;border-radius:999px;background:linear-gradient(90deg,#e0a63a,#f6d36b);color:#3b2a00;font-weight:800;font-size:12px}.card.king .uav{background:linear-gradient(135deg,#f6d36b,#e0a63a)!important;font-size:22px}';
 document.head.appendChild(st);
 const _d=draw;draw=function(){_d.apply(this,arguments);try{bell()}catch(e){}};
 try{bell()}catch(e){}
})();

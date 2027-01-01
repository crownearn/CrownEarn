/* ==== help-hub.js ==== */
/* ===== help-hub.js (member): the help icon + the "Terms, Privacy & Help" hub. Every option is one tidy button. ===== */
(function(){
 var ur=function(){try{return localStorage.getItem('lang')==='ur'}catch(e){return false}};
 var T=function(e,u){return ur()?u:e};
 var H=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
 var SV={
  wa:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.8-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.1.1.6-.1 1.1z"/></svg>',
  em:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/></svg>',
  ch:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.6L4 20l1-4.2A8.5 8.5 0 1 1 21 11.5z"/><path d="M9 11.5h.01M13 11.5h.01M17 11.5h.01"/></svg>',
  tc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h8l4 4v14H7z"/><path d="M15 3v4h4M10 12h6M10 16h6"/></svg>',
  pv:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
  gd:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M9 8h6"/></svg>',
  ab:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/></svg>'};
 function row(c1,c2,icon,title,sub,go,href){
  var inner='<span class="ce-ic" style="--c1:'+c1+';--c2:'+c2+'">'+icon+'</span><span class="ce-tx"><b>'+title+'</b>'+(sub?'<small>'+sub+'</small>':'')+'</span><span class="ce-ch">›</span>';
  return href?'<a class="ce-row" style="--c1:'+c1+';--c2:'+c2+';text-decoration:none" href="'+H(href)+'" target="_blank" rel="noopener">'+inner+'</a>'
   :'<button class="ce-row" style="--c1:'+c1+';--c2:'+c2+'" onclick="'+go+'">'+inner+'</button>'}
 function waLink(v){v=String(v||'').trim();if(/^https:\/\/(wa\.me|api\.whatsapp\.com|chat\.whatsapp\.com)\//i.test(v))return v;var d=v.replace(/[^0-9]/g,'');return d.length>=7&&d.length<=15?'https://wa.me/'+d:''}
 function mailLink(v){v=String(v||'').trim();return /^[^@\s<>"']+@[^@\s<>"']+\.[^@\s<>"']+$/.test(v)?'mailto:'+v:''}

 /* the help icon: contact buttons + chat */
 window.CE_contactHub=async function(){
  var c={};try{var r=await sb.rpc('public_contact');if(r&&r.data&&typeof r.data==='object')c=r.data}catch(e){}
  var w=waLink(c.wa),m=mailLink(c.em),loggedIn=typeof U!=='undefined'&&!!U;
  var h='<div class="ce-set">'+(w?row('#25d366','#128c7e',SV.wa,T('Contact on WhatsApp','واٹس ایپ پر رابطہ کریں'),T('Opens WhatsApp directly','سیدھا واٹس ایپ کھلے گا'),'',w):'')
   +(m?row('#3b82f6','#6366f1',SV.em,T('Contact by Email','ای میل پر رابطہ کریں'),T('Opens your email app','آپ کی ای میل ایپ کھلے گی'),'',m):'')
   +(loggedIn?row('#f5c542','#d4a017',SV.ch,T('Chat with Customer Service','کسٹمر سروس سے چیٹ کریں'),T('Write to us here in the app','ایپ میں ہی ہمیں لکھیں'),"closeW();openHelpChat()"):'')+'</div>';
  sheet(T('Contact us','ہم سے رابطہ'),T('Pick the way you like','جو طریقہ پسند ہو چنیں'),h,'','')};
 /* login footer + settings: terms, privacy, how to use, about */
 window.CE_infoHub=function(){
  var h='<div class="ce-set">'+row('#0ea5e9','#22d3ee',SV.tc,T('Terms & Conditions','شرائط و ضوابط'),T('The rules of using CrownEarn','کراؤن ارن استعمال کرنے کے اصول'),"closeW();CE_openTerms&&CE_openTerms()")
   +row('#10b981','#34d399',SV.pv,T('Privacy policy','رازداری کی پالیسی'),T('How we handle your data','ہم آپ کا ڈیٹا کیسے سنبھالتے ہیں'),"closeW();window.CE_openPrivacy&&CE_openPrivacy()")
   +row('#f59e0b','#fbbf24',SV.gd,T('How to use CrownEarn','کراؤن ارن کیسے استعمال کریں'),T('Step by step guide','قدم بہ قدم رہنمائی'),"closeW();CE_openGuide()")
   +row('#7c4dff','#c77dff',SV.ab,T('About CrownEarn','کراؤن ارن کے بارے میں'),T('Who we are and how it works','ہم کون ہیں اور یہ کیسے کام کرتا ہے'),"closeW();CE_about()")+'</div>';
  sheet(T('Terms, privacy & help','شرائط، رازداری اور رہنمائی'),'',h,'','')};
 window.CE_openGuide=function(){if(typeof U!=='undefined'&&U&&typeof openGuide==='function')openGuide();else CE_about()};
})();
;
/* ==== home.js ==== */
/* ===== ui2 ===== */
/* CrownEarn UI 2: Referral page, floating Help button with chat panel */





const WA=`<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>`;
function referView(){
 const pct=D.cfg.referral_percent??10,fb=+D.cfg.referral_first_bonus||0,R=D.refs||[],earned=R.reduce((a,x)=>a+(+x.earned||0),0),act=R.filter(x=>+x.tasks>0).length;
 const link=refLink(),msg='Join CrownEarn: complete simple tasks and earn PKR. '+link;
 return `<div class="hd" style="margin:4px 2px">Referral 🤝</div><div class="mute" style="margin:0 2px">Invite friends. Earn commission whenever they earn.</div>
<div class="hero" style="display:block;text-align:center"><small>Your commission</small><div class="big">${pct}%</div><small>of every task your friends complete, for as long as they use the app${fb?`<br>+ ${fb} pts when a friend completes ${D.cfg.referral_min_tasks||3} tasks`:''}</small></div>
<div class="grid3"><div class="card"><b>${R.length}</b><span class="mute">Friends</span></div><div class="card"><b>${act}</b><span class="mute">Active</span></div><div class="card"><b>${earned}</b><span class="mute">Pts earned</span></div></div>
<div class="card"><b>Your link</b><div class="sum" style="overflow:hidden"><b dir="ltr" style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:13px">${esc(link)}</b></div><div class="two"><button class="g" onclick="copyRef()">Copy link</button><a href="https://wa.me/?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener noreferrer" style="background:#25d366;color:#fff;display:inline-flex;align-items:center;justify-content:center;gap:8px;font-weight:700;border-radius:14px;padding:10px 14px;text-decoration:none;box-shadow:0 4px 12px rgba(37,211,102,.28)">${WA} WhatsApp</a></div><div class="mute" style="margin-top:8px">Your code: <b>${esc(P.ref_code)}</b></div></div>
${window.ceRefBoard?ceRefBoard():''}
<div class="card"><b>How it works</b><div class="mute">1. Send your link to a friend, for example on WhatsApp.<br>2. They sign up and complete tasks.<br>3. You get ${pct}% extra on every approved task. For example, a friend earns 500 pts and you get ${Math.floor(500*pct/100)} pts. It does not reduce their earnings.</div></div>
<div class="sec">Your friends (${R.length})</div>${R.map(x=>`<div class="card"><div class="row"><b>${esc(x.name)} <span class="mute">· ID ${esc(x.fid||'')}</span></b><span class="rw">+${x.earned} pts</span></div><div class="mute">Joined ${new Date(x.joined).toLocaleDateString()} · ${x.tasks??0} tasks done${+x.tasks>0?' · active':' · not started yet'}</div></div>`).join('')||'<div class="card mute">No friends yet. Share your link to get started.</div>'}`}
const AGENT=n=>`<svg width="${n}" height="${n}" viewBox="0 0 64 64" aria-hidden="true"><path d="M12 62c0-12 9-18 20-18s20 6 20 18z" fill="#6a4cf5"/><rect x="28" y="40" width="8" height="8" rx="3" fill="#f2c09a"/><circle cx="32" cy="30" r="15" fill="#ffd9b3"/><path d="M17 29c0-10 6-17 15-17s15 7 15 17c-3-6-8-9-15-9s-12 3-15 9z" fill="#4a3200"/><path d="M15 31v-3c0-11 7-19 17-19s17 8 17 19v3" fill="none" stroke="#2b2b3a" stroke-width="3.5" stroke-linecap="round"/><rect x="10" y="28" width="7" height="12" rx="3.5" fill="#2b2b3a"/><rect x="47" y="28" width="7" height="12" rx="3.5" fill="#2b2b3a"/><path d="M50.5 39c0 7-6 10-13 10" fill="none" stroke="#2b2b3a" stroke-width="2.5" stroke-linecap="round"/><circle cx="36.5" cy="49" r="3" fill="#2b2b3a"/><circle cx="26.5" cy="31" r="2" fill="#4a3200"/><circle cx="37.5" cy="31" r="2" fill="#4a3200"/><ellipse cx="23" cy="36" rx="3" ry="2" fill="#ff9aa2" opacity=".7"/><ellipse cx="41" cy="36" rx="3" ry="2" fill="#ff9aa2" opacity=".7"/><path d="M27 38c2.5 3 7.5 3 10 0" fill="none" stroke="#4a3200" stroke-width="2" stroke-linecap="round"/></svg>`;
function fabBadge(){const b=$('fbd');if(b){b.style.display=unread?'inline-block':'none';b.textContent=''}}
function mountFabButton(){if(!P||$('fab'))return;document.body.insertAdjacentHTML('beforeend',`<button id="fab" aria-label="Customer service" onclick="openHelp()" style="position:fixed;right:14px;bottom:calc(82px + env(safe-area-inset-bottom,0px));height:52px;border-radius:26px;border:0;background:linear-gradient(135deg,#ffe9ad,#f3c969);color:#4a3200;box-shadow:0 10px 26px rgba(243,201,105,.45),inset 0 1px 0 rgba(255,255,255,.5);z-index:25;display:flex;align-items:center;gap:7px;padding:0 14px 0 10px;font-weight:800;font-size:11px;line-height:1.15"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4a3200" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.6L4 20l1-4.2A8.5 8.5 0 1 1 21 11.5Z"/><circle cx="9" cy="11.5" r="1" fill="#4a3200" stroke="none"/><circle cx="13" cy="11.5" r="1" fill="#4a3200" stroke="none"/><circle cx="17" cy="11.5" r="1" fill="#4a3200" stroke="none"/></svg><span style="text-align:left">Customer<br>Service</span><i class="bdg" id="fbd" style="position:absolute;top:-4px;right:-4px;display:none"></i><i class="dot-live" aria-hidden="true" style="border-color:#ffe9ad"></i></button>`);fabBadge();setTimeout(function(){try{guideGet()}catch(e){}},200)}
function openHelpChat(){if($('hp')||!window.Chat)return;const d=document.createElement('div');d.id='hp';d.className='ov';d.style.zIndex=40;
 const cu=(window.CE&&CE.ui)||{};let av=AGENT(40);
 try{if(cu.sa&&typeof sb!=='undefined'){const pu=sb.storage.from('logos').getPublicUrl(cu.sa).data.publicUrl;if(/^https:\/\//.test(pu))av='<img src="'+esc(pu)+'" alt="" decoding="async" width="42" height="42" style="width:100%;height:100%;object-fit:cover;border-radius:50%;opacity:0;transition:opacity .25s" onload="this.style.opacity=1" onerror="this.remove()">'}}catch(e){}
 const nm=(cu.sn&&String(cu.sn).trim())||L('Customer Service','کسٹمر سروس');
 d.innerHTML=`<div class="sh hpfull"><div class="hphd2"><button class="hpb hpbk" onclick="closeHelp()" aria-label="Back"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg><span>${L('Back','واپس')}</span></button><span class="av">${av}<i></i></span><div class="hpt"><b>${esc(nm)}</b><small>${L('We reply during support hours','ہم سپورٹ کے اوقات میں جواب دیتے ہیں')}</small></div><button class="hpb" onclick="window.CE_contactHub&&CE_contactHub()" aria-label="About and contact" style="margin-inline-start:auto"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.2"/></svg></button></div><div id="chat"></div></div>`;
 document.body.appendChild(d);document.documentElement.classList.add('hpo');Chat.open($('chat'),U.id,'user',helpRef);fetchHours()}
function _openHelpChat(){return openHelpChat.apply(this,arguments)}
function closeHelp(){const d=$('hp');if(d)d.remove();document.documentElement.classList.remove('hpo');try{if(window.Chat)Chat.close()}catch(e){}}
function patch2(){if(tab==='wallet'){const bd=[...document.querySelectorAll('#app .sec')].find(e=>e.textContent==='My badges');if(bd){const c=bd.nextElementSibling;if(c)c.remove();bd.remove()}}}

/* ===== extras ===== */
/* CrownEarn Home extras: announcement, missions, weekly top earners, recent payouts */
async function homeExtras(){
 const[a,b,r,mi]=await Promise.all([sb.from('settings').select('text_value').eq('key','announcement').single(),sb.rpc('weekly_board'),sb.rpc('recent_payouts'),Promise.resolve(sb.rpc('my_missions')).catch(()=>({error:1}))]);
 if(tab!=='home')return;
 const an=a.data&&a.data.text_value,e1=$('ann');if(e1&&an){let hid='';try{hid=localStorage.getItem('ce_ann_hide')||''}catch(x){}const sig=String(an.length)+':'+an.slice(0,40);if(hid===sig)e1.innerHTML='';else{e1.innerHTML=`<div class="anb" role="region" aria-label="Announcement"><span class="anb-i" aria-hidden="true">📢</span><div class="anb-t"><small>${L('ANNOUNCEMENT','اعلان')}</small><div>${esc(an)}</div></div><button class="anb-x" aria-label="${L('Hide this announcement','اعلان چھپائیں')}" onclick="try{localStorage.setItem('ce_ann_hide',this.dataset.s)}catch(e){}this.closest('.anb').remove()" data-s="${esc(sig)}">✕</button></div>`}}
 const bd=b.data||{},top=bd.top||[],me=bd.me;if(!b.error){window.CE_TOPD={top:top,me:me||null};try{localStorage.setItem('ce_top',JSON.stringify(window.CE_TOPD))}catch(x){}window.CE_lvRefresh&&CE_lvRefresh()}const pay=Array.isArray(r.data)?r.data:[],hx=$('hx');if(!hx)return;
 const medal=i=>['🥇','🥈','🥉'][i]||(i+1)+'.';
 const done=D.subs.filter(s=>s.user_id===U.id&&s.status==='approved').length,mine=D.tasks.filter(t=>t.owner===U.id).length;
 const M=[['🌱','Complete your first task',done,1],['⭐','Complete 5 tasks',done,5],['🔥','Keep a 3-day streak',P.streak,3],['🤝','Invite a friend',D.refs.length,1],['📣','Give your first task',mine,1],['💸','Make your first withdrawal',D.wds.length,1]];
 const open=M.filter(m=>m[2]<m[3]).slice(0,3),st=P.streak,BG=[['🌱','First task',done>=1],['🔥','3-day streak',st>=3],['💸','First withdrawal',D.wds.length>=1],['🏆','Gold member',done>=3]],lv=1+Math.floor((done*100+st*20)/200);
 hx.innerHTML=`${window.ceEvBanner?ceEvBanner():''}<div class="sec">Missions</div>${(mi&&!mi.error&&Array.isArray(mi.data))?ceMissionCards(mi.data):open.map(m=>`<div class="card"><div class="row"><span>${m[0]} ${m[1]}</span><span class="tag">${Math.min(m[2],m[3])}/${m[3]}</span></div><div class="pb" style="background:var(--soft);height:10px"><i style="width:${Math.min(100,m[2]/m[3]*100)}%"></i></div></div>`).join('')||'<div class="card mute">All missions complete. Well done! 🎉</div>'}
<div class="sec">My badges</div><div class="card"><div class="bd">${BG.map(b=>`<div class="${b[2]?'on':''}"><span>${b[0]}</span>${b[1]}</div>`).join('')}</div></div>
${pay.length?`<div class="sec">Recent payouts ✅</div>${pay.map(p=>`<div class="card row"><span>${esc(p.name)}</span><span class="rw">PKR ${p.amt} paid</span></div>`).join('')}`:''}`}


/* ===== Blocked account: full-screen red page with the reason the admin wrote ===== */
function ceBlockPage(){try{
 const old=document.getElementById('blkpg');
 if(!P||!P.is_blocked){if(old)old.remove();document.body.classList.remove('blkon');return}
 if(window.__blkHide){if(old)old.remove();document.body.classList.remove('blkon');return}
 const why=(P.block_reason||'').trim(),h=`<div class="blk-card"><div class="blk-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7.5 3v5.5c0 4.6-3.1 8.1-7.5 9.5-4.4-1.4-7.5-4.9-7.5-9.5V6L12 3z"/><path d="M9 9l6 6M15 9l-6 6"/></svg></div>
<h1 class="blk-t">${P.is_deleted?L('Your account has been deleted','آپ کا اکاؤنٹ ڈیلیٹ کر دیا گیا ہے'):L('Your account is blocked','آپ کا اکاؤنٹ بلاک کر دیا گیا ہے')}</h1>
<div class="blk-l">${P.is_deleted?L('Reason for deletion','ڈیلیٹ ہونے کی وجہ'):L('Reason','بلاک ہونے کی وجہ')}</div>
<div class="blk-r">${why?esc(why):L('Please contact support to learn the reason.','وجہ جاننے کے لیے سپورٹ سے رابطہ کریں۔')}</div>
<div class="blk-n">${P.is_deleted?L('You can no longer use CrownEarn, and you cannot create a new account with this email.','اب آپ کراؤن ارن استعمال نہیں کر سکتے، اور اس ای میل سے دوبارہ نیا اکاؤنٹ بھی نہیں بنا سکتے۔'):L('While blocked you cannot submit tasks, deposit or withdraw.','بلاک کے دوران آپ ٹاسک جمع نہیں کر سکتے، ڈپازٹ یا ودڈرا نہیں کر سکتے۔')}</div>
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
  return `<div class="card" style="${done||exp?'opacity:.85':''}${/^ev:/.test(m.icon||'')?';border:1px solid rgba(246,200,95,.65)':''}">${/^ev:/.test(m.icon||'')?'<div class="tag" style="margin-bottom:8px;display:inline-block">🎉 '+L('Special event','خصوصی ایونٹ')+'</div>':''}<div class="row"><span><b>${ceIc(m.icon||'🎯')} ${esc(t)}</b></span>${m.reward>0?`<span class="tag">+${m.reward} ${L('pts','پوائنٹس')}</span>`:''}</div>${rows}${foot}</div>`}).join('')}
async function ceMStart(id,b){if(b){b.disabled=true}try{const{error}=await sb.rpc('start_mission',{p_id:id});if(error){toast(error.message);if(b)b.disabled=false;return}}catch(e){toast('Network error. Try again');if(b)b.disabled=false;return}
 if(typeof homeExtras==='function')homeExtras()}
if(!window.__mtick){window.__mtick=setInterval(()=>{try{document.querySelectorAll('[data-mexp]').forEach(e=>{const l=(+e.dataset.mexp-Date.now())/1000;e.textContent=l<=0?'0m 00s':ceLeft(l);if(l<=0&&!e.dataset.done){e.dataset.done=1;if(typeof homeExtras==='function'&&tab==='home')setTimeout(homeExtras,1500)}})}catch(e){}},1000)}
;
/* ==== lang.js ==== */
/* ===== lang ===== */
/* CrownEarn Urdu: language switch, right-to-left layout, translations (part 1: main screens) */
(()=>{
const T={'Home':'ہوم','Tasks':'ٹاسکس','Add Task':'ٹاسک دیں','Referral':'ریفرل','Wallet':'والٹ',
'How much will you earn today?':'آج کتنا کمائیں گے؟','Your earnings':'آپ کی کمائی','PKR':'روپے',
'CrownEarn says: Wow! You can withdraw now':'پیسو کہتا ہے: واہ! اب آپ ودڈرا کر سکتے ہیں','Daily bonus':'روزانہ بونس','Come back tomorrow':'کل پھر آئیں',
'Deposit':'ڈپازٹ','Add task':'ٹاسک دیں','Withdraw':'ودڈرا','Tasks for you':'آپ کے لیے ٹاسکس','Open':'کھولیں','Under review':'جانچ جاری','See all tasks':'سب ٹاسکس دیکھیں','Submit proof':'ثبوت دیں','Done ✔':'مکمل ✔','Rejected':'رد',
'No tasks right now. Check back soon!':'ابھی کوئی ٹاسک نہیں۔ جلد دوبارہ دیکھیں!','All':'سب','App install':'ایپ انسٹال','Sign up':'سائن اپ','Survey':'سروے','Other':'دیگر','No tasks in this category right now.':'اس قسم میں ابھی کوئی ٹاسک نہیں۔',
'My earnings (withdrawable)':'میری کمائی (ودڈرا کے قابل)','Task credit (deposit)':'ٹاسک کریڈٹ (ڈپازٹ)','Use it to give tasks to others':'دوسروں کو ٹاسک دینے کے لیے','My requests':'میری درخواستیں','Pending':'انتظار میں','Paid ✔':'ادا ✔','Approved ✔':'منظور ✔',
'My badges':'میرے بیجز','First task':'پہلا ٹاسک','3-day streak':'3 دن کا سلسلہ','First withdrawal':'پہلا ودڈرا','Gold member':'گولڈ ممبر','Transactions':'لین دین','Task reward':'ٹاسک کا انعام','Daily bonus ':'روزانہ بونس','Withdrawal':'ودڈرا','Withdrawal refund':'ودڈرا کی واپسی','Task created':'ٹاسک بنایا','Task refund':'ٹاسک کی واپسی','Friend commission':'دوست کا کمیشن','Friend bonus':'دوست کا بونس',
'Log out':'لاگ آؤٹ','Open Admin Panel':'ایڈمن پینل کھولیں','Payment receipts':'ادائیگی کی رسیدیں','Payment sent':'ادائیگی بھیج دی گئی','Terms and Privacy':'شرائط اور پرائیویسی','No transactions yet.':'ابھی کوئی لین دین نہیں۔',
'Invite friends. Earn commission whenever they earn.':'دوستوں کو بلائیں۔ جب وہ کمائیں تو آپ کو کمیشن ملے۔','Your commission':'آپ کا کمیشن','of every task your friends complete, for as long as they use the app':'آپ کے دوستوں کے ہر مکمل ٹاسک کا، جب تک وہ ایپ استعمال کریں',
'Friends':'دوست','Active':'فعال','Pts earned':'کمائے پوائنٹس','Your link':'آپ کا لنک','Copy link':'لنک کاپی کریں','WhatsApp':'واٹس ایپ','Your code:':'آپ کا کوڈ:','How it works':'کیسے کام کرتا ہے',
'1. Send your link to a friend, for example on WhatsApp.':'1. اپنا لنک دوست کو بھیجیں، مثلاً واٹس ایپ پر۔','2. They sign up and complete tasks.':'2. وہ سائن اپ کر کے ٹاسک مکمل کرتے ہیں۔','No friends yet. Share your link to get started.':'ابھی کوئی دوست نہیں۔ شروع کرنے کے لیے اپنا لنک بھیجیں۔',
'Customer':'کسٹمر','Service':'سروس','Customer Service':'کسٹمر سروس','Support hours':'سپورٹ کے اوقات','You can write at any time. We reply during support hours.':'آپ کسی بھی وقت لکھ سکتے ہیں۔ ہم سپورٹ کے اوقات میں جواب دیں گے۔',
'General':'عمومی','Task':'ٹاسک','Message':'پیغام','🔒 Messages are cleared after 24 hours':'🔒 پیغام 24 گھنٹے بعد صاف ہو جاتے ہیں','No messages yet. Say hello 👋':'ابھی کوئی پیغام نہیں۔ سلام کریں 👋','Today':'آج','Yesterday':'کل',
'Missions':'مشنز','Complete your first task':'اپنا پہلا ٹاسک مکمل کریں','Complete 5 tasks':'5 ٹاسک مکمل کریں','Keep a 3-day streak':'3 دن کا سلسلہ رکھیں','Invite a friend':'دوست کو بلائیں','Give your first task':'اپنا پہلا ٹاسک دیں','Make your first withdrawal':'اپنا پہلا ودڈرا کریں',
'Top earners this week':'ہفتے کے بہترین کمانے والے','Recent payouts':'حالیہ ادائیگیاں','No one yet. Complete a task to be first!':'ابھی کوئی نہیں۔ ٹاسک مکمل کر کے پہلے بنیں!','All missions complete. Well done!':'سب مشن مکمل۔ شاباش!','Announcement':'اعلان'};
const P=[[/^Hello, (.+) 👋$/,n=>`السلام علیکم ${n} 👋`],[/^CrownEarn says: Great job! Only (\d+) points left to withdraw 💪$/,n=>`پیسو کہتا ہے: شاباش! ودڈرا میں بس ${n} پوائنٹس باقی 💪`],
[/^(\d+)-day streak 🔥$/,n=>`${n} دن کا سلسلہ 🔥`],[/^Claim daily bonus \+(\d+)$/,n=>`روزانہ بونس لیں +${n}`],[/^([+-]?\d+) pts · PKR (\d+)$/,(a,b)=>`${a} پوائنٹس · ${b} روپے`],
[/^(\d+) available · every proof is reviewed$/,n=>`${n} دستیاب · ہر ثبوت کی جانچ ہوتی ہے`],[/^(.+) · Level (\d+)$/,(n,l)=>`${n} · لیول ${l}`],[/^(\d+) tasks done · (\d+) withdrawals$/,(a,b)=>`${a} ٹاسک مکمل · ${b} ودڈرا`],
[/^(\d+) pts · (\d+) pts = PKR 1$/,(a,b)=>`${a} پوائنٹس · ${b} پوائنٹ = 1 روپیہ`],[/^Earn (\d+) more points to withdraw$/,n=>`ودڈرا کے لیے ${n} پوائنٹس اور کمائیں`],
[/^PKR (\d+)$/,n=>`${n} روپے`],[/^\+PKR (\d+)$/,n=>`+${n} روپے`],[/^([+-]?\d+) pts$/,n=>`${n} پوائنٹس`],[/^✅ PKR (\d+) paid via (.+)$/,(n,m)=>`✅ ${n} روپے ادا (${m} کے ذریعے)`],[/^Transaction ID: (.+)$/,x=>`ٹرانزیکشن آئی ڈی: ${x}`],
[/^\+ (\d+) pts when a friend completes (\d+) tasks$/,(n,k)=>`+ ${n} پوائنٹس جب دوست ${k} ٹاسک مکمل کرے`],
[/^3\. You get (\d+)% extra on every approved task\. For example, a friend earns 500 pts and you get (\d+) pts\. It does not reduce their earnings\.$/,(a,b)=>`3. آپ کو ہر منظور شدہ ٹاسک پر ${a}% اضافی ملتا ہے۔ مثلاً دوست 500 پوائنٹس کمائے تو آپ کو ${b} ملتے ہیں۔ اس سے ان کی کمائی کم نہیں ہوتی۔`],
[/^Your friends \((\d+)\)$/,n=>`آپ کے دوست (${n})`],[/^· ID (.+)$/,x=>`· آئی ڈی ${x}`],[/^Joined (.+) · (\d+) tasks done · (active|not started yet)$/,(d,n,a)=>`شامل ہوئے ${d} · ${n} ٹاسک مکمل · ${a==='active'?'فعال':'ابھی شروع نہیں کیا'}`],
[/^My badges · Level (\d+)$/,n=>`میرے بیجز · لیول ${n}`],[/^(.+) \(you\)$/,n=>`${n} (آپ)`],[/^You: #(\d+) · (\d+) pts$/,(r,p)=>`آپ: #${r} · ${p} پوائنٹس`]];
window.LangAdd=(t,p)=>{Object.assign(T,t);if(p)P.push(...p)};
const tr=s=>{const k=s.trim();if(!k)return null;if(lang!=='ur'&&lang!=='en'&&window.CE_TR)return window.CE_TR(lang,k);if(T[k]!=null)return T[k];for(const[r,f]of P){const m=k.match(r);if(m)return f(...m.slice(1))}
 let m=k.match(/^([^\sA-Za-z0-9+\-.:(#]+) (.+)$/);if(m&&T[m[2]]!=null)return m[1]+' '+T[m[2]];
 m=k.match(/^(.+?) ([^\sA-Za-z0-9+\-.:)]+)$/);if(m&&T[m[1]]!=null)return T[m[1]]+' '+m[2];return null};
let lang='en';try{lang=localStorage.getItem('lang')||'en'}catch(e){}
function one(n){const k=n.__en!=null?n.__en:n.nodeValue;let out=k;if(lang!=='en'){const t=tr(k);if(t!=null)out=k.match(/^\s*/)[0]+t+k.match(/\s*$/)[0]}if(out!==n.nodeValue){if(n.__en==null)n.__en=k;n.nodeValue=out}}
function attrs(root){root.querySelectorAll('[placeholder],[aria-label]').forEach(e=>{for(const a of['placeholder','aria-label']){if(!e.hasAttribute(a))continue;const k=e['__'+a]!=null?e['__'+a]:e.getAttribute(a),t=lang!=='en'?tr(k):null,v=t!=null?t:k;if(v!==e.getAttribute(a)){if(e['__'+a]==null)e['__'+a]=k;e.setAttribute(a,v)}}})}
function apply(){const root=document.body;if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const p=n.parentNode&&n.parentNode.nodeName;if(p==='SCRIPT'||p==='STYLE')continue;one(n)}attrs(root);btn()}
function btn(){const a=document.getElementById('app');if(!a||document.getElementById('lt'))return;a.insertAdjacentHTML('afterbegin',`<div id="lt" style="display:flex;justify-content:flex-end;gap:8px"><button class="o" style="padding:2px 12px;font-size:13px;border-bottom-width:2px" onclick="Lang.toggle()" aria-label="Language">🌐 ${lang==='ur'?'English':'اردو'}</button></div>`)}
function mode(){const h=document.documentElement;h.lang=lang;const RT=['ur','ar','pa','ps','fa'].indexOf(lang)>=0;h.dir=RT?'rtl':'ltr';if(RT&&!document.getElementById('lgs')){document.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;600;700&display=swap"><style id="lgs">html[dir=rtl] body,html[dir=rtl] button,html[dir=rtl] input,html[dir=rtl] .hd,html[dir=rtl] .sec,html[dir=rtl] .big{font-family:"Noto Naskh Arabic","Sora",system-ui,sans-serif}html[dir=rtl] input:not([inputmode]){text-align:start;unicode-bidi:plaintext}html[dir=rtl] body{line-height:1.8}</style>')}}
function set(l){lang=l;try{localStorage.setItem('lang',l)}catch(e){}mode();const b=document.getElementById('lt');if(b)b.remove();apply()}
window.Lang={toggle:()=>{if(window.CE_PICK)CE_PICK();else{try{localStorage.setItem('lang',lang==='ur'?'en':'ur')}catch(e){}location.reload()}},set,tr};
let q=false;const go=()=>{if(q)return;q=true;requestAnimationFrame(()=>{q=false;apply()})};
mode();apply();if(window.MutationObserver)new MutationObserver(go).observe(document.body,{childList:true,subtree:true,characterData:true});
})();

/* ===== lang2 ===== */
/* CrownEarn Urdu part 2: Add Task form, login, terms, sheets, messages and errors */
(function w(){if(!window.LangAdd)return setTimeout(w,60);
const ST={'Under review':'جانچ جاری','Live ✅':'لائیو ✅','Completed':'مکمل','Rejected':'رد'};
LangAdd({
'Add your task':'اپنا ٹاسک دیں','Paste your link, set the price, and people will complete it for you':'اپنا لنک ڈالیں، قیمت طے کریں، لوگ آپ کا ٹاسک مکمل کریں گے','Task credit:':'ٹاسک کریڈٹ:','Task type':'ٹاسک کی قسم',
'App installs, sign-ups and surveys work best. Follow, subscribe or view tasks on YouTube or TikTok can break their policies.':'ایپ انسٹال، سائن اپ اور سروے بہتر چلتے ہیں۔ یوٹیوب یا ٹک ٹاک پر فالو، سبسکرائب یا ویوز کے ٹاسک ان کی پالیسی کے خلاف ہو سکتے ہیں۔',
'Task title':'ٹاسک کا عنوان','Link':'لنک','Price per task (PKR)':'قیمت فی ٹاسک (روپے)','Number of people':'لوگوں کی تعداد','Total cost:':'کل خرچ:','Create task':'ٹاسک بنائیں','Proofs to review':'جانچ کے لیے ثبوت','Approve':'منظور','Reject':'رد کریں','My tasks':'میرے ٹاسکس','Proof:':'ثبوت:','View screenshot':'اسکرین شاٹ دیکھیں',
'Task picture (app icon, game logo or video thumbnail)':'ٹاسک کی تصویر (ایپ آئیکن، گیم لوگو یا ویڈیو تھمب نیل)','e.g. Install my app and open it':'مثلاً: میرا ایپ انسٹال کریں اور کھولیں',
'Terms of use':'استعمال کی شرائط','Privacy':'پرائیویسی','Back':'واپس',
'• CrownEarn is a task platform. Points are earned only for tasks that are reviewed and approved.':'• کراؤن ارن ایک ٹاسک پلیٹ فارم ہے۔ پوائنٹس صرف ان ٹاسکس پر ملتے ہیں جن کی جانچ ہو کر منظوری ہو۔',
'• One person, one account. Fake accounts and repeated or false proofs lead to a permanent ban and loss of points.':'• ایک شخص، ایک اکاؤنٹ۔ جعلی اکاؤنٹ اور بار بار یا جھوٹے ثبوت پر مستقل پابندی لگے گی اور پوائنٹس ضبط ہوں گے۔',
'• Withdrawals are reviewed and paid manually to JazzCash or Easypaisa. The minimum withdrawal and the rate are shown in the app and may change.':'• ودڈرا کی جانچ ہوتی ہے اور ادائیگی ہاتھ سے JazzCash یا Easypaisa پر کی جاتی ہے۔ کم از کم ودڈرا اور ریٹ ایپ میں دکھائے جاتے ہیں اور بدل سکتے ہیں۔',
'• Deposits are used only to pay for tasks you create. Rejected tasks are refunded to your task credit.':'• ڈپازٹ صرف آپ کے بنائے ہوئے ٹاسکس کی ادائیگی کے لیے استعمال ہوتا ہے۔ رد شدہ ٹاسک کی رقم آپ کے ٹاسک کریڈٹ میں واپس آ جاتی ہے۔',
'• Do not post tasks that break the rules of other platforms, or that are illegal, adult or misleading.':'• ایسے ٹاسک نہ بنائیں جو دوسرے پلیٹ فارمز کے اصولوں کے خلاف ہوں، یا غیر قانونی، غیر اخلاقی یا گمراہ کن ہوں۔',
'• We may reject proofs, tasks or withdrawals that look fraudulent.':'• ہم مشکوک ثبوت، ٹاسک یا ودڈرا رد کر سکتے ہیں۔',
'• We store your name, email, task activity, balances and messages so the app can work.':'• ایپ چلانے کے لیے ہم آپ کا نام، ای میل، ٹاسک کی سرگرمی، بیلنس اور پیغامات محفوظ رکھتے ہیں۔',
'• Proof screenshots and voice notes are private. Only you, the task owner (for proofs) and the admin can see them.':'• ثبوت کے اسکرین شاٹ اور وائس پیغام نجی ہیں۔ صرف آپ، ٹاسک کا مالک (ثبوت کے لیے) اور ایڈمن انہیں دیکھ سکتے ہیں۔',
'• We do not sell your data. We never ask for your password or card details.':'• ہم آپ کا ڈیٹا نہیں بیچتے۔ ہم آپ کا پاس ورڈ یا کارڈ کی تفصیل کبھی نہیں مانگتے۔',
'• Paid withdrawals may appear in the Recent payouts list with a masked name (like A***) and the amount.':'• ادا شدہ ودڈرا "حالیہ ادائیگیاں" میں چھپے ہوئے نام (جیسے A***) اور رقم کے ساتھ نظر آ سکتے ہیں۔',
'• To delete your account or data, message us in Help.':'• اکاؤنٹ یا ڈیٹا مٹانے کے لیے Customer Service میں پیغام کریں۔',
'Complete tasks. Earn rewards. Withdraw to PKR.':'ٹاسک کریں۔ انعام کمائیں۔ روپوں میں نکالیں۔','Email':'ای میل','Password':'پاس ورڈ','Log in':'لاگ اِن','New here?':'نئے ہیں؟','Create account':'اکاؤنٹ بنائیں','Your name':'آپ کا نام','Referral code (optional)':'ریفرل کوڈ (اختیاری)','Already have an account?':'پہلے سے اکاؤنٹ ہے؟',
'6+ characters':'6 یا زیادہ حروف','Name':'نام','Optional':'اختیاری','Link or username':'لنک یا یوزرنیم','Username or comment':'یوزرنیم یا تبصرہ',
'You will receive:':'آپ کو ملیں گے:','Account number':'اکاؤنٹ نمبر','Double-check your number before sending.':'بھیجنے سے پہلے اپنا نمبر دوبارہ دیکھ لیں۔','Send request':'درخواست بھیجیں',
'Do the task first, then upload a screenshot that shows it is done.':'پہلے ٹاسک کریں، پھر اسکرین شاٹ اپلوڈ کریں جو ثبوت ہو کہ کام ہو گیا۔','Screenshot':'اسکرین شاٹ','Note (optional)':'نوٹ (اختیاری)','Send proof':'ثبوت بھیجیں','Awesome!':'شاباش!','Uploading…':'اپلوڈ ہو رہا ہے…',
'Make a deposit':'ڈپازٹ کریں','Send the money, enter the transaction ID, and your credit is added after review.':'رقم بھیجیں، ٹرانزیکشن آئی ڈی لکھیں، جانچ کے بعد آپ کا کریڈٹ شامل ہو جائے گا۔','Send money to this number:':'اس نمبر پر رقم بھیجیں:','Amount (PKR)':'رقم (روپے)','Transaction ID':'ٹرانزیکشن آئی ڈی',
'Recording… tap send when done':'ریکارڈنگ… ختم ہو تو بھیجیں دبائیں','🚫 This message was deleted':'🚫 یہ پیغام مٹا دیا گیا','✏️ Edit (within 15 minutes)':'✏️ ایڈٹ (15 منٹ کے اندر)','🗑 Delete':'🗑 ڈیلیٹ','Cancel':'منسوخ','Editing message…':'پیغام ایڈٹ ہو رہا ہے…',
'Request sent':'درخواست بھیج دی گئی','Task submitted':'ٹاسک جمع ہو گیا','Daily bonus claimed':'روزانہ بونس مل گیا','Link copied':'لنک کاپی ہو گیا','It goes live after the admin reviews it':'ایڈمن کی جانچ کے بعد یہ لائیو ہو جائے گا',
'Proof sent. Points arrive after review.':'ثبوت بھیج دیا گیا۔ جانچ کے بعد پوائنٹس ملیں گے۔','Request sent. Waiting for approval.':'درخواست بھیج دی گئی۔ منظوری کا انتظار ہے۔','Choose a screenshot first':'پہلے اسکرین شاٹ چنیں','Enter your proof':'اپنا ثبوت لکھیں',
'Enter a task title':'ٹاسک کا عنوان لکھیں','Enter a valid link starting with https://':'درست لنک لکھیں جو https:// سے شروع ہو','Minimum is PKR 2 per task and 5 people':'کم از کم 2 روپے فی ٹاسک اور 5 لوگ','Not enough credit. Please deposit first.':'کریڈٹ کم ہے۔ پہلے ڈپازٹ کریں۔',
'Enter a valid number, like 03001234567':'درست نمبر لکھیں، جیسے 03001234567','Enter the transaction ID':'ٹرانزیکشن آئی ڈی لکھیں','Enter your email and a password of 6+ characters':'اپنی ای میل اور 6 یا زیادہ حروف کا پاس ورڈ لکھیں','Check your email to confirm, then log in':'تصدیق کے لیے اپنی ای میل دیکھیں، پھر لاگ اِن کریں',
'Please allow the microphone to send voice messages':'وائس پیغام بھیجنے کے لیے مائیک کی اجازت دیں','Hold on a little longer':'تھوڑا اور ریکارڈ کریں','Could not play this message':'یہ پیغام چل نہیں سکا',
'Login required':'پہلے لاگ اِن کریں','Not enough credit':'کریڈٹ کم ہے','Not enough points':'پوائنٹس کم ہیں','Invalid account number':'اکاؤنٹ نمبر درست نہیں','Task not available':'ٹاسک دستیاب نہیں','You cannot do your own task':'آپ اپنا ٹاسک خود نہیں کر سکتے','Task is full':'ٹاسک بھر چکا ہے',
'This account is blocked. Please contact support in Help.':'یہ اکاؤنٹ بلاک ہے۔ براہ کرم Customer Service سے رابطہ کریں۔','This screenshot was already used. Please upload your own new screenshot.':'یہ اسکرین شاٹ پہلے استعمال ہو چکا ہے۔ اپنا نیا اسکرین شاٹ اپلوڈ کریں۔',
'Too many messages. Please wait a while.':'بہت زیادہ پیغام۔ تھوڑی دیر انتظار کریں۔','You can edit within 15 minutes':'آپ 15 منٹ کے اندر ایڈٹ کر سکتے ہیں','Invalid login credentials':'ای میل یا پاس ورڈ غلط ہے','User already registered':'یہ ای میل پہلے سے رجسٹرڈ ہے','Email not confirmed':'ای میل کی تصدیق نہیں ہوئی',
'Invalid title or link':'عنوان یا لنک درست نہیں','Message must be 1 to 500 characters':'پیغام 1 سے 500 حروف کا ہونا چاہیے'
},[
[/^PKR (\d+) per task · (\d+) people · (.+)$/,(a,b,s)=>`${a} روپے فی ٹاسک · ${b} لوگ · ${ST[s]||s}`],[/^(\d+) \/ (\d+) done$/,(a,b)=>`${a} / ${b} مکمل`],[/^edited · (.+)$/,x=>`ایڈٹ شدہ · ${x}`],
[/^After review, PKR (\d+) will reach your (.+)$/,(n,m)=>`جانچ کے بعد ${n} روپے آپ کے ${m} میں آئیں گے`],[/^\+(\d+) points · keep your streak going!$/,n=>`+${n} پوائنٹس · سلسلہ جاری رکھیں!`],
[/^Minimum deposit is PKR (\d+)$/,n=>`کم از کم ڈپازٹ ${n} روپے ہے`],[/^Minimum withdrawal is (\d+) points$/,n=>`کم از کم ودڈرا ${n} پوائنٹس ہے`]]);
if(window.Lang)Lang.set((function(){try{return localStorage.getItem('lang')||'en'}catch(e){return'en'}})());
})();
;
/* ==== notify.js ==== */
/* ===== notify ===== */
/* CrownEarn notifications: bell, list, live updates (English and Urdu) */
(()=>{
const lg=()=>{try{return localStorage.getItem('lang')==='ur'?'ur':'en'}catch(e){return'en'}};
const TPL={
deposit_ok:{en:d=>['Deposit approved ✅',`PKR ${d.amt} was added to your task credit.`],ur:d=>['ڈپازٹ منظور ✅',`${d.amt} روپے آپ کے ٹاسک کریڈٹ میں شامل ہو گئے۔`]},
deposit_no:{en:d=>['Deposit rejected ❌','We could not verify your deposit. Please check the transaction ID or contact Customer Service.'],ur:d=>['ڈپازٹ رد ❌','ہم آپ کا ڈپازٹ تصدیق نہیں کر سکے۔ ٹرانزیکشن آئی ڈی دیکھیں یا کسٹمر سروس سے رابطہ کریں۔']},
wd_paid:{en:d=>['Withdrawal paid 💸',`PKR ${d.amt} was sent to your ${d.method}.${d.txn?' Transaction ID: '+d.txn:''}`],ur:d=>['ودڈرا ادا ہو گیا 💸',`${d.amt} روپے آپ کے ${d.method} میں بھیج دیے گئے۔${d.txn?' ٹرانزیکشن آئی ڈی: '+d.txn:''}`]},
wd_no:{en:d=>['Withdrawal rejected ❌',`Your ${d.pts} points were returned to your balance. Contact Customer Service for details.`],ur:d=>['ودڈرا رد ❌',`آپ کے ${d.pts} پوائنٹس آپ کے بیلنس میں واپس آ گئے۔ تفصیل کے لیے کسٹمر سروس سے رابطہ کریں۔`]},
proof_ok:{en:d=>['Task approved ✅',`+${d.pts} points for "${d.title}".`],ur:d=>['ٹاسک منظور ✅',`"${d.title}" کے +${d.pts} پوائنٹس مل گئے۔`]},
proof_no:{en:d=>['Proof rejected ❌',`"${d.title}"${d.reason?': '+d.reason:'.'}`],ur:d=>['ثبوت رد ❌',`"${d.title}"${d.reason?': '+d.reason:'۔'}`]},
task_live:{en:d=>['Your task is live ⭐',`"${d.title}" was approved and is now visible to everyone.`],ur:d=>['آپ کا ٹاسک لائیو ہو گیا ⭐',`"${d.title}" منظور ہو گیا اور اب سب کو نظر آ رہا ہے۔`]},
task_no:{en:d=>['Task rejected ❌',`"${d.title}" was not approved. PKR ${d.amt} was returned to your task credit.`],ur:d=>['ٹاسک رد ❌',`"${d.title}" منظور نہیں ہوا۔ ${d.amt} روپے آپ کے ٹاسک کریڈٹ میں واپس آ گئے۔`]},
blocked:{en:()=>['Account blocked 🚫','Please contact Customer Service.'],ur:()=>['اکاؤنٹ بلاک 🚫','براہ کرم کسٹمر سروس سے رابطہ کریں۔']},
unblocked:{en:()=>['Account unblocked ✅','You can use the app again.'],ur:()=>['اکاؤنٹ بحال ✅','اب آپ ایپ دوبارہ استعمال کر سکتے ہیں۔']},
draw_win:{en:d=>['You won the Lucky Draw! 🏆',d.pts>0?`"${d.title}": +${d.pts} points were added to your account.`:`"${d.title}": please contact Customer Service to receive your prize.`],ur:d=>['آپ لکی ڈرا جیت گئے! 🏆',d.pts>0?`"${d.title}": ${d.pts} پوائنٹس آپ کے اکاؤنٹ میں شامل ہو گئے۔`:`"${d.title}": انعام وصول کرنے کے لیے کسٹمر سروس سے رابطہ کریں۔`]},
adjust:{en:d=>[(+d.pts>0||+d.pkr>0)?'Balance added 💰':'Balance adjusted',[(+d.pts?((+d.pts>0?'+':'')+d.pts+' points'):''),(+d.pkr?((+d.pkr>0?'+':'')+'PKR '+d.pkr+' credit'):'')].filter(Boolean).join(' and ')+(d.note?' · '+d.note:'')],ur:d=>[(+d.pts>0||+d.pkr>0)?'بیلنس میں اضافہ 💰':'بیلنس میں تبدیلی',[(+d.pts?((+d.pts>0?'+':'')+d.pts+' پوائنٹس'):''),(+d.pkr?((+d.pkr>0?'+':'')+d.pkr+' روپے کریڈٹ'):'')].filter(Boolean).join(' اور ')+(d.note?' · '+d.note:'')]},
announcement:{en:d=>[d.title||'Announcement 📢',d.text],ur:d=>[d.title||'اعلان 📢',d.text]},
admin_dep:{en:d=>['New deposit 💳',`PKR ${d.amt} via ${d.method}. Open the admin panel to review.`],ur:d=>['نیا ڈپازٹ 💳',`${d.method} کے ذریعے ${d.amt} روپے۔ جانچ کے لیے ایڈمن پینل کھولیں۔`]},
admin_wd:{en:d=>['New withdrawal request 💸',`PKR ${d.amt} to ${d.method}. Open the admin panel to pay it.`],ur:d=>['ودڈرا کی نئی درخواست 💸',`${d.method} پر ${d.amt} روپے۔ ادائیگی کے لیے ایڈمن پینل کھولیں۔`]},
mission_ok:{en:d=>['Mission complete! 🎯',`"${d.title}"`+(d.pts>0?`: +${d.pts} points were added to your account.`:' is complete.')],ur:d=>['مشن مکمل! 🎯',`"${d.title_ur||d.title}"`+(d.pts>0?`: ${d.pts} پوائنٹس آپ کے اکاؤنٹ میں شامل ہو گئے۔`:' مکمل ہو گیا۔')]}};
const fmt=n=>{const t=TPL[n.kind];return t?t[lg()](n.data||{}):['Notification','']};
const ready=()=>typeof P!=='undefined'&&P&&typeof sb!=='undefined';
const keep=()=>((typeof D!=='undefined'&&D.cfg&&+D.cfg.notif_keep_days)||2)*864e5;
const cutAt=()=>{let c=0;try{c=+localStorage.getItem('ntClear')||0}catch(e){}return Math.max(Date.now()-keep(),c)};
function lazyClean(){try{const k='ntClean',l=+localStorage.getItem(k)||0;if(Date.now()-l>216e5){localStorage.setItem(k,String(Date.now()));sb.rpc('cleanup_old')}}catch(e){}}
let N=[],raf=0;
const unread=()=>{const t=new Date(P.notif_read_at||0);return N.filter(n=>new Date(n.created_at)>t).length};
function badge(){const b=document.getElementById('bdgN');if(!b||!ready())return;const u=unread();b.style.display=u?'inline-block':'none';b.textContent=''}
async function load(){if(!ready())return;const{data,error}=await sb.from('notifications').select('*').order('id',{ascending:false}).limit(40);if(error)return;const c=cutAt();N=(data||[]).filter(n=>new Date(n.created_at)>c);badge();lazyClean()}
function ensure(){if(!ready())return;const row=document.getElementById('lt'),b=document.getElementById('bell');
 if(b){if(row&&b.parentNode!==row){row.insertAdjacentElement('afterbegin',b);row.style.gap='6px';const nb=document.getElementById('nb');if(nb)nb.remove()}return}
 const html='<button id="bell" class="o" aria-label="Notifications" onclick="Notify.open()" style="padding:2px 10px;font-size:15px;border-bottom-width:2px">🔔<i class="bdg" id="bdgN" style="display:none;margin-left:2px"></i></button>';
 if(row){row.insertAdjacentHTML('afterbegin',html);row.style.gap='6px'}else{const a=document.getElementById('app');if(a)a.insertAdjacentHTML('afterbegin','<div id="nb" style="display:flex;justify-content:flex-end">'+html+'</div>')}badge()}
const when=d=>new Date(d).toLocaleString([],{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
async function open(){if(!ready())return;await load();const t0=new Date(P.notif_read_at||0),ur=lg()==='ur';
 const dy=Math.round(keep()/864e5),nt=N.length?`<div class="row" style="margin:6px 0"><span class="mute" style="font-size:12px;flex:1">${ur?dy+' دن سے پرانے نوٹیفکیشن خود ہٹ جاتے ہیں':'Older than '+dy+' day(s) are removed automatically'}</span><button class="clr" onclick="Notify.clear()"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>${ur?'سب صاف کریں':'Clear all'}</button></div>`:'';
 const o=document.createElement('div');o.id='nl';o.className='ov';o.style.zIndex=40;o.onclick=e=>{if(e.target===o)o.remove()};
 o.innerHTML=`<div class="sh" style="padding:14px"><div class="row"><div class="hd" style="font-size:20px">🔔 ${ur?'نوٹیفکیشن':'Notifications'}</div><button class="o" style="padding:4px 12px" aria-label="Close" onclick="document.getElementById('nl').remove()">✕</button></div>${nt}${N.length?N.map(n=>{const[a,b]=fmt(n),nw=new Date(n.created_at)>t0;return `<div class="card" style="${nw?'border-color:var(--gold);border-width:2px':''}"><b>${esc(a)}</b><div style="white-space:pre-line">${esc(b)}</div>${(m=>m?`<div class="row" style="justify-content:flex-start;gap:8px;margin-top:8px"><button class="g" onclick="try{navigator.clipboard.writeText('${m[1]}');toast('${ur?'کوڈ کاپی ہو گیا':'Code copied'}')}catch(e){}">📋 ${ur?'کوڈ کاپی کریں':'Copy code'}</button><button class="o" onclick="document.getElementById('nl').remove();go('wallet')">${ur?'والیٹ میں استعمال کریں':'Use in Wallet'}</button></div>`:'')(/promo code:\s*([A-Za-z0-9-]{4,24})/i.exec(b||''))}<div class="mute" style="font-size:12px">${when(n.created_at)}</div></div>`}).join(''):`<div class="card mute">${ur?'ابھی کوئی نوٹیفکیشن نہیں۔':'No notifications yet.'}</div>`}</div>`;
 document.body.appendChild(o);
 if(unread()){await sb.rpc('mark_notifs_read');P.notif_read_at=new Date().toISOString();badge()}}
async function clear(){try{localStorage.setItem('ntClear',String(Date.now()))}catch(e){}await sb.rpc('clear_my_notifs');N=[];if(typeof P!=='undefined'&&P)P.notif_read_at=new Date().toISOString();badge();const o=document.getElementById('nl');if(o)o.remove();if(typeof toast==='function')toast(lg()==='ur'?'نوٹیفکیشن صاف ہو گئے':'Notifications cleared')}
window.Notify={open,load,clear};
const iv=setInterval(()=>{if(!ready())return;clearInterval(iv);load();
 try{sb.channel('notif'+Date.now()).on('postgres_changes',{event:'INSERT',schema:'public',table:'notifications'},p=>{load();const[a]=fmt(p.new);try{if(!document.hidden&&window.SFX)SFX.play('notify')}catch(e){}if(typeof toast==='function')toast(a)}).subscribe()}catch(e){}},500);
setInterval(()=>{if(ready()&&!document.hidden)load()},30000);
if(window.MutationObserver)new MutationObserver(()=>{if(raf)return;raf=1;requestAnimationFrame(()=>{raf=0;ensure()})}).observe(document.body,{childList:true,subtree:true});
})();

/* ===== alerts ===== */
/* CrownEarn phone alerts (they also arrive when the app is closed) */
(()=>{
const lg=()=>{try{return localStorage.getItem('lang')==='ur'?'ur':'en'}catch(e){return'en'}};
const S={en:{on:'Turn on phone alerts',off:'Turn off',is:'✅ Phone alerts are on',no:'Alerts are blocked. Allow notifications for this app in your phone settings.',na:'Phone alerts are not supported here. On iPhone, install the app to the Home Screen first.',hint:'Get alerts for payments, approvals and announcements even when the app is closed.',err:'Could not turn on alerts. Try again.'},
ur:{on:'فون پر الرٹ آن کریں',off:'بند کریں',is:'✅ فون الرٹ آن ہیں',no:'الرٹ بلاک ہیں۔ اپنے فون کی سیٹنگز میں اس ایپ کے نوٹیفکیشن کی اجازت دیں۔',na:'یہاں فون الرٹ ممکن نہیں۔ آئی فون پر پہلے ایپ کو ہوم اسکرین پر لگائیں۔',hint:'ادائیگی، منظوری اور اعلان کے الرٹ ایپ بند ہونے پر بھی ملیں۔',err:'الرٹ آن نہیں ہو سکے۔ دوبارہ کوشش کریں۔'}};
const ok=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
const ready=()=>typeof P!=='undefined'&&P&&typeof sb!=='undefined';
const key=s=>{const b=atob((s+'='.repeat((4-s.length%4)%4)).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from([...b].map(c=>c.charCodeAt(0)))};
const cur=async()=>(await navigator.serviceWorker.ready).pushManager.getSubscription();
async function save(s){const j=s.toJSON();const r=await sb.rpc('save_push_sub',{p_endpoint:j.endpoint,p_p256dh:j.keys.p256dh,p_auth:j.keys.auth,p_lang:lg()});if(r&&r.error)throw r.error}
async function vkey(){let k=(typeof D!=='undefined'&&D.cfg&&D.cfg.vapid_public)||'';if(!k){const{data}=await sb.from('settings').select('text_value').eq('key','vapid_public').single();k=data&&data.text_value}return k}
const sameKey=(a,b)=>{try{const x=new Uint8Array(a),y=b;if(x.length!==y.length)return false;for(let i=0;i<x.length;i++)if(x[i]!==y[i])return false;return true}catch(e){return true}};
async function fresh(k){const r=await navigator.serviceWorker.ready;let s=await r.pushManager.getSubscription();
 if(s){const sk=s.options&&s.options.applicationServerKey;if(sk&&!sameKey(sk,key(k))){try{await s.unsubscribe()}catch(e){}s=null}}
 if(!s)s=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key(k)});return s}
async function on(){const t=S[lg()];try{if(await Notification.requestPermission()!=='granted'){render();return}
 const k=await vkey();
 if(!k){toast(t.err);return}
 const s=await fresh(k);
 await save(s);render()}catch(e){toast(t.err+' ('+String((e&&e.message)||e).slice(0,80)+')')}}
async function off(){try{const s=await cur();if(s){const ep=s.endpoint;await s.unsubscribe();await sb.rpc('drop_push_sub',{p_endpoint:ep})}}catch(e){}render()}
async function render(){const box=document.getElementById('pa');if(!box)return;const t=S[lg()];let h;
 if(!ok())h=`<div class="mute">${t.na}</div>`;
 else if(Notification.permission==='denied')h=`<div class="mute">${t.no}</div>`;
 else{const s=await cur().catch(()=>null);h=s&&Notification.permission==='granted'?`<div class="row"><b>${t.is}</b><button class="o" style="padding:4px 12px" onclick="Alerts.off()">${t.off}</button></div>`:`<div class="mute" style="margin-bottom:8px">${t.hint}</div><button class="g w" onclick="Alerts.on()">🔔 ${t.on}</button>`}
 box.innerHTML=h}
window.Alerts={on,off};
let raf=0;new MutationObserver(()=>{if(raf)return;raf=1;requestAnimationFrame(()=>{raf=0;const sh=document.querySelector('#nl .sh');if(false&&sh&&!document.getElementById('pa')){sh.firstElementChild.insertAdjacentHTML('afterend','<div class="card" id="pa" style="margin-top:10px"></div>');render()}})}).observe(document.body,{childList:true,subtree:true});
const iv=setInterval(async()=>{if(!ready())return;clearInterval(iv);if(ok()&&Notification.permission==='granted'){try{const k=await vkey();const s=k?await fresh(k):await cur();if(s)await save(s)}catch(e){}}},1500);
})();
;

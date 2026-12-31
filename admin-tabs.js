/* ===== admin2 ===== */
/* Admin extras: messages (chat), screenshot viewing, users with email, task pictures */
let TH=null,TR='',MG=[],EM={},ST={},BL={};

function unreadA(){return MG.filter(m=>m.sender==='user'&&!m.seen).length}
const unreadOf=id=>MG.filter(m=>m.user_id===id&&m.sender==='user'&&!m.seen).length;

const upMsg=e=>{const m=String((e&&e.message)||e||'');return /exceed|size|large|payload|413/i.test(m)?'That picture is too big. Please choose a smaller picture.':m};
const shrinkPng=async(f,mx)=>{const b=await createImageBitmap(f),k=Math.min(1,mx/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*k);c.height=Math.round(b.height*k);c.getContext('2d').drawImage(b,0,0,c.width,c.height);return await new Promise(r=>c.toBlob(r,'image/png'))};
const shrink=async(f,mx=320,q=.8)=>{const b=await createImageBitmap(f),s=Math.min(1,mx/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*s);c.height=Math.round(b.height*s);c.getContext('2d').drawImage(b,0,0,c.width,c.height);return new Promise(r=>c.toBlob(r,'image/jpeg',q))};
const logoUrl=p=>sb.storage.from('logos').getPublicUrl(p).data.publicUrl;
const IT=d=>{const p=String((d&&d.title)||'').split('|');if(p.length<2)return null;const im=(p[1]||'').trim();const ok=/^(https:\/\/[^\s"'<>]+|[\w][\w./-]*)$/.test(im);return{n:p[0].trim(),img:ok?(im.startsWith('http')?im:logoUrl(im)):''}};
function proofHtml(p){p=String(p||'');if(!p.startsWith('file:'))return esc(p);const[f,...n]=p.slice(5).split('|');return `<button class="o" style="padding:4px 12px" data-f="${esc(f)}" onclick="viewP(this.dataset.f)">View screenshot</button> ${esc(n.join(' '))}`}
async function viewP(f){const{data,error}=await sb.storage.from('proofs').createSignedUrl(f,300);if(error){toast(error.message);return}const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.85);z-index:20;display:flex;align-items:center;justify-content:center;padding:10px';d.onclick=()=>d.remove();d.innerHTML=`<img src="${data.signedUrl}" alt="Proof screenshot" style="max-width:100%;max-height:100%;border-radius:10px">`;document.body.appendChild(d)}
async function openT(u,r){TH=u;TR=r||'';tab='msgs';draw();scrollTo(0,0)}
const prev=m=>m.deleted?'Message deleted':m.kind==='voice'?'🎤 Voice message':m.kind==='image'?'📷 Photo':m.kind==='video'?'🎥 Video':esc(m.body.slice(0,60));
function msgsV(){
 if(TH){const u=D.users.find(x=>x.id===TH)||{};return `<div class="row"><h1>${esc(u.name||'User')}</h1><span>${B('no','Clear chat',`clearChat('${TH}')`)} ${B('o','Back','TH=null;draw()')}</span></div><div class="mute">${esc(EM[TH]||'')} · ${u.points||0} pts · Credit PKR ${u.credit_pkr||0}</div>${TR?`<div class="mute">About: <b>${esc(TR)}</b></div>`:''}<div id="chat" style="margin-top:10px"></div>`}
 const by={};MG.forEach(m=>{(by[m.user_id]=by[m.user_id]||[]).push(m)});
 const ids=Object.keys(by).sort((a,b)=>by[b][by[b].length-1].id-by[a][by[a].length-1].id);
 return `<div class="row"><h1>Messages</h1>${ids.length?B('no','Clear all chats','clearChat()'):''}</div>`+(ids.map(id=>{const l=by[id],last=l[l.length-1],un=unreadOf(id);return `<div class="card row" onclick="openT('${id}')" style="cursor:pointer"><div><b>${esc(D.name[id]||'User')}</b><div class="mute" style="${un?'font-weight:700;color:var(--ink)':''}">${last.sender==='admin'?'✓ ':''}${prev(last)}</div></div><div style="text-align:right"><div class="mute">${new Date(last.created_at).toLocaleDateString()}</div>${un?`<i class="bdg"></i>`:''}</div></div>`}).join('')||'<div class="mute">No messages yet</div>')}

async function saveSH(){await rpc('set_text_setting',{p_key:'support_hours',p_text:$('s_sh').value.trim()},'Saved')}
async function pub1(){const t=$('tt').value.trim(),l=$('lk').value.trim(),p=+$('rp').value,n=+$('sl').value,f=$('lg')&&$('lg').files[0];
 if(t.length<5){toast('Enter a title');return}if(!/^https?:\/\/.{4,}/.test(l)){toast('Enter a link starting with https://');return}
 if(!(p>0)||!(n>0)){toast('Enter reward points and number of people');return}
 let logo=null;if(f){const cr=window.__tkImg||{blob:await shrink(f),ext:'jpg'},{data:{session}}=await sb.auth.getSession(),path=session.user.id+'/'+Date.now()+'.'+cr.ext,up=await sb.storage.from('logos').upload(path,cr.blob,{contentType:cr.ext==='png'?'image/png':'image/jpeg'});if(up.error){toast(upMsg(up.error));return}logo=path;window.__tkImg=null}
 const st=($('st')&&$('st').value.trim())||'',ex=$('ex')&&$('ex').files[0];let exPath=null;if(ex){const{data:{session:s2}}=await sb.auth.getSession(),path=s2.user.id+'/ex_'+Date.now()+'.jpg',up=await sb.storage.from('logos').upload(path,await shrink(ex,1000,.8),{contentType:'image/jpeg'});if(up.error){toast(upMsg(up.error));return}exPath=path}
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
function payDlg(){return new Promise(res=>{
 const wrap=document.createElement('div');wrap.style.cssText='position:fixed;inset:0;z-index:90;background:rgba(2,6,20,.72);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:20px';
 wrap.innerHTML='<div style="width:100%;max-width:340px;background:var(--card,#0c1530);border:1px solid var(--gold,#f3c969);border-radius:24px;padding:22px 18px;box-shadow:0 16px 46px rgba(0,0,0,.55)"><div style="font-weight:800;font-size:17px;margin-bottom:6px;color:var(--ink)">Mark as paid</div><div style="color:var(--mute);font-size:14px;line-height:1.6">Send the money first. A transaction ID is optional: if you add it, the user sees it as a receipt.</div><label style="margin-top:12px">Transaction ID (optional)</label><input id="pd_t" maxlength="60" placeholder="Leave empty if you do not want to add one" autocomplete="off"><div style="display:flex;gap:10px;margin-top:16px"><button class="o" id="pd_c" style="flex:1">Cancel</button><button class="ok" id="pd_o" style="flex:1">Mark paid</button></div></div>';
 document.body.appendChild(wrap);const done=v=>{wrap.remove();res(v)};
 wrap.onclick=e=>{if(e.target===wrap)done(null)};document.getElementById('pd_c').onclick=()=>done(null);
 document.getElementById('pd_o').onclick=()=>done(document.getElementById('pd_t').value.trim());
 setTimeout(()=>{try{document.getElementById('pd_t').focus()}catch(e){}},50)})}
async function payW(id){const n=await payDlg();if(n===null)return;await rpc('review_withdraw',{p_id:id,p_ok:true,p_note:n||null},'Marked paid')}
function ceAskReason(){return new Promise(res=>{const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(20,0,5,.6);display:flex;align-items:center;justify-content:center;padding:18px';
 o.innerHTML=`<div class="card" role="dialog" aria-modal="true" style="width:100%;max-width:420px;border:2px solid var(--bad)"><b style="color:var(--bad)">🚫 Block this user?</b><div class="hlp mute" style="margin-top:6px">The user sees a red page with the reason below every time they open the app. They cannot submit tasks, deposit or withdraw.</div><div class="hlp mute" dir="rtl" style="text-align:right;margin-top:6px">صارف جب بھی ایپ کھولے گا اسے لال صفحہ نظر آئے گا جس پر نیچے لکھی وجہ ہو گی۔</div>
<label>Reason shown to the user</label><textarea id="blk_why" maxlength="300" rows="3" placeholder="e.g. Fake proofs were uploaded. Contact support to appeal." style="width:100%"></textarea><div class="mute hlp" id="blk_cnt" style="text-align:right">0/300</div>
<div class="row" style="justify-content:flex-end;margin-top:10px"><button class="o" id="blk_c">Cancel</button><button class="no" id="blk_ok">Block</button></div></div>`;
 document.body.appendChild(o);const t=o.querySelector('#blk_why');t.focus();t.oninput=()=>{o.querySelector('#blk_cnt').textContent=t.value.length+'/300'};
 const done=v=>{o.remove();res(v)};o.querySelector('#blk_c').onclick=()=>done(null);o.querySelector('#blk_ok').onclick=()=>done(t.value.trim());o.addEventListener('keydown',e=>{if(e.key==='Escape')done(null)})})}
async function blk(u,b){
 if(b){const r=await ceAskReason();if(r===null)return;await rpc('admin_block',{p_user:u,p_block:true,p_reason:r||null},'User blocked');return}
 if(!await uiConfirm('Unblock this user?','They will be able to use the app again.','Unblock',false))return;await rpc('admin_block',{p_user:u,p_block:false,p_reason:null},'User unblocked')}
async function rejW(id){const r=prompt('Reason for rejecting this proof (the user will see it):');if(r===null)return;await rpc('review_submission',{p_id:id,p_ok:false,p_reason:r.trim()||null},'Rejected')}

const _inbox=inbox;inbox=function(){const v=ibxView(_inbox());
 /* a tile was opened: show ONLY that page (no stats on top, no other tiles) */
 return v.indexOf("onclick=\"ibx('')\"")>=0&&v.indexOf("onclick=\"ibx('')\"")<400?'<div class="ibpage">'+v+'</div>':statsHtml()+v};
/* Deposit methods the owner can show to users: JazzCash, Easypaisa, wallets and every Pakistani bank. */
const PKB=['JazzCash','Easypaisa','NayaPay','SadaPay','UPaisa','Zindigi (JS Bank)','HBL Konnect','Raast ID',
 'Allied Bank (ABL)','Askari Bank','Bank Alfalah','Bank Al Habib','Bank Islami','Bank of Khyber','Bank of Punjab','Citibank Pakistan','Dubai Islamic Bank','Faysal Bank','First Women Bank','Habib Bank (HBL)','Habib Metropolitan Bank','JS Bank','Khushhali Microfinance Bank','MCB Bank','MCB Islamic Bank','Meezan Bank','National Bank of Pakistan (NBP)','Samba Bank','Silkbank','Sindh Bank','SME Bank','Soneri Bank','Standard Chartered Pakistan','Summit Bank','United Bank (UBL)','Zarai Taraqiati Bank (ZTBL)','Al Baraka Bank','Mobilink Microfinance Bank','Telenor Microfinance Bank','U Microfinance Bank','FINCA Microfinance Bank','Advans Pakistan Microfinance Bank'];
let PM=null;
function pmInit(){if(PM)return;let raw=null;try{raw=JSON.parse(sv('pay_methods').text_value||'null')}catch(e){}
 if(Array.isArray(raw))PM=raw.map(x=>({n:String(x.n||''),a:String(x.a||''),h:String(x.h||'')}));
 else{PM=[];[['JazzCash','jazz'],['Easypaisa','easy']].forEach(([n,k])=>{const a=sv('pay_'+k+'_number').text_value||'';if(a)PM.push({n,a,h:sv('pay_'+k+'_name').text_value||''})})}}
function payCards(){pmInit();const have=new Set(PM.map(m=>m.n));
 const rows=PM.map((m,i)=>`<div class="card" style="margin:8px 0"><div class="row"><b>${esc(m.n)}</b>${B('o','Remove',`pmDel(${i})`)}</div><label>Account number or IBAN</label><input value="${esc(m.a)}" maxlength="40" oninput="PM[${i}].a=this.value" placeholder="03XXXXXXXXX / PK00XXXX..."><label>Account name</label><input value="${esc(m.h)}" maxlength="60" oninput="PM[${i}].h=this.value" placeholder="Name on the account"></div>`).join('');
 return `<div class="card"><b>Deposit methods (shown to users when they deposit)</b><div class="mute" style="margin:4px 0 8px">Add only the ones you want. A method with an empty account number is not shown to users.</div>${rows||'<div class="mute">No method added yet. Users cannot deposit until you add one.</div>'}
 <label>Add a method</label><div class="row" style="gap:8px"><select id="pmsel" style="flex:1;min-width:0">${PKB.filter(n=>!have.has(n)).map(n=>`<option>${esc(n)}</option>`).join('')}<option value="__other">Other (type the name)…</option></select>${B('o','Add','pmAdd()')}</div>
 <div style="margin-top:12px">${B('ok','Save deposit methods','pmSave()')}</div></div>`}
function pmAdd(){let n=$('pmsel').value;if(n==='__other'){n=(prompt('Name of the bank or wallet')||'').trim().slice(0,40);if(!n)return}
 if(PM.some(m=>m.n===n)){toast('Already added');return}PM.push({n,a:'',h:''});draw()}
function pmDel(i){PM.splice(i,1);draw()}
async function pmSave(){const keep=PM.filter(m=>m.n&&m.a.trim()).map(m=>({n:m.n.slice(0,40),a:m.a.trim().slice(0,40),h:m.h.trim().slice(0,60)})),skipped=PM.length-keep.length;
 const{error}=await sb.rpc('set_text_setting',{p_key:'pay_methods',p_text:JSON.stringify(keep)});if(error){toast(error.message);return}
 PM=keep;toast(skipped?'Saved. '+skipped+' method(s) without a number were left out':'Saved');await load()}
/* Guide videos: while this list is empty users do not see the Guide videos button or page at all. */
let GV=null;
function gvInit(){if(GV)return;try{const r=JSON.parse(sv('guide_videos').text_value||'[]');GV=Array.isArray(r)?r.map(x=>({t:String(x.t||''),u:String(x.u||'')})):[]}catch(e){GV=[]}}
function gvCards(){gvInit();
 const rows=GV.map((v,i)=>`<div class="card" style="margin:8px 0"><div class="row"><b>Video ${i+1}</b>${B('o','Remove',`gvDel(${i})`)}</div><label>Title (shown to users)</label><input value="${esc(v.t)}" maxlength="80" oninput="GV[${i}].t=this.value" placeholder="How to earn your first points"><label>Video link</label><input value="${esc(v.u)}" maxlength="300" inputmode="url" oninput="GV[${i}].u=this.value" placeholder="YouTube / TikTok link, or upload below"></div>`).join('');
 return `<div class="card"><b>Guide videos</b><div class="mute" style="margin:4px 0 8px">You can paste a YouTube or TikTok link, or upload a video file from your phone (mp4 or webm, up to 50 MB each). Users see a Guide videos button on the home screen only while at least one video is saved here. Remove all videos and the button disappears.</div>${rows||'<div class="mute">No video yet, so users see no Guide videos button.</div>'}
 <div class="row" style="gap:8px;margin-top:10px">${B('o','+ Add a link','gvAdd()')}<button class="o" onclick="document.getElementById('gvfile').click()">⬆ Upload a video</button>${B('ok','Save videos','gvSave()')}</div><input id="gvfile" type="file" accept="video/mp4,video/webm,video/quicktime" hidden onchange="gvUpload(this)"><div class="mute" id="gvst" style="margin-top:8px"></div></div>`}
function gvAdd(){gvInit();if(GV.length>=20){toast('Up to 20 videos');return}GV.push({t:'',u:''});draw()}
async function gvUpload(inp){const f=inp.files&&inp.files[0];inp.value='';if(!f)return;const st=document.getElementById('gvst');
 if(!/^video\/(mp4|webm|quicktime)$/.test(f.type)){toast('Please choose an mp4 or webm video');return}
 if(f.size>52428800){toast('This video is '+Math.round(f.size/1048576)+' MB. The limit is 50 MB. Make it shorter or lower the quality');return}
 if(GV.length>=20){toast('Up to 20 videos');return}
 if(st)st.textContent='Uploading '+f.name+' ('+(f.size/1048576).toFixed(1)+' MB)… keep this page open';
 try{const{data:{session}}=await sb.auth.getSession(),ext=f.type==='video/webm'?'webm':f.type==='video/quicktime'?'mov':'mp4',path=session.user.id+'/'+Date.now()+'.'+ext,up=await sb.storage.from('guide-videos').upload(path,f,{contentType:f.type,cacheControl:'31536000'});
  if(up.error){if(st)st.textContent='';toast(upMsg(up.error));return}
  const url=sb.storage.from('guide-videos').getPublicUrl(path).data.publicUrl;GV.push({t:f.name.replace(/\.[^.]+$/,'').slice(0,80),u:url});await gvSave(true);if(st)st.textContent=''}
 catch(e){if(st)st.textContent='';toast('Upload failed: '+(e.message||e))}}
function gvDel(i){const u=(GV[i]||{}).u||'',m=u.match(/\/storage\/v1\/object\/public\/guide-videos\/(.+)$/);if(m)(window.GVD=window.GVD||[]).push(decodeURIComponent(m[1]));GV.splice(i,1);draw()}
async function gvSave(quiet){const ok=GV.filter(v=>/^https:\/\/\S+$/i.test(v.u.trim())).map(v=>({t:v.t.trim().slice(0,80),u:v.u.trim().slice(0,300)})),skip=GV.length-ok.length;
 const{error}=await sb.rpc('set_text_setting',{p_key:'guide_videos',p_text:JSON.stringify(ok)});if(error){toast(error.message);return}
 if(window.GVD&&window.GVD.length){try{await sb.storage.from('guide-videos').remove(window.GVD)}catch(e){}window.GVD=[]}GV=ok;if(quiet){toast('Video uploaded and saved. Users can watch it now');await load();return}toast(skip?'Saved. '+skip+' without a valid https link were left out':ok.length?'Saved. Users now see the Guide videos button':'Saved. The Guide videos button is hidden');await load()}
window.ANN={mode:'now',mins:0};
const ANN_PRE=[['now','Now',0],['m5','+5 min',5],['m10','+10 min',10],['m30','+30 min',30],['h1','+1 hour',60],['custom','Pick date & time',-1]];
function annWhen(){if(ANN.mode==='now')return null;if(ANN.mode==='custom'){const v=($('ann_dt')||{}).value;return v?new Date(v):undefined}return new Date(Date.now()+ANN.mins*60000)}
function annFmt(d){return d.toLocaleString([],{weekday:'short',day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})}
function annUi(){
 document.querySelectorAll('#annchips button').forEach(b=>b.classList.toggle('on',b.dataset.k===ANN.mode));
 const dt=$('ann_dt');if(dt)dt.style.display=ANN.mode==='custom'?'block':'none';
 const w=annWhen(),i=$('ann_when'),b=$('ann_go'),tx=$('s_an'),c=$('ann_cnt'),pv=$('ann_pv');
 if(i)i.textContent=ANN.mode==='now'?'Sent right away to every user':(w===undefined?'Pick a date and time below':'Will be sent at '+annFmt(w));
 if(b)b.textContent=ANN.mode==='now'?'📢 Send now':'⏰ Schedule';
 if(tx&&c)c.textContent=tx.value.length+' / 1000';
 if(tx&&pv)pv.textContent=tx.value.trim()||'Your message appears here';
}
function annPick(k,m){ANN.mode=k;ANN.mins=m;if(k==='custom'){const d=new Date(Date.now()+10*60000);d.setSeconds(0,0);const dt=$('ann_dt');if(dt&&!dt.value){const z=n=>String(n).padStart(2,'0');dt.value=d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())+'T'+z(d.getHours())+':'+z(d.getMinutes())}}annUi()}
function announceForm(){
 const chips=ANN_PRE.map(([k,t,m])=>`<button type="button" data-k="${k}" class="${k===ANN.mode?'on':''}" onclick="annPick('${k}',${m})">${t}</button>`).join('');
 return `<div class="card ann"><div class="ann-h"><div class="ann-ic">📢</div><div><b>Announcement</b><small>Shown on every user's Home and sent as a phone alert</small></div></div>
<textarea id="s_an" maxlength="1000" rows="3" placeholder="e.g. New tasks added today!" oninput="annUi()">${esc(sv('announcement').text_value||'')}</textarea>
<div class="ann-cnt" id="ann_cnt"></div>
<div class="ann-pv"><span>Preview</span><div id="ann_pv"></div></div>
<div class="ann-lbl">When to send</div>
<div class="ann-chips" id="annchips">${chips}</div>
<input type="datetime-local" id="ann_dt" style="display:none" onchange="annUi()">
<div class="ann-when" id="ann_when"></div>
<div class="ann-btns"><button class="ok" id="ann_go" onclick="annGo()">📢 Send now</button><button class="o" onclick="annClear()">Hide announcement</button></div>
<div style="margin-top:10px"><button class="o w" onclick="ceNotice('', document.getElementById('s_an').value)">👤 Send this to ONE member only</button><div class="mute hlp" style="margin-top:4px">Only the member you pick gets it, in notifications and as a phone alert. Nobody else sees it.</div></div>
<div class="ann-list" id="ann_list"></div></div>`}
function announceCard(){return ceFoldCard('ann','📢','Announcement','Shown on every user\'s Home and sent as a phone alert. Open it to write, schedule or send to one member.',announceForm)}
function annDenied(){if(window.ROLE==='viewer'){toast('View only: this role cannot change anything');return true}if(window.ROLE==='manager'){toast('Only the owner can do this');return true}return false}
async function annGo(){
 if(annDenied())return;
 const tx=($('s_an').value||'').trim();if(!tx){toast('Write the announcement first');return}
 const w=annWhen();if(w===undefined){toast('Pick a date and time');return}
 if(w&&w.getTime()<Date.now()+20000){toast('Pick a time at least a minute from now');return}
 const ok=await uiConfirm(w?'Schedule this announcement?':'Send to all users now?',tx.slice(0,160)+(w?'\n\nWill be sent at '+annFmt(w):'\n\nEveryone gets it on Home and as a phone alert.'),w?'Schedule':'Send now');
 if(!ok)return;
 const btn=$('ann_go');if(btn){if(btn.dataset.busy)return;btn.dataset.busy='1';btn.disabled=true}
 try{
  if(!w){const{error}=await sb.rpc('set_text_setting',{p_key:'announcement',p_text:tx});if(error){toast(error.message);return}toast('Announcement sent');await load()}
  else{const{error}=await sb.rpc('schedule_announcement',{p_text:tx,p_send_at:w.toISOString()});if(error){toast(error.message);return}toast('Scheduled for '+annFmt(w));await annList()}
 }finally{const b=$('ann_go');if(b){b.disabled=false;delete b.dataset.busy}}
}
async function annClear(){
 if(annDenied())return;
 if(!await uiConfirm('Hide the announcement?','The banner disappears from every user\'s Home. No alert is sent.','Hide'))return;
 const{error}=await sb.rpc('set_text_setting',{p_key:'announcement',p_text:''});if(error){toast(error.message);return}toast('Announcement hidden');await load();
}
async function annCancel(id){
 if(annDenied())return;
 if(!await uiConfirm('Cancel this scheduled announcement?','It will not be sent.','Cancel it',true))return;
 const{error}=await sb.rpc('cancel_scheduled_announcement',{p_id:id});if(error){toast(error.message);return}toast('Cancelled');await annList();
}
async function annList(){
 const el=$('ann_list');if(!el||window.ROLE==='viewer'||window.ROLE==='manager')return;
 const{data,error}=await sb.rpc('list_scheduled_announcements');
 if(error){el.innerHTML='<div class="ann-warn">Scheduling is not set up yet. Run the latest security_fixes.sql in Supabase.</div>';return}
 const items=(data&&data.items)||[],cron=!!(data&&data.cron);
 let h='';
 if(!cron)h+='<div class="ann-warn">⚠ The auto-sender is OFF, so scheduled messages will not go out. Turn on <b>pg_cron</b> in <a href="https://supabase.com/dashboard/project/moumogjmoawzxgdpilyl/database/extensions" target="_blank" rel="noopener">Database → Extensions</a>, then run the latest security_fixes.sql again.</div>';
 if(items.length){h+='<div class="ann-lbl">Scheduled and recent</div>'+items.map(x=>{
  const t=new Date(x.status==='sent'?(x.sent_at||x.send_at):x.send_at),st=x.status==='pending'?'<span class="ann-st p">Waiting</span>':x.status==='sent'?'<span class="ann-st s">Sent</span>':'<span class="ann-st c">Cancelled</span>';
  return `<div class="ann-it"><div class="ann-it-t">${st}<span>${annFmt(t)}</span></div><div class="ann-it-b">${esc(String(x.body).slice(0,140))}</div>${x.status==='pending'?'<button class="o" onclick="annCancel('+x.id+')">Cancel</button>':''}</div>`}).join('')}
 el.innerHTML=h;
}
var _annT=0;setInterval(()=>{const t=$('s_an');if(!t)return;if(!t.dataset.i){t.dataset.i='1';annUi();annList();_annT=0}else if(++_annT>=15){_annT=0;annList()}},1000);


const _draw=draw;
draw=function(){_draw();document.querySelectorAll('button[onclick*="review_submission"][onclick*="p_ok:false"]').forEach(b=>{const m=/p_id:(\d+)/.exec(b.getAttribute('onclick'));if(m)b.setAttribute('onclick','rejW('+m[1]+')')});document.querySelectorAll('button[onclick*="review_withdraw"][onclick*="p_ok:true"]').forEach(b=>{const m=/p_id:(\d+)/.exec(b.getAttribute('onclick'));if(m)b.setAttribute('onclick','payW('+m[1]+')')});if(window.Chat){if(tab==='msgs'&&TH)Chat.open($('chat'),TH,'admin',TR);else Chat.close()}
 const tt=$('tt');if(tab==='tasks'&&tt&&!$('lg')){const lb=tt.previousElementSibling;if(lb)lb.insertAdjacentHTML('beforebegin','<label>Task picture (app icon, game logo or video thumbnail)</label><input id="lg" type="file" accept="image/*" onchange="cePickCrop(this,\'__tkImg\',\'lgv\')"><div id="lgv"></div><label>How should people do it? (steps)</label><textarea id="st" rows="3" maxlength="800" placeholder="1. Open the link  2. Do this  3. Take a screenshot"></textarea><label>Example screenshot (optional)</label><input id="ex" type="file" accept="image/*">')}};
window.onChatSeen=async()=>{await loadX();const nb=document.querySelectorAll('#nav button')[3];if(nb)nb.textContent='Chat'+(unreadA()?' ('+unreadA()+')':'')};
setInterval(async()=>{if(!sb||document.hidden||!D.users.length)return;await loadX();const nb=document.querySelectorAll('#nav button')[3];if(nb)nb.textContent='Chat'+(unreadA()?' ('+unreadA()+')':'');if(tab==='msgs'&&!TH)draw()},15000);
async function clearChat(u){if(!await uiConfirm(u?'Delete this chat?':'Delete ALL chats?','This cannot be undone.','Delete',true))return;
 const{error}=await sb.rpc('admin_clear_chat',{p_user:u||null});if(error){toast(error.message);return}
 for(const bk of ['voice','chatmedia'])try{const b=sb.storage.from(bk),fl=u?[u]:((await b.list('',{limit:500})).data||[]).filter(f=>!f.id).map(f=>f.name);for(const f of fl){const{data:fs}=await b.list(f,{limit:500});if(fs&&fs.length)await b.remove(fs.map(x=>f+'/'+x.name))}}catch(e){}
 toast('Chat cleared');TH=null;await loadX();draw()}

/* ===== admin3 ===== */
/* Admin v3: Lucky Draw tab, user search + add/remove points, safer data loading. Load after admin2.js in admin.html */
let DR=[],DC={},EN={},OPEN=null,UR=[],UQ='',UO=null,UD={},NM={};
const UCOLS='id,name,email,points,credit_pkr,is_admin,is_blocked,is_deleted,block_reason,device_id,created_at,streak';
var SIB={};
function ceAgo(t){const s=Math.max(0,(Date.now()-new Date(t).getTime())/1000);if(s<60)return'just now';const m=Math.floor(s/60);if(m<60)return m+' min ago';const h=Math.floor(m/60);if(h<24)return h+(h>1?' hours':' hour')+' ago';const d=Math.floor(h/24);if(d<30)return d+(d>1?' days':' day')+' ago';const mo=Math.floor(d/30);return mo<12?mo+(mo>1?' months':' month')+' ago':Math.floor(mo/12)+' yr ago'}
async function ceSiblings(){try{const ids=[...new Set(UR.map(u=>u.device_id).filter(Boolean))];SIB={};if(!ids.length)return;const{data}=await sb.from('profiles').select('id,name,email,created_at,device_id,is_blocked,is_admin').in('device_id',ids).order('created_at',{ascending:true}).limit(400);(data||[]).forEach(x=>{(SIB[x.device_id]=SIB[x.device_id]||[]).push(x)})}catch(e){SIB={}}}
async function fetchUsers(){const s=UQ.replace(/[^\p{L}\p{N}@.\-_ ]/gu,'').trim();
 const mk=cols=>{let r=sb.from('profiles').select(cols).order('created_at',{ascending:false}).limit(s.length>=2?30:20);if(s.length>=2)r=r.or('name.ilike.%'+s+'%,email.ilike.%'+s+'%');return r};
 let{data,error}=await mk(UCOLS);if(error&&/is_deleted/.test(error.message||'')){({data,error}=await mk(UCOLS.replace('is_deleted,','')))}
 if(error){toast(error.message);return}
 UR=data||[];UR.forEach(u=>{EM[u.id]=u.email||'';NM[u.id]=u.name});await ceSiblings()}
async function fetchDetail(id){try{
 const Q=p=>Promise.resolve(p).then(r=>r||{},()=>({}));
 const[l,d,w,r,pf,sb2,tk,ms]=await Promise.all([sb.from('ledger').select('*').eq('user_id',id).order('id',{ascending:false}).limit(8),
  sb.from('deposits').select('amount_pkr,status,created_at').eq('user_id',id).order('id',{ascending:false}).limit(500),
  sb.from('withdrawals').select('amount_pkr,status,created_at').eq('user_id',id).order('id',{ascending:false}).limit(500),
  sb.from('profiles').select('id',{count:'exact',head:true}).eq('referred_by',id),
  Q(sb.from('profiles').select('*').eq('id',id).maybeSingle()),
  Q(sb.from('submissions').select('status').eq('user_id',id).limit(2000)),
  Q(sb.from('tasks').select('status').eq('owner',id).limit(500)),
  Q(sb.from('messages').select('created_at,sender').eq('user_id',id).order('id',{ascending:false}).limit(200))]);
 const sum=(a,st)=>(a.data||[]).filter(x=>x.status===st).reduce((t,x)=>t+Number(x.amount_pkr),0);
 const cnt=(a,st)=>(a.data||[]).filter(x=>x.status===st).length;
 let ref=null;const pr0=pf.data||{};if(pr0.referred_by){const q=await Q(sb.from('profiles').select('name,email').eq('id',pr0.referred_by).maybeSingle());ref=q.data||null}
 UD[id]={led:l.data||[],dep:sum(d,'approved'),wd:sum(w,'paid'),wdp:sum(w,'pending'),refs:r.count||0,
  pf:pr0,ref:ref,depN:(d.data||[]).length,depPend:cnt(d,'pending'),wdN:(w.data||[]).length,wdRej:cnt(w,'rejected'),lastWd:((w.data||[])[0]||{}).created_at||null,
  sub:{ok:cnt(sb2,'approved'),pend:cnt(sb2,'pending'),rej:cnt(sb2,'rejected'),all:(sb2.data||[]).length},
  tk:{all:(tk.data||[]).length,live:cnt(tk,'live'),rev:cnt(tk,'review')},
  msg:{n:(ms.data||[]).filter(x=>x.sender==='user').length,last:((ms.data||[])[0]||{}).created_at||null}}}catch(e){}}
async function loadX(){try{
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
 if(UO)await fetchDetail(UO)}catch(e){console.error(e)}}
async function userSearch(q){UQ=q===undefined?$('uq').value.trim():q;UO=null;await fetchUsers();draw()}
async function openU(id){if(UO===id){UO=null;draw();return}UO=id;await fetchDetail(id);draw()}
const pr=()=>+(sv('pkr_per_point').value)||0.01;
let ADJ=1;
function setAdj(d){ADJ=d;const p=$('adj_p'),m=$('adj_m');if(p)p.className=d>0?'ok':'o';if(m)m.className=d<0?'no':'o';
 const ap=document.querySelector('button[onclick^="applyAdj"]');if(ap){ap.className=d>0?'ok':'no';ap.textContent=d>0?'Apply':'Deduct now'}pv()}
function pv(){const raw=Math.abs(Math.trunc(+($('ap').value||0)))||0,e=$('apv');if(!e)return;
 e.textContent=raw?(ADJ>0?'Adds ':'Takes away ')+raw+' points = PKR '+(raw*pr()).toFixed(2):''}
async function applyAdj(id){const p=Math.abs(Math.trunc(+($('ap').value||0)))*ADJ,c=Math.abs(+($('ac').value||0))*ADJ,n=$('an').value.trim(),u=UR.find(x=>x.id===id);
 if(!isFinite(p)||!isFinite(c)||(p===0&&c===0)){toast('Enter points or credit');return}if(n.length<3){toast('Enter a reason');return}
 if(ADJ<0&&u&&(-p>u.points||-c>(+u.credit_pkr||0))){toast('The user only has '+u.points+' points and PKR '+u.credit_pkr+' credit');return}
 if(!await uiConfirm(ADJ>0?'Add to this user?':'Deduct from this user?',(ADJ>0?'➕ ':'➖ ')+'Withdrawable points: '+Math.abs(p)+(p?' (about PKR '+(Math.abs(p)*pr()).toFixed(2)+')':'')+'\n🧾 Task credit: PKR '+Math.abs(c)+'\nReason: '+n,ADJ>0?'Apply':'Deduct',ADJ<0))return;
 await rpc('admin_adjust',{p_user:id,p_points:p,p_pkr:c,p_note:n},ADJ>0?'Points added':'Points deducted')}
function ceFull(u,d){
 const P0=Object.assign({},u,d.pf||{}),dt=x=>x?new Date(x).toLocaleString([],{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}):'—';
 const R=(k,v)=>v===undefined||v===null||v===''?'':`<div class="fdr"><span>${k}</span><b>${v}</b></div>`;
 const sec=(ic,t,rows)=>rows.replace(/\s/g,'')?`<div class="fds"><div class="fdt"><span>${ic}</span>${t}</div>${rows}</div>`:'';
 const sid=String(u.id).slice(0,8)+'…';
 return `<div class="fdw">`
 +sec('👤','Account',R('Name',esc(u.name||'—'))+R('Email',esc(u.email||'—'))+R('Member ID',sid)+R('Joined',dt(u.created_at)+' ('+ceAgo(u.created_at)+')')+R('Last seen',u.last_seen?dt(u.last_seen)+' ('+ceAgo(u.last_seen)+')':'Never')+R('Referral code',esc(P0.ref_code||P0.referral_code||''))+R('Invited by',d.ref?esc(d.ref.name||'')+' · '+esc(d.ref.email||''):(P0.referred_by?'Another member':'No one (joined directly)'))+R('Welcome bonus',P0.welcome_claimed===undefined?'':(P0.welcome_claimed?'Claimed':'Not claimed'))+R('Phone / device',P0.device_id?esc(String(P0.device_id).slice(0,10))+'…':'')+R('Streak',(u.streak||0)+' days'))
 +sec('💰','Money',R('Points (withdrawable)','<b>'+u.points+'</b> ≈ PKR '+(u.points*pr()).toFixed(2))+R('Task credit','PKR '+u.credit_pkr)+R('Total deposited','PKR '+d.dep+' ('+d.depN+(d.depN===1?' request':' requests')+(d.depPend?', '+d.depPend+' waiting':'')+')')+R('Total paid out','PKR '+d.wd)+R('Waiting for payment','PKR '+d.wdp)+R('Withdraw requests',d.wdN+(d.wdRej?' ('+d.wdRej+' rejected)':''))+R('Last withdrawal',d.lastWd?dt(d.lastWd):'None yet'))
 +sec('✅','Tasks done',R('Approved','<span style="color:var(--ok,#16a34a)">'+d.sub.ok+'</span>')+R('Waiting review',d.sub.pend)+R('Rejected','<span style="color:var(--bad,#dc2626)">'+d.sub.rej+'</span>')+R('All submissions',d.sub.all)+R('Approval rate',d.sub.ok+d.sub.rej>0?Math.round(d.sub.ok*100/(d.sub.ok+d.sub.rej))+'%':'—'))
 +sec('📋','Tasks created',R('Tasks added',d.tk.all)+R('Live now',d.tk.live)+R('In review',d.tk.rev))
 +sec('🤝','Friends',R('Friends invited',d.refs))
 +sec('💬','Support',R('Messages sent',d.msg.n)+R('Last message',d.msg.last?dt(d.msg.last):'None'))
 +(u.is_blocked||u.is_deleted?sec('⛔','Status',R('State',u.is_deleted?'Deleted':'Blocked')+R('Reason shown to user',esc(u.block_reason||'—'))+R('Deleted at',P0.deleted_at?dt(P0.deleted_at):'')):'')
 +`</div>`}
function detailV(u,d){return `<div style="margin-top:10px">${ceFull(u,d)}
<div class="card" style="margin-top:8px"><b>Add or deduct</b><div class="adjseg" style="display:flex;gap:8px;margin-top:10px"><button id="adj_p" class="${ADJ>0?'ok':'o'}" style="flex:1" onclick="setAdj(1)">➕ Add</button><button id="adj_m" class="${ADJ<0?'no':'o'}" style="flex:1" onclick="setAdj(-1)">➖ Deduct</button></div><div class="hlp mute">Choose Add or Deduct, then type a plain number. No minus sign needed.</div><label>💰 Withdrawable points (the user CAN withdraw these)</label><input id="ap" inputmode="numeric" placeholder="e.g. 500" oninput="pv()"><div class="mute" id="apv" style="margin-top:4px"></div><div class="mute">1 PKR = ${Math.round(1/pr())} points</div><label>🧾 Task credit in PKR (only for adding tasks, CANNOT be withdrawn)</label><input id="ac" inputmode="decimal" placeholder="e.g. 100"><label>Reason (the user will see it)</label><input id="an" maxlength="100" placeholder="e.g. Contest prize"><div style="margin-top:8px">${B(ADJ>0?'ok':'no',ADJ>0?'Apply':'Deduct now',`applyAdj('${u.id}')`)}</div></div>
<div class="mute" style="margin:8px 0 4px">Recent activity</div>${d.led.map(l=>`<div class="row mute"><span>${esc(kindA(l))}${noteA(l)?' · '+esc(noteA(l)):''}</span><span>${l.points?(l.points>0?'+':'')+l.points+' pts':''} ${Number(l.pkr)?'PKR '+l.pkr:''}</span></div>`).join('')||'<div class="mute">No activity</div>'}</div>`}
function ceSameDev(u){const g=u.device_id&&SIB[u.device_id];if(!g||g.length<2)return'';
 return `<div style="margin-top:6px"><span class="tag" style="background:rgba(224,166,58,.18);color:#b8791a;font-weight:700">📱 Shared phone · ${g.length} accounts</span></div>`}
function ceOnline(u){if(!u.last_seen)return '<span class="onl off">⚪ Offline</span>';const m=(Date.now()-new Date(u.last_seen).getTime())/60000;return m<2.5?'<span class="onl on">🟢 Online</span>':'<span class="onl off" title="Last seen '+esc(new Date(u.last_seen).toLocaleString())+'">⚪ Offline · '+esc(ceAgo(u.last_seen))+'</span>'}
function userCard(u){const d=UD[u.id],open=UO===u.id;
 return `<div class="card ucd"><div class="row" style="align-items:flex-start;gap:12px"><span class="uav" aria-hidden="true">${esc((u.name||'?').trim().charAt(0).toUpperCase())}</span><div style="flex:1;min-width:0"><b>${esc(u.name)}</b> ${ceOnline(u)} ${u.is_admin?'<span class="tag">admin</span>':''}${u.is_deleted?'<span class="tag" style="background:#6b1020;color:#fff">deleted</span>':u.is_blocked?'<span class="tag" style="background:var(--bad);color:#fff">blocked</span>':''}<div class="mute">${esc(u.email||'')} · Joined ${new Date(u.created_at).toLocaleDateString()} (${ceAgo(u.created_at)})</div>${ceSameDev(u)}</div></div><div class="uch"><span class="uc1">🪙 ${u.points} pts</span><span class="uc2">🧾 PKR ${u.credit_pkr}</span></div>
${u.is_blocked&&u.block_reason?`<div class="hlp mute" style="margin-top:6px;color:var(--bad)">Reason shown to user: ${esc(u.block_reason)}</div>`:''}${u.is_admin?'':`<div style="margin-top:8px">${B('o',open?'Hide':'Details',`openU('${u.id}')`)} ${B('o','Message',`openT('${u.id}')`)} ${B('o','📢 Notice',`ceNotice('${u.id}')`)} ${B('o','💳 Accounts',`xPay('${u.id}')`)} ${u.is_deleted?B('ok','Restore',`ceRestoreU('${u.id}')`):(u.is_blocked?B('ok','Unblock',`blk('${u.id}',false)`):B('no','Block',`blk('${u.id}',true)`))+' '+B('no','🗑 Delete',`ceDelUser('${u.id}')`)}</div>`}${open&&d&&!u.is_admin?detailV(u,d):''}</div>`}
function usersV(){return `<h1>Users${ST.users?' ('+ST.users+')':''}</h1><div class="card"><input id="uq" value="${esc(UQ)}" placeholder="Search by name or email" onkeydown="if(event.key==='Enter')userSearch()"><div style="margin-top:8px">${B('ok','Search','userSearch()')} ${UQ?B('o','Clear',"userSearch('')"):''}</div></div><div class="mute" style="margin:6px 0">${UQ?'Results':'Newest users'}</div>`+(UR.map(userCard).join('')||'<div class="mute">No users found</div>')}
function entriesV(d){const l=EN[d.id]||[],done=d.status==='drawn';
 return `<div style="margin-top:8px">${l.map(e=>`<div class="card row"><div><b>${esc(e.uname)}</b><div class="mute">${esc(e.uemail||'')}</div></div>${!done?B('ok','Winner',`pickW(${d.id},'${e.uid}')`):d.winner_id===e.uid?'<span class="tag">🏆 Winner</span>':''}</div>`).join('')||'<div class="mute">No entries yet</div>'}</div>`}
function featId(){return +(sv('featured_draw').value||0)}
function homeDraw(){const op=DR.filter(d=>d.status==='open'&&!(d.ends_at&&new Date(d.ends_at)<Date.now())),f=op.find(d=>d.id===featId());return f||op.slice().sort((x,y)=>y.prize_points-x.prize_points)[0]||null}
async function pinDraw(id){await rpc('set_setting',{p_key:'featured_draw',p_value:id},id?'This draw will show on the home screen':'Home screen now shows the biggest open prize')}
function drawsV(){
 const hd=homeDraw(),can=sv('featured_draw').key!==undefined;
 return `<h1>Lucky Draw</h1><div class="card" style="margin-bottom:10px"><b>🏠 Shown on the home screen</b><div class="mute" style="margin-top:4px">${hd?esc((IT(hd)||{n:hd.title}).n)+(featId()===hd.id?' (your choice)':' (automatic: biggest open prize)'):'No open draw right now'}</div>${can?'<div class="mute" style="margin-top:6px">Tap ⭐ on any open draw below to show that one on the home screen.</div>':'<div class="mute" style="margin-top:6px;color:#e0475b">To choose the draw yourself, run SQL section 23 once (new_sections file), then reload this page.</div>'}</div><div class="card"><label style="margin-top:0">Prize name (shown to users)</label><input id="dt" placeholder="Weekend lucky draw"><label>Prize type</label><select id="dk" onchange="drKind()"><option value="pts">💰 Money prize (points)</option><option value="item">🎁 Item prize (phone, voucher... no points)</option></select><label>Prize picture (optional, any shape; you crop it on the next screen)</label><input id="di" type="file" accept="image/*" onchange="cePickCrop(this,'__drImg','dpv')"><div id="dpv"></div><div id="dpw"><label>Prize (points)</label><input id="dp" inputmode="numeric" placeholder="5000"></div><div id="dpn" class="mute" style="display:none;margin-top:6px">Item prize: the winner gets no points. You hand over the item yourself.</div><label>Entry cost (points, 0 = free)</label><input id="dc" inputmode="numeric" value="0"><label>Entries close at (optional)</label><input id="de" type="datetime-local"><div style="margin-top:10px">${B('ok','Create draw','createDraw()')}</div></div>`
 +(DR.map(d=>{const st=d.status==='drawn'?'Winner: '+nm(d.winner_id):d.status==='closed'?'Entries closed':'Open';const it=IT(d);
  return `<div class="card"><div class="row"><span class="gr" style="gap:8px">${it&&it.img?`<img src="${esc(it.img)}" alt="" onerror="this.style.display='none'" style="width:32px;height:32px;border-radius:9px;object-fit:contain;background:var(--soft);border:1px solid var(--gold)">`:''}<b>${esc(it?it.n:d.title)}</b></span><span class="tag">${st}</span></div><div class="mute">${d.prize_points>0?'Prize '+d.prize_points+' pts':'🎁 Item prize'} · Entry ${d.entry_cost} pts · ${DC[d.id]||0} joined${d.ends_at?' · closes '+new Date(d.ends_at).toLocaleString():''}</div><div class="row" style="margin-top:8px">${d.status==='open'&&can?(hd&&hd.id===d.id&&featId()===d.id?B('o','⭐ On home · stop','pinDraw(0)'):B('o','⭐ Show on home','pinDraw('+d.id+')')):''}${B('o',OPEN===d.id?'Hide entries':'Entries','showEntries('+d.id+')')}${d.status==='open'?B('o','Close entries','closeDraw('+d.id+')'):''}${d.status!=='drawn'?B('no','Cancel','cancelDraw('+d.id+')'):''}</div>${OPEN===d.id?entriesV(d):''}</div>`}).join('')||'<div class="mute" style="margin-top:10px">No draws yet</div>')}
function drKind(){const it=$('dk').value==='item';$('dpw').style.display=it?'none':'block';$('dpn').style.display=it?'block':'none'}
async function createDraw(){const it=$('dk')&&$('dk').value==='item',t=$('dt').value.trim(),p=it?0:+$('dp').value,c=+($('dc').value||0),e=$('de').value,f=$('di')&&$('di').files[0];
 if(t.length<3){toast('Enter a title');return}if(!it&&!(p>0)){toast('Enter the prize points');return}
 let title=t;
 if(f){const cr=window.__drImg||{blob:await shrink(f,960,.85),ext:'jpg'},{data:{session}}=await sb.auth.getSession(),path=session.user.id+'/'+Date.now()+'.'+cr.ext,up=await sb.storage.from('logos').upload(path,cr.blob,{contentType:cr.ext==='png'?'image/png':'image/jpeg'});if(up.error){toast(upMsg(up.error));return}title=t+' | '+path}
 if(!await uiConfirm('Create this draw?',(it?'🎁 Item prize: ':'💰 Prize: ')+t+(it?'':'\n'+p+' points')+'\nEntry: '+(c>0?c+' pts':'free'),'Create'))return;
 await rpc('admin_create_draw',{p_title:title,p_prize:p,p_cost:c,p_ends:e?new Date(e).toISOString():null},'Draw created');window.__drImg=null;$('di').value='';if($('dpv'))$('dpv').innerHTML='';if($('dt'))$('dt').value=''}
async function showEntries(id){if(OPEN===id){OPEN=null;draw();return}
 const{data,error}=await sb.rpc('admin_draw_entries',{p_draw:id});if(error){toast(error.message);return}EN[id]=data||[];OPEN=id;draw()}
async function closeDraw(id){await rpc('admin_close_draw',{p_id:id},'Entries closed')}
async function cancelDraw(id){if(!await uiConfirm('Cancel this draw?','Entry points will be refunded to everyone.','Cancel draw',true))return;await rpc('admin_cancel_draw',{p_id:id},'Draw cancelled')}
async function pickW(id,uid){const d=DR.find(x=>x.id===id),e=(EN[id]||[]).find(x=>x.uid===uid);if(!d)return;
 if(!await uiConfirm('Confirm winner?','Give '+d.prize_points+' points to '+(e?e.uname:'this user')+'?','Send prize'))return;
 await rpc('admin_pick_winner',{p_draw:id,p_user:uid},'Winner selected, points sent')}

/* ---- VIP dashboard tiles + settings grouped like the app (Wallet, Tasks, Referral...) ---- */
function statsHtml(){const r=+((D.st.find(x=>x.key==='pkr_per_point')||{}).value||0.01),s=ST||{},owed=Math.round((s.points||0)*r),sur=Math.round((s.dep_total||0)-(s.paid_total||0)-(s.credit||0)-owed);
 const t=(i,v,l)=>`<div class="stl"><span>${i} ${l}</span><b>${v}</b></div>`;
 return `<div class="hd" style="margin-top:28px">Dashboard</div><div class="sg">${t('👥',s.users||0,'Users')}${t('✅',s.done_today||0,'Approved today')}${t('📥','PKR '+FN(s.dep_total||0),'Deposited')}${t('📤','PKR '+FN(s.paid_total||0),'Paid out')}${t('🪙','PKR '+FN(owed),'Owed (points)')}${t('🧾','PKR '+FN(Math.round(s.credit||0)),'Owed (task credit)')}${t('⏳','PKR '+FN(s.pend_dep||0),'Deposits waiting')}${t('💸','PKR '+FN(s.pend_wd||0),'Withdrawals waiting')}<div class="stl w2 ${sur<0?'bad':'good'}"><span>${sur<0?'⚠️ More is owed than deposited':'🏦 Balance after paying everyone'}</span><b>PKR ${FN(sur)}</b></div></div>${s.blocked?`<div class="mute" style="margin-top:6px">Blocked users: ${s.blocked}</div>`:''}`}
let SO={};
function grp(k,ic,cl,title,sub,body){const o=SO[k]===undefined?false:SO[k];
 return `<details class="grp" ${o?'open':''} ontoggle="SO['${k}']=this.open"><summary><span class="ic ${cl}">${ic}</span><div><div class="sec">${title}</div><div class="mute hlp">${sub}</div></div></summary><div class="gb">${body}</div></details>`}
const NUMH={"daily_bonus7": "ہر لگاتار ساتویں دن ممبر کو یہ پوائنٹس ملتے ہیں۔ پہلے چھ دن ڈیلی بونس والے پوائنٹس ملتے ہیں۔ آپ جتنے چاہیں رکھ سکتے ہیں۔", "review_auto_days": "ٹاسک کا مالک ثبوت کتنے دن میں چیک کرے۔ اتنے دن بعد مالک چیک نہیں کر سکتا، ایڈمن چیک کرتا ہے اور آپ کو اطلاع ملتی ہے۔ 0 کا مطلب کوئی حد نہیں۔", "pkr_per_point": "ایک پوائنٹ کی روپوں میں قیمت۔ اسے بدلنے سے ایپ میں ہر جگہ پوائنٹ اور روپے کا حساب بدل جاتا ہے۔", "usd_to_pkr": "ایک ڈالر کے کتنے روپے۔ منافع کی رپورٹ اور ڈالر میں ادائیگی کرنے والے آفرز کا حساب اسی سے ہوتا ہے۔", "offer_user_share": "آفر والی کمپنی ڈالر دے تو اس میں سے ممبر کو کتنا حصہ ملے۔ 0.5 کا مطلب آدھا (50 فیصد)۔", "fee_percent": "ممبرز کے بنائے ہوئے ٹاسک پر پلیٹ فارم کی فیس کتنے فیصد کٹے۔", "min_withdraw_points": "ودڈرا کرنے کے لیے ممبر کے پاس کم از کم کتنے پوائنٹ ہونے چاہییں۔", "dep_need_shot": "ڈپازٹ میں اسکرین شاٹ لازمی ہے یا نہیں۔ 1 = لازمی، 0 = اختیاری۔", "dep_max_pending": "ایک ممبر کی ایک وقت میں زیادہ سے زیادہ کتنی ڈپازٹ درخواستیں انتظار میں رہ سکتی ہیں۔", "dep_max_amount": "ایک بار میں زیادہ سے زیادہ کتنے روپے کا ڈپازٹ ہو سکتا ہے۔", "wd_max_pending": "ایک ممبر کی ایک وقت میں زیادہ سے زیادہ کتنی ودڈرا درخواستیں انتظار میں رہ سکتی ہیں۔", "wd_max_accounts": "ایک ممبر زیادہ سے زیادہ کتنے ودڈرا اکاؤنٹ محفوظ کر سکتا ہے۔ جتنا چاہیں رکھیں۔", "min_deposit": "کم از کم کتنے روپے کا ڈپازٹ ہو سکتا ہے۔", "daily_bonus": "ڈیلی بونس پر ممبر کو کتنے پوائنٹ ملیں۔", "referral_percent": "دوست جو کمائے اس کا کتنے فیصد دعوت دینے والے کو کمیشن ملے۔", "referral_first_bonus": "جب دوست شرط پوری کر لے تو دعوت دینے والے کو یکمشت کتنے پوائنٹ ملیں۔", "referral_min_tasks": "بونس ملنے سے پہلے دوست کو کتنے ٹاسک مکمل کرنے ہوں گے۔", "min_task_price": "ممبر اپنا ٹاسک بنائے تو فی ٹاسک کم از کم کتنے روپے انعام رکھ سکتا ہے۔", "min_task_slots": "ممبر کے بنائے ٹاسک میں کم از کم کتنے لوگ ہونے چاہییں۔", "wd_max_per_day": "ایک ممبر دن میں زیادہ سے زیادہ کتنی ودڈرا درخواستیں دے سکتا ہے۔ 0 = کوئی حد نہیں۔", "wd_max_pkr_day": "ایک ممبر دن میں کل کتنے روپے نکلوا سکتا ہے۔ 0 = کوئی حد نہیں۔", "reg_bonus_pts": "نیا ممبر ویلکم پاپ اپ میں \"Claim\" دبائے تو کتنے پوائنٹ ملیں۔"};
const numC=k=>`<div class="card"><label for="s_${k}" style="margin-top:0">${NUM[k]}</label>${NUMH[k]?`<div class="mute hlp" dir="rtl" style="font:500 13px/1.9 'Noto Naskh Arabic',serif;margin:2px 0 8px">${NUMH[k]}</div>`:''}<div class="row" style="flex-wrap:nowrap"><input id="s_${k}" inputmode="decimal" value="${esc(sv(k).value)}">${B('ok','Save',`saveS('${k}')`)}</div></div>`;
function settingsV(){return `<h1>Settings</h1>`
 +grp('wallet','👛','c0','Wallet &amp; withdrawals','Point value, dollar rate, offer share, minimum withdrawal and deposit',['pkr_per_point','usd_to_pkr','offer_user_share','min_withdraw_points','min_deposit','dep_need_shot','dep_max_pending','dep_max_amount','wd_max_per_day','wd_max_pending','wd_max_accounts','wd_max_pkr_day'].map(numC).join(''))
 +grp('tasks','📋','c1','Tasks','Fee taken from tasks that users create',['fee_percent','min_task_price','min_task_slots','review_auto_days'].map(numC).join(''))
 +grp('referral','🤝','c2','Referral','Commission and first-task bonus for inviting friends',['referral_percent','referral_first_bonus'].map(numC).join(''))
 +grp('bonus','🎁','c3','Daily bonus','Points users get for the daily claim',numC('daily_bonus')+numC('daily_bonus7'))
 +grp('pay','💳','c0','Deposit methods','JazzCash, Easypaisa and any bank you choose',payCards())
 +grp('wdm','💸','c0','Withdrawal methods','Where members can receive their money',window.wdmCard?wdmCard():'')
 +grp('gv','🎬','c1','Guide videos','Show a Guide videos button to users',gvCards())
 +grp('news','📢','c1','Announcement &amp; support','Home announcement and support hours',announceCard()+ceFoldCard('sh','⏰','Support hours','Shown to members on the help page. Open it to change.',()=>`<input id="s_sh" value="${esc(sv('support_hours').text_value||'')}" placeholder="Daily 6 PM to 10 PM"><div style="margin-top:8px">${B('ok','Save','saveSH()')}</div>`))
}
const _d3=draw;
/* Extra tabs live outside the base tab list. A module adds one with addTab(id,label,viewFn[,afterFn]).
   (Draw is registered here; the Report tab is registered by admin-extras.js.) */
const XTABS=[];
function addTab(id,label,view,after){XTABS.push({id,label,view,after})}
draw=function(){const cur=XTABS.find(x=>x.id===tab);if(cur)tab='inbox';_d3();if(cur){tab=cur.id;$('app').innerHTML=cur.view()}
 const n=$('nav');if(n){if(cur)n.querySelectorAll('button.on').forEach(b=>b.classList.remove('on'));
  XTABS.forEach(x=>n.insertAdjacentHTML('beforeend',`<button class="${cur&&cur.id===x.id?'on':''}" onclick="tab='${x.id}';draw();scrollTo(0,0)">${x.label}</button>`));
  if(cur&&cur.after)cur.after()}};
addTab('draws','Draw',()=>drawsV());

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
 st.textContent='nav button{position:relative}.nbg{position:absolute;top:-2px;right:max(0px,calc(50% - 26px));z-index:2;display:flex;align-items:center;justify-content:center;box-sizing:border-box;min-width:20px;height:20px;padding:0 5px;border-radius:10px;background:#e0475b;color:#fff;font-weight:800;font-size:12px;line-height:1;font-style:normal;font-family:system-ui,-apple-system,Roboto,sans-serif;box-shadow:0 0 0 2px var(--card)}nav{overflow:visible}';
 document.head.appendChild(st);
 let prev=-1;const _d4=draw;
 draw=function(){_d4();const nav=document.getElementById('nav');if(!nav)return;let total=0;
  nav.querySelectorAll('button').forEach(b=>{const m=b.textContent.match(/\((\d+)\)/);
   if(m){total+=+m[1];b.innerHTML=b.innerHTML.replace(/\s*\(\d+\)/,'');b.insertAdjacentHTML('beforeend','<i class="nbg">'+m[1]+'</i>')}});
  document.title=(total?'('+total+') ':'')+'CrownEarn Admin';
  if(prev>=0&&total>prev&&typeof toast==='function')toast('🔔 New activity: '+(total-prev)+' new');
  prev=total};
})();

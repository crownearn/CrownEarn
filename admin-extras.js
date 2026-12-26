/* =====================================================================
   CrownEarn admin - extras module (loaded after admin.js)
   1) Report tab: growth, money in / out, offerwall income, estimated profit
   2) Offerwall partners card in Settings (feeds the Offers page of the app)
   3) CSV downloads: pending withdrawals (for paying in one go) and daily report
   Needs SQL section 20 and 21 in security_fixes.sql.
   Uses helpers from admin.js: $, esc, B, grp, SO, toast, uiConfirm, sb, tab, draw, addTab.
   ===================================================================== */

/* ---------- small helpers ---------- */
function xNum(n){return Number(n||0).toLocaleString('en-US',{maximumFractionDigits:0})}
function xDay(s){const d=new Date(s+'T00:00:00');return d.toLocaleDateString('en-GB',{day:'numeric',month:'short'})}
function xCsvCell(v){let s=String(v==null?'':v);if(/^[=+\-@\t\r]/.test(s))s="'"+s;return /[",\n\r]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s}
function xDownload(name,rows){
  const csv='\ufeff'+rows.map(r=>r.map(xCsvCell).join(',')).join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download=name;
  document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
function xRoleBlock(){
  if(window.ROLE==='viewer'){toast('View only: this role cannot change anything');return true}
  if(window.ROLE==='manager'){toast('Only the owner can do this');return true}
  return false}

/* ---------- 1) Report tab ---------- */
var RPT=null,RPTD=30;
async function rptLoad(d){
  if(d)RPTD=d;
  try{const r=await sb.rpc('admin_report',{p_days:RPTD});RPT=r.error?{error:r.error.message}:r.data}
  catch(e){RPT={error:'Network error. Try again'}}
  if(tab==='report')draw()}
function rptDays(d){RPT=null;rptLoad(d);draw()}

/* bar chart as inline SVG. series = [{name,color,key}] ; one cluster per day */
function rptChart(days,series,label,money){
  const W=340,H=130,L=34,B2=18,T=8,w=W-L-4,h=H-B2-T,n=days.length||1;
  const max=Math.max(1,...days.flatMap(d=>series.map(s=>+d[s.key]||0)));
  const step=Math.ceil(max/4/(max>1000?500:max>100?50:1))*(max>1000?500:max>100?50:1)||1,top=step*4;
  const cw=w/n,bw=Math.max(1.2,Math.min(14,(cw-1.5)/series.length));
  let g='';for(let i=0;i<=4;i++){const y=T+h-(h*i/4);g+=`<line x1="${L}" x2="${W-4}" y1="${y}" y2="${y}" stroke="currentColor" opacity=".13"/><text x="${L-4}" y="${y+3}" text-anchor="end" font-size="8" fill="currentColor" opacity=".7">${money?xNum(step*i):step*i}</text>`}
  const bars=days.map((d,i)=>series.map((s,k)=>{const v=+d[s.key]||0,bh=Math.max(v>0?1.5:0,h*v/top),x=L+i*cw+(cw-bw*series.length)/2+k*bw;
    return `<rect x="${x.toFixed(1)}" y="${(T+h-bh).toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="1.5" fill="${s.color}"><title>${xDay(d.day)}: ${s.name} ${money?'PKR ':''}${xNum(v)}</title></rect>`}).join('')).join('');
  const every=Math.ceil(n/6),ticks=days.map((d,i)=>i%every===0?`<text x="${(L+i*cw+cw/2).toFixed(1)}" y="${H-4}" text-anchor="middle" font-size="8" fill="currentColor" opacity=".7">${xDay(d.day)}</text>`:'').join('');
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${esc(label)}" style="display:block;color:var(--ink,#fff)">${g}${bars}${ticks}</svg>`}

function rptView(){
  if(RPT===null){rptLoad();return `<h1>Report</h1><div class="card mute">Loading the report…</div>`}
  if(RPT.error){const miss=/function|schema cache|permission|staff/i.test(RPT.error);
    return `<h1>Report</h1><div class="card">Could not load the report.<div class="mute">${esc(RPT.error)}</div>${miss?'<div class="mute" style="margin-top:6px">Open Supabase &gt; SQL Editor, paste the whole latest security_fixes.sql and press Run, then open this tab again.</div>':''}<div class="row" style="justify-content:flex-start;margin-top:8px">${B('o','Try again','rptDays(RPTD)')}</div></div>`}
  const t=RPT.totals||{},days=RPT.days||[],usd=+t.usd_to_pkr||280,offerPkr=Math.round((+t.offer_usd||0)*usd);
  const sum=k=>days.reduce((a,d)=>a+(+d[k]||0),0);
  const card=(lab,val,sub,cls)=>`<div class="card"><span class="mute">${lab}</span><div style="font-size:21px;font-weight:800;margin-top:2px" ${cls?'class="'+cls+'"':''}>${val}</div>${sub?`<div class="mute" style="font-size:12px">${sub}</div>`:''}</div>`;
  const prof=+t.profit||0;
  const rng=[7,30,90].map(d=>B(RPTD===d?'ok':'o',d+' days','rptDays('+d+')')).join('');
  const ins=sum('deposits')+Math.round(sum('offer_usd')*usd),outs=sum('withdrawals');
  return `<h1>Report</h1>
<div class="card hlp"><div>Money in is approved deposits plus offerwall income. Money out is paid withdrawals. Estimated profit also subtracts what members could still withdraw today, so it is the safe number.</div><div class="hlp mute" dir="rtl" style="text-align:right;margin-top:6px">آمدن میں منظور شدہ ڈپازٹ اور آفر وال کی کمائی شامل ہے۔ خرچ وہ ہے جو ودڈرا میں ادا ہو چکا۔ اندازاً منافع میں وہ رقم بھی کٹتی ہے جو ممبر آج نکال سکتے ہیں، اس لیے یہ محفوظ اندازہ ہے۔</div></div>
<div class="row" style="justify-content:flex-start;gap:8px;margin:8px 0">${rng}</div>
<div class="grid2" style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px">
${card('Members',xNum(t.users),'+'+xNum(t.new_users)+' in '+RPT.span+' days')}
${card('Estimated profit','PKR '+xNum(prof),'after what members can still withdraw',prof<0?'no':'ok')}
${card('Deposits (all time)','PKR '+xNum(t.deposits))}
${card('Offerwall income','PKR '+xNum(offerPkr),'USD '+(+t.offer_usd||0).toFixed(2)+' at '+usd+' per USD')}
${card('Paid out','PKR '+xNum(t.paid_out),'waiting: PKR '+xNum(t.pending_out))}
${card('Members can withdraw','PKR '+xNum(t.owed),'all balances together')}
</div>
<div class="sec">New members per day</div><div class="card">${rptChart(days,[{name:'New members',color:'var(--cy,#5b8dff)',key:'signups'}],'New members per day',false)}<div class="mute" style="font-size:12px">${xNum(sum('signups'))} new in the last ${RPT.span} days · most active day ${xNum(Math.max(0,...days.map(d=>+d.active||0)))} members</div></div>
<div class="sec">Money in and out per day (PKR)</div><div class="card">${rptChart(days,[{name:'Deposits',color:'var(--gold,#f3c969)',key:'deposits'},{name:'Withdrawals paid',color:'#e0304a',key:'withdrawals'}],'Deposits and paid withdrawals per day',true)}<div class="mute" style="font-size:12px"><span style="color:var(--gold,#f3c969)">■</span> Deposits &nbsp; <span style="color:#e0304a">■</span> Withdrawals paid &nbsp;· in the last ${RPT.span} days: in PKR ${xNum(ins)}, out PKR ${xNum(outs)}</div></div>
<div class="sec">Download</div><div class="card"><div class="mute" style="margin-bottom:8px">Open the CSV in Excel or Google Sheets. The withdrawals file lists everyone waiting for a payment so you can pay in one go.</div><div class="row" style="justify-content:flex-start;gap:8px">${B('o','Download withdrawals CSV','rptWdCsv()')}${B('o','Download daily report CSV','rptDayCsv()')}${B('g','Download report as picture','rptPng()')}</div></div>`}

function rptDayCsv(){
  if(!RPT||!RPT.days)return;
  xDownload('crownearn-daily-report.csv',[['Date','New members','Deposits PKR','Withdrawals paid PKR','Offerwall income USD','Active members']].concat(RPT.days.map(d=>[d.day,d.signups,d.deposits,d.withdrawals,d.offer_usd,d.active])));
  toast('Daily report downloaded')}

/* Report as a picture (PNG): cards and two charts drawn on a canvas, white background, ready to share */
function rptPng(){
 if(!RPT||!RPT.days){toast('Report is not loaded yet');return}
 const t=RPT.totals||{},days=RPT.days||[],usd=+t.usd_to_pkr||280,offerPkr=Math.round((+t.offer_usd||0)*usd);
 const W=1080,pad=48,cv=document.createElement('canvas'),H=1500;cv.width=W;cv.height=H;const c=cv.getContext('2d');
 c.fillStyle='#ffffff';c.fillRect(0,0,W,H);
 c.fillStyle='#0f1b33';c.font='800 44px system-ui,sans-serif';c.fillText('CrownEarn report',pad,84);
 c.fillStyle='#6b7a99';c.font='500 24px system-ui,sans-serif';c.fillText('Last '+RPT.span+' days · '+new Date().toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}),pad,122);
 const cards=[['Members',xNum(t.users),'+'+xNum(t.new_users)+' new'],['Estimated profit','PKR '+xNum(t.profit),'after member balances'],['Deposits (all time)','PKR '+xNum(t.deposits),''],['Offerwall income','PKR '+xNum(offerPkr),'USD '+(+t.offer_usd||0).toFixed(2)],['Paid out','PKR '+xNum(t.paid_out),'waiting PKR '+xNum(t.pending_out)],['Members can withdraw','PKR '+xNum(t.owed),'all balances']];
 const cw=(W-pad*2-40)/3,ch=150;
 cards.forEach((k,i)=>{const x=pad+(i%3)*(cw+20),y=156+Math.floor(i/3)*(ch+20);c.fillStyle='#f3f6fb';c.beginPath();c.roundRect?c.roundRect(x,y,cw,ch,20):c.rect(x,y,cw,ch);c.fill();
  c.fillStyle='#6b7a99';c.font='500 22px system-ui,sans-serif';c.fillText(k[0],x+20,y+38);c.fillStyle=(i===1&&(+t.profit||0)<0)?'#c0263f':'#0f1b33';c.font='800 34px system-ui,sans-serif';c.fillText(k[1],x+20,y+84);c.fillStyle='#6b7a99';c.font='500 20px system-ui,sans-serif';c.fillText(k[2],x+20,y+120)});
 const chart=(title,y0,series)=>{c.fillStyle='#0f1b33';c.font='700 28px system-ui,sans-serif';c.fillText(title,pad,y0);
  const L=pad,T=y0+24,w=W-pad*2,h=380,n=Math.max(1,days.length),max=Math.max(1,...days.map(d=>Math.max(...series.map(s=>+d[s.key]||0))));
  c.strokeStyle='#e2e8f2';c.lineWidth=1;for(let i=0;i<=4;i++){const yy=T+h-h*i/4;c.beginPath();c.moveTo(L,yy);c.lineTo(L+w,yy);c.stroke();c.fillStyle='#6b7a99';c.font='500 18px system-ui,sans-serif';c.fillText(xNum(Math.round(max*i/4)),L+4,yy-4)}
  const cwid=w/n,bw=Math.max(2,cwid/(series.length+1));
  days.forEach((d,i)=>series.forEach((s,j)=>{const v=+d[s.key]||0,bh=h*v/max;c.fillStyle=s.color;c.fillRect(L+i*cwid+j*bw+bw/2,T+h-bh,bw*.9,bh)}));
  const ev=Math.ceil(n/6);c.fillStyle='#6b7a99';c.font='500 18px system-ui,sans-serif';days.forEach((d,i)=>{if(i%ev===0)c.fillText(xDay(d.day),L+i*cwid,T+h+26)});
  let lx=L;series.forEach(s=>{c.fillStyle=s.color;c.fillRect(lx,T+h+46,18,18);c.fillStyle='#0f1b33';c.font='500 20px system-ui,sans-serif';c.fillText(s.name,lx+26,T+h+62);lx+=c.measureText(s.name).width+70})};
 chart('New members per day',560,[{name:'New members',color:'#2563eb',key:'signups'}]);
 chart('Money in and out per day (PKR)',1060,[{name:'Deposits',color:'#d99a00',key:'deposits'},{name:'Withdrawals paid',color:'#e0304a',key:'withdrawals'}]);
 cv.toBlob(b=>{if(!b){toast('Could not make the picture');return}const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='crownearn-report.png';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);toast('Report picture downloaded')},'image/png')}
async function rptWdCsv(){
  try{
    const w=await sb.from('withdrawals').select('id,user_id,method,account_no,account_name,amount_pkr,created_at').eq('status','pending').order('id');
    if(w.error){toast(w.error.message);return}
    const rows=w.data||[];if(!rows.length){toast('No pending withdrawals');return}
    const ids=[...new Set(rows.map(r=>r.user_id))],p=await sb.from('profiles').select('id,name,email').in('id',ids);
    const pm=Object.fromEntries((p.data||[]).map(x=>[x.id,x]));
    xDownload('crownearn-pending-withdrawals.csv',[['Request','Member','Email','Method','Account number','Account name','Amount PKR','Requested']].concat(rows.map(r=>{const u=pm[r.user_id]||{};return[r.id,u.name||'',u.email||'',r.method,r.account_no,r.account_name||'',r.amount_pkr,r.created_at]})));
    toast(rows.length+' pending withdrawals downloaded')
  }catch(e){toast('Network error. Try again')}}
addTab('report','Report',rptView);

/* ---------- 2) Offerwall partners (Settings) ---------- */
var CEO=null,CEOF=null;
function ceoNew(){return{id:'',name:'',icon:'🎁',blurb:'',url_template:'https://',active:true,sort:0}}
function ceoRead(){if(!CEOF||!$('ceo_n'))return;const f=CEOF;f.name=$('ceo_n').value;f.icon=$('ceo_i').value;f.blurb=$('ceo_b').value;f.url_template=$('ceo_u').value;f.sort=$('ceo_s').value;f.active=$('ceo_a').checked}
function ceoForm(){const f=CEOF;return `<div class="card" id="ceo_form" style="border:2px solid var(--gold)"><b>${f.id?'Edit partner':'New partner'}</b>
<label>Network name</label><input id="ceo_n" maxlength="40" value="${esc(f.name)}" placeholder="e.g. CPX Research">
<div class="row" style="flex-wrap:nowrap;gap:8px"><div style="flex:1"><label>Icon</label><input id="ceo_i" maxlength="4" value="${esc(f.icon)}"></div><div style="flex:2"><label>Order (small number shows first)</label><input id="ceo_s" inputmode="numeric" value="${esc(f.sort)}"></div></div>
<label>Short line for members (optional)</label><input id="ceo_b" maxlength="120" value="${esc(f.blurb)}" placeholder="e.g. Surveys and app offers">
<label>Offerwall link (put {user} where the member id goes)</label><input id="ceo_u" dir="ltr" maxlength="600" value="${esc(f.url_template)}" placeholder="https://wall.example.com/?app=123&amp;user={user}">
<label style="display:flex;gap:8px;align-items:center;margin-top:10px"><input id="ceo_a" type="checkbox" style="width:auto" ${f.active?'checked':''}> Active (visible to members)</label>
<div class="row" style="justify-content:flex-start;margin-top:12px">${B('ok','Save partner','ceoSave()')}${B('o','Cancel','ceoCancel()')}</div></div>`}
function ceoCard(){
  const help=`<div class="card hlp"><div>Each partner is one offerwall. Members see them on the Offers page and the link is opened with their own id in place of {user}. The network sends the finished offers back to your postback address and points are added automatically.</div><div class="hlp mute" dir="rtl" style="text-align:right;margin-top:6px">ہر شراکت دار ایک آفر وال ہے۔ ممبر Offers صفحے پر انہیں دیکھتے ہیں اور لنک میں {user} کی جگہ ان کی اپنی آئی ڈی لگ جاتی ہے۔ نیٹ ورک مکمل آفرز آپ کے پوسٹ بیک ایڈریس پر واپس بھیجتا ہے اور پوائنٹس خود بخود جمع ہو جاتے ہیں۔</div></div>`;
  if(CEO===null)return help+'<div class="card mute">Loading partners…</div>';
  const list=CEO.map(n=>`<div class="card" style="${n.active?'':'opacity:.6'}"><div class="row"><b>${esc(n.icon)} ${esc(n.name)}</b><span class="tag">${n.active?'Visible':'Hidden'}</span></div><div class="mute" style="font-size:12px;word-break:break-all;margin-top:4px" dir="ltr">${esc(n.url_template)}</div><div class="row" style="justify-content:flex-start;margin-top:8px">${B('o','Edit partner','ceoEdit('+n.id+')')}${B('o',n.active?'Hide partner':'Show partner','ceoToggle('+n.id+')')}${B('no','Delete partner','ceoDel('+n.id+')')}</div></div>`).join('')||'<div class="card mute">No partners yet. Members will see "coming soon" on the Offers page.</div>';
  return help+list+(CEOF?ceoForm():`<div class="row" style="justify-content:flex-start;margin-top:8px">${B('ok','+ New partner','ceoNewForm()')}</div>`)}
async function ceoLoad(){try{const r=await sb.rpc('admin_list_offer_networks');CEO=r.error?[]:(r.data||[])}catch(e){CEO=[]}}
function ceoRedraw(){try{draw()}catch(e){}}
function ceoNewForm(){CEOF=ceoNew();ceoRedraw();setTimeout(()=>{const e=$('ceo_form');if(e)e.scrollIntoView({block:'center'})},50)}
function ceoEdit(id){const n=(CEO||[]).find(x=>x.id==id);if(!n)return;CEOF={id:n.id,name:n.name,icon:n.icon||'🎁',blurb:n.blurb||'',url_template:n.url_template,active:!!n.active,sort:n.sort||0};ceoRedraw();setTimeout(()=>{const e=$('ceo_form');if(e)e.scrollIntoView({block:'center'})},50)}
function ceoCancel(){CEOF=null;ceoRedraw()}
async function ceoPost(body,okMsg){
  if(xRoleBlock())return false;
  try{const{error}=await sb.rpc('admin_save_offer_network',{p:body});if(error){toast(error.message);return false}}catch(e){toast('Network error. Try again');return false}
  toast(okMsg);await ceoLoad();ceoRedraw();return true}
async function ceoSave(){
  ceoRead();const f=CEOF,u=String(f.url_template).trim();
  if(f.name.trim().length<2){toast('Enter the network name');return}
  if(!/^https:\/\/\S+$/i.test(u)){toast('The link must start with https:// and have no spaces');return}
  if(!/\{(user|uid)\}/.test(u)){toast('The link must contain {user} where the member id goes');return}
  const ok=await ceoPost({id:f.id||null,name:f.name.trim(),icon:f.icon.trim()||'🎁',blurb:f.blurb.trim(),url_template:u,active:f.active,sort:Math.floor(+f.sort)||0},'Partner saved');
  if(ok)CEOF=null}
async function ceoToggle(id){const n=(CEO||[]).find(x=>x.id==id);if(!n)return;
  await ceoPost({id:n.id,name:n.name,icon:n.icon,blurb:n.blurb,url_template:n.url_template,active:!n.active,sort:n.sort},n.active?'Hidden from members':'Visible to members')}
async function ceoDel(id){const n=(CEO||[]).find(x=>x.id==id);if(!n)return;if(xRoleBlock())return;
  if(!await uiConfirm('Delete this partner?','"'+n.name+'" will disappear from the Offers page. Points already paid stay.','Delete',true))return;
  try{const{error}=await sb.rpc('admin_delete_offer_network',{p_id:id});if(error){toast(error.message);return}}catch(e){toast('Network error. Try again');return}
  toast('Partner deleted');await ceoLoad();ceoRedraw()}
if(SO.offers===undefined)SO.offers=false;
{const _svO=settingsV;settingsV=function(){const h=_svO();if(CEO===null)ceoLoad().then(()=>{if(tab==='settings')ceoRedraw()});
  const g=grp('offers','🎁','c2','Offerwall partners','Links shown on the Offers page of the app',ceoCard());const m='<div class="card"><button class="o" onclick="sb.auth.signOut()';return h.includes(m)?h.replace(m,g+m):h+g}}

/* ---------- 3) Two-step login card (Settings). The check itself is ceMfaGate() in admin.js and mfa_ok() in SQL section 22 ---------- */
var MFA=null;
async function mfaLoad(){
  let verified=[];try{const f=await sb.auth.mfa.listFactors();verified=((f.data&&f.data.totp)||[]).filter(x=>x.status==='verified');MFA=Object.assign({enroll:null},MFA,{verified,err:f.error?f.error.message:''})}
  catch(e){MFA=Object.assign({enroll:null},MFA,{verified:[],err:'Could not check'})}}
function mfaCard(){
  const help=`<div class="card hlp"><div>Two-step login asks for a 6-digit code from an authenticator app (Google Authenticator, Microsoft Authenticator, Authy) after the password. Even if someone steals your password they cannot open the panel or call its functions. Keep your phone safe: if you lose the app you need the recovery steps in docs/SECURITY.md.</div><div class="hlp mute" dir="rtl" style="text-align:right;margin-top:6px">ٹو اسٹیپ لاگ اِن پاس ورڈ کے بعد آتھنٹیکیٹر ایپ (گوگل آتھنٹیکیٹر وغیرہ) کا 6 ہندسوں کا کوڈ مانگتا ہے۔ پاس ورڈ چوری بھی ہو جائے تو کوئی پینل نہیں کھول سکتا۔ فون سنبھال کر رکھیں، ایپ کھو جائے تو بحالی کے مراحل گائیڈ میں ہیں۔</div></div>`;
  if(MFA===null)return help+'<div class="card mute">Checking…</div>';
  if(MFA.err&&!MFA.verified.length&&!MFA.enroll)return help+`<div class="card">Two-step login is not available yet.<div class="mute">${esc(MFA.err)}</div><div class="mute" style="margin-top:6px">Supabase &gt; Authentication &gt; Sign In / Providers &gt; Multi-Factor: turn on TOTP, then reopen this page.</div></div>`;
  if(MFA.enroll){const e=MFA.enroll;return help+`<div class="card" style="border:2px solid var(--gold);text-align:center"><b>Step 1: scan this picture</b><div class="mute">Open the authenticator app, add an account, scan.</div><img alt="QR code" src="${esc(e.qr)}" style="width:190px;height:190px;background:#fff;padding:8px;border-radius:12px;margin:10px auto;display:block"><div class="mute">Cannot scan? Type this key in the app:</div><div dir="ltr" style="font-family:monospace;word-break:break-all;margin:4px 0 12px;user-select:all">${esc(e.secret)}</div><b>Step 2: type the 6-digit code it shows</b><input id="mfa_c" inputmode="numeric" autocomplete="one-time-code" maxlength="6" dir="ltr" placeholder="123456" style="text-align:center;font-size:22px;letter-spacing:.3em;margin-top:6px"><div class="row" style="justify-content:center;margin-top:10px">${B('ok','Turn on 2-step','mfaConfirm()')}${B('o','Cancel','mfaCancel()')}</div></div>`}
  if(MFA.verified.length)return help+`<div class="card"><div class="row"><b>🔐 Two-step login is ON</b><span class="tag">Protected</span></div><div class="mute" style="margin-top:4px">This account asks for a code every time you log in.</div><div class="row" style="justify-content:flex-start;margin-top:8px">${B('no','Turn off 2-step','mfaOff()')}</div></div>`;
  return help+`<div class="card"><div class="row"><b>🔓 Two-step login is OFF</b><span class="tag">Recommended</span></div><div class="mute" style="margin-top:4px">Turn it on for the owner account first.</div><div class="row" style="justify-content:flex-start;margin-top:8px">${B('ok','Set up 2-step','mfaStart()')}</div></div>`}
function mfaRedraw(){try{draw()}catch(e){}}
async function mfaStart(){
  if(window.ROLE==='viewer'){toast('View only: this role cannot change anything');return}
  try{
    const f=await sb.auth.mfa.listFactors();for(const x of ((f.data&&f.data.all)||[]))if(x.status==='unverified')await sb.auth.mfa.unenroll({factorId:x.id});
    const r=await sb.auth.mfa.enroll({factorType:'totp',friendlyName:'CrownEarn '+new Date().toISOString().slice(0,10)});
    if(r.error){toast(r.error.message);return}
    MFA=Object.assign(MFA||{},{enroll:{id:r.data.id,qr:r.data.totp.qr_code,secret:r.data.totp.secret}});mfaRedraw()
  }catch(e){toast('Network error. Try again')}}
function mfaCancel(){const e=MFA&&MFA.enroll;MFA.enroll=null;if(e)sb.auth.mfa.unenroll({factorId:e.id}).catch(()=>{});mfaRedraw()}
async function mfaConfirm(){
  const e=MFA&&MFA.enroll;if(!e)return;const code=($('mfa_c').value||'').replace(/\s/g,'');
  if(!/^\d{6}$/.test(code)){toast('Type the 6 digits');return}
  try{
    const ch=await sb.auth.mfa.challenge({factorId:e.id});if(ch.error){toast(ch.error.message);return}
    const v=await sb.auth.mfa.verify({factorId:e.id,challengeId:ch.data.id,code});if(v.error){toast('That code is not right. Try the newest code.');return}
    MFA.enroll=null;await mfaLoad();toast('Two-step login is ON');mfaRedraw()
  }catch(x){toast('Network error. Try again')}}
async function mfaOff(){
  const f=MFA&&MFA.verified&&MFA.verified[0];if(!f)return;
  if(!await uiConfirm('Turn off two-step login?','Anyone with your password will be able to open this panel again.','Turn off',true))return;
  try{const r=await sb.auth.mfa.unenroll({factorId:f.id});if(r.error){toast(r.error.message);return}}catch(e){toast('Network error. Try again');return}
  await mfaLoad();toast('Two-step login is OFF');mfaRedraw()}
if(SO.mfa===undefined)SO.mfa=false;
{const _svM=settingsV;settingsV=function(){const h=_svM();if(MFA===null)mfaLoad().then(()=>{if(tab==='settings')mfaRedraw()});
  const g=grp('mfa','🔐','c1','Two-step login','Extra code from your phone when logging in',mfaCard());const m='<div class="card"><button class="o" onclick="sb.auth.signOut()';return h.includes(m)?h.replace(m,g+m):h+g}}

/* ---------- Urdu help for the new buttons (shown only while the (i) switch is on) ---------- */
Object.assign(CE_HELP,{
 '7 days':'رپورٹ میں پچھلے 7 دن کا حساب دکھائیں۔',
 '30 days':'رپورٹ میں پچھلے 30 دن کا حساب دکھائیں۔',
 '90 days':'رپورٹ میں پچھلے 90 دن کا حساب دکھائیں۔',
 'try again':'رپورٹ دوبارہ لوڈ کریں۔',
 'download withdrawals csv':'جن ودڈرا کی ادائیگی باقی ہے ان کی فہرست ایکسل فائل میں اتاریں، تاکہ ایک ساتھ ادائیگی کر سکیں۔',
 'download report as picture':'رپورٹ کو تصویر (PNG) کی شکل میں اتاریں، واٹس ایپ پر بھیجنے کے لیے۔',
 'download daily report csv':'روزانہ کی رپورٹ (نئے ممبر، ڈپازٹ، ودڈرا، آفر وال آمدن) ایکسل فائل میں اتاریں۔',
 '+ new partner':'نیا آفر وال شراکت دار شامل کریں۔',
 'edit partner':'اس شراکت دار کا نام، لنک یا ترتیب بدلیں۔',
 'hide partner':'اس شراکت دار کو ممبرز سے چھپا دیں، مٹتا نہیں۔',
 'show partner':'اس شراکت دار کو ممبرز کو دوبارہ دکھائیں۔',
 'delete partner':'اس شراکت دار کو ہمیشہ کے لیے مٹا دیں۔ ملے ہوئے پوائنٹس نہیں کٹتے۔',
 'save partner':'شراکت دار کی معلومات محفوظ کریں۔',
 'set up 2-step':'ٹو اسٹیپ لاگ اِن شروع کریں۔ فون کی آتھنٹیکیٹر ایپ سے تصویر اسکین کرنی ہو گی۔',
 'turn on 2-step':'ایپ میں نظر آنے والا 6 ہندسوں کا کوڈ لکھ کر ٹو اسٹیپ لاگ اِن چالو کریں۔',
 'turn off 2-step':'ٹو اسٹیپ لاگ اِن بند کریں۔ اس کے بعد صرف پاس ورڈ سے پینل کھل جائے گا۔'
});

/* admin.js may already have drawn the first screen before this file ran: redraw once so the Report tab button and the partners card appear */
try{const n=document.getElementById('nav');if(n&&n.firstElementChild)draw()}catch(e){}

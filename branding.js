/* ===== names ===== */
/* CrownEarn: account name for deposits and withdrawals */
let ACC={};
/* Deposit methods: JazzCash, Easypaisa and any bank the owner added. A method without an account number is never shown. */
let DM=[];
const dmCol=n=>{let h=0;for(const c of n)h=(h*31+c.charCodeAt(0))%360;return 'hsl('+h+',55%,42%)'};
const dmIni=n=>{const w=n.replace(/[^A-Za-z0-9 ]/g,' ').trim().split(/\s+/).filter(Boolean);return ((w[0]||'?')[0]+(w[1]?w[1][0]:(w[0]||'').slice(1,2))).toUpperCase()};
const dmIcon=n=>PL[n]||`<span class="plm" style="background:${dmCol(n)}">${esc(dmIni(n))}</span>`;
function dmBtns(){return DM.map((m,i)=>`<button class="${i?'':'on'}" onclick="pick(this,()=>{M=DM[${i}].n;showAcct()})">${dmIcon(m.n)}<span>${esc(m.n)}</span></button>`).join('')}
function showAcct(){const m=DM.find(x=>x.n===M),e=$('acct');if(!e)return;e.innerHTML=m?`${L('Send money to this account','اس اکاؤنٹ میں رقم بھیجیں')}:<br><b>${esc(m.n)}</b><br>${L('Account','اکاؤنٹ')}: <b dir="ltr" id="dmnum">${esc(m.a)}</b> <button class="o" style="padding:3px 12px;font-size:12px;margin-inline-start:6px" onclick="dmCopy()">${L('Copy','کاپی')}</button>${m.h?`<br>${L('Account name','اکاؤنٹ کا نام')}: <b>${esc(m.h)}</b>`:''}`:''}
function dmCopy(){const t=($('dmnum')||{}).textContent||'';try{navigator.clipboard.writeText(t).then(()=>toast(L('Copied','کاپی ہو گیا')),()=>prompt(L('Copy:','کاپی کریں:'),t))}catch(e){prompt(L('Copy:','کاپی کریں:'),t)}}
async function openD2(){DM=[];let raw=null,S={};
 try{const{data}=await sb.from('settings').select('key,text_value').in('key',['pay_methods','pay_jazz_number','pay_jazz_name','pay_easy_number','pay_easy_name']);(data||[]).forEach(r=>{S[r.key]=r.text_value||''})}catch(e){}
 try{raw=S.pay_methods?JSON.parse(S.pay_methods):null}catch(e){raw=null}
 if(Array.isArray(raw))DM=raw.filter(x=>x&&x.n&&String(x.a||'').trim()).map(x=>({n:String(x.n),a:String(x.a).trim(),h:String(x.h||'').trim()}));
 else{[['JazzCash','jazz'],['Easypaisa','easy']].forEach(([n,k])=>{if((S['pay_'+k+'_number']||'').trim())DM.push({n,a:S['pay_'+k+'_number'].trim(),h:(S['pay_'+k+'_name']||'').trim()})})}
 M=DM.length?DM[0].n:'';
 if(!DM.length){sheet(L('Make a deposit','ڈپازٹ کریں'),L('Deposits are not available right now. Please contact support.','ابھی ڈپازٹ دستیاب نہیں۔ براہ کرم سپورٹ سے رابطہ کریں۔'),'','','');return}
 sheet(L('Make a deposit','ڈپازٹ کریں'),L('Send the money, attach the payment screenshot, and your credit is added after review.','رقم بھیجیں، ادائیگی کا اسکرین شاٹ لگائیں، جانچ کے بعد آپ کا کریڈٹ شامل ہو جائے گا۔'),`<div class="ms dm">${dmBtns()}</div><div class="sum" id="acct"></div><label>${L('Amount (PKR)','رقم (PKR)')}</label><input id="da" inputmode="numeric" placeholder="500"><label>${L('Payment screenshot','ادائیگی کا اسکرین شاٹ')}${(D.cfg.dep_need_shot??1)!==0?' *':''}</label><input id="dpf" type="file" accept="image/*" aria-label="payment screenshot"><div class="mute" style="font-size:12px;margin-top:4px">${L('Take a screenshot of the payment in your app. It must show the amount, the date and the receiver.','اپنی ایپ میں ادائیگی کا اسکرین شاٹ لیں۔ اس میں رقم، تاریخ اور وصول کرنے والا نظر آنا چاہیے۔')}</div><label>${L('Transaction ID (optional if you attach the screenshot)','ٹرانزیکشن آئی ڈی (اسکرین شاٹ ہو تو ضروری نہیں)')}</label><input id="dt" placeholder="1234567890">`,L('Send request','درخواست بھیجیں'),'reqD()');showAcct()}
let WSEL=null;
const wdOpts=()=>((window.CE&&CE.tiers)||[]).filter(x=>+x.a>0);
const wdLocked=x=>{if(!x||!(+x.t>0||+x.i>0))return false;const p=window.MYPR||{tasks:0,friends:0};return p.tasks<(+x.t||0)||p.friends<(+x.i||0)};
const wdNeed=x=>{const p=window.MYPR||{tasks:0,friends:0},a=[];if(+x.t>0)a.push(L(`finish ${x.t} approved tasks (you have ${p.tasks})`,`${x.t} منظور شدہ ٹاسک مکمل کریں (آپ کے ${p.tasks} ہیں)`));if(+x.i>0)a.push(L(`invite ${x.i} friends who complete their first tasks (you have ${p.friends})`,`${x.i} دوستوں کو بلائیں جو اپنے پہلے ٹاسک مکمل کریں (آپ کے ${p.friends} ہیں)`));return a.join(L(' and ',' اور '))};
async function wdProg(){try{const{data}=await sb.rpc('my_progress');if(data){const ch=JSON.stringify(data)!==JSON.stringify(window.MYPR);window.MYPR=data;if(ch&&document.getElementById('wdt')&&wdOpts().some(x=>x.t||x.i))openW2()}}catch(e){}}
const wdPts=x=>Math.ceil(((+x.a||0)+(+x.f||0))/rate());
function wdPick(i){const o=wdOpts()[i];if(o&&wdLocked(o)){WSEL=null;document.querySelectorAll('#wdt button').forEach(b=>b.classList.remove('on'));const e=$('wsum');if(e)e.innerHTML='🔒 '+L('This box is locked. To open it, ','یہ ڈبہ بند ہے۔ کھولنے کے لیے ')+esc(wdNeed(o))+'.';return}WSEL=i;document.querySelectorAll('#wdt button').forEach((b,j)=>b.classList.toggle('on',j===i));
 const e=$('wsum');if(e&&o){const f=+o.f||0;e.innerHTML=L('You receive','آپ کو ملے گا')+': <b>PKR '+o.a+'</b>'+(f>0?'<br>'+L('Fee','فیس')+': PKR '+f+'<br>'+L('Taken from your earnings','آپ کی کمائی سے کٹے گا')+': <b>PKR '+(+o.a+f)+'</b>':'<br>'+L('No fee','کوئی فیس نہیں'))}}
const openW2=()=>{const o=wdOpts(),A=window.WA||[];WSEL=null;
 if(!A.length){sheet(L('Add an account first','پہلے اکاؤنٹ شامل کریں'),'',`<i id="wdpage"></i><div class="sum">${L('Save the account where you want to receive money. You only do this once.','وہ اکاؤنٹ محفوظ کریں جس میں آپ رقم لینا چاہتے ہیں۔ یہ صرف ایک بار کرنا ہے۔')}</div>`,L('Add account','اکاؤنٹ شامل کریں'),'waAdd()');return}
 if(WSELA>=A.length)WSELA=0;
 const grid=o.length?`<div class="sum" style="margin-top:2px">🪙 ${P.points} ${L('points','پوائنٹس')} = <b>PKR ${rs(P.points)}</b></div><label>${L('Choose an amount','رقم منتخب کریں')}</label><div class="wdt" id="wdt">${o.map((x,i)=>{const ok=P.points>=wdPts(x),f=+x.f||0,lk=wdLocked(x);return `<button ${ok||lk?'':'disabled'} class="${lk?'wlock':''}" onclick="wdPick(${i})"><b>${lk?'🔒 ':(x.t||x.i)?'🔓 ':''}PKR ${esc(x.a)}</b><small>${f>0?L('Fee','فیس')+' '+f:L('No fee','کوئی فیس نہیں')}</small></button>`}).join('')}</div><div class="sum" id="wsum">${L('Pick an amount above','اوپر سے رقم منتخب کریں')}</div>`:'';
 sheet('Withdraw',o.length?`Your balance: <b>${P.points} pts</b> (≈ PKR ${rs(P.points)})`:`You will receive: <b>PKR ${rs(P.points)}</b>`,`<i id="wdpage"></i>`+grid+`<label>${L('Send to','کس اکاؤنٹ میں')}</label><div id="wasel">${A.map((a,i)=>waCard(a,i,i===WSELA)).join('')}</div>${A.length<(+D.cfg.wd_max_accounts||5)?`<button class="o w wdadd" onclick="waAdd()">＋ ${L('Add another account','نیا اکاؤنٹ شامل کریں')}</button>`:''}${CE.eta?'<div class="mute" style="margin-top:8px">⏱ '+esc(CE.eta)+'</div>':''}`,'Send request','confirmW()');if(o.some(x=>x.t||x.i))wdProg()};
async function confirmW(){const A=window.WA||[],ac=A[WSELA];if(!ac){toast(L('Add an account first','پہلے اکاؤنٹ شامل کریں'));return}const n=ac.no,nm=ac.name,M=ac.method,o=wdOpts();
 if(o.length){const x=o[WSEL];if(!x){toast(L('Cannot continue: choose an amount first','آگے نہیں بڑھ سکتے: پہلے رقم منتخب کریں'));return}if(wdLocked(x)){toast(L('This box is still locked','یہ ڈبہ ابھی بند ہے'));return}
  if(P.points<wdPts(x)){toast('Not enough points');return}
  const fee=+x.f||0,pts=wdPts(x);
  if(!await uiConfirm(L('Confirm withdrawal','نکلوانے کی تصدیق'),L(`You receive: PKR ${x.a}\nFee: PKR ${fee}\nPoints deducted: ${pts}\nTo: ${M} · ${n}\nName: ${nm}\n\nIf the request is rejected, your points come back.`,`آپ کو ملے گا: PKR ${x.a}\nفیس: PKR ${fee}\nکٹنے والے پوائنٹس: ${pts}\nاکاؤنٹ: ${M} · ${n}\nنام: ${nm}\n\nدرخواست رد ہوئی تو پوائنٹس واپس آ جائیں گے۔`),L('Confirm & send','تصدیق کریں اور بھیجیں')))return;
  if(window.WBUSY)return;window.WBUSY=1;let ok=false;try{ok=await rpc('request_withdraw_tier',{p_method:M,p_account:n,p_name:nm,p_amount:+x.a})}finally{window.WBUSY=0}
  if(ok){closeW();win('Request sent ✅','After review, PKR '+x.a+' will reach your '+M)}return}
 if(P.points<MINW()){toast('Minimum withdrawal is '+MINW()+' points');return}
 const v=P.points;
 if(!await uiConfirm(L('Confirm withdrawal','نکلوانے کی تصدیق'),L(`You receive: PKR ${rs(v)}\nPoints deducted: ${v}\nTo: ${M} · ${n}\nName: ${nm}\n\nIf the request is rejected, your points come back.`,`آپ کو ملے گا: PKR ${rs(v)}\nکٹنے والے پوائنٹس: ${v}\nاکاؤنٹ: ${M} · ${n}\nنام: ${nm}\n\nدرخواست رد ہوئی تو پوائنٹس واپس آ جائیں گے۔`),L('Confirm & send','تصدیق کریں اور بھیجیں')))return;
 if(window.WBUSY)return;window.WBUSY=1;let ok=false;try{ok=await rpc('request_withdraw',{p_method:M,p_account:n,p_points:v,p_name:nm})}finally{window.WBUSY=0}
 if(ok){closeW();win('Request sent ✅','After review, PKR '+rs(v)+' will reach your '+M)}}
new MutationObserver(()=>{document.querySelectorAll('[onclick="openW()"]').forEach(b=>b.setAttribute('onclick','openW2()'))}).observe(document.body,{childList:true,subtree:true});
(function w(){if(!window.LangAdd)return setTimeout(w,100);LangAdd({'Not set yet. Please contact Customer Service.':'ابھی مقرر نہیں۔ کسٹمر سروس سے رابطہ کریں۔','Send money to this account:':'اس اکاؤنٹ پر رقم بھیجیں:','Number:':'نمبر:','Account name:':'اکاؤنٹ کا نام:','Account name (the name on your account)':'اکاؤنٹ کا نام (آپ کے اکاؤنٹ پر لکھا نام)','Double-check your name and number before sending.':'بھیجنے سے پہلے اپنا نام اور نمبر دوبارہ دیکھ لیں۔','Enter your account name':'اپنے اکاؤنٹ کا نام لکھیں'})})();

/* ===== tidy ===== */
/* CrownEarn tidy-up: Profile tabs (Withdrawals, Deposits, Receipts, History) with Show more, Tasks Show more, hide announcement. Loaded by notify.js */
(function(){
if(window.Tidy)return;
const FIRST=5,STEP=10,TASKS=8;
const L=(e,u)=>{try{return localStorage.getItem('lang')==='ur'?u:e}catch(x){return e}};
const css=`.tdh{display:none}.tdm{margin:10px 0}.tp button i{font-style:normal;opacity:.8;margin-inline-start:4px;font-size:12px}.tdx{position:absolute;top:2px;right:4px;background:none;border:0;box-shadow:none;color:var(--mute);padding:2px 10px;font-size:18px}`;
document.head.insertAdjacentHTML('beforeend','<style id="tdcss">'+css+'</style>');
(function w(){if(!window.LangAdd)return setTimeout(w,60);LangAdd({'My activity':'میری سرگرمی','Withdrawals':'ودڈرا','Deposits':'ڈپازٹ','Receipts':'رسیدیں','History':'ہسٹری',
'No withdrawals yet.':'ابھی کوئی ودڈرا نہیں۔','No deposits yet.':'ابھی کوئی ڈپازٹ نہیں۔','No receipts yet.':'ابھی کوئی رسید نہیں۔','No transactions yet.':'ابھی کوئی لین دین نہیں۔'},
[[/^Show more \((\d+)\)$/,n=>`مزید دکھائیں (${n})`]])})();
const dt=d=>new Date(d).toLocaleDateString([],{day:'numeric',month:'short'});
const row=(w,x)=>`<div class="card row tx ${w==='Withdraw'?'out':'in'}"><span>${w} <b>PKR ${x.amount_pkr}</b><div class="mute" style="font-size:13px">${w==='Withdraw'&&x.points?x.points+' '+L('pts','پوائنٹس')+' · ':''}${esc(x.method)}</div><div class="mute" style="font-size:12px">${dt(x.created_at)}${w==='Withdraw'&&x.status==='paid'&&x.note?' · ID: '+esc(x.note):''}</div>${w==='Withdraw'&&window.ceWdTl?ceWdTl(x.status):''}</span>${TAG[x.status]}</div>`;
const rcpt=w=>`<div class="card rcp"><b>✅ PKR ${w.amount_pkr} paid via ${esc(w.method)}</b>${w.points?` <span class="mute">· ${w.points} ${L('pts','پوائنٹس')}</span>`:''}<div class="mute">${w.note?'Transaction ID: '+esc(w.note):'Payment sent'} · ${new Date(w.created_at).toLocaleDateString()}</div></div>`;
const led=x=>`<div class="card row tx ${(x.points<0||x.pkr<0)?'out':'in'}"><span>${KIND[x.kind]||esc(x.kind)}<div class="mute">${esc(cleanNote(x))}</div></span><b style="color:${(x.points<0||x.pkr<0)?'#e0475b':'var(--mint)'}">${x.points?(x.points>0?'+':'')+x.points+' pts':(x.pkr>0?'+':'')+'PKR '+x.pkr}${x.points?`<small class="mute" style="display:block;text-align:end;font-weight:600">≈ PKR ${pkrOf(x.points)}</small>`:''}</b></div>`;
function panel(k,items,empty,on){
 const ic={wd:'📤',dp:'📥',rc:'✅',tx:'📒'}[k]||'📂';
 (window.__tidyData=window.__tidyData||{})[k]=items;(window.__tidyEmpty=window.__tidyEmpty||{})[k]=empty;
 return `<div id="tp_${k}" ${on?'':'hidden'}>${items.slice(0,FIRST).map(h=>`<div>${h}</div>`).join('')||emptyCard(ic,empty)}${items.length>FIRST?`<button class="o w tdm" onclick="Tidy.viewAll('${k}')">${L('View all','سب دیکھیں')}</button>`:''}</div>`}
function wallet(){
 const can=P.points>=MINW(),pct=Math.min(100,P.points/MINW()*100),done=D.subs.filter(s=>s.user_id===U.id&&s.status==='approved').length,today=new Date(Date.now()+18e6).toISOString().slice(0,10),yest=new Date(Date.now()+18e6-864e5).toISOString().slice(0,10),alive=P.last_claim===today||P.last_claim===yest,st=alive?P.streak:0,lv=1+Math.floor((done*100+st*20)/200);
 const wd=D.wds.map(x=>row('Withdraw',x)),dp=D.deps.map(x=>row('Deposit',x)),rc=D.wds.filter(w=>w.status==='paid').map(rcpt),tx=D.led.map(led);
 const T=[['wd','📤','Withdrawals',wd,'No withdrawals yet.'],['dp','📥','Deposits',dp,'No deposits yet.'],['rc','✅','Receipts',rc,'No receipts yet.'],['tx','📒','History',tx,'No transactions yet.']];
 const cur=(window.__wt&&T.some(t=>t[0]===window.__wt))?window.__wt:(wd.length?'wd':rc.length?'rc':dp.length?'dp':'tx');
 return `<div class="card gr" style="margin-top:4px">${mascot(64)}<div style="flex:1"><div class="hd" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">${esc(P.name)} ${(()=>{const q=window.CE_lvNow&&CE_lvNow();return q?`<span class="mute" style="font-size:13px;font-weight:600">${L('Level','لیول')} ${q.n}</span>${q.name?` <span class="lvtagp">👑 ${esc(q.name)}</span>`:''}`:''})()}</div><div class="mute">${done} tasks done · ${D.wds.length} withdrawals</div></div></div>
<div class="wc" style="margin-top:14px"><div class="wch"><small>${L('My earnings','میری کمائی')}</small>${CE.eta?`<span class="weta" title="${L('Usual payment time','عام طور پر ادائیگی کا وقت')}"><span aria-hidden="true">⏱</span> ${esc(CE.eta)}</span>`:''}</div><div class="wcr"><div class="wcv"><div class="big ${balCls()}">${balBig()}</div><div class="bsub">${balSub()}</div></div>${balBtn()}</div><small class="wcn">${Math.round(1/rate())} ${L('points','پوائنٹس')} = PKR 1${(()=>{const pp=D.subs.filter(x=>x.user_id===U.id&&x.status==='pending').reduce((a,x)=>{const tk=D.tasks.find(y=>y.id===x.task_id);return a+(tk?tk.reward_points:0)},0);return (pp?` · ⏳ ${pp} ${L('pts waiting for approval','پوائنٹس منظوری کے انتظار میں')}`:'')})()}</small><div class="wcp"><span>${L('Progress to minimum withdrawal','کم از کم نکلوانے کی حد تک')}</span><b>${Math.round(pct)}%</b></div><div class="pb"><i style="width:${pct}%"></i></div><button class="g w" style="margin-top:12px${can?'':';opacity:.88'}" onclick="openW()">Withdraw</button>${can?'':`<div class="wcm2">${L('Earn','مزید')} ${MINW()-P.points} ${L('more points to withdraw','پوائنٹس کمائیں تو نکلوا سکیں گے')}</div>`}</div>
<div class="wpr"><div class="wbx wb1"><div class="wbh"><span class="wbi">💳</span><b class="wbt">${L('Task credit','ٹاسک کریڈٹ')}</b></div><div class="wbv" style="font-size:${String(P.credit_pkr||0).length>7?16:String(P.credit_pkr||0).length>5?20:24}px"><small>PKR</small> ${P.credit_pkr}</div><div class="wbb"><button class="wbk o" onclick="go('create')">${L('Add task','ٹاسک بنائیں')}</button><button class="wbk g" onclick="openD()">${L('Deposit','ڈپازٹ')}</button></div></div>${window.promoBox?promoBox():''}</div>
<div class="sec">${L('Withdrawals & deposits','رقم نکلوانا اور ڈپازٹ')}</div>
${(()=>{const c2=window.__wt==='dp'?'dp':window.__wt==='wd'?'wd':((wd.length||!dp.length)?'wd':'dp');return `<div class="tp tdtabs" id="tdtabs"><button class="${c2==='wd'?'on':''}" onclick="Tidy.show('wd')">${L('Withdrawals','رقم نکلوانا')} <i>${wd.length}</i></button><button class="${c2==='dp'?'on':''}" onclick="Tidy.show('dp')">${L('Deposits','ڈپازٹ')} <i>${dp.length}</i></button></div>${panel('wd',wd,'No withdrawals yet.',c2==='wd')}${panel('dp',dp,'No deposits yet.',c2==='dp')}`})()}
<div class="sec">${L('Revenue details','آمدنی کی تفصیل')}</div>
${(window.__tidyData=window.__tidyData||{},window.__tidyEmpty=window.__tidyEmpty||{},window.__tidyData.tx=tx,window.__tidyEmpty.tx='No transactions yet.','')}<div id="rvd">${tx.slice(0,6).map(h=>`<div>${h}</div>`).join('')||emptyCard('📒','No transactions yet.')}${tx.length>6?`<button class="o w tdm" onclick="Tidy.viewAll('tx')">${L('View all','سب دیکھیں')}</button>`:''}</div>
${inviteCard()}
${(P.is_admin||window.__staff)?'<a class="bt" style="display:block;text-align:center;margin-top:14px" href="admin.html">Open Admin Panel</a>':''}`}
window.walletView=wallet;
function show(k){window.__wt=k;document.querySelectorAll('[id^="tp_"]').forEach(p=>{p.hidden=p.id!=='tp_'+k});
 const b=document.querySelectorAll('#tdtabs button'),ks=['wd','dp'];b.forEach((x,i)=>x.classList.toggle('on',ks[i]===k))}
const TIDY_T={wd:'Withdrawals',dp:'Deposits',rc:'Receipts',tx:'History'},TIDY_TU={wd:'رقم نکلوانا',dp:'ڈپازٹ',rc:'رسیدیں',tx:'ہسٹری'};
function viewAll(k){
 const items=(window.__tidyData&&window.__tidyData[k])||[],empty=(window.__tidyEmpty&&window.__tidyEmpty[k])||'',ic={wd:'📤',dp:'📥',rc:'✅',tx:'📒'}[k]||'📂';
 if(document.getElementById('vall'))return;
 const d=document.createElement('div');d.id='vall';d.style.cssText='position:fixed;inset:0;z-index:40;background:var(--bg,#0a0e1d);display:flex;flex-direction:column';
 d.innerHTML=`<div style="display:flex;align-items:center;gap:10px;padding:14px 16px;padding-top:calc(14px + env(safe-area-inset-top,0px));border-bottom:1px solid var(--line);background:var(--card,#0c1530)"><button onclick="document.getElementById('vall').remove()" aria-label="Back" style="background:none;border:0;color:var(--ink);font-size:20px;padding:4px 8px;cursor:pointer">←</button><b style="font-size:18px;flex:1">${ic} ${L(TIDY_T[k]||'List',TIDY_TU[k]||'فہرست')}</b><span class="mute">${items.length}</span></div><div style="flex:1;overflow:auto;padding:12px 14px 30px">${items.map(h=>`<div>${h}</div>`).join('')||emptyCard(ic,empty)}</div>`;
 document.body.appendChild(d);
}
function moreTasks(){const app=document.getElementById('app'),h=[...app.querySelectorAll(':scope>.card.tdh')];h.slice(0,TASKS).forEach(e=>e.classList.remove('tdh'));
 const b=document.getElementById('tdt'),left=h.length-TASKS;if(!b)return;if(left>0)b.textContent='Show more ('+left+')';else b.remove()}
function tasksPager(app){const tp=app.querySelector('.tp');if(!tp||tp.dataset.tdp)return;tp.dataset.tdp='1';const cs=[];for(let e=tp.nextElementSibling;e;e=e.nextElementSibling)if(e.classList.contains('card'))cs.push(e);
 if(cs.length<=TASKS)return;cs.slice(TASKS).forEach(e=>e.classList.add('tdh'));cs[cs.length-1].insertAdjacentHTML('afterend',`<button id="tdt" class="o w tdm" onclick="Tidy.moreTasks()">Show more (${cs.length-TASKS})</button>`)}
const annTxt=c=>{const d=c.querySelector(':scope>div');return d?d.textContent.trim():''};
function annDismiss(app){const c=app.querySelector('#ann .card');if(!c||c.dataset.tdx)return;c.dataset.tdx='1';let d='';try{d=localStorage.getItem('annX')||''}catch(e){}
 if(d&&d===annTxt(c)){c.remove();return}c.style.position='relative';c.insertAdjacentHTML('afterbegin','<button class="tdx" aria-label="Hide" onclick="Tidy.hideAnn(this)">✕</button>')}
function hideAnn(b){const c=b.closest('.card');try{localStorage.setItem('annX',annTxt(c))}catch(e){}c.remove()}
/* Customer Service badge: count only NEW admin messages from the last 24 hours, and mark everything as read when the chat opens */
if(window.Chat&&!Chat.__tidy){const op=Chat.open;Chat.open=function(el,t,who,r){const x=op.apply(this,arguments);
 if(who==='user'){try{Promise.resolve(sb.rpc('mark_read',{p_user:t})).then(()=>{if(window.onChatSeen)onChatSeen()})}catch(e){}}return x};Chat.__tidy=1}
window.Tidy={show,moreTasks,hideAnn,viewAll};
let q=0;const app=document.getElementById('app');
if(app&&window.MutationObserver)new MutationObserver(()=>{if(q)return;q=1;requestAnimationFrame(()=>{q=0;if(typeof tab==='undefined')return;if(tab==='tasks')tasksPager(app);if(tab==='home')annDismiss(app)})}).observe(app,{childList:true,subtree:true});
})();

/* ===== login page additions: Urdu ===== */
(function w(){if(!window.LangAdd)return setTimeout(w,60);LangAdd({
'Confirm email':'ای میل کی تصدیق','Confirm password':'پاس ورڈ کی تصدیق','Re-enter your email':'ای میل دوبارہ لکھیں','Re-enter your password':'پاس ورڈ دوبارہ لکھیں',
'Show password':'پاس ورڈ دکھائیں','Hide password':'پاس ورڈ چھپائیں','Emails do not match':'دونوں ای میل ایک جیسی نہیں ہیں','Passwords do not match':'دونوں پاس ورڈ ایک جیسے نہیں ہیں','Enter a valid email':'درست ای میل لکھیں',
'withdrawals paid':'ودڈرا ادا ہو چکے','sent to members':'ممبرز کو بھیجے گئے','Withdraw to':'یہاں نکلوائیں',
'How are withdrawals paid?':'ودڈرا کی ادائیگی کیسے ہوتی ہے؟','Withdrawals are reviewed and paid manually to your JazzCash or Easypaisa number during support hours.':'ودڈرا کی جانچ ہوتی ہے اور سپورٹ کے اوقات میں آپ کے جاز کیش یا ایزی پیسہ نمبر پر ہاتھ سے ادائیگی کی جاتی ہے۔',
'What is the minimum withdrawal?':'کم از کم ودڈرا کتنا ہے؟','It is shown inside the app on the Wallet screen and may change.':'یہ ایپ کے اندر والٹ والی سکرین پر لکھا ہوتا ہے اور بدل بھی سکتا ہے۔',
'Can I use one number for several accounts?':'کیا ایک نمبر کئی اکاؤنٹس کے لیے استعمال ہو سکتا ہے؟','No. One JazzCash or Easypaisa number can be paid to one account only.':'نہیں۔ ایک جاز کیش یا ایزی پیسہ نمبر پر صرف ایک اکاؤنٹ کو ادائیگی ہو سکتی ہے۔',
'How do I contact support?':'سپورٹ سے رابطہ کیسے کروں؟','After you log in, tap the Customer Service button to chat with us.':'لاگ اِن کے بعد کسٹمر سروس کا بٹن دبا کر ہم سے چیٹ کریں۔'})})();

/* ===== help guide: Customer Service button shows the guide first ===== */
/* Customer Service opens the guide first; the chat opens when it is asked for (with arguments) or already shown.
   helpGate lets another module delay the opening (it waits for the contact buttons to load). */
let helpGate=null;
function openHelp(){const a=arguments,self=this;const run=()=>a.length?openHelpChat.apply(self,a):window.CE_contactHub?CE_contactHub():openHelpChat();return helpGate?helpGate(run):run()}
(function w(){if(!window.LangAdd)return setTimeout(w,60);LangAdd({'How to use CrownEarn':'کراؤن ارن کیسے استعمال کریں','Chat with Customer Service':'کسٹمر سروس سے چیٹ کریں'})})();
(function w2(){if(!window.LangAdd)return setTimeout(w2,60);LangAdd({'6+ characters':'کم از کم 6 حروف','8+ characters':'کم از کم 8 حروف','Proof':'ثبوت','Close':'بند کریں','Skip':'چھوڑیں','Verified':'تصدیق شدہ','Verified from our records':'ہمارے ریکارڈ سے تصدیق شدہ','Customer service':'کسٹمر سروس','Language':'زبان','Notifications':'نوٹیفکیشن','Hide':'چھپائیں','Help and support':'مدد اور سپورٹ','Invite friends':'دوستوں کو بلائیں','Join now':'ابھی شامل ہوں','Something went wrong.':'کچھ غلط ہو گیا۔','Could not load your account.':'آپ کا اکاؤنٹ لوڈ نہیں ہو سکا۔','Cannot reach the database.':'ڈیٹا بیس سے رابطہ نہیں ہو سکا۔','Forgot password?':'پاس ورڈ بھول گئے؟','withdrawals paid':'ودڈرا ادا ہو چکے','sent to members':'ممبرز کو بھیجے گئے','Withdraw to':'ادائیگی یہاں ملے گی'})})();

/* ===== CrownEarn v21: admin-controlled logos, design, texts and withdrawal options ===== */
(function(){
 if(window.CE)return;
 const KEYS=['wd_eta','wd_tiers','ui_config','ui_layout','logo_main','logo_login','logo_loading','logo_admin','brand_anim','event_cfg'];
 const CE=window.CE={eta:'',tiers:[],ui:{},l:{},lay:{},sig:''};
 const toUrl=v=>{v=String(v||'').trim();if(!v)return '';if(/^https:\/\//.test(v))return v;
  if(v.includes('/'))return sb.storage.from('logos').getPublicUrl(v).data.publicUrl;
  return /^[\w.-]+\.(png|jpe?g|webp|svg)$/i.test(v)?v:''};
 CE.logo=k=>CE.l[k]||'';
 try{const c=JSON.parse(localStorage.getItem('ce_ui')||'{}');CE.l=c.l||{};CE.tiers=Array.isArray(c.t)?c.t:[];CE.ui=c.u||{};CE.lay=c.y||{};CE.anim=c.a||'';CE.lanim=c.la||'';CE.evRaw=c.ev||''}catch(e){}
 const hex=c=>/^#[0-9a-f]{6}$/i.test(c||'')?c:'';
 CE.css=()=>{const u=CE.ui||{},r=(+u.r>0)?Math.max(4,Math.min(32,+u.r)):0,c1=hex(u.c1),c2=hex(u.c2),c3=hex(u.c3);let o=(window.CE_THEME_CSS)?CE_THEME_CSS((window.ceEvTheme&&ceEvTheme())||u.th||'pearl'):'';
  if(c1||c2||c3){o+=':root:root:root:root{'+(c1?'--pri:'+c1+';':'')+((c1||c2)?'--grad:linear-gradient(135deg,'+(c1||'#5b8dff')+','+(c2||c1||'#8a5cff')+');':'')+(c3?'--gold:'+c3+';':'')+'}'}
  const B='#app button.g,#app button.o,#app button.w,#sheet button.g,#sheet button.w,#sheet button.o,#app a.bt,.mc .two button';
  if(r)o+=B+',.actt,.wdt button{border-radius:'+r+'px}';
  if(u.s==='s')o+=B+'{padding:6px 12px;font-size:13px}';
  if(u.s==='l')o+=B+'{padding:14px 22px;font-size:17px}';
  if(u.st==='s')o+='#app button.g,#app button.w,#sheet button.g,#sheet button.w,.mc .two button.g{background:var(--pri);box-shadow:none}';
  if(u.st==='o')o+='#app button.g,#app button.w,#sheet button.g,#sheet button.w,.mc .two button.g{background:transparent;color:var(--pri);border:2px solid var(--pri);box-shadow:none}';
  return o};
 const styleEl=()=>{let e=document.getElementById('ce-ui');if(!e){e=document.createElement('style');e.id='ce-ui';document.head.appendChild(e)}return e};
 CE.applyCss=()=>{try{styleEl().textContent=CE.css();const m=document.querySelector('meta[name=theme-color]');if(m&&window.CE_THEME_TC)m.setAttribute('content',CE_THEME_TC((window.ceEvTheme&&ceEvTheme())||(CE.ui||{}).th||'pearl'))}catch(e){}};
 CE.texts=()=>(CE.ui&&Array.isArray(CE.ui.tx)?CE.ui.tx:[]).filter(x=>x&&x.f&&String(x.t??'')!==''&&!String(x.t).includes(x.f));
 let busy=0;
 CE.applyTexts=root=>{const T=CE.texts();if(!T.length||busy)return;busy=1;
  try{for(const r of (root?[root]:[document.getElementById('app'),document.getElementById('nav'),document.getElementById('sheet')]))if(r){const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const p=n.parentNode&&n.parentNode.nodeName;if(p==='SCRIPT'||p==='STYLE'||p==='TEXTAREA')continue;let v=n.nodeValue,ch=0;for(const x of T){if(v.includes(x.f)){v=v.split(x.f).join(x.t);ch=1}}if(ch)n.nodeValue=v}}}catch(e){}
  busy=0};
 CE.applyLogos=()=>{try{const u=CE.logo('main');document.querySelectorAll('.brand i').forEach(i=>{if(u){if(!i.dataset.ce){i.dataset.ce=i.innerHTML;}i.innerHTML=(window.ceLogoPick&&/^logo-[vx]\d+\.png$/.test(u))?ceLogoPick(48,u):(window.ceLa||(x=>x))('<img src="'+esc(u)+'" alt="" style="width:100%;height:100%;object-fit:contain;border-radius:8px">');i.style.background='none';i.style.boxShadow='none'}else if(i.dataset.ce){i.innerHTML=i.dataset.ce;i.style.background='';i.style.boxShadow=''}})}catch(e){}};

 /* ---- install the app ---- */
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();CE.bip=e;try{if(typeof P!=='undefined'&&P&&typeof draw==='function')draw()}catch(x){}});
 window.addEventListener('appinstalled',()=>{CE.bip=null;try{draw()}catch(x){}});
 CE.install=async()=>{const e=CE.bip;if(!e)return;e.prompt();try{await e.userChoice}catch(x){}CE.bip=null;try{draw()}catch(x){}};
 CE.instCard=()=>{try{if(!CE.bip||tab!=='home'||localStorage.getItem('ce_inst_x')==='1'||document.getElementById('ce-inst'))return;const a=document.getElementById('app');if(!a)return;const u=localStorage.getItem('lang')==='ur';
  a.insertAdjacentHTML('afterbegin',`<div class="card" id="ce-inst" style="display:flex;align-items:center;gap:10px;padding:10px 12px;margin-top:8px"><span style="font-size:22px">📲</span><div style="flex:1;font-weight:700;font-size:14px">${u?'ایپ کو فون میں انسٹال کریں':'Install the CrownEarn app'}</div><button class="g" style="padding:7px 14px;font-size:13px" onclick="CE.install()">${u?'انسٹال':'Install'}</button><button class="o" aria-label="Close" style="padding:4px 9px;font-size:13px" onclick="localStorage.setItem('ce_inst_x','1');this.parentNode.remove()">✕</button></div>`)}catch(x){}};
 /* ---- account menu: change password and log out ---- */
 window.openAcct=()=>{const u=(()=>{try{return localStorage.getItem('lang')==='ur'}catch(e){return false}})();
  sheet(u?'اکاؤنٹ':'Account',esc((typeof P!=='undefined'&&P&&P.name)||'')+((typeof U!=='undefined'&&U&&U.email)?' · '+esc(U.email):''),
   `<button class="o w" style="margin-top:12px;width:100%" onclick="closeW();openChangePw()">🔒 ${u?'پاس ورڈ بدلیں':'Change password'}</button><button class="o w" style="margin-top:8px;width:100%;color:#ff8c8c" onclick="closeW();logout()">🚪 ${u?'لاگ آؤٹ':'Log out'}</button>`,u?'بند کریں':'Close','closeW()')};
 CE.mountAcct=()=>{try{const lt=document.getElementById('lt');if(!lt||typeof P==='undefined'||!P||document.getElementById('acctb'))return;lt.insertAdjacentHTML('beforeend','<button id="acctb" class="o" aria-label="Account" onclick="openAcct()" style="padding:2px 10px;font-size:15px;border-bottom-width:2px">⚙️</button>');lt.style.gap='6px'}catch(e){}};
 /* ---- page editor rules: rename / hide / move buttons (set by the admin in editor mode) ---- */
 CE.SEL='button,a.bt,a.b,[role=button]';
 const roots=()=>['app','nav','sheet','fab'].map(i=>document.getElementById(i)).filter(Boolean);
 CE.editables=()=>{const o=[];roots().forEach(r=>{if(r.matches(CE.SEL))o.push(r);r.querySelectorAll(CE.SEL).forEach(e=>{if(!e.closest('#ce-bar,#ce-ep'))o.push(e)})});return o};
 const ctx=el=>{const r=el.closest('#nav,#sheet,#fab');if(r)return r.id;return typeof tab!=='undefined'?String(tab):'app'};
 const sigOf=el=>{if(el.dataset.ceS)return el.dataset.ceS;const oc=(el.getAttribute('onclick')||'').replace(/\s+/g,' ').trim();
  const t=el.id?'#'+el.id:oc?oc.slice(0,70):(el.getAttribute('aria-label')||(el.textContent||'').trim().replace(/\s+/g,' ').slice(0,30));el.dataset.ceS=t;return t};
 CE.labelNode=el=>{const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const pe=n.parentNode;if(pe&&pe.closest&&pe.closest('small,em'))continue;if(/\p{L}/u.test(n.nodeValue))return n}return null};

 CE.hasLay=()=>{const l=CE.lay||{};return !!(Object.keys(l.r||{}).length||Object.keys(l.o||{}).length||(l.m||[]).length||(l.c||[]).length)};
 /* ---- buttons made in the editor ---- */
 const SAFE_OC=/^[A-Za-z_$][\w$.]*\((?:[\w'"$.,\s-]*)\)$/;
 CE.safeOc=x=>SAFE_OC.test(String(x||'').trim());
 const clean=h=>String(h||'').replace(/<script[\s\S]*?<\/script>/gi,'').replace(/\son\w+\s*=\s*("[^"]*"|'[^']*')/gi,'');
 CE.designs=[['main','Main / مین'],['outline','Outline / کنارہ'],['green','Green / سبز'],['red','Red / سرخ'],['gold','Gold / سنہری'],['glass','Glass / شیشہ'],['wide','Big / بڑا'],['tile','Tile / ٹائل'],['pill','Pill / گولی'],['icon','Round icon / گول آئیکن'],['link','Text link / لکھائی']];
 CE.btnHtml=(c,pv)=>{const oc=pv?'':' onclick="CE.run(this.dataset.ceC)"',id=pv?'':' data-ce-c="'+esc(c.id)+'"',Lb=esc(c.l||''),I=esc(c.i||''),T=(I?I+' ':'')+Lb,G='grid-column:1/-1;margin-top:8px;width:100%;';
  if(c.kind==='clone'){const o=CE.safeOc(c.oc)?' onclick="'+esc(c.oc)+'"':'';return '<button class="'+esc(c.cls||'')+'"'+o+id+'>'+clean(c.html)+'</button>'}
  switch(c.d){
   case 'outline':return '<button class="o w"'+oc+id+' style="'+G+'">'+T+'</button>';
   case 'green':return '<button class="ok w"'+oc+id+' style="'+G+'">'+T+'</button>';
   case 'red':return '<button class="no w"'+oc+id+' style="'+G+'">'+T+'</button>';
   case 'gold':return '<button class="g w"'+oc+id+' style="'+G+'background:linear-gradient(135deg,#ffe9ad,#f3c969);color:#2a1d00">'+T+'</button>';
   case 'glass':return '<button class="o w"'+oc+id+' style="'+G+'background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.3);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)">'+T+'</button>';
   case 'wide':return '<button class="g w"'+oc+id+' style="'+G+'padding:16px;font-size:17px;border-radius:18px">'+T+'</button>';
   case 'tile':return '<button class="actt"'+oc+id+'><span class="acti">'+(I||'⭐')+'</span><b>'+Lb+'</b></button>';
   case 'pill':return '<button class="o"'+oc+id+' style="border-radius:99px;padding:7px 16px;font-size:13px;margin-top:8px">'+T+'</button>';
   case 'icon':return '<button class="g"'+oc+id+' aria-label="'+Lb+'" style="width:48px;height:48px;border-radius:50%;padding:0;font-size:22px;margin-top:8px">'+(I||'⭐')+'</button>';
   case 'link':return '<button class="o"'+oc+id+' style="background:none;border:0;box-shadow:none;text-decoration:underline;padding:6px 8px;margin-top:8px">'+T+'</button>';
   default:return '<button class="g w"'+oc+id+' style="'+G+'">'+T+'</button>'}};
 CE.run=id=>{if(window.CE_EDITING)return;const c=((CE.lay||{}).c||[]).find(x=>x.id===id);if(!c)return;const a=c.a||{},v=String(a.v||''),w=String(a.w||'');
  try{switch(a.t){
   case 'go':if(['home','tasks','refer','wallet','create'].includes(v))go(v);break;
   case 'deposit':typeof openD2==='function'?openD2():openD();break;
   case 'withdraw':openW2();break;
   case 'help':openHelp();break;
   case 'invite':copyRef();break;
   case 'draw':LuckyDraw.open();break;
   case 'notify':Notify.open();break;
   case 'changepw':openChangePw();break;
   case 'lang':Lang.toggle();break;
   case 'logout':logout();break;
   case 'admin':location.href='admin.html';break;
   case 'link':if(/^https:\/\/[^\s]+$/i.test(v))window.open(v,'_blank','noopener');break;
   case 'wa':{const n=v.replace(/\D/g,'');if(n.length>=8)window.open('https://wa.me/'+n,'_blank','noopener')}break;
   case 'tel':{const n=v.replace(/[^\d+]/g,'');if(n)location.href='tel:'+n}break;
   case 'msg':win(esc(v),esc(w));break;
   case 'copy':(navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject()).then(()=>toast('Copied')).catch(()=>{});break}
  }catch(e){}};
 CE.applyLayout=()=>{try{const L=CE.lay||{},R=L.r||{},O=L.o||{},M=L.m||[],C=L.c||[],app=document.getElementById('app'),curTab=typeof tab!=='undefined'?String(tab):'app';
  const compute=()=>{const cnt={},pc={},par=new Map(),K=new Map();
   CE.editables().forEach(el=>{const c=ctx(el),kk=c+':'+sigOf(el);cnt[kk]=(cnt[kk]||0)+1;const k=kk+'#'+cnt[kk];el.dataset.ceK=k;K.set(k,el);
    const r=R[k]||{},n=CE.labelNode(el);
    if(n){if(el.dataset.ceO===undefined)el.dataset.ceO=n.nodeValue;if(r.n&&n.nodeValue!==r.n)n.nodeValue=r.n}
    el.classList.toggle('ce-hid',!!r.h);
    const p=el.parentNode;if(!par.has(p)){const cl=(typeof p.className==='string'?p.className:'').split(' ')[0],b=p.id?'#'+p.id:(cl||p.tagName),bk=c+':'+b;pc[bk]=(pc[bk]||0)+1;par.set(p,bk+'#'+pc[bk])}
    el.dataset.cePk=par.get(p)});
   return{K,par}};
  let{K,par}=compute(),moved=0;
  /* custom buttons: remove stale ones, create / place the rest */
  document.querySelectorAll('[data-ce-c]').forEach(e=>{const c=C.find(z=>z.id===e.dataset.ceC);if(!c||!c.w||c.x!==curTab)e.remove()});
  if(app)C.forEach(c=>{if(!c.w||c.x!==curTab)return;let el=document.querySelector('[data-ce-c="'+c.id+'"]');
   if(!el){const t=document.createElement('div');t.innerHTML=CE.btnHtml(c);el=t.firstElementChild;if(!el)return;app.appendChild(el);moved=1}
   const a=c.w.t==='@end'?null:K.get(c.w.t);
   if(a&&a!==el&&app.contains(a)){if(c.w.s==='b'){if(a.previousElementSibling!==el){a.before(el);moved=1}}else if(a.nextElementSibling!==el){a.after(el);moved=1}}
   else if(!a&&app.lastElementChild!==el){app.appendChild(el);moved=1}});
  if(moved){const r=compute();K=r.K;par=r.par}
  /* order inside a group (earlier / later) */
  for(const [p,pk] of par){const list=O[pk];if(!list)continue;const ch=[...p.children],mine=ch.filter(c=>c.dataset&&c.dataset.ceK&&list.includes(c.dataset.ceK));if(mine.length<2)continue;
   const tgt=list.map(k=>mine.find(c=>c.dataset.ceK===k)).filter(Boolean);mine.forEach(c=>{if(!tgt.includes(c))tgt.push(c)});
   if(tgt.every((c,i)=>c===mine[i]))continue;
   const slots=mine.map(c=>ch.indexOf(c)),nc=ch.slice();slots.forEach((pos,i)=>{nc[pos]=tgt[i]});nc.forEach(c=>p.appendChild(c))}
  /* moves to another place on the same screen */
  if(app&&M.length){let any=0;M.forEach(m=>{const el=K.get(m.k);if(!el||!app.contains(el))return;const a=m.t==='@end'?null:K.get(m.t);
   if(a&&a!==el&&app.contains(a)){if(m.s==='b'){if(a.previousElementSibling!==el){a.before(el);any=1}}else if(a.nextElementSibling!==el){a.after(el);any=1}}
   else if(!a&&m.t==='@end'&&app.lastElementChild!==el){app.appendChild(el);any=1}});
   if(any)compute()}
 }catch(e){}};
 CE.maybeEditor=()=>{if(window.__ceEd||!/[?&]edit=1/.test(location.search))return;if(typeof P==='undefined'||!P||!P.is_admin)return;window.__ceEd=1;const s=document.createElement('script');s.src='editor.js?v=4';document.body.appendChild(s)};
 CE._r0=async()=>{try{const{data,error}=await sb.from('settings').select('key,text_value').in('key',KEYS);if(error||!data)return;
  const g=Object.fromEntries(data.map(r=>[r.key,r.text_value||'']));let ch=0;
  if('wd_tiers' in g){let t=[];try{t=JSON.parse(g.wd_tiers||'[]');if(!Array.isArray(t))t=[]}catch(e){t=[]}t=t.filter(x=>x&&+x.a>0).map(x=>({a:+x.a,f:Math.max(0,+x.f||0),t:Math.max(0,Math.round(+x.t||0)),i:Math.max(0,Math.round(+x.i||0))})).sort((a,b)=>a.a-b.a);if(JSON.stringify(t)!==JSON.stringify(CE.tiers)){CE.tiers=t;ch=1}}
  if('ui_config' in g){let u={};try{u=JSON.parse(g.ui_config||'{}')||{}}catch(e){u={}}if(JSON.stringify(u)!==JSON.stringify(CE.ui)){CE.ui=u;ch=1}}
  if('wd_eta' in g&&g.wd_eta!==CE.eta){CE.eta=g.wd_eta;ch=1}
  if('ui_layout' in g&&!window.CE_EDITING){let y={};try{y=JSON.parse(g.ui_layout||'{}')||{}}catch(e){y={}}if(JSON.stringify(y)!==JSON.stringify(CE.lay)){CE.lay=y;ch=1}}
  for(const [k,n] of [['logo_main','main'],['logo_login','login'],['logo_loading','loading'],['logo_admin','admin']])if(k in g){const v=toUrl(g[k]);if(v!==(CE.l[n]||'')){CE.l[n]=v;ch=1}}
  if('brand_anim' in g){const pa=String(g.brand_anim||'').split(','),am=pa[0]||'',al=pa[1]||'';if(am!==(CE.anim||'')){CE.anim=am;ch=1}if(al!==(CE.lanim||'')){CE.lanim=al}}
  if('event_cfg' in g&&g.event_cfg!==(CE.evRaw||'')){CE.evRaw=g.event_cfg;ch=1;window.__evNew=1}
  try{if(!window.CE_EDITING)localStorage.setItem('ce_ui',JSON.stringify({a:CE.anim||'',la:CE.lanim||'',ev:CE.evRaw||'',l:CE.l,t:CE.tiers,u:CE.ui,y:CE.lay,css:CE.css(),tc:window.CE_THEME_TC?CE_THEME_TC((window.ceEvTheme&&ceEvTheme())||(CE.ui||{}).th||'pearl'):''}))}catch(e){}
  CE.applyCss();try{window.ceSplashLogo&&ceSplashLogo()}catch(e){}
  if(window.__evNew&&typeof P!=='undefined'&&P){window.__evNew=0;setTimeout(()=>{window.ceEvMaybe&&ceEvMaybe()},900)}
  if(ch){if(typeof P!=='undefined'&&P&&typeof draw==='function')draw();else if(typeof U!=='undefined'&&!U&&typeof auth==='function'&&document.querySelector('#app .card input#em')&&!document.getElementById('em').value&&!(document.getElementById('pw')||{}).value)auth();CE.applyLayout();CE.applyTexts();CE.applyLogos()}
 }catch(e){}};
 CE.refresh=async()=>{try{await CE._r0()}finally{window.__ceCfg=1}};
 CE.applyCss();
 /* after every screen draw: swap logos, apply texts, and refresh the admin settings now and then */
 let last=0;
 onHook('draw',()=>{CE.instCard();CE.mountAcct();setTimeout(CE.mountAcct,400);CE.applyLogos();CE.applyLayout();CE.applyTexts();CE.maybeEditor();if(Date.now()-last>60000){last=Date.now();setTimeout(CE.refresh,0)}});
 /* popups and other late changes */
 if(window.MutationObserver){let q=0;new MutationObserver(()=>{if(q||(!CE.texts().length&&!CE.hasLay()&&!window.CE_EDITING))return;q=1;requestAnimationFrame(()=>{q=0;CE.applyLayout();CE.applyTexts()})}).observe(document.body,{childList:true,subtree:true,characterData:false})}
 CE.refresh();
})();
;

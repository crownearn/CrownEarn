/* ==== payacc.js ==== */
/* Withdrawal accounts: saved payout accounts shown as cards. The number can never be changed or removed by the member. */
window.WA=window.WA||[];window.WDM=window.WDM||['JazzCash','Easypaisa'];
let WSELA=0;
const waMask=n=>{n=String(n||'');return n.length>6?n.slice(0,4)+' •••• '+n.slice(-3):n};
async function waMethods(){window.__wdmT=Date.now();try{const{data}=await sb.from('settings').select('key,text_value').eq('key','wd_methods');const t=data&&data[0]&&data[0].text_value;if(t){const a=JSON.parse(t);if(Array.isArray(a)&&a.length)window.WDM=a.map(String)}else window.WDM=['JazzCash','Easypaisa']}catch(e){}}
async function waLoad(){
 await waMethods();
 try{const{data,error}=await sb.rpc('my_payouts');if(!error&&Array.isArray(data)){window.WA=data;try{if(typeof draw==='function'&&typeof tab!=='undefined'&&tab==='wallet')draw()}catch(e){}}}catch(e){}
}
onHook('draw',()=>{if(typeof tab!=='undefined'&&tab==='wallet'&&Date.now()-(window.__wdmT||0)>60000&&window.__waU)waMethods().then(()=>{});if(typeof U!=='undefined'&&U&&window.__waU!==U.id){window.__waU=U.id;window.WA=[];waLoad();setTimeout(function(){window.ceEvMaybe&&ceEvMaybe()},1800)}});
const waCard=(a,i,sel)=>`<button class="wacd${sel?' on':''}" aria-label="${esc(a.method)} ${esc(waMask(a.no))}" onclick="${sel===undefined?`waView(${i})`:`waSelect(${i})`}"><span class="wacm">${dmIcon(a.method)}</span><span class="wact"><b>${esc(a.method)}</b><small dir="ltr">${esc(waMask(a.no))}</small><small>${esc(a.name)}</small></span><span class="wack">${sel===undefined?'›':(sel?'✓':'')}</span></button>`;
function waSection(){
 const list=(window.WA||[]).map((a,i)=>waCard(a,i)).join('');
 return `<div class="sec">${L('Withdrawal accounts','نکلوانے کے اکاؤنٹس')}</div><div class="wasec">${list||`<div class="mute" style="padding:6px 2px 10px">${L('No account saved yet. Add the account where you want to receive your money.','ابھی کوئی اکاؤنٹ محفوظ نہیں۔ وہ اکاؤنٹ شامل کریں جس میں آپ رقم لینا چاہتے ہیں۔')}</div>`}${(window.WA||[]).length<5?`<button class="o w" onclick="waAdd()">＋ ${L('Add account','اکاؤنٹ شامل کریں')}</button>`:`<div class="mute">${L('You can keep up to 5 accounts.','آپ زیادہ سے زیادہ 5 اکاؤنٹ رکھ سکتے ہیں۔')}</div>`}</div>`}
async function waAdd(){await waMethods();
 const ms=window.WDM||[];WAM=ms[0]||'';
 sheet(L('Add withdrawal account','نکلوانے کا اکاؤنٹ شامل کریں'),L('Your account number is locked to your account after saving. You cannot change or remove it later.','محفوظ کرنے کے بعد اکاؤنٹ نمبر آپ کے اکاؤنٹ سے لاک ہو جاتا ہے۔ بعد میں اسے بدلا یا ہٹایا نہیں جا سکتا۔'),`<label>${L('Method','طریقہ')}</label><div class="ms dm">${ms.map((m,i)=>`<button class="${i?'':'on'}" onclick="pick(this,()=>{WAM=window.WDM[${i}]})">${dmIcon(m)}<span>${esc(m)}</span></button>`).join('')}</div><label>${L('Name on the account','اکاؤنٹ پر لکھا نام')}</label><input id="wan" maxlength="60" placeholder="Name"><label>${L('Account number (mobile number or IBAN)','اکاؤنٹ نمبر (موبائل نمبر یا IBAN)')}</label><input id="wak" maxlength="34" placeholder="03XXXXXXXXX" dir="ltr"><div class="mute" style="margin-top:8px">${L('Double-check the number. A number already used by another member needs support permission.','نمبر دوبارہ دیکھ لیں۔ جو نمبر کسی اور ممبر کے پاس لگا ہو اس کے لیے سپورٹ کی اجازت ضروری ہے۔')}</div>`,L('Review','جانچیں'),'waReview()')}
let WAM='';
let WAD=null;
function waReview(){
 const nm=($('wan').value||'').trim(),no=($('wak').value||'').trim().replace(/\s|-/g,'');
 if(!WAM){toast(L('Choose a method','طریقہ منتخب کریں'));return}
 if(nm.length<3){toast(L('Enter the name on the account','اکاؤنٹ پر لکھا نام لکھیں'));return}
 if(no.length<8){toast(L('Enter a valid account number','درست اکاؤنٹ نمبر لکھیں'));return}
 WAD={m:WAM,nm,no};
 sheet(L('Is this correct?','کیا یہ درست ہے؟'),L('Check carefully. After saving it cannot be changed.','غور سے دیکھیں۔ محفوظ ہونے کے بعد بدلا نہیں جا سکتا۔'),`<div class="wavip"><span class="wacm">${dmIcon(WAD.m)}</span><b>${esc(WAD.m)}</b><div class="wavn" dir="ltr">${esc(WAD.no)}</div><div class="wavs"><span>${L('Name','نام')}<b>${esc(WAD.nm)}</b></span></div></div><div class="two" style="margin-top:14px"><button class="o" onclick="waAdd()">${L('No, go back','نہیں، واپس')}</button><button class="g" onclick="waSave()">${L('Yes, save','ہاں، محفوظ کریں')}</button></div>`,'','')}
async function waSave(){
 if(!WAD)return;const nm=WAD.nm,no=WAD.no,lb='';WAM=WAD.m;

 if(window.WABUSY)return;window.WABUSY=1;
 try{const{data,error}=await sb.rpc('add_payout_account',{p_method:WAM,p_name:nm,p_no:no,p_label:null});
  if(error){toast(error.message);return}
  if(data&&data.ok===false){uiAlertWA(data.msg);return}
  await waLoad();closeW();toast(L('Account saved ✅','اکاؤنٹ محفوظ ہو گیا ✅'));try{draw()}catch(e){}
 }finally{window.WABUSY=0}}
function uiAlertWA(m){sheet(L('Permission needed','اجازت ضروری ہے'),'',`<div class="sum">${L('This number is already linked to another account. If it is yours, open Help, contact support and ask for permission. After the admin allows it, add it again.','یہ نمبر پہلے سے کسی اور اکاؤنٹ سے جڑا ہوا ہے۔ اگر یہ آپ کا ہے تو ہیلپ میں جا کر سپورٹ سے رابطہ کریں اور اجازت مانگیں۔ ایڈمن کے اجازت دینے کے بعد دوبارہ شامل کریں۔')}</div>`,'OK','closeW()')}
function waView(i){const a=(window.WA||[])[i];if(!a)return;
 sheet(L('Account details','اکاؤنٹ کی تفصیل'),'',`<div class="wavip"><span class="wacm">${dmIcon(a.method)}</span><b>${esc(a.method)}</b><div class="wavn" dir="ltr">${esc(a.no)}</div><div class="wavs"><span>${L('Name','نام')}<b>${esc(a.name)}</b></span><span>${L('Method','طریقہ')}<b>${esc(a.method)}</b></span></div></div><div class="mute" style="margin-top:10px">🔒 ${L('This account is locked to you. It cannot be changed or removed.','یہ اکاؤنٹ آپ کے ساتھ لاک ہے۔ اسے بدلا یا ہٹایا نہیں جا سکتا۔')}</div><div style="margin-top:14px"><button class="g w" onclick="closeW()">${L('Close','بند کریں')}</button></div>`,'','')}
function waSelect(i){WSELA=i;document.querySelectorAll('#wasel .wacd').forEach((b,j)=>{b.classList.toggle('on',j===i);const k=b.querySelector('.wack');if(k)k.textContent=j===i?'✓':''})}
(function(){const s=document.createElement('style');s.textContent=`
.wasec{margin-bottom:6px}.wacd{display:flex;align-items:center;gap:12px;width:100%;text-align:start;margin:0 0 10px;padding:13px 14px;border-radius:18px;border:1px solid rgba(246,200,95,.35);background:linear-gradient(135deg,rgba(246,200,95,.16),rgba(255,255,255,.04));color:inherit;font:inherit;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.14)}
.wacd.on{border-color:var(--pri,#f6c85f);box-shadow:0 0 0 2px rgba(246,200,95,.45)}
.wacm{flex:none;width:44px;height:44px;border-radius:13px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.9);overflow:hidden}.wacm .pl{width:34px;height:34px;object-fit:contain}.wacm .plm{width:34px;height:34px;display:flex;align-items:center;justify-content:center;border-radius:10px;color:#fff;font-weight:800}
.wact{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.wact b{font-size:15px}.wact small{opacity:.75;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wack{font-size:20px;font-weight:800;color:var(--pri,#c99a2e)}
.wavip{margin-top:14px;padding:18px;border-radius:20px;text-align:center;background:linear-gradient(135deg,#1b2a4a,#0e1730);color:#fff;border:1px solid rgba(246,200,95,.5);box-shadow:0 10px 26px rgba(0,0,0,.25)}.wavip .wacm{margin:0 auto 8px}.wavn{font-size:22px;letter-spacing:1.5px;font-weight:800;margin:8px 0;color:#f6c85f}.wavs{display:flex;gap:10px;justify-content:space-between;font-size:12px;opacity:.9}.wavs span{display:flex;flex-direction:column;gap:2px;text-align:start}.wavs b{font-size:14px}
`;document.head.appendChild(s)})();
;
/* ==== member-plus.js ==== */
/* ===== member-plus.js: weekly top inviters, withdrawal progress line, log out from all devices ===== */
(function(){
 const st=document.createElement('style');
 st.textContent='.wtl{display:flex;align-items:center;gap:4px;margin-top:6px;font-size:11px;flex-wrap:wrap}.wtl i{font-style:normal;padding:2px 8px;border-radius:99px;background:color-mix(in srgb,var(--ink) 8%,transparent);color:var(--mute)}.wtl i.on{background:color-mix(in srgb,var(--pri) 18%,transparent);color:var(--pri);font-weight:700}.wtl i.no{background:#fde2e6;color:#c0263f;font-weight:700}.wtl s{opacity:.4;text-decoration:none}.rbd{margin:10px 0}.rbd .rbr{display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid color-mix(in srgb,var(--ink) 8%,transparent)}.rbd .rbr:last-child{border:0}.rbd .rbn{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:13px;background:color-mix(in srgb,var(--gold) 25%,transparent)}.rbd .rbm{flex:1;font-weight:600}.rbd .rbc{font-weight:800;color:var(--pri)}';
 document.head.appendChild(st);
 /* withdrawal progress: Requested > Reviewed > Paid (or Rejected) */
 window.ceWdTl=function(status){
  const u=typeof ceUr==='function'&&ceUr();
  if(status==='paid')return '';
  if(status==='rejected')return '<div class="wtl"><i class="no">'+(u?'مسترد، پوائنٹس واپس':'Rejected, points returned')+'</i></div>';
  const t=status==='approved'?(u?'منظور، ادائیگی ہو رہی ہے':'Approved, being paid'):(u?'جائزہ جاری ہے':'Waiting for review');
  return '<div class="wtl"><i>'+t+'</i></div>';};
 /* weekly top inviters */
 window.RB=null;
 window.ceRefBoard=function(){
  const R=window.RB;if(!Array.isArray(R))return '';
  const u=typeof ceUr==='function'&&ceUr();
  if(!R.length)return '<div class="card rbd"><b>🏆 '+(u?'اس ہفتے کے ٹاپ انوائٹرز':'Top inviters this week')+'</b><div class="mute" style="margin-top:6px">'+(u?'ابھی کسی نے دوست نہیں بلائے۔ پہلے آپ بنیں!':'No one has invited a friend yet. Be the first!')+'</div></div>';
  return '<div class="card rbd"><b>🏆 '+(u?'اس ہفتے کے ٹاپ انوائٹرز':'Top inviters this week')+'</b>'+R.map((x,i)=>'<div class="rbr"><span class="rbn">'+(i+1)+'</span><span class="rbm">'+esc(x.name||'?')+(x.me?' ('+(u?'آپ':'you')+')':'')+'</span><span class="rbc">'+(+x.n||0)+' '+(u?'دوست':'friends')+'</span></div>').join('')+'</div>';};
 async function load(){try{const{data,error}=await sb.rpc('referral_board');window.RB=(!error&&Array.isArray(data))?data:[];try{if(typeof tab!=='undefined'&&tab==='refer'&&typeof draw==='function')draw()}catch(e){}}catch(e){window.RB=[]}}
 onHook('draw',()=>{if(window.RB===null&&!window.__rbL&&typeof U!=='undefined'&&U){window.__rbL=1;load()}});
 /* log out from every device */
 window.logoutAll=async function(){
  const u=typeof ceUr==='function'&&ceUr();
  if(!await uiConfirm(u?'ہر ڈیوائس سے لاگ آؤٹ؟':'Log out from all devices?',u?'آپ کے اکاؤنٹ کے تمام فون اور براؤزر لاگ آؤٹ ہو جائیں گے۔':'Every phone and browser signed in to your account will be logged out. You can log in again any time.',u?'لاگ آؤٹ':'Log out all',true))return;
  try{await sb.auth.signOut({scope:'global'})}catch(e){try{await sb.auth.signOut()}catch(e2){}}
  location.reload()};
})();
;

/* ===== app.js ===== */
/* ===== app1 ===== */
const SB_URL='https://moumogjmoawzxgdpilyl.supabase.co',SB_KEY='sb_publishable_qkWWMMgwtQV9SqvY3FcBKw_MsaNjdTt';
window.addEventListener('error',e=>{const a=document.getElementById('app');if(a&&a.textContent.trim()==='Loading…')a.innerHTML='<div class="card">Something went wrong.<div class="mute">'+String(e.message).replace(/</g,'&lt;')+'</div></div>'});
if(typeof supabase==='undefined'){document.getElementById('app').innerHTML='<div class="card"><b>Could not load the app library.</b><div class="mute">Your network blocked a script file. Try Wi-Fi or mobile data, then reload the page.</div></div>';throw new Error('library missing')}
const sb=supabase.createClient(SB_URL,SB_KEY);
/* log out always works: if the library hangs (another open tab holds its lock) the saved login is removed by hand */
function ceHardSignOut(c){if(!c||c.__hs)return;c.__hs=1;const o=c.auth.signOut.bind(c.auth);
 c.auth.signOut=async function(opt){let ok=false;try{const x=await Promise.race([o(opt),new Promise(r=>setTimeout(()=>r('T'),2500))]);ok=(x!=='T')}catch(e){}
  try{Object.keys(localStorage).forEach(k=>{if(/^sb-.*-auth-token/.test(k)||k==='ce_adm_uid'||k==='ce_staff_uid')localStorage.removeItem(k)})}catch(e){}
  try{sessionStorage.clear()}catch(e){}
  if(!ok)setTimeout(()=>{try{location.replace('index.html?app=1')}catch(e){}},60);
  return{error:null}}}
ceHardSignOut(sb);
const $=id=>document.getElementById(id)
const L=(e,u)=>{try{return localStorage.getItem('lang')==='ur'?u:e}catch(x){return e}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const emptyCard=(icon,msg)=>`<div class="card mute" style="text-align:center;padding:26px 16px"><div style="font-size:30px;margin-bottom:8px;opacity:.75">${icon}</div>${esc(msg)}</div>`;

/* ===== VIP confirm dialog (replaces native confirm()) ===== */
function uiConfirm(title,msg,okTxt,danger){
 okTxt=okTxt||'OK';
 return new Promise(res=>{
  const id='vc'+Date.now()+Math.random().toString(36).slice(2,6);
  const wrap=document.createElement('div');wrap.id=id;
  wrap.style.cssText='position:fixed;inset:0;z-index:99000;background:rgba(2,6,20,.82);display:flex;align-items:center;justify-content:center;padding:20px';
  wrap.innerHTML='<div style="width:100%;max-width:340px;background:var(--card,#0c1530);border:1px solid var(--gold,#f3c969);border-radius:24px;padding:24px 20px;text-align:center;box-shadow:0 16px 46px rgba(0,0,0,.55),0 0 0 1px rgba(243,201,105,.22);animation:vcIn .18s ease-out">'
   +'<div style="width:54px;height:54px;margin:0 auto 12px;border-radius:50%;background:linear-gradient(145deg,#ffe9ad,#f3c969);display:flex;align-items:center;justify-content:center;box-shadow:0 6px 16px rgba(243,201,105,.45)">'
   +'<svg width="26" height="26" viewBox="0 0 100 100" aria-hidden="true"><path d="M14 72L8 30l24 20 18-30 18 30 24-20-6 42z" fill="#8a5a00"/><rect x="14" y="76" width="72" height="12" rx="5" fill="#8a5a00"/></svg></div>'
   +'<div style="font-weight:800;font-size:17px;margin-bottom:6px;color:var(--ink,#eaf0ff)">'+esc(title)+'</div>'
   +'<div style="color:var(--mute,#8d9abd);font-size:14px;white-space:pre-line;line-height:1.6">'+esc(msg)+'</div>'
   +'<div style="display:flex;gap:10px;margin-top:18px">'
   +'<button id="'+id+'c" style="flex:1;border:1px solid var(--line,rgba(255,255,255,.16));background:transparent;color:var(--ink,#eaf0ff);border-radius:13px;padding:11px 0;font:700 14px inherit;cursor:pointer">Cancel</button>'
   +'<button id="'+id+'o" style="flex:1;border:0;border-radius:13px;padding:11px 0;font:700 14px inherit;cursor:pointer;color:'+(danger?'#fff':'#4a3200')+';background:'+(danger?'linear-gradient(135deg,#ff6b7e,#e0304a)':'linear-gradient(135deg,#ffe9ad,#f3c969)')+'">'+esc(okTxt)+'</button>'
   +'</div></div>';
  try{if(document.activeElement&&document.activeElement.blur)document.activeElement.blur()}catch(e){}
  document.body.appendChild(wrap);void wrap.offsetHeight;
  const done=v=>{wrap.remove();res(v)};
  wrap.onclick=e=>{if(e.target===wrap)done(false)};
  document.getElementById(id+'c').onclick=()=>done(false);
  document.getElementById(id+'o').onclick=()=>done(true);
 });
}

const REF=(new URLSearchParams(location.search).get('ref')||(()=>{try{return localStorage.getItem('ref')}catch(e){return ''}})()||'').slice(0,12);
try{if(REF)localStorage.setItem('ref',REF)}catch(e){}
let U=null,P=null,D={cfg:{},refs:[]},tab='home',M='JazzCash',T='App install',SRC='auto',mode=REF?'signup':'login',shown=0;
const rate=()=>+(D.cfg.pkr_per_point??0.01),rs=p=>Math.round(p*rate()),MINW=()=>{const t=window.CE&&CE.tiers&&CE.tiers.length?CE.tiers.filter(x=>+x.a>0):[];return t.length?Math.min(...t.map(x=>Math.ceil(((+x.a||0)+(+x.f||0))/rate()))):(D.cfg.min_withdraw_points||1000)};
/* Balance unit: points first, one tap switches the big number to PKR and back. Both are always visible. */
const UNIT=()=>{try{return localStorage.getItem('ce_unit')==='pkr'?'pkr':'pts'}catch(e){return 'pts'}};
function toggleUnit(){try{localStorage.setItem('ce_unit',UNIT()==='pkr'?'pts':'pkr')}catch(e){}try{window.SFX&&SFX.play('tap')}catch(e){}draw()}
const balBig=()=>UNIT()==='pkr'?'<span class="bu">PKR </span><span id="cnt">0</span>':'<span id="cnt">0</span><span class="bu"> '+L('pts','پوائنٹس')+'</span>';
const balNum=()=>UNIT()==='pkr'?rs(P.points):P.points;
const balCls=()=>{const n=String(balNum()).length;return n>=7?'xl':n>=5?'lg':''};
const balSub=()=>UNIT()==='pkr'?'= <b>'+P.points+'</b> '+L('points','پوائنٹس'):'≈ <b>PKR '+rs(P.points)+'</b>';
const balBtn=()=>`<button class="unit seg" onclick="toggleUnit()" aria-label="${L('Switch between points and PKR','پوائنٹس اور PKR بدلیں')}"><span class="${UNIT()==='pkr'?'':'on'}">${L('Points','پوائنٹس')}</span><span class="${UNIT()==='pkr'?'on':''}">PKR</span></button>`;
const ICON={'App install':'📲','Sign up':'📝','Survey':'📋','Other':'⭐'};
const KIND={register_bonus:'Register bonus',lucky_spin:'Lucky spin',promo:'Promo code',daily_bonus:'Daily bonus',task_reward:'Task reward',deposit:'Deposit',withdraw_request:'Withdrawal',withdraw_refund:'Withdrawal refund',task_created:'Task created',task_refund:'Task refund',referral:'Friend commission',referral_bonus:'Friend bonus',draw_entry:'Lucky draw entry',draw_win:'Lucky draw prize',draw_refund:'Lucky draw refund',admin_adjust:'Admin adjustment',mission:'Mission reward',offer_reversal:'Offer reversed',dispute_charge:'Task payment (admin decision)'};
/* A draw title is saved as "Title | picture path". People must only ever see the title. */
const cleanTitle=s=>String(s==null?'':s).split('|')[0].trim();
const netName=n=>{n=String(n||'').trim();return n.length<=4?n.toUpperCase():n.charAt(0).toUpperCase()+n.slice(1)};
const cleanNote=x=>{
  if(/^draw_/.test(x.kind||''))return cleanTitle(x.note);
  const m=/^(Offerwall|Offer reversed|Friend offer[a-z ]*)(?::\s*(.+))?$/.exec(x.note||'');
  if(m&&m[2])return x.kind==='offer_reversal'?netName(m[2]):'Offerwall · '+netName(m[2]);
  return x.note||''};
/* PKR value of some points: keeps cents when the amount is small, so 5 points never shows as "PKR 0" */
const pkrOf=p=>{const v=Math.abs(p)*rate();return v>=100?String(Math.round(v)):String(+v.toFixed(2))};
const mascotSvg=s=>window.ceLogoFx?ceLogoFx(s):`<img src="logo-mark.svg?v=17" width="${s}" height="${s}" class="mas" alt="" style="object-fit:contain">`;
const mascot=(s,k)=>{const u=window.CE&&CE.logo?CE.logo(k||'main'):'';return u?(window.ceLogoPick&&/^logo-[vx]\d+\.png$/.test(u)?ceLogoPick(s,u):(window.ceLa||(x=>x))(`<img src="${esc(u)}" width="${s}" height="${s}" class="mas" alt="" style="object-fit:contain;border-radius:22%">`)):mascotSvg(s)};
function toast(m){
 const bad=/error|not enough|invalid|cannot|can't|fail|reject|already|wrong|must|blocked|please enter|please tick|enter a|do not match/i.test(m);
 const ic=bad?'✕':'✓';
 const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');
 d.style.cssText='display:flex;align-items:center;gap:10px;text-align:left';
 d.innerHTML='<span style="flex:none;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font:800 13px/1 inherit;color:#fff;background:'+(bad?'#e0304a':'#1fae4b')+'">'+ic+'</span><span style="flex:1">'+esc(m)+'</span>';
 document.body.appendChild(d);setTimeout(()=>{d.style.opacity='0';d.style.transform='translate(-50%,-6px)';setTimeout(()=>d.remove(),200)},3200)
}
function boom(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=document.createElement('div');c.className='cf';for(let i=0;i<44;i++){const s=document.createElement('i');s.style.cssText=`left:${Math.random()*100}%;background:${['#ffc83d','#6a4cf5','#16b980','#ff6b8b','#4dabf7'][i%5]};animation-delay:${Math.random()*.4}s;transform:rotate(${Math.random()*360}deg)`;c.appendChild(s)}document.body.appendChild(c);setTimeout(()=>c.remove(),2400)}
function countTo(el,to){const from=shown;let t0=null;shown=to;const first=!countTo.d;countTo.d=1;if(first||from===to||matchMedia('(prefers-reduced-motion:reduce)').matches){el.textContent=to;return}
const f=t=>{if(!t0)t0=t;const k=Math.min(1,(t-t0)/800);el.textContent=Math.round(from+(to-from)*k);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
function win(a,b,snd){$('sheet').innerHTML=`<div class="ov mid" onclick="closeW()"><div class="win">${mascot(110)}<div class="hd">${a}</div><div class="mute">${b}</div><button class="g w" style="margin-top:14px">Awesome!</button></div></div>`;boom();try{window.SFX&&SFX.play(snd||'win')}catch(e){}}
const closeW=()=>$('sheet').innerHTML='';
let PREV='home';const go=t=>{if(t!==tab)PREV=tab;tab=t;draw();scrollTo(0,0)};
function pick(b,fn){b.parentNode.querySelectorAll('button').forEach(x=>x.className='');b.className='on';fn()}
function sheet(t,sub,inner,btn,call){$('sheet').innerHTML=`<div class="ov" onclick="if(event.target===this)closeW()"><div class="sh"><div class="hd">${t}</div><div class="mute">${sub}</div>${inner}${btn?`<button class="g w" style="margin-top:14px" onclick="${call}">${btn}</button>`:''}</div></div>`}
const PL={JazzCash:`<img class="pl" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHAAAABwCAMAAADxPgR5AAAAYFBMVEX///////7//v7//v3//f3//vv//Pv/9uT+3ab/0Tn/zgn/xw3/xwz/xgv/xgr/xgf/xAz/wwD8uVH2f2PyUkPwNjTuJyvuJinuJSjuJCjuIyfuIybuICXtGiLtFyDtExhQ9QDAAAAEEklEQVR42u2ZbZOyIBSG0UQwU2NFXkzh///LB2zbyoRcpf3wDPeHHWe26eq8cfAcAKKioqKioqKioqK26gATeHD+N83yu7I0AC+5/oVLsDyfE7I8281DXwVGC8jrVyOEcXsVxghNP2OXPxNUEkKaAtvnR5yF4ZZ2F6VvUkNHW2TdvB0IQUHKsqwJscgfI7MMpLhlltELzhg3Mn/6QemBmg/m6XaPFuRU13Vp7CwQSBLw7TRMzXdzLmT/KCmYVHpC7gQa5ImUVyONwxBVivNn2E2Cq9E4Nt8LNMjGGglzkLcXxUXvFJe6wyDdDayrkpTIelP3vPeKDardljpPQGMkqXE7Kib9PN6bQG5LnBmwrhpCxzfmCakvLc5BEGBdnY50FF53TjkDwP6kuclLlGKqimxrJVpgOQPWp85JFCZbcrDjQF0Cno9nPiynDR/6HUXvtNAQl4F8ZHjHseYEGuJiGMXA0C7znECDXHCqvAx4L88FXDRR6P08p4X1uZubyHS7n+d26YuJYqQh7jROC1+iKFQAh/pcOjORB3Gouce4gc+1KAeUZp8EztLGGhiC5wE++9REMM0/DTzfgTZFQ9y6vS41QQxcg2+Aj4URqCbeAOufrJH21P64S+tjN4hbCLv888Dz8afxC0UD8fzAn7rgKlAVrrXwb4APMeTGpX8AvGepjWEgQV8dsntZBMtS6DtpHtrTgAL5FPrO0kHcm0Wgs3tttwjWnUzLf323eEnSKYhhzrYEoLKpHCHk/WMDDnN6wwSvaYdTYQS5Yfhy5vkVKkyDOiSoql0enV27Fc3yjxo4vwizAFGEADtT9Cllbk14ZxihO0WXXmbsCb7rJmV4nlNm4fVw500KgnxN7w32vuaxb16D9zD2pjaybQOog4mfh+cYKsiLaf0bAmmHv7hunI336BybSKkp+i3yYHDGnbWjIOrKOxhiSra/QtoRLMLGnZUDV70ZffGL7nAO1nYra91XSWqXO6v6SBXzzvYkGzVdO9sz7ahoSOMyz85oMer0m/Gl5KOxcsWxkyQJbkjlxNkBLbbz57cDWtFpuqIkD+DL4Fy5+T1nh+Z72kExbxyF7lYdrMiZK6eHTUKaWiNH19RbsF7biemKGCbmMKvKF2Y17S2qAsPvNQKY1ghaSTbbItg1ghi1bPG6LLVrn4qYnCnLU3WVeawaQuppG/SwKElBjumg1YUzLoSUUgjOmRiUHqflzMoR0VSDhd39kGaSfSLllZbAl1VQS5nSWo3jMIzKPjHaTjWY/eIMtUxcFEVpVRRfGOXX69TLai29rp9aSjsjStt2+mG/nAff7IDIKE9uG8TFz94uMandHd4eN8zbEgjh43Pi+axdV6Yvj5sa1FXrPpwagaioqKioqKioqP9D/wD0id5UP+RGMgAAAABJRU5ErkJggg==" width="26" height="26" alt="" decoding="async">`,Easypaisa:`<img class="pl" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHAAAABwCAMAAADxPgR5AAAAYFBMVEX////+//7+/v79/f38/v38/Pzs7+7L3dN4zZwLwlcJw1cIwlcIwlUJwlMGw1Yov2gLwFcKwVcIwVUGv1NMr3YAsUddg20rKysFBQUDAwMBAgIBAQEAAQABAAAAAAIAAAC3BvZ3AAAGnklEQVR42u1Z53qDOBAE0RFgUURTLn7/t7zZFe64CDv34z5vki8OMR7N7myR8Lyvfe1rX/va1762wUQQHS0Q/wHY1ZUo+jNQsYDFSZL2sDRNkpgu/A1mQGgRoIZxfzQzDD2DfhwyCMAMYBZmGtmmmf8c+jT+MKQAu8SiAcaYE8N5GmfGJMiP4TEcHDktlK7MTBMWAsgPaRb0YoIbV9EWovj/kH6GJIKXwpmT2T80A0iQjD6AF/Vg9wSODCyH5G1EuHPYT/P+JRv347uIjDfuX7VpP6VvIQZueHDr/BbHQDjiAdEAMdheO+/hGXPfq0O8NR8jr1/HM8bM/LOunH6jUyMvMeNqYRltDZhRTldAp3lbGNH6kBCrZYxL6mgXc5uhcGoQfMqhExfqPk3imLsitaqVN22hCIWO83wtQdRo23MPRkX92g2jGTYIdYXguDd9wq0Ys4zg0QZyTBYlnzetDamBlB8vtG/MRKUSaOJ6DuiZ49m7twj1luDIzSBYGz0Y8Wf++TnJxpWhEJDofM6PVr2+7CCIBzMDcJ4XRIPk94RrDp7wkOOMFwWPvAGGhzvM3jmIFx41HL/7s6CAoPfmDBBrdUwM4dFHnACfNAHhoUSwS39/f20QHbtU5KXnEXwmu0jAH+eAoztgf15GEcJEBI8D8BZD4V1qdHpM0Er6EtAthoGXXAxp8z4V0VNJ/5BofheXuAFSCM89uh/jB5M8StxgJvvGsxvEG2XGjH10b48kjrXtokG55f2VZnjDkkaWDNftQ+x4txhf47nX0ttCOlEbPDWmgMzCxunt3OPcLQ7N/kw4M5EYB269B9dGMVrwuL/phxtqN2RKfdVcTvI2UcbhaMzsdo+zpeND6ePt9gXj09XFaWWPs4HgobjN68P1PE9s88p0amiL+rAsrZp/RDTGafDmxrlxewFE7IacATfNwVHk2zgOPHZSA351a7EFDxJNOeq8VyOxvgyIBOndjzMA2MdcTahqIT3A8sf8A3sGhxCkG45PAKgtRTqWSHrOteeAfK6waVdBgLtY+KcTEzgUCfgI0IxvHGNgoNmBYng6grJnQmbZK13Nx5R403I2JDZtRX0C1MkBkafD46kXHXpRytP+kLHsJmrkbrJxr+17AQC7KPAvzvVi8BzW9oujPWsjtYTBRsROK31RL4Qdgu3BJZVtawO2bkliO6XgAnVapYOFXqqV0leKw47/sP4oXiw6FAphg58m3jESbkVNq7rVtxq3p8/iYp45HkOHULdGKEPhzjDRLSjqe1klaHdIo4a4FnerdxtIQqYKPsUPEF+NiR/6iLxsQDL2fOeG3xFgRhxfvNe3gVe1Ki1J39WnuFUVWG740r2M19YVVpljnZ2jXxEOraXKMtXqLn7hXrwB/GSRWStYPG4+xf15DsRGK9zrP2QpQi/C+8GNvslyEo/w3ep3W9a4VRJJOrq4K/YA9JIdQpDnucwtorIad/CqEJ0uFa01zxXFhDwU3vD0A7oUp1qXRVFUVbUgAlDtnLYXnIp1DjdZv+qOyyV8C+O5m17wByap0m1WZoQHRElLJIap26xIqiurDOum9WaV1qpLLw+h7IOaTlORIKUsgLgDCm+PHfVln0KoJRnFEZ+IUqf1rqPnTYulabdrGY6CnUkJvKapy7qulXSL4Ek3DEgEVN1kWUWg1uyrVlKqK5llQJFNKwsANjVKRupexKmElxTEow5qiU/Oq4PRf/DZ+FJFIWXbtjm7BBTRTYVzn/LDAAWuzPOCWIIDC5+0jzjlRYNfSANcBTcANm0jmxL0ZF3pnetBlA2jHyM3mmIB5BRhvpI9TYCFrOuCrAFBYIJdhvjtki1dkU8UdxrRYUDWuyTJZ3AtORfXgNS0FlC2TQGGiOhmPEbstJSlykEKAiSD94pKNuRRCe4lcCjlG1k1iq7VVH034i2ISpWqIClkFpAZ1eADQnAivSBAWeNX3b6FZx+taV2VCm6t6xNgURNhiiXkAvEglkgciWRJvc3PSZYCQJW5VaS/M8CmaZAnDMjOBZ7KpCZ64t2nliEX57YipyIXQU2yT5HxNamFnInMqAFHrf4Djyyp/VDFrJB0lP6UdiiY9WIoNBU1Mb2jpvuRh7I+QaaYxtul4MChDVFtKHJScZnlDhZ6HzL7UL1TVD7hUsuU3dsSGDUSz3Vweiae0B4EdTt9ady1fO/JFLIV0m4vqDGRcauK+XIYeH9gvgjXaKDz+97fmQjCCFOG72PaiKIw+FOwr33ta1/72tf+p/Yv9QAm0nQ14GgAAAAASUVORK5CYII=" width="26" height="26" alt="" decoding="async">`};
const mbtn=(m,on,cb)=>`<button class="${on?'on':''}" onclick="pick(this,()=>{M='${m}';${cb||''}})">${PL[m]}<span>${m}</span></button>`;
const MSF=cb=>`<div class="ms">${mbtn('JazzCash',1,cb)}${mbtn('Easypaisa',0,cb)}</div>`,MS=MSF('');
async function rpc(n,a){const{error}=await sb.rpc(n,a);if(error){try{window.SFX&&SFX.play('error')}catch(e){}toast(error.message);return false}await load();return true}
const devId=()=>{try{let d=localStorage.getItem('ce_dev');if(!d){d=(window.crypto&&crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2,14));localStorage.setItem('ce_dev',d)}return d}catch(e){return ''}};
async function load(){
 if(!window.__dv){window.__dv=1;Promise.resolve(sb.rpc('register_device',{p_dev:devId()})).catch(()=>{})}
 const q=(t,f)=>f(sb.from(t).select('*'));
 const[a,b,c,d,e,f,g,h]=await Promise.all([
  sb.from('profiles').select('*').eq('id',U.id).single(),sb.from('settings').select('*'),
  sb.from('tasks').select('*').order('id',{ascending:false}),sb.from('submissions').select('*').order('id',{ascending:false}),
  sb.from('deposits').select('*').eq('user_id',U.id).order('id',{ascending:false}),
  sb.from('withdrawals').select('*').eq('user_id',U.id).order('id',{ascending:false}),
  sb.from('ledger').select('*').eq('user_id',U.id).order('id',{ascending:false}).limit(30),sb.rpc('get_referrals')]);
 if(a.error||!a.data){$('app').innerHTML=`<div class="card">Could not load your account.<div class="mute">${esc(a.error?.message||'Profile not found')}</div><button class="o w" style="margin-top:10px" onclick="logout()">Log out</button></div>`;return}
 P=a.data;try{if(P.is_admin)localStorage.setItem('ce_adm_uid',P.id);else localStorage.removeItem('ce_adm_uid')}catch(e){}if(P.is_admin&&!/[?&](edit|app)=1/.test(location.search)){$('app').innerHTML='<div class="ld0" role="status"><div class="ld0r"><img src="logo-c2.png?v=4" width="104" height="104" alt=""></div><div class="ld0t">CrownEarn</div><div class="ld0b"><i></i></div><div class="ld0s">Loading…</div></div>';location.replace('admin.html');return}
 D.cfg=Object.fromEntries((b.data||[]).map(x=>[x.key,+x.value]));D.tasks=c.data||[];D.subs=d.data||[];D.deps=e.data||[];D.wds=f.data||[];D.led=g.data||[];D.refs=h.data||[];draw()}
async function logout(){await sb.auth.signOut();location.reload()}
/* ---------- auth ---------- */
const EYE='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',EYE0='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path d="M3 3l18 18"/></svg>';
const PWF=(id,ph,ac)=>`<div class="pwb"><input id="${id}" type="password" placeholder="${ph}" autocomplete="${ac}"><button type="button" class="eye" aria-label="Show password" onclick="togglePw('${id}',this)">${EYE}</button></div>`;
async function openChangePw(){
 if($('cpw'))return;
 const d=document.createElement('div');d.id='cpw';d.className='ov';d.style.cssText='z-index:45;display:flex;align-items:center;justify-content:center;padding:18px';
 d.onclick=e=>{if(e.target===d)d.remove()};
 d.innerHTML=`<div class="sh" style="width:100%;max-width:360px;border-radius:22px;padding:20px"><div class="row"><div class="hd">${L('Change password','پاس ورڈ بدلیں')}</div><button class="o" style="padding:4px 12px" onclick="$('cpw').remove()" aria-label="Close">✕</button></div>
 <label>${L('Current password','موجودہ پاس ورڈ')}</label>${PWF('opw','Your current password','current-password')}
 <label>${L('New password','نیا پاس ورڈ')}</label>${PWF('npw','8+ characters','new-password')}
 <label>${L('Confirm new password','نئے پاس ورڈ کی تصدیق')}</label>${PWF('npw2','Re-enter the new password','new-password')}
 <button class="g w" style="margin-top:14px" onclick="doChangePw()">${L('Update password','پاس ورڈ اپڈیٹ کریں')}</button></div>`;
 document.body.appendChild(d);
}
async function doChangePw(){
 const op=$('opw').value,p=$('npw').value,p2=$('npw2').value;
 if(!op){toast(L('Enter your current password','اپنا موجودہ پاس ورڈ لکھیں'));return}
 if(p.length<8){toast(L('Password must be at least 8 characters','پاس ورڈ کم از کم 8 حروف کا ہو'));return}
 if(p!==p2){toast(L('Passwords do not match','دونوں پاس ورڈ ایک جیسے نہیں ہیں'));return}
 const{error:ve}=await sb.auth.signInWithPassword({email:U.email,password:op});
 if(ve){toast(L('Current password is incorrect','موجودہ پاس ورڈ غلط ہے'));return}
 const{error}=await sb.auth.updateUser({password:p});
 if(error){toast(error.message);return}
 if($('cpw'))$('cpw').remove();
 toast(L('Password updated','پاس ورڈ اپڈیٹ ہو گیا'));
}
let fpEmail='';
async function openForgotPw(){
 if($('fpw'))return;
 const d=document.createElement('div');d.id='fpw';d.className='ov';d.style.cssText='z-index:45;display:flex;align-items:center;justify-content:center;padding:18px';
 d.onclick=e=>{if(e.target===d)d.remove()};
 document.body.appendChild(d);fpStep1(d);
}
function fpStep1(d){
 d.innerHTML=`<div class="sh" style="width:100%;max-width:360px;border-radius:22px;padding:20px"><div class="row"><div class="hd">${L('Reset password','پاس ورڈ ری سیٹ کریں')}</div><button class="o" style="padding:4px 12px" onclick="$('fpw').remove()" aria-label="Close">\u2715</button></div>
 <div class="mute" style="margin:6px 0 10px">${L('We will email you an 8-digit code.','ہم آپ کو ای میل پر 8 ہندسوں کا کوڈ بھیجیں گے۔')}</div>
 <label>${L('Email','ای میل')}</label><input id="fpem" type="email" placeholder="you@email.com" value="${esc(($('em')&&$('em').value)||'')}">
 <button class="g w" style="margin-top:14px" onclick="fpSendOtp()">${L('Send code','کوڈ بھیجیں')}</button></div>`;
}
let fpBusy=false,fpLast=0,fpVerified=false;
function fpStat(k,msg){const e=$('fpst');if(!e)return;
 const c={sending:'var(--mute)',sent:'#16b980',err:'#e0475b'}[k]||'var(--mute)';
 e.style.color=c;e.innerHTML=(k==='sending'?'<span class="fpspin"></span>':k==='sent'?'\u2713 ':'')+esc(msg||'')+(k==='err'?` <a onclick="fpStep1($('fpw'))" style="text-decoration:underline">${L('Change email','ای میل بدلیں')}</a>`:'')}
async function fpSendOtp(resend){
 if(fpBusy){toast(L('Please wait, sending the code...','براہ کرم رکیں، کوڈ بھیجا جا رہا ہے...'));return}
 const inp=$('fpem'),em=resend===true?(fpEmail||''):((inp&&inp.value)||fpEmail||'').trim();
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){toast(L('Enter a valid email','درست ای میل لکھیں'));return}
 const wait=60-Math.floor((Date.now()-fpLast)/1000);
 if(resend===true&&wait>0){toast(L('Please wait '+wait+' seconds before asking for a new code','نیا کوڈ مانگنے سے پہلے '+wait+' سیکنڈ رکیں'));return}
 fpBusy=true;
 try{
  const d=$('fpw');
  /* screen changes at once; the e-mail is sent while the person already sees the code screen */
  if(d&&!$('fpotp')){fpEmail=em;fpStep2(d)}
  fpStat('sending',L('Sending the code... this can take up to 30 seconds.','کوڈ بھیجا جا رہا ہے... اس میں 30 سیکنڈ تک لگ سکتے ہیں۔'));
  const{error}=await sb.auth.resetPasswordForEmail(em);
  if(error){fpStat('err',/rate|limit|seconds/i.test(error.message)?L('Too many requests. Wait a few minutes and try again.','بہت زیادہ درخواستیں ہو گئیں۔ چند منٹ بعد دوبارہ کوشش کریں۔'):error.message);return}
  fpEmail=em;fpLast=Date.now();fpVerified=false;
  fpStat('sent',L('Code sent. Use the NEWEST email, a new code cancels the old one.','کوڈ بھیج دیا۔ سب سے نئی ای میل کا کوڈ استعمال کریں، نیا کوڈ پرانے کو ختم کر دیتا ہے۔'));
  try{const o=$('fpotp');if(o)o.focus()}catch(e){}
 }finally{fpBusy=false}
}
function fpStep2(d){
 d.innerHTML=`<div class="sh" style="width:100%;max-width:360px;border-radius:22px;padding:20px"><div class="row"><div class="hd">${L('Enter the code','کوڈ درج کریں')}</div><button class="o" style="padding:4px 12px" onclick="$('fpw').remove()" aria-label="Close">\u2715</button></div>
 <div class="mute" style="margin:6px 0 4px">${L('Code sent to','کوڈ بھیجا گیا')} ${esc(fpEmail)}</div>
 <div id="fpst" class="mute" style="margin:0 0 8px;font-size:13px;min-height:18px"></div>
 <label>${L('Code from your email','ای میل میں آیا کوڈ')}</label><input id="fpotp" inputmode="numeric" autocomplete="one-time-code" maxlength="14" placeholder="12345678" style="letter-spacing:5px;font-size:20px;text-align:center">
 <label>${L('New password','نیا پاس ورڈ')}</label>${PWF('fppw1','8+ characters','new-password')}
 <label>${L('Confirm new password','نئے پاس ورڈ کی تصدیق')}</label>${PWF('fppw2','Re-enter the new password','new-password')}
 <button class="g w" style="margin-top:14px" onclick="fpFinish()">${L('Reset password','پاس ورڈ ری سیٹ کریں')}</button>
 <div class="mute" style="margin-top:10px;text-align:center"><a onclick="fpSendOtp(true)">${L('Resend code','کوڈ دوبارہ بھیجیں')}</a></div></div>`;
}
async function fpFinish(){
 if(fpBusy)return;
 const otp=($('fpotp').value||'').replace(/\D/g,''),p=$('fppw1').value,p2=$('fppw2').value;
 if(!fpVerified&&!/^\d{6,10}$/.test(otp)){toast(L('Enter the code from your email','ای میل میں آیا کوڈ درج کریں'));return}
 if(p.length<8){toast(L('Password must be at least 8 characters','پاس ورڈ کم از کم 8 حروف کا ہو'));return}
 if(p!==p2){toast(L('Passwords do not match','دونوں پاس ورڈ ایک جیسے نہیں ہیں'));return}
 fpBusy=true;
 try{
  /* a code works only ONCE. If the password step fails afterwards, the person is already verified, so we do not ask Supabase for the code again */
  if(!fpVerified){
   const{error:ve}=await sb.auth.verifyOtp({email:fpEmail,token:otp,type:'recovery'});
   if(ve){toast(/expired|invalid/i.test(ve.message)?L('Wrong or expired code. Use the code from the NEWEST email, or ask for a new code.','کوڈ غلط ہے یا ختم ہو چکا۔ سب سے نئی ای میل کا کوڈ استعمال کریں یا نیا کوڈ منگوائیں۔'):ve.message);return}
   fpVerified=true;
  }
  const{error}=await sb.auth.updateUser({password:p});
  if(error){toast(/different|same/i.test(error.message)?L('The new password must be different from the old one. The code is already accepted, just type another password.','نیا پاس ورڈ پرانے سے مختلف ہو۔ کوڈ قبول ہو چکا ہے، بس دوسرا پاس ورڈ لکھیں۔'):error.message+(L(' (code already accepted, just fix the password and press the button again)',' (کوڈ قبول ہو چکا ہے، پاس ورڈ ٹھیک کر کے دوبارہ بٹن دبائیں)')));return}
  fpVerified=false;
  if($('fpw'))$('fpw').remove();
  try{window.SFX&&SFX.play('success')}catch(e){}
  toast(L('Password changed ✅','پاس ورڈ بدل گیا ✅'));
 }finally{fpBusy=false}
}

function togglePw(id,b){const i=$(id),s=i.type==='password';i.type=s?'text':'password';b.innerHTML=s?EYE0:EYE;b.setAttribute('aria-label',s?'Hide password':'Show password')}
function guideHtml(t){const o=[];let ul=[];const fl=()=>{if(ul.length){o.push('<ul>'+ul.map(x=>'<li>'+x+'</li>').join('')+'</ul>');ul=[]}};String(t||'').split(/\r?\n/).forEach(l=>{l=l.trim();if(!l){fl();return}if(l.startsWith('# ')){fl();o.push('<h3>'+esc(l.slice(2))+'</h3>')}else if(l.startsWith('- ')){ul.push(esc(l.slice(2)))}else{fl();o.push('<p>'+esc(l)+'</p>')}});fl();return o.join('')}
async function guideGet(){const c0=window.__gd;if(c0){if(Date.now()-c0.t>=3e5&&!window.__gdb){window.__gdb=1;_guideFetch().then(()=>{window.__gdb=0},()=>{window.__gdb=0})}return c0}return _guideFetch()}
async function _guideFetch(){try{const{data}=await sb.from('settings').select('key,text_value').in('key',['help_guide','help_guide_ur','guide_mode','guide_images','guide_pages']);const m=Object.fromEntries((data||[]).map(r=>[r.key,r.text_value||'']));window.__gd={t:Date.now(),en:m.help_guide||'',ur:m.help_guide_ur||'',mode:m.guide_mode||'text',images:(m.guide_images||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean),pages:(()=>{try{const a=JSON.parse(m.guide_pages||'[]');return Array.isArray(a)?a:[]}catch(e){return[]}})()}}catch(e){window.__gd={t:Date.now(),en:'',ur:'',mode:'text',images:[],pages:[]}}return window.__gd}
const guideTxt=g=>{let ur=false;try{ur=localStorage.getItem('lang')==='ur'}catch(e){}return ur?(g.ur||g.en):(g.en||g.ur)};

function guideSlides(g){
 if(g.pages&&g.pages.length){let ur=false;try{ur=localStorage.getItem('lang')==='ur'}catch(e){}return g.pages.map(pg=>{const t=ur?(pg.tu||pg.te):(pg.te||pg.tu),x=ur?(pg.xu||pg.xe):(pg.xe||pg.xu);return (t?'<h3>'+esc(t)+'</h3>':'')+(pg.i?'<img src="'+esc(logoUrl(pg.i))+'" alt="" style="width:100%;max-height:300px;object-fit:contain;border-radius:14px;display:block;margin:6px 0 10px">':'')+guideHtml(x||'')})}
 if(g.mode==='image'&&g.images&&g.images.length)return g.images.map(u=>'<img src="'+esc(u)+'" alt="" style="width:100%;border-radius:16px;display:block" loading="lazy">');
 const t=guideTxt(g);if(!t)return[];
 const parts=t.split(/\n(?=# )/).map(x=>x.trim()).filter(Boolean);
 return (parts.length?parts:[t]).map(p=>guideHtml(p));
}
function _obOpen(){if(window.__obShown)return;let t=0;try{t=+localStorage.getItem('ce_ob_pend')||0;localStorage.removeItem('ce_ob_pend')}catch(e){}if(!t||Date.now()-t>18e5)return;window.__obShown=1;showOnboarding()}
async function showOnboarding(){
 try{
  let g=await guideGet();let slides=guideSlides(g);if(!slides.length){try{window.__gd=null;g=await guideGet();slides=guideSlides(g)}catch(e){}}if(!slides.length)return;
  let i=0;
  const id='vob';if(document.getElementById(id))return;
  const wrap=document.createElement('div');wrap.id=id;
  wrap.style.cssText='position:fixed;inset:0;z-index:95;background:rgba(2,6,20,.9);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:18px';
  document.body.appendChild(wrap);
  const paint=()=>{
   const dots=slides.map((_,k)=>'<span style="width:'+(k===i?'18px':'6px')+';height:6px;border-radius:99px;background:'+(k===i?'linear-gradient(90deg,#ffe9ad,#f3c969)':'rgba(255,255,255,.22)')+';transition:.2s"></span>').join('');
   wrap.innerHTML='<div style="width:100%;max-width:380px;max-height:86vh;display:flex;flex-direction:column;background:var(--card,#0c1530);border:1px solid var(--gold,#f3c969);border-radius:26px;box-shadow:0 18px 50px rgba(0,0,0,.55),0 0 0 1px rgba(243,201,105,.2);overflow:hidden">'
    +'<div style="display:flex;align-items:center;gap:8px;padding:16px 16px 0"><span style="width:30px;height:30px;border-radius:9px;background:linear-gradient(145deg,#ffe9ad,#f3c969);display:grid;place-items:center;flex:none"><img src="logo-c2.png?v=4" width="30" height="30" alt="" style="object-fit:cover;border-radius:9px"></span><b style="color:var(--ink,#eaf0ff);flex:1">How CrownEarn works</b><button id="'+id+'x" aria-label="Skip" style="background:none;border:0;color:var(--mute,#8d9abd);font-size:20px;line-height:1;cursor:pointer;padding:4px 6px">\u2715</button></div>'
    +'<div style="flex:1;overflow:auto;padding:14px 18px" class="gd">'+slides[i]+'</div>'
    +'<div style="padding:14px 18px 18px">'
    +'<div style="display:flex;justify-content:center;gap:6px;margin-bottom:14px">'+dots+'</div>'
    +'<div style="display:flex;gap:10px">'
    +(i>0?'<button id="'+id+'b" style="flex:1;border:1px solid var(--line,rgba(255,255,255,.16));background:transparent;color:var(--ink,#eaf0ff);border-radius:13px;padding:12px 0;font:700 14px inherit;cursor:pointer">Back</button>':'')
    +'<button id="'+id+'n" style="flex:2;border:0;border-radius:13px;padding:12px 0;font:700 14px inherit;cursor:pointer;color:#4a3200;background:linear-gradient(135deg,#ffe9ad,#f3c969)">'+(i<slides.length-1?'Next':'Get started')+'</button>'
    +'</div></div></div>';
   document.getElementById(id+'x').onclick=close_;
   const bk=document.getElementById(id+'b');if(bk)bk.onclick=()=>{i--;paint()};
   document.getElementById(id+'n').onclick=()=>{if(i<slides.length-1){i++;paint()}else close_()};
  };
  const close_=()=>{const w=document.getElementById(id);if(w)w.remove()};
  wrap.onclick=e=>{if(e.target===wrap)close_()};
  paint();
 }catch(e){}
}

async function openGuide(){const gg=await guideGet(),t=guideTxt(gg),hasP=!!(gg.pages&&gg.pages.length);if(!t&&!hasP){_openHelpChat();return}if($('gdp'))return;const d=document.createElement('div');d.id='gdp';d.className='ov';d.style.cssText='z-index:40;display:flex;align-items:center;justify-content:center;padding:16px';d.onclick=e=>{if(e.target===d)d.remove()};d.innerHTML='<div class="sh" style="width:100%;max-width:420px;max-height:84vh;border-radius:22px;display:flex;flex-direction:column;overflow:hidden"><div class="row" style="padding:14px 14px 0"><div class="hd" style="font-size:20px">How to use CrownEarn</div><button class="o" style="padding:4px 12px" onclick="$(\'gdp\').remove()" aria-label="Close">✕</button></div><div class="gd" style="flex:1;overflow:auto;padding:10px 14px">'+(hasP?guideSlides(gg).join('<hr style="border:0;border-top:1px solid var(--line);margin:14px 0">'):guideHtml(t))+'</div></div>';document.body.appendChild(d)}
let ptTimer=0,ptI=0;
function payToast(list){ptTimer=(ptTimer||0)+1;const gen=ptTimer;const old=document.getElementById('ptoast');if(old)old.remove();if(!list||!list.length)return;
 const mask=n=>{const c=Array.from(String(n||'?').trim())[0]||'?';return c.toUpperCase()+'\u2022\u2022\u2022'};
 const alive=()=>gen===ptTimer&&document.getElementById('proof');
 const step=()=>{if(!alive()){const o=document.getElementById('ptoast');if(o)o.remove();return}
  const p=list[ptI%list.length];ptI++;let t=document.getElementById('ptoast');if(!t){t=document.createElement('div');t.id='ptoast';t.className='ptoast';t.setAttribute('aria-live','polite');document.body.appendChild(t)}
  const m=mask(p.name);t.innerHTML='<span class="pa">'+esc(m.charAt(0))+'</span><span class="pt"><span class="pl">'+L('Withdrawal','ودڈرا')+'</span><span class="pn"><bdi>'+esc(m)+'</bdi><i class="pdots"></i><b>PKR '+esc(p.amt)+'</b></span></span><span class="pk">\u2713</span>';
  requestAnimationFrame(()=>requestAnimationFrame(()=>t.classList.add('on')));
  setTimeout(()=>{if(gen!==ptTimer)return;t.classList.remove('on');setTimeout(()=>{if(gen===ptTimer)step()},1300)},3600)};
 setTimeout(()=>{if(gen===ptTimer)step()},1500)}
async function proofLoad(){try{const[b,c]=await Promise.all([sb.rpc('recent_payouts'),sb.from('settings').select('text_value').eq('key','proof_list').maybeSingle()]);let pk=[];try{pk=JSON.parse((c&&c.data&&c.data.text_value)||'[]')}catch(x){}const list=(Array.isArray(pk)&&pk.length)?pk.map(x=>({name:x.n,amt:x.a})):(Array.isArray(b.data)?b.data:[]),e=$('proof');if(!e)return;if(!list.length)return;
 e.innerHTML=`<div class="paywith"><span>Withdraw to</span>${PL.JazzCash}${PL.Easypaisa}</div>`;payToast(list)}catch(e){}}
function authScreen(){$('nav').innerHTML='';$('app').innerHTML=`<div class="card" style="text-align:center;margin-top:30px">${mascot(96,'login')}<div class="hd" style="font-size:30px">CrownEarn</div><div class="mute">Complete tasks. Earn rewards. Withdraw to PKR.</div><div style="text-align:start">${mode==='signup'?`<label>Your name</label><input id="nm" placeholder="Name"><label>Referral code (optional)</label><input id="rf" value="${esc(REF)}" placeholder="Optional">`:''}<label>Email</label><input id="em" type="email" placeholder="you@email.com" autocomplete="email"><label>Password</label>${PWF('pw',mode==='signup'?'8+ characters':'Password',mode==='signup'?'new-password':'current-password')}${mode==='signup'?'<label>Confirm password</label>'+PWF('pw2','Re-enter your password','new-password'):'<div style="text-align:end;margin-top:6px"><a onclick="openForgotPw()" style="font-size:13px;color:var(--pri)">'+L('Forgot password?','پاس ورڈ بھول گئے؟')+'</a></div>'}</div><button class="g w" style="margin-top:16px" onclick="doAuth()">${mode==='signup'?'Create account':'Log in'}</button><p class="mute" style="margin-top:12px">${mode==='signup'?'Already have an account?':'New here?'} <a href="#" onclick="mode='${mode==='signup'?'login':'signup'}';auth();return false" style="color:var(--pri);font-weight:700">${mode==='signup'?'Log in':'Create account'}</a></p><div id="proof"></div></div>`;proofLoad();googleBtn()}
const GSVG='<svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.2 5.5-4.7 7.2l7.6 5.9c4.4-4.1 6.9-10.1 6.9-17.6z"/><path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.4 0 20.1 0 24s.9 7.6 2.6 10.8l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>';
async function googleBtn(){try{const{data}=await sb.from('settings').select('value').eq('key','google_login').maybeSingle();if(!data||+data.value!==1)return;const b=document.querySelector('#app button.g.w');if(!b||document.getElementById('gb'))return;b.insertAdjacentHTML('afterend','<div id="gb"><div class="orsep"><span>'+L('or','یا')+'</span></div><button type="button" class="gbtn" onclick="googleLogin()">'+GSVG+'<span>'+L('Continue with Google','گوگل کے ساتھ جاری رکھیں')+'</span></button></div>')}catch(e){}}
async function googleLogin(){{const ag=$('ce_agree');if(mode==='signup'&&ag&&!ag.checked){toast(L('Please tick "I agree" to the Terms & Conditions','براہِ کرم شرائط و ضوابط پر اتفاق کا نشان لگائیں'));return}}try{if(mode==='signup'&&REF)localStorage.setItem('ce_ref',REF)}catch(e){}try{localStorage.setItem('ce_ob_pend',String(Date.now()))}catch(e){}const{error}=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname}});if(error){try{localStorage.removeItem('ce_ob_pend')}catch(e){}toast(error.message)}}
async function applyRef(){try{const r=localStorage.getItem('ce_ref');if(r){localStorage.removeItem('ce_ref');await sb.rpc('apply_referral',{p_ref:r})}}catch(e){}}
/* Full-screen "please wait" with the logo, shown from the click until the account data is loaded (or an error). */
function ceBusy(msg){let o=$('cebusy');if(!o){o=document.createElement('div');o.id='cebusy';o.setAttribute('role','status');o.setAttribute('aria-live','polite');o.innerHTML='<div class="cbx"><span class="cbl"><i class="cbs"></i><img src="logo-mark.svg?v=17" alt=""></span><b></b></div>';document.body.appendChild(o)}o.querySelector('b').textContent=msg||'';o.classList.add('on')}
function ceIdle(){const o=$('cebusy');if(o)o.classList.remove('on')}
async function doAuth(){try{await doAuthRun()}finally{ceIdle()}}
async function doAuthRun(){const em=$('em').value.trim(),pw=$('pw').value;
 if(!em||pw.length<6){toast('Enter your email and a password of 6+ characters');return}
 if(mode==='signup'){if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){toast('Enter a valid email');return}
  if(pw.length<8){toast(L('Password must be at least 8 characters','پاس ورڈ کم از کم 8 حروف کا ہو'));return}
  if(pw!==$('pw2').value){toast('Passwords do not match');return}
  {const ag=$('ce_agree');if(ag&&!ag.checked){toast(L('Please tick "I agree" to the Terms & Conditions','براہِ کرم شرائط و ضوابط پر اتفاق کا نشان لگائیں'));ag.focus();return}}
  ceBusy(L('Creating your account…','اکاؤنٹ بن رہا ہے…'));
  const{data,error}=await sb.auth.signUp({email:em,password:pw,options:{data:{name:($('nm').value.trim()||'Friend').slice(0,40),ref:($('rf').value||'').trim(),dev:devId()}}});
  if(error){toast(error.message);return}
  if(!data.session){toast('Check your email to confirm, then log in');mode='login';auth();return}U=data.user}
 else{ceBusy(L('Signing you in…','لاگ اِن ہو رہا ہے…'));const{data,error}=await sb.auth.signInWithPassword({email:em,password:pw});if(error){toast(error.message);return}U=data.user}
 await load();window.__obShown=1;showOnboarding()}
/* ---------- tasks ---------- */
const avail=()=>D.tasks.filter(t=>t.status==='live'&&t.owner!==U.id&&t.done_count<t.slots);

/* ---------- views ---------- */
function homeView(){const today=new Date(Date.now()+18e6).toISOString().slice(0,10),yest=new Date(Date.now()+18e6-864e5).toISOString().slice(0,10);
 const cl=P.last_claim===today,alive=cl||P.last_claim===yest,n=cl?P.streak:(alive?P.streak+1:1),filled=cl?((n-1)%7+1):((n-1)%7),bonus=n%7===0?200:(D.cfg.daily_bonus||50);
 const left=Math.max(0,MINW()-P.points),pct=Math.min(100,P.points/MINW()*100),av=avail();
 const days=[...Array(7)].map((_,i)=>`<b class="${i<filled?'d':(i===filled&&!cl?'t':'')}">${i<filled?'✔':(i===6?'🎁':i+1)}</b>`).join('');
 return `<div class="top"><div><div class="brand" aria-label="CrownEarn"><i class="lg">${window.ceLogoFx?ceLogoFx(48):'<img src="logo-mark.svg?v=17" alt="" width="40" height="43">'}</i><span class="bn">CrownEarn</span></div><div class="hd">Hello, ${esc(P.name)} 👋</div><div class="mute">How much will you earn today?</div></div><span class="chip">🪙 ${P.points}</span></div>
<div class="hero lvh" id="lvc" role="button" tabindex="0">${window.CE_lvHero?CE_lvHero():''}</div>
<div class="card"><div class="row"><b>Daily bonus 🎁</b><span class="tag">${alive?P.streak:0}-day streak 🔥</span></div><div class="days">${days}</div><button class="${cl?'o':'g'} w" ${cl?'disabled':''} onclick="claim()">${cl?'Come back tomorrow':'Claim daily bonus +'+bonus}</button></div>
<div class="qa"><button onclick="go('wallet')"><span class="ib"><svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg></span>Withdraw</button><button onclick="go('refer')"><span class="ib"><svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.5 3-6 6-6s6 2.5 6 6M16 5a3.5 3.5 0 0 1 0 6.5M18 14c2 .8 3 2.8 3 6"/></svg></span>Referral</button><button onclick="window.LuckyDraw&&LuckyDraw.open()"><span class="ib"><svg viewBox="0 0 24 24"><path d="M4 9h16v4H4zM6 13v7h12v-7M12 9v11M12 9c-3 0-4-4-1-4 2 0 1 4 1 4zm0 0c3 0 4-4 1-4-2 0-1 4-1 4z"/></svg></span>Lucky Draw</button></div>
<div class="sec">Tasks for you</div>${av.slice(0,2).map(taskCard).join('')||emptyCard('📭','No tasks right now. Check back soon!')}${av.length?'<button class="o w" style="margin-top:12px" onclick="go(\'tasks\')">See all tasks</button>':''}`}

/* ===== app2 ===== */

function calc(){const p=+$('pr').value||0,n=+$('nw').value||0;$('sm').innerHTML=`Total cost: <b>PKR ${p*n}</b>`}

const ST={review:'Under review',live:'Live ✅',closed:'Completed',rejected:'Rejected'};
function createView(){const mine=D.tasks.filter(t=>t.owner===U.id),ids=new Set(mine.map(t=>t.id)),rev=D.subs.filter(s=>s.status==='pending'&&ids.has(s.task_id)&&s.user_id!==U.id);
 return `<div class="hd" style="margin:4px 2px">Add your task 📣</div><div class="mute" style="margin:0 2px">Paste your link, set the price, and people will complete it for you</div>
<div class="card"><div class="row"><b>${L('Money for tasks','ٹاسک کے لیے رقم')}</b><button class="g" onclick="openD()">Deposit</button></div><div class="two" style="margin-top:10px"><div class="mbx"><small>${L('Task credit','ٹاسک کریڈٹ')}</small><b>PKR ${P.credit_pkr}</b></div><div class="mbx"><small>${L('My earnings','میری کمائی')}</small><b>PKR ${Math.floor(P.points*rate())}</b></div></div></div>
<div class="card"><label style="margin-top:0">Task type</label><div class="tp">${Object.keys(ICON).map(x=>`<button class="${T===x?'on':''}" onclick="pick(this,()=>T='${x}')">${x}</button>`).join('')}</div>
<div class="warn">App installs, sign-ups and surveys work best. Follow, subscribe or view tasks on YouTube or TikTok can break their policies.</div>
<label>Task title</label><input id="tt" maxlength="80" placeholder="e.g. Install my app and open it"><label>Link</label><input id="lk" placeholder="https://">
<div class="two"><div><label>Price per task (PKR)</label><input id="pr" inputmode="numeric" value="5" oninput="calc()"></div><div><label>Number of people</label><input id="nw" inputmode="numeric" value="20" oninput="calc()"></div></div>
<div class="sum" id="sm">Total cost: <b>PKR 100</b></div><label>${L('Pay from','ادائیگی کہاں سے')}</label><div class="tp" id="srcp"><button class="${SRC==='auto'?'on':''}" onclick="pick(this,()=>SRC='auto')">${L('Auto','خودکار')}</button><button class="${SRC==='credit'?'on':''}" onclick="pick(this,()=>SRC='credit')">${L('Task credit','ٹاسک کریڈٹ')}</button><button class="${SRC==='earn'?'on':''}" onclick="pick(this,()=>SRC='earn')">${L('My earnings','میری کمائی')}</button></div><div class="mute" style="font-size:12px;margin-top:6px;line-height:1.5">${L('Auto uses your task credit first, then your earnings. Earnings are converted at your normal rate. If a task is refunded, the money comes back as task credit.','خودکار پہلے ٹاسک کریڈٹ، پھر آپ کی کمائی استعمال کرتا ہے۔ کمائی عام ریٹ پر بدلی جاتی ہے۔ ٹاسک واپس ہو تو رقم ٹاسک کریڈٹ میں لوٹتی ہے۔')}</div><button class="g w" style="margin-top:14px" onclick="mk()">Create task</button></div>
${rev.length?`<div class="sec">Proofs to review</div>${rev.map(s=>{const t=mine.find(x=>x.id===s.task_id);return `<div class="card"><b>${esc(t.title)}</b><div class="mute" style="word-break:break-all">Proof: ${esc(s.proof)}</div><div class="two" style="margin-top:10px"><button onclick="rv(${s.id},true)">Approve</button><button class="o" onclick="rejectProof(${s.id})">${L('Reject','رد کریں')}</button></div></div>`}).join('')}`:''}
${mine.length?`<div class="sec">My tasks</div>${mine.map(m=>`<div class="card"><div class="row"><b>${esc(m.title)}</b><span class="tag">${esc(m.kind)}</span></div><div class="mute">PKR ${m.price_pkr} per task · ${m.slots} people · ${ST[m.status]}</div><div class="pb" style="background:var(--soft);height:12px"><i style="width:${m.done_count/m.slots*100}%"></i></div><div class="mute">${m.done_count} / ${m.slots} done</div>${m.status==='live'&&m.done_count<m.slots?`<button class="o" style="margin-top:10px" onclick="closeMine(${m.id})">${L('Close task & refund','ٹاسک بند کریں اور رقم واپس لیں')}</button>`:''}</div>`).join('')}`:''}`}
const closeMine=async id=>{const m=D.tasks.find(x=>x.id===id);if(!m)return;const left=m.slots-m.done_count;
 if(!await uiConfirm(L('Close this task?','یہ ٹاسک بند کریں؟'),L(`The ${left} unused spots will be refunded: PKR ${m.price_pkr*left} back to your task credit.`,`باقی ${left} جگہوں کے PKR ${m.price_pkr*left} آپ کے ٹاسک کریڈٹ میں واپس آ جائیں گے۔`),L('Close & refund','بند کریں اور رقم لیں'),true))return;
 const{data,error}=await sb.rpc('owner_close_task',{p_id:id});if(error){toast(error.message);return}
 await load();toast(L(`Task closed. PKR ${data} refunded.`,`ٹاسک بند ہو گیا۔ PKR ${data} واپس مل گئے۔`))};
const rv=async(id,ok)=>{if(await rpc('review_submission',{p_id:id,p_ok:ok}))toast(ok?'Approved. Points sent to the user.':'Rejected.')};
/* Rejecting someone's proof needs a reason. The admin checks every rejection, so the worker is treated fairly. */
let RJR=[];
function rejectProof(id){
 RJR=[L('The screenshot is not clear','اسکرین شاٹ واضح نہیں ہے'),L('The task was not completed','ٹاسک مکمل نہیں ہوا'),L('Wrong account or name','غلط اکاؤنٹ یا نام'),L('The same proof was used twice','ایک ہی ثبوت دوبارہ لگایا گیا')];
 sheet(L('Reject this proof','یہ ثبوت رد کریں'),L('The worker will see your reason. The admin also checks every rejection, so reject only if the task was really not done.','کام کرنے والے کو آپ کی وجہ نظر آئے گی۔ ایڈمن ہر رد شدہ ثبوت خود بھی جانچتا ہے، اس لیے صرف تب رد کریں جب ٹاسک واقعی نہ ہوا ہو۔'),
  `<div class="tp" style="margin-top:12px">${RJR.map((r,i)=>`<button onclick="rjPick(${i})">${esc(r)}</button>`).join('')}</div><label>${L('Reason','وجہ')}</label><input id="rjr" maxlength="120" placeholder="${L('Write why you are rejecting it','لکھیں کہ رد کیوں کر رہے ہیں')}">`,L('Reject','رد کریں'),`rjSend(${id})`)}
function rjPick(i){const e=$('rjr');if(e)e.value=RJR[i]||''}
async function rjSend(id){const v=(($('rjr')||{}).value||'').trim();if(v.length<3){toast(L('Please write the reason','براہ کرم وجہ لکھیں'));return}
 if(await rpc('review_submission',{p_id:id,p_ok:false,p_reason:v})){closeW();toast(L('Rejected. The admin will check it.','رد ہو گیا۔ ایڈمن اسے جانچے گا۔'))}}
async function appealSub(id){
 if(!await uiConfirm(L('Ask the admin to check?','ایڈمن سے جانچ کروائیں؟'),L('The admin will look at your proof and the owner\'s reason. If your work was done, you get your points.','ایڈمن آپ کا ثبوت اور مالک کی وجہ دیکھے گا۔ اگر آپ کا کام ہوا تھا تو آپ کو پوائنٹس مل جائیں گے۔'),L('Ask admin','ایڈمن سے کہیں')))return;
 if(await rpc('appeal_submission',{p_id:id}))toast(L('Sent. The admin will check it.','بھیج دیا۔ ایڈمن جانچے گا۔'))}
async function claim(){const b=document.querySelector('.days+button');if(b)b.disabled=true;
 const{data,error}=await sb.rpc('claim_bonus');if(error){toast(error.message);if(b)b.disabled=false;return}await load();win('Daily bonus claimed 🎁','+'+data+' points · keep your streak going!','coin')}
const openW=()=>{M='JazzCash';sheet('Withdraw',`You will receive: <b>PKR ${rs(P.points)}</b>`,MS+'<label>Account number</label><input id="ph" inputmode="numeric" maxlength="11" placeholder="03XXXXXXXXX"><div class="mute" style="margin-top:6px">Double-check your number before sending.</div>','Send request','confirmW()')};

const openD=()=>{M='JazzCash';sheet('Make a deposit','Send the money, enter the transaction ID, and your credit is added after review.',MS+`<div class="sum">Send money to this number:<br><b dir="ltr">${esc(D.cfg.pay_number||'03XX-XXXXXXX')}</b></div><label>Amount (PKR)</label><input id="da" inputmode="numeric" placeholder="500"><label>Transaction ID</label><input id="dt" placeholder="1234567890">`,'Send request','reqD()')};
async function reqD(){const a=+$('da').value,t=($('dt').value||'').trim(),f=$('dpf')&&$('dpf').files[0],need=(D.cfg.dep_need_shot??1)!==0;
 if(!(a>=(D.cfg.min_deposit||100))){toast('Minimum deposit is PKR '+(D.cfg.min_deposit||100));return}
 if(need&&!f){toast('Attach the payment screenshot first');return}
 if(!f&&t.length<6){toast('Enter the transaction ID');return}
 if(t&&t.length<6){toast('The transaction ID is too short. Leave it empty if you do not have one.');return}
 const btn=document.querySelector('.sh .g'),lb=btn?btn.textContent:'',reset=()=>{if(btn){btn.disabled=false;btn.textContent=lb}};if(btn){btn.disabled=true;btn.textContent='Sending…'}
 try{let proof=null;
  if(f){const path=U.id+'/dep-'+Date.now()+'.jpg',up=await sb.storage.from('proofs').upload(path,await shrink(f),{contentType:'image/jpeg'});if(up.error)throw up.error;proof='file:'+path}
  if(await rpc('request_deposit',{p_method:M,p_amount:a,p_txn:t,p_proof:proof})){closeW();tab='wallet';draw();try{window.SFX&&SFX.play('success')}catch(e){}toast('Request sent. Waiting for approval.')}else reset()}
 catch(e){toast(upMsg(e)||'Upload failed');reset()}}
const TAG={pending:'<span class="tag">Pending</span>',approved:'<span class="tag">Approved ✔</span>',paid:'<span class="tag">Paid ✔</span>',rejected:'<span class="tag" style="background:#ffe0e6;color:#c0392b">Rejected</span>'};
const refLink=()=>location.origin+location.pathname+(P&&P.ref_code?'?ref='+P.ref_code:'');
function copyRef(){const l=refLink();(navigator.clipboard?navigator.clipboard.writeText(l):Promise.reject()).then(()=>toast('Link copied'),()=>prompt('Copy your link:',l))}

const tabs=[['home','🏠','Home'],['tasks','📋','Tasks'],['create','➕','Add Task'],['wallet','👤','Profile']];

/* The app starts in boot.js, after every module is loaded. */

/* ===== app3 ===== */
/* CrownEarn extras: screenshot proofs, task pictures, Help chat, fresh deposit number */
let unread=0,helpRef='General',flt='All';
document.head.insertAdjacentHTML('beforeend','<meta name="theme-color" content="#6a4cf5"><link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Ccircle cx=%2750%27 cy=%2750%27 r=%2744%27 fill=%27%23ffc83d%27 stroke=%27%23d99a00%27 stroke-width=%276%27/%3E%3Ccircle cx=%2738%27 cy=%2745%27 r=%275%27 fill=%27%234a3200%27/%3E%3Ccircle cx=%2762%27 cy=%2745%27 r=%275%27 fill=%27%234a3200%27/%3E%3Cpath d=%27M40 58Q50 70 60 58%27 stroke=%27%234a3200%27 stroke-width=%274%27 fill=%27none%27/%3E%3C/svg%3E">');
tabs.length=0;tabs.push(['home','🏠','Home'],['tasks','📋','Tasks'],['refer','🤝','Referral'],['wallet','👛','Wallet']);
function inviteCard(){return ''}



const upMsg=e=>{const m=String((e&&e.message)||e||'');return /exceed|size|large|payload|413/i.test(m)?'That picture is too big. Please choose a smaller picture.':m};
const shrink=async(f,mx=1280,q=.72)=>{const b=await createImageBitmap(f),s=Math.min(1,mx/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*s);c.height=Math.round(b.height*s);c.getContext('2d').drawImage(b,0,0,c.width,c.height);return new Promise(r=>c.toBlob(r,'image/jpeg',q))};
const logoUrl=p=>sb.storage.from('logos').getPublicUrl(p).data.publicUrl;
function proofHtml(p){p=String(p||'');if(!p.startsWith('file:'))return esc(p);const[f,...n]=p.slice(5).split('|');return `<button class="o" style="padding:4px 12px" data-f="${esc(f)}" onclick="viewP(this.dataset.f)">View screenshot</button> ${esc(n.join(' '))}`}
async function viewP(f){const{data,error}=await sb.storage.from('proofs').createSignedUrl(f,300);if(error){toast(error.message);return}const d=document.createElement('div');d.className='ov mid';d.onclick=()=>d.remove();d.innerHTML=`<img src="${data.signedUrl}" alt="Proof screenshot" style="max-width:100%;max-height:90vh;border-radius:14px">`;document.body.appendChild(d)}
function taskCard(t,k){const s=D.subs.find(x=>x.task_id===t.id&&x.user_id===U.id);
 const b=!s?`<button onclick="openS2(${t.id})">Submit proof</button>`:s.status==='pending'?'<span class="tag">Under review</span>':s.status==='approved'?'<span class="tag">Done ✔</span>':`<span style="text-align:right"><span class="tag" style="background:#ffe0e6;color:#c0392b">Rejected</span>${s.reason?`<div class="mute" style="font-size:12px;max-width:140px">${esc(s.reason)}</div>`:''}${s.rej_by?(s.appealed?`<div class="mute" style="font-size:12px;margin-top:4px">🔎 ${L('Admin is checking','ایڈمن جانچ رہا ہے')}</div>`:(Date.now()-new Date(s.rej_at||0)<6048e5?`<div style="margin-top:4px"><button class="o" onclick="appealSub(${s.id})" style="padding:4px 12px;font-size:13px">${L('Ask admin to check','ایڈمن سے جانچ کروائیں')}</button></div>`:'')):''}${(s.tries||1)<3?`<div style="margin-top:4px"><button onclick="openS2(${t.id})" style="padding:4px 12px;font-size:13px">Try again</button></div>`:''}</span>`;
 const ic=t.logo?`<img class="ic" alt="" src="${esc(logoUrl(t.logo))}" style="object-fit:cover;padding:0" onerror="this.outerHTML='<span class=&quot;ic c${k%4}&quot;>${ICON[t.kind]||'⭐'}</span>'">`:`<span class="ic c${k%4}">${ICON[t.kind]||'⭐'}</span>`;
 const left=t.slots>0?Math.max(0,t.slots-(t.done_count||0)):null,pct=t.slots>0?Math.min(100,Math.round((t.done_count||0)/t.slots*100)):0;
 return `<div class="card tk"><div class="tkh">${ic}<div class="tkm"><div class="tkt">${esc(t.title)}</div><div class="tks">${t.kind?`<span class="tkk">${esc(t.kind)}</span>`:''}${left!==null?`<span class="tkl${left===0?' full':''}">${left===0?L('Full','مکمل'):left+' '+L('left','باقی')}</span>`:''}</div></div></div><div class="tkr"><span class="rw">+${t.reward_points} pts · PKR ${rs(t.reward_points)}</span>${left!==null?`<span class="tkp" aria-hidden="true"><i style="width:${pct}%"></i></span>`:''}</div><div class="tact">${t.link?`<a class="bt" href="${esc(t.link)}" target="_blank" rel="noopener noreferrer">Open</a>`:''}${b}</div>${HOW(t)}</div>`}
const HOW=t=>(t&&(t.steps||t.example))?`<details class="how"><summary>📋 ${L('How to do it','کیسے کرنا ہے')}</summary><div class="hb${t.steps&&t.example?' two':''}">${t.example?`<img class="hx" alt="" src="${esc(logoUrl(t.example))}" onclick="Chat.view(this.src)">`:''}${t.steps?`<div class="hw">${esc(t.steps)}</div>`:''}</div></details>`:'';
const openS2=id=>sheet('Submit proof','Do the task first, then upload a screenshot that shows it is done.',(()=>{const t=D.tasks.find(x=>x.id===id);return t?HOW(t).replace('<details class="how">','<details class="how" open>'):''})()+'<label>Screenshot</label><input id="pf" type="file" accept="image/*"><label>Note (optional)</label><input id="pn" maxlength="80" placeholder="Username or comment">','Send proof',`sendS2(${id})`);
async function sendS2(id){const f=$('pf').files[0];if(!f){toast('Choose a screenshot first');return}
 const btn=document.querySelector('.sh .g'),reset=()=>{btn.disabled=false;btn.textContent='Send proof'};btn.disabled=true;btn.textContent='Uploading…';
 try{const h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',await f.arrayBuffer()))].map(x=>x.toString(16).padStart(2,'0')).join(''),blob=await shrink(f),path=U.id+'/'+Date.now()+'.jpg',up=await sb.storage.from('proofs').upload(path,blob,{contentType:'image/jpeg'});if(up.error)throw up.error;
  const note=($('pn').value||'').trim().replace(/\|/g,' ');
  if(await rpc('submit_task',{p_task:id,p_proof:'file:'+path+(note?'|'+note:''),p_hash:h})){closeW();try{window.SFX&&SFX.play('success')}catch(e){}toast('Proof sent. Points arrive after review.')}else reset()}
 catch(e){toast(e.message||'Upload failed');reset()}}
async function mk(){const t=$('tt').value.trim(),l=$('lk').value.trim(),p=+$('pr').value,n=+$('nw').value,f=$('lg')&&$('lg').files[0];
 if(t.length<5){toast('Enter a task title');return}if(!/^https?:\/\/.{4,}/.test(l)){toast('Enter a valid link starting with https://');return}
 if(!(p>=2)||!(n>=5)){toast('Minimum is PKR 2 per task and 5 people');return}
 {const cost=p*n,cr=+P.credit_pkr||0,er=Math.floor(P.points*rate()),have=SRC==='credit'?cr:SRC==='earn'?er:cr+er;if(cost>have){toast(SRC==='earn'?'Not enough earnings for this task':SRC==='credit'?'Not enough task credit. Please deposit first.':'Not enough task credit and earnings. Please deposit first.');if(SRC!=='earn')openD2();return}}
 let logo=null;if(f){const path=U.id+'/'+Date.now()+'.jpg',up=await sb.storage.from('logos').upload(path,await shrink(f,320,.8),{contentType:'image/jpeg'});if(up.error){toast(upMsg(up.error));return}logo=path}
 const st=($('st')&&$('st').value.trim())||'',ex=$('ex')&&$('ex').files[0];let exPath=null;if(ex){const path=U.id+'/ex_'+Date.now()+'.jpg',up=await sb.storage.from('logos').upload(path,await shrink(ex,900,.82),{contentType:'image/jpeg'});if(up.error){toast(upMsg(up.error));return}exPath=path}
  let{data:tid,error:ce}=await sb.rpc('create_task_src',{p_title:t,p_kind:T,p_link:l,p_price:p,p_slots:n,p_logo:logo,p_source:SRC});if(ce&&SRC==='credit'&&/could not find|does not exist|schema cache/i.test(ce.message||'')){const r1=await sb.rpc('create_task',{p_title:t,p_kind:T,p_link:l,p_price:p,p_slots:n,p_logo:logo});tid=r1.data;ce=r1.error}if(ce){toast(ce.message);return}
  if(st||exPath){const r2=await sb.rpc('set_task_info',{p_id:tid,p_steps:st,p_example:exPath});if(r2.error)toast(r2.error.message)}
  await load();win('Task submitted 📣','It goes live after the admin reviews it')}

const legalView=()=>`<div class="hd" style="margin:4px 2px">Terms and Privacy</div><div class="card"><b>Terms of use</b><p class="mute">• CrownEarn is a task platform. Points are earned only for tasks that are reviewed and approved.<br>• One person, one account. Fake accounts and repeated or false proofs lead to a permanent ban and loss of points.<br>• Withdrawals are reviewed and paid manually to JazzCash or Easypaisa. The minimum withdrawal and the rate are shown in the app and may change.<br>• Deposits are used only to pay for tasks you create. Rejected tasks are refunded to your task credit.<br>• Do not post tasks that break the rules of other platforms, or that are illegal, adult or misleading.<br>• We may reject proofs, tasks or withdrawals that look fraudulent.</p></div><div class="card"><b>Privacy</b><p class="mute">• We store your name, email, task activity, balances and messages so the app can work.<br>• Proof screenshots and voice notes are private. Only you, the task owner (for proofs) and the admin can see them.<br>• We do not sell your data. We never ask for your password or card details.<br>• Paid withdrawals may appear in the Recent payouts list with a masked name (like A***) and the amount.<br>• To delete your account or data, message us in Help.</p></div>`;
async function fetchHours(){try{const{data}=await sb.from('settings').select('text_value').eq('key','support_hours').single();const e=$('shrs');if(e&&data&&data.text_value){e.textContent=data.text_value;D.cfg.support_hours=data.text_value}}catch(e){}}
function helpView(){return `<div class="hd" style="margin:4px 2px">Help and support 💬</div><div class="card"><b>Support hours</b><div class="mute" id="shrs">${esc(D.cfg.support_hours||'Daily 6 PM to 10 PM (Pakistan time)')}</div><div class="mute">You can write at any time. We reply during support hours.</div></div>${typeof faqHtml==='function'?faqHtml():''}<div class="mute" style="margin:14px 4px 8px;font-weight:600">Still need help? Pick a topic and chat with us:</div><div class="tp">${['General','Withdrawal','Deposit','Task'].map(x=>`<button class="${helpRef===x?'on':''}" onclick="pick(this,()=>{helpRef='${x}';Chat.ref(helpRef)})">${x}</button>`).join('')}</div><div id="chat"></div>`}
const NI={home:'<svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/></svg>',tasks:'<svg viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4v2h6V4M9 13l2 2 4-4"/></svg>',refer:'<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.5 3-6 6-6s6 2.5 6 6M16 5a3.5 3.5 0 0 1 0 6.5M18 14c2 .8 3 2.8 3 6"/></svg>',wallet:'<svg viewBox="0 0 24 24"><path d="M4 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 7l11-3v3M16 14h2"/></svg>'};
const navDraw=()=>{$('nav').innerHTML='<div>'+tabs.map(t=>`<button class="${tab===t[0]?'on':''}" onclick="go('${t[0]}')"><span>${NI[t[0]]||t[1]}</span>${t[2]}</button>`).join('')+'</div>';if(window.fabBadge)fabBadge()};
function patch(){if(P.is_blocked)$('app').insertAdjacentHTML('afterbegin','<div class="warn" style="background:#ffe0e6;color:#8a1f2b">'+L('🚫 Your account is blocked. You cannot submit tasks, deposit or withdraw. Please contact support in Help.','🚫 آپ کا اکاؤنٹ بلاک ہے۔ آپ ٹاسک جمع نہیں کر سکتے اور ڈپازٹ یا ودڈرا بھی نہیں کر سکتے۔ براہِ کرم ہیلپ میں سپورٹ سے رابطہ کریں۔')+'</div>');
 if(tab==='home'&&window.homeExtras){{const tp=document.querySelector('#app .top');if(tp)tp.insertAdjacentHTML('afterend','<div id="ann"></div>');else $('app').insertAdjacentHTML('afterbegin','<div id="ann"></div>')}$('app').insertAdjacentHTML('beforeend','<div id="hx"></div>');homeExtras()}
 document.querySelectorAll('[onclick="openD()"]').forEach(b=>b.setAttribute('onclick','openD2()'));
 document.querySelectorAll('#app .mute').forEach(e=>{const t=e.textContent;if(t.startsWith('Proof: file:'))e.innerHTML='Proof: '+proofHtml(t.slice(7))});
 const paid=D.wds.filter(w=>w.status==='paid');if(tab==='wallet'){if(paid.length){const bd=[...document.querySelectorAll('#app .sec')].find(e=>e.textContent==='My badges');if(bd)bd.insertAdjacentHTML('beforebegin','<div class="sec">Payment receipts</div>'+paid.map(w=>`<div class="card"><b>✅ PKR ${w.amount_pkr} paid via ${esc(w.method)}</b><div class="mute">${w.note?'Transaction ID: '+esc(w.note):'Payment sent'} · ${new Date(w.created_at).toLocaleDateString()}</div></div>`).join(''))}$('app').insertAdjacentHTML('beforeend','<p class="mute" style="text-align:center;margin-top:14px"><a href="#" onclick="window.CE_infoHub?CE_infoHub():go(\'legal\');return false" style="color:var(--pri)">Terms, privacy &amp; help</a></p>')}
 const tt=$('tt');if(tab==='create'&&tt&&!$('lg')){const lb=tt.previousElementSibling;if(lb)lb.insertAdjacentHTML('beforebegin','<label>Task picture (app icon, game logo or video thumbnail)</label><input id="lg" type="file" accept="image/*"><label>How should people do it? (steps, optional)</label><textarea id="st" rows="3" maxlength="800" placeholder="1. Open the link  2. Do this  3. Take a screenshot"></textarea><label>Example screenshot (optional)</label><input id="ex" type="file" accept="image/*">')}}
function drawScreen(){if(!P)return;const V={home:homeView,tasks:tasksView,create:createView,wallet:walletView,help:helpView,legal:legalView,videos:()=>window.videosView?videosView():'',refer:()=>window.referView?referView():'<div class="card skel"><div class="sk-l" style="width:55%"></div><div class="sk-l" style="width:85%"></div><div class="sk-l" style="width:70%"></div></div>'};$('app').innerHTML=V[tab]();const c=$('cnt');if(c)countTo(c,balNum());patch();navDraw();
 if(window.patch2)patch2();if(window.mountFab)mountFab()}
/* Small hook lists. A module that must run after draw(), around auth() or after mountFab() registers here
   with onHook(name,fn) instead of wrapping the function. Hooks run in the order they were added. */
const HOOK={draw:[],authPre:[],auth:[],fab:[]};
function auth(){runHooks('authPre');authScreen();runHooks('auth')}
const onHook=(n,f)=>{HOOK[n].push(f)};
const runHooks=n=>HOOK[n].forEach(f=>{try{f()}catch(e){}});
function mountFab(){mountFabButton();runHooks('fab')}
function draw(){drawScreen.apply(this,arguments);try{if(['create','legal','help','videos'].includes(tab)&&P&&$('app')&&!$('app').querySelector('.bkrow'))$('app').insertAdjacentHTML('afterbegin','<div class="bkrow"><button class="o bk" onclick="go(PREV&&PREV!==tab?PREV:\'home\')" aria-label="Back">← '+(typeof L==="function"?L('Back','واپس'):'Back')+'</button></div>')}catch(e){}runHooks('draw')}
async function chkUnread(){if(typeof U==='undefined'||!U)return;
 const{count}=await sb.from('messages').select('id',{count:'exact',head:true}).eq('user_id',U.id).eq('sender','admin').eq('seen',false).gt('created_at',new Date(Math.max(Date.now()-864e5,+new Date((()=>{try{return localStorage.getItem('chatSeenAt')}catch(e){return 0}})()||0))).toISOString());
 const n=count||0;if(n!==unread){unread=n;navDraw()}}
const markSeenLocal=async()=>{try{if(!U)return;const{data}=await sb.from('messages').select('created_at').eq('user_id',U.id).eq('sender','admin').order('created_at',{ascending:false}).limit(1);const t=data&&data[0]?+new Date(data[0].created_at)+1000:Date.now();localStorage.setItem('chatSeenAt',new Date(t).toISOString())}catch(e){}};
window.onChatSeen=()=>{unread=0;navDraw();markSeenLocal()};
setInterval(()=>{if(U&&!document.hidden)chkUnread()},12000);

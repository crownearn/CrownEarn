/* ===== app1 ===== */
const SB_URL='https://moumogjmoawzxgdpilyl.supabase.co',SB_KEY='sb_publishable_qkWWMMgwtQV9SqvY3FcBKw_MsaNjdTt';
window.addEventListener('error',e=>{const a=document.getElementById('app');if(a&&a.textContent.trim()==='Loading…')a.innerHTML='<div class="card">Something went wrong.<div class="mute">'+String(e.message).replace(/</g,'&lt;')+'</div></div>'});
if(typeof supabase==='undefined'){document.getElementById('app').innerHTML='<div class="card"><b>Could not load the app library.</b><div class="mute">Your network blocked a script file. Try Wi-Fi or mobile data, then reload the page.</div></div>';throw new Error('library missing')}
const sb=supabase.createClient(SB_URL,SB_KEY);
const $=id=>document.getElementById(id)
const L=(e,u)=>{try{return localStorage.getItem('lang')==='ur'?u:e}catch(x){return e}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TIER=lv=>lv>=10?['Diamond','#bfe9ff','#2a7fb8']:lv>=6?['Platinum','#e8e8f5','#6b6b8a']:lv>=3?['Gold','#ffe9ad','#8a5a00']:['Bronze','#f0c9a0','#7a4a1e'];
const tierBadge=lv=>{const[nm,bg,fg]=TIER(lv);return `<span style="display:inline-flex;align-items:center;gap:4px;font-size:11px;font-weight:800;padding:2px 9px 2px 6px;border-radius:99px;background:${bg};color:${fg};white-space:nowrap"><svg width="11" height="11" viewBox="0 0 100 100" aria-hidden="true"><path d="M14 72L8 30l24 20 18-30 18 30 24-20-6 42z" fill="${fg}"/></svg>${nm}</span>`};

const emptyCard=(icon,msg)=>`<div class="card mute" style="text-align:center;padding:26px 16px"><div style="font-size:30px;margin-bottom:8px;opacity:.75">${icon}</div>${esc(msg)}</div>`;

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

const REF=(new URLSearchParams(location.search).get('ref')||(()=>{try{return localStorage.getItem('ref')}catch(e){return ''}})()||'').slice(0,12);
try{if(REF)localStorage.setItem('ref',REF)}catch(e){}
let U=null,P=null,D={cfg:{},refs:[]},tab='home',M='JazzCash',T='App install',mode=REF?'signup':'login',shown=0;
const rate=()=>+(D.cfg.pkr_per_point??0.01),rs=p=>Math.round(p*rate()),MINW=()=>{const t=window.CE&&CE.tiers&&CE.tiers.length?CE.tiers.filter(x=>+x.a>0):[];return t.length?Math.min(...t.map(x=>Math.ceil(((+x.a||0)+(+x.f||0))/rate()))):(D.cfg.min_withdraw_points||1000)};
const ICON={'App install':'📲','Sign up':'📝','Survey':'📋','Other':'⭐'};
const KIND={daily_bonus:'Daily bonus',task_reward:'Task reward',deposit:'Deposit',withdraw_request:'Withdrawal',withdraw_refund:'Withdrawal refund',task_created:'Task created',task_refund:'Task refund',referral:'Friend commission',referral_bonus:'Friend bonus'};
const mascotSvg=s=>`<img src="logo-mark.svg?v=13" width="${s}" height="${s}" class="mas" alt="" style="object-fit:contain">`;
const mascot=(s,k)=>{const u=window.CE&&CE.logo?CE.logo(k||'main'):'';return u?`<img src="${esc(u)}" width="${s}" height="${s}" class="mas" alt="" style="object-fit:contain;border-radius:22%">`:mascotSvg(s)};
function toast(m){
 const bad=/error|not enough|invalid|cannot|can't|fail|reject|already|wrong|must|blocked|please enter|enter a|do not match/i.test(m);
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
const go=t=>{tab=t;draw();scrollTo(0,0)};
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
 P=a.data;D.cfg=Object.fromEntries((b.data||[]).map(x=>[x.key,+x.value]));D.tasks=c.data||[];D.subs=d.data||[];D.deps=e.data||[];D.wds=f.data||[];D.led=g.data||[];D.refs=h.data||[];draw()}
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
 <div class="mute" style="margin:6px 0 10px">${L('We will email you a 6-digit code.','ہم آپ کو ای میل پر 6 ہندسوں کا کوڈ بھیجیں گے۔')}</div>
 <label>${L('Email','ای میل')}</label><input id="fpem" type="email" placeholder="you@email.com" value="${esc(($('em')&&$('em').value)||'')}">
 <button class="g w" style="margin-top:14px" onclick="fpSendOtp()">${L('Send code','کوڈ بھیجیں')}</button></div>`;
}
let fpBusy=false,fpLast=0;
async function fpSendOtp(resend){
 if(fpBusy)return;
 const inp=$('fpem'),em=resend===true?(fpEmail||''):((inp&&inp.value)||fpEmail||'').trim();
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){toast(L('Enter a valid email','درست ای میل لکھیں'));return}
 const wait=60-Math.floor((Date.now()-fpLast)/1000);
 if(resend===true&&wait>0){toast(L('Please wait '+wait+' seconds before asking for a new code','نیا کوڈ مانگنے سے پہلے '+wait+' سیکنڈ رکیں'));return}
 fpBusy=true;
 try{
  const{error}=await sb.auth.resetPasswordForEmail(em);
  if(error){toast(/rate|limit|seconds/i.test(error.message)?L('Too many requests. Please wait a few minutes and try again.','بہت زیادہ درخواستیں ہو گئیں۔ چند منٹ بعد دوبارہ کوشش کریں۔'):error.message);return}
  fpEmail=em;fpLast=Date.now();const d=$('fpw');if(d&&!$('fpotp'))fpStep2(d);
  toast(L('Code sent. Check your email (and Spam).','کوڈ بھیج دیا گیا۔ اپنی ای میل (اور اسپیم) دیکھیں۔'));
 }finally{fpBusy=false}
}
function fpStep2(d){
 d.innerHTML=`<div class="sh" style="width:100%;max-width:360px;border-radius:22px;padding:20px"><div class="row"><div class="hd">${L('Enter the code','کوڈ درج کریں')}</div><button class="o" style="padding:4px 12px" onclick="$('fpw').remove()" aria-label="Close">\u2715</button></div>
 <div class="mute" style="margin:6px 0 10px">${L('Code sent to','کوڈ بھیجا گیا')} ${esc(fpEmail)}</div>
 <label>${L('Code from your email','ای میل میں آیا کوڈ')}</label><input id="fpotp" inputmode="numeric" autocomplete="one-time-code" maxlength="10" placeholder="123456" style="letter-spacing:6px;font-size:20px;text-align:center">
 <label>${L('New password','نیا پاس ورڈ')}</label>${PWF('fppw1','8+ characters','new-password')}
 <label>${L('Confirm new password','نئے پاس ورڈ کی تصدیق')}</label>${PWF('fppw2','Re-enter the new password','new-password')}
 <button class="g w" style="margin-top:14px" onclick="fpFinish()">${L('Reset password','پاس ورڈ ری سیٹ کریں')}</button>
 <div class="mute" style="margin-top:10px;text-align:center"><a onclick="fpSendOtp(true)">${L('Resend code','کوڈ دوبارہ بھیجیں')}</a></div></div>`;
}
async function fpFinish(){
 if(fpBusy)return;
 const otp=($('fpotp').value||'').replace(/\s/g,''),p=$('fppw1').value,p2=$('fppw2').value;
 if(!/^\d{6,10}$/.test(otp)){toast(L('Enter the code from your email','ای میل میں آیا کوڈ درج کریں'));return}
 if(p.length<8){toast(L('Password must be at least 8 characters','پاس ورڈ کم از کم 8 حروف کا ہو'));return}
 if(p!==p2){toast(L('Passwords do not match','دونوں پاس ورڈ ایک جیسے نہیں ہیں'));return}
 fpBusy=true;
 try{
  const{error:ve}=await sb.auth.verifyOtp({email:fpEmail,token:otp,type:'recovery'});
  if(ve){toast(/expired|invalid/i.test(ve.message)?L('Wrong or expired code. Check the newest email or ask for a new code.','کوڈ غلط ہے یا ختم ہو چکا۔ تازہ ترین ای میل دیکھیں یا نیا کوڈ منگوائیں۔'):ve.message);return}
  const{error}=await sb.auth.updateUser({password:p});
  if(error){toast(error.message);return}
  if($('fpw'))$('fpw').remove();
  try{window.SFX&&SFX.play('success')}catch(e){}
  toast(L('Password changed ✅','پاس ورڈ بدل گیا ✅'));
 }finally{fpBusy=false}
}

function togglePw(id,b){const i=$(id),s=i.type==='password';i.type=s?'text':'password';b.innerHTML=s?EYE0:EYE;b.setAttribute('aria-label',s?'Hide password':'Show password')}
function guideHtml(t){const o=[];let ul=[];const fl=()=>{if(ul.length){o.push('<ul>'+ul.map(x=>'<li>'+x+'</li>').join('')+'</ul>');ul=[]}};String(t||'').split(/\r?\n/).forEach(l=>{l=l.trim();if(!l){fl();return}if(l.startsWith('# ')){fl();o.push('<h3>'+esc(l.slice(2))+'</h3>')}else if(l.startsWith('- ')){ul.push(esc(l.slice(2)))}else{fl();o.push('<p>'+esc(l)+'</p>')}});fl();return o.join('')}
async function guideGet(){if(window.__gd&&Date.now()-window.__gd.t<3e5)return window.__gd;try{const{data}=await sb.from('settings').select('key,text_value').in('key',['help_guide','help_guide_ur','guide_mode','guide_images','guide_pages']);const m=Object.fromEntries((data||[]).map(r=>[r.key,r.text_value||'']));window.__gd={t:Date.now(),en:m.help_guide||'',ur:m.help_guide_ur||'',mode:m.guide_mode||'text',images:(m.guide_images||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean),pages:(()=>{try{const a=JSON.parse(m.guide_pages||'[]');return Array.isArray(a)?a:[]}catch(e){return[]}})()}}catch(e){window.__gd={t:Date.now(),en:'',ur:'',mode:'text',images:[],pages:[]}}return window.__gd}
const guideTxt=g=>{let ur=false;try{ur=localStorage.getItem('lang')==='ur'}catch(e){}return ur?(g.ur||g.en):(g.en||g.ur)};

function guideSlides(g){
 if(g.pages&&g.pages.length){let ur=false;try{ur=localStorage.getItem('lang')==='ur'}catch(e){}return g.pages.map(pg=>{const t=ur?(pg.tu||pg.te):(pg.te||pg.tu),x=ur?(pg.xu||pg.xe):(pg.xe||pg.xu);return (t?'<h3>'+esc(t)+'</h3>':'')+(pg.i?'<img src="'+esc(logoUrl(pg.i))+'" alt="" style="width:100%;max-height:300px;object-fit:contain;border-radius:14px;display:block;margin:6px 0 10px">':'')+guideHtml(x||'')})}
 if(g.mode==='image'&&g.images&&g.images.length)return g.images.map(u=>'<img src="'+esc(u)+'" alt="" style="width:100%;border-radius:16px;display:block" loading="lazy">');
 const t=guideTxt(g);if(!t)return[];
 const parts=t.split(/\n(?=# )/).map(x=>x.trim()).filter(Boolean);
 return (parts.length?parts:[t]).map(p=>guideHtml(p));
}
async function showOnboarding(){
 try{
  const g=await guideGet();const slides=guideSlides(g);if(!slides.length)return;
  let i=0;
  const id='vob';if(document.getElementById(id))return;
  const wrap=document.createElement('div');wrap.id=id;
  wrap.style.cssText='position:fixed;inset:0;z-index:95;background:rgba(2,6,20,.9);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:18px';
  document.body.appendChild(wrap);
  const paint=()=>{
   const dots=slides.map((_,k)=>'<span style="width:'+(k===i?'18px':'6px')+';height:6px;border-radius:99px;background:'+(k===i?'linear-gradient(90deg,#ffe9ad,#f3c969)':'rgba(255,255,255,.22)')+';transition:.2s"></span>').join('');
   wrap.innerHTML='<div style="width:100%;max-width:380px;max-height:86vh;display:flex;flex-direction:column;background:var(--card,#0c1530);border:1px solid var(--gold,#f3c969);border-radius:26px;box-shadow:0 18px 50px rgba(0,0,0,.55),0 0 0 1px rgba(243,201,105,.2);overflow:hidden">'
    +'<div style="display:flex;align-items:center;gap:8px;padding:16px 16px 0"><span style="width:30px;height:30px;border-radius:9px;background:linear-gradient(145deg,#ffe9ad,#f3c969);display:grid;place-items:center;flex:none"><svg width="16" height="16" viewBox="0 0 100 100" aria-hidden="true"><path d="M14 72L8 30l24 20 18-30 18 30 24-20-6 42z" fill="#8a5a00"/></svg></span><b style="color:var(--ink,#eaf0ff);flex:1">How CrownEarn works</b><button id="'+id+'x" aria-label="Skip" style="background:none;border:0;color:var(--mute,#8d9abd);font-size:20px;line-height:1;cursor:pointer;padding:4px 6px">\u2715</button></div>'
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

async function openGuide(){const gg=await guideGet(),t=guideTxt(gg),hasP=!!(gg.pages&&gg.pages.length);if(!t&&!hasP){_openHelpChat();return}if($('gdp'))return;const d=document.createElement('div');d.id='gdp';d.className='ov';d.style.cssText='z-index:40;display:flex;align-items:center;justify-content:center;padding:16px';d.onclick=e=>{if(e.target===d)d.remove()};d.innerHTML='<div class="sh" style="width:100%;max-width:420px;max-height:84vh;border-radius:22px;display:flex;flex-direction:column;overflow:hidden"><div class="row" style="padding:14px 14px 0"><div class="hd" style="font-size:20px">How to use CrownEarn</div><button class="o" style="padding:4px 12px" onclick="$(\'gdp\').remove()" aria-label="Close">✕</button></div><div class="gd" style="flex:1;overflow:auto;padding:10px 14px">'+(hasP?guideSlides(gg).join('<hr style="border:0;border-top:1px solid var(--line);margin:14px 0">'):guideHtml(t))+'</div><div style="padding:12px 14px 16px;border-top:1px solid var(--line)"><button class="g w" onclick="$(\'gdp\').remove();_openHelpChat()">💬 Chat with Customer Service</button></div></div>';document.body.appendChild(d)}
let ptTimer=0,ptI=0;
function payToast(list){if(ptTimer){clearInterval(ptTimer);ptTimer=0}const old=document.getElementById('ptoast');if(old)old.remove();if(!list||!list.length)return;
 const show=()=>{if(!document.getElementById('proof')){clearInterval(ptTimer);ptTimer=0;const o=document.getElementById('ptoast');if(o)o.remove();return}
  const p=list[ptI%list.length];ptI++;let t=document.getElementById('ptoast');if(!t){t=document.createElement('div');t.id='ptoast';t.className='ptoast';t.setAttribute('aria-live','polite');document.body.appendChild(t)}
  t.classList.remove('on');setTimeout(()=>{t.innerHTML='<span class="pa">'+esc(String(p.name||'?').charAt(0))+'</span><span class="pt"><bdi>'+esc(p.name)+'</bdi> '+L('withdrew','نے نکلوائے')+' <b>PKR '+esc(p.amt)+'</b></span><span>✅</span>';t.classList.add('on')},350)};
 setTimeout(show,1500);ptTimer=setInterval(show,5200)}
async function proofLoad(){try{const[a,b,c]=await Promise.all([sb.rpc('public_stats'),sb.rpc('recent_payouts'),sb.from('settings').select('text_value').eq('key','proof_list').maybeSingle()]);let pk=[];try{pk=JSON.parse((c&&c.data&&c.data.text_value)||'[]')}catch(x){}const st=Array.isArray(a.data)?a.data[0]:a.data,list=(Array.isArray(pk)&&pk.length)?pk.map(x=>({name:x.n,amt:x.a})):(Array.isArray(b.data)?b.data:[]),e=$('proof');if(!e)return;const n=st&&+st.paid_count||0,tot=st&&Math.round(+st.paid_total)||0;if(!n&&!list.length)return;
 e.innerHTML=(n?`<div class="proof"><span class="vseal" title="${L('Verified from our records','ہمارے ریکارڈ سے تصدیق شدہ')}">✓ ${L('Verified','تصدیق شدہ')}</span> ${L(`<b>${n}</b> withdrawals paid · PKR <b>${tot}</b> sent to members`,`<b>${n}</b> ودڈرا ادا ہوئے، کل <b>${tot}</b> روپے ممبرز کو بھیجے گئے`)}</div>`:'')+`<div class="paywith"><span>Withdraw to</span>${PL.JazzCash}${PL.Easypaisa}</div>`;payToast(list)}catch(e){}}
function auth(){$('nav').innerHTML='';$('app').innerHTML=`<div class="card" style="text-align:center;margin-top:30px">${mascot(96,'login')}<div class="hd" style="font-size:30px">CrownEarn</div><div class="mute">Complete tasks. Earn rewards. Withdraw to PKR.</div><div style="text-align:start">${mode==='signup'?`<label>Your name</label><input id="nm" placeholder="Name"><label>Referral code (optional)</label><input id="rf" value="${esc(REF)}" placeholder="Optional">`:''}<label>Email</label><input id="em" type="email" placeholder="you@email.com" autocomplete="email"><label>Password</label>${PWF('pw',mode==='signup'?'8+ characters':'Password',mode==='signup'?'new-password':'current-password')}${mode==='signup'?'<label>Confirm password</label>'+PWF('pw2','Re-enter your password','new-password'):'<div style="text-align:end;margin-top:6px"><a onclick="openForgotPw()" style="font-size:13px;color:var(--pri)">'+L('Forgot password?','پاس ورڈ بھول گئے؟')+'</a></div>'}</div><button class="g w" style="margin-top:16px" onclick="doAuth()">${mode==='signup'?'Create account':'Log in'}</button><p class="mute" style="margin-top:12px">${mode==='signup'?'Already have an account?':'New here?'} <a href="#" onclick="mode='${mode==='signup'?'login':'signup'}';auth();return false" style="color:var(--pri);font-weight:700">${mode==='signup'?'Log in':'Create account'}</a></p><div id="proof"></div></div>`;proofLoad();googleBtn()}
const GSVG='<svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.2 5.5-4.7 7.2l7.6 5.9c4.4-4.1 6.9-10.1 6.9-17.6z"/><path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.4 0 20.1 0 24s.9 7.6 2.6 10.8l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>';
async function googleBtn(){try{const{data}=await sb.from('settings').select('value').eq('key','google_login').maybeSingle();if(!data||+data.value!==1)return;const b=document.querySelector('#app button.g.w');if(!b||document.getElementById('gb'))return;b.insertAdjacentHTML('afterend','<div id="gb"><div class="orsep"><span>'+L('or','یا')+'</span></div><button type="button" class="gbtn" onclick="googleLogin()">'+GSVG+'<span>'+L('Continue with Google','گوگل کے ساتھ جاری رکھیں')+'</span></button></div>')}catch(e){}}
async function googleLogin(){try{if(mode==='signup'&&REF)localStorage.setItem('ce_ref',REF)}catch(e){}const{error}=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname}});if(error)toast(error.message)}
async function applyRef(){try{const r=localStorage.getItem('ce_ref');if(r){localStorage.removeItem('ce_ref');await sb.rpc('apply_referral',{p_ref:r})}}catch(e){}}
async function doAuth(){const em=$('em').value.trim(),pw=$('pw').value;
 if(!em||pw.length<6){toast('Enter your email and a password of 6+ characters');return}
 if(mode==='signup'){if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){toast('Enter a valid email');return}
  if(pw.length<8){toast(L('Password must be at least 8 characters','پاس ورڈ کم از کم 8 حروف کا ہو'));return}
  if(pw!==$('pw2').value){toast('Passwords do not match');return}
  const{data,error}=await sb.auth.signUp({email:em,password:pw,options:{data:{name:($('nm').value.trim()||'Friend').slice(0,40),ref:($('rf').value||'').trim(),dev:devId()}}});
  if(error){toast(error.message);return}
  if(!data.session){toast('Check your email to confirm, then log in');mode='login';auth();return}U=data.user}
 else{const{data,error}=await sb.auth.signInWithPassword({email:em,password:pw});if(error){toast(error.message);return}U=data.user}
 await load();showOnboarding()}
/* ---------- tasks ---------- */
const avail=()=>D.tasks.filter(t=>t.status==='live'&&t.owner!==U.id&&t.done_count<t.slots);
function taskCard(t,k){const s=D.subs.find(x=>x.task_id===t.id&&x.user_id===U.id);
 const b=!s?`<button onclick="openS(${t.id})">Submit proof</button>`:s.status==='pending'?'<span class="tag">Under review</span>':s.status==='approved'?'<span class="tag">Done ✔</span>':'<span class="tag" style="background:#ffe0e6;color:#c0392b">Rejected</span>';
 return `<div class="card"><div class="gr"><span class="ic c${k%4}">${ICON[t.kind]||'⭐'}</span><div>${esc(t.title)}</div></div><div class="row" style="margin-top:10px"><span class="rw">+${t.reward_points} pts · PKR ${rs(t.reward_points)}</span><span class="gr" style="gap:8px">${t.link?`<a class="bt" href="${esc(t.link)}" target="_blank" rel="noopener noreferrer">Open</a>`:''}${b}</span></div>${HOW(t)}</div>`}
const openS=id=>sheet('Submit proof','Do the task first, then paste a screenshot link or your username on that site.','<label>Proof</label><input id="pf" placeholder="Link or username">','Send proof',`sendS(${id})`);
async function sendS(id){const v=$('pf').value.trim();if(v.length<3){toast('Enter your proof');return}
 if(await rpc('submit_task',{p_task:id,p_proof:v})){closeW();try{window.SFX&&SFX.play('success')}catch(e){}toast('Proof sent. Points arrive after review.')}}
/* ---------- views ---------- */
function homeView(){const today=new Date().toISOString().slice(0,10),yest=new Date(Date.now()-864e5).toISOString().slice(0,10);
 const cl=P.last_claim===today,alive=cl||P.last_claim===yest,n=cl?P.streak:(alive?P.streak+1:1),filled=cl?((n-1)%7+1):((n-1)%7),bonus=n%7===0?200:(D.cfg.daily_bonus||50);
 const left=Math.max(0,MINW()-P.points),pct=Math.min(100,P.points/MINW()*100),av=avail();
 const days=[...Array(7)].map((_,i)=>`<b class="${i<filled?'d':(i===filled&&!cl?'t':'')}">${i<filled?'✔':(i===6?'🎁':i+1)}</b>`).join('');
 return `<div class="top"><div><div class="brand" aria-label="CrownEarn"><i class="lg"><img src="logo-mark.svg?v=13" alt="" width="40" height="43"></i><span class="bn">CrownEarn</span></div><div class="hd">Hello, ${esc(P.name)} 👋</div><div class="mute">How much will you earn today?</div></div><span class="chip">🪙 ${P.points}</span></div>
<div class="hero"><div class="hr"><div><small>Your earnings</small><div class="big"><span style="font-size:20px">PKR </span><span id="cnt">0</span></div></div>${mascot(92)}</div><div class="pb"><i style="width:${pct}%"></i></div><div class="bub">${left>0?`CrownEarn says: Great job! Only ${left} points left to withdraw 💪`:'CrownEarn says: Wow! You can withdraw now 🎉'}</div></div>
<div class="card"><div class="row"><b>Daily bonus 🎁</b><span class="tag">${alive?P.streak:0}-day streak 🔥</span></div><div class="days">${days}</div><button class="${cl?'o':'g'} w" ${cl?'disabled':''} onclick="claim()">${cl?'Come back tomorrow':'Claim daily bonus +'+bonus}</button></div>
<div class="qa"><button onclick="go('wallet')"><span class="ib"><svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg></span>Withdraw</button><button onclick="go('refer')"><span class="ib"><svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.5 3-6 6-6s6 2.5 6 6M16 5a3.5 3.5 0 0 1 0 6.5M18 14c2 .8 3 2.8 3 6"/></svg></span>Referral</button><button onclick="window.LuckyDraw&&LuckyDraw.open()"><span class="ib"><svg viewBox="0 0 24 24"><path d="M4 9h16v4H4zM6 13v7h12v-7M12 9v11M12 9c-3 0-4-4-1-4 2 0 1 4 1 4zm0 0c3 0 4-4 1-4-2 0-1 4-1 4z"/></svg></span>Lucky Draw</button></div>
<div class="sec">Tasks for you</div>${av.slice(0,2).map(taskCard).join('')||emptyCard('📭','No tasks right now. Check back soon!')}${av.length?'<button class="o w" style="margin-top:12px" onclick="go(\'tasks\')">See all tasks</button>':''}`}

/* ===== app2 ===== */
function tasksView(){const av=avail();return `<div class="hd" style="margin:4px 2px">Tasks 📋</div><div class="mute" style="margin:0 2px">${av.length} available · every proof is reviewed</div>${av.map(taskCard).join('')||emptyCard('📭','No tasks right now. Check back soon!')}`}
function calc(){const p=+$('pr').value||0,n=+$('nw').value||0;$('sm').innerHTML=`Total cost: <b>PKR ${p*n}</b>`}
async function mk(){const t=$('tt').value.trim(),l=$('lk').value.trim(),p=+$('pr').value,n=+$('nw').value;
 if(t.length<5){toast('Enter a task title');return}if(!/^https?:\/\/.{4,}/.test(l)){toast('Enter a valid link starting with https://');return}
 const mp=D.cfg.min_task_price||2,mn=D.cfg.min_task_slots||5;if(!(p>=mp)||!(n>=mn)){toast('Minimum is PKR '+mp+' per task and '+mn+' people');return}
 if(p*n>P.credit_pkr){toast('Not enough credit. Please deposit first.');openD();return}
 if(await rpc('create_task',{p_title:t,p_kind:T,p_link:l,p_price:p,p_slots:n}))win('Task submitted 📣','It goes live after the admin reviews it')}
const ST={review:'Under review',live:'Live ✅',closed:'Completed',rejected:'Rejected'};
function createView(){const mine=D.tasks.filter(t=>t.owner===U.id),ids=new Set(mine.map(t=>t.id)),rev=D.subs.filter(s=>s.status==='pending'&&ids.has(s.task_id)&&s.user_id!==U.id);
 return `<div class="hd" style="margin:4px 2px">Add your task 📣</div><div class="mute" style="margin:0 2px">Paste your link, set the price, and people will complete it for you</div>
<div class="card row"><span>Task credit: <b>PKR ${P.credit_pkr}</b></span><button class="g" onclick="openD()">Deposit</button></div>
<div class="card"><label style="margin-top:0">Task type</label><div class="tp">${Object.keys(ICON).map(x=>`<button class="${T===x?'on':''}" onclick="pick(this,()=>T='${x}')">${x}</button>`).join('')}</div>
<div class="warn">App installs, sign-ups and surveys work best. Follow, subscribe or view tasks on YouTube or TikTok can break their policies.</div>
<label>Task title</label><input id="tt" maxlength="80" placeholder="e.g. Install my app and open it"><label>Link</label><input id="lk" placeholder="https://">
<div class="two"><div><label>Price per task (PKR)</label><input id="pr" inputmode="numeric" value="5" oninput="calc()"></div><div><label>Number of people</label><input id="nw" inputmode="numeric" value="20" oninput="calc()"></div></div>
<div class="sum" id="sm">Total cost: <b>PKR 100</b></div><button class="g w" style="margin-top:14px" onclick="mk()">Create task</button></div>
${rev.length?`<div class="sec">Proofs to review</div>${rev.map(s=>{const t=mine.find(x=>x.id===s.task_id);return `<div class="card"><b>${esc(t.title)}</b><div class="mute" style="word-break:break-all">Proof: ${esc(s.proof)}</div><div class="two" style="margin-top:10px"><button onclick="rv(${s.id},true)">Approve</button><button class="o" onclick="rv(${s.id},false)">Reject</button></div></div>`}).join('')}`:''}
${mine.length?`<div class="sec">My tasks</div>${mine.map(m=>`<div class="card"><div class="row"><b>${esc(m.title)}</b><span class="tag">${esc(m.kind)}</span></div><div class="mute">PKR ${m.price_pkr} per task · ${m.slots} people · ${ST[m.status]}</div><div class="pb" style="background:var(--soft);height:12px"><i style="width:${m.done_count/m.slots*100}%"></i></div><div class="mute">${m.done_count} / ${m.slots} done</div>${m.status==='live'&&m.done_count<m.slots?`<button class="o" style="margin-top:10px" onclick="closeMine(${m.id})">${L('Close task & refund','ٹاسک بند کریں اور رقم واپس لیں')}</button>`:''}</div>`).join('')}`:''}`}
const closeMine=async id=>{const m=D.tasks.find(x=>x.id===id);if(!m)return;const left=m.slots-m.done_count;
 if(!await uiConfirm(L('Close this task?','یہ ٹاسک بند کریں؟'),L(`The ${left} unused spots will be refunded: PKR ${m.price_pkr*left} back to your task credit.`,`باقی ${left} جگہوں کے PKR ${m.price_pkr*left} آپ کے ٹاسک کریڈٹ میں واپس آ جائیں گے۔`),L('Close & refund','بند کریں اور رقم لیں'),true))return;
 const{data,error}=await sb.rpc('owner_close_task',{p_id:id});if(error){toast(error.message);return}
 await load();toast(L(`Task closed. PKR ${data} refunded.`,`ٹاسک بند ہو گیا۔ PKR ${data} واپس مل گئے۔`))};
const rv=async(id,ok)=>{if(await rpc('review_submission',{p_id:id,p_ok:ok}))toast(ok?'Approved. Points sent to the user.':'Rejected.')};
async function claim(){const b=document.querySelector('.days+button');if(b)b.disabled=true;
 const{data,error}=await sb.rpc('claim_bonus');if(error){toast(error.message);if(b)b.disabled=false;return}await load();win('Daily bonus claimed 🎁','+'+data+' points · keep your streak going!','coin')}
const openW=()=>{M='JazzCash';sheet('Withdraw',`You will receive: <b>PKR ${rs(P.points)}</b>`,MS+'<label>Account number</label><input id="ph" inputmode="numeric" maxlength="11" placeholder="03XXXXXXXXX"><div class="mute" style="margin-top:6px">Double-check your number before sending.</div>','Send request','confirmW()')};
async function confirmW(){const n=$('ph').value.trim();if(P.points<MINW()){toast('Minimum withdrawal is '+MINW()+' points');return}if(!/^03\d{9}$/.test(n)){toast('Enter a valid number, like 03001234567');return}
 const v=P.points;if(await rpc('request_withdraw',{p_method:M,p_account:n,p_points:v})){closeW();win('Request sent ✅','After review, PKR '+rs(v)+' will reach your '+M)}}
const openD=()=>{M='JazzCash';sheet('Make a deposit','Send the money, enter the transaction ID, and your credit is added after review.',MS+`<div class="sum">Send money to this number:<br><b dir="ltr">${esc(D.cfg.pay_number||'03XX-XXXXXXX')}</b></div><label>Amount (PKR)</label><input id="da" inputmode="numeric" placeholder="500"><label>Transaction ID</label><input id="dt" placeholder="1234567890">`,'Send request','reqD()')};
async function reqD(){const a=+$('da').value,t=$('dt').value.trim();if(!(a>=(D.cfg.min_deposit||100))){toast('Minimum deposit is PKR '+(D.cfg.min_deposit||100));return}if(t.length<6){toast('Enter the transaction ID');return}
 if(await rpc('request_deposit',{p_method:M,p_amount:a,p_txn:t})){closeW();tab='wallet';draw();try{window.SFX&&SFX.play('success')}catch(e){}toast('Request sent. Waiting for approval.')}}
const TAG={pending:'<span class="tag">Pending</span>',approved:'<span class="tag">Approved ✔</span>',paid:'<span class="tag">Paid ✔</span>',rejected:'<span class="tag" style="background:#ffe0e6;color:#c0392b">Rejected</span>'};
const refLink=()=>location.origin+location.pathname+'?ref='+P.ref_code;
function copyRef(){const l=refLink();(navigator.clipboard?navigator.clipboard.writeText(l):Promise.reject()).then(()=>toast('Link copied'),()=>prompt('Copy your link:',l))}
function inviteCard(){if(!P.ref_code)return '';const earned=D.refs.reduce((a,x)=>a+(+x.earned||0),0),msg='Join CrownEarn: complete simple tasks and earn PKR. '+refLink();
 return `<div class="sec">${L('Invite friends 🤝','دوستوں کو بلائیں 🤝')}</div><div class="card"><div>${L(`Earn <b>${D.cfg.referral_percent??10}%</b> of every task your friends complete, for as long as they use the app, plus <b>${D.cfg.referral_first_bonus??100} pts</b> when a friend completes ${D.cfg.referral_min_tasks||3} tasks.`,`آپ کے دوستوں کے ہر مکمل ٹاسک کا <b>${D.cfg.referral_percent??10}%</b> آپ کو ملے گا، جب تک وہ ایپ استعمال کریں۔ اس کے علاوہ جب کوئی دوست ${D.cfg.referral_min_tasks||3} ٹاسک مکمل کرے تو <b>${D.cfg.referral_first_bonus??100} پوائنٹس</b> بھی ملیں گے۔`)}</div><div class="sum" style="word-break:break-all"><b dir="ltr">${esc(refLink())}</b></div><div class="two"><button class="g" onclick="copyRef()">Copy link</button><a class="bt" style="text-align:center" href="https://wa.me/?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener noreferrer">WhatsApp</a></div><div class="mute" style="margin-top:8px">Your code: <b>${esc(P.ref_code)}</b> · ${D.refs.length} friends · ${earned} pts earned</div>${D.refs.map(x=>`<div class="row mute" style="margin-top:6px"><span>${esc(x.name)} · ${new Date(x.joined).toLocaleDateString()}</span><b>+${x.earned} pts</b></div>`).join('')}</div>`}
const tabs=[['home','🏠','Home'],['tasks','📋','Tasks'],['create','➕','Add Task'],['wallet','👤','Profile']];
function draw(){if(!P)return;$('app').innerHTML={home:homeView,tasks:tasksView,create:createView,wallet:walletView}[tab]();
 const c=$('cnt');if(c)countTo(c,rs(P.points));
 $('nav').innerHTML='<div>'+tabs.map(t=>`<button class="${tab===t[0]?'on':''}" onclick="go('${t[0]}')"><span>${t[1]}</span>${t[2]}</button>`).join('')+'</div>'}
(async()=>{try{const{data}=await Promise.race([sb.auth.getSession(),new Promise((_,r)=>setTimeout(()=>r(new Error('Timed out reaching the database. Check your internet.')),10000))]);if(data.session){U=data.session.user;await applyRef();await load()}else auth()}
catch(e){$('app').innerHTML=`<div class="card">Cannot reach the database.<div class="mute">${esc(e.message)}</div></div>`}})();

/* ===== app3 ===== */
/* CrownEarn extras: screenshot proofs, task pictures, Help chat, fresh deposit number */
let unread=0,helpRef='General',flt='All';
document.head.insertAdjacentHTML('beforeend','<meta name="theme-color" content="#6a4cf5"><link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Ccircle cx=%2750%27 cy=%2750%27 r=%2744%27 fill=%27%23ffc83d%27 stroke=%27%23d99a00%27 stroke-width=%276%27/%3E%3Ccircle cx=%2738%27 cy=%2745%27 r=%275%27 fill=%27%234a3200%27/%3E%3Ccircle cx=%2762%27 cy=%2745%27 r=%275%27 fill=%27%234a3200%27/%3E%3Cpath d=%27M40 58Q50 70 60 58%27 stroke=%27%234a3200%27 stroke-width=%274%27 fill=%27none%27/%3E%3C/svg%3E">');
tabs.length=0;tabs.push(['home','🏠','Home'],['tasks','📋','Tasks'],['refer','🤝','Referral'],['wallet','👛','Wallet']);
function inviteCard(){return ''}



const shrink=async(f,mx=1280,q=.72)=>{const b=await createImageBitmap(f),s=Math.min(1,mx/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*s);c.height=Math.round(b.height*s);c.getContext('2d').drawImage(b,0,0,c.width,c.height);return new Promise(r=>c.toBlob(r,'image/jpeg',q))};
const logoUrl=p=>sb.storage.from('logos').getPublicUrl(p).data.publicUrl;
function proofHtml(p){p=String(p||'');if(!p.startsWith('file:'))return esc(p);const[f,...n]=p.slice(5).split('|');return `<button class="o" style="padding:4px 12px" onclick="viewP('${esc(f)}')">View screenshot</button> ${esc(n.join(' '))}`}
async function viewP(f){const{data,error}=await sb.storage.from('proofs').createSignedUrl(f,300);if(error){toast(error.message);return}const d=document.createElement('div');d.className='ov mid';d.onclick=()=>d.remove();d.innerHTML=`<img src="${data.signedUrl}" alt="Proof screenshot" style="max-width:100%;max-height:90vh;border-radius:14px">`;document.body.appendChild(d)}
function taskCard(t,k){const s=D.subs.find(x=>x.task_id===t.id&&x.user_id===U.id);
 const b=!s?`<button onclick="openS2(${t.id})">Submit proof</button>`:s.status==='pending'?'<span class="tag">Under review</span>':s.status==='approved'?'<span class="tag">Done ✔</span>':`<span style="text-align:right"><span class="tag" style="background:#ffe0e6;color:#c0392b">Rejected</span>${s.reason?`<div class="mute" style="font-size:12px;max-width:140px">${esc(s.reason)}</div>`:''}${(s.tries||1)<3?`<div style="margin-top:4px"><button onclick="openS2(${t.id})" style="padding:4px 12px;font-size:13px">Try again</button></div>`:''}</span>`;
 const ic=t.logo?`<img class="ic" alt="" src="${esc(logoUrl(t.logo))}" style="object-fit:cover;padding:0">`:`<span class="ic c${k%4}">${ICON[t.kind]||'⭐'}</span>`;
 return `<div class="card"><div class="gr">${ic}<div>${esc(t.title)}</div></div><div class="row" style="margin-top:10px"><span class="rw">+${t.reward_points} pts · PKR ${rs(t.reward_points)}</span><span class="gr" style="gap:8px">${t.link?`<a class="bt" href="${esc(t.link)}" target="_blank" rel="noopener noreferrer">Open</a>`:''}${b}</span></div>${HOW(t)}</div>`}
const HOW=t=>(t&&(t.steps||t.example))?`<details class="how"><summary>📋 ${L('How to do it','کیسے کرنا ہے')}</summary>${t.steps?`<div class="hw">${esc(t.steps)}</div>`:''}${t.example?`<img class="hx" alt="" src="${esc(logoUrl(t.example))}" onclick="Chat.view(this.src)">`:''}</details>`:'';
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
 if(p*n>P.credit_pkr){toast('Not enough credit. Please deposit first.');openD2();return}
 let logo=null;if(f){const path=U.id+'/'+Date.now()+'.jpg',up=await sb.storage.from('logos').upload(path,await shrink(f,320,.8),{contentType:'image/jpeg'});if(up.error){toast(up.error.message);return}logo=path}
 const st=($('st')&&$('st').value.trim())||'',ex=$('ex')&&$('ex').files[0];let exPath=null;if(ex){const path=U.id+'/ex_'+Date.now()+'.jpg',up=await sb.storage.from('logos').upload(path,await shrink(ex,900,.82),{contentType:'image/jpeg'});if(up.error){toast(up.error.message);return}exPath=path}
  const{data:tid,error:ce}=await sb.rpc('create_task',{p_title:t,p_kind:T,p_link:l,p_price:p,p_slots:n,p_logo:logo});if(ce){toast(ce.message);return}
  if(st||exPath){const r2=await sb.rpc('set_task_info',{p_id:tid,p_steps:st,p_example:exPath});if(r2.error)toast(r2.error.message)}
  await load();win('Task submitted 📣','It goes live after the admin reviews it')}
async function openD2(){M='JazzCash';let n='';try{const{data}=await sb.from('settings').select('text_value').eq('key','pay_number').single();n=(data&&data.text_value)||''}catch(e){}
 sheet('Make a deposit','Send the money, enter the transaction ID, and your credit is added after review.',MS+`<div class="sum">Send money to this number:<br><b dir="ltr">${esc(n||'03XX-XXXXXXX')}</b></div><label>Amount (PKR)</label><input id="da" inputmode="numeric" placeholder="500"><label>Transaction ID</label><input id="dt" placeholder="1234567890">`,'Send request','reqD()')}
function tasksView(){const all=avail(),av=flt==='All'?all:all.filter(t=>t.kind===flt);return `<div class="hd" style="margin:4px 2px">Tasks 📋</div><div class="mute" style="margin:0 2px">${all.length} available · every proof is reviewed</div><div class="tp">${['All',...Object.keys(ICON)].map(x=>`<button class="${flt===x?'on':''}" onclick="flt='${x}';draw()">${x}</button>`).join('')}</div>${av.map(taskCard).join('')||emptyCard('📭','No tasks in this category right now.')}`}
const legalView=()=>`<div class="hd" style="margin:4px 2px">Terms and Privacy</div><div class="card"><b>Terms of use</b><p class="mute">• CrownEarn is a task platform. Points are earned only for tasks that are reviewed and approved.<br>• One person, one account. Fake accounts and repeated or false proofs lead to a permanent ban and loss of points.<br>• Withdrawals are reviewed and paid manually to JazzCash or Easypaisa. The minimum withdrawal and the rate are shown in the app and may change.<br>• Deposits are used only to pay for tasks you create. Rejected tasks are refunded to your task credit.<br>• Do not post tasks that break the rules of other platforms, or that are illegal, adult or misleading.<br>• We may reject proofs, tasks or withdrawals that look fraudulent.</p></div><div class="card"><b>Privacy</b><p class="mute">• We store your name, email, task activity, balances and messages so the app can work.<br>• Proof screenshots and voice notes are private. Only you, the task owner (for proofs) and the admin can see them.<br>• We do not sell your data. We never ask for your password or card details.<br>• Paid withdrawals may appear in the Recent payouts list with a masked name (like A***) and the amount.<br>• To delete your account or data, message us in Help.</p></div><button class="o w" onclick="go('wallet')">Back</button>`;
async function fetchHours(){try{const{data}=await sb.from('settings').select('text_value').eq('key','support_hours').single();const e=$('shrs');if(e&&data&&data.text_value){e.textContent=data.text_value;D.cfg.support_hours=data.text_value}}catch(e){}}
function helpView(){return `<div class="hd" style="margin:4px 2px">Help and support 💬</div><div class="card"><b>Support hours</b><div class="mute" id="shrs">${esc(D.cfg.support_hours||'Daily 6 PM to 10 PM (Pakistan time)')}</div><div class="mute">You can write at any time. We reply during support hours.</div></div><div class="tp">${['General','Withdrawal','Deposit','Task'].map(x=>`<button class="${helpRef===x?'on':''}" onclick="pick(this,()=>{helpRef='${x}';Chat.ref(helpRef)})">${x}</button>`).join('')}</div><div id="chat"></div>`}
const NI={home:'<svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/></svg>',tasks:'<svg viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4v2h6V4M9 13l2 2 4-4"/></svg>',refer:'<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.5 3-6 6-6s6 2.5 6 6M16 5a3.5 3.5 0 0 1 0 6.5M18 14c2 .8 3 2.8 3 6"/></svg>',wallet:'<svg viewBox="0 0 24 24"><path d="M4 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 7l11-3v3M16 14h2"/></svg>'};
const navDraw=()=>{$('nav').innerHTML='<div>'+tabs.map(t=>`<button class="${tab===t[0]?'on':''}" onclick="go('${t[0]}')"><span>${NI[t[0]]||t[1]}</span>${t[2]}</button>`).join('')+'</div>';if(window.fabBadge)fabBadge()};
function patch(){if(P.is_blocked)$('app').insertAdjacentHTML('afterbegin','<div class="warn" style="background:#ffe0e6;color:#8a1f2b">'+L('🚫 Your account is blocked. You cannot submit tasks, deposit or withdraw. Please contact support in Help.','🚫 آپ کا اکاؤنٹ بلاک ہے۔ آپ ٹاسک جمع نہیں کر سکتے اور ڈپازٹ یا ودڈرا بھی نہیں کر سکتے۔ براہِ کرم ہیلپ میں سپورٹ سے رابطہ کریں۔')+'</div>');
 if(tab==='home'&&window.homeExtras){$('app').insertAdjacentHTML('afterbegin','<div id="ann"></div>');$('app').insertAdjacentHTML('beforeend','<div id="hx"></div>');homeExtras()}
 document.querySelectorAll('[onclick="openD()"]').forEach(b=>b.setAttribute('onclick','openD2()'));
 document.querySelectorAll('#app .mute').forEach(e=>{const t=e.textContent;if(t.startsWith('Proof: file:'))e.innerHTML='Proof: '+proofHtml(t.slice(7))});
 const paid=D.wds.filter(w=>w.status==='paid');if(tab==='wallet'){if(paid.length){const bd=[...document.querySelectorAll('#app .sec')].find(e=>e.textContent==='My badges');if(bd)bd.insertAdjacentHTML('beforebegin','<div class="sec">Payment receipts</div>'+paid.map(w=>`<div class="card"><b>✅ PKR ${w.amount_pkr} paid via ${esc(w.method)}</b><div class="mute">${w.note?'Transaction ID: '+esc(w.note):'Payment sent'} · ${new Date(w.created_at).toLocaleDateString()}</div></div>`).join(''))}$('app').insertAdjacentHTML('beforeend','<p class="mute" style="text-align:center;margin-top:14px"><a href="#" onclick="go(\'legal\');return false" style="color:var(--pri)">Terms and Privacy</a></p>')}
 const tt=$('tt');if(tab==='create'&&tt&&!$('lg')){const lb=tt.previousElementSibling;if(lb)lb.insertAdjacentHTML('beforebegin','<label>Task picture (app icon, game logo or video thumbnail)</label><input id="lg" type="file" accept="image/*"><label>How should people do it? (steps, optional)</label><textarea id="st" rows="3" maxlength="800" placeholder="1. Open the link  2. Do this  3. Take a screenshot"></textarea><label>Example screenshot (optional)</label><input id="ex" type="file" accept="image/*">')}}
function draw(){if(!P)return;const V={home:homeView,tasks:tasksView,create:createView,wallet:walletView,help:helpView,legal:legalView,refer:()=>window.referView?referView():'<div class="card skel"><div class="sk-l" style="width:55%"></div><div class="sk-l" style="width:85%"></div><div class="sk-l" style="width:70%"></div></div>'};$('app').innerHTML=V[tab]();const c=$('cnt');if(c)countTo(c,rs(P.points));patch();navDraw();
 if(window.patch2)patch2();if(window.mountFab)mountFab()}
async function chkUnread(){if(!U)return;const{count}=await sb.from('messages').select('id',{count:'exact',head:true}).eq('user_id',U.id).eq('sender','admin').eq('seen',false);const n=count||0;if(n!==unread){unread=n;navDraw()}}
const markSeenLocal=async()=>{try{if(!U)return;const{data}=await sb.from('messages').select('created_at').eq('user_id',U.id).eq('sender','admin').order('created_at',{ascending:false}).limit(1);const t=data&&data[0]?+new Date(data[0].created_at)+1000:Date.now();localStorage.setItem('chatSeenAt',new Date(t).toISOString())}catch(e){}};
window.onChatSeen=()=>{unread=0;navDraw();markSeenLocal()};
setInterval(()=>{if(U&&!document.hidden)chkUnread()},12000);

/* ===== lucky ===== */
/* (also holds the Urdu text for "Try again") CrownEarn Lucky Draw v3: card on the Home screen + draw page. Load after chat.js in index.html */
(function(){
if(window.LuckyDraw)return;
const L=(e,u)=>{try{return localStorage.getItem('lang')==='ur'?u:e}catch(x){return e}};
try{Object.assign(KIND,{draw_entry:'Lucky draw entry',draw_win:'Lucky draw prize',draw_refund:'Lucky draw refund',admin_adjust:'Admin adjustment'})}catch(e){}
(function w(){if(!window.LangAdd)return setTimeout(w,60);LangAdd({
'Lucky Draw':'لکی ڈرا','Try again':'دوبارہ کوشش کریں','Open draws':'کھلے ڈرا','Past winners':'پچھلے فاتح','Your points:':'آپ کے پوائنٹس:',
'Join':'شامل ہوں','Join now':'ابھی شامل ہوں','Joined ✔':'شامل ✔','Joined ✔ Good luck 🍀':'شامل ✔ نصیب اچھا ہو 🍀','View all draws':'سب ڈرا دیکھیں',
'Entries closed':'انٹریاں بند','Winner coming soon':'فاتح کا اعلان جلد ہوگا','Free entry':'مفت انٹری','Next draw coming soon ✨':'اگلا ڈرا جلد آ رہا ہے ✨',
'No draws right now. Check back soon!':'ابھی کوئی ڈرا نہیں۔ جلد دوبارہ دیکھیں!','No winners yet.':'ابھی کوئی فاتح نہیں۔',
'🎉 Congratulations! You won a lucky draw.':'🎉 مبارک ہو! آپ لکی ڈرا جیت گئے۔','How it works':'یہ کیسے کام کرتا ہے',
'Tap Join. When entries close, the winner is chosen and the prize points are added to their account.':'شامل ہوں دبائیں۔ انٹریاں بند ہونے پر فاتح چنا جاتا ہے اور انعام کے پوائنٹس اس کے اکاؤنٹ میں شامل ہو جاتے ہیں۔',
'Lucky draw entry':'لکی ڈرا انٹری','Lucky draw prize':'لکی ڈرا انعام','Lucky draw refund':'لکی ڈرا کی واپسی','Admin adjustment':'ایڈمن کی تبدیلی'},
[[/^🏆 (\d+) pts · PKR ([\d.]+)$/,(a,b)=>`🏆 ${a} پوائنٹس · ${b} روپے`],[/^🏆 (\d+) pts$/,n=>`🏆 ${n} پوائنٹس`],[/^≈ PKR ([\d.]+)$/,x=>`≈ ${x} روپے`],
[/^Entry: (\d+) pts$/,n=>`انٹری: ${n} پوائنٹس`],[/^(\d+) joined$/,n=>`${n} شامل`],[/^Ends: (.+)$/,x=>`اختتام: ${x}`],[/^\+(\d+) pts$/,n=>`+${n} پوائنٹس`],
[/^🎉 (.+) won (\d+) pts$/,(n,p)=>`🎉 ${n} نے ${p} پوائنٹس جیتے`]])})();
let B=null;
const css=`.lk{position:relative;overflow:hidden;margin:14px 0;padding:16px 14px 14px;border-radius:22px;text-align:center;color:#fff;background:radial-gradient(circle at 50% 0%,#7a45ff 0%,#4a22b8 45%,#1d0b4d 100%);border:2px solid #ffd54a;box-shadow:0 0 0 3px rgba(255,213,74,.25),0 10px 28px rgba(106,76,245,.45),0 0 26px rgba(255,213,74,.35)}
.lk:after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.3) 50%,transparent 65%);transform:translateX(-120%);animation:lksh 3.6s ease-in-out infinite;pointer-events:none}
.lkt{display:flex;align-items:center;justify-content:center;gap:8px;font-size:22px}
.lkt b,.lkg{background:linear-gradient(90deg,#ffe27a,#fff6c9,#ffbf1f);-webkit-background-clip:text;background-clip:text;color:transparent;font-weight:800}
.lkv{background:linear-gradient(180deg,#ffe27a,#ffbf1f);color:#4a2d00;border-radius:99px;padding:2px 10px;font-size:12px;font-weight:800}
.lkreels{display:flex;justify-content:center;gap:8px;margin:12px 0}
.lkr{width:46px;height:54px;border-radius:12px;background:#fff;overflow:hidden;box-shadow:inset 0 0 0 2px #ffd54a,0 4px 10px rgba(0,0,0,.35)}
.lkr div{display:flex;flex-direction:column;animation:lksp 2.2s linear infinite}
.lkr span{height:54px;line-height:54px;text-align:center;font-size:30px}
.lkp{font-size:34px;font-weight:800;color:#ffd54a;text-shadow:0 0 14px rgba(255,213,74,.7),0 2px 0 #8a5a00;line-height:1.1}
.lkn{opacity:.85;font-size:14px}.lkd{font-weight:700;font-size:17px;margin-top:6px}.lkm2{font-size:13px;opacity:.85;margin:2px 0 12px}
.lkrow{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
.lkb{background:linear-gradient(180deg,#ffe27a,#ffbf1f);color:#4a2d00;border:0;border-radius:14px;padding:10px 18px;font-weight:800;box-shadow:0 4px 0 #c78a00;cursor:pointer}
.lko{background:rgba(255,255,255,.14);color:#fff;border:1.5px solid rgba(255,255,255,.4);border-radius:14px;padding:10px 14px;font-weight:700;cursor:pointer}
.lkj{padding:10px 14px;border-radius:14px;background:rgba(22,185,128,.9);font-weight:800}.lkw{margin-top:10px;font-size:13px;color:#ffe9a6}
.lks{position:absolute;font-style:normal;font-size:16px;animation:lktw 2.2s ease-in-out infinite;pointer-events:none}
.lkgift{display:flex;justify-content:center;align-items:center;gap:10px;margin:10px 0 12px;height:74px}
.lkgift span{display:block;filter:drop-shadow(0 6px 10px rgba(0,0,0,.4))}
.lkg2{font-size:58px;animation:lkbob 2.4s ease-in-out infinite;filter:drop-shadow(0 0 16px rgba(255,213,74,.75))!important}
.lkg1,.lkg3{font-size:34px;opacity:.95}.lkg1{transform:rotate(-16deg)}.lkg3{transform:rotate(16deg)}
@keyframes lkbob{0%,100%{transform:translateY(2px) scale(1)}50%{transform:translateY(-7px) scale(1.07)}}
.lkimg{height:90px;max-width:80%;object-fit:cover;border-radius:16px;border:2px solid #ffd54a;box-shadow:0 8px 20px rgba(0,0,0,.45)}
@keyframes lktw{0%,100%{opacity:.25;transform:scale(.8)}50%{opacity:1;transform:scale(1.2)}}
@keyframes lksh{55%,100%{transform:translateX(120%)}}@keyframes lksp{to{transform:translateY(-50%)}}
@media(prefers-reduced-motion:reduce){.lk:after,.lkg2,.lks{animation:none}}`;
document.head.insertAdjacentHTML('beforeend','<style id="lkcss">'+css+'</style>');
const rsF=p=>{try{return rs(p)}catch(e){return Math.round(p*.01)}};
const when=t=>new Date(t).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'});
const ready=()=>typeof P!=='undefined'&&P&&typeof sb!=='undefined';
const isOpen=d=>d.status==='open'&&!(d.ends_at&&new Date(d.ends_at)<Date.now());
const IT=d=>{const p=String((d&&d.title)||'').split('|');if(p.length<2)return null;const im=(p[1]||'').trim();const ok=/^(https:\/\/[^\s"'<>]+|[\w][\w./-]*)$/.test(im);return{n:p[0].trim(),img:ok?(im.startsWith('http')?im:logoUrl(im)):''}};
const EM=['🍒','7️⃣','💎','🍀','👑','🎁'];
const reel=(o,s)=>{const l=[...EM.slice(o),...EM.slice(0,o)];return `<div class="lkr"><div style="animation-duration:${s}s">${[...l,...l].map(e=>`<span>${e}</span>`).join('')}</div></div>`};
function homeHtml(){const d=((B&&B.draws)||[]).filter(isOpen).sort((a,b)=>b.prize_points-a.prize_points)[0],w=((B&&B.winners)||[])[0];
 const it=d?IT(d):null;const body=d?`<div class="lkp">🏆 ${d.prize_points} pts</div><div class="lkn">≈ PKR ${rsF(d.prize_points)}</div><div class="lkd">${esc(it?it.n:d.title)}</div><div class="lkm2"><span>${d.entry_cost>0?'Entry: '+d.entry_cost+' pts':'Free entry'}</span> · <span>${d.entries} joined</span></div>`:'<div class="lkd" style="margin:14px 0 12px">Next draw coming soon ✨</div>';
 const act=d?(d.joined?'<span class="lkj">Joined ✔ Good luck 🍀</span>':`<button class="lkb" onclick="LuckyDraw.join(${d.id})">Join now 🍀</button>`):'';
 return `<div class="lk" id="lkHome"><i class="lks" style="top:10px;left:14px">✨</i><i class="lks" style="top:16px;right:16px;animation-delay:.6s">💎</i><i class="lks" style="bottom:56px;left:10px;animation-delay:1.1s">⭐</i><i class="lks" style="bottom:70px;right:12px;animation-delay:1.6s">✨</i>
<div class="lkt"><span>👑</span><b>Lucky Draw</b><span>👑</span></div>${it&&it.img?`<div class="lkgift" style="height:96px"><img class="lkimg" src="${esc(it.img)}" alt="" onerror="this.style.display='none'"></div>`:'<div class="lkgift"><span class="lkg1">🎟️</span><span class="lkg2">🎁</span><span class="lkg3">🎟️</span></div>'}${body}
<div class="lkrow">${act}<button class="lko" onclick="LuckyDraw.open()">View all draws</button></div>${w?`<div class="lkw">🎉 ${esc(w.name)} won ${w.prize_points} pts</div>`:''}</div>`}
function inject(force){const app=document.getElementById('app');if(!app||!B)return;const qa=app.querySelector('.qa');if(!qa||!app.querySelector('.hero'))return;
 const ex=document.getElementById('lkHome');if(ex&&!force)return;if(ex)ex.remove();qa.insertAdjacentHTML('afterend',homeHtml())}
function card(d){const open=isOpen(d),it=IT(d);
 const act=d.joined?'<span class="tag">Joined ✔</span>':open?`<button onclick="LuckyDraw.join(${d.id})">Join</button>`:'<span class="tag">Entries closed</span>';
 return `<div class="card"><div class="gr">${it&&it.img?`<img src="${esc(it.img)}" alt="" onerror="this.style.display='none'" style="width:54px;height:54px;border-radius:14px;object-fit:cover;flex:none;border:2px solid #ffd54a">`:'<span class="ic c1">🎁</span>'}<div><b>${esc(it?it.n:d.title)}</b><div class="mute">${d.entry_cost>0?'Entry: '+d.entry_cost+' pts':'Free entry'}</div></div></div>
<div class="row" style="margin-top:10px"><span class="rw">🏆 ${d.prize_points} pts · PKR ${rsF(d.prize_points)}</span>${act}</div>
<div class="mute" style="margin-top:6px">${d.entries} joined</div>${d.ends_at?`<div class="mute">Ends: ${when(d.ends_at)}</div>`:''}${!open&&d.joined?'<div class="mute">Winner coming soon</div>':''}</div>`}
const wn=w=>`<div class="card row"><div><b>${esc(String(w.title).split('|')[0].trim())}</b><div class="mute">${esc(w.name)}${w.me?' (you)':''}</div></div><span class="rw">${String(w.title).includes('|')?'🎁':'+'+w.prize_points+' pts'}</span></div>`;
function paint(){const e=document.getElementById('ldb');if(!e||!ready())return;const ds=(B&&B.draws)||[],ws=(B&&B.winners)||[];
 e.innerHTML=`<div class="row"><div class="hd gr" style="font-size:20px">🎰 <span class="lkg">Lucky Draw</span></div><button class="o" style="padding:4px 12px" onclick="LuckyDraw.close()" aria-label="Close">✕</button></div>
<div class="mute">Your points: <b>${P.points}</b></div>
${ws.some(w=>w.me)?'<div class="sum">🎉 Congratulations! You won a lucky draw.</div>':''}
<div class="sec">Open draws</div>${ds.map(card).join('')||'<div class="card mute">No draws right now. Check back soon!</div>'}
<div class="sec">Past winners</div>${ws.map(wn).join('')||'<div class="card mute">No winners yet.</div>'}
<div class="sum" style="margin-top:14px"><b>How it works</b><div class="mute">Tap Join. When entries close, the winner is chosen and the prize points are added to their account.</div></div>`}
async function loadB(silent){try{const{data,error}=await sb.rpc('draw_board');if(error)throw error;B=data||{draws:[],winners:[]};inject(true);paint()}catch(e){if(!silent)toast(e.message||'Error')}}
function open(){if(document.getElementById('ld'))return;const d=document.createElement('div');d.id='ld';d.className='ov';d.style.zIndex=40;d.onclick=e=>{if(e.target===d)close()};d.innerHTML='<div class="sh" id="ldb" style="padding:14px"></div>';document.body.appendChild(d);paint();loadB()}
function close(){const d=document.getElementById('ld');if(d)d.remove()}
async function join(id){const d=((B&&B.draws)||[]).find(x=>x.id===id);if(!d)return;
 if(d.entry_cost>0&&!await uiConfirm(L('Join this draw?','اس ڈرا میں شامل ہوں؟'),L(`Join this draw for ${d.entry_cost} points?`,`${d.entry_cost} پوائنٹس میں اس ڈرا میں شامل ہوں؟`),L('Join','شامل ہوں')))return;
 const{error}=await sb.rpc('enter_draw',{p_draw:id});if(error){toast(error.message);return}
 try{window.SFX?SFX.play('join'):(navigator.vibrate&&navigator.vibrate(15))}catch(e){}try{boom()}catch(e){}
 toast(L('You joined the draw. Good luck! 🍀','آپ ڈرا میں شامل ہو گئے۔ نصیب اچھا ہو! 🍀'));
 try{if(typeof load==='function')await load()}catch(e){}await loadB()}
window.LuckyDraw={open,close,join};
let q=0;const app=document.getElementById('app');
if(app&&window.MutationObserver)new MutationObserver(()=>{if(q)return;q=1;requestAnimationFrame(()=>{q=0;inject()})}).observe(app,{childList:true});
(function init(){if(ready())loadB(true);else setTimeout(init,700)})();
setInterval(()=>{if(!document.hidden&&ready())loadB(true)},45000);
})();

/* ===== ui2 ===== */
/* CrownEarn UI 2: Referral page, floating Help button with chat panel */





const WA=`<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>`;
function referView(){
 const pct=D.cfg.referral_percent??10,fb=+D.cfg.referral_first_bonus||0,R=D.refs||[],earned=R.reduce((a,x)=>a+(+x.earned||0),0),act=R.filter(x=>+x.tasks>0).length;
 const link=refLink(),msg='Join CrownEarn: complete simple tasks and earn PKR. '+link;
 return `<div class="hd" style="margin:4px 2px">Referral 🤝</div><div class="mute" style="margin:0 2px">Invite friends. Earn commission whenever they earn.</div>
<div class="hero" style="display:block;text-align:center"><small>Your commission</small><div class="big">${pct}%</div><small>of every task your friends complete, for as long as they use the app${fb?`<br>+ ${fb} pts when a friend completes ${D.cfg.referral_min_tasks||3} tasks`:''}</small></div>
<div class="grid3"><div class="card"><b>${R.length}</b><span class="mute">Friends</span></div><div class="card"><b>${act}</b><span class="mute">Active</span></div><div class="card"><b>${earned}</b><span class="mute">Pts earned</span></div></div>
<div class="card"><b>Your link</b><div class="sum" style="word-break:break-all"><b dir="ltr">${esc(link)}</b></div><div class="two"><button class="g" onclick="copyRef()">Copy link</button><a href="https://wa.me/?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener noreferrer" style="background:#25d366;color:#fff;display:inline-flex;align-items:center;justify-content:center;gap:8px;font-weight:700;border-radius:14px;padding:10px 14px;text-decoration:none;border-bottom:4px solid #1a9e4b">${WA} WhatsApp</a></div><div class="mute" style="margin-top:8px">Your code: <b>${esc(P.ref_code)}</b></div></div>
<div class="card"><b>How it works</b><div class="mute">1. Send your link to a friend, for example on WhatsApp.<br>2. They sign up and complete tasks.<br>3. You get ${pct}% extra on every approved task. For example, a friend earns 500 pts and you get ${Math.floor(500*pct/100)} pts. It does not reduce their earnings.</div></div>
<div class="sec">Your friends (${R.length})</div>${R.map(x=>`<div class="card"><div class="row"><b>${esc(x.name)} <span class="mute">· ID ${esc(x.fid||'')}</span></b><span class="rw">+${x.earned} pts</span></div><div class="mute">Joined ${new Date(x.joined).toLocaleDateString()} · ${x.tasks??0} tasks done${+x.tasks>0?' · active':' · not started yet'}</div></div>`).join('')||'<div class="card mute">No friends yet. Share your link to get started.</div>'}`}
const AGENT=n=>`<svg width="${n}" height="${n}" viewBox="0 0 64 64" aria-hidden="true"><path d="M12 62c0-12 9-18 20-18s20 6 20 18z" fill="#6a4cf5"/><rect x="28" y="40" width="8" height="8" rx="3" fill="#f2c09a"/><circle cx="32" cy="30" r="15" fill="#ffd9b3"/><path d="M17 29c0-10 6-17 15-17s15 7 15 17c-3-6-8-9-15-9s-12 3-15 9z" fill="#4a3200"/><path d="M15 31v-3c0-11 7-19 17-19s17 8 17 19v3" fill="none" stroke="#2b2b3a" stroke-width="3.5" stroke-linecap="round"/><rect x="10" y="28" width="7" height="12" rx="3.5" fill="#2b2b3a"/><rect x="47" y="28" width="7" height="12" rx="3.5" fill="#2b2b3a"/><path d="M50.5 39c0 7-6 10-13 10" fill="none" stroke="#2b2b3a" stroke-width="2.5" stroke-linecap="round"/><circle cx="36.5" cy="49" r="3" fill="#2b2b3a"/><circle cx="26.5" cy="31" r="2" fill="#4a3200"/><circle cx="37.5" cy="31" r="2" fill="#4a3200"/><ellipse cx="23" cy="36" rx="3" ry="2" fill="#ff9aa2" opacity=".7"/><ellipse cx="41" cy="36" rx="3" ry="2" fill="#ff9aa2" opacity=".7"/><path d="M27 38c2.5 3 7.5 3 10 0" fill="none" stroke="#4a3200" stroke-width="2" stroke-linecap="round"/></svg>`;
function fabBadge(){const b=$('fbd');if(b){b.style.display=unread?'inline-block':'none';b.textContent=''}}
function mountFab(){if(!P||$('fab'))return;document.body.insertAdjacentHTML('beforeend',`<button id="fab" aria-label="Customer service" onclick="openHelp()" style="position:fixed;right:14px;bottom:calc(82px + env(safe-area-inset-bottom,0px));height:52px;border-radius:26px;border:0;background:linear-gradient(135deg,#ffe9ad,#f3c969);color:#4a3200;box-shadow:0 10px 26px rgba(243,201,105,.45),inset 0 1px 0 rgba(255,255,255,.5);z-index:25;display:flex;align-items:center;gap:7px;padding:0 14px 0 10px;font-weight:800;font-size:11px;line-height:1.15"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4a3200" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.6L4 20l1-4.2A8.5 8.5 0 1 1 21 11.5Z"/><circle cx="9" cy="11.5" r="1" fill="#4a3200" stroke="none"/><circle cx="13" cy="11.5" r="1" fill="#4a3200" stroke="none"/><circle cx="17" cy="11.5" r="1" fill="#4a3200" stroke="none"/></svg><span style="text-align:left">Customer<br>Service</span><i class="bdg" id="fbd" style="position:absolute;top:-4px;right:-4px;display:none"></i><i class="dot-live" aria-hidden="true" style="border-color:#ffe9ad"></i></button>`);fabBadge()}
function openHelp(){if($('hp')||!window.Chat)return;const d=document.createElement('div');d.id='hp';d.className='ov';d.style.zIndex=40;d.onclick=e=>{if(e.target===d)closeHelp()};
 d.innerHTML=`<div class="sh" style="padding:14px"><div class="row"><div class="hd gr" style="font-size:20px">${AGENT(30)} Customer Service</div><button class="o" style="padding:4px 12px" onclick="closeHelp()" aria-label="Close">✕</button></div>${helpView().replace(/<div class="hd"[^>]*>.*?<\/div>/,'')}</div>`;
 document.body.appendChild(d);Chat.open($('chat'),U.id,'user',helpRef);fetchHours()}
function closeHelp(){if(window.Chat)Chat.close();const d=$('hp');if(d)d.remove()}
function patch2(){if(tab==='wallet'){const bd=[...document.querySelectorAll('#app .sec')].find(e=>e.textContent==='My badges');if(bd){const c=bd.nextElementSibling;if(c)c.remove();bd.remove()}}}

/* ===== extras ===== */
/* CrownEarn Home extras: announcement, missions, weekly top earners, recent payouts */
async function homeExtras(){
 const[a,b,r]=await Promise.all([sb.from('settings').select('text_value').eq('key','announcement').single(),sb.rpc('weekly_board'),sb.rpc('recent_payouts')]);
 if(tab!=='home')return;
 const an=a.data&&a.data.text_value,e1=$('ann');if(e1&&an)e1.innerHTML=`<div class="card" style="border:2px solid var(--gold)"><b>📢 Announcement</b><div style="overflow-wrap:anywhere;white-space:pre-wrap;margin-top:4px">${esc(an)}</div></div>`;
 const bd=b.data||{},top=bd.top||[],me=bd.me,pay=Array.isArray(r.data)?r.data:[],hx=$('hx');if(!hx)return;
 const medal=i=>['🥇','🥈','🥉'][i]||(i+1)+'.';
 const done=D.subs.filter(s=>s.user_id===U.id&&s.status==='approved').length,mine=D.tasks.filter(t=>t.owner===U.id).length;
 const M=[['🌱','Complete your first task',done,1],['⭐','Complete 5 tasks',done,5],['🔥','Keep a 3-day streak',P.streak,3],['🤝','Invite a friend',D.refs.length,1],['📣','Give your first task',mine,1],['💸','Make your first withdrawal',D.wds.length,1]];
 const open=M.filter(m=>m[2]<m[3]).slice(0,3),st=P.streak,BG=[['🌱','First task',done>=1],['🔥','3-day streak',st>=3],['💸','First withdrawal',D.wds.length>=1],['🏆','Gold member',done>=3]],lv=1+Math.floor((done*100+st*20)/200);
 hx.innerHTML=`<div class="sec">Missions</div>${open.map(m=>`<div class="card"><div class="row"><span>${m[0]} ${m[1]}</span><span class="tag">${Math.min(m[2],m[3])}/${m[3]}</span></div><div class="pb" style="background:var(--soft);height:10px"><i style="width:${Math.min(100,m[2]/m[3]*100)}%"></i></div></div>`).join('')||'<div class="card mute">All missions complete. Well done! 🎉</div>'}
<div class="sec">Top earners this week 🏆</div><div class="card">${top.length?top.map((t,i)=>`<div class="row" style="${t.me?'font-weight:700':''}"><span>${medal(i)} ${esc(t.name)}${t.me?' (you)':''}</span><span class="mute">${t.pts} pts</span></div>`).join(''):'<div class="mute">No one yet. Complete a task to be first!</div>'}${me&&!top.some(t=>t.me)?`<div class="mute" style="margin-top:6px">You: #${me.rank} · ${me.pts} pts</div>`:''}</div>
<div class="sec">My badges · Level ${lv}</div><div class="card"><div class="bd">${BG.map(b=>`<div class="${b[2]?'on':''}"><span>${b[0]}</span>${b[1]}</div>`).join('')}</div></div>
${pay.length?`<div class="sec">Recent payouts ✅</div>${pay.map(p=>`<div class="card row"><span>${esc(p.name)}</span><span class="rw">PKR ${p.amt} paid</span></div>`).join('')}`:''}`}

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
const tr=s=>{const k=s.trim();if(!k)return null;if(T[k]!=null)return T[k];for(const[r,f]of P){const m=k.match(r);if(m)return f(...m.slice(1))}
 let m=k.match(/^([^\sA-Za-z0-9+\-.:(#]+) (.+)$/);if(m&&T[m[2]]!=null)return m[1]+' '+T[m[2]];
 m=k.match(/^(.+?) ([^\sA-Za-z0-9+\-.:)]+)$/);if(m&&T[m[1]]!=null)return T[m[1]]+' '+m[2];return null};
let lang='en';try{lang=localStorage.getItem('lang')||'en'}catch(e){}
function one(n){const k=n.__en!=null?n.__en:n.nodeValue;let out=k;if(lang==='ur'){const t=tr(k);if(t!=null)out=k.match(/^\s*/)[0]+t+k.match(/\s*$/)[0]}if(out!==n.nodeValue){if(n.__en==null)n.__en=k;n.nodeValue=out}}
function attrs(root){root.querySelectorAll('[placeholder],[aria-label]').forEach(e=>{for(const a of['placeholder','aria-label']){if(!e.hasAttribute(a))continue;const k=e['__'+a]!=null?e['__'+a]:e.getAttribute(a),t=lang==='ur'?tr(k):null,v=t!=null?t:k;if(v!==e.getAttribute(a)){if(e['__'+a]==null)e['__'+a]=k;e.setAttribute(a,v)}}})}
function apply(){const root=document.body;if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const p=n.parentNode&&n.parentNode.nodeName;if(p==='SCRIPT'||p==='STYLE')continue;one(n)}attrs(root);btn()}
function btn(){const a=document.getElementById('app');if(!a||document.getElementById('lt'))return;a.insertAdjacentHTML('afterbegin',`<div id="lt" style="display:flex;justify-content:flex-end;gap:8px"><button class="o" style="padding:2px 12px;font-size:13px;border-bottom-width:2px" onclick="Lang.toggle()" aria-label="Language">🌐 ${lang==='ur'?'English':'اردو'}</button></div>`)}
function mode(){const h=document.documentElement;h.lang=lang;h.dir=lang==='ur'?'rtl':'ltr';if(lang==='ur'&&!document.getElementById('lgs')){document.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;600;700&display=swap"><style id="lgs">html[lang=ur] body,html[lang=ur] button,html[lang=ur] input,html[lang=ur] .hd,html[lang=ur] .sec,html[lang=ur] .big{font-family:"Noto Naskh Arabic","Sora",system-ui,sans-serif}html[lang=ur] input:not([inputmode]){text-align:start;unicode-bidi:plaintext}html[lang=ur] body{line-height:1.8}</style>')}}
function set(l){lang=l;try{localStorage.setItem('lang',l)}catch(e){}mode();const b=document.getElementById('lt');if(b)b.remove();apply()}
window.Lang={toggle:()=>{try{localStorage.setItem('lang',lang==='ur'?'en':'ur')}catch(e){}location.reload()},set,tr};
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
announcement:{en:d=>['Announcement 📢',d.text],ur:d=>['اعلان 📢',d.text]}};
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
 o.innerHTML=`<div class="sh" style="padding:14px"><div class="row"><div class="hd" style="font-size:20px">🔔 ${ur?'نوٹیفکیشن':'Notifications'}</div><button class="o" style="padding:4px 12px" aria-label="Close" onclick="document.getElementById('nl').remove()">✕</button></div>${nt}${N.length?N.map(n=>{const[a,b]=fmt(n),nw=new Date(n.created_at)>t0;return `<div class="card" style="${nw?'border-color:var(--gold);border-width:2px':''}"><b>${esc(a)}</b><div>${esc(b)}</div><div class="mute" style="font-size:12px">${when(n.created_at)}</div></div>`}).join(''):`<div class="card mute">${ur?'ابھی کوئی نوٹیفکیشن نہیں۔':'No notifications yet.'}</div>`}</div>`;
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
async function save(s){const j=s.toJSON();await sb.rpc('save_push_sub',{p_endpoint:j.endpoint,p_p256dh:j.keys.p256dh,p_auth:j.keys.auth,p_lang:lg()})}
async function on(){const t=S[lg()];try{if(await Notification.requestPermission()!=='granted'){render();return}
 let k=(typeof D!=='undefined'&&D.cfg&&D.cfg.vapid_public)||'';
 if(!k){const{data}=await sb.from('settings').select('text_value').eq('key','vapid_public').single();k=data&&data.text_value}
 if(!k){toast(t.err);return}
 const r=await navigator.serviceWorker.ready;let s=await r.pushManager.getSubscription();
 if(!s)s=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key(k)});
 await save(s);render()}catch(e){toast(t.err)}}
async function off(){try{const s=await cur();if(s){const ep=s.endpoint;await s.unsubscribe();await sb.rpc('drop_push_sub',{p_endpoint:ep})}}catch(e){}render()}
async function render(){const box=document.getElementById('pa');if(!box)return;const t=S[lg()];let h;
 if(!ok())h=`<div class="mute">${t.na}</div>`;
 else if(Notification.permission==='denied')h=`<div class="mute">${t.no}</div>`;
 else{const s=await cur().catch(()=>null);h=s&&Notification.permission==='granted'?`<div class="row"><b>${t.is}</b><button class="o" style="padding:4px 12px" onclick="Alerts.off()">${t.off}</button></div>`:`<div class="mute" style="margin-bottom:8px">${t.hint}</div><button class="g w" onclick="Alerts.on()">🔔 ${t.on}</button>`}
 box.innerHTML=h}
window.Alerts={on,off};
let raf=0;new MutationObserver(()=>{if(raf)return;raf=1;requestAnimationFrame(()=>{raf=0;const sh=document.querySelector('#nl .sh');if(false&&sh&&!document.getElementById('pa')){sh.firstElementChild.insertAdjacentHTML('afterend','<div class="card" id="pa" style="margin-top:10px"></div>');render()}})}).observe(document.body,{childList:true,subtree:true});
const iv=setInterval(async()=>{if(!ready())return;clearInterval(iv);if(ok()&&Notification.permission==='granted'){const s=await cur().catch(()=>null);if(s)save(s)}},1500);
})();

/* ===== names ===== */
/* CrownEarn: account name for deposits and withdrawals */
const acctMem=()=>{try{return JSON.parse(localStorage.getItem('acct')||'{}')}catch(e){return{}}};
const acctSave=o=>{try{localStorage.setItem('acct',JSON.stringify({...acctMem(),...o}))}catch(e){}};
let ACC={};
function showAcct(){const k=M==='Easypaisa'?'easy':'jazz',num=ACC['pay_'+k+'_number'],nm=ACC['pay_'+k+'_name'],e=$('acct');if(e)e.innerHTML=num?`Send money to this account:<br>Number: <b dir="ltr">${esc(num)}</b><br>Account name: <b>${esc(nm||'-')}</b>`:'Not set yet. Please contact Customer Service.'}
async function openD2(){M='JazzCash';ACC={};try{const{data}=await sb.from('settings').select('key,text_value').in('key',['pay_jazz_number','pay_jazz_name','pay_easy_number','pay_easy_name']);(data||[]).forEach(r=>{ACC[r.key]=r.text_value||''})}catch(e){}
 sheet('Make a deposit','Send the money, enter the transaction ID, and your credit is added after review.',MSF('showAcct()')+`<div class="sum" id="acct"></div><label>Amount (PKR)</label><input id="da" inputmode="numeric" placeholder="500"><label>Transaction ID</label><input id="dt" placeholder="1234567890">`,'Send request','reqD()');showAcct()}
let WSEL=null;
const wdOpts=()=>((window.CE&&CE.tiers)||[]).filter(x=>+x.a>0);
const wdPts=x=>Math.ceil(((+x.a||0)+(+x.f||0))/rate());
function wdPick(i){WSEL=i;const o=wdOpts()[i];document.querySelectorAll('#wdt button').forEach((b,j)=>b.classList.toggle('on',j===i));
 const e=$('wsum');if(e&&o){const f=+o.f||0;e.innerHTML=L('You receive','آپ کو ملے گا')+': <b>PKR '+o.a+'</b>'+(f>0?'<br>'+L('Fee','فیس')+': PKR '+f+'<br>'+L('Taken from your earnings','آپ کی کمائی سے کٹے گا')+': <b>PKR '+(+o.a+f)+'</b>':'<br>'+L('No fee','کوئی فیس نہیں'))}}
const openW2=()=>{M='JazzCash';const m=acctMem(),o=wdOpts();WSEL=null;
 const grid=o.length?`<div class="sum" style="margin-top:2px">🪙 ${P.points} ${L('points','پوائنٹس')} = <b>PKR ${rs(P.points)}</b></div><label>${L('Choose an amount','رقم منتخب کریں')}</label><div class="wdt" id="wdt">${o.map((x,i)=>{const ok=P.points>=wdPts(x),f=+x.f||0;return `<button ${ok?'':'disabled'} onclick="wdPick(${i})"><b>PKR ${esc(x.a)}</b><small>${f>0?L('Fee','فیس')+' '+f:L('No fee','کوئی فیس نہیں')}</small></button>`}).join('')}</div><div class="sum" id="wsum">${L('Pick an amount above','اوپر سے رقم منتخب کریں')}</div>`:'';
 sheet('Withdraw',o.length?`Your balance: <b>PKR ${rs(P.points)}</b>`:`You will receive: <b>PKR ${rs(P.points)}</b>`,grid+MS+`${CE.eta?'<div class="mute" style="margin-top:8px">⏱ '+esc(CE.eta)+'</div>':''}<label>Account name (the name on your account)</label><input id="wn" maxlength="60" placeholder="Name" value="${esc(m.name||'')}"><label>Account number</label><input id="ph" inputmode="numeric" maxlength="11" placeholder="03XXXXXXXXX" value="${esc(m.num||'')}"><div class="mute" style="margin-top:6px">Double-check your name and number before sending.</div>`,'Send request','confirmW()')};
async function confirmW(){const n=$('ph').value.trim(),nm=$('wn').value.trim(),o=wdOpts();
 if(o.length){const x=o[WSEL];if(!x){toast(L('Cannot continue: choose an amount first','آگے نہیں بڑھ سکتے: پہلے رقم منتخب کریں'));return}
  if(P.points<wdPts(x)){toast('Not enough points');return}
  if(nm.length<3){toast('Enter your account name');return}if(!/^03\d{9}$/.test(n)){toast('Enter a valid number, like 03001234567');return}
  const fee=+x.f||0,pts=wdPts(x);
  if(!await uiConfirm(L('Confirm withdrawal','نکلوانے کی تصدیق'),L(`You receive: PKR ${x.a}\nFee: PKR ${fee}\nPoints deducted: ${pts}\nTo: ${M} · ${n}\nName: ${nm}\n\nIf the request is rejected, your points come back.`,`آپ کو ملے گا: PKR ${x.a}\nفیس: PKR ${fee}\nکٹنے والے پوائنٹس: ${pts}\nاکاؤنٹ: ${M} · ${n}\nنام: ${nm}\n\nدرخواست رد ہوئی تو پوائنٹس واپس آ جائیں گے۔`),L('Confirm & send','تصدیق کریں اور بھیجیں')))return;
  if(window.WBUSY)return;window.WBUSY=1;let ok=false;try{ok=await rpc('request_withdraw_tier',{p_method:M,p_account:n,p_name:nm,p_amount:+x.a})}finally{window.WBUSY=0}
  if(ok){acctSave({name:nm,num:n});closeW();win('Request sent ✅','After review, PKR '+x.a+' will reach your '+M)}return}
 if(P.points<MINW()){toast('Minimum withdrawal is '+MINW()+' points');return}
 if(nm.length<3){toast('Enter your account name');return}if(!/^03\d{9}$/.test(n)){toast('Enter a valid number, like 03001234567');return}
 const v=P.points;
 if(!await uiConfirm(L('Confirm withdrawal','نکلوانے کی تصدیق'),L(`You receive: PKR ${rs(v)}\nPoints deducted: ${v}\nTo: ${M} · ${n}\nName: ${nm}\n\nIf the request is rejected, your points come back.`,`آپ کو ملے گا: PKR ${rs(v)}\nکٹنے والے پوائنٹس: ${v}\nاکاؤنٹ: ${M} · ${n}\nنام: ${nm}\n\nدرخواست رد ہوئی تو پوائنٹس واپس آ جائیں گے۔`),L('Confirm & send','تصدیق کریں اور بھیجیں')))return;
 if(window.WBUSY)return;window.WBUSY=1;let ok=false;try{ok=await rpc('request_withdraw',{p_method:M,p_account:n,p_points:v,p_name:nm})}finally{window.WBUSY=0}
 if(ok){acctSave({name:nm,num:n});closeW();win('Request sent ✅','After review, PKR '+rs(v)+' will reach your '+M)}}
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
const row=(w,x)=>`<div class="card row tx ${w==='Withdraw'?'out':'in'}"><span>${w} <b>PKR ${x.amount_pkr}</b> <span class="mute">${esc(x.method)}</span><div class="mute" style="font-size:12px">${dt(x.created_at)}${w==='Withdraw'&&x.status==='paid'&&x.note?' · ID: '+esc(x.note):''}</div></span>${TAG[x.status]}</div>`;
const rcpt=w=>`<div class="card rcp"><b>✅ PKR ${w.amount_pkr} paid via ${esc(w.method)}</b><div class="mute">${w.note?'Transaction ID: '+esc(w.note):'Payment sent'} · ${new Date(w.created_at).toLocaleDateString()}</div></div>`;
const led=x=>`<div class="card row tx ${(x.points<0||x.pkr<0)?'out':'in'}"><span>${KIND[x.kind]||esc(x.kind)}<div class="mute">${esc(x.note||'')}</div></span><b style="color:${(x.points<0||x.pkr<0)?'#e0475b':'var(--mint)'}">${x.points?(x.points>0?'+':'')+x.points+' pts':(x.pkr>0?'+':'')+'PKR '+x.pkr}</b></div>`;
function panel(k,items,empty,on){
 const ic={wd:'📤',dp:'📥',rc:'✅',tx:'📒'}[k]||'📂';
 (window.__tidyData=window.__tidyData||{})[k]=items;(window.__tidyEmpty=window.__tidyEmpty||{})[k]=empty;
 return `<div id="tp_${k}" ${on?'':'hidden'}>${items.slice(0,FIRST).map(h=>`<div>${h}</div>`).join('')||emptyCard(ic,empty)}${items.length>FIRST?`<button class="o w tdm" onclick="Tidy.viewAll('${k}')">${L('View all','سب دیکھیں')} (${items.length})</button>`:''}</div>`}
const ACCT_BTNS=()=>`<button class="actt acc" onclick="openChangePw()"><span class="acti"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></span><b>${L('Change password','پاس ورڈ بدلیں')}</b></button><button class="actt acc out" onclick="logout()"><span class="acti"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg></span><b>${L('Log out','لاگ آؤٹ')}</b></button>`;
function wallet(){
 const can=P.points>=MINW(),pct=Math.min(100,P.points/MINW()*100),done=D.subs.filter(s=>s.user_id===U.id&&s.status==='approved').length,today=new Date().toISOString().slice(0,10),yest=new Date(Date.now()-864e5).toISOString().slice(0,10),alive=P.last_claim===today||P.last_claim===yest,st=alive?P.streak:0,lv=1+Math.floor((done*100+st*20)/200);
 const wd=D.wds.map(x=>row('Withdraw',x)),dp=D.deps.map(x=>row('Deposit',x)),rc=D.wds.filter(w=>w.status==='paid').map(rcpt),tx=D.led.map(led);
 const T=[['wd','📤','Withdrawals',wd,'No withdrawals yet.'],['dp','📥','Deposits',dp,'No deposits yet.'],['rc','✅','Receipts',rc,'No receipts yet.'],['tx','📒','History',tx,'No transactions yet.']];
 const cur=(window.__wt&&T.some(t=>t[0]===window.__wt))?window.__wt:(wd.length?'wd':rc.length?'rc':dp.length?'dp':'tx');
 return `<div class="card gr" style="margin-top:4px">${mascot(64)}<div style="flex:1"><div class="hd" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">${esc(P.name)} <span class="mute" style="font-size:13px;font-weight:600">Level ${lv}</span> ${tierBadge(lv)}</div><div class="mute">${done} tasks done · ${D.wds.length} withdrawals</div></div></div>
<div class="wc" style="margin-top:14px"><small>My earnings (withdrawable)</small><div class="big"><span style="font-size:20px">PKR </span><span id="cnt">0</span></div><small>${P.points} pts · ${Math.round(1/rate())} pts = PKR 1</small>${(()=>{const pp=D.subs.filter(x=>x.user_id===U.id&&x.status==='pending').reduce((a,x)=>{const tk=D.tasks.find(y=>y.id===x.task_id);return a+(tk?tk.reward_points:0)},0);return (pp?`<small style="display:block;margin-top:4px">⏳ ${L('Under review','جانچ جاری')}: +${pp} pts (PKR ${rs(pp)})</small>`:'')+(CE.eta?`<small style="display:block;margin-top:2px">⏱ ${esc(CE.eta)}</small>`:'')})()}<div class="pb"><i style="width:${pct}%"></i></div><button class="g w" style="margin-top:12px" ${can?'':'disabled'} onclick="openW()">Withdraw</button>${can?'':`<div style="font-size:13px;margin-top:6px;text-align:center">Earn ${MINW()-P.points} more points to withdraw</div>`}</div>
<div class="mc"><small>Task credit (deposit)</small><div class="big"><span style="font-size:20px">PKR </span>${P.credit_pkr}</div><small>Use it to give tasks to others</small><div class="two" style="margin-top:12px"><button class="g" onclick="openD()">Deposit</button><button class="o" onclick="go('create')">Add task</button></div></div>
<div class="sec">${L('Revenue details','آمدنی کی تفصیل')}</div>
${(window.__tidyData=window.__tidyData||{},window.__tidyEmpty=window.__tidyEmpty||{},window.__tidyData.tx=tx,window.__tidyEmpty.tx='No transactions yet.','')}<div id="rvd">${tx.slice(0,6).map(h=>`<div>${h}</div>`).join('')||emptyCard('📒','No transactions yet.')}${tx.length>6?`<button class="o w tdm" onclick="Tidy.viewAll('tx')">${L('View all','سب دیکھیں')} (${tx.length})</button>`:''}</div>
<div class="sec">${L('Withdrawals & deposits','رقم نکلوانا اور ڈپازٹ')}</div>
${(()=>{const c2=window.__wt==='dp'?'dp':window.__wt==='wd'?'wd':((wd.length||!dp.length)?'wd':'dp');return `<div class="tp tdtabs" id="tdtabs"><button class="${c2==='wd'?'on':''}" onclick="Tidy.show('wd')">${L('Withdrawals','رقم نکلوانا')} <i>${wd.length}</i></button><button class="${c2==='dp'?'on':''}" onclick="Tidy.show('dp')">${L('Deposits','ڈپازٹ')} <i>${dp.length}</i></button></div>${panel('wd',wd,'No withdrawals yet.',c2==='wd')}${panel('dp',dp,'No deposits yet.',c2==='dp')}`})()}
${inviteCard()}
${P.is_admin?'<a class="bt" style="display:block;text-align:center;margin-top:14px" href="admin.html">Open Admin Panel</a>':''}`}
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
window.chkUnread=async function(){if(typeof U==='undefined'||!U)return;
 const{count}=await sb.from('messages').select('id',{count:'exact',head:true}).eq('user_id',U.id).eq('sender','admin').eq('seen',false).gt('created_at',new Date(Math.max(Date.now()-864e5,+new Date((()=>{try{return localStorage.getItem('chatSeenAt')}catch(e){return 0}})()||0))).toISOString());
 const n=count||0;if(n!==unread){unread=n;navDraw()}};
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
const _openHelpChat=openHelp;
openHelp=function(){if(arguments.length||$('hp')||$('gdp'))return _openHelpChat.apply(this,arguments);openGuide()};
(function w(){if(!window.LangAdd)return setTimeout(w,60);LangAdd({'How to use CrownEarn':'کراؤن ارن کیسے استعمال کریں','Chat with Customer Service':'کسٹمر سروس سے چیٹ کریں'})})();
(function w2(){if(!window.LangAdd)return setTimeout(w2,60);LangAdd({'6+ characters':'کم از کم 6 حروف','8+ characters':'کم از کم 8 حروف','Proof':'ثبوت','Close':'بند کریں','Skip':'چھوڑیں','Verified':'تصدیق شدہ','Verified from our records':'ہمارے ریکارڈ سے تصدیق شدہ','Customer service':'کسٹمر سروس','Language':'زبان','Notifications':'نوٹیفکیشن','Hide':'چھپائیں','Help and support':'مدد اور سپورٹ','Invite friends':'دوستوں کو بلائیں','Join now':'ابھی شامل ہوں','Something went wrong.':'کچھ غلط ہو گیا۔','Could not load your account.':'آپ کا اکاؤنٹ لوڈ نہیں ہو سکا۔','Cannot reach the database.':'ڈیٹا بیس سے رابطہ نہیں ہو سکا۔','Forgot password?':'پاس ورڈ بھول گئے؟','withdrawals paid':'ودڈرا ادا ہو چکے','sent to members':'ممبرز کو بھیجے گئے','Withdraw to':'ادائیگی یہاں ملے گی'})})();

/* ===== CrownEarn v21: admin-controlled logos, design, texts and withdrawal options ===== */
(function(){
 if(window.CE)return;
 const KEYS=['wd_eta','wd_tiers','ui_config','ui_layout','logo_main','logo_login','logo_loading','logo_admin'];
 const CE=window.CE={eta:'',tiers:[],ui:{},l:{},lay:{},sig:''};
 const toUrl=v=>{v=String(v||'').trim();if(!v)return '';if(/^https:\/\//.test(v))return v;
  if(v.includes('/'))return sb.storage.from('logos').getPublicUrl(v).data.publicUrl;
  return /^[\w.-]+\.(png|jpe?g|webp|svg)$/i.test(v)?v:''};
 CE.logo=k=>CE.l[k]||'';
 try{const c=JSON.parse(localStorage.getItem('ce_ui')||'{}');CE.l=c.l||{};CE.tiers=Array.isArray(c.t)?c.t:[];CE.ui=c.u||{};CE.lay=c.y||{}}catch(e){}
 const hex=c=>/^#[0-9a-f]{6}$/i.test(c||'')?c:'';
 CE.css=()=>{const u=CE.ui||{},r=Math.max(4,Math.min(32,+u.r||0)),c1=hex(u.c1),c2=hex(u.c2),c3=hex(u.c3);let o=(window.CE_THEME_CSS&&u.th)?CE_THEME_CSS(u.th):'';
  if(c1||c2||c3){o+=':root:root:root:root{'+(c1?'--pri:'+c1+';':'')+((c1||c2)?'--grad:linear-gradient(135deg,'+(c1||'#5b8dff')+','+(c2||c1||'#8a5cff')+');':'')+(c3?'--gold:'+c3+';':'')+'}'}
  const B='#app button.g,#app button.o,#app button.w,#sheet button.g,#sheet button.w,#sheet button.o,#app a.bt,.mc .two button';
  if(r)o+=B+',.actt,.wdt button{border-radius:'+r+'px}';
  if(u.s==='s')o+=B+'{padding:6px 12px;font-size:13px}';
  if(u.s==='l')o+=B+'{padding:14px 22px;font-size:17px}';
  if(u.st==='s')o+='#app button.g,#app button.w,#sheet button.g,#sheet button.w,.mc .two button.g{background:var(--pri);box-shadow:none}';
  if(u.st==='o')o+='#app button.g,#app button.w,#sheet button.g,#sheet button.w,.mc .two button.g{background:transparent;color:var(--pri);border:2px solid var(--pri);box-shadow:none}';
  return o};
 const styleEl=()=>{let e=document.getElementById('ce-ui');if(!e){e=document.createElement('style');e.id='ce-ui';document.head.appendChild(e)}return e};
 CE.applyCss=()=>{try{styleEl().textContent=CE.css();const m=document.querySelector('meta[name=theme-color]');if(m&&window.CE_THEME_TC)m.setAttribute('content',CE_THEME_TC((CE.ui||{}).th))}catch(e){}};
 CE.texts=()=>(CE.ui&&Array.isArray(CE.ui.tx)?CE.ui.tx:[]).filter(x=>x&&x.f&&String(x.t??'')!==''&&!String(x.t).includes(x.f));
 let busy=0;
 CE.applyTexts=root=>{const T=CE.texts();if(!T.length||busy)return;busy=1;
  try{for(const r of (root?[root]:[document.getElementById('app'),document.getElementById('nav'),document.getElementById('sheet')]))if(r){const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const p=n.parentNode&&n.parentNode.nodeName;if(p==='SCRIPT'||p==='STYLE'||p==='TEXTAREA')continue;let v=n.nodeValue,ch=0;for(const x of T){if(v.includes(x.f)){v=v.split(x.f).join(x.t);ch=1}}if(ch)n.nodeValue=v}}}catch(e){}
  busy=0};
 CE.applyLogos=()=>{try{const u=CE.logo('main');document.querySelectorAll('.brand i').forEach(i=>{if(u){if(!i.dataset.ce){i.dataset.ce=i.innerHTML;}i.innerHTML='<img src="'+esc(u)+'" alt="" style="width:100%;height:100%;object-fit:contain;border-radius:8px">';i.style.background='none';i.style.boxShadow='none'}else if(i.dataset.ce){i.innerHTML=i.dataset.ce;i.style.background='';i.style.boxShadow=''}})}catch(e){}};

 /* ---- install the app ---- */
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();CE.bip=e;try{if(typeof P!=='undefined'&&P&&typeof draw==='function')draw()}catch(x){}});
 window.addEventListener('appinstalled',()=>{CE.bip=null;try{draw()}catch(x){}});
 CE.install=async()=>{const e=CE.bip;if(!e)return;e.prompt();try{await e.userChoice}catch(x){}CE.bip=null;try{draw()}catch(x){}};
 CE.instCard=()=>{try{if(!CE.bip||tab!=='home'||localStorage.getItem('ce_inst_x')==='1'||document.getElementById('ce-inst'))return;const a=document.getElementById('app');if(!a)return;const u=localStorage.getItem('lang')==='ur';
  a.insertAdjacentHTML('afterbegin',`<div class="card" id="ce-inst" style="display:flex;align-items:center;gap:10px;padding:10px 12px;margin-top:8px"><span style="font-size:22px">📲</span><div style="flex:1;font-weight:700;font-size:14px">${u?'ایپ کو فون میں انسٹال کریں':'Install the CrownEarn app'}</div><button class="g" style="padding:7px 14px;font-size:13px" onclick="CE.install()">${u?'انسٹال':'Install'}</button><button class="o" aria-label="Close" style="padding:4px 9px;font-size:13px" onclick="localStorage.setItem('ce_inst_x','1');this.parentNode.remove()">✕</button></div>`)}catch(x){}};
 /* ---- tasks screen: Open | In review | Completed ---- */
 window.__tf=window.__tf||'open';
 tasksView=function(){const me=U.id,mine=D.subs.filter(x=>x.user_id===me),sOf=t=>mine.find(x=>x.task_id===t.id);
  const open=avail().filter(t=>{const s=sOf(t);return !s||s.status==='rejected'}),rev=mine.filter(x=>x.status==='pending'),done=mine.filter(x=>x.status==='approved');
  const tk=id=>D.tasks.find(t=>t.id===id),row=(s,ic)=>{const t=tk(s.task_id);return t?taskCard(t):`<div class="card row"><span>${ic} ${esc((t&&t.title)||('Task #'+s.task_id))}</span><span class="tag">${s.status}</span></div>`};
  const TB=[['open',L('Open','کھلے'),open.length],['rev',L('In review','جانچ میں'),rev.length],['done',L('Completed','مکمل'),done.length]],cur=TB.some(x=>x[0]===window.__tf)?window.__tf:'open';
  const body=cur==='open'?(open.map(taskCard).join('')||emptyCard('📭','No tasks right now. Check back soon!')):cur==='rev'?(rev.map(s=>row(s,'⏳')).join('')||emptyCard('⏳','Nothing is under review right now.')):(done.map(s=>row(s,'✅')).join('')||emptyCard('✅','No completed tasks yet.'));
  return `<div class="hd" style="margin:4px 2px">Tasks 📋</div><div class="mute" style="margin:0 2px">${open.length} ${L('available','دستیاب')} · ${L('every proof is reviewed','ہر ثبوت کی جانچ ہوتی ہے')}</div><div class="tdtabs" style="margin-top:10px">${TB.map(x=>`<button class="${cur===x[0]?'on':''}" onclick="window.__tf='${x[0]}';draw()">${x[1]} <i>${x[2]}</i></button>`).join('')}</div>${body}`};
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
 CE.btnHtml=(c,pv)=>{const oc=pv?'':' onclick="CE.run(\''+esc(c.id)+'\')"',id=pv?'':' data-ce-c="'+esc(c.id)+'"',Lb=esc(c.l||''),I=esc(c.i||''),T=(I?I+' ':'')+Lb,G='grid-column:1/-1;margin-top:8px;width:100%;';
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
 CE.refresh=async()=>{try{const{data,error}=await sb.from('settings').select('key,text_value').in('key',KEYS);if(error||!data)return;
  const g=Object.fromEntries(data.map(r=>[r.key,r.text_value||'']));let ch=0;
  if('wd_tiers' in g){let t=[];try{t=JSON.parse(g.wd_tiers||'[]');if(!Array.isArray(t))t=[]}catch(e){t=[]}t=t.filter(x=>x&&+x.a>0).map(x=>({a:+x.a,f:Math.max(0,+x.f||0)})).sort((a,b)=>a.a-b.a);if(JSON.stringify(t)!==JSON.stringify(CE.tiers)){CE.tiers=t;ch=1}}
  if('ui_config' in g){let u={};try{u=JSON.parse(g.ui_config||'{}')||{}}catch(e){u={}}if(JSON.stringify(u)!==JSON.stringify(CE.ui)){CE.ui=u;ch=1}}
  if('wd_eta' in g&&g.wd_eta!==CE.eta){CE.eta=g.wd_eta;ch=1}
  if('ui_layout' in g&&!window.CE_EDITING){let y={};try{y=JSON.parse(g.ui_layout||'{}')||{}}catch(e){y={}}if(JSON.stringify(y)!==JSON.stringify(CE.lay)){CE.lay=y;ch=1}}
  for(const [k,n] of [['logo_main','main'],['logo_login','login'],['logo_loading','loading'],['logo_admin','admin']])if(k in g){const v=toUrl(g[k]);if(v!==(CE.l[n]||'')){CE.l[n]=v;ch=1}}
  try{if(!window.CE_EDITING)localStorage.setItem('ce_ui',JSON.stringify({l:CE.l,t:CE.tiers,u:CE.ui,y:CE.lay,css:CE.css(),tc:window.CE_THEME_TC?CE_THEME_TC((CE.ui||{}).th):''}))}catch(e){}
  CE.applyCss();
  if(ch){if(typeof P!=='undefined'&&P&&typeof draw==='function')draw();else if(typeof U!=='undefined'&&!U&&typeof auth==='function'&&document.querySelector('#app .card input#em')&&!document.getElementById('em').value&&!(document.getElementById('pw')||{}).value)auth();CE.applyLayout();CE.applyTexts();CE.applyLogos()}
 }catch(e){}};
 CE.applyCss();
 /* after every screen draw: swap logos, apply texts, and refresh the admin settings now and then */
 const _d=draw;let last=0;
 draw=function(){_d.apply(this,arguments);CE.instCard();CE.mountAcct();setTimeout(CE.mountAcct,400);CE.applyLogos();CE.applyLayout();CE.applyTexts();CE.maybeEditor();if(Date.now()-last>60000){last=Date.now();setTimeout(CE.refresh,0)}};
 /* popups and other late changes */
 if(window.MutationObserver){let q=0;new MutationObserver(()=>{if(q||(!CE.texts().length&&!CE.hasLay()&&!window.CE_EDITING))return;q=1;requestAnimationFrame(()=>{q=0;CE.applyLayout();CE.applyTexts()})}).observe(document.body,{childList:true,subtree:true,characterData:false})}
 CE.refresh();
})();

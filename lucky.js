/* ===== lucky ===== */
/* (also holds the Urdu text for "Try again") CrownEarn Lucky Draw v3: card on the Home screen + draw page. Load after chat.js in index.html */
(function(){
if(window.LuckyDraw)return;
const L=(e,u)=>{try{return localStorage.getItem('lang')==='ur'?u:e}catch(x){return e}};
try{Object.assign(KIND,{draw_entry:'Lucky draw entry',draw_win:'Lucky draw prize',draw_refund:'Lucky draw refund',admin_adjust:'Admin adjustment',mission:'Mission reward'})}catch(e){}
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
 const it=d?IT(d):null;const body=d?`${d.prize_points>0?`<div class="lkp">🏆 ${d.prize_points} pts</div><div class="lkn">≈ PKR ${rsF(d.prize_points)}</div>`:'<div class="lkp" style="font-size:26px">🎁 Special prize</div>'}<div class="lkd">${esc(it?it.n:d.title)}</div><div class="lkm2"><span>${d.entry_cost>0?'Entry: '+d.entry_cost+' pts':'Free entry'}</span> · <span>${d.entries} joined</span></div>`:'<div class="lkd" style="margin:14px 0 12px">Next draw coming soon ✨</div>';
 const act=d?(d.joined?'<span class="lkj">Joined ✔ Good luck 🍀</span>':`<button class="lkb" onclick="LuckyDraw.join(${d.id})">Join now 🍀</button>`):'';
 return `<div class="lk" id="lkHome"><i class="lks" style="top:10px;left:14px">✨</i><i class="lks" style="top:16px;right:16px;animation-delay:.6s">💎</i><i class="lks" style="bottom:56px;left:10px;animation-delay:1.1s">⭐</i><i class="lks" style="bottom:70px;right:12px;animation-delay:1.6s">✨</i>
<div class="lkt"><span>👑</span><b>Lucky Draw</b><span>👑</span></div><div class="lkpn">${it&&it.img?`<div class="lkgift" style="height:150px;padding:0;overflow:hidden"><img class="lkimg" style="width:100%;height:100%;object-fit:cover;border-radius:14px" src="${esc(it.img)}" alt="" onerror="this.style.display='none'"></div>`:'<div class="lkgift"><span class="lkg1">🎟️</span><span class="lkg2">🎁</span><span class="lkg3">🎟️</span></div>'}${body}</div>
<div class="lkrow">${act}<button class="lko" onclick="LuckyDraw.open()">View all draws</button></div>${w?`<div class="lkw">🎉 ${esc(w.name)} won ${w.prize_points>0?w.prize_points+' pts':'a prize'}</div>`:''}</div>`}
function inject(force){const app=document.getElementById('app');if(!app||!B)return;const qa=app.querySelector('.qa');if(!qa||!app.querySelector('.hero'))return;
 const ex=document.getElementById('lkHome');if(ex&&!force)return;if(ex)ex.remove();qa.insertAdjacentHTML('afterend',homeHtml())}
function card(d){const open=isOpen(d),it=IT(d);
 const act=d.joined?'<span class="tag">Joined ✔</span>':open?`<button onclick="LuckyDraw.join(${d.id})">Join</button>`:'<span class="tag">Entries closed</span>';
 return `<div class="card"><div class="gr">${it&&it.img?`<img src="${esc(it.img)}" alt="" onerror="this.style.display='none'" style="width:96px;height:54px;border-radius:12px;object-fit:cover;flex:none;border:2px solid #ffd54a">`:'<span class="ic c1">🎁</span>'}<div><b>${esc(it?it.n:d.title)}</b><div class="mute">${d.entry_cost>0?'Entry: '+d.entry_cost+' pts':'Free entry'}</div></div></div>
<div class="row" style="margin-top:10px"><span class="rw">${d.prize_points>0?'🏆 '+d.prize_points+' pts · PKR '+rsF(d.prize_points):'🎁 Special prize'}</span>${act}</div>
<div class="mute" style="margin-top:6px">${d.entries} joined</div>${d.ends_at?`<div class="mute">Ends: ${when(d.ends_at)}</div>`:''}${!open&&d.joined?'<div class="mute">Winner coming soon</div>':''}</div>`}
const wn=w=>`<div class="card row"><div><b>${esc(String(w.title).split('|')[0].trim())}</b><div class="mute">${esc(w.name)}${w.me?' (you)':''}</div></div><span class="rw">${(String(w.title).includes('|')||!(w.prize_points>0))?'🎁':'+'+w.prize_points+' pts'}</span></div>`;
function paint(){const e=document.getElementById('ldb');if(!e||!ready())return;const ds=(B&&B.draws)||[],ws=(B&&B.winners)||[];
 e.innerHTML=`<div class="row"><div class="hd gr" style="font-size:20px">🎰 <span class="lkg">Lucky Draw</span></div><button class="o" style="padding:4px 12px" onclick="LuckyDraw.close()" aria-label="Close">✕</button></div>
<div class="mute">Your points: <b>${P.points}</b></div>
${ws.some(w=>w.me)?'<div class="sum">🎉 Congratulations! You won a lucky draw.</div>':''}
<div class="sec">Open draws</div>${ds.map(card).join('')||'<div class="card mute">No draws right now. Check back soon!</div>'}
<div class="sec">Past winners</div>${ws.map(wn).join('')||'<div class="card mute">No winners yet.</div>'}
<div class="sum" style="margin-top:14px"><b>How it works</b><div class="mute">Tap Join. When entries close, the winner is chosen and the prize points are added to their account.</div></div>`}
/* --- winner celebration: shown once when the site is opened after winning --- */
(function(){const st=document.createElement('style');st.textContent=`#cewin{position:fixed;inset:0;z-index:97;display:flex;align-items:center;justify-content:center;padding:20px;background:radial-gradient(circle at 50% 35%,rgba(48,34,0,.93),rgba(2,6,20,.97));overflow:hidden;animation:cwIn .5s ease}
#cewin .rays{position:absolute;width:140vmax;height:140vmax;left:50%;top:38%;margin:-70vmax 0 0 -70vmax;background:repeating-conic-gradient(rgba(255,200,60,.17) 0 8deg,transparent 8deg 20deg);-webkit-mask-image:radial-gradient(circle,#000 0,transparent 55%);mask-image:radial-gradient(circle,#000 0,transparent 55%);animation:cwSpin 26s linear infinite;pointer-events:none}
#cewin .box{position:relative;text-align:center;max-width:340px;width:100%;padding:26px 20px 22px;border-radius:28px;border:1.5px solid #f3c969;background:linear-gradient(160deg,rgba(20,32,76,.96),rgba(6,12,36,.98));box-shadow:0 0 60px rgba(243,201,105,.35),0 22px 50px rgba(0,0,0,.6);animation:cwPop .7s cubic-bezier(.2,1.4,.4,1)}
#cewin img.cl{width:92px;height:auto;animation:cwBob 2.2s ease-in-out infinite;filter:drop-shadow(0 0 22px rgba(255,200,60,.85))}
#cewin .vip{display:inline-block;margin-top:6px;padding:3px 14px;border-radius:99px;font:800 12px/1.6 system-ui,sans-serif;letter-spacing:2px;color:#4a3200;background:linear-gradient(135deg,#ffe9ad,#f3c969)}
#cewin h2{margin:10px 0 4px;font-size:29px;font-weight:900;background:linear-gradient(90deg,#ffe9ad,#f3c969,#fff3c4,#f3c969);-webkit-background-clip:text;background-clip:text;color:transparent}
#cewin .nm{font-weight:800;font-size:17px;color:#eaf0ff;overflow-wrap:anywhere}
#cewin .pz{margin:14px 0 6px;padding:12px;border-radius:16px;background:rgba(243,201,105,.12);border:1px dashed rgba(243,201,105,.6);color:#ffe9a6;font-weight:800;font-size:18px;overflow-wrap:anywhere}
#cewin .sb{color:#9fb0d8;font-size:13px;line-height:1.7;margin:6px 0 14px}
#cewin button{width:100%;border:0;border-radius:14px;padding:13px 0;font:800 16px inherit;cursor:pointer;color:#4a3200;background:linear-gradient(135deg,#ffe9ad,#f3c969)}
@keyframes cwIn{from{opacity:0}to{opacity:1}}@keyframes cwPop{from{opacity:0;transform:scale(.6) translateY(30px)}to{opacity:1;transform:none}}
@keyframes cwBob{0%,100%{transform:translateY(2px) scale(1)}50%{transform:translateY(-7px) scale(1.06)}}@keyframes cwSpin{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){#cewin,#cewin .box,#cewin img.cl,#cewin .rays{animation:none}}`;document.head.appendChild(st)})();
function seenWin(id){if(window.__sw&&window.__sw.has(String(id)))return true;try{return(localStorage.getItem('ceWon')||'').split(',').includes(String(id))}catch(e){return false}}
function markWin(id){try{if(window.__sw)window.__sw.add(String(id));const a=(localStorage.getItem('ceWon')||'').split(',').filter(Boolean);a.push(String(id));localStorage.setItem('ceWon',a.slice(-30).join(','))}catch(e){}try{sb.rpc('mark_win_seen',{p_id:+id}).then(()=>{},()=>{})}catch(e){}}
function checkWin(tries){
 if(!ready()||document.getElementById('cewin'))return;
 if(!window.__swLoaded){if(!window.__swP)window.__swP=Promise.resolve(sb.rpc('my_seen_wins')).then(r=>{window.__sw=new Set(((r&&r.data)||[]).map(String));window.__swLoaded=1},()=>{window.__sw=new Set();window.__swLoaded=1});window.__swP.then(()=>checkWin(tries));return}
 const w=((B&&B.winners)||[]).find(x=>x.me&&!seenWin(x.id)&&(!x.drawn_at||Date.now()-new Date(x.drawn_at)<12096e5));
 if(!w)return;
 if(document.getElementById('vob')){if((tries||0)<30)setTimeout(()=>checkWin((tries||0)+1),2000);return}
 markWin(w.id);
 const it=IT(w),nm=esc(it?it.n:String(w.title).split('|')[0].trim()),pts=+w.prize_points||0;
 const prize=pts>0?'🏆 +'+pts+' '+L('points','پوائنٹس'):'🎁 '+nm;
 const sub=pts>0?L('Your prize points have been added to your account.','آپ کے انعام کے پوائنٹس آپ کے اکاؤنٹ میں شامل ہو چکے ہیں۔'):L('Please contact Customer Service in Help to receive your prize.','انعام وصول کرنے کے لیے ہیلپ میں کسٹمر سروس سے رابطہ کریں۔');
 const o=document.createElement('div');o.id='cewin';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
 o.innerHTML='<div class="rays"></div><div class="box"><img class="cl" src="logo-mark.svg?v=17" alt=""><div><span class="vip">VIP WINNER</span></div><h2>'+L('Congratulations!','مبارک ہو!')+'</h2><div class="nm">'+esc((P&&P.name)||'')+'</div><div class="mute" style="margin-top:6px">'+L('You won the Lucky Draw','آپ لکی ڈرا جیت گئے ہیں')+(pts>0?' · '+nm:'')+'</div>'+(it&&it.img?'<img src="'+esc(it.img)+'" alt="" onerror="this.style.display=\'none\'" style="width:100%;max-height:170px;object-fit:cover;border-radius:14px;margin-top:12px;border:2px solid #f3c969">':'')+'<div class="pz">'+prize+'</div><div class="sb">'+sub+'</div><button id="cewinx">'+L('Awesome! 🎉','شکریہ! 🎉')+'</button></div>';
 document.body.appendChild(o);
 try{window.SFX?SFX.play('join'):(navigator.vibrate&&navigator.vibrate([30,60,30]))}catch(e){}
 try{boom();setTimeout(boom,800);setTimeout(boom,1700)}catch(e){}
 const x=document.getElementById('cewinx');if(x)x.onclick=()=>o.remove();
 try{if(typeof load==='function')load()}catch(e){}
}
async function loadB(silent){try{const{data,error}=await sb.rpc('draw_board');if(error)throw error;B=data||{draws:[],winners:[]};inject(true);paint();try{checkWin()}catch(e){}}catch(e){if(!silent)toast(e.message||'Error')}}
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

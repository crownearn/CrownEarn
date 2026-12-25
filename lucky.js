/* ===== lucky ===== */
/* (also holds the Urdu text for "Try again") CrownEarn Lucky Draw v3: card on the Home screen + draw page. Load after chat.js in index.html */
(function(){
if(window.LuckyDraw)return;
const L=(e,u)=>{try{return localStorage.getItem('lang')==='ur'?u:e}catch(x){return e}};
(function w(){if(!window.LangAdd)return setTimeout(w,60);LangAdd({
'Lucky Draw':'لکی ڈرا','Try again':'دوبارہ کوشش کریں','Open draws':'کھلے ڈرا','Past winners':'پچھلے فاتح','Your points:':'آپ کے پوائنٹس:',
'Join':'شامل ہوں','Join now':'ابھی شامل ہوں','Joined ✔':'شامل ✔','Joined ✔ Good luck 🍀':'شامل ✔ نصیب اچھا ہو 🍀','View all draws':'سب ڈرا دیکھیں',
'Entries closed':'انٹریاں بند','Winner coming soon':'فاتح کا اعلان جلد ہوگا','Free entry':'مفت انٹری','Next draw coming soon ✨':'اگلا ڈرا جلد آ رہا ہے ✨',
'No draws right now. Check back soon!':'ابھی کوئی ڈرا نہیں۔ جلد دوبارہ دیکھیں!','No winners yet.':'ابھی کوئی فاتح نہیں۔',
'🎉 Congratulations! You won a lucky draw.':'🎉 مبارک ہو! آپ لکی ڈرا جیت گئے۔','How it works':'یہ کیسے کام کرتا ہے',
'Tap Join. When entries close, the winner is chosen and the prize points are added to their account.':'شامل ہوں دبائیں۔ انٹریاں بند ہونے پر فاتح چنا جاتا ہے اور انعام کے پوائنٹس اس کے اکاؤنٹ میں شامل ہو جاتے ہیں۔',
'LIVE':'لائیو','Entry':'انٹری','Joined':'شامل','View all draws ›':'سب ڈرا دیکھیں ›','Lucky draw entry':'لکی ڈرا انٹری','Lucky draw prize':'لکی ڈرا انعام','Lucky draw refund':'لکی ڈرا کی واپسی','Admin adjustment':'ایڈمن کی تبدیلی'},
[[/^⏳ (.+) left$/,x=>`⏳ ${x} باقی`],[/^🏆 (\d+) pts · PKR ([\d.]+)$/,(a,b)=>`🏆 ${a} پوائنٹس · ${b} روپے`],[/^🏆 (\d+) pts$/,n=>`🏆 ${n} پوائنٹس`],[/^≈ PKR ([\d.]+)$/,x=>`≈ ${x} روپے`],
[/^Entry: (\d+) pts$/,n=>`انٹری: ${n} پوائنٹس`],[/^(\d+) joined$/,n=>`${n} شامل`],[/^Ends: (.+)$/,x=>`اختتام: ${x}`],[/^\+(\d+) pts$/,n=>`+${n} پوائنٹس`],
[/^🎉 (.+) won (\d+) pts$/,(n,p)=>`🎉 ${n} نے ${p} پوائنٹس جیتے`]])})();
let B=null;
const css=`/* Lucky draw card. Colours come from the theme variables (--card, --ink, --gold, --pri, --cy ...), so it fits every theme, light or dark. */
.lcd{position:relative;overflow:hidden;margin:14px 0;padding:14px 14px 16px;border-radius:24px;text-align:center;color:var(--ink);background:radial-gradient(120% 70% at 50% 0,color-mix(in srgb,#f5b82e 26%,transparent),transparent 62%),linear-gradient(165deg,color-mix(in srgb,var(--pri) 14%,var(--card)),var(--card) 62%);border:1.5px solid color-mix(in srgb,#f5b82e 70%,var(--line));box-shadow:0 14px 34px color-mix(in srgb,#f5b82e 20%,transparent),inset 0 1px 0 color-mix(in srgb,#f5b82e 40%,transparent)}
.lcdh{display:flex;align-items:center;justify-content:space-between;gap:8px;position:relative;z-index:2}
.lcib{width:24px;height:24px;border-radius:8px;display:inline-grid;place-items:center;background:rgba(255,255,255,.6);box-shadow:inset 0 0 0 1px rgba(120,70,0,.18)}.lcib svg{width:15px;height:15px;fill:none;stroke:#8a5200;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}.lcdn{display:inline-flex;align-items:center;gap:6px;padding:5px 13px;border-radius:99px;font-weight:900;font-size:14px;letter-spacing:.3px;background:linear-gradient(180deg,#ffe58a,#f1b72b);color:#4a3100;box-shadow:0 2px 0 #b9820f}
.lcdc{display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:99px;font-size:12px;font-weight:800;color:var(--ink);background:color-mix(in srgb,var(--ink) 9%,transparent);border:1px solid color-mix(in srgb,var(--ink) 16%,transparent)}
.lcdc i{width:7px;height:7px;border-radius:50%;background:#ef4444;box-shadow:0 0 0 0 rgba(239,68,68,.6);animation:lcdlv 1.6s ease-out infinite}
.lcds{position:relative;height:148px;margin:4px 0 0;display:flex;align-items:center;justify-content:center}
.lcds:before{content:"";position:absolute;width:270px;height:270px;left:50%;top:50%;margin:-135px 0 0 -135px;background:repeating-conic-gradient(color-mix(in srgb,#f5b82e 38%,transparent) 0 7deg,transparent 7deg 18deg);-webkit-mask-image:radial-gradient(circle,#000 0,transparent 66%);mask-image:radial-gradient(circle,#000 0,transparent 66%);animation:lcdsp 32s linear infinite}
.lcds:after{content:"";position:absolute;width:128px;height:128px;left:50%;top:50%;margin:-64px 0 0 -64px;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,#f5b82e 55%,transparent),transparent 70%)}
.lcdg{position:relative;z-index:1;font-size:72px;line-height:1;animation:lcdbob 2.6s ease-in-out infinite;filter:drop-shadow(0 8px 12px rgba(0,0,0,.28))}
.lcdt1,.lcdt2{position:absolute;z-index:1;top:50%;font-size:34px;filter:drop-shadow(0 5px 8px rgba(0,0,0,.25))}
.lcdt1{left:calc(50% - 98px);transform:translateY(-50%) rotate(-18deg)}.lcdt2{left:calc(50% + 62px);transform:translateY(-50%) rotate(18deg)}
.lcdi{position:relative;z-index:1;width:auto;max-width:78%;height:auto;max-height:128px;object-fit:contain;border-radius:18px;border:2px solid color-mix(in srgb,#f5b82e 80%,transparent);box-shadow:0 10px 24px rgba(0,0,0,.3)}
.lcdf{position:absolute;z-index:1;width:7px;height:11px;border-radius:2px;opacity:.9;animation:lcdfl 3.2s ease-in-out infinite}
.lcdp{font-size:36px;font-weight:900;line-height:1.15;margin-top:2px}
.lcdpt{background:linear-gradient(180deg,#ffdf5c,#e39b0b);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 1.5px 0 rgba(120,70,0,.55))}
.lcdp.sm{font-size:26px}
.lcdk{color:var(--mute);font-size:13px;font-weight:700;margin-top:1px}
.lcdd{font-weight:800;font-size:17px;margin-top:6px;overflow-wrap:anywhere}
.lcdtk{display:flex;margin:12px 0;border-radius:14px;background:color-mix(in srgb,var(--pri) 13%,var(--card));border:1px solid color-mix(in srgb,var(--pri) 30%,var(--line));-webkit-mask:radial-gradient(circle 8px at 0 50%,transparent 97%,#000) left/51% 100% no-repeat,radial-gradient(circle 8px at 100% 50%,transparent 97%,#000) right/51% 100% no-repeat;mask:radial-gradient(circle 8px at 0 50%,transparent 97%,#000) left/51% 100% no-repeat,radial-gradient(circle 8px at 100% 50%,transparent 97%,#000) right/51% 100% no-repeat}
.lcdtk>div{flex:1;padding:9px 6px}.lcdtk>div+div{border-inline-start:2px dashed color-mix(in srgb,var(--pri) 40%,var(--line))}
.lcdtk small{display:block;font-size:10.5px;letter-spacing:1.2px;text-transform:uppercase;color:var(--mute);font-weight:800}
.lcdtk b{font-size:17px;font-weight:900}
.lcd .lcdb{width:100%;position:relative;overflow:hidden;padding:13px 16px;border:0;border-radius:16px;font-weight:900;font-size:16px;cursor:pointer;background:linear-gradient(180deg,#ffe58a,#f1b72b);color:#4a3100;box-shadow:0 5px 0 #b9820f,0 12px 22px color-mix(in srgb,#f5b82e 35%,transparent)}
.lcd .lcdb:after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.55) 50%,transparent 65%);transform:translateX(-120%);animation:lcdsh 3.4s ease-in-out infinite;pointer-events:none}
.lcd .lcdb:active{transform:translateY(3px);box-shadow:0 2px 0 #b9820f}
.lcdj{display:flex;align-items:center;justify-content:center;gap:6px;padding:12px;border-radius:16px;font-weight:800;background:color-mix(in srgb,#22c55e 18%,transparent);color:color-mix(in srgb,#15803d 80%,var(--ink));border:1px solid color-mix(in srgb,#22c55e 45%,transparent)}
.lcd .lcdl{display:block;width:100%;margin-top:6px;padding:8px;background:none;border:0;box-shadow:none;border-radius:12px;color:var(--cy);font-weight:800;font-size:14px;cursor:pointer}
.lcdw{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:8px;padding:7px 12px;border-radius:99px;background:color-mix(in srgb,#f5b82e 15%,transparent);border:1px dashed color-mix(in srgb,#f5b82e 55%,transparent);font-size:12.5px;font-weight:700}
.lcdav{width:22px;height:22px;border-radius:50%;flex:none;display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:900;color:#4a3100;background:linear-gradient(180deg,#ffe58a,#f1b72b)}
.lkg{background:linear-gradient(90deg,#f5b82e,color-mix(in srgb,#f5b82e 55%,#fff),#c8860a);-webkit-background-clip:text;background-clip:text;color:transparent;font-weight:800}
@keyframes lcdsp{to{transform:rotate(360deg)}}@keyframes lcdbob{0%,100%{transform:translateY(3px) scale(1)}50%{transform:translateY(-8px) scale(1.06)}}
@keyframes lcdsh{55%,100%{transform:translateX(120%)}}@keyframes lcdfl{0%,100%{transform:translateY(0) rotate(var(--r,0deg));opacity:.35}50%{transform:translateY(-9px) rotate(calc(var(--r,0deg) + 40deg));opacity:1}}
@keyframes lcdlv{70%{box-shadow:0 0 0 7px rgba(239,68,68,0)}100%{box-shadow:0 0 0 0 rgba(239,68,68,0)}}
@media(prefers-reduced-motion:reduce){.lcds:before,.lcdg,.lcdf,.lcd .lcdb:after,.lcdc i{animation:none}}`;
document.head.insertAdjacentHTML('beforeend','<style id="lkcss">'+css+'</style>');
const rsF=p=>{try{return rs(p)}catch(e){return Math.round(p*.01)}};
const when=t=>new Date(t).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'});
const ready=()=>typeof P!=='undefined'&&P&&typeof sb!=='undefined';
const isOpen=d=>d.status==='open'&&!(d.ends_at&&new Date(d.ends_at)<Date.now());
const IT=d=>{const p=String((d&&d.title)||'').split('|');if(p.length<2)return null;const im=(p[1]||'').trim();const ok=/^(https:\/\/[^\s"'<>]+|[\w][\w./-]*)$/.test(im);return{n:p[0].trim(),img:ok?(im.startsWith('http')?im:logoUrl(im)):''}};
const EM=['🍒','7️⃣','💎','🍀','👑','🎁'];
const reel=(o,s)=>{const l=[...EM.slice(o),...EM.slice(0,o)];return `<div class="lkr"><div style="animation-duration:${s}s">${[...l,...l].map(e=>`<span>${e}</span>`).join('')}</div></div>`};
const left=t=>{const m=Math.floor((new Date(t)-Date.now())/6e4);if(!(m>0))return '';const d=Math.floor(m/1440),h=Math.floor(m%1440/60);return d?d+'d '+h+'h':h?h+'h '+(m%60)+'m':m+'m'};
const CONF=[['12%','16%','var(--pri)','20deg','0s'],['84%','12%','var(--gold)','-30deg','.5s'],['6%','56%','var(--cy)','50deg','1s'],['92%','58%','#ff5d8f','-20deg','1.5s'],['22%','86%','var(--gold)','35deg','.9s'],['76%','84%','var(--pri)','-45deg','.3s']];
const confetti=()=>CONF.map(c=>`<i class="lcdf" style="left:${c[0]};top:${c[1]};background:${c[2]};--r:${c[3]};animation-delay:${c[4]}"></i>`).join('');
function homeHtml(){const op=((B&&B.draws)||[]).filter(isOpen),fid=+((typeof D!=='undefined'&&D.cfg&&D.cfg.featured_draw)||0),d=op.find(x=>x.id===fid)||op.slice().sort((a,b)=>b.prize_points-a.prize_points)[0],w=((B&&B.winners)||[])[0];
 const it=d?IT(d):null,lf=d&&d.ends_at?left(d.ends_at):'';
 const chip=d?`<span class="lcdc">${lf?'⏳ '+lf+' left':'<i></i>LIVE'}</span>`:'';
 const stage=it&&it.img?`<div class="lcds">${confetti()}<img class="lcdi" src="${esc(it.img)}" alt="" onerror="this.style.display='none'"></div>`:`<div class="lcds">${confetti()}<span class="lcdt1">🎟️</span><span class="lcdg">🎁</span><span class="lcdt2">🎟️</span></div>`;
 const body=d?`${d.prize_points>0?`<div class="lcdp">🏆 <span class="lcdpt">${d.prize_points} pts</span></div><div class="lcdk">≈ PKR ${rsF(d.prize_points)}</div>`:'<div class="lcdp sm">🎁 <span class="lcdpt">Special prize</span></div>'}<div class="lcdd">${esc(it?it.n:d.title)}</div>
<div class="lcdtk"><div><small>Entry</small><b>${d.entry_cost>0?d.entry_cost+' pts':'Free entry'}</b></div><div><small>Joined</small><b>${d.entries}</b></div></div>`:'<div class="lcdd" style="margin:6px 0 14px">Next draw coming soon ✨</div>';
 const act=d?(d.joined?'<div class="lcdj">Joined ✔ Good luck 🍀</div>':`<button class="lcdb" onclick="LuckyDraw.join(${d.id})">Join now 🍀</button>`):'';
 return `<div class="lcd" id="lkHome"><div class="lcdh"><span class="lcdn"><span class="lcib" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 9h16v4H4zM6 13v7h12v-7M12 9v11M12 9c-3 0-4-4-1-4 2 0 1 4 1 4zm0 0c3 0 4-4 1-4-2 0-1 4-1 4z"/></svg></span>Lucky Draw</span>${chip}</div>${stage}${body}${act}<button class="lcdl" onclick="LuckyDraw.open()">View all draws ›</button>${w?`<div class="lcdw"><span class="lcdav">${esc(String(w.name||'?').trim().charAt(0).toUpperCase())}</span><span>🎉 ${esc(w.name)} won ${w.prize_points>0?w.prize_points+' pts':'a prize'}</span></div>`:''}</div>`}
function inject(force){const app=document.getElementById('app');if(!app||!B)return;const qa=app.querySelector('.qa');if(!qa||!app.querySelector('.hero'))return;
 const ex=document.getElementById('lkHome');if(ex&&!force)return;if(ex)ex.remove();qa.insertAdjacentHTML('afterend',homeHtml())}
function card(d){const open=isOpen(d),it=IT(d);
 const act=d.joined?'<span class="tag">Joined ✔</span>':open?`<button onclick="LuckyDraw.join(${d.id})">Join</button>`:'<span class="tag">Entries closed</span>';
 return `<div class="card"><div class="gr">${it&&it.img?`<img src="${esc(it.img)}" alt="" onerror="this.style.display='none'" style="width:96px;height:54px;border-radius:12px;object-fit:contain;background:color-mix(in srgb,var(--ink) 6%,transparent);flex:none;border:2px solid #ffd54a">`:'<span class="ic c1">🎁</span>'}<div><b>${esc(it?it.n:d.title)}</b><div class="mute">${d.entry_cost>0?'Entry: '+d.entry_cost+' pts':'Free entry'}</div></div></div>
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

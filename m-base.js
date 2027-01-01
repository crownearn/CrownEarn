/* ==== chat.js ==== */
/* ===== chat.js ===== */
/* CrownEarn chat: voice notes, edit, delete, ticks, live updates (shared by app and admin) */
window.Chat=(()=>{
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $c=id=>document.getElementById(id);
const ic=(p,s=22)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${p}"/></svg>`;
const MIC=ic('M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z'),SEND=ic('M2 21l21-9L2 3v7l15 2-15 2z'),TRASH=ic('M6 19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z'),PLAY=ic('M8 5v14l11-7z',18),CLIP=ic('M16.5 6v11.5a4 4 0 0 1-8 0V5a2.5 2.5 0 0 1 5 0v10.5a1 1 0 0 1-2 0V6H10v9.5a2.5 2.5 0 0 0 5 0V5a4 4 0 0 0-8 0v12.5a5.5 5.5 0 0 0 11 0V6h-1.5z'),PAUSE=ic('M6 5h4v14H6zm8 0h4v14h-4z',18);
let me='user',tid=null,ref='',list=[],rec=null,chunks=[],t0=0,tm=null,ch=null,busy=false,ED=null,stream=null,AU=null,pt=null,HRS=null;const cache={};
const st=document.createElement('style');st.textContent=`.chw{border:1px solid var(--line);border-radius:16px;overflow:hidden;background:var(--card)}#chl{height:46vh;overflow:auto;padding:8px 10px;background:var(--soft,var(--bg))}.chb{max-width:82%;margin:3px 0;padding:6px 10px 4px;border-radius:14px;font-size:15px;line-height:1.4;word-break:break-word;width:fit-content}.chb.me{margin-left:auto;background:var(--pri);color:#fff;border-bottom-right-radius:4px}.chb.th{margin-right:auto;background:var(--card);color:var(--ink);border:1px solid var(--line);border-bottom-left-radius:4px}.chm{font-size:11px;opacity:.75;text-align:right;margin-top:2px}.chd{text-align:center;margin:10px 0 4px}.chd span{font-size:12px;background:var(--card);color:var(--mute);padding:2px 10px;border-radius:99px}.chbar{display:flex;gap:8px;align-items:center;padding:8px;border-top:1px solid var(--line)}.chbar input{flex:1;border-radius:99px!important;margin:0!important}.chbar button{width:44px;height:44px;padding:0;border-radius:50%;border:0;display:grid;place-items:center;flex:none;background:var(--pri);color:#fff}.chbar button.gh{background:var(--line);color:var(--mute)}.chrec{flex:1;display:flex;align-items:center;gap:8px;font-weight:700}.chdot{width:10px;height:10px;border-radius:50%;background:#e0475b;animation:chp 1s infinite}@keyframes chp{50%{opacity:.25}}@media(prefers-reduced-motion:reduce){.chdot{animation:none}}.chhint{font-weight:400;font-size:13px;color:var(--mute)}.chv{display:flex;align-items:center;gap:8px;min-width:200px}.chv button{width:38px;height:38px;border-radius:50%;padding:0;border:0;display:grid;place-items:center;flex:none}.chb.me .chv button{background:#fff;color:var(--pri)}.chb.th .chv button{background:var(--pri);color:#fff}.chbars{display:flex;align-items:center;gap:2px;height:28px;flex:1}.chbars i{width:3px;border-radius:2px;background:currentColor;opacity:.35}.chbars i.on{opacity:1}.chbar button:focus-visible,.chv button:focus-visible{outline:3px solid var(--gold,#ffc83d);outline-offset:2px}.bdg{background:#25d366;color:#fff;border-radius:99px;font-size:11px;font-style:normal;padding:0 6px;margin-left:3px;font-weight:700}.chq{display:flex;gap:6px;overflow-x:auto;padding:8px 8px 2px;border-top:1px solid var(--line);scrollbar-width:none}.chq::-webkit-scrollbar{display:none}.chq button{flex:none;width:auto;height:auto;display:block;font-size:13px;line-height:1.3;padding:6px 12px;border-radius:99px;background:var(--soft,var(--bg));color:var(--pri);border:1.5px solid var(--line);border-bottom-width:1.5px;white-space:nowrap}.chq button:active{transform:none;background:var(--line)}.chk{vertical-align:-1px;margin-inline-start:3px}.chmed{min-width:150px;min-height:90px;display:grid;place-items:center;border-radius:10px;overflow:hidden;background:rgba(0,0,0,.18)}.chmed img,.chmed video{max-width:100%;max-height:260px;display:block;border-radius:10px}.chmed img{cursor:zoom-in}`;document.head.appendChild(st);
const fmt=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const clock=d=>new Date(d).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
const day=d=>{const a=new Date(d).toDateString();return a===new Date().toDateString()?'Today':a===new Date(Date.now()-864e5).toDateString()?'Yesterday':new Date(d).toLocaleDateString([],{day:'numeric',month:'short'})};
const wave=id=>Array.from({length:30},(_,i)=>`<i style="height:${5+((id*37+i*53)%19)}px"></i>`).join('');
const TK=on=>`<svg class="chk" width="19" height="12" viewBox="0 0 19 12.5" fill="none" stroke="${on?'#4fd1ff':'currentColor'}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${on?'Seen':'Delivered'}"><path d="M1.2 6.8L4.6 10.2L11 2.6"/><path d="M9.2 9.6L9.8 10.2L16.4 2.6"/></svg>`;
function bubble(m){const mine=m.sender===me;
 const body=m.deleted?'<i style="opacity:.7">🚫 This message was deleted</i>':(m.kind==='image'||m.kind==='video')?`<div class="chmed" data-mid="${m.id}">⏳</div>`:m.kind==='voice'?`<div class="chv" data-vid="${m.id}"><button aria-label="Play voice message" onclick="event.stopPropagation();Chat.play(${m.id},this)">${PLAY}</button><div class="chbars">${wave(m.id)}</div><span class="chvd" style="font-size:12px;min-width:30px">${fmt(m.dur||0)}</span></div>`:E(m.body);
 const tick=mine&&!m.deleted?' '+TK(m.seen):'';
 return `<div class="chb ${mine?'me':'th'}" ${mine&&!m.deleted?`onclick="Chat.menu(${m.id})"`:''}>${m.ref?`<div style="font-size:11px;opacity:.75">${E(m.ref)}</div>`:''}${body}<div class="chm">${m.edited&&!m.deleted?'edited · ':''}${clock(m.created_at)}${tick}</div></div>`}
function draw(stick){const l=$c('chl');if(!l)return;const near=stick||l.scrollHeight-l.scrollTop-l.clientHeight<80;let h='<div class="chd"><span>'+(me==='admin'?'Only you can clear this chat':'🔒 Messages are cleared after 24 hours')+'</span></div>',d='';list.forEach(m=>{const k=day(m.created_at);if(k!==d){d=k;h+=`<div class="chd"><span>${k}</span></div>`}h+=bubble(m)});l.innerHTML=h+(list.length?'':'<div class="chd"><span>No messages yet. Say hello 👋</span></div>');if(near)l.scrollTop=l.scrollHeight;
 if(AU){const b=document.querySelector('[data-vid="'+AU.id+'"] button');if(b){AU.btn=b;b.innerHTML=AU.a.paused?PLAY:PAUSE}}hydrate()}
async function load(stick){if(!tid)return;let q=sb.from('messages').select('*').eq('user_id',tid);if(me==='user')q=q.gte('created_at',new Date(Date.now()-864e5).toISOString());const{data}=await q.order('id');list=data||[];draw(stick);
 if(list.some(m=>m.sender!==me&&!m.seen)&&!document.hidden){await sb.rpc('mark_read',{p_user:tid});if(window.onChatSeen)onChatSeen()}}
function bar(){const b=$c('chb');if(!b)return;b.innerHTML=`<button class="gh" aria-label="Attach picture" onclick="document.getElementById('chf').click()">${CLIP}</button><input id="chf" type="file" accept="image/*" hidden onchange="Chat.pick(this)"><input id="chi" maxlength="500" placeholder="Message" oninput="Chat.typing()" onkeydown="if(event.key==='Enter')Chat.send()"><button id="cha" aria-label="Record voice message" onclick="Chat.act()">${MIC}</button>`}

async function pick(inp){const f=inp.files&&inp.files[0];inp.value='';if(!f||busy||!tid)return;
 const isV=false,isI=f.type.startsWith('image/');if(!isI){toast('Only pictures can be sent');return}
 busy=true;toast('Sending…');
 try{let blob=f,type=f.type,ext=(f.name.split('.').pop()||'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,5);
  if(isI){const bm=await createImageBitmap(f),s=Math.min(1,1280/Math.max(bm.width,bm.height)),c=document.createElement('canvas');c.width=Math.round(bm.width*s);c.height=Math.round(bm.height*s);c.getContext('2d').drawImage(bm,0,0,c.width,c.height);blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.82));type='image/jpeg';ext='jpg'}
  else{if(!['mp4','webm','mov','m4v'].includes(ext))ext=type.includes('webm')?'webm':'mp4'}
  const path=tid+'/'+Date.now()+'.'+ext,up=await sb.storage.from('chatmedia').upload(path,blob,{contentType:type});
  if(up.error){busy=false;toast(up.error.message);return}
  const k=isV?'video':'image',x=me==='admin'?await sb.rpc('admin_media',{p_user:tid,p_path:path,p_kind:k,p_ref:ref||null}):await sb.rpc('send_media',{p_path:path,p_kind:k,p_ref:ref||null});
  busy=false;if(x.error)toast(x.error.message);else load(true)}catch(e){busy=false;toast('Could not send this file')}}
function view(u){const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.9);z-index:70;display:flex;align-items:center;justify-content:center;padding:10px';d.onclick=()=>d.remove();d.innerHTML='<img src="'+E(u)+'" alt="" style="max-width:100%;max-height:100%;border-radius:10px">';document.body.appendChild(d)}
async function hydrate(){document.querySelectorAll('#chl .chmed[data-mid]:not([data-ok])').forEach(async el=>{const id=+el.dataset.mid,m=list.find(x=>x.id===id);if(!m||!m.audio_path)return;el.dataset.ok='1';let url=cache[id];
 if(!url){const{data,error}=await sb.storage.from('chatmedia').createSignedUrl(m.audio_path,3600);if(error){el.textContent='⚠️';return}url=cache[id]=data.signedUrl}
 el.innerHTML=m.kind==='video'?'<video src="'+E(url)+'" controls playsinline preload="metadata" onclick="event.stopPropagation()"></video>':'<img src="'+E(url)+'" alt="" data-u="'+E(url)+'" onclick="event.stopPropagation();Chat.view(this.dataset.u)">'})}
function typing(){const i=$c('chi'),a=$c('cha');if(i&&a&&!rec){const t=!!i.value.trim();a.innerHTML=t?SEND:MIC;a.setAttribute('aria-label',t?'Send message':'Record voice message')}}
function stopAudio(){if(AU){AU.a.pause();const b=AU.btn;if(b)b.innerHTML=PLAY;mark(0);AU=null}}
function mark(p){if(!AU)return;const v=AU.btn&&AU.btn.closest('.chv');if(!v)return;const bs=v.querySelectorAll('.chbars i'),n=Math.round(p*bs.length);bs.forEach((x,i)=>x.classList.toggle('on',i<n))}
function close(){if(ch){sb.removeChannel(ch);ch=null}if(pt){clearInterval(pt);pt=null}if(rec)stop(false);stopAudio();tid=null}
function open(el,t,who,r){close();me=who;tid=t;ref=r||'';ED=null;
 el.innerHTML='<div class="chw"><div id="chl"></div>'+(who==='user'?'<div class="chq" id="chq"></div><div class="chhint" id="chh" style="padding:4px 12px 0"></div>':'')+'<div class="chbar" id="chb"></div></div>';bar();load(true);if(who==='user')chips();
 ch=sb.channel('chat'+t+Date.now()).on('postgres_changes',{event:'*',schema:'public',table:'messages',filter:'user_id=eq.'+t},()=>load()).subscribe();
 pt=setInterval(()=>{if(tid&&!document.hidden&&!rec&&list.some(m=>m.sender===me&&!m.seen))load()},4000)}
async function send(){const i=$c('chi'),b=i&&i.value.trim();if(!b||busy)return;busy=true;let r;
 if(ED){r=await sb.rpc('edit_message',{p_id:ED,p_body:b});ED=null;i.placeholder='Message'}
 else r=me==='admin'?await sb.rpc('admin_reply',{p_user:tid,p_body:b,p_ref:ref||null}):await sb.rpc('send_message',{p_body:b,p_ref:ref||null});
 busy=false;if(r.error){toast(r.error.message);return}i.value='';typing();await load(true)}
function act(){const i=$c('chi');if(i&&i.value.trim())send();else start()}
async function start(){stopAudio();try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){toast('Please allow the microphone to send voice messages');return}
 const mt=['audio/webm;codecs=opus','audio/webm','audio/mp4','audio/ogg'].find(t=>window.MediaRecorder&&MediaRecorder.isTypeSupported(t))||'';
 rec=new MediaRecorder(stream,mt?{mimeType:mt}:{});chunks=[];rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};rec.start();t0=Date.now();
 $c('chb').innerHTML=`<button class="gh" aria-label="Cancel recording" onclick="Chat.stop(false)">${TRASH}</button><div class="chrec"><i class="chdot"></i><span id="cht">0:00</span><span class="chhint">Recording… tap send when done</span></div><button aria-label="Send voice message" onclick="Chat.stop(true)">${SEND}</button>`;
 tm=setInterval(()=>{const s=Math.round((Date.now()-t0)/1000),t=$c('cht');if(t)t.textContent=fmt(s);if(s>=120)stop(true)},500)}
function stop(sendIt){if(!rec)return;clearInterval(tm);const r=rec,dur=Math.round((Date.now()-t0)/1000),type=(r.mimeType||'audio/webm').split(';')[0];rec=null;
 r.onstop=async()=>{stream.getTracks().forEach(t=>t.stop());bar();if(!sendIt)return;if(dur<1){toast('Hold on a little longer');return}
  const path=tid+'/'+Date.now()+'.'+(type.includes('mp4')?'m4a':type.includes('ogg')?'ogg':'webm'),up=await sb.storage.from('voice').upload(path,new Blob(chunks,{type}),{contentType:type});
  if(up.error){toast(up.error.message);return}
  const x=me==='admin'?await sb.rpc('admin_voice',{p_user:tid,p_path:path,p_dur:dur,p_ref:ref||null}):await sb.rpc('send_voice',{p_path:path,p_dur:dur,p_ref:ref||null});
  if(x.error)toast(x.error.message);else load(true)};r.stop()}
async function play(id,btn){
 if(AU&&AU.id===id){if(AU.a.paused){AU.a.play();btn.innerHTML=PAUSE}else{AU.a.pause();btn.innerHTML=PLAY}return}
 stopAudio();const m=list.find(x=>x.id===id);if(!m)return;let url=cache[id];
 if(!url){const{data,error}=await sb.storage.from('voice').createSignedUrl(m.audio_path,3600);if(error){toast(error.message);return}url=cache[id]=data.signedUrl}
 const a=new Audio(url);AU={id,a,btn};btn.innerHTML=PAUSE;
 a.ontimeupdate=()=>{if(!AU)return;mark(a.duration?a.currentTime/a.duration:0);const v=AU.btn&&AU.btn.closest('.chv'),d=v&&v.querySelector('.chvd');if(d)d.textContent=fmt(Math.round(a.currentTime))};
 a.onended=()=>{if(!AU)return;const v=AU.btn&&AU.btn.closest('.chv'),d=v&&v.querySelector('.chvd');AU.btn.innerHTML=PLAY;mark(0);if(d)d.textContent=fmt(m.dur||0);AU=null};
 a.play().catch(()=>{toast('Could not play this message');stopAudio()})}
const QS={withdraw:['How do I withdraw?','پیسے کیسے نکلوائیں؟'],deposit:['How do I deposit?','ڈیپازٹ کیسے کریں؟'],rejected:['My proof was rejected','میرا ثبوت رد ہو گیا'],referral:['How does referral work?','ریفرل کیسے کام کرتا ہے؟'],agent:['Talk to an agent','ایجنٹ سے بات کریں']};
const lg=()=>{try{return localStorage.getItem('lang')==='ur'?1:0}catch(e){return 0}};
async function chips(){const q=$c('chq');if(!q)return;q.innerHTML=Object.keys(QS).map(k=>`<button onclick="Chat.faq('${k}')">${QS[k][lg()]}</button>`).join('');
 const h=$c('chh');if(!h)return;if(HRS===null&&typeof D!=='undefined'&&D&&D.cfg&&D.cfg.support_hours)HRS=D.cfg.support_hours;try{if(HRS===null){const{data}=await sb.from('settings').select('text_value').eq('key','support_hours').maybeSingle();HRS=(data&&data.text_value)||''}}catch(e){HRS=''}
 if(HRS)h.textContent=(lg()?'⏰ سپورٹ کے اوقات: ':'⏰ Support hours: ')+HRS}
async function faq(k){if(busy||me!=='user')return;busy=true;const r=await sb.rpc('bot_faq',{p_key:k,p_lang:lg()?'ur':'en'});busy=false;if(r.error){toast(r.error.message);return}await load(true)}
function menu(id){const m=list.find(x=>x.id===id);if(!m)return;const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:60;display:flex;align-items:flex-end;justify-content:center';o.onclick=e=>{if(e.target===o)o.remove()};
 const can=m.kind==='text'&&Date.now()-new Date(m.created_at)<9e5;
 o.innerHTML=`<div style="background:var(--card);color:var(--ink);width:100%;max-width:520px;border-radius:22px 22px 0 0;padding:16px;display:grid;gap:8px">${can?'<button class="o" id="mE">✏️ Edit (within 15 minutes)</button>':''}<button class="o" id="mD" style="color:#e0475b">🗑 Delete</button><button class="o" id="mC">Cancel</button></div>`;document.body.appendChild(o);
 const e2=$c('mE');if(e2)e2.onclick=()=>{ED=id;o.remove();const i=$c('chi');i.value=m.body;i.placeholder='Editing message…';i.focus();typing()};
 $c('mD').onclick=async()=>{o.remove();const r=await sb.rpc('delete_message',{p_id:id});if(r.error)toast(r.error.message);else load()};
 $c('mC').onclick=()=>o.remove()}
return{open,close,typing,act,send,stop,menu,play,pick,view,faq,ref:v=>{ref=v}}})();
;
;
/* ==== sfx.js ==== */
/* ===== sfx.js ===== */
/* CrownEarn sounds + vibration.
   Only a few special moments make a sound (success popup, daily bonus, lucky draw join,
   new notification, errors). Everything is synthesised with Web Audio, so there are no sound files.
   One switch (the speaker button at the top) turns sound and vibration on or off. */
(function () {
  if (window.SFX) return;
  var KEY = 'ce_sfx', on = true, ctx = null;
  on = true; /* sound is always on (device volume / silent mode decides) */
  var AC = window.AudioContext || window.webkitAudioContext;

  function ac() {
    if (!AC) return null;
    try {
      if (!ctx) ctx = new AC();
      if (ctx.state === 'suspended') ctx.resume();
    } catch (e) { return null; }
    return ctx;
  }

  var mst = null;
  function master(c) {
    if (mst && mst.c === c) return mst.n;
    var g = c.createGain(); g.gain.value = 2.1;
    var k = c.createDynamicsCompressor(); k.threshold.value = -14; k.ratio.value = 4; k.attack.value = 0.003; k.release.value = 0.2;
    g.connect(k); k.connect(c.destination); mst = { c: c, n: g }; return g;
  }
  /* one soft note: frequency, start offset, length, wave, loudness, optional glide-to frequency */
  function note(c, f, at, len, type, vol, to) {
    var t0 = c.currentTime + at, o = c.createOscillator(), g = c.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(f, t0);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t0 + len);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + len);
    o.connect(g); g.connect(master(c));
    o.start(t0); o.stop(t0 + len + 0.03);
  }

  var SND = {
    /* happy popup (request sent, task sent) */
    win: function (c) { [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) { note(c, f, i * 0.085, 0.32, 'triangle', 0.09); }); note(c, 1318.5, 0.36, 0.45, 'sine', 0.05); },
    /* coin ping (daily bonus) */
    coin: function (c) { note(c, 988, 0, 0.09, 'square', 0.035); note(c, 1319, 0.08, 0.38, 'square', 0.035); note(c, 1976, 0.08, 0.3, 'sine', 0.04); },
    /* lucky draw joined: sparkling rise */
    join: function (c) { [523.25, 659.25, 783.99, 1046.5, 1318.5, 1568].forEach(function (f, i) { note(c, f, i * 0.07, 0.28, 'triangle', 0.075); }); note(c, 2093, 0.46, 0.5, 'sine', 0.04); },
    /* small confirmation */
    success: function (c) { note(c, 659.25, 0, 0.14, 'triangle', 0.08); note(c, 987.77, 0.1, 0.26, 'triangle', 0.08); },
    /* new notification: two-note bell */
    notify: function (c) { note(c, 880, 0, 0.35, 'sine', 0.09); note(c, 1318.5, 0.14, 0.55, 'sine', 0.07); },
    /* something went wrong: soft low thud, not harsh */
    error: function (c) { note(c, 220, 0, 0.18, 'sine', 0.09, 150); note(c, 165, 0.14, 0.24, 'sine', 0.08, 110); }
  };

  var VIB = {
    win: [25, 40, 25, 40, 60], coin: [18, 30, 18], join: [20, 40, 20, 40, 20, 40, 70],
    success: [20, 40, 20], notify: [30, 60, 30], error: [70, 50, 70]
  };

  function play(name) {
    if (!on) return;
    try { if (navigator.vibrate && VIB[name]) navigator.vibrate(VIB[name]); } catch (e) {}
    try { var c = ac(); if (c && SND[name]) SND[name](c); } catch (e) {}
  }

  function label(b) { if (b) b.textContent = on ? '🔊' : '🔇'; }

  window.SFX = {
    play: play,
    isOn: function () { return on; },
    toggle: function () { return true; }
  };

  /* Browsers only allow sound after the first tap: prepare the audio engine on the first touch */
  var arm = function () { ac(); document.removeEventListener('pointerdown', arm, true); };
  document.addEventListener('pointerdown', arm, true);
})();
;
;
/* ==== vpn-check.js ==== */
/* Once a day the app asks the server to check whether this member is on a VPN/proxy. Flag only - nothing is blocked.
   If the server function is not deployed yet, this silently does nothing. */
;(function(){
 var tries=0;
 function go(){
  try{
   if(++tries>40)return;
   if(!window.sb||typeof P==='undefined'||!P||!P.id){return setTimeout(go,1500)}
   if(P.is_admin||P.is_blocked)return;
   var d=new Date().toISOString().slice(0,10);
   if(localStorage.getItem('ce_vpn_day')===d)return;
   localStorage.setItem('ce_vpn_day',d);
   if(sb.functions&&sb.functions.invoke)sb.functions.invoke('vpn-check',{body:{}}).catch(function(){});
  }catch(e){}
 }
 setTimeout(go,4000);
})();
;

/* ==== admin-crop.js ==== */
/* =====================================================================
   CrownEarn admin - picture cropper (works on phone, no library).
   ceCrop(file) opens a full-screen cropper and resolves to
   {blob, ext} (the cropped picture) or null when cancelled.
   You can drag the frame, pull its corners, and pick Free / Original /
   Square / Wide / 4:3. Nothing is forced to a thumbnail shape.
   Used by the draw picture and the task picture.
   ===================================================================== */
function ceCrop(file){
  return new Promise(async function(res){
    var bmp;
    try{bmp=await createImageBitmap(file)}catch(e){toast('This picture could not be opened');return res(null)}
    var W=bmp.width,H=bmp.height,png=/png|webp|gif/i.test(file.type||'');
    var maxw=Math.min(innerWidth-32,620),maxh=Math.max(180,innerHeight-250),sc=Math.min(maxw/W,maxh/H,1),dw=Math.round(W*sc),dh=Math.round(H*sc);
    var o=document.createElement('div');o.id='cecrop';o.setAttribute('role','dialog');o.setAttribute('aria-label','Crop picture');
    o.style.cssText='position:fixed;inset:0;z-index:99999;background:rgba(8,12,28,.94);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px;box-sizing:border-box;color:#fff;font:600 14px system-ui,sans-serif;touch-action:none;overflow:auto';
    o.innerHTML='<div style="font-size:17px;font-weight:800">Crop picture</div>'
      +'<div id="ccst" style="position:relative;width:'+dw+'px;height:'+dh+'px;background:repeating-conic-gradient(#2a3252 0 25%,#1d2440 0 50%) 0 0/16px 16px;border-radius:10px;overflow:hidden;touch-action:none;flex:none"><canvas id="ccv" width="'+dw+'" height="'+dh+'" style="display:block;width:'+dw+'px;height:'+dh+'px"></canvas>'
      +'<div id="ccr" style="position:absolute;border:2px solid #fff;box-shadow:0 0 0 9999px rgba(0,0,0,.58);cursor:move;touch-action:none;box-sizing:border-box">'
      +['nw','ne','sw','se'].map(function(h){return '<i data-h="'+h+'" style="position:absolute;width:30px;height:30px;'+(h[0]==='n'?'top':'bottom')+':-15px;'+(h[1]==='w'?'left':'right')+':-15px;touch-action:none;cursor:'+(h==='nw'||h==='se'?'nwse':'nesw')+'-resize"><b style="position:absolute;left:8px;top:8px;width:14px;height:14px;border-radius:50%;background:#fff;box-shadow:0 0 0 2px #3566ff"></b></i>'}).join('')
      +'</div></div>'
      +'<div id="ccas" style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center"></div>'
      +'<div id="ccsz" style="font-size:12px;opacity:.75"></div>'
      +'<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center"><button id="ccw" style="background:transparent;color:#fff;border:1px solid rgba(255,255,255,.45);border-radius:12px;padding:10px 16px;font:inherit">Use whole picture</button><button id="ccx" style="background:transparent;color:#fff;border:1px solid rgba(255,255,255,.45);border-radius:12px;padding:10px 16px;font:inherit">Cancel</button><button id="ccok" style="background:linear-gradient(135deg,#3566ff,#18b6d8);color:#fff;border:0;border-radius:12px;padding:10px 22px;font:inherit;font-weight:800">Crop &amp; use</button></div>';
    document.body.appendChild(o);
    o.querySelector('#ccv').getContext('2d').drawImage(bmp,0,0,dw,dh);
    var rc=o.querySelector('#ccr'),r={x:0,y:0,w:dw,h:dh},ratio=null,drag=null;
    var AS=[['Free',null],['Original',W/H],['1:1',1],['16:9',16/9],['4:3',4/3]],cur=0;
    var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))};
    function show(){
      rc.style.left=r.x+'px';rc.style.top=r.y+'px';rc.style.width=r.w+'px';rc.style.height=r.h+'px';
      o.querySelector('#ccsz').textContent=Math.round(r.w/sc)+' × '+Math.round(r.h/sc)+' px';
    }
    function chips(){
      o.querySelector('#ccas').innerHTML=AS.map(function(a,i){return '<button data-i="'+i+'" style="background:'+(i===cur?'#fff':'transparent')+';color:'+(i===cur?'#12307f':'#fff')+';border:1px solid rgba(255,255,255,.45);border-radius:99px;padding:7px 14px;font:inherit;font-size:13px">'+a[0]+'</button>'}).join('');
    }
    function setRatio(i){
      cur=i;ratio=AS[i][1];
      if(ratio){var w=r.w,h=w/ratio;if(h>r.h){h=r.h;w=h*ratio}var cx=r.x+r.w/2,cy=r.y+r.h/2;r.w=w;r.h=h;r.x=clamp(cx-w/2,0,dw-w);r.y=clamp(cy-h/2,0,dh-h)}
      chips();show();
    }
    o.querySelector('#ccas').addEventListener('click',function(e){var b=e.target.closest('button');if(b)setRatio(+b.dataset.i)});
    rc.addEventListener('pointerdown',function(e){
      var hd=e.target.closest('i[data-h]');
      drag={m:hd?hd.dataset.h:'move',sx:e.clientX,sy:e.clientY,r0:{x:r.x,y:r.y,w:r.w,h:r.h}};
      try{rc.setPointerCapture(e.pointerId)}catch(x){}e.preventDefault();
    });
    rc.addEventListener('pointermove',function(e){
      if(!drag)return;var dx=e.clientX-drag.sx,dy=e.clientY-drag.sy,b=drag.r0;
      if(drag.m==='move'){r.x=clamp(b.x+dx,0,dw-b.w);r.y=clamp(b.y+dy,0,dh-b.h);show();return}
      var h=drag.m,fx=h.indexOf('w')>-1?b.x+b.w:b.x,fy=h.indexOf('n')>-1?b.y+b.h:b.y;
      var px=clamp((h.indexOf('w')>-1?b.x:b.x+b.w)+dx,0,dw),py=clamp((h.indexOf('n')>-1?b.y:b.y+b.h)+dy,0,dh);
      var w=Math.abs(px-fx),hh=Math.abs(py-fy);
      if(ratio){if(w/ratio>hh)w=hh*ratio;else hh=w/ratio}
      var mw=Math.min(36,dw),mh=Math.min(36,dh);
      if(ratio){if(w<mw){w=mw;hh=w/ratio}if(hh<mh){hh=mh;w=hh*ratio}}else{w=Math.max(w,mw);hh=Math.max(hh,mh)}
      var nx=px<fx?fx-w:fx,ny=py<fy?fy-hh:fy;
      r.w=Math.min(w,dw);r.h=Math.min(hh,dh);r.x=clamp(nx,0,dw-r.w);r.y=clamp(ny,0,dh-r.h);show();
    });
    var up=function(){drag=null};rc.addEventListener('pointerup',up);rc.addEventListener('pointercancel',up);
    function done(v){document.removeEventListener('keydown',key);o.remove();res(v)}
    function key(e){if(e.key==='Escape')done(null)}document.addEventListener('keydown',key);
    function out(full){
      var x=full?0:r.x/sc,y=full?0:r.y/sc,w=full?W:r.w/sc,h=full?H:r.h/sc;
      x=clamp(x,0,W-1);y=clamp(y,0,H-1);w=clamp(w,1,W-x);h=clamp(h,1,H-y);
      var k=Math.min(1,960/Math.max(w,h));
      function mk(k,asPng,q){var c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));var g=c.getContext('2d');if(!asPng){g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height)}g.drawImage(bmp,x,y,w,h,0,0,c.width,c.height);return new Promise(function(r){c.toBlob(r,asPng?'image/png':'image/jpeg',q)})}
      /* keep the file small: big PNGs are switched to JPEG, then quality and size are lowered until it is under about 450 KB */
      (async function(){var asPng=png,q=.9,b=await mk(k,asPng,q),n=0;while(b&&b.size>450000&&n<8){n++;if(asPng)asPng=false;else if(q>.6)q-=.1;else k*=.8;b=await mk(k,asPng,q)}done(b?{blob:b,ext:asPng?'png':'jpg'}:null)})();
    }
    o.querySelector('#ccok').onclick=function(){out(false)};
    o.querySelector('#ccw').onclick=function(){out(true)};
    o.querySelector('#ccx').onclick=function(){done(null)};
    chips();show();o.querySelector('#ccok').focus();
  });
}
/* Pick helper for a file input: crop, then remember the result under window[slot] and show a small preview. */
async function cePickCrop(inp,slot,pv){
  var f=inp.files&&inp.files[0],box=document.getElementById(pv);
  window[slot]=null;if(box)box.innerHTML='';
  if(!f)return;
  var r=await ceCrop(f);
  if(!r){inp.value='';return}
  window[slot]=r;
  if(box){var u=URL.createObjectURL(r.blob);box.innerHTML='<img alt="" src="'+u+'" style="max-width:120px;max-height:80px;border-radius:10px;background:var(--soft);margin-top:8px;display:block"><span class="mute">✓ Picture is ready. Choose the file again to crop it again.</span>';box.firstChild.onload=function(){URL.revokeObjectURL(u)}}
}
;
/* ==== admin-chat.js ==== */
/* ===== chat ===== */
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
  if(up.error){busy=false;toast(upMsg(up.error));return}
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
  if(up.error){toast(upMsg(up.error));return}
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
const QS={withdraw:['How do I withdraw?'],deposit:['How do I deposit?'],rejected:['My proof was rejected'],referral:['How does referral work?'],agent:['Talk to an agent']};
const lg=()=>0;
async function chips(){const q=$c('chq');if(!q)return;q.innerHTML=Object.keys(QS).map(k=>`<button onclick="Chat.faq('${k}')">${QS[k][lg()]}</button>`).join('');
 const h=$c('chh');if(!h)return;try{if(HRS===null){const{data}=await sb.from('settings').select('text_value').eq('key','support_hours').maybeSingle();HRS=(data&&data.text_value)||''}}catch(e){HRS=''}
 if(HRS)h.textContent='⏰ Support hours: '+HRS}
async function faq(k){if(busy||me!=='user')return;busy=true;const r=await sb.rpc('bot_faq',{p_key:k,p_lang:lg()?'ur':'en'});busy=false;if(r.error){toast(r.error.message);return}await load(true)}
function menu(id){const m=list.find(x=>x.id===id);if(!m)return;const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:60;display:flex;align-items:flex-end;justify-content:center';o.onclick=e=>{if(e.target===o)o.remove()};
 const can=m.kind==='text'&&Date.now()-new Date(m.created_at)<9e5;
 o.innerHTML=`<div style="background:var(--card);color:var(--ink);width:100%;max-width:520px;border-radius:22px 22px 0 0;padding:16px;display:grid;gap:8px">${can?'<button class="o" id="mE">✏️ Edit (within 15 minutes)</button>':''}<button class="o" id="mD" style="color:#e0475b">🗑 Delete</button><button class="o" id="mC">Cancel</button></div>`;document.body.appendChild(o);
 const e2=$c('mE');if(e2)e2.onclick=()=>{ED=id;o.remove();const i=$c('chi');i.value=m.body;i.placeholder='Editing message…';i.focus();typing()};
 $c('mD').onclick=async()=>{o.remove();const r=await sb.rpc('delete_message',{p_id:id});if(r.error)toast(r.error.message);else load()};
 $c('mC').onclick=()=>o.remove()}
return{open,close,typing,act,send,stop,menu,play,pick,view,faq,ref:v=>{ref=v}}})();
;
/* ==== admin-tabs.js ==== */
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
let DR=[],DC={},EN={},OPEN=null,UR=[],UQ='',UO=null,UD={},NM={},UF='all';const UF_DAYS=7;
const UCOLS='id,name,email,points,credit_pkr,is_admin,is_blocked,is_deleted,block_reason,device_id,created_at,streak,vpn_flag,vpn_country';
var SIB={};
function ceAgo(t){const s=Math.max(0,(Date.now()-new Date(t).getTime())/1000);if(s<60)return'just now';const m=Math.floor(s/60);if(m<60)return m+' min ago';const h=Math.floor(m/60);if(h<24)return h+(h>1?' hours':' hour')+' ago';const d=Math.floor(h/24);if(d<30)return d+(d>1?' days':' day')+' ago';const mo=Math.floor(d/30);return mo<12?mo+(mo>1?' months':' month')+' ago':Math.floor(mo/12)+' yr ago'}
async function ceSiblings(){try{const ids=[...new Set(UR.map(u=>u.device_id).filter(Boolean))];SIB={};if(!ids.length)return;const{data}=await sb.from('profiles').select('id,name,email,created_at,device_id,is_blocked,is_admin').in('device_id',ids).order('created_at',{ascending:true}).limit(400);(data||[]).forEach(x=>{(SIB[x.device_id]=SIB[x.device_id]||[]).push(x)})}catch(e){SIB={}}}
async function fetchUsers(){const s=UQ.replace(/[^\p{L}\p{N}@.\-_ ]/gu,'').trim();
 const mk=cols=>{let r=sb.from('profiles').select(cols).order('created_at',{ascending:false}).limit(s.length>=2?30:20);if(s.length>=2)r=r.or('name.ilike.%'+s+'%,email.ilike.%'+s+'%');const cut=new Date(Date.now()-UF_DAYS*864e5).toISOString();if(UF==='new')r=r.gte('created_at',cut);else if(UF==='old')r=r.lt('created_at',cut);else if(UF==='blocked')r=r.eq('is_blocked',true);else if(UF==='vpn')r=r.eq('vpn_flag',true);return r};
 let{data,error}=await mk(UCOLS);if(error&&/vpn_/.test(error.message||'')){({data,error}=await mk(UCOLS.replace(',vpn_flag,vpn_country','')))}
 if(error&&/is_deleted/.test(error.message||'')){({data,error}=await mk(UCOLS.replace(',vpn_flag,vpn_country','').replace('is_deleted,','')))}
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
async function userFilter(f){UF=f;UO=null;await fetchUsers();draw()}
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
 +sec('👤','Account',R('Name',esc(u.name||'—'))+R('Email',esc(u.email||'—'))+R('Member ID',sid)+R('Joined',dt(u.created_at)+' ('+ceAgo(u.created_at)+')')+R('VPN / proxy',u.vpn_flag?'⚠️ Looks like VPN or proxy'+(u.vpn_country?' ('+esc(u.vpn_country)+')':''):(u.vpn_checked_at?'Not detected':''))+R('Last seen',u.last_seen?dt(u.last_seen)+' ('+ceAgo(u.last_seen)+')':'Never')+R('Referral code',esc(P0.ref_code||P0.referral_code||''))+R('Invited by',d.ref?esc(d.ref.name||'')+' · '+esc(d.ref.email||''):(P0.referred_by?'Another member':'No one (joined directly)'))+R('Welcome bonus',P0.welcome_claimed===undefined?'':(P0.welcome_claimed?'Claimed':'Not claimed'))+R('Phone / device',P0.device_id?esc(String(P0.device_id).slice(0,10))+'…':'')+R('Streak',(u.streak||0)+' days'))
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
function userCard(u){const d=UD[u.id],open=UO===u.id,adm=!!u.is_admin;
 const tags=(u.vpn_flag&&!adm?'<span class="tag" title="This member looks like they use a VPN or proxy" style="background:#fde7c4;color:#8a4b00">🛡 VPN'+(u.vpn_country?' · '+esc(u.vpn_country):'')+'</span>':'')+(adm?'<span class="tag">admin</span>':'')+(u.is_deleted?'<span class="tag" style="background:#6b1020;color:#fff">deleted</span>':u.is_blocked?'<span class="tag" style="background:var(--bad);color:#fff">blocked</span>':'');
 const head=`<span class="uav" aria-hidden="true">${esc((u.name||'?').trim().charAt(0).toUpperCase())}</span><span style="flex:1;min-width:0;display:block;text-align:start"><b>${esc(u.name)}</b> ${ceOnline(u)} ${tags}<span class="mute" style="display:block">${esc(u.email||'')}</span></span>${adm?'':'<span class="ucar'+(open?' on':'')+'" aria-hidden="true">▾</span>'}`;
 const sub=`<div class="mute" style="margin-top:6px">Joined ${new Date(u.created_at).toLocaleDateString()} (${ceAgo(u.created_at)})</div>${ceSameDev(u)}<div class="uch"><span class="uc1">🪙 ${u.points} pts</span><span class="uc2">🧾 PKR ${u.credit_pkr}</span></div>`;
 if(adm)return `<div class="card ucd"><div class="row" style="align-items:flex-start;gap:12px">${head}</div>${sub}</div>`;
 const acts=`${u.is_blocked&&u.block_reason?`<div class="hlp mute" style="margin-top:6px;color:var(--bad)">Reason shown to user: ${esc(u.block_reason)}</div>`:''}<div class="uact">${B('o','Message',`openT('${u.id}')`)} ${B('o','📢 Notice',`ceNotice('${u.id}')`)} ${B('o','💳 Accounts',`xPay('${u.id}')`)} ${u.is_deleted?B('ok','Restore',`ceRestoreU('${u.id}')`):(u.is_blocked?B('ok','Unblock',`blk('${u.id}',false)`):B('no','Block',`blk('${u.id}',true)`))} ${B('no','🗑 Delete',`ceDelUser('${u.id}')`)}</div>`;
 return `<div class="card ucd${open?' uopen':''}"><button type="button" class="ucdh" aria-label="Open member" aria-expanded="${open}" onclick="openU('${u.id}')">${head}</button>${open?sub+acts+(d?detailV(u,d):'<div class="mute" style="margin-top:8px">Loading…</div>'):''}</div>`}
function usersV(){return `<h1>Users${ST.users?' ('+ST.users+')':''}</h1><div class="card"><input id="uq" value="${esc(UQ)}" placeholder="Search by name or email" onkeydown="if(event.key==='Enter')userSearch()"><div style="margin-top:8px">${B('ok','Search','userSearch()')} ${UQ?B('o','Clear',"userSearch('')"):''}</div></div>${`<div class="ufs">${[['all','All'],['new','🆕 New (last '+UF_DAYS+' days)'],['old','Older members'],['blocked','⛔ Blocked'],['vpn','🛡 VPN']].map(x=>`<button type="button" class="ufc${UF===x[0]?' on':''}" onclick="userFilter('${x[0]}')">${x[1]}</button>`).join('')}</div>`}<div class="mute" style="margin:6px 0">${UQ?'Results':UF==='new'?'New members (joined in the last '+UF_DAYS+' days), newest first':UF==='old'?'Older members (joined more than '+UF_DAYS+' days ago), newest first':UF==='blocked'?'Blocked members':UF==='vpn'?'Members flagged as VPN or proxy':'Newest users'}</div>`+(UR.map(userCard).join('')||'<div class="mute">No users found</div>')}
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
;
/* ==== admin-design.js ==== */
/* ===== Choose which paid withdrawals are shown to visitors ===== */
const _announceCard=announceCard;
announceCard=function(){return _announceCard()+ceFoldCard('pub','💸','Payouts on the login page','Choose which paid withdrawals are shown to visitors.',()=>{setTimeout(()=>{try{loadPub()}catch(e){}},30);return '<div id="pubp" class="mute">Loading...</div>'})};
async function loadPub(){const e=$('pubp');if(!e)return;const{data,error}=await sb.from('withdrawals').select('id,amount_pkr,method,show_public,user_id').eq('status','paid').order('id',{ascending:false}).limit(20);
 if(error){e.textContent=error.message;return}
 e.innerHTML=(data||[]).map(w=>`<div class="row" style="margin-top:6px"><span>PKR ${esc(w.amount_pkr)} · ${esc(w.method)} · ${nm(w.user_id)}</span>${B(w.show_public?'ok':'o',w.show_public?'Shown ✓ (tap to hide)':'Show on login page',`setPub(${w.id},${!w.show_public})`)}</div>`).join('')||'No paid withdrawals yet.'}
async function setPub(id,v){const{error}=await sb.rpc('admin_set_public',{p_id:id,p_show:v});if(error){toast(error.message);return}toast(v?'Now shown on the login page':'Hidden from the login page');await loadPub()}
{const _d2=draw;draw=function(){_d2.apply(this,arguments);setTimeout(loadPub,0)}}

/* ===== CrownEarn v21 admin: Website design (logos, buttons, colours, texts) + Withdrawal options ===== */
const FN=n=>{const x=+n;return isFinite(x)?x.toLocaleString('en-US',{maximumFractionDigits:2}):n};
const ceUrl=v=>{v=String(v||'').trim();if(!v)return '';if(/^https:\/\//.test(v))return v;if(v.includes('/'))return sb.storage.from('logos').getPublicUrl(v).data.publicUrl;return /^[\w.-]+\.(png|jpe?g|webp|svg)$/i.test(v)?v:''};
const ceBi=(en,ur)=>`<b>${en}</b>`;
const ceJson=(k,d)=>{try{const v=JSON.parse(sv(k).text_value||'');return v===null||v===undefined?d:v}catch(e){return d}};
const cePng=async(f,mx)=>{const b=await createImageBitmap(f),s=Math.min(1,mx/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*s);c.height=Math.round(b.height*s);c.getContext('2d').drawImage(b,0,0,c.width,c.height);return new Promise(r=>c.toBlob(r,'image/png'))};
const CE_SLOTS=[['main','Main logo','مین لوگو','Home screen, profile and pop-ups','ہوم اسکرین، پروفائل اور پاپ اپ'],['login','Login page logo','لاگ اِن صفحے کا لوگو','Shown before sign in','لاگ اِن سے پہلے نظر آتا ہے'],['loading','Loading screen logo','لوڈنگ اسکرین کا لوگو','Shown while the app opens','ایپ کھلتے وقت نظر آتا ہے'],['admin','Admin panel logo','ایڈمن پینل کا لوگو','Top of this admin panel','اس ایڈمن پینل کے اوپر']];
function ceLogoCard(s){const k=s[0],v=sv('logo_'+k).text_value||'',u=ceUrl(v);
 return `<div class="card"><div class="lgs">${u?`<img class="pv" src="${esc(u)}" alt="">`:'<div class="none">—</div>'}<div style="flex:1;min-width:150px">${ceBi(s[1],'')}<div class="mute hlp">${s[3]}</div><div class="mute hlp" dir="rtl" style="text-align:right">${s[4]}</div></div></div><input id="lf_${k}" type="file" accept="image/*" style="margin-top:10px"><div class="row" style="margin-top:8px;justify-content:flex-start">${B('ok','Upload',`ceUpLogo('${k}')`)}${B('o','Use app icon',`ceSetLogo('${k}','icon-192.png')`)}${v?B('no','Remove',`ceSetLogo('${k}','')`):''}</div></div>`}
async function ceSetLogo(k,v){await rpc('set_text_setting',{p_key:'logo_'+k,p_text:v},'Saved')}
async function ceUpLogo(k){const f=($('lf_'+k)||{}).files&&$('lf_'+k).files[0];if(!f){toast('Choose a picture first');return}
 try{const{data:{session}}=await sb.auth.getSession(),path=session.user.id+'/logo_'+k+'_'+Date.now()+'.png',up=await sb.storage.from('logos').upload(path,await cePng(f,512),{contentType:'image/png'});if(up.error){toast(upMsg(up.error));return}await ceSetLogo(k,path)}catch(e){toast(e.message||'Upload failed')}}
function ceUi(){const u=ceJson('ui_config',{});return u&&typeof u==='object'?u:{}}
function ceTxRow(f,t){return `<div class="wrow"><input placeholder="Old text" value="${esc(f||'')}" maxlength="80"><input placeholder="New text" value="${esc(t||'')}" maxlength="80"><button class="no" onclick="this.parentNode.remove()">✕</button></div>`}
function ceDesignCard(){const u=ceUi(),sel=(v,o)=>o.map(x=>`<option value="${x[0]}" ${v===x[0]?'selected':''}>${x[1]}</option>`).join(''),cc=!!(u.c1||u.c2||u.c3);
 return `<div class="card"><label style="margin-top:0">${ceBi('Button size','بٹن کا سائز')}</label><select id="ui_s">${sel(u.s||'m',[['s','Small'],['m','Medium'],['l','Large']])}</select>
<label>${ceBi('Button corners (roundness)','بٹن کے کونے (گولائی)')}</label><input id="ui_r" type="range" min="4" max="32" value="${+u.r||14}">
<label>${ceBi('Button style','بٹن کا انداز')}</label><select id="ui_st">${sel(u.st||'g',[['g','Gradient'],['s','Solid colour'],['o','Outline']])}</select>
<label style="display:flex;align-items:center;gap:8px"><input id="ui_cc" type="checkbox" style="width:auto" ${cc?'checked':''}><span>${ceBi('Change colours','رنگ بدلیں')}</span></label>
<div class="row" style="justify-content:flex-start;gap:14px;margin-top:6px"><label style="margin:0">Main<br><input id="ui_c1" type="color" value="${u.c1||'#5b8dff'}" style="width:64px;padding:2px"></label><label style="margin:0">Second<br><input id="ui_c2" type="color" value="${u.c2||'#8a5cff'}" style="width:64px;padding:2px"></label><label style="margin:0">Gold<br><input id="ui_c3" type="color" value="${u.c3||'#f3c969'}" style="width:64px;padding:2px"></label></div>
<div class="hlp mute" style="margin-top:10px">${'Change any word you see in the app: write the old text exactly, then the new text.'}</div><div class="hlp mute" dir="rtl" style="text-align:right">ایپ میں نظر آنے والا کوئی بھی لفظ بدلیں: پرانی تحریر ہو بہو لکھیں، پھر نئی تحریر۔</div>
<div id="ui_tx">${(Array.isArray(u.tx)?u.tx:[]).map(x=>ceTxRow(x.f,x.t)).join('')}</div>
<div class="row" style="justify-content:flex-start;margin-top:10px">${B('o','+ Add text','ceAddTx()')}${B('ok','Save design','ceSaveUi()')}${B('no','Reset','ceResetUi()')}</div></div>`}
function ceAddTx(){$('ui_tx').insertAdjacentHTML('beforeend',ceTxRow('',''))}
function ceCollectUi(){const u={s:$('ui_s').value,r:+$('ui_r').value,st:$('ui_st').value};if(ceUi().th)u.th=ceUi().th;if($('ui_cc').checked){u.c1=$('ui_c1').value;u.c2=$('ui_c2').value;u.c3=$('ui_c3').value}
 const tx=[...document.querySelectorAll('#ui_tx .wrow')].map(r=>({f:r.children[0].value.trim(),t:r.children[1].value.trim()})).filter(x=>x.f&&x.t);if(tx.length)u.tx=tx;return u}
async function ceSaveUi(){const j=JSON.stringify(ceCollectUi());if(j.length>3900){toast('Too long, remove some texts');return}await rpc('set_text_setting',{p_key:'ui_config',p_text:j},'Saved. Users see it after refresh')}
async function ceResetUi(){if(!await uiConfirm('Reset design?','Buttons, colours and texts return to the chosen theme look. Logos and the chosen theme stay.','Reset',true))return;await rpc('set_text_setting',{p_key:'ui_config',p_text:JSON.stringify(ceUi().th?{th:ceUi().th}:{})},'Reset')}
/* withdrawal options */
function ceWdRow(a,f,t,n){return `<div class="wrow wlk" style="display:grid;grid-template-columns:1fr 1fr auto;gap:8px;align-items:center"><input class="wa" inputmode="decimal" placeholder="Amount PKR" aria-label="Amount PKR" value="${esc(a??'')}"><input class="wf" inputmode="decimal" placeholder="Fee PKR" aria-label="Fee PKR" value="${esc(f??'')}"><button class="no" aria-label="remove box" onclick="this.parentNode.remove()">✕</button><div style="grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;gap:8px"><input class="wt" inputmode="numeric" placeholder="🔒 Tasks to finish (0 = open)" aria-label="Approved tasks needed to unlock" value="${esc(t||'')}"><input class="wi" inputmode="numeric" placeholder="🔒 Friends to invite (0 = open)" aria-label="Friends needed to unlock" value="${esc(n||'')}"></div></div>`}
function ceTiersCard(){let t=ceJson('wd_tiers',[]);if(!Array.isArray(t))t=[];
 return `<div class="card"><div class="hlp">The user picks one box. They <b>receive the Amount</b>; <b>Amount + Fee</b> is taken from their earnings. Example: 50 with fee 10 → user gets PKR 50 and PKR 60 leaves their balance. Fee 0 = no fee.</div><div class="hlp mute" dir="rtl" style="text-align:right;margin-top:6px">صارف ایک خانہ چنتا ہے۔ اسے <b>رقم</b> ملتی ہے اور اس کی کمائی سے <b>رقم + فیس</b> کٹتی ہے۔ مثال: 50 پر فیس 10 ہو تو صارف کو 50 روپے ملیں گے اور اس کے بیلنس سے 60 کٹیں گے۔ فیس 0 یعنی کوئی فیس نہیں۔</div>
<div class="hlp mute" style="margin-top:8px"><b>Locked (special) box:</b> fill the two lock fields to hide the box behind a lock. The member must have that many <b>approved tasks</b> and/or that many <b>friends who finished their first tasks</b>. 0 keeps it open. Put fee 0 on it for a no-fee VIP box.</div><div class="row" style="margin-top:10px"><span class="mute">Amount PKR · Fee PKR · lock rules</span></div><div id="wd_rows">${t.map(x=>ceWdRow(x.a,x.f||0,x.t||'',x.i||'')).join('')}</div>
<div class="row" style="justify-content:flex-start;margin-top:10px">${B('o','+ Add box','ceAddWd()')}${B('ok','Save','ceSaveWd()')}</div>
<label>Payout time shown to users, e.g. "Paid in 3 to 5 days"</label><div class="row" style="flex-wrap:nowrap"><input id="wd_eta" maxlength="90" value="${esc(sv('wd_eta').text_value||'')}" placeholder="Paid in 3 to 5 days">${B('ok','Save','ceSaveEta()')}</div><div class="hlp mute" style="margin-top:8px">If there are no boxes, users withdraw all their points, with the minimum from the Wallet settings.</div></div>`}
async function ceSaveEta(){await rpc('set_text_setting',{p_key:'wd_eta',p_text:$('wd_eta').value.trim()},'Saved')}
function ceAddWd(){$('wd_rows').insertAdjacentHTML('beforeend',ceWdRow('',0,'',''))}
async function ceSaveWd(){const rows=[...document.querySelectorAll('#wd_rows .wrow')].map(r=>{const o={a:+r.querySelector('.wa').value,f:+r.querySelector('.wf').value||0},t=Math.round(+r.querySelector('.wt').value||0),n=Math.round(+r.querySelector('.wi').value||0);if(t>0)o.t=t;if(n>0)o.i=n;return o}).filter(x=>x.a>0);
 if(rows.some(x=>x.f<0)){toast('Fee cannot be negative');return}
 const seen={},list=rows.filter(x=>seen[x.a]?false:(seen[x.a]=1)).sort((a,b)=>a.a-b.a);
 if(!list.length&&!await uiConfirm('No boxes?','Users will withdraw all their points again, without a fee.','Save',true))return;
 await rpc('set_text_setting',{p_key:'wd_tiers',p_text:JSON.stringify(list)},'Saved')}
/* small drawn preview picture for themes that have no photo */
function cePrev(t){const a=t.sw[0],b=t.sw[1]||a,w='linear-gradient(#fff,#fff)';return `background-color:${t.bg};background-image:linear-gradient(${a},${a}),${w},${w},${w},linear-gradient(${b},${b});background-size:62% 5%,86% 17%,86% 17%,86% 17%,86% 7%;background-position:50% 6%,50% 23%,50% 44%,50% 65%,50% 92%;background-repeat:no-repeat`}
/* website themes: tap a theme and the whole site changes */
function ceThemeCard(){const cur=ceUi().th||'pearl',T=window.CE_THEMES||[];
 if(!T.length)return '<div class="card mute">themes.js not loaded</div>';
 return `<div class="card hlp"><div>Pick a full design. The whole website changes, not just colours: menu position, cards, buttons, logo shape and fonts. To ask me for a change, just say the number, for example "Theme 3".</div><div class="hlp mute" dir="rtl" style="text-align:right;margin-top:6px">ایک مکمل ڈیزائن چنیں۔ پوری ویب سائٹ بدلتی ہے، صرف رنگ نہیں: مینو کی جگہ، کارڈ، بٹن، لوگو کی شکل اور فونٹ۔ مجھ سے تبدیلی کروانی ہو تو بس نمبر بتائیں، مثلاً "تھیم 3"۔</div></div>`
 +T.map(t=>{const on=t.id===cur;return `<div class="card" onclick="ceSetTheme('${t.id}')" style="cursor:pointer;padding:12px;border:2px solid ${on?'var(--gold)':'var(--line)'}"><div class="row" style="flex-wrap:nowrap;gap:12px;align-items:flex-start"><div role="img" aria-label="${t.n}" style="flex:none;width:92px;aspect-ratio:195/422;border-radius:14px;border:2px solid ${t.sw[0]};background-image:${t.n<=10?'url(themes.jpg?v=1),':''}linear-gradient(135deg,${t.sw[0]},${t.sw[1]});background-size:${t.n<=10?'1000% 100%,':''}100% 100%;background-position:${t.n<=10?((t.n-1)*100/9)+'% 0,':''}0 0;background-repeat:no-repeat${t.n>10?';'+cePrev(t):''}"></div><div style="flex:1;min-width:0"><div style="font-size:20px;font-weight:800;color:var(--gold)">Theme ${t.n}</div><b>${esc(t.en)}</b><div class="mute hlp" style="margin-top:4px">${esc(t.de)}</div><div class="mute hlp" dir="rtl" style="text-align:right">${esc(t.du)}</div><div style="margin-top:8px;font-weight:800;color:${on?'#22c55e':'var(--mute)'}">${on?'✓ Active':''}</div></div></div></div>`}).join('')}
async function ceSetTheme(id){const u=ceUi();u.th=id;
 /* paint the new theme at once in this panel, then save */
 try{ceAdminTheme()}catch(e){}
 const ok=await rpc('set_text_setting',{p_key:'ui_config',p_text:JSON.stringify(u)},'Theme saved. Users get it the next time they open the app');
 if(ok!==false){try{const c=JSON.parse(localStorage.getItem('ce_ui')||'{}');c.u=u;c.css=window.CE_THEME_CSS?CE_THEME_CSS(id):c.css;c.tc=window.CE_THEME_TC?CE_THEME_TC(id):c.tc;localStorage.setItem('ce_ui',JSON.stringify(c))}catch(e){}}}
function ceAdminTheme(){try{let e=document.getElementById('ce-theme-adm');if(!e){e=document.createElement('style');e.id='ce-theme-adm';document.head.appendChild(e)}const th=ceUi().th||'pearl';const css=(window.CE_THEME_CSS&&th)?CE_THEME_CSS(th):'';if(e.dataset.th!==th){e.dataset.th=th;e.textContent=css}const o=document.getElementById('ce-adm-theme');if(o&&o.dataset.th===th&&css)o.remove();else if(o&&o.dataset.th!==th)o.remove();const m=document.querySelector('meta[name=theme-color]');if(m&&window.CE_THEME_TC)m.setAttribute('content',CE_THEME_TC(th))}catch(x){}}
function ceEditorCard(){return `<div class="card"><div class="hlp">Open your real app in editor mode. Tap any button to <b>rename</b> it, <b>hide</b> it, or move it <b>earlier / later</b>. Press Save and everyone sees the change.</div><div class="hlp mute" dir="rtl" style="text-align:right;margin-top:6px">آپ کی اصل ایپ ایڈیٹر موڈ میں کھلے گی۔ کسی بھی بٹن کو دبائیں، اس کا <b>نام بدلیں</b>، اسے <b>ہٹائیں</b> یا <b>آگے پیچھے</b> کریں۔ پھر "محفوظ" دبائیں تو سب کو یہی نظر آئے گا۔</div><div class="row" style="justify-content:flex-start;margin-top:10px"><a class="b" href="index.html?edit=1">✏️ Open editor</a>${B('no','Reset all edits','ceResetLay()')}</div></div>`}
async function ceResetLay(){if(!await uiConfirm('Reset all edits?','All renamed, hidden and moved buttons go back to the original.','Reset',true))return;await rpc('set_text_setting',{p_key:'ui_layout',p_text:'{}'},'Reset')}
if(SO.editor===undefined)SO.editor=false;
const _sv5=settingsV;
settingsV=function(){const g=grp('gpages','📖','c2','Instruction pages','Pages shown after login',ceGuideCard())+grp('editor','✏️','c1','Website editor','Rename, hide and move buttons in the real app',ceEditorCard())+grp('theme','🖌️','c2','Website theme','Pick a full look for the whole site',ceThemeCard())+grp('design','🎨','c1','Website design','Logos, buttons, colours, texts',ceBrandCard()+CE_SLOTS.map(ceLogoCard).join('')+ceDesignCard())
 +grp('wdopt','💸','c0','Withdrawal options','Amounts and fees users can pick',ceTiersCard());
 const m='<div class="card"><button class="o" onclick="sb.auth.signOut()',h=_sv5();return h.includes(m)?h.replace(m,g+m):h+g};
function ceAdminLogo(){try{const u=ceUrl(sv('logo_admin').text_value||''),i=document.querySelector('.ah img');if(i){if(u){i.style.display='';i.src=u}i.style.visibility='visible';try{localStorage.setItem('ce_adm_logo',u)}catch(e){}}}catch(e){}}
{const _d6=draw;draw=function(){_d6.apply(this,arguments);ceAdminLogo();ceAdminTheme()}}

/* ===== Missions: reward, time limit and several conditions, all controlled here ===== */
var CEM=null,CEMF=null;
const CEM_T={tasks:'Tasks completed',friends:'Friends invited',active_friends:'Friends who finished a task',streak:'Daily login streak (days)',earn_points:'Points earned from tasks'};
function ceMDur(m){if(!m)return'';if(m%1440===0)return m/1440+' day'+(m/1440>1?'s':'');if(m%60===0)return m/60+' hour'+(m/60>1?'s':'');return m+' min'}
function ceMNew(){return{id:'',title:'',title_ur:'',icon:'🎯',reward_points:100,wv:'',wu:'1440',start_mode:'first_action',repeatable:false,active:true,rules:[{type:'tasks',target:5}]}}
function ceMFromRow(m){let wv='',wu='1440';const w=m.window_minutes;if(w){if(w%1440===0){wv=w/1440;wu='1440'}else if(w%60===0){wv=w/60;wu='60'}else{wv=w;wu='1'}}
 return{id:m.id,title:m.title,title_ur:m.title_ur||'',icon:m.icon||'🎯',reward_points:m.reward_points,wv,wu,start_mode:m.start_mode,repeatable:!!m.repeatable,active:!!m.active,rules:(m.rules||[]).map(r=>({type:r.type,target:r.target}))}}
function ceMRead(){if(!CEMF||!$('cem_t'))return;const f=CEMF;f.title=$('cem_t').value;f.title_ur=$('cem_u').value;f.icon=$('cem_i').value;f.reward_points=$('cem_r').value;f.wv=$('cem_wv').value;f.wu=$('cem_wu').value;f.start_mode=$('cem_sm').value;f.repeatable=$('cem_rp').checked;f.active=$('cem_ac').checked;
 f.rules=[...document.querySelectorAll('#cem_rules .wrow')].map(r=>({type:r.children[0].value,target:r.children[1].value}))}
function ceMRuleRow(r){return `<div class="wrow"><select>${Object.keys(CEM_T).map(k=>`<option value="${k}" ${r.type===k?'selected':''}>${CEM_T[k]}</option>`).join('')}</select><input inputmode="numeric" aria-label="Target number" placeholder="Target number, e.g. 5" value="${esc(r.target??'')}"><button class="no" aria-label="Remove condition" onclick="ceMDelRule(this)">✕</button></div>`}
function ceMForm(){const f=CEMF;return `<div class="card" id="cem_form" style="border:2px solid var(--gold)"><b>${f.id?'Edit mission':'New mission'}</b>
<label>Mission name</label><input id="cem_t" maxlength="80" value="${esc(f.title)}" placeholder="e.g. Make 5 friends in 5 days">
<label>Name in Urdu (optional)</label><input id="cem_u" maxlength="80" dir="rtl" value="${esc(f.title_ur)}" placeholder="اردو نام">
<div class="row" style="flex-wrap:nowrap;gap:8px"><div style="flex:1"><label>Icon</label><input id="cem_i" maxlength="8" value="${esc(f.icon)}"></div><div style="flex:2"><label>Reward (points)</label><input id="cem_r" inputmode="numeric" value="${esc(f.reward_points)}"></div></div>
<label>Time limit (leave empty for no limit)</label><div class="row" style="flex-wrap:nowrap;gap:8px"><input id="cem_wv" inputmode="numeric" placeholder="e.g. 5" value="${esc(f.wv)}"><select id="cem_wu"><option value="1" ${f.wu==='1'?'selected':''}>Minutes</option><option value="60" ${f.wu==='60'?'selected':''}>Hours</option><option value="1440" ${f.wu==='1440'?'selected':''}>Days</option></select></div>
<label>When does the timer start?</label><select id="cem_sm"><option value="first_action" ${f.start_mode==='first_action'?'selected':''}>When the user does the first action</option><option value="tap" ${f.start_mode==='tap'?'selected':''}>When the user taps Start</option></select>
<label>Conditions (the user must finish all of them)</label><div id="cem_rules">${f.rules.map(ceMRuleRow).join('')}</div>
<div class="row" style="justify-content:flex-start;margin-top:8px">${B('o','+ Add condition','ceMAddRule()')}</div>
<label style="display:flex;gap:8px;align-items:center;margin-top:10px"><input id="cem_rp" type="checkbox" style="width:auto" ${f.repeatable?'checked':''}> Users can repeat it after finishing</label>
<label style="display:flex;gap:8px;align-items:center"><input id="cem_ac" type="checkbox" style="width:auto" ${f.active?'checked':''}> Active (visible to users)</label>
<div class="row" style="justify-content:flex-start;margin-top:12px">${B('ok','Save mission','ceMSave()')}${B('o','Cancel','ceMCancel()')}</div></div>`}
function ceMissionsCard(){
 const help=`<div class="card hlp"><div>Missions show on the user Home screen. You choose the reward, the time limit and one or more conditions. The reward is paid once when every condition is done inside the time limit. Friend bonus is separate.</div><div class="hlp mute" dir="rtl" style="text-align:right;margin-top:6px">مشنز صارف کی ہوم اسکرین پر نظر آتے ہیں۔ انعام، وقت کی حد اور ایک یا زیادہ شرطیں آپ طے کرتے ہیں۔ جب وقت کے اندر ساری شرطیں پوری ہوں تو انعام ایک بار ملتا ہے۔ دوستوں کا بونس الگ ہے۔</div></div>`;
 if(CEM===null)return help+'<div class="card mute">Loading missions…</div>';
 const list=CEM.map(m=>`<div class="card" style="${m.active?'':'opacity:.6'}"><div class="row"><b>${window.ceIc?ceIc(m.icon):esc(m.icon)} ${esc(m.title)}</b><span class="tag">${m.reward_points} pts</span></div>
<div class="mute" style="margin-top:4px;font-size:13px;line-height:1.6">${(m.rules||[]).map(r=>esc(CEM_T[r.type]||r.type)+': '+r.target).join(' · ')}<br>${m.window_minutes?'Time limit: '+ceMDur(m.window_minutes)+(m.start_mode==='tap'?' (starts on Start)':' (starts on first action)'):'No time limit'}${m.repeatable?' · repeatable':''}<br>Running ${m.running} · Finished ${m.done} · Expired ${m.expired}</div>
<div class="row" style="justify-content:flex-start;margin-top:8px">${B('o','Edit mission','ceMEdit('+m.id+')')}${B('o',m.active?'Hide mission':'Show mission','ceMToggle('+m.id+')')}${B('no','Delete mission','ceMDel('+m.id+')')}</div></div>`).join('')||'<div class="card mute">No missions yet.</div>';
 return help+list+(CEMF&&!/^ev:/.test(CEMF.icon||'')?ceMForm():`<div class="row" style="justify-content:flex-start;margin-top:8px">${B('ok','+ New mission','ceMNewForm()')}</div>`)}
async function ceMLoad(){try{const r=await sb.rpc('admin_list_missions');CEM=r.error?[]:(r.data||[])}catch(e){CEM=[]}}
function ceMRedraw(){try{draw()}catch(e){}}
function ceMNewForm(){CEMF=ceMNew();ceMRedraw();setTimeout(()=>{const e=$('cem_form');if(e)e.scrollIntoView({block:'center'})},50)}
function ceMEdit(id){const m=(CEM||[]).find(x=>x.id==id);if(!m)return;CEMF=ceMFromRow(m);ceMRedraw();setTimeout(()=>{const e=$('cem_form');if(e)e.scrollIntoView({block:'center'})},50)}
function ceMCancel(){CEMF=null;ceMRedraw()}
function ceMAddRule(){ceMRead();if(CEMF.rules.length>=5){toast('At most 5 conditions');return}const used=CEMF.rules.map(r=>r.type),nx=Object.keys(CEM_T).find(k=>!used.includes(k));if(!nx){toast('Every condition type is already used');return}CEMF.rules.push({type:nx,target:1});ceMRedraw()}
function ceMDelRule(b){ceMRead();const i=[...document.querySelectorAll('#cem_rules .wrow')].indexOf(b.parentNode);if(i>=0)CEMF.rules.splice(i,1);ceMRedraw()}
async function ceMSave(){ceMRead();const f=CEMF;
 if(f.title.trim().length<3){toast('Enter a mission name');return}
 if(!f.rules.length){toast('Add at least one condition');return}
 const types=f.rules.map(r=>r.type);if(new Set(types).size!==types.length){toast('Each condition can be used once');return}
 if(f.rules.some(r=>!(+r.target>=1)||+r.target>100000||Math.floor(+r.target)!==+r.target)){toast('Every target must be a whole number of 1 or more');return}
 const rw=Math.floor(+f.reward_points);if(!(rw>=0)||rw>1000000||String(f.reward_points).trim()===''){toast('Reward must be 0 or more');return}
 let win=null;if(String(f.wv).trim()!==''){const v=Math.floor(+f.wv);if(!(v>=1)){toast('Time limit must be 1 or more');return}win=v*(+f.wu);if(win>525600){toast('Time limit is too long (max 365 days)');return}}
 const body={id:f.id||null,title:f.title.trim(),title_ur:f.title_ur.trim(),icon:f.icon.trim()||'🎯',reward_points:rw,window_minutes:win,start_mode:win?f.start_mode:'first_action',repeatable:f.repeatable,active:f.active,rules:f.rules.map(r=>({type:r.type,target:Math.floor(+r.target)}))};
 if(window.ROLE==='viewer'){toast('View only: this role cannot change anything');return}
 if(window.ROLE==='manager'){toast('Only the owner can do this');return}
 try{const{error}=await sb.rpc('admin_save_mission',{p:body});if(error){toast(error.message);return}}catch(e){toast('Network error. Try again');return}
 CEMF=null;toast('Mission saved');await ceMLoad();ceMRedraw()}
async function ceMToggle(id){const m=(CEM||[]).find(x=>x.id==id);if(!m)return;if(window.ROLE!=='owner'){toast(window.ROLE==='viewer'?'View only: this role cannot change anything':'Only the owner can do this');return}
 const f=ceMFromRow(m);try{const{error}=await sb.rpc('admin_save_mission',{p:{id:m.id,title:f.title,title_ur:f.title_ur,icon:f.icon,reward_points:m.reward_points,window_minutes:m.window_minutes,start_mode:m.start_mode,repeatable:m.repeatable,active:!m.active,rules:m.rules}});if(error){toast(error.message);return}}catch(e){toast('Network error. Try again');return}
 toast(m.active?'Hidden from users':'Visible to users');await ceMLoad();ceMRedraw()}
async function ceMDel(id){const m=(CEM||[]).find(x=>x.id==id);if(!m)return;if(window.ROLE!=='owner'){toast(window.ROLE==='viewer'?'View only: this role cannot change anything':'Only the owner can do this');return}
 if(!await uiConfirm('Delete this mission?','"'+m.title+'" and every user progress on it will be removed. Rewards already paid stay.','Delete',true))return;
 try{const{error}=await sb.rpc('admin_delete_mission',{p_id:id});if(error){toast(error.message);return}}catch(e){toast('Network error. Try again');return}
 toast('Mission deleted');await ceMLoad();ceMRedraw()}
if(SO.missions===undefined)SO.missions=false;
{const _sv7=settingsV;settingsV=function(){const h=_sv7();if(CEM===null)ceMLoad().then(()=>{if(tab==='settings')ceMRedraw()});
 const g=grp('missions','🎯','c3','Missions','Rewards, time limits and conditions for user missions',ceMissionsCard());const m='<div class="card"><button class="o" onclick="sb.auth.signOut()';return h.includes(m)?h.replace(m,g+m):h+g}}

/* ===== Help switch: shows how to use every button, in Urdu, under the button ===== */
const CE_HELP={
 'save name and picture':'چیٹ کے اوپر ممبر کو یہ نام اور تصویر دکھنے لگتی ہے۔ اس سے ممبر کو پتا چلتا ہے کہ سپورٹ کون دے رہا ہے۔',
 'remove picture':'سپورٹ کی تصویر ہٹ جاتی ہے اور ڈیفالٹ آئیکن دکھے گا۔',
 'copy number':'اکاؤنٹ نمبر کاپی ہو جاتا ہے تاکہ آپ بینکنگ ایپ میں پیسٹ کر کے ادائیگی کر سکیں۔',
 'notice':'اس ایک ممبر کو نوٹیفکیشن (اور فون الرٹ) بھیجا جاتا ہے، مثلاً پرومو کوڈ یا ہدایت۔',
 '+ add a box':'اسپن وہیل میں ایک نیا خانہ بڑھتا ہے۔ اس کے پوائنٹس اور چانس خود لکھیں۔',
 'create promo code':'نیا پرومو کوڈ بنتا ہے۔ ممبر اسے والیٹ میں لگا کر پوائنٹس لیتا ہے۔',
 'send this to one member only':'یہ اعلان سب کو نہیں جائے گا، صرف اس ایک ممبر کو جائے گا جسے آپ چنیں۔',
 'delete finished':'مکمل یا ختم ہو چکے ٹاسک فہرست سے ہٹ جاتے ہیں۔',
 'close task':'ٹاسک بند ہو جاتا ہے، نئے لوگ اسے نہیں کر سکیں گے۔',
 'block':'ممبر کا اکاؤنٹ بند ہو جاتا ہے، وہ لاگ ان کر کے کام نہیں کر سکے گا۔',
 'off · tap to turn on':'رجسٹر بونس ابھی بند ہے۔ دبانے سے چالو ہو جائے گا۔',
 'on · tap to turn off':'رجسٹر بونس ابھی چالو ہے۔ دبانے سے بند ہو جائے گا۔',
 'install needed':'ویلکم بونس ابھی ایپ انسٹال کرنے پر ملتا ہے۔ دبانے سے انسٹال کی شرط ہٹ جائے گی اور بونس Claim دبانے پر مل جائے گا۔',
 'install not needed':'ویلکم بونس ابھی بغیر انسٹال کے مل رہا ہے۔ دبانے سے شرط لگ جائے گی کہ پہلے ایپ انسٹال ہو۔',
 'spin is off':'لکی اسپن ابھی بند ہے۔ دبانے پر چالو ہو جائے گا (آخر میں اسپن محفوظ کریں دبائیں)۔',
 'spin is on':'لکی اسپن ابھی چالو ہے۔ دبانے پر بند ہو جائے گا (آخر میں اسپن محفوظ کریں دبائیں)۔',
 'now':'اعلان فوراً سب صارفین کو بھیجا جائے گا۔',
 '+5 min':'اعلان 5 منٹ بعد خود بخود بھیجا جائے گا۔ ٹیسٹ کے لیے مفید ہے۔',
 '+10 min':'اعلان 10 منٹ بعد خود بخود بھیجا جائے گا۔',
 '+30 min':'اعلان آدھے گھنٹے بعد خود بخود بھیجا جائے گا۔',
 '+1 hour':'اعلان ایک گھنٹے بعد خود بخود بھیجا جائے گا۔',
 'pick date & time':'اپنی مرضی کی تاریخ اور وقت چنیں، اعلان اسی وقت بھیجا جائے گا۔',
 'preview':'اعلان صارف کو کیسا دکھے گا، اس کی جھلک۔',
 'send now':'اعلان لکھ کر بھیجیں۔ منتخب وقت کے مطابق فوراً یا مقررہ وقت پر جائے گا۔',
 'schedule':'اعلان مقررہ وقت پر بھیجنے کے لیے محفوظ کریں۔ بھیجنے سے پہلے اسے منسوخ کر سکتے ہیں۔',
 'message':'اس صارف کے ساتھ چیٹ کھولتا ہے۔',
 'approve':'ثبوت یا ڈپازٹ درست ہو تو منظور کریں۔ صارف کو اس کے پوائنٹس یا رقم مل جاتی ہے۔',
 'reject and refund':'ودڈرا کی درخواست مسترد کریں۔ صارف کے پوائنٹس اسے واپس مل جاتے ہیں۔',
 'reject':'ثبوت یا ڈپازٹ غلط ہو تو مسترد کریں۔ وجہ لکھ سکتے ہیں۔',
 'mark paid':'رقم صارف کو بھیجنے کے بعد اس کو "ادا شدہ" کریں۔ ٹرانزیکشن آئی ڈی لکھ سکتے ہیں۔',
 'publish task':'ٹاسک منظور کر کے صارفین کو دکھانا شروع کریں۔',
 'save pictures':'چنی ہوئی تصویریں محفوظ کریں۔',
 'clear all chats':'سب صارفین کی ساری چیٹ اور فائلیں مٹا دیتا ہے۔ واپس نہیں آتیں۔',
 'clear chat':'اس صارف کی ساری چیٹ اور تصویریں/ویڈیوز مٹا دیتا ہے۔',
 'edit mission':'اس مشن کا نام، انعام، وقت اور شرطیں بدلیں۔',
 'hide mission':'مشن صارفین سے چھپا دیں۔ ڈیٹا ختم نہیں ہوتا۔',
 'show mission':'مشن دوبارہ صارفین کو دکھائیں۔',
 'delete mission':'مشن اور اس کی صارفین کی پیش رفت مٹا دیں۔ پہلے سے دیے گئے انعام واپس نہیں ہوتے۔',
 '+ new mission':'نیا مشن بنائیں: نام، انعام، وقت کی حد اور شرطیں لکھیں۔',
 '+ add condition':'مشن میں ایک اور شرط جوڑیں۔ صارف کو ساری شرطیں پوری کرنی ہوں گی۔',
 'save mission':'مشن محفوظ کریں۔ صارفین کو ہوم اسکرین پر نظر آئے گا۔',
 'apply':'لکھی ہوئی رقم یا پوائنٹس صارف کے اکاؤنٹ میں جمع یا کم کریں۔',
 'winner':'لکی ڈرا کا فاتح چنیں۔',
 'create draw':'نیا لکی ڈرا شروع کریں۔',
 'close entries':'ڈرا میں مزید شرکت بند کریں۔',
 'draw':'ڈرا کی تفصیل اور شرکاء دیکھیں۔',
 'clean now':'پرانا غیر ضروری ڈیٹا ابھی صاف کریں۔',
 'upload':'اپنے فون سے تصویر چن کر لوگو لگائیں۔',
 'use app icon':'ایپ کا اصل آئیکن بطور لوگو لگائیں۔',
 '+ add text':'الفاظ بدلنے کی نئی قطار جوڑیں۔',
 '+ add box':'ودڈرا کا نیا خانہ جوڑیں۔ رقم اور فیس لکھیں۔',
 'reset all edits':'ایڈیٹر کی ساری ترمیمیں ختم کر کے بٹن اصل حالت میں لائیں۔',
 'reset':'ڈیزائن کی تبدیلیاں ختم کر کے تھیم کا اصل انداز لائیں۔',
 'open editor':'اصل ایپ کھلتی ہے۔ بٹن دبا کر نام بدلیں، ہٹائیں، جگہ بدلیں یا نیا بٹن بنائیں۔',
 '+ add page':'ہدایات کا نیا صفحہ جوڑیں۔ ہر صفحے پر عنوان، متن اور تصویر ڈال سکتے ہیں۔',
 'remove picture':'اس صفحے سے تصویر ہٹائیں۔',
 'view screenshot':'صارف کا بھیجا ہوا ثبوت بڑا کر کے دیکھیں۔',
 'attach picture':'چیٹ میں تصویر بھیجیں۔',
 'record voice message':'آواز ریکارڈ کر کے بھیجیں۔'
};
const CE_HELP_KEYS=Object.keys(CE_HELP).sort((a,b)=>b.length-a.length);
function ceHelpFor(b){const raw=(b.getAttribute('aria-label')||b.textContent||'').split(' / ')[0].replace(/^[^A-Za-z+]+/,'').replace(/\s+/g,' ').trim().toLowerCase();if(!raw)return '';
 for(const k of CE_HELP_KEYS)if(raw===k||raw.startsWith(k+' ')||raw.startsWith(k+'('))return CE_HELP[k];return ''}
function ceHelp(){try{const on=localStorage.getItem('adm_help')==='1';document.body.classList.toggle('hlp-on',on);
 if(!on){document.querySelectorAll('.uh').forEach(e=>e.remove());return}
 document.querySelectorAll('#app button, #app a.b, #app a.bt').forEach(b=>{if(b.closest('.uh')||(b.nextElementSibling&&b.nextElementSibling.classList.contains('uh')))return;const h=ceHelpFor(b);if(!h)return;
  const d=document.createElement('div');d.className='uh';d.dir='rtl';d.textContent=h;b.insertAdjacentElement('afterend',d)})}catch(e){}}
function ceToggleHelp(){const on=localStorage.getItem('adm_help')==='1';try{localStorage.setItem('adm_help',on?'0':'1')}catch(e){}ceHelpBtn();ceHelp()}
function ceHelpBtn(){const b=document.getElementById('uhb');if(b){const on=localStorage.getItem('adm_help')==='1';b.textContent=on?'ℹ️ ✓':'ℹ️';b.className=on?'ok':'o'}}
try{localStorage.setItem('adm_help','0')}catch(e){}
{const st=document.createElement('style');st.textContent=".hlp{display:none!important}body.hlp-on .hlp{display:block!important}.uh{font:500 13px/1.7 'Noto Naskh Arabic',serif;color:var(--mute);margin:3px 2px 10px;text-align:right}#uhb{padding:6px 12px;font-size:13px;margin-inline-start:auto;white-space:nowrap}";document.head.appendChild(st);
 /* the ℹ️ help button is removed from the admin panel */
 const _d7=draw;draw=function(){_d7.apply(this,arguments);ceHelp()};
 if(window.MutationObserver){let q=0;new MutationObserver(()=>{if(q||localStorage.getItem('adm_help')!=='1')return;q=1;requestAnimationFrame(()=>{q=0;ceHelp()})}).observe(document.body,{childList:true,subtree:true})}
 ceHelp()}

/* ===== Instruction pages (shown after login): any number of pages, each with text and a picture ===== */
function ceGpRow(p){p=p||{};return `<div class="card gpg" data-img="${esc(p.i||'')}"><div class="row" style="flex-wrap:nowrap"><b style="flex:1">Page<span class="gpn"></span></b><button class="o" onclick="ceGpMove(this,-1)" aria-label="Move up">▲</button><button class="o" onclick="ceGpMove(this,1)" aria-label="Move down">▼</button><button class="no" onclick="ceGpDel(this)" aria-label="Delete page">🗑</button></div>
<label>Title (English)</label><input class="te" maxlength="80" value="${esc(p.te||'')}">
<label>Text (English)</label><textarea class="xe" rows="4" maxlength="900">${esc(p.xe||'')}</textarea>
<details style="margin-top:10px"><summary class="mute">Urdu version (optional)</summary><label>Title (Urdu)</label><input class="tu" dir="rtl" maxlength="80" value="${esc(p.tu||'')}"><label>Text (Urdu)</label><textarea class="xu" dir="rtl" rows="4" maxlength="900">${esc(p.xu||'')}</textarea></details>
<label>Picture</label><div class="lgs"><img class="pv gpi" alt="" ${p.i?'src="'+esc(ceUrl(p.i))+'"':'style="display:none"'}><div style="flex:1;min-width:150px"><input type="file" accept="image/*" onchange="ceGpUp(this)"><div style="margin-top:6px">${B('o','Remove picture','ceGpRm(this)')}</div></div></div></div>`}
function ceGpNum(){document.querySelectorAll('#gp_rows .gpg').forEach((r,i)=>{r.querySelector('.gpn').textContent=i+1})}
function ceGuideOld(){/* the pages members see right now when nothing was saved: the old text guide, or the built-in one */
 const sp=t=>String(t||'').split(/\n(?=# )/).map(x=>x.trim()).filter(Boolean).map(p=>{const m=p.match(/^# (.*)\n?([\s\S]*)$/);return m?{t:m[1].trim(),b:m[2].trim()}:{t:'',b:p}});
 const en=sp(sv('help_guide').text_value),ur=sp(sv('help_guide_ur').text_value),n=Math.max(en.length,ur.length);let out=[];
 for(let i=0;i<n;i++)out.push({te:(en[i]||{}).t||'',xe:(en[i]||{}).b||'',tu:(ur[i]||{}).t||'',xu:(ur[i]||{}).b||'',i:''});
 if(!out.length&&window.CE_GUIDE_DEF)out=window.CE_GUIDE_DEF.map(x=>({te:x.t||'',xe:x.b||'',tu:x.tu||'',xu:x.bu||'',i:''}));
 return out}
function ceGuideCard(){let a=ceJson('guide_pages',[]);if(!Array.isArray(a))a=[];const old=!a.length;if(old)a=ceGuideOld();
 return `${old&&a.length?'<div class="hlp" style="background:rgba(243,201,105,.18);border-radius:12px;padding:10px;margin-bottom:8px">📌 These are the pages your members see right now. Change, delete or add pages, then press <b>Save pages</b> to make your version live.</div>':''}<div class="hlp mute">These pages appear one by one after a user logs in, with Next and Back buttons. Add as many pages as you like, each with a title, text and a picture. If there are no pages here, the old text guide is used.</div><div id="gp_rows">${a.map(ceGpRow).join('')}</div><div class="row" style="justify-content:flex-start;margin-top:10px">${B('o','+ Add page','ceGpAdd()')}${B('ok','Save pages','ceSaveGp()')}</div>`}
function ceGpAdd(){$('gp_rows').insertAdjacentHTML('beforeend',ceGpRow({}));ceGpNum();const l=$('gp_rows').lastElementChild;if(l)l.scrollIntoView({block:'center'})}
function ceGpDel(b){const r=b.closest('.gpg');if(r){r.remove();ceGpNum()}}
function ceGpMove(b,d){const r=b.closest('.gpg'),o=d<0?r.previousElementSibling:r.nextElementSibling;if(!o)return;if(d<0)o.before(r);else o.after(r);ceGpNum()}
function ceGpRm(b){const r=b.closest('.gpg');r.dataset.img='';const i=r.querySelector('.gpi');i.style.display='none';i.removeAttribute('src')}
async function ceGpUp(inp){const f=inp.files&&inp.files[0];if(!f)return;const r=inp.closest('.gpg');
 try{const{data:{session}}=await sb.auth.getSession(),path=session.user.id+'/gp_'+Date.now()+'.png',up=await sb.storage.from('logos').upload(path,await cePng(f,900),{contentType:'image/png'});if(up.error){toast(upMsg(up.error));return}
  r.dataset.img=path;const i=r.querySelector('.gpi');i.src=ceUrl(path);i.style.display='';toast('Picture added')}catch(e){toast(e.message||'Upload failed')}}
async function ceSaveGp(){const pages=[...document.querySelectorAll('#gp_rows .gpg')].map(r=>({te:r.querySelector('.te').value.trim(),tu:r.querySelector('.tu').value.trim(),xe:r.querySelector('.xe').value.trim(),xu:r.querySelector('.xu').value.trim(),i:r.dataset.img||''})).filter(p=>p.te||p.tu||p.xe||p.xu||p.i);
 const j=JSON.stringify(pages);if(j.length>11500){toast('Too much text or too many pages');return}
 await rpc('set_guide_setting',{p_key:'guide_pages',p_val:j},'Saved('+pages.length+')')}
;

/* ----- one-tap choice of the app logo: new C-crown (default) or the classic crown ----- */
const CE_LOGOS=[['','Navy & gold logo (square)','#fff url(logo-c2.png) center/cover','Main'],['logo-t.png','Navy & gold logo (transparent, best on white)','#fff url(logo-t.png) center/82% no-repeat','Main'],['logo-b.png','Bold gold & navy logo (transparent, sharper)','#fff url(logo-b.png) center/82% no-repeat','Main'],['logo-mark.svg','Classic crown','#12204f url(logo-mark.svg) center/70% no-repeat','Main'],['logo-v1.png','Ramadan','url(logo-v1.png) center/cover','Islamic days'],['logo-v2.png','Laylat al-Qadr','url(logo-v2.png) center/cover','Islamic days'],['logo-v3.png','Eid ul-Fitr','url(logo-v3.png) center/cover','Islamic days'],['logo-v4.png','Eid ul-Adha','url(logo-v4.png) center/cover','Islamic days'],['logo-v5.png','Hajj','url(logo-v5.png) center/cover','Islamic days'],['logo-v6.png','Islamic New Year','url(logo-v6.png) center/cover','Islamic days'],['logo-v7.png','12 Rabi ul Awwal','url(logo-v7.png) center/cover','Islamic days'],['logo-v8.png','Shab-e-Meraj','url(logo-v8.png) center/cover','Islamic days'],['logo-v9.png','Shab-e-Barat','url(logo-v9.png) center/cover','Islamic days'],['logo-v10.png','Jumma Mubarak','url(logo-v10.png) center/cover','Islamic days'],['logo-v11.png','Quran','url(logo-v11.png) center/cover','Islamic days'],['logo-v12.png','Tasbih','url(logo-v12.png) center/cover','Islamic days'],['logo-v13.png','14 August','url(logo-v13.png) center/cover','Pakistan'],['logo-v14.png','23 March','url(logo-v14.png) center/cover','Pakistan'],['logo-v15.png','Quaid Day','url(logo-v15.png) center/cover','Pakistan'],['logo-v16.png','Winter','url(logo-v16.png) center/cover','Seasons'],['logo-v17.png','Summer','url(logo-v17.png) center/cover','Seasons'],['logo-v18.png','Spring','url(logo-v18.png) center/cover','Seasons'],['logo-v19.png','Autumn','url(logo-v19.png) center/cover','Seasons'],['logo-v20.png','Monsoon','url(logo-v20.png) center/cover','Seasons'],['logo-v21.png','Sunrise','url(logo-v21.png) center/cover','Seasons'],['logo-v22.png','New Year','url(logo-v22.png) center/cover','Celebration'],['logo-v23.png','Trophy','url(logo-v23.png) center/cover','Celebration'],['logo-k1.svg','Simple crown','#12204f url(logo-k1.svg) center/72% no-repeat','Crowns'],['logo-k2.svg','Royal pearl crown','#12204f url(logo-k2.svg) center/72% no-repeat','Crowns'],['logo-k3.svg','Queen tiara','#12204f url(logo-k3.svg) center/72% no-repeat','Crowns'],['logo-k4.svg','Jewel crown','#12204f url(logo-k4.svg) center/72% no-repeat','Crowns'],['logo-k5.svg','Imperial crown','#12204f url(logo-k5.svg) center/72% no-repeat','Crowns'],['logo-k6.svg','Silver crown','#12204f url(logo-k6.svg) center/72% no-repeat','Crowns']];
function ceBrandNow(){const a=['main','login','loading','admin'].map(k=>(sv('logo_'+k).text_value||'').trim());return a.every(x=>x===a[0])&&CE_LOGOS.some(l=>l[0]===a[0])?a[0]:'custom'}
function ceBrandCard(){const m=ceBrandNow();let last='',h='';
 CE_LOGOS.forEach((l,i)=>{if(l[3]!==last){last=l[3];h+=`<div class="mute" style="grid-column:1/-1;font-weight:700;margin-top:8px">${esc(last)}</div>`}
  h+=`<button aria-label="use logo ${i+1} ${esc(l[1])}" class="${m===l[0]?'g':'o'}" style="display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px 4px;border-radius:14px;font-size:11px;line-height:1.2" onclick="ceBrandSet(${i})"><span style="display:block;width:100%;aspect-ratio:1;border-radius:14px;background:${l[2]};box-shadow:0 0 0 1px rgba(128,128,128,.25)"></span><span>${m===l[0]?'✓ ':''}${esc(l[1])}</span></button>`});
 return `<div class="card"><b>App logo style</b><div class="mute hlp">Tap a logo to use it everywhere inside the app: loading screen, login page, header and the admin panel. Pick a special-day logo for Ramadan, Eid, 12 Rabi ul Awwal, 14 August or a season, then switch back later. The icon on the phone home screen after install is a fixed picture and is not changed here.</div>
 <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:12px">${h}</div>
 ${m==='custom'?'<div class="mute hlp" style="margin-top:8px">You are using your own uploaded logo in some places. Tapping a logo above replaces all of them.</div>':''}</div>`+(window.evCard?evCard():'')}
async function ceBrandSet(i){const l=CE_LOGOS[i];if(!l)return;for(const k of ['main','login','loading','admin']){const{error}=await sb.rpc('set_text_setting',{p_key:'logo_'+k,p_text:l[0]});if(error){toast(error.message);return}}if((i<2||l[3]==='Crowns')&&window.EVO&&EVO.on){EVO.on=0;try{await evPush('')}catch(e){}}try{const c=JSON.parse(localStorage.getItem('ce_ui')||'{}')||{};c.l=c.l||{};for(const k of ['main','login','loading','admin'])c.l[k]=l[0];localStorage.setItem('ce_ui',JSON.stringify(c))}catch(e){}toast(l[1]+' selected');await load()}
;
/* ==== admin-more.js ==== */
/* ===== admin-extra.js ===== */
/* CrownEarn admin extra (English only). Adds to Settings:
   1) WhatsApp + Email contact buttons for Customer Service
   2) Guide pages manager (edit, add, move, delete pages, upload pictures)
   3) Terms & Conditions editor
   Extra file: if it fails, the admin panel keeps working as before. */
(function () {
  try {
    var $x = function (id) { return document.getElementById(id); };
    var A = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
    var val = function (k) { try { return (sv(k).text_value || ''); } catch (e) { return ''; } };

    /* ---------- 1) contact buttons ---------- */
    function supBody() {
      var u = {}; try { u = ceUi(); } catch (e) { }
      var url = ''; try { url = u.sa ? ceUrl(u.sa) : ''; } catch (e) { }
      return '<div id="ce-supp">' +
        '<div class="mute hlp" dir="rtl" style="font:500 13px/1.9 \'Noto Naskh Arabic\',serif">چیٹ کے اوپر ممبر کو یہ نام اور تصویر نظر آتی ہے۔ خالی چھوڑیں تو "Customer Service" اور ڈیفالٹ تصویر دکھے گی۔</div>' +
        '<div class="row" style="justify-content:flex-start;gap:12px;margin:10px 0">' + (url ? '<img src="' + A(url) + '" alt="" style="width:64px;height:64px;border-radius:50%;object-fit:cover;border:2px solid var(--gold,#d4a017)">' : '<div style="width:64px;height:64px;border-radius:50%;background:rgba(127,127,127,.15);display:grid;place-items:center">👤</div>') +
        '<div style="flex:1;min-width:150px"><input id="s_sn" maxlength="40" value="' + A(u.sn || '') + '" placeholder="Owner Admin"></div></div>' +
        '<input id="s_sa" type="file" accept="image/*"><div class="row" style="justify-content:flex-start;margin-top:8px">' +
        B('ok', 'Save name and picture', 'supSave()') + (u.sa ? B('no', 'Remove picture', 'supSave(true)') : '') + '</div></div>';
    }
    window.supSave = async function (rm) {
      try {
        var u = ceUi(), f = $x('s_sa') && $x('s_sa').files && $x('s_sa').files[0];
        u.sn = ($x('s_sn').value || '').trim().slice(0, 40);
        if (rm) delete u.sa;
        if (f) {
          var ss = (await sb.auth.getSession()).data.session, path = ss.user.id + '/support_' + Date.now() + '.png';
          var b = await createImageBitmap(f), side = Math.min(b.width, b.height), c = document.createElement('canvas'); c.width = c.height = 256;
          c.getContext('2d').drawImage(b, (b.width - side) / 2, (b.height - side) / 2, side, side, 0, 0, 256, 256);
          var blob = await new Promise(function (r) { c.toBlob(r, 'image/png'); });
          var up = await sb.storage.from('logos').upload(path, blob, { contentType: 'image/png' });
          if (up.error) { toast(up.error.message); return; }
          u.sa = path;
        }
        var ok = await rpc('set_text_setting', { p_key: 'ui_config', p_text: JSON.stringify(u) }, 'Saved');
        if (ok !== false) { try { var cc = JSON.parse(localStorage.getItem('ce_ui') || '{}'); cc.u = u; localStorage.setItem('ce_ui', JSON.stringify(cc)); } catch (e) { } }
      } catch (e) { toast(e.message || 'Could not save'); }
    };
    function supCard() { return foldCard('sup', '🎧', 'Customer service profile', 'Name and picture members see at the top of the chat.', supBody); }
    function contactBody() {
      return '<div id="ce-contact">' +
        '<label style="margin-top:0">WhatsApp number or link shown to users (optional)</label>' +
        '<input id="s_wa" value="' + A(val('support_whatsapp')) + '" placeholder="923001234567 or https://wa.me/923001234567">' +
        '<div class="hlp mute" style="margin:6px 0">Start with the country code, for example 92 for Pakistan. Leave it empty to hide the WhatsApp button.</div>' +
        '<div style="margin-bottom:14px">' + B('ok', 'Save', "saveContact('support_whatsapp','s_wa')") + '</div>' +
        '<label>Contact email shown to users (optional)</label>' +
        '<input id="s_em" type="email" value="' + A(val('support_email')) + '" placeholder="support@example.com">' +
        '<div class="hlp mute" style="margin:6px 0">Users tap the button and their email app opens with your address. Leave it empty to hide the Email button.</div>' +
        '<div>' + B('ok', 'Save', "saveContact('support_email','s_em')") + '</div></div>';
    }
    function contactCard() { return supCard() + foldCard('contact', '📞', 'WhatsApp and email contacts', 'The WhatsApp and Email buttons members see in Help.', contactBody); }
    window.saveContact = function (k, id) {
      return rpc('set_contact_setting', { p_key: k, p_text: ($x(id).value || '').trim() }, 'Saved');
    };

    /* ---------- 2) guide pages manager ---------- */
    var GPA = null, fromOld = false, GPD = 0;
    function normPage(p) {
      p = p || {};
      return { t: String(p.t || ''), b: String(p.b || ''), tu: String(p.tu || ''), bu: String(p.bu || ''), img: String(p.img || '') };
    }
    function legacyPages() {
      function parts(t) {
        return String(t || '').split(/\n(?=# )/).map(function (x) { return x.trim(); }).filter(Boolean).map(function (p) {
          var m = p.match(/^# (.*)\n?([\s\S]*)$/);
          return m ? { t: m[1].trim(), b: m[2].trim() } : { t: '', b: p };
        });
      }
      var en = parts(val('help_guide')), ur = parts(val('help_guide_ur')), n = Math.max(en.length, ur.length), out = [];
      for (var i = 0; i < n; i++) {
        out.push(normPage({ t: (en[i] || {}).t, b: (en[i] || {}).b, tu: (ur[i] || {}).t, bu: (ur[i] || {}).b }));
      }
      if (!out.length && window.CE_GUIDE_DEF) out = window.CE_GUIDE_DEF.map(normPage);
      return out;
    }
    function initPages() {
      var raw = val('guide_pages');
      if (raw.trim()) {
        try { var a = JSON.parse(raw); if (Array.isArray(a)) { GPA = a.map(normPage); fromOld = false; return; } } catch (e) { }
      }
      GPA = legacyPages(); fromOld = true;
    }
    function imgSrc(v) {
      v = String(v || '');
      if (/^https:\/\/[^\s"'<>]+$/.test(v)) return v;
      try { return logoUrl(v); } catch (e) { return ''; }
    }
    function pageEditor(p, i) {
      var h = '<div class="card" data-gp="' + i + '" style="margin:10px 0;background:rgba(127,127,170,.08)">' +
        '<div class="row"><b>Page ' + (i + 1) + '</b><div style="display:flex;gap:6px">' +
        '<button class="o" aria-label="Move up" onclick="gpMove(' + i + ',-1)">&#8593;</button>' + '<button class="o" aria-label="Move down" onclick="gpMove(' + i + ',1)">&#8595;</button>' + B('no', 'Delete', 'gpDel(' + i + ')') + '</div></div>' +
        '<label>Title</label><input data-f="t" value="' + A(p.t) + '" placeholder="For example: How to earn">' +
        '<label>Text</label><textarea data-f="b" rows="4" style="width:100%" placeholder="Write the page text. A line starting with - becomes a bullet.">' + A(p.b) + '</textarea>';
      if (p.img) {
        h += '<div style="padding:4px;border-radius:16px;background:linear-gradient(145deg,var(--gold,#f3c969),rgba(243,201,105,.25));margin:10px 0 6px"><img src="' + A(imgSrc(p.img)) + '" alt="" style="width:100%;max-height:220px;object-fit:cover;border-radius:12px;display:block"></div>' +
          '<div>' + B('o', 'Remove picture', 'gpImgDel(' + i + ')') + '</div>';
      }
      h += '<label>' + (p.img ? 'Replace picture' : 'Picture (optional)') + '</label>' +
        '<input type="file" accept="image/*" onchange="gpUpload(' + i + ',this)">' +
        '<details style="margin-top:10px"><summary class="mute">Urdu version (optional)</summary>' +
        '<label>Title</label><input data-f="tu" dir="rtl" value="' + A(p.tu) + '">' +
        '<label>Text</label><textarea data-f="bu" dir="rtl" rows="4" style="width:100%;text-align:right">' + A(p.bu) + '</textarea></details></div>';
      return h;
    }
    function pagesCard() {
      if (GPA === null) initPages();
      return '<div class="card" id="ce-gp">' +
        '<label style="margin-top:0">Guide pages shown after login / register</label>' +
        '<div class="hlp mute" style="margin:6px 0 4px">Each page is one step of the guide. Edit any page, add a picture, move it up or down, or delete it. Delete every page and press Save to hide the guide completely.</div>' +
        (fromOld ? '<div class="hlp" style="margin:8px 0;color:#f59e0b">These are the built-in pages users see now. Change anything, add your own pages or pictures, then press Save pages. Until you save, users keep seeing these.</div>' : '') +
        GPA.map(pageEditor).join('') +
        '<div id="gp-dirty" style="display:' + (GPD ? 'block' : 'none') + ';margin-top:10px;color:#f59e0b;font-weight:700">● Unsaved changes. Press Save pages to make them live.</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">' + B('o', '+ Add page', 'gpAdd()') + B('o', 'Preview', 'gpPreview()') + B('ok', 'Save pages', 'gpSave()') + '</div>' +
        '<div style="margin-top:12px">' + B('o', 'Back to the built-in guide', 'gpReset()') + '</div></div>';
    }
    function gpRender() { var c = $x('ce-gp'); if (c) c.outerHTML = pagesCard(); }
    document.addEventListener('input', function (e) {
      try {
        var t = e.target, box = t && t.closest && t.closest('[data-gp]');
        if (!box || !t.dataset || !t.dataset.f || !GPA) return;
        var i = +box.dataset.gp;
        if (GPA[i]) { GPA[i][t.dataset.f] = t.value; GPD = 1; var u = $x('gp-dirty'); if (u) u.style.display = 'block'; }
      } catch (x) { }
    });
    window.gpAdd = function () {
      if (GPA === null) initPages();
      GPA.push(normPage({ t: 'New page' }));
      GPD = 1; gpRender();
      var cards = document.querySelectorAll('[data-gp]');
      if (cards.length) cards[cards.length - 1].scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    window.gpDel = async function (i) {
      if (!GPA || !GPA[i]) return;
      if (!await uiConfirm('Delete page ' + (i + 1) + '?', 'Press Save pages afterwards to make it live.', 'Delete', true)) return;
      GPA.splice(i, 1); GPD = 1; gpRender();
    };
    window.gpMove = function (i, d) {
      var j = i + d;
      if (!GPA || j < 0 || j >= GPA.length) return;
      var t = GPA[i]; GPA[i] = GPA[j]; GPA[j] = t; GPD = 1; gpRender();
    };
    window.gpPreview = function () {
      if (!GPA || !GPA.length) { toast('No pages to preview'); return; }
      var i = 0, w = document.createElement('div');
      w.style.cssText = 'position:fixed;inset:0;z-index:98;background:rgba(2,6,20,.9);display:flex;align-items:center;justify-content:center;padding:18px';
      function body(t) {
        var out = '', list = false;
        String(t || '').split('\n').forEach(function (l) {
          if (/^\s*-\s+/.test(l)) { if (!list) { out += '<ul style="margin:6px 0;padding-left:20px">'; list = true; } out += '<li>' + A(l.replace(/^\s*-\s+/, '')) + '</li>'; }
          else { if (list) { out += '</ul>'; list = false; } if (l.trim()) out += '<p style="margin:6px 0">' + A(l) + '</p>'; }
        });
        return out + (list ? '</ul>' : '');
      }
      function paint() {
        var p = GPA[i];
        w.innerHTML = '<div style="width:100%;max-width:380px;max-height:86vh;display:flex;flex-direction:column;background:var(--card);border:1px solid var(--gold,#f3c969);border-radius:26px;overflow:hidden"><div style="padding:14px 18px;font-weight:800">Preview (' + (i + 1) + '/' + GPA.length + ')</div><div style="flex:1;overflow:auto;padding:0 18px 12px">' +
          (p.img ? '<div style="padding:5px;border-radius:20px;background:linear-gradient(145deg,var(--gold,#f3c969),rgba(243,201,105,.25));margin-bottom:12px"><img src="' + A(imgSrc(p.img)) + '" alt="" style="width:100%;max-height:260px;object-fit:cover;border-radius:15px;display:block"></div>' : '') +
          (p.t ? '<h3 style="margin:4px 0 6px">' + A(p.t) + '</h3>' : '') + body(p.b) + '</div><div style="display:flex;gap:8px;padding:12px 18px 18px">' +
          '<button class="o" id="gpv-b" style="flex:1"' + (i ? '' : ' disabled') + '>Back</button><button class="o" id="gpv-n" style="flex:1"' + (i < GPA.length - 1 ? '' : ' disabled') + '>Next</button><button class="ok" id="gpv-x" style="flex:1">Close</button></div></div>';
        $x('gpv-b').onclick = function () { i--; paint(); }; $x('gpv-n').onclick = function () { i++; paint(); }; $x('gpv-x').onclick = function () { w.remove(); };
      }
      document.body.appendChild(w); paint();
    };
    window.gpImgDel = function (i) { if (GPA && GPA[i]) { GPA[i].img = ''; GPD = 1; gpRender(); } };
    window.gpUpload = async function (i, input) {
      try {
        var f = input.files && input.files[0];
        if (!f || !GPA || !GPA[i]) return;
        toast('Uploading picture...');
        var s = await sb.auth.getSession();
        var isPng = f.type === 'image/png';
        var path = s.data.session.user.id + '/guide_' + Date.now() + (isPng ? '.png' : '.jpg');
        var blob = isPng ? await shrinkPng(f, 1100) : await shrink(f, 1100, .85);
        var up = await sb.storage.from('logos').upload(path, blob, { contentType: isPng ? 'image/png' : 'image/jpeg' });
        if (up.error) { toast(upMsg(up.error)); return; }
        GPA[i].img = path; GPD = 1;
        toast('Picture added. Press Save pages to apply.');
        gpRender();
      } catch (e) { toast('Could not upload the picture'); }
    };
    window.gpSave = function () {
      if (!GPA) return;
      var clean = GPA.map(function (p) {
        return { t: p.t.trim(), b: p.b.trim(), tu: p.tu.trim(), bu: p.bu.trim(), img: p.img.trim() };
      }).filter(function (p) { return p.t || p.b || p.img; });
      var json = JSON.stringify(clean);
      if (json.length > 19000) { toast('The guide is too long. Shorten some pages.'); return; }
      GPA = clean.map(normPage); fromOld = false; GPD = 0;
      var du = $x('gp-dirty'); if (du) du.style.display = 'none';
      return rpc('set_guide_pages', { p_json: json }, clean.length ? 'Guide saved. Users see it now ✓' : 'Guide hidden (no pages)');
    };
    window.gpReset = async function () {
      if (!await uiConfirm('Back to the built-in guide?', 'Your own pages will be removed and users will see the built-in guide again.', 'Yes, go back', true)) return;
      GPA = null; GPD = 0;
      return rpc('set_guide_pages', { p_json: '' }, 'Built-in guide is active again');
    };

    /* ---------- 3) Terms & Conditions editor ---------- */
    var FOLD = {};
    window.ceFold = function (k) { var f = FOLD[k]; if (!f) return; var d = document.getElementById('fold-' + k); if (d) { var g = d.querySelector('.gb'); if (g) g.innerHTML = ''; d.removeAttribute('data-f'); d.open = false; try { SO[k] = false; } catch (e) {} } xmOpen(f.t, f.h()); };
    function foldCard(k, icon, title, sub, htmlFn) {
      FOLD[k] = { t: title, h: htmlFn };
      var o = (typeof SO !== 'undefined') && SO[k] === true, body = '';
      if (o) { try { body = htmlFn(); } catch (e) { body = ''; } }
      return '<details class="grp" id="fold-' + k + '"' + (o ? ' open data-f="1"' : '') + ' ontoggle="SO[\'' + k + '\']=this.open;ceFoldFill(\'' + k + '\',this)"><summary><span class="ic c1">' + icon + '</span><div><div class="sec">' + title + '</div><div class="mute hlp">' + sub + '</div></div></summary><div class="gb">' + body + '</div></details>';
    }
    window.ceFoldFill = function (k, el) {
      var f = FOLD[k]; if (!f || !el.open || el.getAttribute('data-f')) return;
      el.setAttribute('data-f', '1');
      var g = el.querySelector('.gb'); if (g) { try { g.innerHTML = f.h(); } catch (e) {} }
    };
    window.ceFoldCard = foldCard;
    function termsCard() {
      return foldCard('terms', '📜', 'Terms &amp; Conditions', 'Shown on the login screen. Open it to change the English or Urdu text.', termsBody);
    }
    function termsBody() {
      var d = window.CE_TERMS || { en: '', ur: '' };
      var en = val('terms_text') || d.en, ur = val('terms_text_ur') || d.ur;
      return '<div id="ce-terms-ed">' +
        '<label style="margin-top:0">Terms &amp; Conditions shown on the login screen (English)</label>' +
        '<textarea id="tm_en" rows="14" style="width:100%;min-height:260px">' + A(en) + '</textarea>' +
        '<div class="hlp mute" style="margin:6px 0">A line starting with # is a heading, a line starting with - is a bullet. This text is already live; change it freely.</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap">' + B('ok', 'Save', "tmSave('en')") + B('o', 'Reset to default', "tmReset('en')") + '</div>' +
        '<details style="margin-top:16px"><summary class="mute">Urdu version for users who choose Urdu (optional)</summary>' +
        '<textarea id="tm_ur" dir="rtl" rows="14" style="width:100%;min-height:260px;text-align:right;margin-top:8px">' + A(ur) + '</textarea>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">' + B('ok', 'Save', "tmSave('ur')") + B('o', 'Reset to default', "tmReset('ur')") + '</div></details></div>';
    }
    window.tmSave = function (l) {
      var t = ($x(l === 'ur' ? 'tm_ur' : 'tm_en').value || '').trim();
      return rpc('set_terms', { p_lang: l, p_text: t }, 'Saved');
    };
    window.tmReset = async function (l) {
      if (!await uiConfirm('Reset to the default text?', 'Your own wording will be replaced by the built-in Terms.', 'Reset', true)) return;
      return rpc('set_terms', { p_lang: l, p_text: '' }, 'Default text restored');
    };

    /* ---------- put everything into the Settings page ---------- */
    window.CE_CARDS = function () { try { return foldCard('gp', '📖', 'Guide pages after login', 'The step-by-step guide new members see. Open it to change pages and pictures.', pagesCard) + termsCard() + contactCard(); } catch (e) { return ''; } };
    function mount() {
      if (window.CE_HUB) return;
      /* Settings page marker: the support-hours input. The three editors are direct children of #app. */
      if (!$x('s_sh') || $x('ce-gp')) return;
      var g = $x('app') && $x('app').querySelector('.grp');
      if (!g) return;
      g.insertAdjacentHTML('beforebegin', pagesCard() + termsCard() + contactCard());
      ['g_en', 'g_ur', 'gmode'].forEach(function (id) {
        var el = $x(id), cd = el && el.closest('.card');
        if (cd && cd.style.display !== 'none') cd.style.display = 'none';
      });
    }
    var raf = 0;
    new MutationObserver(function () {
      if (raf) return;
      raf = requestAnimationFrame(function () { raf = 0; try { mount(); } catch (e) { } });
    }).observe(document.body, { childList: true, subtree: true });
  } catch (e) { try { console.warn('admin-extra', e); } catch (x) { } }
})();
;

/* ===== admin v22: full website RESET (own page, 3 steps with 5 second waits) ===== */
function notice(title,msg,okTxt,bad){return new Promise(function(res){var w=document.createElement('div');w.style.cssText='position:fixed;inset:0;z-index:99;background:rgba(2,6,20,.82);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:20px';w.innerHTML='<div role="alertdialog" aria-modal="true" style="width:100%;max-width:360px;background:var(--card);color:var(--ink);border:1px solid '+(bad?'var(--bad,#e5484d)':'var(--gold,#f3c969)')+';border-radius:22px;padding:22px 18px;text-align:center"><div style="font-size:38px;line-height:1">'+(bad?'⚠️':'✅')+'</div><b style="font-size:18px;display:block;margin:10px 0 8px">'+esc(title)+'</b><div class="mute" style="white-space:pre-wrap;text-align:left;line-height:1.6;font-size:14px">'+esc(msg)+'</div><button class="ok" style="width:100%;margin-top:16px">'+esc(okTxt||'OK')+'</button></div>';document.body.appendChild(w);w.querySelector('button').onclick=function(){w.remove();res()}})}
function holdConfirm(title,msg,okTxt,secs,word){
 return new Promise(res=>{
  const id='hc'+Date.now();const wrap=document.createElement('div');wrap.id=id;
  wrap.style.cssText='position:fixed;inset:0;z-index:95;background:rgba(40,0,8,.88);display:flex;align-items:center;justify-content:center;padding:20px';
  wrap.innerHTML='<div style="width:100%;max-width:360px;background:var(--card,#0c1530);border:2px solid #e0475b;border-radius:24px;padding:22px 18px;text-align:center;box-shadow:0 16px 46px rgba(0,0,0,.6)">'
   +'<div style="font-size:34px;line-height:1">⚠️</div><div style="font-weight:800;font-size:18px;margin:8px 0 6px;color:#e0475b">'+esc(title)+'</div>'
   +'<div style="color:var(--ink);font-size:14.5px;white-space:pre-line;line-height:1.65">'+esc(msg)+'</div>'
   +(word?'<input id="'+id+'w" autocomplete="off" autocapitalize="characters" placeholder="Type '+(typeof word==='string'?word:'RESET')+' here" style="margin-top:14px;text-align:center;font-weight:800;letter-spacing:3px">':'')
   +'<div style="display:flex;gap:10px;margin-top:18px"><button class="o" id="'+id+'c" style="flex:1">Cancel</button><button class="no" id="'+id+'o" disabled style="flex:1;opacity:.55"></button></div></div>';
  document.body.appendChild(wrap);
  const ok=document.getElementById(id+'o'),inp=document.getElementById(id+'w');let left=secs;
  const upd=()=>{const WD=typeof word==='string'?word:'RESET';const typed=!word||(inp.value||'').trim().toUpperCase()===WD;const ready=left<=0&&typed;ok.disabled=!ready;ok.style.opacity=ready?'1':'.55';
   ok.textContent=left>0?okTxt+' ('+left+')':(typed?okTxt:'Type '+WD+' first')};
  upd();const tm=setInterval(()=>{left--;upd();if(left<=0)clearInterval(tm)},1000);
  if(inp)inp.oninput=upd;
  const done=v=>{clearInterval(tm);wrap.remove();res(v)};
  document.getElementById(id+'c').onclick=()=>done(false);
  ok.onclick=()=>{if(!ok.disabled)done(true)};
 })}
let RSTC=null;
async function rstCounts(){const c={};const q=async(t,f)=>{try{let r=sb.from(t).select('id',{count:'exact',head:true});if(f)r=f(r);const{count}=await r;c[t]=count||0}catch(e){c[t]=0}};
 let me='';try{me=(await sb.auth.getSession()).data.session.user.id}catch(e){}
 await Promise.all([q('profiles',r=>r.neq('id',me)),q('deposits'),q('withdrawals'),q('messages'),q('submissions')]);RSTC=c;
 const e=$('rstc');if(e)e.innerHTML=rstCountsHtml()}
function rstCountsHtml(){const c=RSTC;if(!c)return 'Counting...';return `Users to be removed: <b>${c.profiles}</b> · Deposits: <b>${c.deposits}</b> · Withdrawals: <b>${c.withdrawals}</b> · Messages: <b>${c.messages}</b> · Proofs: <b>${c.submissions}</b>`}
function resetV(){return `<div class="row"><h1 style="color:var(--bad)">Reset website</h1>${B('o','Back',"tab='inbox';draw();scrollTo(0,0)")}</div>
<div class="card" style="border-color:var(--bad)"><b>Start the whole website again from zero</b>
<div class="mute" style="margin-top:8px"><b>Deleted for good:</b> every user except your own admin account (their logins too), and all their points, deposits, withdrawals, proofs, chats, pictures, notifications, lucky draws, activity history, user-made tasks and every closed task of yours.</div>
<div class="mute" style="margin-top:8px"><b>Kept:</b> all settings, design, logos, texts, payment accounts, announcements, your own live tasks (their done-counts go back to 0) and your admin account (its points and credit go back to 0).</div>
<div class="mute" style="margin-top:10px" id="rstc">${rstCountsHtml()}</div>
<div class="mute" style="margin-top:8px">You will be asked <b>3 times</b>. Each time the button unlocks after 5 seconds. The last step also needs the word RESET. <b>There is no undo.</b></div>
<div style="margin-top:14px">${B('no','Reset the whole website','rstStart()')}</div></div>`}
async function rstFiles(){let n=0;for(const bk of ['proofs','voice','chatmedia']){try{const b=sb.storage.from(bk),top=(await b.list('',{limit:1000})).data||[];
  for(const f of top){if(f.id){await b.remove([f.name]);n++;continue}const fs=(await b.list(f.name,{limit:1000})).data||[],ps=fs.filter(x=>x.id).map(x=>f.name+'/'+x.name);if(ps.length){await b.remove(ps);n+=ps.length}}}catch(e){}}return n}
async function rstStart(){
 if(window.RSTBUSY)return;window.RSTBUSY=1;
 try{
  if(!await holdConfirm('Step 1 of 3','Reset the whole website?\nEvery user except you and all their data will be deleted.\nSettings and design stay.','Continue',5))return;
  if(!await holdConfirm('Step 2 of 3','Are you really sure?\nThis can NOT be undone. There is no backup.','Yes, I am sure',5))return;
  if(!await holdConfirm('Final step 3 of 3','Type RESET in the box and press the red button.\nAfter this only your admin account is left.','Delete everything now',5,true))return;
  toast('Resetting... please wait');
  const{data,error}=await sb.rpc('admin_reset_all',{p_confirm:'RESET'});
  if(error){const m=error.message||String(error),miss=/could not find|schema cache|permission denied|not found|does not exist|404/i.test(m);
   await notice('Reset did NOT run',m+(miss?'\n\nThe reset function is not installed in your Supabase yet.\nOpen Supabase > SQL Editor, paste the whole latest security_fixes.sql, press Run, then try the reset again.':''),'OK',true);return}
  let files=0;try{files=await rstFiles()}catch(e){}
  let left='?';try{const r=await sb.from('profiles').select('id',{count:'exact',head:true});if(!r.error&&r.count!=null)left=r.count}catch(e){}
  RSTC=null;tab='inbox';try{await load()}catch(e){}scrollTo(0,0);
  const d=data||{};
  await notice('Website reset done ✓','Users removed: '+(d.users_removed||0)+'\nDeposits removed: '+(d.deposits||0)+'\nWithdrawals removed: '+(d.withdrawals||0)+'\nMessages removed: '+(d.messages||0)+(files?'\nFiles removed: '+files:'')+'\n\nAccounts left now: '+left,'OK')
 }finally{window.RSTBUSY=0}}
{const _dR=draw;draw=function(){const mine=tab==='reset';if(mine)tab='inbox';_dR.apply(this,arguments);
  if(mine){tab='reset';$('app').innerHTML=resetV();const n=$('nav');if(n)n.querySelectorAll('button.on').forEach(b=>b.classList.remove('on'));rstCounts()}}}

/* ===== admin v22: help (i): Urdu usage for EVERY button, only while the (i) switch is on ===== */
Object.assign(CE_HELP,{
 'add':'صارف کے اکاؤنٹ میں پوائنٹس یا کریڈٹ جمع کرنے کا موڈ چنیں۔',
 'deduct now':'لکھے ہوئے پوائنٹس یا کریڈٹ صارف کے اکاؤنٹ سے کاٹ لیں۔ وجہ لکھنا ضروری ہے۔',
 'deduct':'صارف کے اکاؤنٹ سے پوائنٹس یا کریڈٹ کاٹنے کا موڈ چنیں۔ بس سادہ نمبر لکھیں، مائنس کا نشان نہیں چاہیے۔',
 'details':'اس صارف کا حساب، ڈپازٹ، ودڈرا اور پوائنٹس بدلنے کا خانہ کھولیں۔',
 'hide':'اس صارف کی تفصیل بند کریں۔',
 'entries':'اس ڈرا میں شامل ہونے والے لوگ دیکھیں۔',
 'hide entries':'ڈرا کے شرکاء کی فہرست بند کریں۔',
 'shown':'یہ ادائیگی لاگ اِن صفحے پر سب کو دکھائی جا رہی ہے۔ دبائیں تو چھپ جائے گی۔',
 'hidden':'یہ ادائیگی لاگ اِن صفحے پر چھپی ہوئی ہے۔ دبائیں تو سب کو دکھائی دے گی۔',
 'refresh':'تازہ ترین ڈیٹا دوبارہ لوڈ کرتا ہے۔',
 'back to app':'ایڈمن پینل بند کر کے اصل ایپ پر واپس جائیں۔',
 'go back to the old text guide':'نئے صفحوں والی ہدایات ہٹا کر پرانی سادہ تحریر والی ہدایات دوبارہ چلائیں۔',
 'reset to default':'یہ متن مٹا کر اصل ڈیفالٹ متن واپس لائیں۔',
 'reset the whole website':'پوری ویب سائٹ شروع سے کریں۔ آپ کے اکاؤنٹ کے سوا تمام صارف اور ان کا سارا ڈیٹا مٹ جاتا ہے۔ سیٹنگز رہتی ہیں۔ تین بار تصدیق مانگی جائے گی اور واپسی نہیں۔',
 'create draw':'نیا لکی ڈرا شروع کریں۔',
 'show':'یہ ادائیگی لاگ اِن صفحے پر سب کو دکھائیں (زیادہ سے زیادہ 8)۔',
 'remove':'ہٹائیں: لوگو ہو تو اصل ڈیزائن واپس آ جاتا ہے، اور ادائیگی ہو تو وہ لاگ اِن صفحے سے ہٹ جاتی ہے۔',
 'hide':'اس حصے کو بند کریں یا چھپائیں۔'
});
{const k=Object.keys(CE_HELP).sort((a,b)=>b.length-a.length);CE_HELP_KEYS.length=0;k.forEach(x=>CE_HELP_KEYS.push(x))}
const CE_TABHELP={inbox:'ان باکس: یہاں ڈپازٹ، ودڈرا، ٹاسک اور ثبوت منظوری کے لیے آتے ہیں۔ سب سے اوپر ویب سائٹ کا حساب (ڈیش بورڈ) ہے۔',
 tasks:'ٹاسک: نیا ٹاسک شائع کریں اور پرانے ٹاسک بند کریں۔',users:'یوزرز: صارف ڈھونڈیں، ان کا حساب دیکھیں، پوائنٹس جمع یا کم کریں، بلاک کریں۔',
 msgs:'میسجز: صارفین کے ساتھ چیٹ۔',settings:'سیٹنگز: پوائنٹ کی قیمت، ودڈرا، لوگو، ڈیزائن، ہدایات اور دوسرے اختیارات۔',
 draws:'ڈرا: لکی ڈرا بنائیں، شرکاء دیکھیں اور فاتح چنیں۔',reset:'ری سیٹ: پوری ویب سائٹ شروع سے کرنے کا خطرناک صفحہ۔ احتیاط کریں۔'};
{const _h=ceHelp;ceHelp=function(){_h.apply(this,arguments);try{const on=localStorage.getItem('adm_help')==='1',old=document.querySelector('.uh.ban');
  if(!on){if(old)old.remove();return}
  const app=document.getElementById('app');if(!app)return;
  const t=(CE_TABHELP[tab]||'')+' نیچے کی پٹی کے بٹن: ان باکس، ٹاسک، یوزرز، میسجز، سیٹنگز، ڈرا۔ ویب سائٹ ری سیٹ کا بٹن سیٹنگز کے سب سے نیچے ہے۔ ہر بٹن کے نیچے اس کا استعمال اردو میں لکھا ہے۔ ℹ️ دوبارہ دبائیں تو اردو ہٹ جائے گی۔';
  if(old){if(old.textContent!==t)old.textContent=t;return}
  const d=document.createElement('div');d.className='uh ban';d.dir='rtl';d.textContent=t;d.style.cssText='background:var(--soft);border-radius:14px;padding:10px 12px;margin:8px 0';app.insertBefore(d,app.firstChild)}catch(e){}}}
{const hb=document.getElementById('uhb');if(hb){hb.setAttribute('aria-label','Help');hb.title='Help'}ceHelpBtn()}
;
/* ==== admin-team.js ==== */
/* ===== Instant tap feedback: the pressed button pulses at once until its (async) action finishes; no double taps ===== */
(function(){
 var CUR=null,SKIP={uiConfirm:1,toast:1,closeW:1,sheet:1};
 document.addEventListener('click',function(e){var t=e.target;CUR=(t&&t.closest)?t.closest('button,a.b,a.g,[role="button"]'):null;setTimeout(function(){CUR=null},0)},true);
 function wrapName(n){
  if(SKIP[n])return;var f=window[n];
  if(typeof f!=='function'||f.__tapfx||!f.constructor||f.constructor.name!=='AsyncFunction')return;
  var w=function(){
   var b=CUR;if(b&&!b.isConnected)b=null;
   if(b){b.__nw=(b.__nw||0)+1;b.classList.add('ce-wait');b.setAttribute('aria-busy','true')}
   var done=function(){if(b){b.__nw=Math.max(0,(b.__nw||1)-1);if(!b.__nw){b.classList.remove('ce-wait');b.removeAttribute('aria-busy')}}};
   var r;try{r=f.apply(this,arguments)}catch(x){done();throw x}
   if(r&&typeof r.then==='function')r.then(done,done);else done();
   return r};
  w.__tapfx=1;try{Object.defineProperty(w,'name',{value:n})}catch(e){}
  try{window[n]=w}catch(e){}
 }
 function scan(){
  document.querySelectorAll('[onclick]:not([data-tfx])').forEach(function(el){
   el.setAttribute('data-tfx','1');
   var s=el.getAttribute('onclick')||'',re=/([A-Za-z_$][\w$]*)\s*\(/g,m;
   while((m=re.exec(s)))wrapName(m[1])})}
 var raf=0;
 try{new MutationObserver(function(){if(raf)return;raf=requestAnimationFrame(function(){raf=0;try{scan()}catch(e){}})}).observe(document.body||document.documentElement,{childList:true,subtree:true})}catch(e){}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',scan);else scan();
})();

/* ===== Team: owner / manager / viewer (YouTube-style roles) ===== */
var TEAM=null,TEAMDRAFT={email:'',role:'manager'};
function teamLoad(){return sb.rpc('staff_list').then(r=>{if(r.error){TEAM={staff:[],invites:[],err:r.error.message}}else TEAM=r.data||{staff:[],invites:[]};teamPaint()})}
function teamPaint(){const c=document.getElementById('teamc');if(!c)return;const d=teamDraftRead();c.innerHTML=teamHtml();const e=document.getElementById('tm_email'),r=document.getElementById('tm_role');if(e)e.value=d.email;if(r)r.value=d.role;if(typeof ceHelp==='function')ceHelp()}
function teamDraftRead(){const e=document.getElementById('tm_email'),r=document.getElementById('tm_role');if(e)TEAMDRAFT.email=e.value;if(r)TEAMDRAFT.role=r.value;return TEAMDRAFT}
function teamHtml(){
 const t=TEAM,mem=(t&&t.staff)||[],all=(t&&t.invites)||[],pend=all.filter(i=>i.status==='pending'),dec=all.filter(i=>i.status==='declined');
 let h='<b>👥 Team</b><div class="mute" style="margin:4px 0 10px">Invite a Gmail as Owner, Manager or Viewer. You can have as many owners as you like. The person sees Accept or Decline inside the app when they log in with that Gmail.</div>';
 h+='<div class="mute" style="margin-bottom:10px"><b>Owner:</b> full control, the same as you (settings, points, reset, other owners). Only invite people you fully trust. <b>Manager:</b> approves deposits, withdrawals and proofs, replies to chats, blocks users, closes tasks. <b>Viewer:</b> only looks, changes nothing. Settings, points, new tasks, draws and reset stay with you.</div>';
 if(!t)h+='<div class="mute">Loading…</div>';
 else if(t.err)h+='<div class="mute">Team could not load: '+esc(t.err)+'. Run the latest security_fixes.sql in Supabase first.</div>';
 else{
  h+=mem.map(m=>m.role==='owner'?`<div class="row" style="margin-top:8px"><div><b>${esc(m.name||'')}</b> <span class="tag" style="background:#fff3c4;color:#8a5a00">👑 owner</span>${m.me?' <span class="tag">you</span>':''}<div class="mute">${esc(m.email||'')}</div></div><div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">${m.me?'':B('no','Remove owner',`teamDemote('${m.id}')`)}</div></div>`:`<div class="row" style="margin-top:8px"><div><b>${esc(m.name||'')}</b> <span class="tag">${esc(m.role)}</span><div class="mute">${esc(m.email||'')}</div></div><div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">${m.role==='manager'?B('o','Make viewer',`teamRole('${m.id}','viewer')`):B('o','Make manager',`teamRole('${m.id}','manager')`)}${B('no','Remove member',`teamRemove('${m.id}')`)}</div></div>`).join('');
  h+=pend.map(i=>`<div class="row" style="margin-top:8px"><div><b>${esc(i.email)}</b> <span class="tag">${esc(i.role)}</span><div class="mute">Waiting for Accept</div></div>${B('no','Revoke',`teamRevoke(${+i.id})`)}</div>`).join('');
  h+=dec.slice(0,3).map(i=>`<div class="row mute" style="margin-top:8px"><span>${esc(i.email)} declined (${esc(i.role)})</span></div>`).join('');
  if(!mem.length&&!pend.length)h+='<div class="mute" style="margin-top:6px">No team members yet.</div>'}
 h+='<label>Gmail to invite</label><input id="tm_email" type="email" inputmode="email" autocomplete="off" placeholder="name@gmail.com" oninput="teamDraftRead()"><label>Role</label><select id="tm_role" onchange="teamDraftRead()"><option value="owner">Owner (full control)</option><option value="manager">Manager</option><option value="viewer">Viewer (view only)</option></select><div style="margin-top:10px">'+B('ok','Send invite','teamInvite()')+'</div>';
 return h}
function teamCard(){const app=document.getElementById('app');if(!app||document.getElementById('teamc'))return;const c=document.createElement('div');c.className='card';c.id='teamc';c.innerHTML=teamHtml();const h=app.querySelector('h1');if(h)h.insertAdjacentElement('afterend',c);else app.insertBefore(c,app.firstChild);
 const e=document.getElementById('tm_email'),r=document.getElementById('tm_role');if(e)e.value=TEAMDRAFT.email;if(r)r.value=TEAMDRAFT.role;if(!TEAM)teamLoad()}
async function teamInvite(){const d=teamDraftRead(),em=(d.email||'').trim().toLowerCase();
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){toast('Enter a valid Gmail');return}
 if(!await uiConfirm('Send this invite?',em+'\nRole: '+(d.role==='owner'?'OWNER (full control, same as you)':d.role==='manager'?'Manager':'Viewer (view only)')+'\n\nThe person must log in to the app with this exact Gmail and press Accept.','Send invite'))return;
 const k='staff_invite'+em;if(RBUSY[k])return;RBUSY[k]=1;
 try{const{error}=await sb.rpc('staff_invite',{p_email:em,p_role:d.role});if(error){toast(error.message);return}TEAMDRAFT.email='';toast('Invite sent');await teamLoad()}finally{delete RBUSY[k]}}
async function teamRole(id,role){if(!await uiConfirm('Change role?','New role: '+(role==='manager'?'Manager':'Viewer (view only)'),'Change'))return;
 const{error}=await sb.rpc('staff_set_role',{p_user:id,p_role:role});if(error){toast(error.message);return}toast('Role changed');await teamLoad()}
async function teamDemote(id){if(!await uiConfirm('Remove this owner?','They lose all owner access at once. They stay a normal member.','Remove owner',true))return;
 const{error}=await sb.rpc('staff_demote_owner',{p_user:id});if(error){toast(error.message);return}toast('Owner removed');await teamLoad()}
async function teamRemove(id){if(!await uiConfirm('Remove from team?','This person loses all access to the admin panel at once.','Remove',true))return;
 const{error}=await sb.rpc('staff_remove',{p_user:id});if(error){toast(error.message);return}toast('Removed');await teamLoad()}
async function teamRevoke(id){if(!await uiConfirm('Cancel this invite?','The person will no longer see it.','Cancel invite',true))return;
 const{error}=await sb.rpc('staff_revoke',{p_id:id});if(error){toast(error.message);return}toast('Invite cancelled');await teamLoad()}
function teamUI(){
 const r=window.ROLE;if(!r)return;const app=document.getElementById('app');if(!app)return;
 if(r!=='owner'){
  const nav=document.getElementById('nav');if(nav)nav.querySelectorAll('button').forEach(b=>{if(/tab='(settings|reset)'/.test(b.getAttribute('onclick')||''))b.remove()});
  const rs=document.getElementById('rsb');if(rs)rs.remove();
  ['tt','dt','adj_p'].forEach(id=>{const e=document.getElementById(id),c=e&&e.closest('.card');if(c)c.remove()});
  app.querySelectorAll('button').forEach(b=>{if(/clearChat|cancelDraw/.test(b.getAttribute('onclick')||''))b.remove()});
  const sub=document.querySelector('.ah .as');if(sub&&!sub.dataset.rl){sub.dataset.rl=1;sub.textContent='Control room · '+(r==='manager'?'Manager':'Viewer')}
  const h=document.querySelector('.ah');if(h&&!document.getElementById('lgo'))h.insertAdjacentHTML('beforeend','<button id="lgo" class="o" aria-label="Log out" style="padding:6px 12px;font-size:13px" onclick="sb.auth.signOut().then(()=>location.href=\'index.html\')">Log out</button>');
  if(r==='viewer'&&!document.getElementById('vwb'))app.insertAdjacentHTML('afterbegin','<div id="vwb" class="card" style="padding:10px 12px;margin:0 0 10px"><b>👁 View only</b><div class="mute">You can look at everything here but cannot change anything.</div></div>')}
 else if(tab==='settings'){if(!window.CE_HUB)teamCard();const shx=window.CE_SH?CE_SH():'';if(window.CE_HUB&&shx!==''&&shx!=='safe'){const z=document.getElementById('rstz');if(z)z.remove()}else if(!document.getElementById('rstz'))app.insertAdjacentHTML('beforeend','<div class="card" id="rstz" style="border-color:var(--bad)"><b>⚠ Danger zone</b><div class="mute" style="margin:4px 0 10px">Wipe every user and all their data and start the website from zero. Only your owner account and your settings stay.</div><button class="no" onclick="tab=\'reset\';draw();scrollTo(0,0)">⚠ Reset the whole website</button></div>')}}
{const _dT=draw;draw=function(){const r=window.ROLE;if(r&&r!=='owner'&&(tab==='settings'||tab==='reset'))tab='inbox';_dT.apply(this,arguments);try{teamUI()}catch(e){}}}
/* viewer: any button that would change something just says "view only" (the server refuses too) */
document.addEventListener('click',function(e){if(window.ROLE!=='viewer')return;const b=e.target&&e.target.closest&&e.target.closest('#app button,#app a.b');if(!b)return;const o=b.getAttribute('onclick')||'';
 if(/rpc\(|payDlg|blk\(|pub|save|clearChat|ce(Save|Set|Up|Gp|Add|Reset)|cleanNow|createDraw|closeDraw|cancelDraw|pickW|rstStart|applyAdj|setAdj|Chat\.(send|act|pick)|review|team[A-Z]|markPaid|hide|show/.test(o)&&!/showEntries|openU|openT/.test(o)){e.preventDefault();e.stopImmediatePropagation();toast('View only: this role cannot change anything')}},true);
{const st=document.createElement('style');st.textContent='body.role-viewer #chb{display:none!important}';document.head.appendChild(st)}

Object.assign(CE_HELP,{
 'send invite':'اس جی میل کو دعوت بھیجیں۔ وہ شخص ایپ میں اسی جی میل سے لاگ اِن کرے گا تو اسے قبول یا رد کرنے کا آپشن ملے گا۔',
 'make viewer':'اس ممبر کو صرف دیکھنے والا بنا دیں۔ وہ کچھ بدل نہیں سکے گا۔',
 'make manager':'اس ممبر کو مینیجر بنا دیں۔ وہ ڈپازٹ، ودڈرا اور ثبوت منظور کر سکے گا اور چیٹ کا جواب دے سکے گا۔',
 'remove member':'اس ممبر کی ایڈمن پینل تک رسائی فوراً ختم کر دیں۔',
 'revoke':'بھیجی ہوئی دعوت واپس لے لیں۔',
 'log out':'اس اکاؤنٹ سے باہر نکلیں۔'});
['send invite','make viewer','make manager','remove member','revoke','log out'].forEach(k=>{if(CE_HELP_KEYS.indexOf(k)<0)CE_HELP_KEYS.push(k)});CE_HELP_KEYS.sort((a,b)=>b.length-a.length);
CE_TABHELP.settings+=' ٹیم: یہاں سے جی میل پر مینیجر یا ویور کی دعوت بھیجیں۔';


/* ===== Inbox hub: tiles with counts; each tile opens its own page ===== */
var IBX='';
const IBX_DEF=[['dep','📥','Deposits','Money users sent you'],['wd','📤','Withdrawals','Users asking to be paid'],['rev','🧩','Tasks to review','Tasks users want published'],['proof','🧾','Proofs','Proofs for your own tasks'],['disp','⚖️','Rejected by owners','Check a task owner\'s rejection']];
function ibx(k){IBX=k;draw();scrollTo(0,0)}
function ibxView(html){
 try{
  const parts=html.split('<h2>'),head=parts[0],secs=parts.slice(1);
  if(secs.length!==5)return html;
  const body=secs.map(x=>x.slice(x.indexOf('</h2>')+5)),cnt=secs.map(x=>{const m=/\((\d+)\)/.exec(x.slice(0,x.indexOf('</h2>')));return m?+m[1]:0});
  const i=IBX_DEF.findIndex(d=>d[0]===IBX);
  if(i>=0){const d=IBX_DEF[i];
   return `<div class="row" style="margin-top:6px"><button class="o" onclick="ibx('')">← Back</button>${B('o','Refresh','load()')}</div><h1 style="margin:10px 0 4px">${d[1]} ${d[2]} (${cnt[i]})</h1>`+(cnt[i]?body[i]:`<div class="card" style="text-align:center;padding:26px 14px"><div style="font-size:34px">✅</div><b>All clear</b><div class="mute">Nothing is waiting here.</div></div>`)}
  const tot=cnt.reduce((a,b)=>a+b,0);
  return head+`<div class="ibx">${IBX_DEF.map((d,k)=>`<button class="ibt${cnt[k]?' has':''}" onclick="ibx('${d[0]}')"><span class="ic">${d[1]}</span> <b>${d[2]}</b> <i class="cn">${cnt[k]}</i> <span class="mute">${cnt[k]?'Tap to review':'All clear ✓'}</span></button>`).join('')}</div>`+(tot?'':'<div class="mute" style="text-align:center;margin:4px 0 12px">Nothing is waiting for you right now. 🎉</div>')
 }catch(e){return html}}
{const _dI=draw;draw=function(){if(tab!=='inbox')IBX='';_dI.apply(this,arguments)}}
{const st=document.createElement('style');st.textContent='.ibx{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:10px 0 14px}.ibt{position:relative;display:flex!important;flex-direction:column;align-items:flex-start;gap:3px;padding:16px 14px!important;min-height:112px;border-radius:18px!important;border:1px solid var(--line)!important;background:var(--card)!important;color:var(--ink)!important;text-align:left;font:inherit;box-shadow:none!important;transition:transform .12s}.ibt:active{transform:scale(.97)}.ibt .ic{font-size:28px;line-height:1}.ibt b{font-size:15px;margin-top:6px}.ibt .mute{font-size:12px}.ibt .cn{position:absolute;top:12px;right:12px;min-width:28px;height:28px;padding:0 8px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:var(--soft);color:var(--ink);font-style:normal;font-weight:800;font-size:14px}.ibt.has{border-color:var(--gold,#f3c969)!important}.ibt.has .cn{background:var(--bad,#e5484d);color:#fff}.ibt:last-child:nth-child(odd){grid-column:1/-1;flex-direction:row;flex-wrap:wrap;align-items:center;column-gap:14px;min-height:0;padding:14px 56px 14px 16px!important;background:linear-gradient(135deg,color-mix(in srgb,var(--gold,#f3c969) 14%,var(--card)),var(--card))!important}.ibt:last-child:nth-child(odd) .ic{font-size:30px}.ibt:last-child:nth-child(odd) b{margin:0;flex:1 1 auto}.ibt:last-child:nth-child(odd) .mute{flex:1 0 100%;padding-inline-start:44px;margin-top:-2px}.ibt:last-child:nth-child(odd) .cn{top:50%;transform:translateY(-50%)}';document.head.appendChild(st)}
Object.assign(CE_HELP,{
 'deposits':'ڈپازٹ کا صفحہ کھولیں۔ یہاں صارفین کے بھیجے ہوئے پیسے منظور یا مسترد کریں۔',
 'withdrawals':'ودڈرا کا صفحہ کھولیں۔ یہاں صارفین کی رقم نکلوانے کی درخواستیں ہیں۔',
 'tasks to review':'صارفوں کے بنائے ہوئے ٹاسک کا صفحہ کھولیں۔ منظور ہونے پر ٹاسک سب کو نظر آتا ہے۔',
 'proofs':'آپ کے اپنے ٹاسک کے ثبوتوں کا صفحہ کھولیں۔ منظوری پر صارف کو پوائنٹس ملتے ہیں۔',
 '← back':'اس صفحے سے واپس ان باکس کے بٹنوں پر جائیں۔'});
['deposits','withdrawals','tasks to review','proofs','← back'].forEach(k=>{if(CE_HELP_KEYS.indexOf(k)<0)CE_HELP_KEYS.push(k)});CE_HELP_KEYS.sort((a,b)=>b.length-a.length);
CE_TABHELP.inbox='ان باکس: سب سے اوپر ویب سائٹ کا حساب (ڈیش بورڈ)، اس کے نیچے ڈپازٹ، ودڈرا، ٹاسک اور ثبوت کے بٹن جن پر ہندسہ بتاتا ہے کتنے کام باقی ہیں۔ بٹن دبائیں تو الگ صفحہ کھلتا ہے۔';

/* ===== guide-default.js: built-in guide pages (English + Urdu). The admin can edit, add, delete and add pictures. ===== */
window.CE_GUIDE_DEF=[
 {t:'Welcome to CrownEarn 👑',b:'Complete simple tasks, collect points and withdraw your earnings to JazzCash or Easypaisa.\nThis short guide shows you how everything works. It takes one minute.',tu:'کراؤن ارن میں خوش آمدید 👑',bu:'آسان ٹاسک مکمل کریں، پوائنٹس جمع کریں اور اپنی کمائی جاز کیش یا ایزی پیسہ میں نکلوائیں۔\nیہ مختصر گائیڈ بتاتی ہے کہ سب کچھ کیسے چلتا ہے۔ اس میں صرف ایک منٹ لگتا ہے۔'},
 {t:'1. Do tasks ✅',b:'- Open the Tasks tab and pick a task.\n- Follow the steps exactly as written.\n- Send your proof, for example a screenshot.\n- When your proof is approved, the points are added to your wallet.',tu:'1. ٹاسک کریں ✅',bu:'- ٹاسک والا ٹیب کھولیں اور کوئی ٹاسک چنیں۔\n- جو مراحل لکھے ہیں بالکل ویسے کریں۔\n- اپنا ثبوت بھیجیں، مثلاً اسکرین شاٹ۔\n- ثبوت منظور ہوتے ہی پوائنٹس آپ کے والیٹ میں آ جاتے ہیں۔'},
 {t:'2. Daily bonus 🎁',b:'Open the app every day and claim your daily bonus.\nKeep your streak going to earn more.',tu:'2. روزانہ بونس 🎁',bu:'ہر روز ایپ کھولیں اور اپنا روزانہ بونس لیں۔\nلگاتار آتے رہیں گے تو زیادہ ملے گا۔'},
 {t:'3. Invite friends 🤝',b:'Share your referral code from the Refer tab.\nYou earn a bonus when your friend joins with your code. The exact reward is shown in the Refer tab.',tu:'3. دوستوں کو بلائیں 🤝',bu:'ریفر والے ٹیب سے اپنا ریفرل کوڈ شیئر کریں۔\nآپ کا دوست آپ کے کوڈ سے شامل ہو تو آپ کو بونس ملتا ہے۔ اصل انعام ریفر والے ٹیب میں لکھا ہوتا ہے۔'},
 {t:'4. Lucky draw 🎟️',b:'Join a lucky draw from the Draw tab.\nWhen the draw closes, a winner is picked and gets a notification.',tu:'4. لکی ڈرا 🎟️',bu:'ڈرا والے ٹیب سے کسی لکی ڈرا میں شامل ہوں۔\nڈرا بند ہونے پر ایک فاتح چنا جاتا ہے اور اسے نوٹیفکیشن ملتی ہے۔'},
 {t:'5. Wallet and withdrawals 💳',b:'- Your points are worth the PKR amount shown at the top of the Withdraw screen.\n- Open Wallet, press Withdraw, choose the amount and JazzCash or Easypaisa.\n- Check the summary, then confirm.\n- Our team reviews every request. The expected time is shown on the screen.',tu:'5. والیٹ اور رقم نکلوانا 💳',bu:'- آپ کے پوائنٹس کی رقم ودڈرا اسکرین کے اوپر لکھی ہوتی ہے۔\n- والیٹ کھولیں، ودڈرا دبائیں، رقم اور جاز کیش یا ایزی پیسہ چنیں۔\n- خلاصہ دیکھیں، پھر تصدیق کریں۔\n- ہماری ٹیم ہر درخواست جانچتی ہے۔ متوقع وقت اسکرین پر لکھا ہوتا ہے۔'},
 {t:'6. Stay safe 🔒',b:'- Never share your password or any code you receive.\n- Use one account per person.\n- Fake or copied proofs lead to a ban.\n- Need help? Tap the customer service button in the app.',tu:'6. محفوظ رہیں 🔒',bu:'- اپنا پاس ورڈ یا موصول ہونے والا کوئی کوڈ کسی کو نہ بتائیں۔\n- ہر شخص کا صرف ایک اکاؤنٹ ہو۔\n- جعلی یا نقل شدہ ثبوت پر اکاؤنٹ بند ہو سکتا ہے۔\n- مدد چاہیے؟ ایپ میں کسٹمر سروس کا بٹن دبائیں۔'}
];

/* ===== admin v24: header nav (App / Log out), role badge, Settings hub ===== */
var SSEC='';
const SS_DEF=[['team','👥','Team','Managers and viewers'],['guide','📖','Guide pages','What users see after login'],['terms','📜','Terms &amp; Conditions','Rules users accept'],['contact','💬','Support contacts','WhatsApp and email']];
{const st=document.createElement('style');st.textContent=
'.ah{flex-wrap:wrap}#hnav{display:flex;gap:6px;margin-inline-start:auto;align-items:center}#hnav button{padding:6px 11px;font-size:13px;white-space:nowrap}#hnav #uhb{margin:0}'
+'.rb{display:inline-block;margin-inline-start:6px;padding:1px 9px;border-radius:99px;font-size:11px;font-weight:800;background:linear-gradient(135deg,var(--gold),var(--gd));color:#2b1c00;vertical-align:middle}.rb.m{background:linear-gradient(135deg,#6a4cf5,#4b33c4);color:#fff}.rb.v{background:var(--soft);color:var(--ink);border:1px solid var(--line)}'
+'.ssg{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}.sst{display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:start;padding:14px;border-radius:20px;background:var(--card);border:2px solid var(--line);color:var(--ink);box-shadow:0 6px 18px rgba(0,0,0,.12)}.sst .i{font-size:24px}.sst b{font-size:15px}.sst span.m{font-size:12px;color:var(--mute)}'
+'.ssb{display:flex;align-items:center;gap:10px;margin:10px 0}'
+'#app:not([data-ss])>#teamc,#app:not([data-ss])>#ce-gp,#app:not([data-ss])>#ce-terms-ed,#app:not([data-ss])>#ce-contact{display:none!important}'
+['team:#teamc','guide:#ce-gp','terms:#ce-terms-ed','contact:#ce-contact'].map(x=>{const[k,i]=x.split(':');return '#app[data-ss="'+k+'"]>:not(h1):not(#ssb):not('+i+'){display:none!important}'}).join('');
document.head.appendChild(st)}
function ssOpen(k){SSEC=k;ssApply();scrollTo(0,0)}
function ssApply(){const app=document.getElementById('app');if(!app)return;
 if(window.CE_HUB||tab!=='settings'||(window.ROLE&&window.ROLE!=='owner')){delete app.dataset.ss;['sshub','ssb'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});return}
 const h=app.querySelector('h1');if(!h)return;['sshub','ssb'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});
 if(SSEC){app.dataset.ss=SSEC;const d=SS_DEF.find(x=>x[0]===SSEC)||SS_DEF[0];h.insertAdjacentHTML('afterend','<div id="ssb" class="ssb"><button class="o" onclick="ssOpen(\'\')">← Settings</button><b>'+d[1]+' '+d[2]+'</b></div>')}
 else{delete app.dataset.ss;h.insertAdjacentHTML('afterend','<div id="sshub" class="ssg">'+SS_DEF.map(d=>'<button class="sst" aria-label="'+d[2].replace(/&amp;/g,'&')+'" onclick="ssOpen(\''+d[0]+'\')"><span class="i">'+d[1]+'</span><b>'+d[2]+'</b><span class="m">'+d[3]+'</span></button>').join('')+'</div>')}}
function hdrNav(){const h=document.querySelector('.ah');if(!h)return;let n=document.getElementById('hnav');
 if(!n){n=document.createElement('div');n.id='hnav';h.appendChild(n)}
 const u=document.getElementById('uhb');if(u&&u.parentNode!==n)n.appendChild(u);
 const old=document.getElementById('lgo');if(old)old.remove();
 {const o=document.getElementById('happ');if(o)o.remove()}
 if(!document.getElementById('hout'))n.insertAdjacentHTML('beforeend','<button id="hout" class="o" aria-label="Log out" onclick="sb.auth.signOut().then(()=>location.href=\'index.html\')">Log out</button>');
 const r=window.ROLE,sub=document.querySelector('.ah .as');
 if(r&&sub&&!sub.querySelector('.rb')){if(r!=='owner')sub.textContent='Control room';sub.insertAdjacentHTML('beforeend','<span class="rb '+(r==='manager'?'m':r==='viewer'?'v':'')+'">'+(r==='owner'?'👑 Owner':r==='manager'?'🛡 Manager':'👁 Viewer')+'</span>')}}
{const _d24=draw;draw=function(){if(tab!=='settings')SSEC='';_d24.apply(this,arguments);try{hdrNav();ssApply();const a=document.getElementById('app');if(a){[...a.querySelectorAll('.card')].forEach(c=>{if(c.querySelector(':scope>button[onclick*="signOut"]')&&c.querySelector('a[href="index.html"]'))c.remove()})}}catch(e){}}}
Object.assign(CE_HELP,{'← app':'ایپ پر واپس جائیں۔ آپ لاگ اِن ہی رہتے ہیں۔','log out':'ایڈمن پینل سے لاگ آؤٹ ہوں۔','team':'ٹیم کا صفحہ: مینیجر یا ویور کو دعوت بھیجیں، ان کا درجہ بدلیں یا انہیں ہٹائیں۔','guide pages':'لاگ اِن کے بعد صارفین کو دکھائی جانے والی گائیڈ کے صفحے بدلیں، نئے صفحے اور تصویر جوڑیں۔','terms & conditions':'رجسٹریشن پر صارفین جو شرائط مانتے ہیں ان کا متن بدلیں۔','support contacts':'کسٹمر سروس کے لیے وٹس ایپ نمبر اور ای میل بدلیں۔','← settings':'سیٹنگز کے بٹنوں پر واپس جائیں۔'});
['← app','log out','team','guide pages','terms & conditions','support contacts','← settings'].forEach(k=>{if(CE_HELP_KEYS.indexOf(k)<0)CE_HELP_KEYS.push(k)});CE_HELP_KEYS.sort((a,b)=>b.length-a.length);
;
/* ==== admin-extras.js ==== */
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
;
/* ==== admin-more2.js ==== */
/* ===== admin-more2.js: "Safety and tools" group in Settings: maintenance switch, levels and bonus, privacy text, FAQ editor,
   backup download, users export, offer log, error list and fraud flags. ===== */
(function(){
 var h=function(s){return esc(s==null?'':s)};
 var money=function(n){return Number(n||0).toLocaleString('en-US',{maximumFractionDigits:2})};
 var when=function(s){try{return new Date(s).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}catch(e){return ''}};
 Object.assign(NUM,{
  onboard_bonus:'Bonus points for finishing the new-user checklist (0 = no bonus)'});


 /* ----- levels editor: any number of levels (2 to 12), points for each, optional names ----- */
 var LVD=null;
 function lvlRead(){
  var r=sv('lvl_list'),a=null;
  try{if(r.text_value){a=JSON.parse(r.text_value)}}catch(e){}
  if(!Array.isArray(a)||a.length<2)a=[{p:0,n:''},{p:Number(sv('lvl_silver').value)||20000,n:''},{p:Number(sv('lvl_gold').value)||100000,n:''}];
  return a.map(function(x){return{p:Number(x.p)||0,n:String(x.n||'')}})}
 function lvlCard(){
  if(!LVD)LVD=lvlRead();
  var rows=LVD.map(function(l,i){
   return '<div class="lvle" style="display:grid;grid-template-columns:auto 1fr 1fr auto;gap:6px;align-items:center;margin-top:6px"><b style="min-width:62px">Level '+(i+1)+'</b>'
    +'<input type="number" min="0" inputmode="numeric" aria-label="Points for level '+(i+1)+'" value="'+l.p+'" '+(i===0?'disabled':'')+' oninput="lvlSet('+i+',\'p\',this.value)">'
    +'<input type="text" maxlength="24" placeholder="Name (optional)" aria-label="Name of level '+(i+1)+'" value="'+h(l.n)+'" oninput="lvlSet('+i+',\'n\',this.value)">'
    +(i>=2?'<button class="o" aria-label="remove level" onclick="lvlDel('+i+')">✕</button>':'<span></span>')+'</div>'}).join('');
  return '<div class="card"><b>Member levels</b><div class="mute hlp">Members see Level 1, Level 2, Level 3… on their home page. Level 1 starts at 0 points. For every other level, type the total points a member must have earned (from tasks, offers, bonuses and prizes; deposits do not count). The names are optional and are shown after the number.</div>'
   +'<div class="mute" style="margin-top:8px;font-size:12px">Level · total points needed · name</div>'+rows
   +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px"><button class="o" onclick="lvlAdd()" '+(LVD.length>=12?'disabled':'')+'>+ Add a level</button><button class="g" onclick="lvlSave()">Save levels</button></div></div>'}
 window.lvlSet=function(i,k,v){if(!LVD)return;LVD[i][k]=k==='p'?(Number(v)||0):String(v)};
 window.lvlAdd=function(){if(!LVD)LVD=lvlRead();if(LVD.length>=12)return;var last=LVD[LVD.length-1].p;LVD.push({p:last*2||1000,n:''});draw()};
 window.lvlDel=function(i){if(!LVD||LVD.length<=2)return;LVD.splice(i,1);draw()};
 window.lvlSave=async function(){
  var a=LVD.map(function(l,i){return{p:i===0?0:Number(l.p)||0,n:String(l.n||'').trim()}});
  for(var i=1;i<a.length;i++)if(a[i].p<=a[i-1].p){toast('Level '+(i+1)+' needs more points than level '+i);return}
  var ok=await rpc('admin_set_levels',{p_levels:a},'Levels saved');if(ok===true){LVD=null;draw()}};


 /* ----- Top earners this week: automatic, or only the people you choose ----- */
 var TOPD=null,TOPQ='';
 function topRead(){var ids=[];try{var t=sv('top_pick').text_value;if(t)ids=JSON.parse(t)}catch(e){}if(!Array.isArray(ids))ids=[];
  return{mode:Number(sv('top_mode').value)===1?1:0,n:Math.max(1,Math.min(10,Number(sv('top_n').value)||5)),ids:ids.filter(function(x){return typeof x==='string'})}}
 function topCard(){
  if(!TOPD)TOPD=topRead();
  var nm=function(id){return (D.name&&D.name[id])||'Unknown member'};
  var sel=TOPD.ids.map(function(id,i){return '<div class="row" style="margin-top:6px;gap:6px"><span>'+(i+1)+'. '+h(nm(id))+'</span><span style="display:flex;gap:4px"><button class="o" aria-label="move up" '+(i?'':'disabled')+' onclick="topMv('+i+',-1)">↑</button><button class="o" aria-label="move down" '+(i<TOPD.ids.length-1?'':'disabled')+' onclick="topMv('+i+',1)">↓</button><button class="o" aria-label="remove from top earners" onclick="topRm('+i+')">✕</button></span></div>'}).join('')||'<div class="mute" style="margin-top:6px">Nobody chosen yet.</div>';
  var q=TOPQ.trim().toLowerCase(),res=q?(D.users||[]).filter(function(u){return !TOPD.ids.includes(u.id)&&String(u.name||'').toLowerCase().includes(q)}).slice(0,6):[];
  var found=res.map(function(u){return '<div class="row" style="margin-top:6px"><span>'+h(u.name||'Member')+'</span><button class="g" aria-label="add to top earners" onclick="topAdd(\''+u.id+'\')">Add</button></div>'}).join('');
  return '<div class="card"><b>Top earners this week</b><div class="mute hlp">This list is shown inside the level card on the member home page. Choose Automatic to show the members who earned the most points from tasks in the last 7 days. Choose "I choose" to show only the members you pick, in the order you set. A blocked or cheating member is never shown by Automatic, and you can remove anyone from your own list at any time.</div>'
   +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px"><button class="'+(TOPD.mode===0?'g':'o')+'" onclick="topMode(0)">Automatic</button><button class="'+(TOPD.mode===1?'g':'o')+'" onclick="topMode(1)">I choose</button></div>'
   +'<label style="margin-top:10px">How many people to show (1 to 10)</label><input type="number" min="1" max="10" inputmode="numeric" value="'+TOPD.n+'" aria-label="how many top earners to show" oninput="TOPD.n=Math.max(1,Math.min(10,Number(this.value)||1))">'
   +(TOPD.mode===1?'<div style="margin-top:10px"><b style="font-size:13px">Chosen members</b>'+sel+'<label style="margin-top:12px">Find a member by name</label><input type="text" id="topq" placeholder="Type a name" aria-label="find a member to add" value="'+h(TOPQ)+'" oninput="TOPQ=this.value;topFind()"><div id="topres">'+found+'</div></div>':'')
   +'<button class="g w" style="margin-top:12px" onclick="topSave()">Save top earners</button></div>'}
 window.topMode=function(m){if(!TOPD)TOPD=topRead();TOPD.mode=m;draw()};
 window.topAdd=function(id){if(TOPD.ids.length>=10){toast('Up to 10 people');return}TOPD.ids.push(id);TOPQ='';draw()};
 window.topRm=function(i){TOPD.ids.splice(i,1);draw()};
 window.topMv=function(i,d){var j=i+d;if(j<0||j>=TOPD.ids.length)return;var t=TOPD.ids[i];TOPD.ids[i]=TOPD.ids[j];TOPD.ids[j]=t;draw()};
 window.topFind=function(){var e=document.getElementById('topres');if(!e)return;var q=TOPQ.trim().toLowerCase();var res=q?(D.users||[]).filter(function(u){return !TOPD.ids.includes(u.id)&&String(u.name||'').toLowerCase().includes(q)}).slice(0,6):[];e.innerHTML=res.map(function(u){return '<div class="row" style="margin-top:6px"><span>'+h(u.name||'Member')+'</span><button class="g" aria-label="add to top earners" onclick="topAdd(\''+u.id+'\')">Add</button></div>'}).join('')};
 window.topSave=async function(){if(TOPD.mode===1&&!TOPD.ids.length){toast('Pick at least one member, or choose Automatic');return}
  var ok=await rpc('admin_set_top',{p_mode:TOPD.mode,p_n:TOPD.n,p_ids:TOPD.ids},'Top earners saved');TOPD=null;if(ok!==false)await load()};

 /* ----- small overlay used by the report buttons ----- */
 window.xmClose=function(){var e=document.getElementById('xm');if(e)e.remove()};
 window.xmOpen=function(title,body){
  xmClose();var d=document.createElement('div');d.id='xm';
  d.innerHTML='<div class="xmb" role="dialog" aria-modal="true"><div class="xmh"><b>'+title+'</b><button class="o" onclick="xmClose()">Close</button></div><div class="xmc">'+body+'</div></div>';
  d.addEventListener('click',function(e){if(e.target===d)xmClose()});document.body.appendChild(d)};

 /* ----- force app update ----- */
 function upCard(){
  var req=Number(sv('force_update_build').value)||0,on=req>0;
  return '<div class="card"><b>Force app update: '+(on?'<span style="color:#e11d48">ON</span>':'off')+'</b><div class="mute hlp">Use this after you upload new files (for example a new logo). When ON, every member whose app is older sees a full-screen "Update now" page and cannot use the app until they press it. Staff are not blocked. Turn it OFF once everyone has updated.</div>'
   +'<div class="mute hlp" style="margin-top:6px">This version: build '+(window.CE_BUILD||0)+(on?' · members below build '+req+' are blocked':'')+'</div>'
   +'<div class="row" style="margin-top:8px"><button class="'+(on?'ok':'r')+'" onclick="upToggle('+(on?0:1)+')">'+(on?'Turn force update OFF':'Turn force update ON')+'</button></div></div>'}
 window.upToggle=async function(v){
  if(v===1&&!await uiConfirm('Turn force update ON?','Members with an older app will be blocked until they press Update now. Only do this after you have uploaded all the new files.','Turn on',true))return;
  var r=await sb.rpc('set_setting',{p_key:'force_update_build',p_value:v?(Number(window.CE_BUILD)||1):0});
  if(r.error){await notice('Could not change it',(r.error.message||'')+'\n\nRun the latest SQL part (part 12) in Supabase first.','OK',true);return}
  try{await loadX()}catch(e){}toast(v?'Force update is ON':'Force update is off');try{draw()}catch(e){}};
 /* ----- maintenance ----- */
 function mtCard(){
  var on=Number(sv('maintenance').value)===1,msg=(sv('maintenance_msg').text_value)||'';
  return '<div class="card"><b>Maintenance mode: '+(on?'<span style="color:#e11d48">ON</span>':'off')+'</b><div class="mute hlp">When on, members see a "we will be back" screen. Staff accounts can still use the app. Use it when you run SQL or upload new files.</div>'
   +'<div class="row" style="margin-top:8px"><button class="'+(on?'ok':'r')+'" onclick="mtToggle('+(on?0:1)+')">'+(on?'Turn maintenance OFF':'Turn maintenance ON')+'</button><button class="o" onclick="mtMsg()">Edit message</button></div></div>'}
 window.mtMsg=function(){xmOpen('Maintenance message','<label for="s_mtm" style="margin-top:0">Message shown to members (optional)</label><textarea id="s_mtm" rows="4" maxlength="300">'+h(sv('maintenance_msg').text_value||'')+'</textarea><div style="margin-top:8px"><button class="ok" onclick="mtSaveMsg()">Save message</button></div>')};
 window.mtSaveMsg=async function(){await rpc('set_text_setting',{p_key:'maintenance_msg',p_text:$('s_mtm').value.trim()},'Saved')};
 window.mtToggle=async function(v){
  if(v===1&&!await uiConfirm('Turn maintenance ON?','Members will not be able to use the app until you turn it off. Staff can.','Turn on',true))return;
  var t=$('s_mtm');if(t&&t.value.trim()!==((sv('maintenance_msg').text_value)||''))await rpc('set_text_setting',{p_key:'maintenance_msg',p_text:t.value.trim()});
  await rpc('set_setting',{p_key:'maintenance',p_value:v},v?'Maintenance is ON':'Maintenance is off')};

 /* ----- "Get started" card for new members: on/off ----- */
 function obSwitchCard(){
  var row=sv('onboard_card'),has=row.key!==undefined,on=has?Number(row.value)!==0:true;
  return '<div class="card"><b>New-member "Get started" card: '+(on?'<span style="color:#12994a">ON</span>':'<span style="color:#e11d48">OFF</span>')+'</b><div class="mute hlp">A small checklist on the home page of new members: send a first proof and turn on phone alerts. When both are done they can press a button, and get the bonus below (if you set one). Turning it off hides it for everyone.</div>'
   +(has?'<div class="row" style="margin-top:8px"><button class="'+(on?'r':'ok')+'" onclick="obToggle('+(on?0:1)+')">'+(on?'Hide the card':'Show the card')+'</button></div>':'<div class="mute hlp" style="color:#e11d48;margin-top:6px">To use this switch, run SQL section 32 once, then reload this page.</div>')+'</div>'}
 window.obToggle=async function(v){await rpc('set_setting',{p_key:'onboard_card',p_value:v},v?'The card is shown':'The card is hidden')};

 /* ----- privacy text and FAQ editor ----- */
 function txtCard(){return ceFoldCard('priv','🔒','Privacy policy','Leave empty to show the built-in text. Open it to write your own.',txtBody)}
 function txtBody(){
  return '<div><b>Privacy policy text</b><div class="mute hlp">Leave empty to show the built-in text. A line starting with "# " is a heading and "- " is a bullet.</div>'
   +'<label for="s_pv">English</label><textarea id="s_pv" rows="6">'+h(sv('privacy_text').text_value||'')+'</textarea><button class="ok" style="margin-top:6px" onclick="pvSave(\'privacy_text\',\'s_pv\')">Save English</button>'
   +'<label for="s_pvu">Urdu</label><textarea id="s_pvu" dir="rtl" rows="6">'+h(sv('privacy_text_ur').text_value||'')+'</textarea><button class="ok" style="margin-top:6px" onclick="pvSave(\'privacy_text_ur\',\'s_pvu\')">Save Urdu</button></div>'}
 window.pvSave=async function(k,id){await rpc('set_text_setting',{p_key:k,p_text:$(id).value.trim()},'Saved')};
 function faqToText(){
  var a=[];try{a=JSON.parse(sv('faq_items').text_value||'[]')}catch(e){}if(!Array.isArray(a))a=[];
  return a.map(function(x){return 'Q: '+(x.q||'')+'\nA: '+(x.a||'')+(x.qu?'\nQU: '+x.qu:'')+(x.au?'\nAU: '+x.au:'')}).join('\n\n')}
 function textToFaq(t){
  var out=[];String(t||'').split(/\n\s*\n/).forEach(function(b){var o={},cur=null;
   b.split('\n').forEach(function(l){var m=l.match(/^(QU|AU|Q|A)\s*:\s*(.*)$/i);if(m){cur=m[1].toLowerCase();o[cur]=m[2]}else if(cur&&l.trim())o[cur]+='\n'+l.trim()});
   if(o.q&&o.a){var x={q:o.q.trim().slice(0,200),a:o.a.trim().slice(0,1200)};if(o.qu)x.qu=o.qu.trim().slice(0,200);if(o.au)x.au=o.au.trim().slice(0,1200);out.push(x)}});
  return out.slice(0,40)}
 function faqCard(){return ceFoldCard('faq','❓','Common questions (Help page)','Questions and answers members see with a search box. Open it to change.',faqBody)}
 function faqBody(){
  return '<div><b>Common questions (Help page)</b><div class="mute hlp">Members see these with a search box. Leave empty to show the built-in answers. Write each one like this, with an empty line between questions. Urdu lines (QU, AU) are optional.</div>'
   +'<textarea id="s_faq" rows="10" placeholder="Q: How do I earn points?\nA: Complete tasks and send proof.\nQU: پوائنٹس کیسے کمائوں؟\nAU: ٹاسک مکمل کریں اور ثبوت بھیجیں۔">'+h(faqToText())+'</textarea><button class="ok" style="margin-top:6px" onclick="faqSave()">Save questions</button></div>'}
 window.faqSave=async function(){
  var a=textToFaq($('s_faq').value);
  if($('s_faq').value.trim()&&!a.length){toast('Each question needs a "Q:" line and an "A:" line');return}
  await rpc('set_text_setting',{p_key:'faq_items',p_text:a.length?JSON.stringify(a):''},a.length?('Saved '+a.length+' questions'):'Cleared')};

 /* ----- backup (owner only) ----- */
 var BK=['profiles','ledger','deposits','withdrawals','tasks','submissions','missions','user_missions','draws','draw_entries','offer_events','offer_networks','settings','admin_log','messages','scheduled_announcements','staff_invites'];
 async function allRows(t){if(t==='offer_events'){var q=await sb.rpc('admin_offer_events');if(q.error)throw q.error;return q.data||[]}var out=[],from=0;for(;;){var r=await sb.from(t).select('*').range(from,from+999);if(r.error)throw r.error;var d=r.data||[];out=out.concat(d);if(d.length<1000||out.length>=200000)break;from+=1000}return out}
 window.xBackup=async function(){
  if(xRoleBlock())return;
  if(!await uiConfirm('Download a backup?','One file with all your data will be saved to this device. It contains private details: keep it safe and never share it.','Download',false))return;
  var res={_made:new Date().toISOString(),_note:'CrownEarn backup'},bad=[];toast('Preparing backup…');
  for(var i=0;i<BK.length;i++){try{res[BK[i]]=await allRows(BK[i])}catch(e){bad.push(BK[i]+': '+((e&&e.message)||'error'))}}
  if(bad.length)res._not_saved=bad;
  var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(res)],{type:'application/json'}));
  a.download='crownearn-backup-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();try{localStorage.setItem('ce_bk',String(Date.now()))}catch(e){}setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},800);
  toast(bad.length?('Saved. Could not read: '+bad.length+' table(s)'):'Backup saved to your device')};

 /* ----- users export ----- */
 window.xUsersCsv=function(){
  if(xRoleBlock())return;var u=(D.users||[]);if(!u.length){toast('No users loaded yet');return}
  var rows=[['Name','Email','Points','Credit PKR','Streak','Joined','Blocked','Flag','Role']].concat(u.map(function(x){return[x.name,x.email,x.points,x.credit_pkr,x.streak,x.created_at,x.is_blocked?'yes':'',x.flag?'yes':'',x.staff_role||(x.is_admin?'owner':'')]}));
  xDownload('crownearn-users-'+new Date().toISOString().slice(0,10)+'.csv',rows);toast('Exported '+u.length+' users')};

 /* ----- offer log ----- */
 window.xOfferLog=async function(){
  xmOpen('Offer log','<div class="mute">Loading…</div>');
  var r=await sb.rpc('admin_offer_events');
  if(r.error){xmOpen('Offer log','<div class="card">Could not load: '+h(r.error.message)+'</div>');return}
  var d=r.data||[];if(!d.length){xmOpen('Offer log','<div class="card mute">No offer payments received yet. They appear here when an offerwall partner confirms an offer.</div>');return}
  var col=function(s){return s==='paid'||s==='ok'||s==='credited'?'#12994a':/revers|charge/i.test(s)?'#e11d48':'#9ca3af'};
  var tot=d.reduce(function(a,x){return a+(/revers/i.test(x.status)?0:Number(x.payout_usd||0))},0);
  xmOpen('Offer log (last '+d.length+')','<div class="mute" style="margin-bottom:8px">Dollars confirmed in this list: $'+money(tot)+'</div>'+d.map(function(x){
   return '<div class="card xmr"><div class="row" style="justify-content:space-between;gap:8px"><b>'+h(x.network)+'</b><span style="color:'+col(x.status)+';font-weight:700">'+h(x.status)+'</span></div>'
    +'<div class="mute">'+h(D.name[x.user_id]||String(x.user_id||'').slice(0,8))+' · '+money(x.points)+' pts · $'+money(x.payout_usd)+'</div><div class="mute" style="font-size:11px">'+when(x.created_at)+' · '+h(String(x.txn_id||'').slice(0,40))+'</div></div>'}).join(''))};

 /* ----- client errors ----- */
 window.xErrors=async function(){
  xmOpen('App errors','<div class="mute">Loading…</div>');
  var r=await sb.from('client_errors').select('*').order('created_at',{ascending:false}).limit(100);
  if(r.error){xmOpen('App errors','<div class="card">Could not load: '+h(r.error.message)+'</div>');return}
  var d=r.data||[];
  var clr=d.length?'<button class="o" style="margin-bottom:8px" onclick="xErrClear()">Clear all</button>':'';
  xmOpen('App errors',(d.length?'<div class="mute" style="margin-bottom:8px">Problems members\' phones reported. The same error on the same day is counted once.</div>'+clr:'<div class="card mute">No errors reported. 🎉</div>')+d.map(function(x){
   return '<div class="card xmr"><div style="word-break:break-word"><b>'+h(x.msg)+'</b></div><div class="mute" style="font-size:12px;word-break:break-all">'+h(x.src)+'</div><div class="mute" style="font-size:11px">'+when(x.created_at)+' · seen '+h(x.hits)+'x · '+h(String(x.ua||'').slice(0,70))+'</div></div>'}).join(''))};
 window.xErrClear=async function(){
  if(!await uiConfirm('Clear the error list?','All reported errors are removed.','Clear',true))return;
  await rpc('admin_clear_errors',{},'Cleared');xmClose()};

 /* ----- fraud flags ----- */
 window.xOpenUser=function(q){xmClose();tab='users';userSearch(String(q||''))};
 window.xFraud=async function(){
  xmOpen('Suspicious accounts','<div class="mute">Checking…</div>');
  var r=await sb.rpc('admin_fraud_flags');
  if(r.error){xmOpen('Suspicious accounts','<div class="card">Could not load: '+h(r.error.message)+'</div>');return}
  var d=Array.isArray(r.data)?r.data:[];
  xmOpen('Suspicious accounts',(d.length?'<div class="mute" style="margin-bottom:8px">A higher score means more warning signs. These are hints, not proof: check before blocking.</div>':'<div class="card mute">Nothing suspicious right now. ✅</div>')+d.map(function(x){
   var why=Array.isArray(x.why)?x.why.join(', '):String(x.why||'');
   return '<div class="card xmr"><div class="row" style="justify-content:space-between"><b>'+h(x.name||'User')+'</b><span style="font-weight:800;color:'+(x.score>=5?'#e11d48':'#f59e0b')+'">Score '+h(x.score)+'</span></div><div class="mute" style="word-break:break-all">'+h(x.email||'')+'</div><div style="margin:4px 0 8px">'+h(why)+'</div>'
    +'<div class="row" style="gap:8px"><button class="o" data-q="'+h(x.email||x.name||'')+'" onclick="xOpenUser(this.dataset.q)">Open in Users</button></div></div>'}).join(''))};

 /* ----- full details of one member (used from Withdrawals) ----- */
 Object.assign(KINDA,{offer:'Offer reward',onboarding:'Setup bonus'});
 var EARN=['task_reward','offer','mission','daily_bonus','register_bonus','lucky_spin','promo','referral','referral_bonus','draw_win','onboarding'];
 async function fetchAll(q,max){var out=[],from=0;for(;;){var r=await q().range(from,from+999);if(r.error)throw r.error;var d=r.data||[];out=out.concat(d);if(d.length<1000||out.length>=max)break;from+=1000}return out}
 window.xUser=async function(id,wdAmt){
  xmOpen('Member details','<div class="mute">Loading…</div>');
  try{
   var res=await Promise.all([
    sb.from('profiles').select('*').eq('id',id).maybeSingle(),
    fetchAll(function(){return sb.from('ledger').select('kind,points,pkr,note,created_at').eq('user_id',id).order('id',{ascending:false})},5000),
    sb.from('deposits').select('amount_pkr,status,created_at').eq('user_id',id).limit(500),
    sb.from('withdrawals').select('amount_pkr,status,method,created_at').eq('user_id',id).order('id',{ascending:false}).limit(500),
    sb.from('submissions').select('status').eq('user_id',id).limit(2000),
    sb.from('profiles').select('id',{count:'exact',head:true}).eq('referred_by',id)]);
   var u=(res[0]&&res[0].data)||{},led=res[1]||[],dep=(res[2].data||[]),wd=(res[3].data||[]),sub=(res[4].data||[]),refs=res[5].count||0,sibs=[];
   if(u.device_id){try{var sr=await sb.from('profiles').select('id,name,email,is_blocked,created_at').eq('device_id',u.device_id).limit(20);sibs=(sr.data||[]).filter(function(x){return x.id!==id})}catch(e){}}
   var by={},earnedPts=0,earnedPkr=0;
   led.forEach(function(l){if(EARN.indexOf(l.kind)<0)return;var p=Number(l.points)||0,k=Number(l.pkr)||0;if(p<=0&&k<=0)return;var o=by[l.kind]||(by[l.kind]={n:0,p:0,k:0});o.n++;o.p+=p;o.k+=k;earnedPts+=p;earnedPkr+=k});
   var adj=led.filter(function(l){return l.kind==='admin_adjust'&&Number(l.points)>0}).reduce(function(a,l){return a+Number(l.points)},0);
   var rev=led.filter(function(l){return l.kind==='offer_reversal'}).length;
   var rate=Number(sv('pkr_per_point').value)||0.01,sumS=function(a,st){return a.filter(function(x){return x.status===st}).reduce(function(t,x){return t+Number(x.amount_pkr||0)},0)},cnt=function(a,st){return a.filter(function(x){return x.status===st}).length};
   var rows=Object.keys(by).sort(function(a,b){return by[b].p-by[a].p}).map(function(k){var o=by[k];return '<div class="row" style="padding:5px 0"><span>'+h(KINDA[k]||k)+' <span class="mute">· '+o.n+'x</span></span><b>'+money(o.p)+' pts'+(o.k?' + PKR '+money(o.k):'')+'</b></div>'}).join('')||'<div class="mute">No earnings yet</div>';
   var sc=function(l,v){return '<div style="flex:1;min-width:92px;padding:8px 10px;border-radius:12px;background:rgba(128,128,160,.12)"><div class="mute" style="font-size:11px">'+l+'</div><b>'+v+'</b></div>'};
   var ask=wdAmt?'<div class="card" style="border:1px solid #e0a63a"><b>This request: PKR '+money(wdAmt)+'</b><div class="mute">Lifetime earned from tasks, offers and bonuses: about PKR '+money(earnedPts*rate+earnedPkr)+(adj?' · plus '+money(adj)+' points added by an admin (about PKR '+money(adj*rate)+')':'')+'. Deposited: PKR '+money(sumS(dep,'approved'))+'.</div></div>':'';
   var body='<div class="card"><div class="row" style="align-items:flex-start;gap:10px"><div style="min-width:0"><b style="font-size:17px">'+h(u.name||'Member')+'</b> '+(u.is_blocked?'<span class="tag" style="background:var(--bad);color:#fff">blocked</span>':'')+(u.is_admin?'<span class="tag">admin</span>':'')+'<div class="mute" style="overflow-wrap:anywhere">'+h(u.email||'')+'</div><div class="mute">Joined '+(u.created_at?new Date(u.created_at).toLocaleDateString()+' ('+ceAgo(u.created_at)+')':'-')+' · Streak '+(u.streak||0)+' days</div></div><div style="text-align:right;white-space:nowrap"><b>'+money(u.points)+' pts</b><div class="mute">Credit PKR '+money(u.credit_pkr)+'</div></div></div></div>'
    +ask
    +(sibs.length?'<div class="card" style="border:1px solid #e0a63a"><b style="color:#e0a63a">📱 '+(sibs.length+1)+' accounts on the same phone</b>'+sibs.map(function(x){return '<div class="mute" style="overflow-wrap:anywhere">'+h(x.name)+' · '+h(x.email||'')+(x.is_blocked?' · blocked':'')+'</div>'}).join('')+'</div>':'')
    +'<div class="card"><b>Where the earnings came from</b><div style="margin-top:6px">'+rows+'</div>'+(Object.keys(by).length?'<div class="row" style="border-top:1px solid rgba(128,128,160,.25);margin-top:6px;padding-top:8px"><b>Total earned</b><b>'+money(earnedPts)+' pts'+(earnedPkr?' + PKR '+money(earnedPkr):'')+'</b></div>':'')+(rev?'<div class="mute" style="margin-top:6px">⚠ '+rev+' offer(s) were reversed by the partner</div>':'')+'</div>'
    +'<div class="card"><b>Money</b><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">'+sc('Deposited','PKR '+money(sumS(dep,'approved')))+sc('Paid out','PKR '+money(sumS(wd,'paid')))+sc('Waiting','PKR '+money(sumS(wd,'pending')))+sc('Withdrawals','paid '+cnt(wd,'paid')+' · rejected '+cnt(wd,'rejected'))+'</div></div>'
    +'<div class="card"><b>Tasks and friends</b><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">'+sc('Proofs approved',cnt(sub,'approved'))+sc('Rejected',cnt(sub,'rejected'))+sc('Waiting',cnt(sub,'pending'))+sc('Friends invited',refs)+'</div></div>'
    +'<div class="card"><b>Recent activity</b>'+(led.slice(0,25).map(function(l){return '<div class="row mute" style="padding:4px 0;gap:8px"><span style="min-width:0;overflow-wrap:anywhere">'+h(kindA(l))+(noteA(l)?' · '+h(noteA(l)):'')+' <span style="font-size:11px">'+when(l.created_at)+'</span></span><span style="white-space:nowrap">'+(Number(l.points)?(l.points>0?'+':'')+l.points+' pts':'')+(Number(l.pkr)?' PKR '+l.pkr:'')+'</span></div>'}).join('')||'<div class="mute">No activity</div>')+'</div>'
    +'<div class="row" style="gap:8px;margin-top:4px"><button class="o" onclick="xmClose();openT(\''+h(id)+'\')">Message</button><button class="o" onclick="xPay(\''+h(id)+'\')">💳 Accounts</button><button class="o" data-q="'+h(u.email||u.name||'')+'" onclick="xOpenUser(this.dataset.q)">Open in Users</button></div>';
   xmOpen('Member details',body);
  }catch(e){xmOpen('Member details','<div class="card">Could not load: '+h((e&&e.message)||'error')+'</div>')}};

 function toolsCard(){
  return '<div class="card"><b>Reports</b><div class="mute hlp">Look at what is happening and keep a copy of your data.</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">'
   +'<button class="o" onclick="xOfferLog()">🎁 Offer log</button><button class="o" onclick="xFraud()">🕵️ Suspicious</button><button class="o" onclick="xErrors()">🐞 App errors</button><button class="o" onclick="xUsersCsv()">👥 Export users</button></div>'
   +'<button class="ok w" style="margin-top:8px" onclick="xBackup()">💾 Download full backup</button><div class="mute hlp" style="margin-top:6px">The backup and the users export are for the owner. Keep the files private.</div></div>'}

 /* ----- login-page payout popup: tell the owner exactly what visitors can see ----- */
 var _lp=loadPub;
 loadPub=async function(){
  await _lp();var e=$('pubp');if(!e)return;
  var box=document.getElementById('pubdiag');if(!box){box=document.createElement('div');box.id='pubdiag';box.className='hlp mute';box.style.marginTop='10px';e.appendChild(box)}
  box.textContent='Checking what visitors see…';
  try{
   var anon=supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false,storageKey:'ce-anon-check'}});
   var r=await anon.rpc('recent_payouts');
   if(r.error){box.innerHTML='⚠ Visitors CANNOT load the popup list: '+h(r.error.message)+'<br>Run SQL section 31 once in the SQL editor, then reload.';box.style.color='#e11d48';return}
   var n=(r.data||[]).length;box.style.color='';
   box.textContent=n?('✅ Visitors on the login page now see '+n+' payout popup'+(n>1?'s':'')+'.'):'ℹ Visitors see no popup yet. Tap "Show on login page" next to a payout above. Only paid withdrawals can be shown.';
  }catch(x){box.textContent=''}};

 /* ----- backup and export also on the Users page ----- */
 var _uv=usersV;usersV=function(){var v=_uv(),i=v.indexOf('</h1>');
  var c='<div class="card"><b>Your data</b><div class="mute hlp">Keep a copy of your members and money records on your own device. Owner only.</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px"><button class="ok" onclick="xBackup()">💾 Full backup</button><button class="o" onclick="xUsersCsv()">👥 Export users</button></div></div>';
  return i<0?c+v:v.slice(0,i+5)+c+v.slice(i+5)};

 
 var _sv=settingsV;settingsV=function(){
  var base=_sv();
  var g=grp('safety','🛡️','c1','Maintenance, backup and reports','Maintenance switch, force update, full backup, offer log, errors and suspicious accounts',mtCard()+upCard()+toolsCard())
   +grp('lvl','🏅','c3','Levels and welcome card','Levels 1, 2, 3… you control: how many, points for each, names, and the new-member checklist',lvlCard()+topCard()+obSwitchCard()+numC('onboard_bonus'))
   +grp('texts','📝','c2','Privacy policy and questions','Privacy policy text and the Help page questions',txtCard()+faqCard());
  var m='<div class="card"><button class="o" onclick="sb.auth.signOut()';
  return base.includes(m)?base.replace(m,g+m):base+g};

 var css=document.createElement('style');
 css.textContent='#xm{position:fixed;inset:0;z-index:9000;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center}'
  +'#xm .xmb{background:var(--bg,#fff);color:var(--ink,#111);width:100%;max-width:640px;max-height:88vh;border-radius:20px 20px 0 0;display:flex;flex-direction:column}'
  +'#xm .xmh{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid var(--line,rgba(128,128,160,.25))}'
  +'#xm .xmc{padding:12px 16px 24px;overflow:auto}#xm .xmr{margin:0 0 8px}';
 css.textContent+='.card>div>.vip{display:flex;width:100%;justify-content:center;padding:12px 16px;font-size:15px}.vip{position:relative;overflow:hidden;border:0;border-radius:14px;padding:10px 16px;font-weight:800;letter-spacing:.2px;color:#3b2a00;background:linear-gradient(135deg,#fff1b8 0%,#f3c969 45%,#e0a63a 100%);box-shadow:0 6px 18px -6px rgba(224,166,58,.75),inset 0 1px 0 rgba(255,255,255,.7);display:inline-flex;align-items:center;gap:8px}.vip:active{transform:scale(.98)}.vip::after{content:"";position:absolute;top:0;left:-60%;width:40%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.65),transparent);transform:skewX(-20deg);animation:vipsh 3.2s ease-in-out infinite}@keyframes vipsh{0%,60%{left:-60%}100%{left:130%}}@media (prefers-reduced-motion:reduce){.vip::after{animation:none}}';
 document.head.appendChild(css);
})();
;
/* ==== admin-del.js ==== */
/* ===== admin-del.js: delete a user (4 confirmations) with a reason the user sees on a full-screen page ===== */
(function(){
 var REASONS=['Fake or copied proofs','Not completing tasks','Account inactive / unused','Abuse, fraud or cheating','Breaking the rules'];
 function askReason(name){return new Promise(function(res){
  var o=document.createElement('div');o.style.cssText='position:fixed;inset:0;z-index:96;background:rgba(40,0,8,.88);display:flex;align-items:center;justify-content:center;padding:18px';
  o.innerHTML='<div class="card" role="dialog" aria-modal="true" style="width:100%;max-width:420px;border:2px solid #e0475b;max-height:92vh;overflow:auto"><b style="color:#e0475b">🗑 Why delete '+esc(name||'this user')+'?</b>'
   +'<div class="hlp mute" style="margin-top:6px">The user sees this reason on a full-screen page. Pick one, or write your own.</div>'
   +'<div id="dlr" style="display:flex;flex-wrap:wrap;gap:8px;margin:12px 0">'+REASONS.map(function(r,i){return '<button class="o" data-i="'+i+'" style="font-size:13px;padding:8px 12px">'+esc(r)+'</button>'}).join('')+'</div>'
   +'<label style="margin-top:0">Reason shown to the user</label><textarea id="dlw" maxlength="300" rows="3" style="width:100%" placeholder="Write your own reason, or leave empty to use the standard text"></textarea><div class="mute hlp" id="dlc" style="text-align:right">0/300</div>'
   +'<div class="row" style="justify-content:flex-end;margin-top:10px"><button class="o" id="dlx">Cancel</button><button class="no" id="dlo">Next</button></div></div>';
  document.body.appendChild(o);var t=o.querySelector('#dlw');
  o.querySelectorAll('#dlr button').forEach(function(b){b.onclick=function(){t.value=REASONS[+b.getAttribute('data-i')];o.querySelectorAll('#dlr button').forEach(function(x){x.classList.remove('ok');x.classList.add('o')});b.classList.remove('o');b.classList.add('ok');o.querySelector('#dlc').textContent=t.value.length+'/300'}});
  t.oninput=function(){o.querySelector('#dlc').textContent=t.value.length+'/300'};
  var done=function(v){o.remove();res(v)};o.querySelector('#dlx').onclick=function(){done(null)};o.querySelector('#dlo').onclick=function(){done(t.value.trim())}})}
 window.ceDelUser=async function(id){
  if(window.__DELBUSY)return;window.__DELBUSY=1;
  try{
   var nm=(window.NM&&NM[id])||'this user',em=(window.EM&&EM[id])||'';
   if(!await holdConfirm('Step 1 of 4','Delete '+nm+(em?' ('+em+')':'')+'?\nTheir account will be closed for good.\nThey can never make a new account with this email.','Continue',3))return;
   var why=await askReason(nm);if(why===null)return;
   var shown=why||'Your account was removed because it broke our rules.';
   if(!await holdConfirm('Step 2 of 4','The user will see this reason:\n\n"'+shown+'"\n\nIs this correct?','Yes, correct',3))return;
   if(!await holdConfirm('Step 3 of 4','Are you really sure?\nTheir points, tasks and access stop right now.\nOnly you can bring the account back (Restore button).','I am sure',4))return;
   if(!await holdConfirm('Final step 4 of 4','Type DELETE in the box and press the red button.','Delete this user',3,'DELETE'))return;
   var r=await sb.rpc('admin_delete_user',{p_user:id,p_reason:why||null});
   if(r.error){var m=r.error.message||String(r.error);await notice('User was NOT deleted',m+(/could not find|schema cache|not found|does not exist|404/i.test(m)?'\n\nRun the latest SQL part (part 11) in Supabase > SQL Editor first.':''),'OK',true);return}
   toast('User deleted');try{await fetchUsers();draw()}catch(e){}
  }finally{window.__DELBUSY=0}};
 window.ceRestoreU=async function(id){
  if(!await uiConfirm('Restore this account?','The user can log in and use the app again.','Restore',false))return;
  var r=await sb.rpc('admin_restore_user',{p_user:id});
  if(r.error){toast(r.error.message);return}
  toast('Account restored');try{await fetchUsers();draw()}catch(e){}};
 try{Object.assign(CE_HELP,{'🗑 delete':'اس صارف کو ہمیشہ کے لیے ہٹا دیں۔ چار بار تصدیق ہوتی ہے اور وجہ صارف کو ایک پورے صفحے پر دکھتی ہے۔ وہ اسی ای میل سے نیا اکاؤنٹ نہیں بنا سکتا۔','restore':'ڈیلیٹ کیا ہوا اکاؤنٹ واپس بحال کریں۔','delete':'اس صارف کو ہمیشہ کے لیے ہٹا دیں۔','all':'سب ممبرز کی فہرست دکھاتا ہے، نئے سے پرانے کی ترتیب میں۔','new (last 7 days)':'صرف وہ ممبرز جو پچھلے 7 دنوں میں شامل ہوئے۔','older members':'وہ ممبرز جنہیں شامل ہوئے 7 دن سے زیادہ ہو گئے۔','blocked':'صرف بلاک شدہ ممبرز دکھاتا ہے۔','vpn':'وہ ممبرز جن کے بارے میں لگتا ہے کہ وہ VPN یا پراکسی استعمال کرتے ہیں۔ یہ صرف نشان ہے، کوئی بلاک نہیں ہوتا۔','open member':'اس ممبر کی ساری تفصیل اور بٹن کھولتا یا بند کرتا ہے۔','vpn_old':'وہ ممبرز جن کے بارے میں لگتا ہے کہ وہ VPN یا پراکسی استعمال کرتے ہیں۔ یہ صرف نشان ہے، کوئی بلاک نہیں ہوتا۔','turn force update on':'پرانی ایپ والے سب ممبرز کو پورا صفحہ آئے گا اور اپڈیٹ دبائے بغیر ایپ نہیں کھلے گی۔ نئی فائلیں اپلوڈ کرنے کے بعد ہی آن کریں۔','turn force update off':'زبردستی اپڈیٹ بند، سب ممبرز پہلے کی طرح ایپ کھول سکتے ہیں۔'});Object.keys(CE_HELP).forEach(function(k){if(CE_HELP_KEYS.indexOf(k)<0)CE_HELP_KEYS.push(k)});CE_HELP_KEYS.sort(function(a,b){return b.length-a.length})}catch(e){}
})();
;
/* ==== admin-tr.js ==== */
/* ===== admin-tr.js: translate inside the admin chat (member message -> Urdu, your reply -> member's language) =====
   Uses free public translation endpoints straight from the browser. No key, no secret, no other app.
   Text you translate is sent to that translation service. */
(function(){
 var LANGS=[['en','English'],['hi','Hindi / हिन्दी'],['pa','Punjabi'],['ps','Pashto'],['fa','Persian'],['ar','Arabic'],['bn','Bengali'],['id','Indonesian'],['tr','Turkish'],['es','Spanish'],['fr','French'],['pt','Portuguese'],['ru','Russian'],['sw','Swahili'],['tl','Filipino'],['vi','Vietnamese']];
 var CACHE={};
 function tl(text,from,to){
  var key=from+'|'+to+'|'+text;if(CACHE[key])return Promise.resolve(CACHE[key]);
  var g='https://translate.googleapis.com/translate_a/single?client=gtx&dt=t&sl='+encodeURIComponent(from)+'&tl='+encodeURIComponent(to)+'&q='+encodeURIComponent(text);
  return fetch(g).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){var o=(j[0]||[]).map(function(x){return x[0]||''}).join('').trim();if(!o)throw 0;return o})
  .catch(function(){var m='https://api.mymemory.translated.net/get?q='+encodeURIComponent(text.slice(0,450))+'&langpair='+encodeURIComponent(from==='auto'?'Autodetect':from)+'|'+encodeURIComponent(to);
   return fetch(m).then(function(r){return r.json()}).then(function(j){var o=((j.responseData||{}).translatedText||'').trim();if(!o||/MYMEMORY WARNING/i.test(o))throw 0;return o})})
  .then(function(o){CACHE[key]=o;return o});
 }
 window.ceTranslate=tl;
 var st=document.createElement('style');st.textContent='.chtr{display:inline-block;margin-top:6px;border:0;background:rgba(11,93,86,.1);color:#0b5d56;border-radius:99px;padding:4px 10px;font-size:12px;font-weight:700;cursor:pointer}.chtr:active{transform:scale(.94)}.chtx{margin-top:6px;padding:8px 10px;border-radius:12px;background:rgba(255,224,138,.35);font:500 15px/1.9 "Noto Naskh Arabic",serif;direction:rtl;text-align:right}.chtl{display:flex;align-items:center;gap:8px;padding:6px 10px;background:var(--card,#fff);border-top:1px solid var(--line,rgba(128,128,160,.2));font-size:13px}.chtl select{flex:1;min-width:0;height:36px;border-radius:12px;margin:0!important;padding:0 8px}.chtl b{white-space:nowrap}';
 document.head.appendChild(st);
 var raf=0;
 function decorate(){
  var l=document.getElementById('chl');if(!l)return;
  l.querySelectorAll('.chb.th').forEach(function(b){
   if(b.querySelector('.chtr')||b.querySelector('.chv')||b.querySelector('.chmed'))return;
   var m=b.querySelector('.chm');var btn=document.createElement('button');btn.className='chtr';btn.type='button';btn.textContent='🌐 اردو میں ترجمہ';
   btn.onclick=function(e){e.stopPropagation();var out=b.querySelector('.chtx');if(out){out.remove();btn.textContent='🌐 اردو میں ترجمہ';return}
    var clone=b.cloneNode(true);clone.querySelectorAll('.chm,.chtr,.chtx').forEach(function(x){x.remove()});var txt=(clone.textContent||'').trim();if(!txt)return;
    btn.textContent='…';tl(txt,'auto','ur').then(function(o){var d=document.createElement('div');d.className='chtx';d.textContent=o;b.insertBefore(d,m||null);btn.textContent='✕ ترجمہ چھپائیں'}).catch(function(){btn.textContent='🌐 اردو میں ترجمہ';toast('Translation is not available right now. Check your internet and try again.')})};
   b.insertBefore(btn,m||null)});
  var bar=document.getElementById('chb');
  if(bar&&!document.getElementById('chtl')){
   var w=document.createElement('div');w.id='chtl';w.className='chtl';
   var cur='';try{cur=localStorage.getItem('ce_tr_to')||''}catch(e){}
   w.innerHTML='<b>🌐 '+'جواب کی زبان'+'</b><select id="chtt" aria-label="Reply language"><option value="">ترجمہ بند (جو لکھا وہی جائے)</option>'+LANGS.map(function(x){return '<option value="'+x[0]+'"'+(x[0]===cur?' selected':'')+'>'+x[1]+'</option>'}).join('')+'</select>';
   bar.parentNode.insertBefore(w,bar);
   document.getElementById('chtt').onchange=function(){try{localStorage.setItem('ce_tr_to',this.value)}catch(e){}}}
 }
 new MutationObserver(function(){if(raf)return;raf=requestAnimationFrame(function(){raf=0;decorate()})}).observe(document.body,{childList:true,subtree:true});
 /* translate the reply before it is sent */
 function wrap(name){
  if(!window.Chat||typeof Chat[name]!=='function')return;var orig=Chat[name],busy=false;
  Chat[name]=async function(){
   var i=document.getElementById('chi'),s=document.getElementById('chtt'),to=s&&s.value;
   if(busy)return;
   if(!i||!to||!i.value.trim()||/Editing/i.test(i.placeholder||''))return orig.apply(this,arguments);
   busy=true;var raw=i.value;
   try{var o=await tl(raw.trim(),'ur',to);i.value=o;toast('Sent in '+((LANGS.filter(function(x){return x[0]===to})[0]||[,to])[1])+': '+o.slice(0,60))}
   catch(e){busy=false;toast('Translation failed, nothing was sent. Check your internet or turn translation off.');return}
   try{await orig.apply(this,arguments)}finally{busy=false}};
 }
 wrap('act');wrap('send');
})();
;
/* ==== events.js ==== */
/* Special-day events: greeting pop-up (once or a few times per phone) with the event logo, shared presets for admin and members. */
window.CE_EV=window.CE_EV||{
 'logo-v1.png':['Ramadan Mubarak!','رمضان مبارک!','Wishing you a blessed month. Enjoy our special Ramadan rewards.','آپ کو بابرکت مہینہ مبارک ہو۔ رمضان کے خصوصی انعامات سے لطف اٹھائیں۔'],
 'logo-v2.png':['Shab-e-Qadr Mubarak','شبِ قدر مبارک','May this blessed night bring you peace and rewards.','یہ بابرکت رات آپ کے لیے سکون اور برکتیں لائے۔'],
 'logo-v3.png':['Eid Mubarak!','عید مبارک!','Celebrate with us. Check the special Eid rewards inside.','ہمارے ساتھ خوشیاں منائیں۔ اندر عید کے خصوصی انعامات دیکھیں۔'],
 'logo-v4.png':['Eid ul-Adha Mubarak!','عید الاضحیٰ مبارک!','Wishing you and your family a joyful Eid.','آپ اور آپ کے گھر والوں کو عید کی خوشیاں مبارک ہوں۔'],
 'logo-v5.png':['Hajj Mubarak','حج مبارک','Prayers for every pilgrim and for you.','تمام حاجیوں اور آپ کے لیے دعائیں۔'],
 'logo-v6.png':['Happy Islamic New Year','نیا اسلامی سال مبارک','A fresh year, a fresh start. Welcome!','نیا سال، نئی شروعات۔ خوش آمدید!'],
 'logo-v7.png':['12 Rabi ul Awwal Mubarak','عید میلاد النبی ﷺ مبارک','Wishing you a blessed Milad day.','آپ کو بابرکت یومِ میلاد مبارک ہو۔'],
 'logo-v8.png':['Shab-e-Meraj Mubarak','شبِ معراج مبارک','Wishing you a blessed night.','آپ کو بابرکت رات مبارک ہو۔'],
 'logo-v9.png':['Shab-e-Barat Mubarak','شبِ برات مبارک','Wishing you a blessed night of mercy.','رحمت کی بابرکت رات مبارک ہو۔'],
 'logo-v10.png':['Jumma Mubarak!','جمعہ مبارک!','Have a blessed Friday.','آپ کا جمعہ بابرکت ہو۔'],
 'logo-v11.png':['Blessed days to you','بابرکت دن مبارک','Wishing you light and peace.','آپ کو نور اور سکون مبارک ہو۔'],
 'logo-v12.png':['Blessed days to you','بابرکت دن مبارک','Wishing you peace and calm.','آپ کو سکون اور اطمینان مبارک ہو۔'],
 'logo-v13.png':['Happy Independence Day!','یومِ آزادی مبارک!','14 August: celebrate with special rewards.','14 اگست: خصوصی انعامات کے ساتھ جشن منائیں۔'],
 'logo-v14.png':['Happy Pakistan Day!','یومِ پاکستان مبارک!','23 March: celebrate with special rewards.','23 مارچ: خصوصی انعامات کے ساتھ جشن منائیں۔'],
 'logo-v15.png':['Happy Quaid Day','یومِ قائد مبارک','Remembering the founder with pride.','بانیِ پاکستان کو فخر سے یاد کرتے ہیں۔'],
 'logo-v16.png':['Happy Winter!','سردیاں مبارک!','Stay warm. Enjoy our winter rewards.','گرم رہیں۔ سردیوں کے انعامات سے لطف اٹھائیں۔'],
 'logo-v17.png':['Happy Summer!','گرمیاں مبارک!','Stay cool. Enjoy our summer rewards.','ٹھنڈے رہیں۔ گرمیوں کے انعامات سے لطف اٹھائیں۔'],
 'logo-v18.png':['Happy Spring!','بہار مبارک!','Fresh season, fresh rewards.','نیا موسم، نئے انعامات۔'],
 'logo-v19.png':['Happy Autumn!','خزاں مبارک!','Enjoy the season and our rewards.','موسم اور انعامات سے لطف اٹھائیں۔'],
 'logo-v20.png':['Happy Monsoon!','برسات مبارک!','Enjoy the rain and our special rewards.','بارش اور خصوصی انعامات سے لطف اٹھائیں۔'],
 'logo-v21.png':['Good morning!','صبح بخیر!','A new day, a new chance to earn.','نیا دن، کمانے کا نیا موقع۔'],
 'logo-v22.png':['Happy New Year!','نیا سال مبارک!','Wishing you a happy and successful year.','آپ کو خوشیوں اور کامیابی بھرا سال مبارک ہو۔'],
 'logo-v23.png':['Congratulations!','مبارک ہو!','A big celebration with special rewards for you.','آپ کے لیے خصوصی انعامات کے ساتھ بڑا جشن۔']
};
window.ceEvCfg=function(){var r='';try{r=(window.CE&&CE.evRaw)||JSON.parse(localStorage.getItem('ce_ui')||'{}').ev||''}catch(e){}if(!r)return null;try{var o=JSON.parse(r);return o&&o.on&&o.id?o:null}catch(e){return null}};

/* Ready-made special-day templates: website colour (a white-family theme), "what is special" text, mission reward and lucky draw. */
window.ceEvTpl=function(f){
 var n=+((/logo-v(\d+)\.png/.exec(f||'')||[])[1]||0),P=(window.CE_EV||{})[f]||['Special day','خاص دن','',''];
 var nm=String(P[0]).replace(/[!.]+$/,''),nu=String(P[1]).replace(/[!۔.]+$/,'');
 var th='ivory',m=150,pz=10000,c=20;
 if(n===1){th='mint';m=300;pz=20000}else if(n===3){th='mint';m=500;pz=50000}else if(n===4){th='ivory';m=500;pz=50000}
 else if(n>=2&&n<=12){th=(n===10||n===7)?'mint':'ivory';m=200}
 else if(n>=13&&n<=15){th='mint';m=300;pz=20000}
 else if(n===16||n===20||n===18){th='mint'}else if(n===17||n===19){th='ivory'}
 else if(n===21){th='ivory';m=100;pz=5000;c=10}else if(n===22){th='ivory';m=300;pz=50000}else if(n===23){th='ivory';m=300;pz=20000}
 return{th:th,fen:nm+' special missions and a cheap special lucky draw with big prizes',fur:nu+' کے خصوصی مشن اور سستی خصوصی لکی ڈرا، بڑے انعامات کے ساتھ',pts:m,prize:pz,cost:c,name:nm,nameUr:nu}};
/* While an event is ON, its website colour (a full theme) replaces the normal theme for every member. Off or classic = normal theme. */
window.ceEvTheme=function(){try{var o=window.ceEvCfg&&ceEvCfg();if(o&&o.th&&window.CE_THEMES&&CE_THEMES.some(function(t){return t.id===o.th}))return o.th}catch(e){}return ''};
window.ceEvShow=function(o,preview){
 if(document.getElementById('ce-ev'))return;
 var ur=false;try{ur=localStorage.getItem('lang')==='ur'}catch(e){}
 var g=(ur&&o.ur)?o.ur:(o.en||''),sub=(ur&&o.sub_ur)?o.sub_ur:(o.sub_en||''),ft=(ur&&o.feat_ur)?o.feat_ur:(o.feat_en||'');
 var lg=o.logo||'';var img=window.ceLogoPick?ceLogoPick(120,lg):'';
 var d=document.createElement('div');d.id='ce-ev';d.setAttribute('role','dialog');d.setAttribute('aria-label',g);
 var e=function(t){return String(t||'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
 d.innerHTML='<div class="evc"><div class="evl">'+img+'</div><div class="evt">'+e(g)+'</div>'+(sub?'<div class="evs">'+e(sub)+'</div>':'')+(ft?'<div class="evf"><b>✨ '+(ur?'اس بار خاص':'Special this time')+'</b><br>'+e(ft)+'</div>':'')+'<button class="evb" id="ce-evb">'+(ur?'شکریہ':'Thank you')+'</button></div>';
 document.body.appendChild(d);
 var close=function(){d.classList.add('out');setTimeout(function(){d.remove()},260)};
 document.getElementById('ce-evb').onclick=close;d.addEventListener('click',function(x){if(x.target===d)close()});
 if(!preview){try{var k='ce_evs_'+o.id;localStorage.setItem(k,String((+localStorage.getItem(k)||0)+1))}catch(x){}}
};
window.ceEvMaybe=function(){if(window.__evShown)return;
 try{var o=ceEvCfg();if(!o)return;var n=Math.max(1,Math.min(5,+o.times||1)),k='ce_evs_'+o.id;if((+localStorage.getItem(k)||0)>=n)return;window.__evShown=1;ceEvShow(o)}catch(e){}
};
(function(){var s=document.createElement('style');s.textContent='#ce-ev{position:fixed;inset:0;z-index:9500;display:flex;align-items:center;justify-content:center;padding:22px;background:rgba(5,10,26,.62);backdrop-filter:blur(8px);animation:evIn .3s ease}#ce-ev.out{opacity:0;transition:opacity .26s}'
+'#ce-ev .evc{position:relative;max-width:340px;width:100%;text-align:center;padding:28px 22px 22px;border-radius:28px;background:linear-gradient(160deg,#10204a,#0a1330);color:#fff;border:1px solid rgba(246,200,95,.6);box-shadow:0 24px 60px rgba(0,0,0,.5),0 0 0 6px rgba(246,200,95,.08);animation:evPop .45s cubic-bezier(.2,1.3,.4,1);overflow:hidden}'
+'#ce-ev .evc:before{content:"";position:absolute;inset:-40% -20% auto;height:70%;background:radial-gradient(circle,rgba(246,200,95,.35),transparent 65%)}'
+'#ce-ev .evl{position:relative;display:flex;justify-content:center;margin-bottom:14px}#ce-ev .evt{position:relative;font-weight:800;font-size:26px;line-height:1.3;background:linear-gradient(90deg,#ffe9a3,#f6c85f,#ffe9a3);-webkit-background-clip:text;background-clip:text;color:transparent}'
+'#ce-ev .evs{position:relative;margin-top:10px;font-size:14.5px;line-height:1.7;opacity:.92}#ce-ev .evb{position:relative;margin-top:20px;width:100%;padding:13px;border:0;border-radius:16px;font:inherit;font-weight:800;color:#3a2a00;background:linear-gradient(135deg,#ffe27a,#e0a800);box-shadow:0 8px 20px rgba(224,168,0,.35);cursor:pointer}'
+'#ce-ev .evf{position:relative;margin-top:14px;padding:11px 12px;border-radius:14px;background:rgba(246,200,95,.14);border:1px solid rgba(246,200,95,.45);font-size:13.5px;line-height:1.6;text-align:start}'
+'@keyframes evIn{from{opacity:0}}@keyframes evPop{from{opacity:0;transform:scale(.8) translateY(20px)}}';document.head.appendChild(s)})();

window.ceIc=function(ic){var m=/^ev:(\d+)$/.exec(ic||'');return m?'<img src="logo-v'+m[1]+'.png" width="26" height="26" alt="" style="vertical-align:-7px;border-radius:8px;box-shadow:0 0 0 1px rgba(246,200,95,.6)">':String(ic||'🎯').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};

window.ceEvBanner=function(){var o=ceEvCfg();if(!o)return '';var ur=false;try{ur=localStorage.getItem('lang')==='ur'}catch(e){}
 var e=function(t){return String(t||'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
 var g=(ur&&o.ur)?o.ur:o.en,ft=(ur&&o.feat_ur)?o.feat_ur:(o.feat_en||'');var lg=window.ceLogoPick&&o.logo?ceLogoPick(46,o.logo):'';
 return '<div class="card evbn" role="region" aria-label="'+e(g)+'"><div class="evbl">'+lg+'</div><div class="evbt"><b>'+e(g)+'</b>'+(ft?'<div>'+e(ft)+'</div>':'')+'</div></div>'};
(function(){var s=document.createElement('style');s.textContent='.evbn{display:flex;align-items:center;gap:12px;border:1px solid rgba(246,200,95,.6)!important;background:linear-gradient(135deg,rgba(246,200,95,.18),rgba(246,200,95,.04))}.evbl{flex:none;display:flex}.evbt{min-width:0;line-height:1.5}.evbt div{font-size:13px;opacity:.85}';document.head.appendChild(s)})();
;
/* ==== admin-pay.js ==== */
/* Admin: withdrawal methods and a member's saved payout accounts (permission to reuse a locked number). */
let WDMS=null;
function wdmInit(){if(WDMS)return;let r=null;try{r=JSON.parse(sv('wd_methods').text_value||'null')}catch(e){}WDMS=Array.isArray(r)&&r.length?r.map(String):['JazzCash','Easypaisa']}
function wdmCard(){wdmInit();const have=new Set(WDMS);
 return `<div class="card"><b>Withdrawal methods (where members can receive money)</b><div class="mute" style="margin:4px 0 8px">Members choose one of these when they save a withdrawal account. Wallets need a mobile number (03XXXXXXXXX). Banks need an account number or IBAN.</div>
 <div style="display:flex;flex-wrap:wrap;gap:8px">${WDMS.map((m,i)=>`<span class="tag" style="padding:7px 12px;font-size:13px">${esc(m)} <a href="#" aria-label="remove withdrawal method ${esc(m)}" onclick="wdmDel(${i});return false" style="margin-inline-start:6px;color:var(--bad);text-decoration:none">✕</a></span>`).join('')||'<span class="mute">None. Members cannot withdraw.</span>'}</div>
 <label>Add a method</label><div class="row" style="gap:8px"><select id="wdmsel" style="flex:1;min-width:0">${PKB.filter(n=>!have.has(n)).map(n=>`<option>${esc(n)}</option>`).join('')}<option value="__other">Other (type the name)…</option></select>${B('o','Add withdrawal method','wdmAdd()')}</div>
 <div style="margin-top:12px">${B('ok','Save withdrawal methods','wdmSave()')}</div></div>`}
function wdmAdd(){let n=$('wdmsel').value;if(n==='__other'){n=(prompt('Name of the bank or wallet')||'').trim().slice(0,40);if(!n)return}
 if(WDMS.includes(n)){toast('Already added');return}WDMS.push(n);wdmPersist('Method added')}
function wdmDel(i){if(WDMS.length<=1){toast('Keep at least one method');return}WDMS.splice(i,1);wdmPersist('Method removed')}
async function wdmPersist(m){const list=WDMS.slice();const ok=await rpc('admin_set_wd_methods',{p_list:list},m||'Saved');if(ok===true)WDMS=null;else draw()}
async function wdmSave(){if(!WDMS.length){toast('Keep at least one method');return}await rpc('admin_set_wd_methods',{p_list:WDMS},'Saved');WDMS=null}
/* member payout panel */
const pyDate=t=>t?new Date(t).toLocaleString():'';
async function xPay(id){
 xmOpen('Withdrawal accounts','<div class="mute">Loading…</div>');
 const{data,error}=await sb.rpc('admin_user_payouts',{p_user:id});
 if(error){xmOpen('Withdrawal accounts','<div class="card">Could not load: '+esc(error.message)+'<div class="mute">If this says the function does not exist, run SQL section 35 once.</div></div>');return}
 const A=data.accounts||[],T=(data.tries||[]),al=data.allowed||[];
 const acc=A.map(a=>`<div class="card" style="margin:8px 0"><div class="row"><b>${esc(a.label||a.method)}</b><span class="tag">${esc(a.method)}</span></div><div dir="ltr" style="font-size:17px;font-weight:700;margin:4px 0">${esc(a.no)}</div><div class="mute">Name: ${esc(a.name)} · saved ${pyDate(a.at)}</div><div style="margin-top:8px">${B('no','Release number',`pyRel('${id}',${a.id})`)}</div></div>`).join('')||'<div class="mute">No saved account.</div>';
 const tr=T.map(t=>`<div class="card" style="margin:8px 0;border:1px solid #e0a63a"><div dir="ltr" style="font-weight:700">${esc(t.no)}</div><div class="mute">Tried ${pyDate(t.at)}${t.owner_name?' · number belongs to '+esc(t.owner_name):''}</div><div style="margin-top:8px">${t.allowed?'<span class="tag">allowed</span>':B('ok','Allow this number',`pyAllow('${id}','${esc(t.no)}')`)}</div></div>`).join('')||'<div class="mute">No blocked tries.</div>';
 xmOpen('Withdrawal accounts',`<div class="card"><b>How permission works</b><div class="mute" style="margin-top:4px">A number saved by one member is locked to that member. If another account tries to save it, it is blocked and listed below. The member must first contact support and prove the number is theirs. Then tap Allow. Use Release number only when the first owner no longer needs it.</div></div>
 <div class="card"><b>Saved accounts</b>${acc}</div><div class="card"><b>Blocked tries</b>${tr}</div>
 <div class="card"><b>Allow a number</b><div class="mute">Type a number to allow this member to save it.</div><input id="pyno" dir="ltr" maxlength="34" placeholder="03XXXXXXXXX"><div style="margin-top:8px">${B('ok','Allow number',`pyAllow('${id}',($('pyno').value||'').trim())`)}</div>${al.length?'<div class="mute" style="margin-top:8px">Already allowed: '+al.map(esc).join(', ')+'</div>':''}</div>`)}
async function pyAllow(id,no){if(!no){toast('Type a number');return}if(!await uiConfirm('Allow this number?','The member will be able to save '+no+' in their withdrawal accounts. Do this only after support has checked that it is theirs.','Allow'))return;await rpc('admin_allow_payout_number',{p_user:id,p_no:no},'Allowed. The member was notified');xPay(id)}
async function pyRel(id,aid){if(!await uiConfirm('Release this number?','It is removed from this member so that it can be saved on another account. Pending withdrawals are not changed.','Release',true))return;await rpc('admin_release_payout',{p_id:aid},'Released');xPay(id)}
(function(){const s=document.createElement('style');s.textContent=`.ucd{border-radius:18px}.uav{flex:none;width:42px;height:42px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:18px;color:#3a2a00;background:linear-gradient(135deg,#ffe27a,#f5b301)}.uch{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 2px}.uch span{padding:5px 11px;border-radius:99px;font-size:12.5px;font-weight:700;background:rgba(128,128,160,.14)}`;document.head.appendChild(s)})();
;
/* ==== admin-event.js ==== */
/* Admin: logo animation (20 styles) and special-day event (greeting pop-up + event mission). */
let EVA=null,EVL=null,EVO=null,SPO={name:'',prize:'20000',cost:'20',ends:''};
function evInit(){if(EVA!==null)return;const pa=String(sv('brand_anim').text_value||'').split(',');EVA=pa[0]||'';EVL=pa[1]||'';try{EVO=JSON.parse(sv('event_cfg').text_value||'null')}catch(e){EVO=null}EVO=EVO||{on:0,id:'',logo:'',en:'',ur:'',sub_en:'',sub_ur:'',times:1};EVO.feat_en=EVO.feat_en||'';EVO.feat_ur=EVO.feat_ur||''}
const evLogoNow=()=>{const v=(sv('logo_main').text_value||'');return v};
const evName=f=>{const l=(typeof CE_LOGOS!=='undefined'?CE_LOGOS:[]).find(x=>x[0]===f);return l?l[1]:String(f).replace(/^logo-v(\d+)\.png$/,'Event logo $1')};
async function evPush(msg){const j=EVO&&(EVO.id||EVO.on||EVO.en)?JSON.stringify(EVO):'';
 if(window.ROLE==='viewer'){toast('View only: this role cannot change anything');return false}
 const{error}=await sb.rpc('admin_set_brand_event',{p_anim:(EVA||'')+(EVL?','+EVL:''),p_event:j});if(error){toast(error.message);return false}
 try{const c=JSON.parse(localStorage.getItem('ce_ui')||'{}')||{};c.a=EVA||'';c.la=EVL||'';c.ev=j;localStorage.setItem('ce_ui',JSON.stringify(c))}catch(e){}
 if(msg)toast(msg);await load();return true}
async function evAnim(k){evInit();EVA=k;await evPush(k?'Animation applied':'Animation off')}
async function evLoadAnim(k){evInit();EVL=k;await evPush('Loading animation saved')}
function evCard(){evInit();const cur=evLogoNow(),L=window.CE_LA_LIST||[];
 const prev=k=>{const inner=(window.ceLogoRaw?ceLogoRaw(44,/^logo-[vx]\d+\.png$/.test(cur)?cur:undefined,true):'');return k?`<span class="la la-${k}">${inner}</span>`:inner};
 const btn=(k,n)=>`<button aria-label="animation ${esc(n)}" class="${EVA===k?'g':'o'}" style="display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 4px;border-radius:14px;font-size:11px;line-height:1.2" onclick="evAnim('${k}')"><span style="display:flex;height:48px;align-items:center;justify-content:center;overflow:visible">${prev(k)}</span><span>${EVA===k?'✓ ':''}${esc(n)}</span></button>`;
 const occ=Object.keys(window.CE_EV||{});const sel=EVO.logo&&occ.includes(EVO.logo)?EVO.logo:'';
 return `<div class="card"><b>Logo animation</b><div class="mute hlp">Choose how your logo moves everywhere in the app: loading screen, login, header and the greeting. Pick "No animation" for the plain logo.</div>
 <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:12px">${btn('','No animation')}${L.slice(0,20).map(a=>btn(a[0],a[1])).join('')}</div>${L.length>20?`<div style="margin:14px 0 6px"><b>Super animations</b></div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px">${L.slice(20).map(a=>btn(a[0],a[1])).join('')}</div>`:''}</div>
 ${loadSel()}`}
function evOcc(f){evInit();const p=(window.CE_EV||{})[f];if(!p)return;EVO.en=p[0];EVO.ur=p[1];EVO.sub_en=p[2];EVO.sub_ur=p[3];EVO.logo=f;{const t=window.ceEvTpl?ceEvTpl(f):null;if(t){EVO.th=t.th;EVO.feat_en=t.fen;EVO.feat_ur=t.fur;SPO.pts=String(t.pts);SPO.prize=String(t.prize);SPO.cost=String(t.cost)}}if($('ev_en')){$('ev_en').value=p[0];$('ev_ur').value=p[1];$('ev_sen').value=p[2];$('ev_sur').value=p[3]}}
function evRead(){evInit();if($('ev_en')){EVO.en=$('ev_en').value.trim();EVO.ur=$('ev_ur').value.trim();EVO.sub_en=$('ev_sen').value.trim();EVO.sub_ur=$('ev_sur').value.trim()}EVO.times=+($('ev_t')||{}).value||1;if($('ev_th'))EVO.th=$('ev_th').value;if($('ev_fen')){EVO.feat_en=$('ev_fen').value.trim();EVO.feat_ur=$('ev_fur').value.trim()}
 if(!EVO.logo)EVO.logo=/^logo-[vx]\d+\.png$/.test(evLogoNow())?evLogoNow():''}
async function evSave(on){evRead();if(on&&!EVO.en){toast('Write the title in English');return}
 if(on&&!EVO.id)EVO.id=Date.now().toString(36);EVO.on=on?1:0;await evPush(on?'Event is ON':'Event is OFF')}
function evPrev(){evRead();if(!EVO.en){toast('Write the title first');return}if(window.ceEvShow)ceEvShow(Object.assign({},EVO,{id:'preview'}),true)}
async function evAgain(){evRead();if(!EVO.en){toast('Write the title first');return}EVO.id=Date.now().toString(36);EVO.on=1;await evPush('Members will see it again')}

function loadSel(){evInit();const L=window.CE_LA_LIST||[];return `<div class="card"><b>Loading screen animation</b><div class="mute hlp">The logo animation shown while the app opens. Royal is the recommended one: smooth and light, it does not lag on old phones.</div><select id="ev_la" aria-label="loading screen animation" onchange="evLoadAnim(this.value)"><option value="" ${!EVL?'selected':''}>Royal (recommended)</option><option value="none" ${EVL==='none'?'selected':''}>No animation</option>${L.filter(a=>a[0]!=='royal').map(a=>`<option value="${a[0]}" ${EVL===a[0]?'selected':''}>${esc(a[1])}</option>`).join('')}</select></div>`}
/* ===== Special days box: occasion, greeting, special missions, special lucky draw ===== */
const spN=()=>((EVO&&EVO.logo||'').match(/logo-v(\d+)\.png/)||[])[1]||'';
function spPick(f){evInit();evRead();evOcc(f);const p=(window.CE_EV||{})[f]||[];SPO.name=(p[0]?p[0].replace(/[!.]+$/,''):'Special')+' special draw';draw()}
function spCard0(){evInit();const occ=Object.keys(window.CE_EV||{}),k=EVA||'';const em=f=>{const i=window.ceLogoRaw?ceLogoRaw(54,f,true):'';return k?`<span class="la la-${k}">${i}</span>`:i};
 const grid=occ.map(f=>`<button aria-label="occasion ${esc(evName(f))}" class="${EVO.logo===f?'g':'o'}" style="display:flex;flex-direction:column;align-items:center;gap:7px;padding:10px 4px;border-radius:14px;font-size:11px;line-height:1.2" onclick="spPick('${f}')"><span style="display:flex;height:58px;align-items:center;justify-content:center">${em(f)}</span><span>${EVO.logo===f?'✓ ':''}${esc(evName(f))}</span></button>`).join('');
 const sm=(CEM||[]).filter(m=>/^ev:/.test(m.icon||'')),form=(CEMF&&/^ev:/.test(CEMF.icon||''))?ceMForm():'';
 const mlist=sm.map(m=>`<div class="card" style="margin:8px 0;${m.active?'':'opacity:.6'}"><div class="row"><b>${ceIc(m.icon)} ${esc(m.title)}</b><span class="tag">${m.reward_points} pts</span></div><div class="row" style="justify-content:flex-start;gap:8px;margin-top:8px">${B('o','Edit mission','ceMEdit('+m.id+')')}${B('o',m.active?'Hide mission':'Show mission','ceMToggle('+m.id+')')}${B('no','Delete mission','ceMDel('+m.id+')')}</div></div>`).join('')||'<div class="mute">No special missions yet.</div>';
 return `<div class="card hlp"><div>Special days: pick an occasion (Eid, Ramadan, winter, new year...). It sets the logo, the greeting and the special missions and lucky draw. Each logo plays the animation you chose. Choosing the Classic logo means no event.</div><div class="mute" dir="rtl" style="text-align:right;margin-top:6px">خاص دن: موقع چنیں (عید، رمضان، سردی، نیا سال...)۔ اسی کے مطابق لوگو، مبارکباد، خصوصی مشن اور خصوصی لکی ڈرا بنتے ہیں۔ کلاسک لوگو یعنی کوئی ایونٹ نہیں۔</div></div>
 <div class="card"><b>1. Choose the occasion</b><div class="mute hlp">One tap fills the greeting, the website colour, the mission reward and the lucky draw. You can change anything after.</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:10px">${grid}</div></div>
 ${EVO.logo?`<div class="card" style="border:2px solid var(--gold)"><b>⚡ Quick start</b><div class="mute hlp">Ready: greeting, colour and texts are filled. Turn it on now, or change them below first.</div><div class="row" style="justify-content:flex-start;gap:8px;margin-top:8px">${B('ok','Turn on now','evSave(1)')}${B('o','Preview greeting','evPrev()')}</div></div>`:''}<div class="card"><b>2. Greeting for members</b>
 <label>Title in English</label><input id="ev_en" maxlength="60" value="${esc(EVO.en)}"><label>Title in Urdu</label><input id="ev_ur" maxlength="60" dir="rtl" value="${esc(EVO.ur)}">
 <label>Message in English</label><input id="ev_sen" maxlength="160" value="${esc(EVO.sub_en)}"><label>Message in Urdu</label><input id="ev_sur" maxlength="160" dir="rtl" value="${esc(EVO.sub_ur)}">
 <label>What is special this time (English)</label><input id="ev_fen" maxlength="200" placeholder="e.g. Eid special missions and a cheap special lucky draw with big prizes" value="${esc(EVO.feat_en)}">
 <label>What is special this time (Urdu)</label><input id="ev_fur" maxlength="200" dir="rtl" value="${esc(EVO.feat_ur)}">
 <label>Website colour while this event is ON</label><select id="ev_th"><option value="" ${!EVO.th?'selected':''}>Keep my normal theme</option>${(window.CE_THEMES||[]).filter(t=>t.n>=11||t.id==='pearl').map(t=>`<option value="${t.id}" ${EVO.th===t.id?'selected':''}>${esc(t.en)} (white)</option>`).join('')}${(window.CE_THEMES||[]).filter(t=>t.n<11&&t.id!=='pearl').map(t=>`<option value="${t.id}" ${EVO.th===t.id?'selected':''}>${esc(t.en)}</option>`).join('')}</select><div class="mute hlp">The whole website wears this colour only while the event is ON. When you turn it off, everything goes back to normal.</div>
 <label>How many times to show it to each member</label><select id="ev_t">${[1,2,3].map(n=>`<option ${+EVO.times===n?'selected':''} value="${n}">${n} ${n>1?'times':'time'}</option>`).join('')}</select>
 <div class="mute hlp" style="margin-top:6px">Status: <b>${EVO.on?'ON, members will see it':'OFF'}</b></div>
 <div class="row" style="justify-content:flex-start;gap:8px;margin-top:10px">${B('ok','Save and turn on event','evSave(1)')}${B('o','Preview greeting','evPrev()')}${B('no','Turn off event','evSave(0)')}${B('o','Show again to everyone','evAgain()')}</div></div>
 <div class="card"><b>3. Special missions</b><div class="mute hlp">Missions marked with the event logo and a Special event badge.</div>${form||mlist}<div class="row" style="justify-content:flex-start;margin-top:8px">${B('g','+ New special mission','spNewM()')}</div></div>
 <div class="card"><b>4. Special lucky draw</b><div class="mute hlp">A draw with the event logo. Make entry cheap and the prize big to make the day exciting.</div>
 <label>Draw name</label><input id="sp_n" maxlength="60" value="${esc(SPO.name)}" placeholder="e.g. Eid special draw"><div class="row" style="flex-wrap:nowrap;gap:8px"><div style="flex:1"><label>Prize (points)</label><input id="sp_p" inputmode="numeric" value="${esc(SPO.prize)}"></div><div style="flex:1"><label>Entry cost (points)</label><input id="sp_c" inputmode="numeric" value="${esc(SPO.cost)}"></div></div>
 <label>Ends at (optional)</label><input id="sp_e" type="datetime-local" value="${esc(SPO.ends)}"><div style="margin-top:10px">${B('g','Create special lucky draw','spDraw()')}</div></div>`}

let SPSEC={};
function spTog(n){SPSEC[n]=!SPSEC[n];draw()}
function spCard(){
 const R=spCard0(),M=['<div class="card"><b>1. ','<div class="card" style="border:2px solid var(--gold)"><b>⚡ Quick','<div class="card"><b>2. ','<div class="card"><b>3. ','<div class="card"><b>4. '],ix=M.map(m=>R.indexOf(m));
 if(ix.some(i=>i<0))return R;
 const T=[['🎭','1. Choose the occasion','Ramadan, Eid, winter, new year…'],null,['💬','2. Greeting for members','Title, message, colour and turn the event on or off'],['🎯','3. Special missions','Missions with the event logo'],['🎰','4. Special lucky draw','A draw with the event logo']];
 const seg=(a,b)=>R.slice(ix[a],a===4?R.length:ix[b]);
 const btn=(n,i)=>`<div class="card"><div class="row" style="flex-wrap:nowrap"><div style="flex:1;min-width:0"><b>${T[i][0]} ${T[i][1]}</b><div class="mute" style="font-size:12.5px;margin-top:2px">${T[i][2]}</div></div>${B(SPSEC[n]?'o':'ok',SPSEC[n]?'Close':'Open',"spTog("+n+")")}</div></div>`;
 return R.slice(0,ix[0])+btn(1,0)+(SPSEC[1]?seg(0,1):'')+seg(1,2)+btn(2,2)+(SPSEC[2]?seg(2,3):'')+btn(3,3)+(SPSEC[3]?seg(3,4):'')+btn(4,4)+(SPSEC[4]?seg(4,4):'')}
function spNewM(){evRead();if(!(window.CEM)){toast('Loading missions, try again');return}const n=spN();const t=EVO.en?EVO.en.replace(/[!.]+$/,'')+' special mission':'Special mission';ceMNewForm();CEMF.title=t;CEMF.title_ur=EVO.ur?EVO.ur.replace(/[!۔.]+$/,'')+' کا خصوصی مشن':'';CEMF.icon=n?('ev:'+n):'ev:3';CEMF.reward_points=+(SPO.pts||300);CEMF.rules=[{type:'tasks',target:3}];ceMRedraw()}
async function spDraw(){const nm=($('sp_n').value||'').trim(),p=+$('sp_p').value,c=+$('sp_c').value,e=$('sp_e').value;SPO={name:nm,prize:String(p||''),cost:String(c||''),ends:e};
 const n=spN();if(!n){toast('Choose an occasion first');return}if(nm.length<3){toast('Write the draw name');return}if(!(p>0)||!(c>=0)){toast('Enter prize and entry cost');return}
 if(!await uiConfirm('Create special lucky draw?',nm+' · prize '+p+' pts · entry '+c+' pts','Create'))return;
 await rpc('admin_create_draw',{p_title:nm+'|logo-v'+n+'.png',p_prize:p,p_cost:c,p_ends:e?new Date(e).toISOString():null},'Special lucky draw created')}
if(SO.spec===undefined)SO.spec=false;
{const _svE=settingsV;settingsV=function(){const h=_svE();if(CEM===null&&window.ceMLoad)ceMLoad().then(()=>{if(tab==='settings')ceMRedraw()});
 const g=grp('spec','🎉','c3','Special days','Eid, winter, new year: greeting, special missions and special lucky draw',spCard());const m='<div class="card"><button class="o" onclick="sb.auth.signOut()';return h.includes(m)?h.replace(m,g+m):h+g}}
;
/* ==== admin-tools.js ==== */
/* ===== admin-tools.js: "Growth and insights" box: offerwall report, week compare, bulk approve, activity log, backup reminder ===== */
(function(){
 const money=n=>Number(n||0).toLocaleString('en-US',{maximumFractionDigits:2});
 const whenS=s=>{try{return new Date(s).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}catch(e){return ''}};
 const days=ts=>Math.floor((Date.now()-ts)/864e5);

 /* ---- activity log: the server already writes down the important actions (settings, withdrawals, draws, roles, resets). Owner reads it here ---- */
 window.tlLog=async function(){
  if(window.ROLE&&window.ROLE!=='owner'){toast('Only the owner can read the activity log');return}
  xmOpen('Activity log','<div class="mute">Loading…</div>');
  const r=await sb.rpc('admin_log_list');
  if(r.error){xmOpen('Activity log','<div class="card">Could not load: '+esc(r.error.message)+'<div class="mute">Run SQL part 5 (section 38) if it says the function does not exist.</div></div>');return}
  const d=r.data||[];
  xmOpen('Activity log (last '+d.length+')',d.length?d.map(x=>'<div class="card xmr"><div class="row" style="justify-content:space-between;gap:8px"><b>'+esc(x.action)+'</b><span class="mute" style="font-size:12px">'+whenS(x.at)+'</span></div><div class="mute">'+esc(x.actor_email||'?')+'</div><div class="mute" style="font-size:11px;word-break:break-all">'+esc(x.detail||'')+'</div></div>').join(''):'<div class="card mute">Nothing recorded yet.</div>')};

 /* ---- offerwall report by partner ---- */
 window.tlOffers=async function(){
  xmOpen('Offerwall report','<div class="mute">Loading…</div>');
  const r=await sb.rpc('admin_offer_events');
  if(r.error){xmOpen('Offerwall report','<div class="card">Could not load: '+esc(r.error.message)+'</div>');return}
  const d=r.data||[];if(!d.length){xmOpen('Offerwall report','<div class="card mute">No offer payments yet. This report fills in once a partner confirms offers.</div>');return}
  const by={};d.forEach(x=>{const k=x.network||'?',o=by[k]||(by[k]={n:0,usd:0,rev:0,pts:0,u:new Set()});const rv=/revers|charge/i.test(x.status||'');o.n++;if(rv)o.rev++;else{o.usd+=Number(x.payout_usd||0);o.pts+=Number(x.points||0)}o.u.add(x.user_id)});
  const rows=Object.keys(by).sort((a,b)=>by[b].usd-by[a].usd).map(k=>{const o=by[k],rate=o.n?Math.round(o.rev*100/o.n):0;
   return '<div class="card xmr"><div class="row" style="justify-content:space-between"><b>'+esc(k)+'</b><span class="tag">$'+money(o.usd)+'</span></div><div class="mute">'+o.n+' offers · '+o.u.size+' members · '+money(o.pts)+' pts paid out</div><div class="mute" style="color:'+(rate>=20?'#e11d48':'inherit')+'">Reversed: '+o.rev+' ('+rate+'%)'+(rate>=20?' ⚠ high, check this partner':'')+'</div></div>'}).join('');
  const tot=Object.values(by).reduce((a,o)=>a+o.usd,0);
  xmOpen('Offerwall report','<div class="mute" style="margin-bottom:8px">Based on the last '+d.length+' offer records. Total confirmed: <b>$'+money(tot)+'</b></div>'+rows)};

 /* ---- this week against last week ---- */
 window.tlWeek=async function(){
  xmOpen('This week vs last week','<div class="mute">Loading…</div>');
  const r=await sb.rpc('admin_report',{p_days:14});
  if(r.error||!r.data||!r.data.days){xmOpen('This week vs last week','<div class="card">Could not load the report.</div>');return}
  const ds=r.data.days.slice().sort((a,b)=>String(a.day)<String(b.day)?-1:1),a=ds.slice(-7),b=ds.slice(-14,-7);
  const sum=(l,k)=>l.reduce((s,x)=>s+(+x[k]||0),0);
  const M=[['New members','signups',''],['Deposits (PKR)','deposits',''],['Withdrawals paid (PKR)','withdrawals',''],['Offerwall (USD)','offer_usd','']];
  xmOpen('This week vs last week',M.map(m=>{const t=sum(a,m[1]),p=sum(b,m[1]),ch=p?Math.round((t-p)*100/p):(t?100:0),good=ch>=0;
   return '<div class="card xmr"><div class="mute">'+m[0]+'</div><div class="row" style="justify-content:space-between;align-items:baseline"><b style="font-size:22px">'+money(t)+'</b><span style="font-weight:800;color:'+(good?'#12994a':'#e11d48')+'">'+(ch>0?'▲ +':ch<0?'▼ ':'● ')+ch+'%</span></div><div class="mute" style="font-size:12px">last week: '+money(p)+'</div></div>'}).join('')+'<div class="mute" style="margin-top:6px;font-size:12px">Last 7 days compared with the 7 days before. Withdrawals are a cost, so more is not "better" there.</div>')};

 /* ---- approve many at once (deposits and proofs). Withdrawals stay one by one on purpose: each needs its own transaction ID ---- */
 const pend=()=>({dep:(D.dep||[]),subs:(D.subs||[]).filter(s=>(D.task[s.task_id]||{}).owner===null)});
 window.tlBulk=async function(kind){
  if(window.ROLE==='viewer'){toast('View only: this role cannot change anything');return}
  const p=pend(),list=kind==='dep'?p.dep:p.subs;
  if(!list.length){toast('Nothing is waiting here');return}
  const tot=kind==='dep'?' (total PKR '+money(list.reduce((s,x)=>s+(+x.amount_pkr||0),0))+')':'';
  if(!await uiConfirm('Approve all '+list.length+' '+(kind==='dep'?'deposits':'proofs')+'?','Check them first. This approves every one now'+tot+' and cannot be undone in one tap.','Approve all',false))return;
  let ok=0,bad=0;
  for(const x of list){try{const r=await sb.rpc(kind==='dep'?'review_deposit':'review_submission',{p_id:x.id,p_ok:true});if(r.error)bad++;else ok++}catch(e){bad++}}
  toast(ok+' approved'+(bad?', '+bad+' failed':''));try{await load()}catch(e){}};

 /* ---- backup reminder ---- */
 const bk=()=>{try{return +localStorage.getItem('ce_bk')||0}catch(e){return 0}};
 const bkLine=()=>{const t=bk();if(!t)return '<span style="color:#e11d48;font-weight:700">⚠ No backup made on this device yet</span>';const d=days(t);return d>=7?'<span style="color:#e11d48;font-weight:700">⚠ Last backup '+d+' days ago</span>':'<span style="color:#12994a;font-weight:700">✓ Last backup '+(d?d+' days ago':'today')+'</span>'};

 window.tlCard=function(){
  const p=pend(),B2=(c,l,f)=>'<button class="'+c+'" onclick="'+f+'">'+l+'</button>';
  return '<div class="card hlp">Useful extras: see how each offerwall partner performs, compare this week with last week, approve many items at once, read what the team changed, and keep your backups fresh.</div>'
   +'<div class="card"><b>Reports</b><div class="mute hlp">Both reports read your live data.</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">'+B2('o','Offerwall report','tlOffers()')+B2('o','Week compare','tlWeek()')+'</div></div>'
   +'<div class="card"><b>Approve many at once</b><div class="mute hlp">Waiting now: '+p.dep.length+' deposits, '+p.subs.length+' proofs. Withdrawals are not here on purpose: each one needs its own transaction ID.</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">'+B2('ok','Approve all deposits','tlBulk(\'dep\')')+B2('ok','Approve all proofs','tlBulk(\'subs\')')+'</div></div>'
   +'<div class="card"><b>Activity log</b><div class="mute hlp">The server writes down important actions (settings, withdrawals, draws, team roles, resets): who and when. Small actions such as approving one proof are not all recorded. Only the owner can read it.</div><div style="margin-top:8px">'+B2('o','Open activity log','tlLog()')+'</div></div>'
   +'<div class="card"><b>Backup</b><div class="mute" style="margin:4px 0 8px">'+bkLine()+'</div>'+B2('o','Download a backup now','xBackup()')+'</div>'};

 const _t=settingsV;
 settingsV=function(){const h=_t();const g=grp('tools','🧰','c0','Growth and insights','Offerwall report, week compare, approve many, activity log, backup reminder',tlCard());const m='<div class="card"><button class="o" onclick="sb.auth.signOut()';return h.includes(m)?h.replace(m,g+m):h+g};
})();
;
/* ==== admin-king.js ==== */
/* ===== admin-king.js: the admin Gmail lives only in the Control Room. Bell with the latest events, admin shown as King on top of the user list, "App" card in Settings ===== */
(function(){
 const whenS=s=>{try{return new Date(s).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}catch(e){return ''}};
 const ts=x=>{const t=new Date(x.created_at||x.at||x.updated_at||0).getTime();return isNaN(t)?0:t};
 const money=n=>Number(n||0).toLocaleString('en-US',{maximumFractionDigits:2});
 const pend=()=>{const rev=(D.tasks||[]).filter(t=>t.status==='review');return{dep:D.dep||[],wd:D.wd||[],subs:D.subs||[],rev:rev,disp:D.disp||[],chat:(typeof unreadA==='function'?unreadA():0)}};
 const cnt=()=>{const p=pend();return p.dep.length+p.wd.length+p.subs.length+p.rev.length+p.disp.length+p.chat};

 /* ---- the latest events, newest first ---- */
 function feed(){
  const f=[],p=pend(),weekAgo=Date.now()-7*864e5;
  p.dep.forEach(d=>f.push({t:ts(d),ic:'💳',x:'Deposit PKR '+money(d.amount_pkr)+' from '+nm(d.user_id),tab:'inbox'}));
  p.wd.forEach(w=>f.push({t:ts(w),ic:'💸',x:'Withdrawal request PKR '+money(w.amount_pkr||w.pkr)+' by '+nm(w.user_id),tab:'inbox'}));
  p.subs.forEach(s=>f.push({t:ts(s),ic:'🧾',x:'New task proof from '+nm(s.user_id),tab:'inbox'}));
  p.rev.forEach(t=>f.push({t:ts(t),ic:'⭐',x:'Task waiting for review: '+esc(t.title),tab:'inbox'}));
  p.disp.forEach(s=>f.push({t:ts(s),ic:'⚖️',x:'Proof dispute from '+nm(s.user_id),tab:'inbox'}));
  (D.users||[]).filter(u=>!u.is_admin&&ts(u)>weekAgo).slice(0,10).forEach(u=>f.push({t:ts(u),ic:'👤',x:'New member joined: '+esc(u.name||'Member'),tab:'users'}));
  if(p.chat)f.push({t:Date.now(),ic:'💬',x:p.chat+' unread chat message'+(p.chat>1?'s':''),tab:'msgs'});
  return f.sort((a,b)=>b.t-a.t).slice(0,40)}
 function alertCard(P0){
  const on=!!(P0&&P0.on),known=!!(P0&&P0.known),ok=('serviceWorker' in navigator)&&('PushManager' in window)&&('Notification' in window);
  const st=!ok?'<span class="mute" style="font-size:12px">This browser cannot show phone alerts.</span>':on?'<button class="o" onclick="ceAlertsOff()">Turn off</button>':'<button class="g" onclick="xmClose();window.ceAlertsOn&&ceAlertsOn()">Turn on</button>';
  return '<div class="card" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:10px"><div style="flex:1;min-width:150px"><b>Phone alerts '+(on?'<span style="color:#12994a">· On ✅</span>':(known?'· Off':''))+'</b><div class="mute" style="font-size:12px">'+(on?'This phone gets a sound and a banner for every new event.':'Get a sound and a banner on this phone for every new event.')+'</div></div>'+st+'</div>'}
 let BF=null;
 function bellBody(P0){const f=BF||feed();
  return alertCard(P0)+(f.length?f.map((x,i)=>'<button class="card bellr" onclick="xmClose();tab=\''+x.tab+'\';draw();scrollTo(0,0)"><span class="bl-ic">'+x.ic+'</span><span class="bl-tx">'+x.x+(x.t?'<small>'+whenS(x.t)+'</small>':'')+'</span><span class="bl-ch">›</span></button>').join(''):'<div class="card mute" style="text-align:center">✅ Nothing new. You are all caught up.</div>')}
 window.ceBellRefresh=function(){const m=document.getElementById('xm');if(!m||!/Notifications/.test(m.textContent||''))return;xmOpen('🔔 Notifications',bellBody(window.ceAlertsInfo&&ceAlertsInfo()))};
 window.ceBell=function(){
  BF=feed();xmOpen('🔔 Notifications',bellBody(window.ceAlertsInfo&&ceAlertsInfo()));
  if(window.ceAlertsCheck)ceAlertsCheck().then(function(){ceBellRefresh()})};
 function bell(){
  const n=document.getElementById('hnav');if(!n)return;
  let b=document.getElementById('hbell');
  if(!b){n.insertAdjacentHTML('afterbegin','<button id="hbell" class="o" aria-label="Notifications" onclick="ceBell()">🔔<i class="nbg" id="hbn"></i></button>');b=document.getElementById('hbell')}
  const c=cnt(),e=document.getElementById('hbn');if(e){e.textContent=c>99?'99+':c;e.style.display=c?'flex':'none'}}

 /* ---- the admin Gmail shown as King, always first ---- */
 const _uc=userCard;
 userCard=function(u){let h=_uc(u);if(!u.is_admin)return h;
  h=h.replace('class="card ucd"','class="card ucd king"').replace('<span class="tag">admin</span>','<span class="kingt">👑 Admin · King</span>').replace(/<span class="uav"([^>]*)>[^<]*<\/span>/,'<span class="uav"$1>👑</span>');return h};
 const _uv=usersV;
 usersV=function(){UR.sort((a,b)=>(b.is_admin?1:0)-(a.is_admin?1:0));return _uv()};
 const _fu=fetchUsers;
 fetchUsers=async function(){await _fu.apply(this,arguments);
  try{if(!UR.some(u=>u.is_admin)&&!UQ){const r=await sb.from('profiles').select(UCOLS).eq('is_admin',true).limit(3);if(r.data&&r.data.length){r.data.forEach(u=>{EM[u.id]=u.email||'';NM[u.id]=u.name});UR=r.data.concat(UR)}}}catch(e){}};

 /* ---- Settings: App card (link, build). The admin Gmail never opens the member app. ---- */
 const base=()=>location.origin+location.pathname.replace(/admin\.html$/,'').replace(/[^/]*$/,'');
 window.ceCopyAppLink=async function(){const l=base();try{await navigator.clipboard.writeText(l);toast('App link copied')}catch(e){toast(l)}};
 window.ceShareAppLink=async function(){const l=base();try{if(navigator.share){await navigator.share({title:'CrownEarn',url:l});return}}catch(e){return}ceCopyAppLink()};
 function appCard(){const l=base();
  return '<div class="card"><b>👑 App for members</b><div class="mute" style="margin:6px 0 8px">The members\' app runs with member Gmail accounts. Your admin Gmail opens only this Control Room, so the two never mix.</div>'
   +'<div class="card" style="word-break:break-all;font-size:13px;margin:0 0 8px">'+esc(l)+'</div>'
   +'<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="o" onclick="ceCopyAppLink()">Copy app link</button><button class="g" onclick="ceShareAppLink()">Share app link</button></div>'
   +'<div class="mute" style="margin-top:10px;font-size:12px">CrownEarn · build '+(window.CE_BUILD||'83')+'</div></div>'}
 const _s=settingsV;
 settingsV=function(){const h=_s();const g=grp('appinfo','📱','c2','App','Member app link, share and version',appCard());const m='<div class="card"><button class="o" onclick="sb.auth.signOut()';return h.includes(m)?h.replace(m,g+m):h+g};

 /* ---- look ---- */
 const st=document.createElement('style');st.textContent='nav button{overflow:visible!important}#hbell{position:relative;overflow:visible!important;font-size:18px;padding:8px 12px;margin-top:6px}#hbell .nbg{top:-5px;right:-5px}header,header *{overflow:visible}.bellr{display:flex;align-items:center;gap:12px;width:100%;text-align:left;margin:0 0 8px}.bellr .bl-ic{font-size:22px;flex:none}.bellr .bl-tx{flex:1;min-width:0;font-weight:600;color:var(--ink)!important;-webkit-text-fill-color:var(--ink);text-align:left}.bellr .bl-tx small{display:block;font-weight:400;opacity:.6;margin-top:2px}.bellr .bl-ch{opacity:.45;font-size:22px}.card.king{border:1.5px solid #e0a63a;background:linear-gradient(135deg,rgba(224,166,58,.18),rgba(224,166,58,.04));box-shadow:0 6px 18px rgba(224,166,58,.25)}.kingt{display:inline-block;padding:2px 10px;border-radius:999px;background:linear-gradient(90deg,#e0a63a,#f6d36b);color:#3b2a00;font-weight:800;font-size:12px}.card.king .uav{background:linear-gradient(135deg,#f6d36b,#e0a63a)!important;font-size:22px}';
 document.head.appendChild(st);
 const _d=draw;draw=function(){_d.apply(this,arguments);try{bell()}catch(e){}};
 try{bell()}catch(e){}
})();
;
/* ==== admin-promo.js ==== */
/* ===== admin-promo.js: Register bonus, Lucky spin boxes, Promo codes (Settings > Earning tools) ===== */
(function(){
 var h=function(s){return esc(s==null?'':s)};
 Object.assign(NUM,{reg_bonus_pts:'Register bonus: points a new member gets when signing up'});

 /* ----- Register bonus ----- */
 function regCard(){
  var on=Number(sv('reg_bonus_on').value)===1;
  return '<div class="card"><div class="row" style="flex-wrap:nowrap"><div style="flex:1"><b>Register bonus: '+(on?'<span style="color:#12994a">ON</span>':'<span style="color:#e11d48">OFF</span>')+'</b><div class="mute hlp">When it is ON, every new member gets the points below as soon as they sign up. Turn it OFF and new members get nothing. A new account on a phone that already has another account never gets it (this stops fake accounts).</div></div>'
   +'<button class="'+(on?'ok':'o')+'" onclick="regToggle('+(on?0:1)+')">'+(on?'On · tap to turn off':'Off · tap to turn on')+'</button></div></div>'+numC('reg_bonus_pts')+instCard()}
 function instCard(){var on=Number(sv('reg_bonus_install').value)!==0;
  return '<div class="card"><div class="row" style="flex-wrap:nowrap"><div style="flex:1"><b>Bonus needs app install: '+(on?'<span style="color:#12994a">YES</span>':'<span style="color:#e11d48">NO</span>')+'</b><div class="mute hlp" dir="rtl" style="font:500 13px/1.9 \'Noto Naskh Arabic\',serif">YES ہو تو ممبر کو ویلکم بونس صرف ایپ انسٹال کرنے پر ملتا ہے۔ NO ہو تو رجسٹر کے بعد پاپ اپ میں Claim دبانے پر مل جاتا ہے۔</div></div><button class="'+(on?'ok':'o')+'" onclick="regInst('+(on?0:1)+')">'+(on?'Install needed':'Install not needed')+'</button></div></div>'}
 window.regInst=async function(v){await rpc('set_setting',{p_key:'reg_bonus_install',p_value:v},v?'Bonus now needs app install':'Bonus no longer needs app install')};
 window.regToggle=async function(v){await rpc('set_setting',{p_key:'reg_bonus_on',p_value:v},v?'Register bonus is ON':'Register bonus is OFF')};

 /* ----- Lucky spin ----- */
 var SPD=null;
 function spRead(){
  var a=[];try{var t=sv('spin_cfg').text_value;if(t)a=JSON.parse(t)}catch(e){}
  if(!Array.isArray(a))a=[];
  return{on:Number(sv('spin_on').value)===1,price:Number(sv('spin_price').value)||0,max:Number(sv('spin_max_day').value)||0,boxes:a.map(function(x){return{p:Number(x.p)||0,w:Number(x.w)||0}})}}
 function spCard(){
  if(!SPD)SPD=spRead();
  var tot=0,ev=0;SPD.boxes.forEach(function(b){tot+=b.w;ev+=b.p*b.w/100});
  var rows=SPD.boxes.map(function(b,i){
   return '<div style="display:grid;grid-template-columns:auto 1fr 1fr auto;gap:6px;align-items:center;margin-top:6px"><b style="min-width:54px">Box '+(i+1)+'</b>'
    +'<input type="number" min="0" max="100000" inputmode="numeric" aria-label="Points in box '+(i+1)+'" value="'+b.p+'" oninput="spSet('+i+',\'p\',this.value)">'
    +'<input type="number" min="0" max="100" step="0.1" inputmode="decimal" aria-label="Chance percent of box '+(i+1)+'" value="'+b.w+'" oninput="spSet('+i+',\'w\',this.value)">'
    +'<button class="o" aria-label="remove box" onclick="spDel('+i+')">✕</button></div>'}).join('');
  var price=Number(SPD.price)||0,net=Math.round((price-ev)*10)/10;
  return '<div class="card"><div class="row" style="flex-wrap:nowrap"><div style="flex:1"><b>Lucky spin: '+(SPD.on&&price>=1?'<span style="color:#12994a">ON</span>':'<span style="color:#e11d48">OFF</span>')+'</b><div class="mute hlp">Every spin costs the member points. YOU set the price of one spin, how many boxes (2 to 8), the points in each box and the chance (percent) of each box. Members see the points on the wheel but never the percentages. The spin works only when it is ON and the price is 1 or more.</div></div>'
   +'<button class="'+(SPD.on?'ok':'o')+'" onclick="spOn()">'+(SPD.on?'Spin is ON':'Spin is OFF')+'</button></div>'
   +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px;align-items:end"><div><label style="margin-top:0">Price of one spin (points)</label><input type="number" min="0" max="1000000" inputmode="numeric" value="'+price+'" oninput="spPrice(this.value)"></div>'
   +'<div><label style="margin-top:0">Spins per member per day (0 = no limit)</label><input type="number" min="0" max="1000" inputmode="numeric" value="'+(Number(SPD.max)||0)+'" oninput="spMax(this.value)"></div></div>'
   +'<div class="mute" style="margin-top:8px;font-size:12px">Box · points · chance %</div>'+rows
   +'<div style="margin-top:10px;padding:10px;border-radius:12px;background:rgba(127,127,127,.10);font-size:13px">Chances add up to <b style="color:'+(tot>100.0001?'#e11d48':'inherit')+'">'+(Math.round(tot*100)/100)+'%</b> (must be 100 or less). Average prize per spin: <b>'+(Math.round(ev*10)/10)+'</b> points · price: <b>'+price+'</b>'
   +(price>=1?'<br><span style="color:'+(net>=0?'#12994a':'#e11d48')+'">'+(net>=0?'On average the site keeps '+net+' points per spin.':'On average a member WINS '+(-net)+' points per spin. Raise the price or lower the prizes.')+'</span>':'<br><span style="color:#e11d48">Set a price of 1 or more to switch the spin on.</span>')+'</div>'
   +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px"><button class="o" onclick="spAdd()" '+(SPD.boxes.length>=8?'disabled':'')+'>+ Add a box</button><button class="g" onclick="spSave()">Save spin</button></div><div style="margin-top:8px"><button class="o w" style="width:100%" onclick="spStats(7)">Spin results</button></div></div>'}
 window.spStats=async function(days){
  var r=await sb.rpc('admin_spin_stats',{p_days:days});if(r.error||!r.data){toast((r.error&&r.error.message)||'Could not load');return}
  var d=r.data,n=function(x){return Number(x||0).toLocaleString()},net=(Number(d.fees)||0)-(Number(d.prizes)||0);
  var top=(d.top||[]).map(function(t){return '<div class="row" style="justify-content:space-between;padding:6px 0;border-top:1px solid rgba(127,127,127,.18)"><span>'+esc(t.name||'member')+'</span><span class="mute">paid '+n(t.paid)+' · won '+n(t.won)+' · <b style="color:'+(Number(t.net)>0?'#12994a':'#e11d48')+'">'+(Number(t.net)>0?'+':'')+n(t.net)+'</b></span></div>'}).join('')||'<div class="mute">No spins yet.</div>';
  xmOpen('Spin results · last '+d.days+' days','<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><div class="card" style="margin:0"><div class="mute">Spins</div><b style="font-size:22px">'+n(d.spins)+'</b></div><div class="card" style="margin:0"><div class="mute">Members who spun</div><b style="font-size:22px">'+n(d.players)+'</b></div><div class="card" style="margin:0"><div class="mute">Points paid by members</div><b style="font-size:22px">'+n(d.fees)+'</b></div><div class="card" style="margin:0"><div class="mute">Prizes given</div><b style="font-size:22px">'+n(d.prizes)+'</b></div></div>'
   +'<div class="card" style="margin:10px 0 0"><div class="mute">Site result (paid minus prizes)</div><b style="font-size:22px;color:'+(net>=0?'#12994a':'#e11d48')+'">'+(net>0?'+':'')+n(net)+' points</b></div>'
   +'<div style="margin-top:10px"><b>Best results by members (most points won)</b>'+top+'</div>'
   +'<div class="row" style="margin-top:10px"><button class="o" onclick="spStats(7)">7 days</button><button class="o" onclick="spStats(30)">30 days</button><button class="o" onclick="spStats(365)">1 year</button></div>')};
 window.spPrice=function(v){if(!SPD)return;SPD.price=Math.max(0,Math.floor(Number(v)||0))};
 window.spMax=function(v){if(!SPD)return;SPD.max=Math.max(0,Math.floor(Number(v)||0))};
 window.spSet=function(i,k,v){if(!SPD)return;SPD.boxes[i][k]=Number(v)||0};
 window.spAdd=function(){if(!SPD)SPD=spRead();if(SPD.boxes.length>=8)return;SPD.boxes.push({p:10,w:0});draw()};
 window.spDel=function(i){if(!SPD)return;SPD.boxes.splice(i,1);draw()};
 window.spOn=function(){if(!SPD)SPD=spRead();SPD.on=!SPD.on;draw()};
 window.spSave=async function(){
  if(!SPD)SPD=spRead();
  var tot=0;SPD.boxes.forEach(function(b){tot+=b.w});
  if(tot>100.0001){toast('The chances add up to '+(Math.round(tot*100)/100)+'%. Make it 100 or less.');return}
  if(SPD.on&&SPD.boxes.length<2){toast('Add at least 2 boxes first');return}
  if(SPD.on&&tot<=0){toast('Give at least one box a chance');return}
  if(SPD.on&&(Number(SPD.price)||0)<1){toast('Set the price of one spin (1 point or more) first');return}
  var ok0=await rpc('admin_set_spin_price',{p_price:Math.floor(Number(SPD.price)||0),p_max:Math.floor(Number(SPD.max)||0)});if(ok0!==true)return;
  var ok=await rpc('admin_set_spin',{p_on:SPD.on,p_boxes:SPD.boxes.map(function(b){return{p:Math.round(b.p),w:b.w}})},'Lucky spin saved');
  if(ok===true){SPD=null;draw()}};

 /* ----- Promo codes ----- */
 var PRL=null,PRBUSY=false,PRNEW=null;
 function prLoad(force){
  if(PRBUSY||(PRL&&!force))return;PRBUSY=true;
  sb.rpc('admin_list_promos').then(function(r){PRBUSY=false;PRL=r.error?[]:(r.data||[]);if(r.error)toast(r.error.message);if(tab==='settings')draw()},function(){PRBUSY=false;PRL=[]})}
 function st(p){
  if(!p.active)return['Paused','#6b7280'];
  if(p.exp&&new Date(p.exp)<new Date())return['Expired','#e11d48'];
  if(p.used>=p.max)return['Fully used','#b45309'];return['Active','#12994a']}
 function prCard(){
  prLoad(false);
  var list=PRL===null?'<div class="mute" style="padding:8px">Loading…</div>':(PRL.length?PRL.map(function(p){var s=st(p);
   return '<div class="card" style="margin-top:8px"><div class="row" style="flex-wrap:nowrap"><b dir="ltr" style="letter-spacing:1px">'+h(p.code)+'</b><span class="tag" style="background:'+s[1]+'22;color:'+s[1]+'">'+s[0]+'</span></div>'
    +'<div class="mute" style="margin-top:4px">'+p.points+' points · used '+p.used+' of '+p.max+(p.exp?' · until '+new Date(p.exp).toLocaleDateString('en-GB',{day:'numeric',month:'short'}):'')+(p.note?' · '+h(p.note):'')+'</div>'
    +'<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap"><button class="o" onclick="ceCopy(\''+h(p.code)+'\',\'Code copied\')">📋 Copy</button>'
    +'<button class="o" onclick="ceNotice(\'\',\'Your promo code: '+h(p.code)+'\\nOpen Wallet, paste it in Promo code and get '+p.points+' points.\')">📨 Send to a member</button><button class="o" onclick="prSet('+p.id+','+(p.active?'false':'true')+')">'+(p.active?'⏸ Pause':'▶ Resume')+'</button><button class="no" onclick="prDel('+p.id+')">🗑 Delete</button></div></div>'}).join(''):'<div class="mute" style="padding:8px">No promo codes yet.</div>');
  return '<div class="card"><b>Create promo codes</b><div class="mute hlp">A promo code gives points when a member pastes it in the app (Home, "I have a promo code"). You choose the points and how many different members can use it. One member can use one code only once. Leave the code empty to get random codes like CE-4F9A21.</div>'
   +'<label for="pr_code">Code (optional, 4 to 24 letters or numbers)</label><input id="pr_code" maxlength="24" autocapitalize="characters" placeholder="Leave empty for a random code" style="text-transform:uppercase">'
   +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><div><label for="pr_pts">Points</label><input id="pr_pts" type="number" min="1" inputmode="numeric" placeholder="100"></div><div><label for="pr_max">Members who can use it</label><input id="pr_max" type="number" min="1" inputmode="numeric" value="1"></div></div>'
   +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><div><label for="pr_days">Valid for (days, 0 = no end)</label><input id="pr_days" type="number" min="0" inputmode="numeric" value="0"></div><div><label for="pr_n">How many codes</label><input id="pr_n" type="number" min="1" max="50" inputmode="numeric" value="1"></div></div>'
   +'<label for="pr_note">Note for yourself (optional)</label><input id="pr_note" maxlength="80" placeholder="For example: lucky draw winner">'
   +'<button class="g w" style="margin-top:12px" onclick="prMake()">🎟 Create promo code</button>'
   +(PRNEW?'<div class="card" style="margin-top:10px;border:2px dashed #12994a"><b>New code'+(PRNEW.length>1?'s':'')+' ready</b>'+PRNEW.map(function(c){return '<div class="row" style="margin-top:6px"><b dir="ltr" style="letter-spacing:1px">'+h(c)+'</b><button class="o" onclick="ceCopy(\''+h(c)+'\',\'Code copied\')">📋 Copy</button></div>'}).join('')+'<div class="mute" style="margin-top:6px;font-size:12px">Send it to the member in chat (for example a lucky draw winner).</div></div>':'')+'</div>'
   +'<div class="row" style="margin-top:6px"><b>Your promo codes</b><button class="o" onclick="prLoad2()">Refresh</button></div>'+list}
 window.prLoad2=function(){PRL=null;PRNEW=null;prLoad(true);draw()};
 window.prMake=async function(){
  var g=function(i){return document.getElementById(i)},pts=Number(g('pr_pts').value);
  if(!(pts>0)){toast('Enter the points for this code');return}
  var r=await sb.rpc('admin_make_promo',{p_code:g('pr_code').value.trim(),p_points:Math.round(pts),p_max:Math.max(1,Math.round(Number(g('pr_max').value)||1)),p_days:Math.max(0,Math.round(Number(g('pr_days').value)||0)),p_note:g('pr_note').value.trim(),p_count:Math.max(1,Math.min(50,Math.round(Number(g('pr_n').value)||1)))});
  if(r.error){toast(r.error.message);return}
  PRNEW=r.data||[];PRL=null;toast('Promo code created');prLoad(true);draw()};
 window.prSet=async function(id,on){var r=await sb.rpc('admin_promo_set',{p_id:id,p_active:on});if(r.error){toast(r.error.message);return}PRL=null;prLoad(true);draw()};
 window.prDel=async function(id){if(!await uiConfirm('Delete this promo code?','Members can no longer use it. Points already given stay.','Delete',true))return;var r=await sb.rpc('admin_promo_delete',{p_id:id});if(r.error){toast(r.error.message);return}PRL=null;prLoad(true);draw()};
 window.prLoad=prLoad;


 /* ----- send a message (notice or promo code) to ONE member ----- */
 var NT={uid:'',name:'',res:null};
 function ntBody(text){
  var who=NT.uid?'<div class="card" style="margin:0 0 8px"><b>To: '+h(NT.name||'selected member')+'</b> <button class="o" style="margin-inline-start:8px" onclick="ntClear()">Change</button></div>'
   :'<label for="nt_q">Pick a member (or search by name or email)</label><div style="display:flex;gap:8px"><input id="nt_q" value="'+h(NT.q||'')+'" placeholder="Search name or email (optional)" style="flex:1;margin:0" oninput="clearTimeout(window.__nts);window.__nts=setTimeout(ntSearch,250)" onkeydown="if(event.key===\'Enter\')ntSearch()"><button class="ok" onclick="ntSearch()">Search</button></div>'
   +(NT.res===null?'':NT.res.length?NT.res.map(function(u){return '<button class="o w" style="text-align:start;margin-top:6px" onclick="ntPick(\''+h(u.id)+'\',decodeURIComponent(\''+encodeURIComponent(u.name||'')+'\'))"><b>'+h(u.name)+'</b><div class="mute" style="font-size:12px">'+h(u.email||'')+'</div></button>'}).join(''):'<div class="mute" style="margin-top:6px">No member found.</div>');
  return who+'<label for="nt_tx" style="margin-top:8px;display:block">Message</label><textarea id="nt_tx" rows="4" maxlength="1000" placeholder="Write the message">'+h(text||'')+'</textarea><div class="mute hlp" style="margin:4px 0 8px">Only this member gets it, in notifications and as a phone alert.</div><button class="g w" onclick="ntSend()">📨 Send to this member</button>'}
 function ntShow(){var t=document.getElementById('nt_tx');xmOpen('📢 Message to one member',ntBody(t?t.value:ntText))}
 var ntText='';
 window.ceNotice=function(uid,text){NT={uid:uid||'',name:'',res:null,q:''};ntText=text||'';
  if(uid){var u=((typeof UR!=='undefined'&&UR||[]).concat(typeof D!=='undefined'&&D.users||[])).find(function(x){return x.id===uid});NT.name=u?u.name:''}
  xmOpen('📢 Message to one member',ntBody(ntText));if(!uid)ntSearch()};
 window.ntSearch=async function(){var q=(document.getElementById('nt_q')||{}).value||'';q=q.trim().replace(/[%,()]/g,'');var qq=sb.from('profiles').select('id,name,email').order('created_at',{ascending:false}).limit(100);
  var r=await (q?qq.or('name.ilike.%'+q+'%,email.ilike.%'+q+'%'):qq);
  NT.res=r.error?[]:(r.data||[]);NT.q=q;ntShow();var qe=document.getElementById('nt_q');if(qe&&q){qe.focus();qe.setSelectionRange(q.length,q.length)}};
 window.ntPick=function(id,name){NT.uid=id;NT.name=name;NT.res=null;ntShow()};
 window.ntClear=function(){NT.uid='';NT.name='';NT.res=null;ntShow()};
 window.ntSend=async function(){var t=(document.getElementById('nt_tx')||{}).value||'';t=t.trim();
  if(!NT.uid){toast('Pick the member first');return}if(!t){toast('Write the message first');return}
  var r=await sb.rpc('admin_notify_user',{p_user:NT.uid,p_text:t});if(r.error){toast(r.error.message);return}
  xmClose();toast('Sent to '+(NT.name||'the member'))};
 var cs=document.createElement('style');cs.textContent='.onl{display:inline-block;font-size:11px;font-weight:700;padding:2px 8px;border-radius:99px;margin-inline-start:4px;vertical-align:middle}.onl.on{background:rgba(34,197,94,.16);color:#15803d}.onl.off{background:rgba(127,127,150,.16);color:#6b7280}';document.head.appendChild(cs);
 var _s=settingsV;
 settingsV=function(){var hh=_s();
  var g=grp('regb','🆕','c3','Register bonus','Points a new member gets when signing up, with an on/off switch',regCard())
   +grp('spin','🎰','c3','Lucky spin','Free daily wheel: boxes, points and chances you choose',spCard())
   +grp('promo','🎟','c3','Promo codes','Create codes that give points: how many members can use each',prCard());
  var m='<div class="card"><button class="o" onclick="sb.auth.signOut()';
  return hh.includes(m)?hh.replace(m,g+m):hh+g};
})();
;
/* ==== admin-app.js ==== */
/* ===== admin-app.js: install the panel as an app, admin phone alerts, admin password, own login screen ===== */
(function(){
 /* ----- app manifest + service worker (same sw.js as the main app: it also shows push alerts) ----- */
 try{
  if('serviceWorker' in navigator)addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})});
 }catch(e){}
 var IP=null;
 
 addEventListener('appinstalled',function(){IP=null;try{toast('App installed')}catch(e){}});
 var standalone=function(){return (window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true};
 var isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent);

 /* ----- gentle reminder when no admin lock is set ----- */
 function lockHint(){
  try{
   var app=document.getElementById('app');if(!app||typeof tab==='undefined'||tab!=='inbox'||(typeof IBX!=='undefined'&&IBX)||document.getElementById('lkhint'))return;
   if(!window.CEL||CEL.status().on||window.ROLE&&window.ROLE!=='owner')return;
   if(localStorage.getItem('adm_lockhint')==='1')return;
   var d=document.createElement('div');d.id='lkhint';d.className='card';d.style.cssText='display:flex;align-items:center;gap:10px;margin:0 0 10px;flex-wrap:wrap';
   d.innerHTML='<span style="font-size:22px">🔐</span><div style="flex:1;min-width:150px"><b>Protect this panel</b><div class="mute" style="font-size:12px">Set a PIN, pattern or fingerprint so it asks for a code every time it opens.</div></div><button class="g" aria-label="set the admin lock" onclick="tab=\'settings\';shOpen(\'safe\');SO[\'lock\']=true;draw()">Set it</button><button class="o" aria-label="hide this reminder" onclick="try{localStorage.setItem(\'adm_lockhint\',\'1\')}catch(e){}this.parentNode.remove()">Not now</button>';
   var h1=app.querySelector('h1');if(h1)h1.insertAdjacentElement('afterend',d);else app.insertBefore(d,app.firstChild);
  }catch(e){}}
 setInterval(lockHint,1200);

 /* ----- push helpers ----- */
 var pushOk=function(){return 'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window};
 var key=function(s){var b=atob((s+'='.repeat((4-s.length%4)%4)).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(b.split('').map(function(c){return c.charCodeAt(0)}))};
 var PS={on:false,known:false};
 function pushState(){
  if(!pushOk()||Notification.permission!=='granted'){PS={on:false,known:true};return Promise.resolve()}
  return navigator.serviceWorker.ready.then(function(r){return r.pushManager.getSubscription()}).then(function(s){PS={on:!!s,known:true};if((typeof tab!=='undefined'&&tab==='settings')&&window.draw)try{draw()}catch(e){}}).catch(function(){PS={on:false,known:true}})}
 window.ceAlertsCheck=function(){return pushState().then(function(){return PS},function(){return PS})};
 window.ceAlertsInfo=function(){return PS};
 window.ceAlertsOn=async function(){
  try{
   if(!pushOk()){toast('This browser cannot show phone alerts. On iPhone, add the panel to the Home Screen first.');return}
   if(await Notification.requestPermission()!=='granted'){toast('Alerts are blocked. Allow notifications for this site in the browser settings.');return}
   var k=(D.st.find(function(x){return x.key==='vapid_public'})||{}).text_value;
   if(!k){var q=await sb.from('settings').select('text_value').eq('key','vapid_public').single();k=q.data&&q.data.text_value}
   if(!k){toast('Alert key is missing on the server');return}
   var r=await navigator.serviceWorker.ready,s=await r.pushManager.getSubscription();
   if(!s)s=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key(k)});
   var j=s.toJSON();var res=await sb.rpc('save_push_sub',{p_endpoint:j.endpoint,p_p256dh:j.keys.p256dh,p_auth:j.keys.auth,p_lang:'en'});
   if(res&&res.error)throw res.error;
   toast('Phone alerts are on for this device');PS={on:true,known:true};draw();try{window.ceBellRefresh&&ceBellRefresh()}catch(e){}
  }catch(e){toast('Could not turn on alerts: '+String((e&&e.message)||e).slice(0,80))}};
 window.ceAlertsOff=async function(){
  try{var r=await navigator.serviceWorker.ready,s=await r.pushManager.getSubscription();if(s){var ep=s.endpoint;await s.unsubscribe();await sb.rpc('drop_push_sub',{p_endpoint:ep})}}catch(e){}
  PS={on:false,known:true};toast('Phone alerts are off for this device');draw();try{window.ceBellRefresh&&ceBellRefresh()}catch(e){}};

 /* ----- alert switches (rows are created by SQL section 33) ----- */
 var AN=[['an_proof','🧾','New task proof from a member'],['an_task','⭐','New task waiting for review'],['an_dep','💳','New deposit'],['an_wd','💸','New withdrawal request'],['an_chat','💬','New chat message'],['an_user','👤','New member joined'],['an_dispute','⚖️','Proof dispute / appeal']];
 window.ceAnToggle=async function(k,v){await rpc('set_setting',{p_key:k,p_value:v},v?'Alert turned on':'Alert turned off')};
 window.CEAPP=function(){
  if(!PS.known)pushState();
  var sv0=function(k){return (D.st.find(function(x){return x.key===k})||{})};
  var has=sv0('an_proof').key!==undefined;
  var ph=!pushOk()?'<div class="mute hlp">This browser cannot show phone alerts.'+(isIOS?' On iPhone, install the panel to the Home Screen first.':'')+'</div>':PS.on?'<div class="row"><b style="color:#12994a">✅ Phone alerts are on for this device</b><button class="o" onclick="ceAlertsOff()">Turn off</button></div>':'<div class="mute hlp">Get an alert on this device for every event below, even when the panel is closed. Alerts go only to your owner account, not to members or managers.</div><button class="g w" style="margin-top:8px" onclick="ceAlertsOn()">🔔 Turn on phone alerts</button>';
  var rows=has?AN.map(function(a){var on=Number(sv0(a[0]).value)!==0;return '<div class="row" style="padding:6px 0;gap:10px;align-items:center"><span style="flex:1;min-width:0">'+a[1]+' '+a[2]+'</span><button class="'+(on?'ok':'o')+'" aria-label="alert switch" style="min-width:64px" onclick="ceAnToggle(\''+a[0]+'\','+(on?0:1)+')">'+(on?'On':'Off')+'</button></div>'}).join(''):'<div class="mute hlp" style="color:#e11d48">To use the alert switches, run SQL section 33 once, then reload this page.</div>';
  var oo=has&&Number(sv0('an_owner_only').value)===0;
  var own=has?'<div class="row" style="padding:6px 0;gap:10px;align-items:center"><span style="flex:1;min-width:0">👑 Send alerts to the owner only</span><button class="'+(oo?'o':'ok')+'" aria-label="owner only switch" style="min-width:64px" onclick="ceAnToggle(\'an_owner_only\','+(oo?1:0)+')">'+(oo?'Off (managers too)':'On')+'</button></div>':'';
  return '<div class="card"><b>Admin alerts</b><div style="margin-top:8px">'+ph+'</div><div class="mute" style="margin-top:8px;font-size:12px">Green <b>On</b> = this alert is switched on. Tap it to switch it <b>Off</b> (it turns grey). Tap again to switch it on.</div><div style="margin-top:10px">'+rows+own+'</div></div>'
   +'<div class="card"><b>Admin password</b><div class="mute" style="margin-top:6px;font-size:13px">This is the password for <b>your own admin sign-in</b> only (the Gmail you open this panel with). It is not a member password and not the panel lock PIN. Choose your own password for this admin account. You can then sign in to the panel with your email and password (for example inside the installed app) as well as with Google. Use at least 8 characters.</div>'
   +'<label for="apw1">New password</label><input id="apw1" type="password" autocomplete="new-password" placeholder="At least 8 characters"><label for="apw2">Repeat the new password</label><input id="apw2" type="password" autocomplete="new-password"><button class="g w" style="margin-top:8px" onclick="ceSetPw()">Save the password</button></div>'};
 window.ceSetPw=async function(){
  var a=(document.getElementById('apw1')||{}).value||'',b=(document.getElementById('apw2')||{}).value||'';
  if(a.length<8){toast('Use at least 8 characters');return}
  if(a!==b){toast('The two passwords do not match');return}
  var r=await sb.auth.updateUser({password:a});
  if(r.error){toast(r.error.message);return}
  document.getElementById('apw1').value='';document.getElementById('apw2').value='';toast('Password saved. You can use it to sign in.')};

 /* ----- own login screen (used when no saved login exists, for example in the installed app) ----- */
 window.ceAdminLogin=function(){
  var app=document.getElementById('app');if(!app)return;
  app.innerHTML='<div class="card" style="max-width:420px;margin:40px auto"><div class="hd">CrownEarn Admin</div><div class="mute">Sign in with your admin account.</div>'
   +'<label for="al_em">Email</label><input id="al_em" type="email" autocomplete="username" inputmode="email"><label for="al_pw">Password</label><input id="al_pw" type="password" autocomplete="current-password">'
   +'<button class="g w" style="margin-top:10px" id="al_go">Sign in</button><button class="o w" style="margin-top:8px" id="al_gg">Continue with Google</button>'
   +'<button class="o w" style="margin-top:8px" id="al_fp">Forgot the password?</button><div class="mute hlp" style="margin-top:8px" id="al_msg"></div></div>';
  var msg=function(t){document.getElementById('al_msg').textContent=t};
  document.getElementById('al_go').onclick=async function(){
   var em=document.getElementById('al_em').value.trim(),pw=document.getElementById('al_pw').value;
   if(!em||!pw){msg('Enter your email and password');return}
   msg('Signing in…');var r=await sb.auth.signInWithPassword({email:em,password:pw});
   if(r.error){msg(r.error.message);return}location.reload()};
  document.getElementById('al_pw').addEventListener('keydown',function(e){if(e.key==='Enter')document.getElementById('al_go').click()});
  document.getElementById('al_gg').onclick=async function(){
   var r=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname}});if(r.error)msg(r.error.message)};
  document.getElementById('al_fp').onclick=async function(){
   var em=document.getElementById('al_em').value.trim();if(!em){msg('Type your email first, then press this again');return}
   var r=await sb.auth.resetPasswordForEmail(em,{redirectTo:location.origin+location.pathname.replace('admin.html','index.html')});
   msg(r.error?r.error.message:'If this email has an account, a reset link was sent.')};
 };
})();
;
/* ==== admin-hub.js ==== */
/* ===== admin-hub.js: Settings is split into 8 tool boxes (each opens as its own page) and has a search box.
   Also holds the "Admin lock" card (PIN / pattern / fingerprint). ===== */
(function(){
 var h=function(s){return esc(s==null?'':s)};
 var HUBS=[
  ['money','💰','c0','Money','Point value, withdrawals, deposits, referral, daily bonus, task fee',['wallet','wdopt','wdm','pay','referral','bonus','tasks']],
  ['earn','🎁','c3','Earning tools','Offerwall partners, missions, levels, register bonus, lucky spin and promo codes',['offers','missions','lvl','regb','spin','promo']],
  ['spec','🎉','c3','Special days','Eid, winter, new year: greeting, special missions and special lucky draw',['spec']],
  ['tools','🧰','c0','Growth and insights','Offerwall report, week compare, approve many, activity log, backup reminder',['tools']],
  ['look','🎨','c1','Website look','Theme, design, editor, instruction pages and guide videos',['theme','design','editor','gpages','gv']],
  ['talk','📣','c2','Messages and texts','Announcement, support, terms, privacy, questions and contacts',['news','terms','texts','contacts']],
  ['app','📲','c2','Phone alerts and password','Phone alerts for every event and your admin password',['app','appinfo']],
  ['safe','🛡️','c1','Safety and team','Admin lock, two-step login, maintenance, backup, reports, cleanup and team',['lock','mfa','safety','clean','team']]];
 var SH='',REG={},TIT={};
 try{SH=sessionStorage.getItem('adm_sh')||''}catch(e){}
 var setSH=function(v){SH=v;try{sessionStorage.setItem('adm_sh',v)}catch(e){}};

 /* ----- Admin lock card ----- */
 window.CELu=function(){
  var s=CEL.status();
  var row=function(l,t,fn,c){return '<button class="'+(c||'o')+'" onclick="'+fn+'">'+l+'</button>'};
  return '<div class="card"><b>Admin lock: '+(s.on?'<span style="color:#12994a">ON ('+(s.type==='pin'?'PIN':'pattern')+(s.bio?' + fingerprint':'')+')</span>':'<span style="color:#e11d48">OFF</span>')+'</b>'
   +'<div class="mute hlp">The panel asks for your code every time it is opened on this phone or computer, even if your Gmail login is saved. It keeps loading behind the lock. The lock only protects this device; it does not replace your email login.</div>'
   +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">'+row('🔢 '+(s.on&&s.type==='pin'?'Change PIN':'Set a PIN'),'',"celSetup('pin')")+row('⭕ '+(s.on&&s.type==='pat'?'Change pattern':'Set a pattern'),'',"celSetup('pat')")+'</div>'
   +(s.on?'<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">'+row('👆 '+(s.bio?'Fingerprint is on':'Add fingerprint or face'),'',"celBio()")+row('🔒 Lock now','',"CEL.lockNow()")+'</div>'
    +'<label for="cel_after" style="margin-top:10px">Ask for the code again after leaving the panel for</label><select id="cel_after" onchange="CEL.setAfter(+this.value);toast(\'Saved\')">'+[[0,'Immediately'],[60,'1 minute'],[300,'5 minutes'],[900,'15 minutes'],[3600,'1 hour']].map(function(o){return '<option value="'+o[0]+'"'+(o[0]===s.after?' selected':'')+'>'+o[1]+'</option>'}).join('')+'</select>'
    +'<button class="no w" style="margin-top:10px" onclick="celOff()">Turn the lock off</button>':'')+'</div>'};
 window.celOff=async function(){if(!await uiConfirm('Turn the lock off?','The panel will open without a code on this device.','Turn off',true))return;CEL.off();toast('Lock is off');draw()};
 window.celBio=async function(){
  if(!await CEL.bioAvailable()){toast('This device has no fingerprint or face lock available here');return}
  try{await CEL.enableBio();toast('Fingerprint is on');draw()}catch(e){toast('Could not turn it on: '+((e&&e.message)||'cancelled'))}};
 window.celSetup=function(kind){
  var first=null,step=1,title=kind==='pin'?'Set a PIN':'Set a pattern';
  var say=function(t){var m=document.getElementById('celmsg');if(m)m.textContent=t};
  xmOpen(title,'<div style="text-align:center"><div id="celmsg" class="mute" style="min-height:22px;margin-bottom:6px"></div><div id="celw"></div></div>');
  var xm=document.getElementById('xm');if(xm)xm.style.alignItems='center';
  var next=async function(code){
   if(step===1){first=code;step=2;say(kind==='pin'?'Enter the same PIN again':'Draw the same pattern again');return}
   if(code!==first){step=1;first=null;say('They did not match. Start again: '+(kind==='pin'?'choose a PIN (4 to 6 digits)':'draw a pattern'));return}
   try{if(kind==='pin')await CEL.setPin(code);else await CEL.setPattern(code);xmClose();toast(kind==='pin'?'PIN saved':'Pattern saved');draw()}catch(e){say((e&&e.message)||'Could not save')}};
  say(kind==='pin'?'Choose a PIN (4 to 6 digits), then press ✓':'Draw a pattern with at least 4 dots');
  var w=document.getElementById('celw');
  if(kind==='pin')CEL.widgets.keypad(w,{done:next});else CEL.widgets.pattern(w,{done:next,short:function(){say('Connect at least 4 dots')}})};

 /* ----- splitting the old long Settings page into tool boxes ----- */
 function keyOf(el){
  if(el.matches&&el.matches('details.grp')){var m=/SO\['(\w+)'\]/.exec(el.getAttribute('ontoggle')||'');return m?m[1]:'other'}
  if(el.id==='ce-gp')return 'gpages';if(el.id==='ce-terms-ed')return 'terms';if(el.id==='ce-contact')return 'contacts';
  if(el.classList.contains('ssg'))return 'team';
  var t=el.textContent||'';
  if(/Log out/.test(t)&&el.querySelector('button[onclick*="signOut"]'))return 'signout';
  if(/Terms/i.test(t))return 'terms';
  if(/WhatsApp|contact/i.test(t))return 'contacts';
  if(/Guide pages/i.test(t))return 'gpages';
  return 'other'}
 function titleOf(el){var s=el.querySelector&&el.querySelector('.sec');return s?s.textContent.trim():(el.textContent||'').trim().replace(/\s+/g,' ').slice(0,60)}

 var _sv=settingsV;
 settingsV=function(){
  var base=_sv();
  var teamG=grp('team','👥','c0','Team','Invite managers and viewers by Gmail, change roles',(typeof teamHtml==='function'?'<div class="card" id="teamc">'+teamHtml()+'</div>':''));
  setTimeout(function(){try{if(typeof teamLoad==='function'&&!window.TEAM)teamLoad();else if(typeof teamPaint==='function')teamPaint()}catch(e){}},50);
  var appG=grp('app','📲','c2','Phone alerts and password','Phone alerts for every event, your own admin password',window.CEAPP?CEAPP():'');
  var lockG=appG+teamG+grp('lock','🔐','c1','Admin lock','PIN, pattern or fingerprint to open this panel',CELu());
  window.CE_HUB=true;var cards='';try{cards=window.CE_CARDS?window.CE_CARDS():''}catch(e){}
  var doc=new DOMParser().parseFromString('<body>'+base+cards+lockG+'</body>','text/html');
  REG={};TIT={};var sign='';
  Array.prototype.forEach.call(doc.body.children,function(el){
   if(el.tagName==='H1')return;if(el.id==='sshub'||el.id==='ssb'||el.id==='teamc'||(el.classList&&el.classList.contains('ssg'))||(el.querySelector&&el.querySelector('#sshub,#g_en,#g_ur,#gmode')))return;var k=keyOf(el);
   if(k==='signout'){sign=el.outerHTML;return}
   if(k==='other'){k='contacts'}
   var tag=el.tagName==='DETAILS'?el.outerHTML:el.outerHTML;
   REG[k]=(REG[k]||'')+tag;TIT[k]=(TIT[k]?TIT[k]+' ':'')+titleOf(el)});
  var known={};HUBS.forEach(function(x){x[5].forEach(function(k){known[k]=1})});
  Object.keys(REG).forEach(function(k){if(!known[k])HUBS.filter(function(x){return x[0]==='talk'})[0][5].push(k),known[k]=1});
  var q='<div class="shs"><span aria-hidden="true">🔍</span><input id="shq" type="search" placeholder="Search settings, e.g. withdraw, logo, backup" aria-label="Search settings" autocomplete="off" oninput="shSearch(this.value)"><button class="o" id="shx" style="display:none" onclick="shClear()" aria-label="Clear search">✕</button></div><div id="sres"></div>';
  var cur=HUBS.filter(function(x){return x[0]===SH})[0];
  if(!cur){
   var tiles=HUBS.map(function(x){var n=x[5].filter(function(k){return REG[k]}).length;
    return '<button class="sht" aria-label="'+x[3]+'" onclick="shOpen(\''+x[0]+'\')"><span class="ic '+x[2]+'">'+x[1]+'</span><b>'+x[3]+'</b><small>'+x[4]+'</small><i aria-hidden="true">›</i></button>'}).join('');
   return '<h1>Settings</h1>'+q+'<div id="shub" class="shub">'+tiles+'</div>'+sign}
  var body=cur[5].map(function(k){return REG[k]||''}).join('');
  return '<div class="shp"><button class="o" onclick="shOpen(\'\')" style="margin-bottom:8px">← Settings</button><h1 style="margin-top:4px">'+cur[1]+' '+cur[3]+'</h1><div class="mute hlp" style="margin:-6px 0 10px">'+cur[4]+'</div>'+body+'</div>'+sign};

 window.CE_SH=function(){return SH};
 window.shOpen=function(k){if(!k){try{SO={}}catch(e){}}setSH(k);draw();scrollTo(0,0)};
 window.shClear=function(){var i=document.getElementById('shq');if(i)i.value='';shSearch('')};
 window.shSearch=function(v){
  v=String(v||'').trim().toLowerCase();var r=document.getElementById('sres'),hub=document.getElementById('shub'),x=document.getElementById('shx');if(!r)return;
  if(x)x.style.display=v?'':'none';
  if(!v){r.innerHTML='';if(hub)hub.style.display='';return}
  if(hub)hub.style.display='none';
  var out=[];
  HUBS.forEach(function(hb){hb[5].forEach(function(k){var html=REG[k];if(!html)return;
   var tmp=document.createElement('div');tmp.innerHTML=html;var text=(tmp.textContent||'').toLowerCase()+' '+(TIT[k]||'').toLowerCase();
   Array.prototype.forEach.call(tmp.querySelectorAll('input,textarea'),function(i){text+=' '+(i.getAttribute('placeholder')||'').toLowerCase()});
   if(text.indexOf(v)>=0){tmp.querySelectorAll('details').forEach(function(d){d.setAttribute('open','')});out.push('<div class="shr"><div class="shc">'+hb[1]+' '+hb[3]+'</div>'+tmp.innerHTML+'</div>')}})});
  r.innerHTML=out.length?out.join(''):'<div class="card mute" style="text-align:center">Nothing found for "'+h(v)+'". Try a shorter word.</div>'};

 var css=document.createElement('style');
 css.textContent='.shs{position:relative;display:flex;align-items:center;gap:8px;margin:2px 0 14px;padding:0 6px 0 14px;border-radius:18px;background:linear-gradient(135deg,rgba(243,201,105,.18),rgba(109,93,252,.14));border:1px solid rgba(243,201,105,.5);box-shadow:0 8px 22px -14px rgba(224,166,58,.9)}'
 +'.shs input{flex:1;min-width:0;border:0!important;background:transparent!important;box-shadow:none!important;padding:14px 4px!important;margin:0!important;font-size:15px}.shs input:focus{outline:none}.shs button{padding:6px 10px}'
 +'.shub{display:grid;grid-template-columns:1fr 1fr;gap:10px}.sht{all:unset;box-sizing:border-box;position:relative;display:flex;flex-direction:column;gap:6px;padding:14px 14px 16px;border-radius:20px;cursor:pointer;background:var(--card,rgba(128,128,160,.12));border:1px solid var(--line,rgba(128,128,160,.28));min-height:128px}'
 +'.sht:focus-visible{outline:2px solid var(--pri,#6d5dfc)}.sht:active{transform:scale(.98)}.sht .ic{width:44px;height:44px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:22px}.sht b{font-size:15px}.sht small{opacity:.7;font-size:12px;line-height:1.4}.sht i{position:absolute;inset-inline-end:12px;top:12px;font-style:normal;font-size:22px;opacity:.5}'
 +'.shr{margin-bottom:6px}.shc{font-size:11px;letter-spacing:.08em;font-weight:800;opacity:.6;margin:10px 2px 6px;text-transform:uppercase}.shp>.shc{display:none}'
 +'@media (max-width:340px){.shub{grid-template-columns:1fr}}';
 document.head.appendChild(css);
 /* switching bottom tabs always starts that page fresh: hub list closed, sections folded */
 document.addEventListener('click',function(e){try{var b=e.target.closest&&e.target.closest('#nav button');if(b){SO={};setSH('')}}catch(x){}},true);
})();
;
/* ==== admin-help2.js ==== */
/* ===== admin-help2.js: more Urdu explanations for the ℹ️ help (every button), and a full "📖 Guide" window.
   Only the admin panel is touched: the member website and its language switch are not changed. ===== */
(function(){
 var add={
  'add withdrawal method':'ڈراپ ڈاؤن میں سے بینک یا والٹ چنیں (یا "Other" میں نام لکھیں) اور یہ بٹن دبائیں۔ پھر نیچے محفوظ کریں۔ ممبرز اسی فہرست میں سے اپنا نکلوانے کا اکاؤنٹ بنائیں گے۔',
  'save withdrawal methods':'نکلوانے کے طریقوں کی فہرست محفوظ کرتا ہے۔ والٹ (جاز کیش وغیرہ) کے لیے موبائل نمبر اور بینک کے لیے اکاؤنٹ نمبر یا IBAN لیا جاتا ہے۔ کم از کم ایک طریقہ رکھیں۔',
  '💳 accounts':'اس ممبر کے محفوظ کیے ہوئے نکلوانے کے اکاؤنٹس، بلاک شدہ کوششیں اور اجازت کا پینل کھلتا ہے۔',
  'accounts':'اس ممبر کے محفوظ کیے ہوئے نکلوانے کے اکاؤنٹس، بلاک شدہ کوششیں اور اجازت کا پینل کھلتا ہے۔',
  'release number':'یہ نمبر اس ممبر سے ہٹا دیتا ہے تاکہ کسی اور اکاؤنٹ میں لگ سکے۔ صرف تب دبائیں جب پہلا مالک اسے استعمال نہ کرنا چاہے۔ پہلے سے پینڈنگ ودڈرا نہیں بدلتے۔',
  'allow this number':'جب ممبر سپورٹ سے رابطہ کر کے ثابت کر دے کہ نمبر اسی کا ہے تب دبائیں۔ پھر وہ یہ نمبر اپنے اکاؤنٹس میں شامل کر سکے گا اور اسے اطلاع جائے گی۔',
  'allow number':'اوپر لکھا نمبر اس ممبر کو شامل کرنے کی اجازت دیتا ہے۔ صرف سپورٹ کی تصدیق کے بعد دبائیں۔',
  'full details':'اس ممبر کی پوری تفصیل ایک صفحے میں کھلتی ہے: کمائی کس کس ذریعے سے ہوئی (ٹاسک، آفرز، دوستوں کا کمیشن، بونس)، ڈپازٹ، پہلے ادا ہوئے ودڈرا، ثبوت کتنے منظور یا مسترد ہوئے، اور ایک فون پر دوسرے اکاؤنٹ۔ ودڈرا ادا کرنے سے پہلے اسے ضرور دیکھیں۔',
  'keep rejected':'ٹاسک کے مالک کا مسترد کرنا ہی برقرار رکھیں۔ ورکر کو اطلاع جاتی ہے کہ ایڈمن نے بھی دیکھ لیا، اور کوئی رقم نہیں بدلتی۔',
  'rejected by owners':'یہاں وہ ثبوت آتے ہیں جنہیں ٹاسک کے مالک نے مسترد کیا اور ورکر نے آپ سے جانچ مانگی۔ دبائیں تو پورا صفحہ کھلتا ہے، اور "منظور" دبانے پر رقم مالک کے کریڈٹ سے ورکر کو منتقل ہو جاتی ہے۔',
  'full backup':'آپ کا سارا ڈیٹا (ممبرز، رقم کا ریکارڈ، ٹاسک، ثبوت، ڈرا، سیٹنگز وغیرہ) ایک فائل میں اس ڈیوائس پر محفوظ ہو جاتا ہے۔ صرف اونر کر سکتا ہے۔ فائل نجی رکھیں، کسی کو نہ دیں۔',
  'download full backup':'آپ کا سارا ڈیٹا (ممبرز، رقم کا ریکارڈ، ٹاسک، ثبوت، ڈرا، سیٹنگز وغیرہ) ایک فائل میں اس ڈیوائس پر محفوظ ہو جاتا ہے۔ صرف اونر کر سکتا ہے۔ فائل نجی رکھیں، کسی کو نہ دیں۔ ہفتے میں ایک بار لینا اچھا رہتا ہے۔',
  'export users':'سب ممبرز کی فہرست (نام، ای میل، پوائنٹس، کریڈٹ، شامل ہونے کی تاریخ، بلاک) CSV فائل میں ڈاؤن لوڈ ہوتی ہے جو ایکسل میں کھلتی ہے۔ صرف اونر کے لیے۔',
  '+ add a link':'نئی قطار شامل کرتا ہے جس میں لنک لکھا جائے (مثلاً گائیڈ ویڈیو کا یوٹیوب، ٹک ٹاک یا ویمیو لنک)۔ لکھنے کے بعد نیچے محفوظ کا بٹن دبانا نہ بھولیں۔',
  '+ new partner':'آفرز پیج پر نیا پارٹنر (آفر والی کمپنی) شامل کرتا ہے: نام، لنک اور آئیکن لکھیں۔ لنک خالی ہو تو ممبرز کو نظر نہیں آئے گا۔',
  'set up 2-step':'دو مرحلوں والا لاگ اِن آن کرتا ہے: ایک QR کوڈ آئے گا جسے Google Authenticator جیسی ایپ سے اسکین کریں، پھر 6 ہندسوں کا کوڈ لکھ کر تصدیق کریں۔ بعد میں ہر لاگ اِن پر یہ کوڈ مانگا جائے گا۔',
  'open':'یہ حصہ کھولتا ہے تاکہ آپ اس کی سیٹنگز دیکھ اور بدل سکیں۔ دوبارہ دبانے (Close) سے بند ہو جاتا ہے۔',
  'close':'یہ حصہ بند کر دیتا ہے۔ آپ کی محفوظ شدہ سیٹنگز وہیں رہتی ہیں۔',
  'spin results':'پچھلے دنوں میں کتنے اسپن ہوئے، ممبرز نے کتنے پوائنٹس دیے، کتنے انعام گئے، اور سائٹ کو فائدہ ہوا یا نقصان۔ ساتھ ان ممبرز کی فہرست جنہوں نے سب سے زیادہ جیتا۔',
  '7 days':'پچھلے 7 دن کی رپورٹ دکھاتا ہے۔',
  '30 days':'پچھلے 30 دن کی رپورٹ دکھاتا ہے۔',
  '1 year':'پچھلے ایک سال کی رپورٹ دکھاتا ہے۔',
  'show on login page':'اس ادائیگی کو لاگ اِن پیج اور ہوم پر چھوٹے پاپ اپ میں دکھاتا ہے (صرف نام کا پہلا حرف اور رقم نظر آتی ہے)۔',
  'shown ✓ (tap to hide)':'یہ ادائیگی اب لاگ اِن پیج پر دکھائی جا رہی ہے۔ دبانے سے چھپ جائے گی۔',
  'edit':'یہ حصہ کھولتا ہے جہاں آپ لکھ کر یا بدل کر محفوظ کر سکتے ہیں (مثلاً شرائط، پرائیویسی، سوالات، گائیڈ پیجز، رابطے)۔ بند کرنے کے لیے Close دبائیں۔',
  'edit message':'مینٹیننس کے دوران ممبرز کو جو پیغام نظر آتا ہے اسے لکھنے یا بدلنے کے لیے کھولتا ہے۔',
  'turn maintenance on':'ایپ ممبرز کے لیے بند کر دیتا ہے اور انہیں "ہم جلد واپس آئیں گے" اسکرین دکھاتا ہے۔ آپ اور سٹاف اندر جا سکتے ہیں۔ نیا SQL چلانے یا فائلیں اپ لوڈ کرنے سے پہلے آن کریں اور کام کے بعد آف کریں۔',
  'turn maintenance off':'مینٹیننس ختم، ممبرز دوبارہ ایپ استعمال کر سکتے ہیں۔',
  'save message':'مینٹیننس اسکرین کا پیغام محفوظ ہوتا ہے، ممبرز کو یہی لکھا نظر آئے گا۔',
  'offer log':'ہر آفر کی ادائیگی کی فہرست: کس نیٹ ورک سے، کس ممبر کو، کتنے پوائنٹس اور کتنے ڈالر، اور واپس (ریورس) ہوئی یا نہیں۔',
  'suspicious':'مشکوک اکاؤنٹس کی فہرست اسکور کے ساتھ: ایک فون پر کئی اکاؤنٹ، بار بار ودڈرا، یا بہت سے دوست مگر کوئی ٹاسک نہیں۔ یہ اشارے ہیں، ثبوت نہیں؛ بلاک کرنے سے پہلے خود دیکھیں۔',
  'app errors':'ممبرز کے فون پر ایپ میں جو خرابیاں آئیں ان کی فہرست (ایک ہی خرابی دن میں ایک بار گنی جاتی ہے)۔ "کام نہیں کر رہا" کی شکایت آئے تو پہلے یہاں دیکھیں۔',
  'hide the card':'نئے ممبرز کو ہوم پر دکھایا جانے والا "شروع کریں" کارڈ سب کے لیے چھپا دیتا ہے۔',
  'show the card':'نئے ممبرز کو ہوم پر "شروع کریں" کارڈ دوبارہ دکھاتا ہے (ثبوت بھیجنا اور فون الرٹ آن کرنا)۔',
  'save english':'رازداری کی پالیسی کا انگریزی متن محفوظ کریں۔ خالی چھوڑیں تو بلٹ اِن متن دکھایا جائے گا۔',
  'save urdu':'رازداری کی پالیسی کا اردو متن محفوظ کریں۔ خالی چھوڑیں تو بلٹ اِن متن دکھایا جائے گا۔',
  'save questions':'ہیلپ پیج کے سوالات و جوابات محفوظ کریں۔ ہر سوال Q: سے اور جواب A: سے شروع ہو، سوالوں کے درمیان خالی لائن ہو۔ خالی محفوظ کریں تو بلٹ اِن سوالات دکھیں گے۔',
  'open in users':'اس ممبر کو یوزرز کے صفحے پر کھولتا ہے تاکہ آپ بلاک کریں، پوائنٹس دیکھیں یا پیغام بھیجیں۔',
  'set a pin':'ایڈمن پینل کے لیے 4 سے 6 ہندسوں کا پن لگائیں۔ دو بار لکھنا ہوتا ہے۔ اس کے بعد پینل کھلتے ہی یہی مانگا جائے گا۔ یہ صرف اسی فون یا کمپیوٹر کے لیے ہے۔',
  'change pin':'نیا پن لگائیں، پرانا بدل جائے گا۔',
  'set a pattern':'نو نقطوں میں سے کم از کم چار جوڑ کر پیٹرن بنائیں، پھر دوبارہ بنا کر تصدیق کریں۔',
  'change pattern':'نیا پیٹرن بنائیں، پرانا بدل جائے گا۔',
  'add fingerprint or face':'فون کا اپنا فنگر پرنٹ یا چہرے کا لاک بھی استعمال کریں۔ پہلے پن یا پیٹرن لگا ہونا ضروری ہے، وہی بیک اپ رہتا ہے۔ آپ کا فنگر پرنٹ فون سے باہر کہیں نہیں جاتا۔',
  'fingerprint is on':'فنگر پرنٹ یا چہرے کا لاک آن ہے۔ بند کرنا ہو تو "لاک بند کریں" دبائیں اور نیا لگائیں۔',
  'turn on phone alerts':'اس ڈیوائس پر ایڈمن الرٹ آن کریں۔ ہر نئے ثبوت، ٹاسک، ڈپازٹ، ودڈرا، میسج اور ممبر کا الرٹ پینل بند ہونے پر بھی آئے گا۔',
  'alert switch':'یہ سوئچ اس قسم کا الرٹ آن یا آف کرتا ہے۔ آف ہونے پر اس قسم کا کوئی الرٹ نہیں آئے گا۔',
  'owner only switch':'آن ہو تو الرٹ صرف مالک کے اکاؤنٹ کو جاتے ہیں۔ آف کریں تو مینیجرز کو بھی ملیں گے۔',
  'save the password':'اپنے ایڈمن اکاؤنٹ کا نیا پاس ورڈ محفوظ کریں۔ کم از کم آٹھ حروف رکھیں۔ اس کے بعد ای میل اور پاس ورڈ سے بھی لاگ اِن ہو سکیں گے۔',
  'phone alerts and password':'فون الرٹ کے سوئچ اور اپنا ایڈمن پاس ورڈ رکھنے کا ڈبہ۔',
  'set the admin lock':'ایڈمن لاک سیٹ کرنے کی جگہ کھولتا ہے۔ پن، پیٹرن یا فنگر پرنٹ لگائیں۔',
  'hide this reminder':'یہ یاد دہانی چھپا دیں۔ بعد میں لاک کی سیٹنگ Settings میں مل جائے گی۔',
  'remove level':'اس لیول کو فہرست سے ہٹا دیں۔ پہلے دو لیول ہٹ نہیں سکتے۔',
  '+ add a level':'ایک اور لیول بڑھائیں۔ زیادہ سے زیادہ بارہ لیول ہو سکتے ہیں۔',
  'save levels':'لیولز کی تعداد، پوائنٹس اور نام محفوظ کریں۔ ممبرز کو فوراً نیا نظام نظر آئے گا۔',
  'use the new c crown logo':'نیا C اور تاج والا لوگو لگائیں۔ لوڈنگ، لاگ اِن اور ہوم کے ہیڈر میں ستارے ٹمٹماتے اور دائرے پر چمک گھومتی ہے۔',
  'use the classic crown logo':'پرانا سادہ تاج والا لوگو واپس لگائیں۔',
  'lock now':'پینل ابھی لاک کر دیں۔ کھولنے کے لیے کوڈ لگانا ہوگا۔',
  'turn the lock off':'اس ڈیوائس پر ایڈمن لاک ختم کریں۔ پینل بغیر کوڈ کے کھلے گا۔',
  'settings':'سیٹنگز کے مرکزی صفحے پر واپس جائیں، جہاں پانچ ڈبے ہیں: رقم، کمائی کے ٹولز، ویب سائٹ کی شکل، پیغامات، حفاظت اور ٹیم۔',
  'clear search':'تلاش کا لفظ مٹا کر پانچوں ڈبے دوبارہ دکھائیں۔',
  'money':'رقم: پوائنٹ کی قیمت، ڈالر ریٹ، کم از کم ودڈرا، ودڈرا کے آپشن، ڈپازٹ کے طریقے، ریفرل کمیشن، روزانہ بونس اور صارف کے ٹاسک کی فیس۔',
  'earning tools':'کمائی کے ٹولز: آفر والی کمپنیوں کے لنک، مشنز، لیول کی حدیں اور نئے ممبر کا ویلکم کارڈ۔',
  'website look':'ویب سائٹ کی شکل: تھیم، لوگو اور رنگ، ایڈیٹر، لاگ اِن کے بعد ہدایات کے صفحے اور گائیڈ ویڈیوز۔',
  'messages and texts':'پیغامات اور متن: ہوم کا اعلان، سپورٹ کے اوقات، شرائط و ضوابط، رازداری کی پالیسی، ہیلپ کے سوالات، واٹس ایپ اور رابطے۔',
  'safety and team':'حفاظت اور ٹیم: ایڈمن لاک، دو مرحلوں والا لاگ اِن، مینٹیننس، بیک اپ، آفر لاگ، ایرر، مشکوک اکاؤنٹس، خودکار صفائی اور ٹیم۔'
 };
['Navy & gold logo (square)','Navy & gold logo (transparent, best on white)','Bold gold & navy logo (transparent, sharper)','Classic crown','Ramadan','Laylat al-Qadr','Eid ul-Fitr','Eid ul-Adha','Hajj','Islamic New Year','12 Rabi ul Awwal','Shab-e-Meraj','Shab-e-Barat','Jumma Mubarak','Quran','Tasbih','14 August','23 March','Quaid Day','Winter','Summer','Spring','Autumn','Monsoon','Sunrise','New Year','Trophy','Simple crown','Royal pearl crown','Queen tiara','Jewel crown','Imperial crown','Silver crown'].forEach(function(n,i){add['use logo '+(i+1)+' '+n.toLowerCase()]='اس لوگو کو پوری ایپ میں لگائیں: لوڈنگ اسکرین، لاگ اِن، ہیڈر اور ایڈمن۔ ایک کلک سے فوراً بدل جاتا ہے۔ فون پر انسٹال شدہ آئیکن اس سے نہیں بدلتا۔'});
add['animation no animation']='لوگو بغیر حرکت کے سادہ رہے گا۔';
[['Float','اوپر نیچے'],['Breathe','سانس'],['Glow','چمک'],['Shine','جھلک'],['Sparkle','ستارے'],['Gentle sway','ہلکا جھولنا'],['Soft pulse','نرم دھڑکن'],['Royal','شاہی'],['Aurora','قطبی روشنی'],['Spotlight','روشنی کی کرن']].forEach(function(a){add['animation '+a[0].toLowerCase()]='لوگو پوری ایپ میں ایسے حرکت کرے گا: '+a[1]+'۔ دبانے پر فوراً لگ جاتا ہے۔'});
add['save and turn on event']='مبارکباد کا پیغام محفوظ کر کے چالو کرتا ہے۔ ممبر ایپ کھولیں گے تو آپ کی چنی ہوئی تعداد میں ایک پاپ اپ دیکھیں گے، پھر بند ہو جائے گا۔';
add['offerwall report']='ہر آفر وال پارٹنر کی آمدن، آفرز کی تعداد اور ریورسل کی شرح دکھاتا ہے۔ ریورسل 20% سے اوپر ہو تو اس پارٹنر پر نظر رکھیں۔';
add['week compare']='اس ہفتے کا پچھلے ہفتے سے موازنہ: نئے ممبرز، ڈپازٹ، ودڈرال اور آفر وال کی آمدن۔';
add['approve all deposits']='انتظار میں موجود سب ڈپازٹ ایک ساتھ منظور کرتا ہے۔ پہلے سب دیکھ لیں، یہ واپس نہیں ہوتا۔';
add['approve all proofs']='کمپنی ٹاسکس کے انتظار میں موجود سب ثبوت ایک ساتھ منظور کرتا ہے۔ پہلے دیکھ لیں۔';
add['open activity log']='سرور کے لکھے ہوئے اہم کام: سیٹنگز، ودڈرال، ڈرا، ٹیم کے رول، ری سیٹ، کس نے اور کب۔ صرف مالک پڑھ سکتا ہے۔';
add['download a backup now']='سارے ڈیٹا کی ایک بیک اپ فائل اس ڈیوائس پر محفوظ کرتا ہے۔ اسے کسی کو نہ دیں، اس میں نجی معلومات ہیں۔';
add['turn on now']='خاص دن کا ایونٹ فوراً چالو کرتا ہے: مبارکباد کا پیغام اور ویب سائٹ کا رنگ سب ممبرز کو نظر آئے گا۔ بند کرنے پر سب پہلے جیسا ہو جاتا ہے۔';
add['preview greeting']='یہ بٹن صرف آپ کو پیغام کا نمونہ دکھاتا ہے۔ ممبرز کو کچھ نہیں جاتا۔';
add['turn off event']='ایونٹ بند کرتا ہے۔ ممبرز کو مبارکباد نہیں دکھے گی اور ایپ سادہ کلاسک رہے گی۔';
add['show again to everyone']='سب ممبرز کو یہی پیغام دوبارہ دکھاتا ہے، چاہے وہ پہلے دیکھ چکے ہوں۔';
add['create event mission']='اسی ایونٹ کے لوگو کے ساتھ نیا مشن بنانے کا فارم کھولتا ہے، مثلاً عید کا خصوصی مشن۔ انعام اور شرائط خود لکھیں۔';
add['+ new special mission']='خاص دن کے لوگو اور "Special event" بیج کے ساتھ نیا مشن بنانے کا فارم کھولتا ہے۔ عنوان خود بھر جاتا ہے، انعام اور شرائط آپ لکھیں۔';
add['create special lucky draw']='خاص دن کے لوگو کے ساتھ لکھی ڈرا بناتا ہے۔ ٹکٹ سستا اور انعام بڑا رکھیں تو دن زیادہ پرجوش لگتا ہے۔';
(window.CE_EV?Object.keys(window.CE_EV):[]).forEach(function(f){var l=(typeof CE_LOGOS!=='undefined'?CE_LOGOS:[]).find(function(x){return x[0]===f});if(l)add['occasion '+l[1].toLowerCase()]='یہ موقع منتخب کرتا ہے: لوگو، مبارکباد کا متن اور خصوصی مشن/لکی ڈرا کا نام اسی کے مطابق بھر جاتا ہے۔ اوپر چنی ہوئی اینیمیشن یہاں چل کر دکھتی ہے۔';});
add['growth and insights']='ترقی اور معلومات کا ڈبہ: آفر وال رپورٹ، ہفتہ وار موازنہ، ایک ساتھ منظوری، ایکٹیویٹی لاگ اور بیک اپ کی یاددہانی۔';
add['special days']='خاص دن کا ڈبہ: عید، رمضان، سردی، نیا سال وغیرہ کا موقع چنیں۔ مبارکباد، خصوصی مشن اور خصوصی لکی ڈرا یہیں سے بنتے ہیں۔';
add['automatic']='ٹاپ ارنرز خود بخود دکھائیں: پچھلے 7 دن میں ٹاسک سے سب سے زیادہ پوائنٹس کمانے والے۔ بلاک کیے گئے ممبر نہیں دکھتے۔';
add['i choose']='ٹاپ ارنرز آپ خود چنیں گے۔ صرف وہی ممبر دکھیں گے جنہیں آپ چنیں، اسی ترتیب میں۔';
add['move up']='اس ممبر کو فہرست میں اوپر کریں۔';
add['move down']='اس ممبر کو فہرست میں نیچے کریں۔';
add['remove from top earners']='اس ممبر کو ٹاپ ارنرز کی فہرست سے ہٹائیں۔';
add['add to top earners']='اس ممبر کو ٹاپ ارنرز میں شامل کریں۔';
add['save top earners']='ٹاپ ارنرز کی سیٹنگ محفوظ کریں۔ ممبرز کے لیول کارڈ میں فوراً نظر آئے گی۔';
 Object.keys(add).forEach(function(k){CE_HELP[k]=add[k];if(CE_HELP_KEYS.indexOf(k)<0)CE_HELP_KEYS.push(k)});
 CE_HELP_KEYS.sort(function(a,b){return b.length-a.length});

 var TABS=[
  ['ان باکس (Inbox)','پانچ ڈبے ہیں: ڈپازٹ، ودڈرا، ٹاسک کی منظوری، ثبوت، اور مالک کے مسترد کیے ہوئے ثبوت۔ ہر ڈبے پر دبائیں تو پورا نیا صفحہ کھلتا ہے اور اوپر "واپس" کا بٹن ہوتا ہے۔ ودڈرا میں "👑 Full details" سے ممبر کی پوری تاریخ دیکھیں، پھر رقم بھیج کر "Mark paid" دبائیں۔ غلط ہو تو "Reject and refund" سے رقم واپس۔'],
  ['ٹاسک (Tasks)','تمام ٹاسک: کھلے، جائزے میں اور بند۔ یہاں سے ٹاسک شائع، بند یا حذف کریں۔ ٹیسٹ کے بند ٹاسک "Delete finished" سے ایک ساتھ ہٹائیں (صرف اونر)۔'],
  ['یوزرز (Users)','ہر ممبر: نام یا ای میل سے تلاش، پوائنٹس، بلاک/ان بلاک (وجہ لکھ کر)، پیغام۔ اوپر "Your data" میں مکمل بیک اپ اور ممبرز کی CSV فائل۔'],
  ['چیٹ (Chat)','ممبرز سے براہِ راست بات چیت۔ تصویر یا آواز بھی بھیجی جا سکتی ہے۔ پرانے پیغام خود صاف ہوتے رہتے ہیں (سیٹنگز میں دن طے کریں)۔'],
  ['سیٹنگز (Settings)','اوپر تلاش کا خانہ ہے۔ نیچے پانچ ڈبے: رقم، کمائی کے ٹولز، ویب سائٹ کی شکل، پیغامات اور متن، حفاظت اور ٹیم۔ ہر ڈبے پر دبائیں تو اس کا پورا صفحہ کھلتا ہے۔'],
  ['ڈرا (Draw)','لکی ڈرا بنائیں، اندراجات دیکھیں، ڈرا کریں اور انعام والے کو اطلاع بھیجیں۔'],
  ['رپورٹ (Report)','آمدنی، خرچ اور سرگرمی کے اعداد و شمار دنوں کے حساب سے۔']];
 var BOXES=[
  ['💰 رقم','پوائنٹ کی قیمت (1 پوائنٹ = کتنے روپے)، ڈالر ریٹ، آفر کا حصہ، کم از کم ودڈرا، ودڈرا کے آپشن اور فیس، ڈپازٹ کے طریقے (جاز کیش، ایزی پیسہ، بینک: نمبر نہ لکھیں تو ممبر کو نظر نہیں آئے گا)، ریفرل کمیشن، روزانہ بونس، اور ٹاسک بنانے کی فیس۔'],
  ['🎁 کمائی کے ٹولز','آفر والی کمپنیوں کے لنک (آفرز پیج پر)، مشنز (انعام، وقت، شرائط)، لیول کی حدیں (سلور اور گولڈ کے لیے پوائنٹ)، اور نئے ممبر کا "شروع کریں" کارڈ اور اس کا بونس۔'],
  ['🎨 ویب سائٹ کی شکل','تھیم (مکمل لُک)، لوگو، رنگ اور متن، ایڈیٹر (بٹن کا نام بدلنا، چھپانا، جگہ بدلنا)، لاگ اِن کے بعد ہدایات کے صفحے اور گائیڈ ویڈیوز (یوٹیوب، ٹک ٹاک، ویمیو یا خود اپ لوڈ)۔'],
  ['📣 پیغامات اور متن','ہوم کا اعلان اور سپورٹ کے اوقات، شرائط و ضوابط، رازداری کی پالیسی، ہیلپ کے سوالات، واٹس ایپ اور رابطے۔'],
  ['🛡️ حفاظت اور ٹیم','ایڈمن لاک (پن، پیٹرن، فنگر پرنٹ)، دو مرحلوں والا لاگ اِن، مینٹیننس سوئچ، مکمل بیک اپ، آفر لاگ، ایرر کی فہرست، مشکوک اکاؤنٹس، خودکار صفائی، اور ٹیم (مینیجر اور ویورز)۔']];
 var cap=function(s){return s.charAt(0).toUpperCase()+s.slice(1)};
 var he=function(s){return esc(s)};
 window.ceManual=function(){
  var items=Object.keys(CE_HELP).sort().map(function(k){return[cap(k),CE_HELP[k]]});
  var sec=function(t,rows){return '<div class="gmh">'+t+'</div>'+rows};
  var body='<div class="gm"><input id="gmq" type="search" placeholder="Search the guide (English or Urdu)" aria-label="Search the guide" autocomplete="off" oninput="ceManualSearch(this.value)">'
   +'<div class="gmi" dir="rtl">ℹ️ کا بٹن دبائیں تو ہر بٹن کے نیچے اس کی اردو وضاحت آ جاتی ہے۔ یہ صفحہ پورا گائیڈ ہے: پہلے ہر ٹیب، پھر سیٹنگز کے ڈبے، پھر ہر بٹن۔ ویب سائٹ کی زبان پر اس کا کوئی اثر نہیں۔</div>'
   +'<div id="gmb">'+sec('ٹیبز',TABS.map(function(t){return '<div class="gme" dir="rtl"><b>'+t[0]+'</b><p>'+he(t[1])+'</p></div>'}).join(''))
   +sec('سیٹنگز کے ڈبے',BOXES.map(function(t){return '<div class="gme" dir="rtl"><b>'+t[0]+'</b><p>'+he(t[1])+'</p></div>'}).join(''))
   +sec('ہر بٹن (A سے Z)',items.map(function(t){return '<div class="gme" dir="rtl"><b dir="ltr" style="display:block;text-align:right">'+he(t[0])+'</b><p>'+he(t[1])+'</p></div>'}).join(''))+'</div></div>';
  xmOpen('📖 Admin guide',body);var m=document.querySelector('#xm .xmb');if(m)m.style.maxHeight='92vh'};
 window.ceManualSearch=function(v){
  v=String(v||'').trim().toLowerCase();document.querySelectorAll('#gmb .gme').forEach(function(e){e.style.display=!v||e.textContent.toLowerCase().indexOf(v)>=0?'':'none'});
  document.querySelectorAll('#gmb .gmh').forEach(function(h){var n=h.nextElementSibling,any=false;while(n&&!n.classList.contains('gmh')){if(n.style.display!=='none')any=true;n=n.nextElementSibling}h.style.display=any?'':'none'})};

 var st=document.createElement('style');
 st.textContent='.gm input{width:100%;margin-bottom:8px}.gmi{padding:10px 12px;border-radius:14px;background:rgba(243,201,105,.16);border:1px solid rgba(243,201,105,.4);font:500 13px/1.8 "Noto Naskh Arabic",serif;margin-bottom:8px}'
  +'.gmh{font-size:12px;letter-spacing:.08em;font-weight:800;opacity:.6;margin:14px 2px 6px;text-align:right}.gme{padding:9px 2px;border-top:1px solid rgba(128,128,160,.22)}.gme b{font-size:14px}.gme p{margin:3px 0 0;font:500 13px/1.8 "Noto Naskh Arabic",serif;opacity:.85}'
  +'#uhm{padding:6px 12px;font-size:13px;white-space:nowrap}';
 document.head.appendChild(st);
 var hd=document.querySelector('.ah'),ib=document.getElementById('uhb');
 if(false){var b=document.createElement('button');b.id='uhm';b.className='o';b.setAttribute('aria-label','Guide');b.textContent='📖';b.onclick=ceManual;if(ib)ib.insertAdjacentElement('afterend',b);else hd.appendChild(b)}
 setInterval(function(){var n=document.getElementById('hnav'),m=document.getElementById('uhm'),i=document.getElementById('uhb');if(n&&m&&i&&i.parentNode===n&&m.parentNode!==n)i.insertAdjacentElement('beforebegin',m)},700);
})();
;

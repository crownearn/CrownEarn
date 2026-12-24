/* ===== videos.js: "Guide videos" page. It exists only while the owner has added at least one video. ===== */
(function(){
 var G=[],loaded=false,loading=false;
 function ytId(u){var m=String(u).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/);return m?m[1]:''}
 function vmId(u){var m=String(u).match(/vimeo\.com\/(?:video\/)?(\d+)/);return m?m[1]:''}
 function ttId(u){var m=String(u).match(/tiktok\.com\/(?:@[\w.-]+\/)?video\/(\d{8,25})/);return m?m[1]:''}
 function isTT(u){return /(^|\/\/)([\w-]+\.)?tiktok\.com\//i.test(String(u))}
 function isFile(u){return /\.(mp4|webm|ogg|mov|m4v)(\?|#|$)/i.test(u)}
 function clean(a){return (Array.isArray(a)?a:[]).filter(function(x){return x&&x.u&&/^https:\/\//i.test(String(x.u))}).map(function(x){return{t:String(x.t||'').slice(0,80),u:String(x.u).slice(0,300)}})}
 function fetchG(){if(loading||typeof sb==='undefined')return;loading=true;
  sb.from('settings').select('text_value').eq('key','guide_videos').maybeSingle().then(function(r){var a=[];try{a=clean(JSON.parse((r.data||{}).text_value||'[]'))}catch(e){}
   var had=G.length;G=a;loaded=true;loading=false;if(had!==a.length&&typeof draw==='function'&&(tab==='home'||tab==='videos')){if(tab==='videos'&&!a.length)tab='home';draw()}},function(){loading=false})}
 function card(){
  var old=document.getElementById('gvc');if(old)old.remove();
  if(tab!=='home'||!G.length)return;var app=document.getElementById('app');if(!app)return;
  var d=document.createElement('div');d.id='gvc';d.className='gvc';d.setAttribute('role','button');d.tabIndex=0;d.onclick=function(){go('videos')};d.onkeydown=function(e){if(e.key==='Enter')go('videos')};
  d.innerHTML='<span class="gvp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg></span><span class="gvt"><b>'+L('Guide videos','گائیڈ ویڈیوز')+'</b><small>'+L('Watch and learn the whole website step by step','ویڈیو دیکھ کر پوری ویب سائٹ سیکھیں')+' · '+G.length+'</small></span><span class="gva">›</span>';
  var hero=app.querySelector('.hero')||app.firstElementChild;
  if(hero&&hero.nextSibling)app.insertBefore(d,hero.nextSibling);else app.appendChild(d)}
 function player(i){var v=G[i];if(!v)return;var box=document.getElementById('gvp'+i);if(!box)return;var y=ytId(v.u),m=vmId(v.u);
  if(y)box.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+y+'?autoplay=1&rel=0&playsinline=1" title="'+esc(v.t)+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
  else if(m)box.innerHTML='<iframe src="https://player.vimeo.com/video/'+m+'?autoplay=1" title="'+esc(v.t)+'" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>';
  else if(ttId(v.u))box.innerHTML='<iframe src="https://www.tiktok.com/embed/v2/'+ttId(v.u)+'" title="'+esc(v.t)+'" allow="autoplay; fullscreen; encrypted-media" allowfullscreen style="background:#000"></iframe>';
  else if(isFile(v.u))box.innerHTML='<video controls autoplay playsinline preload="metadata" src="'+esc(v.u)+'"></video>';
  else window.open(v.u,'_blank','noopener')}
 window.gvPlay=player;
 window.videosView=function(){
  if(!G.length)return '<div class="hd" style="margin:4px 2px">'+L('Guide videos','گائیڈ ویڈیوز')+' 🎬</div><div class="card"><b>'+L('No guide videos yet','ابھی کوئی گائیڈ ویڈیو نہیں')+'</b><div class="mute">'+L('Please check again soon.','براہ کرم کچھ دیر بعد دیکھیں۔')+'</div><div style="margin-top:10px"><button class="o" onclick="go(\'home\')">'+L('Back','واپس')+'</button></div></div>';
  return '<div class="row" style="margin:4px 2px 10px;align-items:center"><div class="hd" style="margin:0;flex:1">🎬 '+L('Guide videos','گائیڈ ویڈیوز')+'</div><button class="o" onclick="go(\'home\')">'+L('Back','واپس')+'</button></div><div class="mute" style="margin:0 2px 12px">'+L('Tap a video to watch it. Each one explains a part of the website.','کوئی ویڈیو دبائیں اور دیکھیں۔ ہر ویڈیو ویب سائٹ کا ایک حصہ سمجھاتی ہے۔')+'</div>'+
  G.map(function(v,i){var y=ytId(v.u);var th=y?'<img alt="" loading="lazy" src="https://img.youtube.com/vi/'+y+'/hqdefault.jpg">':isFile(v.u)?'<video muted playsinline preload="metadata" src="'+esc(v.u)+'#t=0.6"></video>':'<span class="gvsrc">'+(isTT(v.u)?'TikTok':L('Video','ویڈیو'))+'</span>';
   return '<div class="card gvv"><div class="gvb" id="gvp'+i+'" onclick="gvPlay('+i+')" role="button" tabindex="0">'+th+'<span class="gvpl"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg></span></div><div class="gvn"><span class="gvx">'+(i+1)+'</span><b>'+esc(v.t||L('Video','ویڈیو')+' '+(i+1))+'</b></div></div>'}).join('')};
 onHook('draw',function(){if(!loaded&&!loading)fetchG();card()});
 /* the first screen may already be drawn before this file runs, so ask once right away */
 setTimeout(function(){if(!loaded&&!loading)fetchG()},0);window.addEventListener('load',function(){setTimeout(function(){if(!loaded&&!loading)fetchG()},600)});
 var css=document.createElement('style');css.textContent='.gvc{display:flex;align-items:center;gap:14px;margin:12px 0;padding:14px 16px;border-radius:20px;cursor:pointer;color:#fff;background:linear-gradient(135deg,var(--pri,#5b8dff),var(--pd,#6a4cf5));box-shadow:0 10px 26px color-mix(in srgb,var(--pri,#5b8dff) 40%,transparent);position:relative;overflow:hidden}.gvc::after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.22) 50%,transparent 65%);transform:translateX(-120%);animation:gvs 4.5s ease-in-out infinite}@keyframes gvs{60%,100%{transform:translateX(120%)}}.gvp{flex:none;width:46px;height:46px;border-radius:50%;background:rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;border:1px solid rgba(255,255,255,.45)}.gvp svg,.gvpl svg{width:24px;height:24px;fill:#fff}.gvt{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.gvt b{font-size:16px}.gvt small{opacity:.9;font-size:12px;line-height:1.35}.gva{font-size:26px;opacity:.9}.gvv{padding:10px!important}.gvb{position:relative;aspect-ratio:16/9;border-radius:14px;overflow:hidden;background:#0b1020;display:flex;align-items:center;justify-content:center;cursor:pointer}.gvb img,.gvb iframe,.gvb video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border:0;background:#000}.gvpl{position:relative;width:58px;height:58px;border-radius:50%;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;border:2px solid rgba(255,255,255,.8)}.gvsrc{position:absolute;left:12px;bottom:10px;color:#fff;font:700 13px system-ui,sans-serif;background:rgba(0,0,0,.45);padding:3px 10px;border-radius:99px}.gvb iframe~.gvpl,.gvb video:not([muted])~.gvpl{display:none}.gvn{display:flex;align-items:center;gap:10px;margin-top:10px}.gvx{flex:none;width:26px;height:26px;border-radius:50%;background:var(--soft,rgba(91,141,255,.2));display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800}@media(prefers-reduced-motion:reduce){.gvc::after{animation:none}}';document.head.appendChild(css);
})();

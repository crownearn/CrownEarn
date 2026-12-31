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

/* CrownEarn page editor (admin only).
   Opened from the admin panel: index.html?edit=1
   Tap a button to rename it, hide it, move it, or create new buttons. Press Save to publish for everyone. */
(function(){
 const CE=window.CE;
 if(!CE||typeof P==='undefined'||!P||!P.is_admin||window.__ceEdLoaded)return;
 window.__ceEdLoaded=1;window.CE_EDITING=true;
 const say=m=>{try{toast(m)}catch(e){alert(m)}};
 const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const tabNow=()=>typeof tab!=='undefined'?String(tab):'app';
 const inApp=el=>!!(el&&el.closest&&el.closest('#app'));
 let on=true,dirty=false,pending=null;
 let lay;try{lay=JSON.parse(JSON.stringify(CE.lay||{}))}catch(e){lay={}}
 lay.r=lay.r||{};lay.o=lay.o||{};lay.m=lay.m||[];lay.c=lay.c||[];CE.lay=lay;
 const apply=()=>CE.applyLayout();

 const st=document.createElement('style');
 st.textContent=`
 #ce-bar{position:fixed;top:0;left:0;right:0;z-index:9998;padding:calc(6px + env(safe-area-inset-top,0px)) 8px 6px;background:rgba(3,6,18,.94);border-bottom:1px solid rgba(243,201,105,.5);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
 #ce-bar .rw{display:flex;align-items:center;gap:6px;margin-top:5px}
 #ce-bar .rw:first-child{margin-top:0}
 #ce-bar b{flex:1;font-size:13px;color:#f3c969}
 #ce-bar button,#ce-ep button{padding:7px 10px;font-size:12.5px;border-radius:11px;white-space:nowrap}
 #ce-bar .rw2 button{flex:1;white-space:normal;padding:6px 4px;font-size:11.5px;line-height:1.2}
 #ce-h2{font-size:11.5px;color:#9fb0d8;line-height:1.4}
 #ce-ep{position:fixed;left:0;right:0;bottom:0;z-index:9999;max-height:78vh;overflow:auto;background:#0d1630;color:#eaf0ff;border-top:1px solid rgba(243,201,105,.6);border-radius:22px 22px 0 0;padding:16px 14px calc(16px + env(safe-area-inset-bottom,0px));box-shadow:0 -14px 40px rgba(0,0,0,.55)}
 #ce-ep input,#ce-ep select,#ce-ep textarea{width:100%;margin:6px 0 10px}
 #ce-ep .r{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}
 #ce-ep .r button{flex:1;min-width:120px}
 #ce-ep small{display:block;color:#8d9abd;word-break:break-all;margin-top:2px}
 #ce-ep .dg{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0}
 #ce-ep .dz{border:2px solid rgba(255,255,255,.12);border-radius:14px;padding:6px 8px 8px;text-align:center;cursor:pointer;overflow:hidden}
 #ce-ep .dz.on{border-color:#22c55e;background:rgba(34,197,94,.1)}
 #ce-ep .dz small{margin-top:6px;text-align:center}
 body.ce-edit #app button,body.ce-edit #nav button,body.ce-edit #sheet button,body.ce-edit #fab,body.ce-edit #app a.bt,body.ce-edit #app a.b,body.ce-edit #sheet a.b,body.ce-edit #app [role=button]{outline:2px dashed #f3c969!important;outline-offset:1px}
 body.ce-edit .ce-sel{outline:3px solid #22c55e!important;outline-offset:2px}
 body.ce-pend #app button{outline-color:#38bdf8!important}`;
 document.head.appendChild(st);
 document.body.classList.add('ce-edit');

 const bar=document.createElement('div');bar.id='ce-bar';
 bar.innerHTML='<div class="rw"><b>✏️ ایڈیٹر / Editor</b><button class="ok" id="ce-s">محفوظ / Save</button><button class="no" id="ce-x">باہر / Exit</button></div>'
  +'<div class="rw rw2"><button class="o" id="ce-m"></button><button class="o" id="ce-n1">➕ نیا بٹن / New</button><button class="o" id="ce-rs">↺ ری سیٹ / Reset</button></div>'
  +'<div class="rw"><div id="ce-h2" style="flex:1"></div><button class="o" id="ce-pe" style="display:none">صفحے کے آخر میں / End</button><button class="no" id="ce-pc" style="display:none">منسوخ / Cancel</button></div>';
 document.body.appendChild(bar);
 const pad=()=>{document.body.style.paddingTop=bar.offsetHeight+'px';const n=$('nav'),th=(window.CE_THEMES||[]).find(t=>t.id===(CE.ui||{}).th);if(n)n.style.top=(th&&th.topnav)?bar.offsetHeight+'px':''};
 const hint=()=>{$('ce-m').textContent=on?'ایڈٹ چالو ✓ / Editing':'براؤز / Browsing';
  $('ce-h2').innerHTML=pending?'جس بٹن کے پاس رکھنا ہے اسے دبائیں۔ دوسرے صفحے پر جانا ہو تو "براؤز" دبائیں۔<br>Tap the button next to where you want it. To go to another page, press Browsing.':(on?'بٹن دبائیں / Tap a button to edit it':'ایپ عام چل رہی ہے / App works normally');
  $('ce-pe').style.display=$('ce-pc').style.display=pending?'':'none';document.body.classList.toggle('ce-pend',!!pending);pad()};
 const panel=document.createElement('div');panel.id='ce-ep';panel.style.display='none';document.body.appendChild(panel);
 hint();

 const rule=k=>lay.r[k]||{};
 const setRule=(k,patch)=>{const r=Object.assign({},lay.r[k],patch);if(!r.n)delete r.n;if(!r.h)delete r.h;if(r.n||r.h)lay.r[k]=r;else delete lay.r[k];dirty=true};
 const closeP=()=>{panel.style.display='none';document.querySelectorAll('.ce-sel').forEach(e=>e.classList.remove('ce-sel'))};
 const orderSave=el=>{const p=el.parentNode,pk=el.dataset.cePk;if(!pk)return;lay.o[pk]=[...p.children].filter(c=>c.dataset&&c.dataset.ceK).map(c=>c.dataset.ceK);dirty=true};
 const head=(t,sub)=>`<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px"><div><b>${t}</b>${sub?'<small>'+E(sub)+'</small>':''}</div><button class="o" id="ce-c" style="flex:none">✕</button></div>`;
 const show=h=>{panel.innerHTML=h;panel.style.display='block';const c=$('ce-c');if(c)c.onclick=closeP};

 /* ---------- placing / moving ---------- */
 function startMove(el){
  if(el.dataset.ceC){pending={t:'c',id:el.dataset.ceC}}
  else{if(!inApp(el)){say('مینو اور پاپ اپ کے بٹن صرف نام بدل/ہٹا سکتے ہیں۔ / Menu and pop-up buttons can only be renamed or hidden.');return}
   pending={t:'m',k:el.dataset.ceK,ctx:tabNow(),cls:(el.className||'').replace(/\bce-\w+\b/g,'').trim(),oc:el.getAttribute('onclick')||'',html:el.innerHTML}}
  closeP();hint()}
 const place=(tk,s)=>{const x=tabNow(),p=pending;if(!p)return;
  if(p.t==='c'){const c=lay.c.find(z=>z.id===p.id);if(!c)return;c.w={t:tk,s};c.x=x;document.querySelectorAll('[data-ce-c="'+c.id+'"]').forEach(e=>e.remove())}
  else if(p.ctx===x){lay.m=lay.m.filter(m=>m.k!==p.k);lay.m.push({k:p.k,t:tk,s})}
  else{if(!CE.safeOc(p.oc)){say('یہ بٹن دوسرے صفحے پر نہیں جا سکتا۔ / This button cannot be moved to another page.');return}
   lay.c.push({id:'c'+Date.now().toString(36),kind:'clone',cls:p.cls,oc:p.oc,html:String(p.html).slice(0,500),x,src:p.k,w:{t:tk,s}});setRule(p.k,{h:1})}
  pending=null;dirty=true;closeP();hint();apply();say('ہو گیا / Done')};
 function placePanel(el){
  if(!inApp(el)){say('صفحے کے اندر کا بٹن چنیں۔ / Choose a button inside the page.');return}
  const k=el.dataset.ceK;if((pending.t==='m'&&pending.k===k)||(pending.t==='c'&&el.dataset.ceC===pending.id)){say('کوئی دوسرا بٹن چنیں۔ / Choose a different button.');return}
  el.classList.add('ce-sel');
  show(head('کہاں رکھیں؟ / Place it where?',k)+'<div class="r"><button class="ok" id="ce-pb">⬆ اس سے پہلے / Before</button><button class="ok" id="ce-pa">⬇ اس کے بعد / After</button></div>');
  $('ce-pb').onclick=()=>place(k,'b');$('ce-pa').onclick=()=>place(k,'a')}

 /* ---------- editing one button ---------- */
 function openP(el){
  apply();
  if(pending){placePanel(el);return}
  document.querySelectorAll('.ce-sel').forEach(e=>e.classList.remove('ce-sel'));el.classList.add('ce-sel');
  const k=el.dataset.ceK;
  if(el.dataset.ceC){const c=lay.c.find(z=>z.id===el.dataset.ceC);if(!c)return;
   show(head('اپنا بنایا ہوا بٹن / Your custom button',k)+'<div class="r">'+(c.kind==='clone'?'':'<button class="ok" id="ce-ed">✏️ بدلیں / Edit</button>')+'<button class="o" id="ce-mv">↔ جگہ بدلیں / Move</button><button class="no" id="ce-dl">🗑 مٹائیں / Delete</button></div>');
   if(c.kind!=='clone')$('ce-ed').onclick=()=>openCreator(c);
   $('ce-mv').onclick=()=>startMove(el);
   $('ce-dl').onclick=()=>{lay.c=lay.c.filter(z=>z.id!==c.id);if(c.src)setRule(c.src,{h:0});document.querySelectorAll('[data-ce-c="'+c.id+'"]').forEach(e=>e.remove());dirty=true;closeP();apply();say('مٹا دیا / Deleted')};
   return}
  const r=rule(k),n=CE.labelNode(el),name=r.n||(n?n.nodeValue.trim():'');
  show(head('بٹن / Button',k)
   +(n?`<label>نیا نام / New name</label><input id="ce-n" maxlength="40" value="${E(name)}"><div class="r"><button class="ok" id="ce-rn">نام رکھیں / Rename</button><button class="o" id="ce-r">اصل نام / Original</button></div>`:`<div class="mute" style="margin:8px 0">یہ بٹن صرف آئیکن ہے، اس کا نام نہیں بدل سکتا۔ / Icon-only button: no name to change.</div>`)
   +(inApp(el)?'<div class="r"><button class="ok" id="ce-mv">↔ دوسری جگہ لے جائیں / Move to another place</button></div>':'')
   +`<div class="r"><button class="${r.h?'ok':'no'}" id="ce-h">${r.h?'واپس دکھائیں / Show again':'ہٹائیں / Hide'}</button>`
   +(inApp(el)?'<button class="o" id="ce-l">◀ پہلے / Earlier</button><button class="o" id="ce-nx">بعد میں / Later ▶</button>':'')+'</div>'
   +(inApp(el)?'<div class="r"><button class="o" id="ce-g">اس قطار کی ترتیب ری سیٹ / Reset order here</button></div>':''));
  if(n){$('ce-rn').onclick=()=>{const v=$('ce-n').value.trim();if(!v){say('نام لکھیں / Write a name');return}setRule(k,{n:v});apply();say('ہو گیا / Done');closeP()};
   $('ce-r').onclick=()=>{const nn=CE.labelNode(el);if(nn&&el.dataset.ceO!==undefined)nn.nodeValue=el.dataset.ceO;setRule(k,{n:''});apply();closeP()}}
  if($('ce-mv'))$('ce-mv').onclick=()=>startMove(el);
  $('ce-h').onclick=()=>{if(!r.h&&el.closest('#nav')&&!confirm('یہ نیچے کے مینو کا بٹن ہے۔ ہٹانا ہے؟\nThis is a bottom-menu button. Hide it?'))return;setRule(k,{h:r.h?0:1});apply();closeP()};
  const mv=d=>{const p=el.parentNode,sib=[...p.children].filter(c=>c.dataset&&c.dataset.ceK),i=sib.indexOf(el),j=i+d;if(j<0||j>=sib.length){say('اور آگے نہیں جا سکتا / Cannot move further');return}
   if(d<0)sib[j].before(el);else sib[j].after(el);orderSave(el);say('جگہ بدل گئی / Moved')};
  if($('ce-l')){$('ce-l').onclick=()=>mv(-1);$('ce-nx').onclick=()=>mv(1);$('ce-g').onclick=()=>{delete lay.o[el.dataset.cePk];dirty=true;closeP();if(typeof draw==='function')draw();say('ترتیب ری سیٹ / Order reset')}}
 }

 /* ---------- new button creator ---------- */
 const ACT=[['go','Open a page / صفحہ کھولیں'],['deposit','Deposit / ڈپازٹ'],['withdraw','Withdraw / ودڈرا'],['help','Customer service / کسٹمر سروس'],['invite','Copy invite link / دعوتی لنک کاپی'],['draw','Lucky draw / لکی ڈرا'],['notify','Notifications / نوٹیفکیشن'],['changepw','Change password / پاس ورڈ بدلیں'],['lang','Change language / زبان بدلیں'],['logout','Log out / لاگ آؤٹ'],['admin','Admin panel / ایڈمن پینل'],['link','Open a website link / ویب لنک'],['wa','WhatsApp chat / واٹس ایپ'],['tel','Phone call / فون کال'],['msg','Show a message / پیغام دکھائیں'],['copy','Copy text / متن کاپی کریں']];
 const SCR=[['home','Home / ہوم'],['tasks','Tasks / ٹاسکس'],['refer','Referral / ریفرل'],['wallet','Profile / پروفائل'],['create','Add task / ٹاسک بنائیں']];
 function openCreator(c){
  const it=c?JSON.parse(JSON.stringify(c)):{id:'c'+Date.now().toString(36),kind:'d',d:'main',l:'',i:'⭐',a:{t:'go',v:'wallet'}};
  const params=()=>{const t=$('cn-a')?$('cn-a').value:(it.a||{}).t,a=it.a||{};
   if(t==='go')return `<label>کون سا صفحہ؟ / Which page?</label><select id="cn-v">${SCR.map(s=>`<option value="${s[0]}" ${a.v===s[0]?'selected':''}>${s[1]}</option>`).join('')}</select>`;
   if(t==='link')return `<label>ویب لنک (https://...) / Website link</label><input id="cn-v" placeholder="https://example.com" value="${E(a.t===t?a.v:'')}">`;
   if(t==='wa')return `<label>واٹس ایپ نمبر ملک کے کوڈ کے ساتھ / WhatsApp number with country code</label><input id="cn-v" inputmode="numeric" placeholder="923001234567" value="${E(a.t===t?a.v:'')}">`;
   if(t==='tel')return `<label>فون نمبر / Phone number</label><input id="cn-v" inputmode="tel" placeholder="03001234567" value="${E(a.t===t?a.v:'')}">`;
   if(t==='msg')return `<label>عنوان / Title</label><input id="cn-v" maxlength="60" value="${E(a.t===t?a.v:'')}"><label>پیغام / Message</label><textarea id="cn-w" rows="3" maxlength="300">${E(a.t===t?(a.w||''):'')}</textarea>`;
   if(t==='copy')return `<label>کاپی ہونے والا متن / Text to copy</label><input id="cn-v" maxlength="200" value="${E(a.t===t?a.v:'')}">`;
   return ''};
  const grid=()=>CE.designs.map(d=>`<div class="dz ${it.d===d[0]?'on':''}" data-d="${d[0]}">${CE.btnHtml({d:d[0],l:$('cn-l')?$('cn-l').value||'Button':(it.l||'Button'),i:$('cn-i')?$('cn-i').value:it.i},true)}<small>${d[1]}</small></div>`).join('');
  show(head(c?'بٹن بدلیں / Edit button':'نیا بٹن / New button','')
   +`<label>بٹن پر کیا لکھا ہو؟ / Button text</label><input id="cn-l" maxlength="30" value="${E(it.l)}" placeholder="مثلاً: واٹس ایپ / e.g. WhatsApp">`
   +`<label>آئیکن یا ایموجی (اختیاری) / Icon or emoji (optional)</label><input id="cn-i" maxlength="4" value="${E(it.i)}">`
   +`<label>بٹن کا ڈیزائن چنیں / Choose the button design</label><div class="dg" id="cn-g"></div>`
   +`<label>اس بٹن کا کام کیا ہو؟ / What should it do?</label><select id="cn-a">${ACT.map(a=>`<option value="${a[0]}" ${(it.a||{}).t===a[0]?'selected':''}>${a[1]}</option>`).join('')}</select><div id="cn-p"></div>`
   +`<div class="r"><button class="ok" id="cn-ok">${c?'محفوظ / Update':'بنائیں / Create'}</button><button class="o" id="cn-cx">منسوخ / Cancel</button></div>`);
  const redraw=()=>{$('cn-g').innerHTML=grid()};
  redraw();$('cn-p').innerHTML=params();
  $('cn-l').oninput=redraw;$('cn-i').oninput=redraw;
  $('cn-g').onclick=e=>{const d=e.target.closest('.dz');if(!d)return;it.d=d.dataset.d;redraw()};
  $('cn-a').onchange=()=>{it.a={t:$('cn-a').value};$('cn-p').innerHTML=params()};
  $('cn-cx').onclick=closeP;
  $('cn-ok').onclick=()=>{const l=$('cn-l').value.trim(),i=$('cn-i').value.trim().slice(0,4),t=$('cn-a').value,v=($('cn-v')||{}).value||'',w=($('cn-w')||{}).value||'';
   if(!l&&it.d!=='icon'){say('بٹن کا نام لکھیں / Write the button text');return}
   if(t==='link'&&!/^https:\/\/[^\s]+$/i.test(v.trim())){say('لنک https:// سے شروع ہو / Link must start with https://');return}
   if(t==='wa'&&v.replace(/\D/g,'').length<8){say('واٹس ایپ نمبر درست لکھیں / Enter a valid number');return}
   if(t==='tel'&&!v.replace(/[^\d+]/g,'')){say('فون نمبر لکھیں / Enter a phone number');return}
   if((t==='msg'||t==='copy')&&!v.trim()){say('متن لکھیں / Write the text');return}
   it.l=l;it.i=i;it.a={t,v:v.trim(),w:w.trim()};it.kind='d';
   document.querySelectorAll('[data-ce-c="'+it.id+'"]').forEach(e=>e.remove());
   const ix=lay.c.findIndex(z=>z.id===it.id);if(ix>=0)lay.c[ix]=it;else lay.c.push(it);dirty=true;closeP();
   if(it.w){apply();say('ہو گیا / Done')}else{pending={t:'c',id:it.id};hint();say('اب بٹن کی جگہ چنیں / Now choose where to put it')}}}

 /* ---------- reset ---------- */
 const saveLay=async j=>{const{error}=await sb.rpc('set_text_setting',{p_key:'ui_layout',p_text:j});if(error){say(error.message);return false}return true};
 async function resetLayout(){lay.r={};lay.o={};lay.m=[];lay.c=[];CE.lay=lay;pending=null;hint();document.querySelectorAll('[data-ce-c]').forEach(e=>e.remove());
  if(await saveLay('{}')){dirty=false;try{const c=JSON.parse(localStorage.getItem('ce_ui')||'{}');c.y={};localStorage.setItem('ce_ui',JSON.stringify(c))}catch(x){}closeP();if(typeof draw==='function')draw();say('بٹن اصل حالت میں آ گئے / Buttons reset')}}
 async function resetAll(){await resetLayout();
  const jobs=[['ui_config','{}'],['logo_main',''],['logo_login',''],['logo_loading',''],['logo_admin','']];
  for(const [k,v] of jobs){const{error}=await sb.rpc('set_text_setting',{p_key:k,p_text:v});if(error){say(error.message);return}}
  CE.ui={};CE.l={};CE.applyCss();try{localStorage.removeItem('ce_ui')}catch(x){}
  if(typeof draw==='function')draw();say('پوری ویب سائٹ اصل حالت میں آ گئی / Website fully reset')}

 /* ---------- bar buttons and taps ---------- */
 document.addEventListener('click',e=>{
  if(!on)return;const t=e.target;if(t.closest&&t.closest('#ce-bar,#ce-ep'))return;
  const el=t.closest&&t.closest(CE.SEL);
  if(el&&el.closest('#app,#nav,#sheet,#fab')){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();openP(el);return}
  if(t.closest&&t.closest('[onclick],a[href]')){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation()}
 },true);
 $('ce-m').onclick=()=>{on=!on;document.body.classList.toggle('ce-edit',on);if(!on)closeP();hint()};
 $('ce-n1').onclick=()=>{if(!on){on=true;document.body.classList.add('ce-edit');hint()}openCreator(null)};
 $('ce-rs').onclick=()=>{show(head('ری سیٹ / Reset','')+'<div class="mute" style="margin:8px 0">کیا واپس کرنا ہے؟ / What do you want to reset?</div><div class="r"><button class="no" id="ce-r1">صرف بٹنوں کی ترمیمیں / Only button edits</button></div><div class="r"><button class="no" id="ce-r2">پوری ویب سائٹ بالکل پہلے جیسی / Whole website, like the very start</button></div><div class="mute" style="margin-top:8px">دوسرا آپشن بٹن، تھیم، رنگ، تحریر اور لوگو سب اصل پر لے آتا ہے۔ ودڈرا کے خانے ویسے ہی رہتے ہیں۔ / The second option also resets theme, colours, texts and logos. Withdrawal options stay.</div>');
  $('ce-r1').onclick=()=>{if(confirm('بٹنوں کی سب ترمیمیں ختم کریں؟\nReset all button edits?'))resetLayout()};
  $('ce-r2').onclick=()=>{if(confirm('پوری ویب سائٹ اصل حالت میں لانی ہے؟\nReset the whole website?'))resetAll()}};
 $('ce-pc').onclick=()=>{pending=null;closeP();hint()};
 $('ce-pe').onclick=()=>place('@end','a');
 $('ce-x').onclick=()=>{if(dirty&&!confirm('محفوظ نہیں کیا۔ پھر بھی باہر نکلنا ہے؟\nNot saved. Exit anyway?'))return;location.href='admin.html'};
 $('ce-s').onclick=async()=>{const j=JSON.stringify(lay);if(j.length>11500){say('ترمیمیں بہت زیادہ ہیں / Too many edits');return}
  if(await saveLay(j)){dirty=false;try{const c=JSON.parse(localStorage.getItem('ce_ui')||'{}');c.y=lay;localStorage.setItem('ce_ui',JSON.stringify(c))}catch(x){}say('سب کے لیے محفوظ ہو گیا / Saved for everyone')}};
 apply();
})();

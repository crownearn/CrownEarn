/* CrownEarn page editor (admin only).
   Opened from the admin panel: index.html?edit=1
   Tap a button to rename it, hide it, or move it earlier / later. Press Save to publish for everyone. */
(function(){
 const CE=window.CE;
 if(!CE||typeof P==='undefined'||!P||!P.is_admin||window.__ceEdLoaded)return;
 window.__ceEdLoaded=1;window.CE_EDITING=true;
 const say=m=>{try{toast(m)}catch(e){alert(m)}};
 const esc2=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let on=true,dirty=false,cur=null;
 let lay;try{lay=JSON.parse(JSON.stringify(CE.lay||{}))}catch(e){lay={}}
 lay.r=lay.r||{};lay.o=lay.o||{};CE.lay=lay;

 const st=document.createElement('style');
 st.textContent=`
 body.ce-edit{padding-top:calc(50px + env(safe-area-inset-top,0px))}
 #ce-bar{position:fixed;top:0;left:0;right:0;z-index:9998;display:flex;align-items:center;gap:6px;padding:calc(6px + env(safe-area-inset-top,0px)) 8px 6px;background:rgba(3,6,18,.92);border-bottom:1px solid rgba(243,201,105,.5);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
 #ce-bar b{flex:1;font-size:13px;color:#f3c969;line-height:1.2}
 #ce-bar button,#ce-ep button{padding:7px 10px;font-size:12.5px;border-radius:11px;white-space:nowrap}
 #ce-ep{position:fixed;left:0;right:0;bottom:0;z-index:9999;max-height:70vh;overflow:auto;background:#0d1630;color:#eaf0ff;border-top:1px solid rgba(243,201,105,.6);border-radius:22px 22px 0 0;padding:16px 14px calc(16px + env(safe-area-inset-bottom,0px));box-shadow:0 -14px 40px rgba(0,0,0,.55)}
 #ce-ep input{width:100%;margin:6px 0 10px}
 #ce-ep .r{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}
 #ce-ep .r button{flex:1;min-width:120px}
 #ce-ep small{display:block;color:#8d9abd;word-break:break-all;margin-top:2px}
 body.ce-edit #app button,body.ce-edit #nav button,body.ce-edit #sheet button,body.ce-edit #fab,body.ce-edit #app a.bt,body.ce-edit #app a.b,body.ce-edit #sheet a.b,body.ce-edit #app [role=button]{outline:2px dashed #f3c969!important;outline-offset:1px}
 body.ce-edit .ce-sel{outline:3px solid #22c55e!important;outline-offset:2px}`;
 document.head.appendChild(st);
 document.body.classList.add('ce-edit');

 const bar=document.createElement('div');bar.id='ce-bar';
 bar.innerHTML='<b>✏️ ایڈیٹر / Editor<br><span style="font-weight:400;color:#8d9abd;font-size:11px" id="ce-hint"></span></b><button class="o" id="ce-m"></button><button class="ok" id="ce-s">محفوظ / Save</button><button class="no" id="ce-x">باہر / Exit</button>';
 document.body.appendChild(bar);
 const hint=()=>{$('ce-m').textContent=on?'Editing ✓ / ایڈٹ':'Browsing / براؤز';$('ce-hint').textContent=on?'Tap a button to edit it / بٹن دبائیں':'Use the app normally, then switch back / ایپ چلائیں، پھر واپس ایڈٹ'};
 hint();

 const panel=document.createElement('div');panel.id='ce-ep';panel.style.display='none';document.body.appendChild(panel);
 const rule=k=>lay.r[k]||{};
 const setRule=(k,patch)=>{const r=Object.assign({},lay.r[k],patch);if(!r.n)delete r.n;if(!r.h)delete r.h;if(r.n||r.h)lay.r[k]=r;else delete lay.r[k];dirty=true};
 const closeP=()=>{panel.style.display='none';document.querySelectorAll('.ce-sel').forEach(e=>e.classList.remove('ce-sel'));cur=null};
 const orderSave=el=>{const p=el.parentNode,pk=el.dataset.cePk;if(!pk)return;lay.o[pk]=[...p.children].filter(c=>c.dataset&&c.dataset.ceK).map(c=>c.dataset.ceK);dirty=true};

 function openP(el){
  CE.applyLayout();cur=el;document.querySelectorAll('.ce-sel').forEach(e=>e.classList.remove('ce-sel'));el.classList.add('ce-sel');
  const k=el.dataset.ceK,r=rule(k),n=CE.labelNode(el),name=r.n||(n?n.nodeValue.trim():'');
  panel.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px"><div><b>بٹن / Button</b><small>${esc2(k)}</small></div><button class="o" id="ce-c">✕</button></div>`
   +(n?`<label>نیا نام / New name</label><input id="ce-n" maxlength="40" value="${esc2(name)}"><div class="r"><button class="ok" id="ce-rn">نام رکھیں / Rename</button></div>`:`<div class="mute" style="margin:8px 0">یہ بٹن صرف آئیکن ہے، اس کا نام نہیں بدل سکتا۔ / This button is an icon only, it has no name to change.</div>`)
   +`<div class="r"><button class="${r.h?'ok':'no'}" id="ce-h">${r.h?'واپس دکھائیں / Show again':'ہٹائیں / Hide'}</button><button class="o" id="ce-r">اصل نام / Original name</button></div>`
   +`<div class="r"><button class="o" id="ce-l">◀ پہلے / Earlier</button><button class="o" id="ce-nx">بعد میں / Later ▶</button><button class="o" id="ce-g">ترتیب ری سیٹ / Reset order</button></div>`;
  $('ce-c').onclick=closeP;
  if(n){$('ce-rn').onclick=()=>{const v=$('ce-n').value.trim();if(!v){say('Write a name / نام لکھیں');return}setRule(k,{n:v});CE.applyLayout();say('Done / ہو گیا');closeP()}}
  $('ce-h').onclick=async()=>{if(!r.h&&el.closest('#nav')&&!confirm('یہ نیچے کے مینو کا بٹن ہے۔ ہٹانا ہے؟\nThis is a bottom-menu button. Hide it?'))return;setRule(k,{h:r.h?0:1});CE.applyLayout();closeP()};
  $('ce-r').onclick=()=>{const nn=CE.labelNode(el);if(nn&&el.dataset.ceO!==undefined)nn.nodeValue=el.dataset.ceO;setRule(k,{n:''});CE.applyLayout();say('Original name / اصل نام');closeP()};
  const mv=d=>{const p=el.parentNode,sib=[...p.children].filter(c=>c.dataset&&c.dataset.ceK),i=sib.indexOf(el),j=i+d;if(j<0||j>=sib.length){say('Cannot move further / اور آگے نہیں جا سکتا');return}
   if(d<0)sib[j].before(el);else sib[j].after(el);orderSave(el);say('Moved / جگہ بدل گئی')};
  $('ce-l').onclick=()=>mv(-1);$('ce-nx').onclick=()=>mv(1);
  $('ce-g').onclick=()=>{const pk=el.dataset.cePk;delete lay.o[pk];dirty=true;closeP();if(typeof draw==='function')draw();say('Order reset / ترتیب ری سیٹ')};
  panel.style.display='block'}

 /* while editing, a tap selects the button instead of running it */
 document.addEventListener('click',e=>{
  if(!on)return;const t=e.target;if(t.closest&&t.closest('#ce-bar,#ce-ep'))return;
  const el=t.closest&&t.closest(CE.SEL);
  if(el&&el.closest('#app,#nav,#sheet,#fab')){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();openP(el);return}
  if(t.closest&&t.closest('[onclick],a[href]')){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation()}
 },true);

 $('ce-m').onclick=()=>{on=!on;document.body.classList.toggle('ce-edit',on);if(!on)closeP();hint()};
 $('ce-x').onclick=()=>{if(dirty&&!confirm('محفوظ نہیں کیا۔ پھر بھی باہر نکلنا ہے؟\nNot saved. Exit anyway?'))return;location.href='admin.html'};
 $('ce-s').onclick=async()=>{const j=JSON.stringify(lay);if(j.length>11500){say('Too many edits / ترمیمیں بہت زیادہ');return}
  const{error}=await sb.rpc('set_text_setting',{p_key:'ui_layout',p_text:j});if(error){say(error.message);return}
  dirty=false;try{const c=JSON.parse(localStorage.getItem('ce_ui')||'{}');c.y=lay;localStorage.setItem('ce_ui',JSON.stringify(c))}catch(x){}
  say('Saved for everyone / سب کے لیے محفوظ ہو گیا')};
 CE.applyLayout();
})();

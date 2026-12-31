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
function ceGuideCard(){let a=ceJson('guide_pages',[]);if(!Array.isArray(a))a=[];
 return `<div class="hlp mute">These pages appear one by one after a user logs in, with Next and Back buttons. Add as many pages as you like, each with a title, text and a picture. If there are no pages here, the old text guide is used.</div><div id="gp_rows">${a.map(ceGpRow).join('')}</div><div class="row" style="justify-content:flex-start;margin-top:10px">${B('o','+ Add page','ceGpAdd()')}${B('ok','Save pages','ceSaveGp()')}</div>`}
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

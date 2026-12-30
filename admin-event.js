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

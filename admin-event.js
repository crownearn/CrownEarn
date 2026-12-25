/* Admin: logo animation (20 styles) and special-day event (greeting pop-up + event mission). */
let EVA=null,EVO=null;
function evInit(){if(EVA!==null)return;EVA=(sv('brand_anim').text_value||'');try{EVO=JSON.parse(sv('event_cfg').text_value||'null')}catch(e){EVO=null}EVO=EVO||{on:0,id:'',logo:'',en:'',ur:'',sub_en:'',sub_ur:'',times:1}}
const evLogoNow=()=>{const v=(sv('logo_main').text_value||'');return v};
const evName=f=>{const l=(window.CE_LOGOS||[]).find(x=>x[0]===f);return l?l[1]:f};
async function evPush(msg){const j=EVO&&(EVO.id||EVO.on||EVO.en)?JSON.stringify(EVO):'';
 if(window.ROLE==='viewer'){toast('View only: this role cannot change anything');return false}
 const{error}=await sb.rpc('admin_set_brand_event',{p_anim:EVA||'',p_event:j});if(error){toast(error.message);return false}
 try{const c=JSON.parse(localStorage.getItem('ce_ui')||'{}')||{};c.a=EVA||'';c.ev=j;localStorage.setItem('ce_ui',JSON.stringify(c))}catch(e){}
 if(msg)toast(msg);await load();return true}
async function evAnim(k){evInit();EVA=k;await evPush(k?'Animation applied':'Animation off')}
function evCard(){evInit();const cur=evLogoNow(),L=window.CE_LA_LIST||[];
 const prev=k=>{const inner=(window.ceLogoRaw?ceLogoRaw(44,/^logo-[vx]\d+\.png$/.test(cur)?cur:undefined,true):'');return k?`<span class="la la-${k}">${inner}</span>`:inner};
 const btn=(k,n)=>`<button aria-label="animation ${esc(n)}" class="${EVA===k?'g':'o'}" style="display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 4px;border-radius:14px;font-size:11px;line-height:1.2" onclick="evAnim('${k}')"><span style="display:flex;height:48px;align-items:center;justify-content:center;overflow:visible">${prev(k)}</span><span>${EVA===k?'✓ ':''}${esc(n)}</span></button>`;
 const occ=Object.keys(window.CE_EV||{});const sel=EVO.logo&&occ.includes(EVO.logo)?EVO.logo:'';
 return `<div class="card"><b>Logo animation</b><div class="mute hlp">Choose how your logo moves everywhere in the app: loading screen, login, header and the greeting. Pick "No animation" for the plain logo.</div>
 <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:12px">${btn('','No animation')}${L.map(a=>btn(a[0],a[1])).join('')}</div></div>
 <div class="card"><b>Special day greeting</b><div class="mute hlp">Shows a greeting with your event logo when members open the app, for example Eid Mubarak. It appears only the number of times you choose, then stops. Switch it off to return to the plain classic app with no event.</div>
 <label>Occasion</label><select id="ev_occ" onchange="evOcc(this.value)"><option value="">Custom (write your own)</option>${occ.map(f=>`<option value="${f}" ${sel===f?'selected':''}>${esc(evName(f))}</option>`).join('')}</select>
 <label>Title in English</label><input id="ev_en" maxlength="60" value="${esc(EVO.en)}">
 <label>Title in Urdu</label><input id="ev_ur" maxlength="60" dir="rtl" value="${esc(EVO.ur)}">
 <label>Message in English</label><input id="ev_sen" maxlength="160" value="${esc(EVO.sub_en)}">
 <label>Message in Urdu</label><input id="ev_sur" maxlength="160" dir="rtl" value="${esc(EVO.sub_ur)}">
 <label>How many times to show it to each member</label><select id="ev_t">${[1,2,3].map(n=>`<option ${+EVO.times===n?'selected':''} value="${n}">${n} ${n>1?'times':'time'}</option>`).join('')}</select>
 <div class="mute hlp" style="margin-top:6px">Status: <b>${EVO.on?'ON, members will see it':'OFF'}</b></div>
 <div class="row" style="justify-content:flex-start;gap:8px;margin-top:10px">${B('ok','Save and turn on event','evSave(1)')}${B('o','Preview greeting','evPrev()')}${B('no','Turn off event','evSave(0)')}</div>
 <div class="row" style="justify-content:flex-start;gap:8px;margin-top:8px">${B('o','Show again to everyone','evAgain()')}${B('g','Create event mission','evMission()')}</div></div>`}
function evOcc(f){evInit();const p=(window.CE_EV||{})[f];if(!p)return;$('ev_en').value=p[0];$('ev_ur').value=p[1];$('ev_sen').value=p[2];$('ev_sur').value=p[3];EVO.logo=f}
function evRead(){evInit();const f=$('ev_occ').value;EVO.en=$('ev_en').value.trim();EVO.ur=$('ev_ur').value.trim();EVO.sub_en=$('ev_sen').value.trim();EVO.sub_ur=$('ev_sur').value.trim();EVO.times=+$('ev_t').value||1;
 EVO.logo=f||(/^logo-[vx]\d+\.png$/.test(evLogoNow())?evLogoNow():'')}
async function evSave(on){evRead();if(on&&!EVO.en){toast('Write the title in English');return}
 if(on&&!EVO.id)EVO.id=Date.now().toString(36);EVO.on=on?1:0;await evPush(on?'Event is ON':'Event is OFF')}
function evPrev(){evRead();if(!EVO.en){toast('Write the title first');return}if(window.ceEvShow)ceEvShow(Object.assign({},EVO,{id:'preview'}),true)}
async function evAgain(){evRead();if(!EVO.en){toast('Write the title first');return}EVO.id=Date.now().toString(36);EVO.on=1;await evPush('Members will see it again')}
function evMission(){evRead();const n=(EVO.logo.match(/logo-v(\d+)\.png/)||[])[1];const t=EVO.en?EVO.en.replace(/[!.]+$/,'')+' special mission':'Special mission';
 try{shOpen('earn');SO.missions=true}catch(e){}
 ceMNewForm();CEMF.title=t;CEMF.title_ur=EVO.ur?EVO.ur.replace(/[!۔.]+$/,'')+' کا خصوصی مشن':'';CEMF.icon=n?('ev:'+n):'🎉';ceMRedraw()}

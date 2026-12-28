/* ===== admin-promo.js: Register bonus, Lucky spin boxes, Promo codes (Settings > Earning tools) ===== */
(function(){
 var h=function(s){return esc(s==null?'':s)};
 Object.assign(NUM,{reg_bonus_pts:'Register bonus: points a new member gets when signing up'});

 /* ----- Register bonus ----- */
 function regCard(){
  var on=Number(sv('reg_bonus_on').value)===1;
  return '<div class="card"><div class="row" style="flex-wrap:nowrap"><div style="flex:1"><b>Register bonus: '+(on?'<span style="color:#12994a">ON</span>':'<span style="color:#e11d48">OFF</span>')+'</b><div class="mute hlp">When it is ON, every new member gets the points below as soon as they sign up. Turn it OFF and new members get nothing. A new account on a phone that already has another account never gets it (this stops fake accounts).</div></div>'
   +'<button class="'+(on?'ok':'o')+'" onclick="regToggle('+(on?0:1)+')">'+(on?'On · tap to turn off':'Off · tap to turn on')+'</button></div></div>'+numC('reg_bonus_pts')}
 window.regToggle=async function(v){await rpc('set_setting',{p_key:'reg_bonus_on',p_value:v},v?'Register bonus is ON':'Register bonus is OFF')};

 /* ----- Lucky spin ----- */
 var SPD=null;
 function spRead(){
  var a=[];try{var t=sv('spin_cfg').text_value;if(t)a=JSON.parse(t)}catch(e){}
  if(!Array.isArray(a))a=[];
  return{on:Number(sv('spin_on').value)===1,boxes:a.map(function(x){return{p:Number(x.p)||0,w:Number(x.w)||0}})}}
 function spCard(){
  if(!SPD)SPD=spRead();
  var tot=0,ev=0;SPD.boxes.forEach(function(b){tot+=b.w;ev+=b.p*b.w/100});
  var rows=SPD.boxes.map(function(b,i){
   return '<div style="display:grid;grid-template-columns:auto 1fr 1fr auto;gap:6px;align-items:center;margin-top:6px"><b style="min-width:54px">Box '+(i+1)+'</b>'
    +'<input type="number" min="0" max="100000" inputmode="numeric" aria-label="Points in box '+(i+1)+'" value="'+b.p+'" oninput="spSet('+i+',\'p\',this.value)">'
    +'<input type="number" min="0" max="100" step="0.1" inputmode="decimal" aria-label="Chance percent of box '+(i+1)+'" value="'+b.w+'" oninput="spSet('+i+',\'w\',this.value)">'
    +'<button class="o" aria-label="remove box" onclick="spDel('+i+')">✕</button></div>'}).join('');
  return '<div class="card"><div class="row" style="flex-wrap:nowrap"><div style="flex:1"><b>Lucky spin: '+(SPD.on?'<span style="color:#12994a">ON</span>':'<span style="color:#e11d48">OFF</span>')+'</b><div class="mute hlp">A free wheel next to the daily bonus. A member picks ONE each day: the daily bonus, or one spin. You decide how many boxes (2 to 8), the points in each box, and the chance (percent) of each box. The wheel pays exactly by your chances. Members see the points on the wheel but never the percentages.</div></div>'
   +'<button class="'+(SPD.on?'ok':'o')+'" onclick="spOn()">'+(SPD.on?'Spin is ON':'Spin is OFF')+'</button></div>'
   +'<div class="mute" style="margin-top:8px;font-size:12px">Box · points · chance %</div>'+rows
   +'<div style="margin-top:10px;padding:10px;border-radius:12px;background:rgba(127,127,127,.10);font-size:13px">Chances add up to <b style="color:'+(tot>100.0001?'#e11d48':'inherit')+'">'+(Math.round(tot*100)/100)+'%</b> (must be 100 or less). Average points per spin: <b>'+(Math.round(ev*10)/10)+'</b> · daily bonus now: <b>'+Number(sv('daily_bonus').value||0)+'</b>'+(ev>Number(sv('daily_bonus').value||0)?'<br><span style="color:#b45309">The spin pays more on average than the daily bonus, so it costs you more.</span>':'')+'</div>'
   +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px"><button class="o" onclick="spAdd()" '+(SPD.boxes.length>=8?'disabled':'')+'>+ Add a box</button><button class="g" onclick="spSave()">Save spin</button></div></div>'}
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
    +'<button class="o" onclick="prSet('+p.id+','+(p.active?'false':'true')+')">'+(p.active?'⏸ Pause':'▶ Resume')+'</button><button class="no" onclick="prDel('+p.id+')">🗑 Delete</button></div></div>'}).join(''):'<div class="mute" style="padding:8px">No promo codes yet.</div>');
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

 var _s=settingsV;
 settingsV=function(){var hh=_s();
  var g=grp('regb','🆕','c3','Register bonus','Points a new member gets when signing up, with an on/off switch',regCard())
   +grp('spin','🎰','c3','Lucky spin','Free daily wheel: boxes, points and chances you choose',spCard())
   +grp('promo','🎟','c3','Promo codes','Create codes that give points: how many members can use each',prCard());
  var m='<div class="card"><button class="o" onclick="sb.auth.signOut()';
  return hh.includes(m)?hh.replace(m,g+m):hh+g};
})();

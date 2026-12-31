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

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

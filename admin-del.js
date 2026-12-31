/* ===== admin-del.js: delete a user (4 confirmations) with a reason the user sees on a full-screen page ===== */
(function(){
 var REASONS=['Fake or copied proofs','Not completing tasks','Account inactive / unused','Abuse, fraud or cheating','Breaking the rules'];
 function askReason(name){return new Promise(function(res){
  var o=document.createElement('div');o.style.cssText='position:fixed;inset:0;z-index:96;background:rgba(40,0,8,.88);display:flex;align-items:center;justify-content:center;padding:18px';
  o.innerHTML='<div class="card" role="dialog" aria-modal="true" style="width:100%;max-width:420px;border:2px solid #e0475b;max-height:92vh;overflow:auto"><b style="color:#e0475b">🗑 Why delete '+esc(name||'this user')+'?</b>'
   +'<div class="hlp mute" style="margin-top:6px">The user sees this reason on a full-screen page. Pick one, or write your own.</div>'
   +'<div id="dlr" style="display:flex;flex-wrap:wrap;gap:8px;margin:12px 0">'+REASONS.map(function(r,i){return '<button class="o" data-i="'+i+'" style="font-size:13px;padding:8px 12px">'+esc(r)+'</button>'}).join('')+'</div>'
   +'<label style="margin-top:0">Reason shown to the user</label><textarea id="dlw" maxlength="300" rows="3" style="width:100%" placeholder="Write your own reason, or leave empty to use the standard text"></textarea><div class="mute hlp" id="dlc" style="text-align:right">0/300</div>'
   +'<div class="row" style="justify-content:flex-end;margin-top:10px"><button class="o" id="dlx">Cancel</button><button class="no" id="dlo">Next</button></div></div>';
  document.body.appendChild(o);var t=o.querySelector('#dlw');
  o.querySelectorAll('#dlr button').forEach(function(b){b.onclick=function(){t.value=REASONS[+b.getAttribute('data-i')];o.querySelectorAll('#dlr button').forEach(function(x){x.classList.remove('ok');x.classList.add('o')});b.classList.remove('o');b.classList.add('ok');o.querySelector('#dlc').textContent=t.value.length+'/300'}});
  t.oninput=function(){o.querySelector('#dlc').textContent=t.value.length+'/300'};
  var done=function(v){o.remove();res(v)};o.querySelector('#dlx').onclick=function(){done(null)};o.querySelector('#dlo').onclick=function(){done(t.value.trim())}})}
 window.ceDelUser=async function(id){
  if(window.__DELBUSY)return;window.__DELBUSY=1;
  try{
   var nm=(window.NM&&NM[id])||'this user',em=(window.EM&&EM[id])||'';
   if(!await holdConfirm('Step 1 of 4','Delete '+nm+(em?' ('+em+')':'')+'?\nTheir account will be closed for good.\nThey can never make a new account with this email.','Continue',3))return;
   var why=await askReason(nm);if(why===null)return;
   var shown=why||'Your account was removed because it broke our rules.';
   if(!await holdConfirm('Step 2 of 4','The user will see this reason:\n\n"'+shown+'"\n\nIs this correct?','Yes, correct',3))return;
   if(!await holdConfirm('Step 3 of 4','Are you really sure?\nTheir points, tasks and access stop right now.\nOnly you can bring the account back (Restore button).','I am sure',4))return;
   if(!await holdConfirm('Final step 4 of 4','Type DELETE in the box and press the red button.','Delete this user',3,'DELETE'))return;
   var r=await sb.rpc('admin_delete_user',{p_user:id,p_reason:why||null});
   if(r.error){var m=r.error.message||String(r.error);await notice('User was NOT deleted',m+(/could not find|schema cache|not found|does not exist|404/i.test(m)?'\n\nRun the latest SQL part (part 11) in Supabase > SQL Editor first.':''),'OK',true);return}
   toast('User deleted');try{await fetchUsers();draw()}catch(e){}
  }finally{window.__DELBUSY=0}};
 window.ceRestoreU=async function(id){
  if(!await uiConfirm('Restore this account?','The user can log in and use the app again.','Restore',false))return;
  var r=await sb.rpc('admin_restore_user',{p_user:id});
  if(r.error){toast(r.error.message);return}
  toast('Account restored');try{await fetchUsers();draw()}catch(e){}};
 try{Object.assign(CE_HELP,{'🗑 delete':'اس صارف کو ہمیشہ کے لیے ہٹا دیں۔ چار بار تصدیق ہوتی ہے اور وجہ صارف کو ایک پورے صفحے پر دکھتی ہے۔ وہ اسی ای میل سے نیا اکاؤنٹ نہیں بنا سکتا۔','restore':'ڈیلیٹ کیا ہوا اکاؤنٹ واپس بحال کریں۔','delete':'اس صارف کو ہمیشہ کے لیے ہٹا دیں۔','turn force update on':'پرانی ایپ والے سب ممبرز کو پورا صفحہ آئے گا اور اپڈیٹ دبائے بغیر ایپ نہیں کھلے گی۔ نئی فائلیں اپلوڈ کرنے کے بعد ہی آن کریں۔','turn force update off':'زبردستی اپڈیٹ بند، سب ممبرز پہلے کی طرح ایپ کھول سکتے ہیں۔'});Object.keys(CE_HELP).forEach(function(k){if(CE_HELP_KEYS.indexOf(k)<0)CE_HELP_KEYS.push(k)});CE_HELP_KEYS.sort(function(a,b){return b.length-a.length})}catch(e){}
})();

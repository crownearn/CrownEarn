/* ===== admin-boot.js: starts the admin panel once every other script is loaded ===== */
(async()=>{try{
 if(typeof supabase==='undefined'){$('app').innerHTML='<div class="card"><b>Could not load the library.</b><div class="mute">Try Wi-Fi or mobile data, then refresh.</div></div>';return}
 sb=supabase.createClient(SB_URL,SB_KEY);
 const{data:{session}}=await sb.auth.getSession();
 if(!session){if(window.ceAdminLogin){ceAdminLogin();return}$('app').innerHTML='<div class="card"><b>Please log in first.</b><p class="mute">Open the main app, log in with your admin account, then come back here.</p><a class="b" href="index.html">Open the app</a></div>';return}
 if(!await ceMfaGate())return;
 let role=null;{const rr=await sb.rpc('staff_role');if(!rr.error)role=rr.data||null;else{const{data:me}=await sb.from('profiles').select('is_admin').eq('id',session.user.id).single();role=(me&&me.is_admin)?'owner':null}}
 if(!role){try{localStorage.removeItem('ce_adm_uid')}catch(e){}$('app').innerHTML='<div class="card"><b>Team members only.</b><p class="mute">This account is not an admin, manager or viewer. If the owner invited you, open the main app with this Gmail and press Accept first.</p><a class="b" href="index.html?app=1">Open the app</a></div>';setTimeout(function(){location.replace('index.html?app=1')},900);return}
 try{if(role==='owner')localStorage.setItem('ce_adm_uid',session.user.id)}catch(e){}
 window.ROLE=role;document.body.classList.add('role-'+role);
 await load()}catch(e){$('app').innerHTML=`<div class="card">${esc(e.message)}</div>`}})();

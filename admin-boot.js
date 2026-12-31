/* ===== admin-boot.js: starts the admin panel once every other script is loaded ===== */
(async()=>{try{
 if(typeof supabase==='undefined'){$('app').innerHTML='<div class="card"><b>Could not load the library.</b><div class="mute">Try Wi-Fi or mobile data, then refresh.</div></div>';return}
 sb=supabase.createClient(SB_URL,SB_KEY);
/* log out always works: if the library hangs (another open tab holds its lock) the saved login is removed by hand */
function ceHardSignOut(c){if(!c||c.__hs)return;c.__hs=1;const o=c.auth.signOut.bind(c.auth);
 c.auth.signOut=async function(opt){let ok=false;try{const x=await Promise.race([o(opt),new Promise(r=>setTimeout(()=>r('T'),2500))]);ok=(x!=='T')}catch(e){}
  try{Object.keys(localStorage).forEach(k=>{if(/^sb-.*-auth-token/.test(k)||k==='ce_adm_uid'||k==='ce_staff_uid')localStorage.removeItem(k)})}catch(e){}
  try{sessionStorage.clear()}catch(e){}
  if(!ok)setTimeout(()=>{try{location.replace('index.html?app=1')}catch(e){}},60);
  return{error:null}}}
ceHardSignOut(sb);
 const{data:{session}}=await sb.auth.getSession();
 if(!session){location.replace('index.html?app=1');return}
 if(!await ceMfaGate())return;
 let role=null;{const rr=await sb.rpc('staff_role');if(!rr.error)role=rr.data||null;else{const{data:me}=await sb.from('profiles').select('is_admin').eq('id',session.user.id).single();role=(me&&me.is_admin)?'owner':null}}
 if(!role){try{localStorage.removeItem('ce_adm_uid');localStorage.removeItem('ce_staff_uid')}catch(e){}location.replace('index.html?app=1');return}
 try{localStorage.setItem('ce_staff_uid',session.user.id);if(role==='owner')localStorage.setItem('ce_adm_uid',session.user.id)}catch(e){}
 try{sb.auth.onAuthStateChange((ev,ss)=>{if(ev==='SIGNED_OUT'||(ss&&ss.user&&ss.user.id!==session.user.id)){try{document.documentElement.style.display='none'}catch(e){}location.replace('index.html?app=1')}})}catch(e){}
 window.ROLE=role;try{const ping=()=>sb.rpc('touch_seen');ping();setInterval(ping,60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)ping()})}catch(e){}
document.body.classList.add('role-'+role);
 await load()}catch(e){$('app').innerHTML=`<div class="card">${esc(e.message)}</div>`}})();

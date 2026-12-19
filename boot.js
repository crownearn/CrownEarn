/* ===== boot.js: starts the app once all the other scripts are loaded ===== */
(async()=>{try{const{data}=await Promise.race([sb.auth.getSession(),new Promise((_,r)=>setTimeout(()=>r(new Error('Timed out reaching the database. Check your internet.')),10000))]);if(data.session){U=data.session.user;await applyRef();await load();_obOpen()}else auth()}
catch(e){$('app').innerHTML=`<div class="card">Cannot reach the database.<div class="mute">${esc(e.message)}</div></div>`}})();

/* ===== member-plus.js: weekly top inviters, withdrawal progress line, log out from all devices ===== */
(function(){
 const st=document.createElement('style');
 st.textContent='.wtl{display:flex;align-items:center;gap:4px;margin-top:6px;font-size:11px;flex-wrap:wrap}.wtl i{font-style:normal;padding:2px 8px;border-radius:99px;background:color-mix(in srgb,var(--ink) 8%,transparent);color:var(--mute)}.wtl i.on{background:color-mix(in srgb,var(--pri) 18%,transparent);color:var(--pri);font-weight:700}.wtl i.no{background:#fde2e6;color:#c0263f;font-weight:700}.wtl s{opacity:.4;text-decoration:none}.rbd{margin:10px 0}.rbd .rbr{display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid color-mix(in srgb,var(--ink) 8%,transparent)}.rbd .rbr:last-child{border:0}.rbd .rbn{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:13px;background:color-mix(in srgb,var(--gold) 25%,transparent)}.rbd .rbm{flex:1;font-weight:600}.rbd .rbc{font-weight:800;color:var(--pri)}';
 document.head.appendChild(st);
 /* withdrawal progress: Requested > Reviewed > Paid (or Rejected) */
 window.ceWdTl=function(status){
  const u=typeof ceUr==='function'&&ceUr(),T=u?['درخواست','جائزہ','ادا']:['Requested','Reviewed','Paid'];
  if(status==='rejected')return '<div class="wtl"><i class="on">'+T[0]+'</i><s>›</s><i class="no">'+(u?'مسترد، رقم واپس':'Rejected, points returned')+'</i></div>';
  const n=status==='paid'?3:status==='approved'?2:1;
  return '<div class="wtl">'+T.map((t,i)=>'<i class="'+(i<n?'on':'')+'">'+(i<n?'✓ ':'')+t+'</i>').join('<s>›</s>')+'</div>';};
 /* weekly top inviters */
 window.RB=null;
 window.ceRefBoard=function(){
  const R=window.RB;if(!Array.isArray(R))return '';
  const u=typeof ceUr==='function'&&ceUr();
  if(!R.length)return '<div class="card rbd"><b>🏆 '+(u?'اس ہفتے کے ٹاپ انوائٹرز':'Top inviters this week')+'</b><div class="mute" style="margin-top:6px">'+(u?'ابھی کسی نے دوست نہیں بلائے۔ پہلے آپ بنیں!':'No one has invited a friend yet. Be the first!')+'</div></div>';
  return '<div class="card rbd"><b>🏆 '+(u?'اس ہفتے کے ٹاپ انوائٹرز':'Top inviters this week')+'</b>'+R.map((x,i)=>'<div class="rbr"><span class="rbn">'+(i+1)+'</span><span class="rbm">'+esc(x.name||'?')+(x.me?' ('+(u?'آپ':'you')+')':'')+'</span><span class="rbc">'+(+x.n||0)+' '+(u?'دوست':'friends')+'</span></div>').join('')+'</div>';};
 async function load(){try{const{data,error}=await sb.rpc('referral_board');window.RB=(!error&&Array.isArray(data))?data:[];try{if(typeof tab!=='undefined'&&tab==='refer'&&typeof draw==='function')draw()}catch(e){}}catch(e){window.RB=[]}}
 onHook('draw',()=>{if(window.RB===null&&!window.__rbL&&typeof U!=='undefined'&&U){window.__rbL=1;load()}});
 /* log out from every device */
 window.logoutAll=async function(){
  const u=typeof ceUr==='function'&&ceUr();
  if(!await uiConfirm(u?'ہر ڈیوائس سے لاگ آؤٹ؟':'Log out from all devices?',u?'آپ کے اکاؤنٹ کے تمام فون اور براؤزر لاگ آؤٹ ہو جائیں گے۔':'Every phone and browser signed in to your account will be logged out. You can log in again any time.',u?'لاگ آؤٹ':'Log out all',true))return;
  try{await sb.auth.signOut({scope:'global'})}catch(e){try{await sb.auth.signOut()}catch(e2){}}
  location.reload()};
})();

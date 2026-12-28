/* ===== spin-promo.js (member): free Lucky spin (instead of the daily bonus, once a day) and Promo codes ===== */
(function(){
 var SP={on:false,boxes:[],claimed:false,t:0,busy:false,spinning:false};
 var COL=['#f5b301','#2563eb','#10b981','#e11d48','#8b5cf6','#f97316','#0ea5e9','#84cc16'];
 function fetchSpin(){
  if(typeof sb==='undefined'||typeof P==='undefined'||!P||SP.busy||Date.now()-SP.t<30000)return;
  SP.busy=true;SP.t=Date.now();
  sb.rpc('spin_info').then(function(r){SP.busy=false;if(r&&r.data){var d=r.data;SP.on=!!d.on;SP.boxes=Array.isArray(d.boxes)?d.boxes:[];SP.claimed=!!d.claimed;patch()}},function(){SP.busy=false})}
 function patch(){
  try{
   if(typeof tab==='undefined'||tab!=='home')return;
   var b=document.querySelector('.days+button');if(!b)return;
   var card=b.closest('.card');if(!card)return;
   if(!card.querySelector('.spb')&&SP.on&&SP.boxes.length>=2&&!b.disabled){
    b.insertAdjacentHTML('afterend','<div class="spor">'+L('or','یا')+'</div><button class="o w spb" onclick="spinOpen()">🎰 '+L('Free lucky spin','مفت لکی اسپن')+'</button><div class="mute spn">'+L('Pick one a day: the daily bonus, or a lucky spin that can give more.','روزانہ ایک چنیں: ڈیلی بونس، یا لکی اسپن جس میں زیادہ بھی مل سکتا ہے۔')+'</div>')}
   if(!document.querySelector('.prb')){card.insertAdjacentHTML('afterend','<button class="o w prb" onclick="promoOpen()" style="margin:-4px 0 12px">🎟 '+L('I have a promo code','میرے پاس پرومو کوڈ ہے')+'</button>')}
  }catch(e){}}
 onHook('draw',function(){patch();fetchSpin()});

 function wheel(){
  var n=SP.boxes.length,seg=360/n,r=120,cx=130,cy=130,s='';
  for(var i=0;i<n;i++){
   var a0=(i*seg-90)*Math.PI/180,a1=((i+1)*seg-90)*Math.PI/180,x0=cx+r*Math.cos(a0),y0=cy+r*Math.sin(a0),x1=cx+r*Math.cos(a1),y1=cy+r*Math.sin(a1);
   var am=((i+.5)*seg-90)*Math.PI/180,tx=cx+r*.66*Math.cos(am),ty=cy+r*.66*Math.sin(am),rot=(i+.5)*seg;
   s+='<path d="M'+cx+' '+cy+' L'+x0.toFixed(1)+' '+y0.toFixed(1)+' A'+r+' '+r+' 0 0 1 '+x1.toFixed(1)+' '+y1.toFixed(1)+' Z" fill="'+COL[i%COL.length]+'" stroke="#fff" stroke-width="2"/>'
    +'<text x="'+tx.toFixed(1)+'" y="'+ty.toFixed(1)+'" transform="rotate('+rot+' '+tx.toFixed(1)+' '+ty.toFixed(1)+')" text-anchor="middle" dominant-baseline="middle" fill="#fff" font-weight="800" font-size="'+(n>6?15:18)+'">'+esc(String(SP.boxes[i]))+'</text>'}
  return '<div class="spw"><div class="spp" aria-hidden="true">▼</div><svg id="spsvg" viewBox="0 0 260 260" role="img" aria-label="Lucky spin wheel"><g id="spg" style="transform-origin:130px 130px">'+s+'</g><circle cx="130" cy="130" r="16" fill="#fff" stroke="#e5e7eb" stroke-width="3"/></svg></div>'}
 window.spinOpen=function(){
  if(!SP.on||SP.boxes.length<2){toast(L('The lucky spin is not available right now','لکی اسپن ابھی دستیاب نہیں'));return}
  sheet('🎰 '+L('Lucky spin','لکی اسپن'),L('Free, once a day. Using the spin counts as today\'s daily claim.','مفت، دن میں ایک بار۔ اسپن آج کا ڈیلی کلیم شمار ہوگا۔'),wheel()+'<div class="mute" style="text-align:center;margin-top:6px">'+L('The number you land on is added to your points.','جس خانے پر رکے وہ رقم آپ کے پوائنٹس میں شامل ہوگی۔')+'</div>',L('Spin','گھمائیں'),'spinGo()')};
 window.spinGo=async function(){
  if(SP.spinning)return;SP.spinning=true;
  var btn=document.querySelector('.sh .g');if(btn){btn.disabled=true;btn.textContent='…'}
  var r=await sb.rpc('spin_wheel');
  if(r.error){SP.spinning=false;toast(r.error.message);if(btn){btn.disabled=false;btn.textContent=L('Spin','گھمائیں')}return}
  var d=r.data||{},n=SP.boxes.length,seg=360/n,g=document.getElementById('spg'),
   reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,
   deg=360*5-(Number(d.index)+.5)*seg;
  if(g){g.style.transition=reduce?'none':'transform 4.4s cubic-bezier(.12,.7,.1,1)';g.style.transform='rotate('+deg+'deg)'}
  SP.claimed=true;
  setTimeout(async function(){
   SP.spinning=false;SP.t=0;
   try{await load()}catch(e){}
   win('🎰 '+(Number(d.points)>0?L('You won!','مبارک ہو!'):L('Better luck tomorrow','کل پھر کوشش کریں')),(Number(d.points)>0?'+'+d.points+' '+L('points','پوائنٹس'):L('This time it was 0 points. Come back tomorrow.','اس بار 0 پوائنٹس نکلے۔ کل پھر آئیں۔')))},reduce?200:4700)};

 window.promoOpen=function(){
  sheet('🎟 '+L('Promo code','پرومو کوڈ'),L('Paste your code to get points. Each code works once per account.','اپنا کوڈ لکھیں اور پوائنٹس پائیں۔ ایک کوڈ ایک اکاؤنٹ پر ایک ہی بار چلتا ہے۔'),
   '<label for="pcd">'+L('Promo code','پرومو کوڈ')+'</label><input id="pcd" maxlength="24" autocapitalize="characters" autocomplete="off" placeholder="CE-XXXXXX" style="text-transform:uppercase;letter-spacing:2px;text-align:center;font-weight:800;font-size:18px">',L('Redeem','کوڈ لگائیں'),'promoGo()');
  setTimeout(function(){var i=document.getElementById('pcd');if(i)i.focus()},150)};
 window.promoGo=async function(){
  var i=document.getElementById('pcd'),c=(i&&i.value||'').trim();if(!c){toast(L('Enter a promo code','پرومو کوڈ لکھیں'));return}
  var btn=document.querySelector('.sh .g');if(btn)btn.disabled=true;
  var r=await sb.rpc('redeem_promo',{p_code:c});
  if(r.error){toast(r.error.message);if(btn)btn.disabled=false;return}
  try{await load()}catch(e){}
  win('🎟 '+L('Promo code applied','پرومو کوڈ لگ گیا'),'+'+r.data+' '+L('points added to your account','پوائنٹس آپ کے اکاؤنٹ میں شامل ہو گئے'))};

 var st=document.createElement('style');
 st.textContent='.spor{text-align:center;color:var(--mute);font-size:12px;margin:8px 0 6px}.spn{font-size:12px;text-align:center;margin-top:6px}.spw{position:relative;width:min(280px,80vw);margin:14px auto 4px}.spw svg{width:100%;height:auto;display:block;filter:drop-shadow(0 6px 14px rgba(0,0,0,.18))}.spp{position:absolute;left:50%;top:-14px;transform:translateX(-50%);font-size:26px;color:#e11d48;z-index:2;line-height:1;text-shadow:0 2px 4px rgba(0,0,0,.25)}';
 document.head.appendChild(st);
})();

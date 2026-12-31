/* ===== features2.js: maintenance screen, level card, new-user checklist, notification choices, FAQ with search,
   privacy policy and a small client error reporter. Everything here fails quietly: if a call does not work,
   the rest of the app keeps running. ===== */
(function(){
 var ur=function(){try{return localStorage.getItem('lang')==='ur'}catch(e){return false}};
 var T=function(e,u){return ur()?u:e};
 var H=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
 var me=function(){try{return (typeof P!=='undefined'&&P&&P.id)?P:null}catch(e){return null}};
 var isStaff=function(){var p=me();return !!(p&&(p.is_admin||p.staff_role))};
 var num=function(n){return Number(n||0).toLocaleString('en-US',{maximumFractionDigits:0})};

 /* ---------- 1) error reporter (throttled, never throws) ---------- */
 var sent={},sentN=0;
 function report(msg,src){
  try{
   msg=String(msg||'').slice(0,400);if(!msg||/^Script error/i.test(msg)||/^Rejected$|^undefined$|^null$|^\[object|ResizeObserver|Non-Error promise rejection|Load failed|Failed to fetch|NetworkError|AbortError/i.test(msg))return;
   var k=msg+'|'+src;if(sent[k]||sentN>=6||typeof sb==='undefined')return;sent[k]=1;sentN++;
   Promise.resolve(sb.rpc('log_client_error',{p_msg:msg,p_src:String(src||'').slice(0,200),p_ua:String(navigator.userAgent||'').slice(0,200)})).catch(function(){});
  }catch(e){}}
 window.addEventListener('error',function(e){report(e&&e.message,(e&&e.filename||'')+':'+(e&&e.lineno||''))});
 window.addEventListener('unhandledrejection',function(e){var r=e&&e.reason;report(r&&r.message||r,'promise')});

 /* ---------- 2) maintenance screen ---------- */
 var MT={on:false,msg:'',t:0};
 function mtFetch(){
  if(typeof sb==='undefined'||Date.now()-MT.t<20000)return;MT.t=Date.now();
  Promise.resolve(sb.from('settings').select('key,value,text_value').in('key',['maintenance','maintenance_msg','force_update_build'])).then(function(r){
   var m={};((r&&r.data)||[]).forEach(function(x){m[x.key]=x});
   MT.up=Number((m.force_update_build||{}).value)||0;MT.on=Number((m.maintenance||{}).value)===1;upShow();MT.msg=String((m.maintenance_msg||{}).text_value||'').trim();mtShow()}).catch(function(){});}
 var UPB=Number(window.CE_BUILD)||0;
 function upShow(){
  var old=document.getElementById('ce-up');
  if(!MT.up||MT.up<=UPB||isStaff()){if(old)old.remove();return}
  if(old)return;
  var d=document.createElement('div');d.id='ce-up';d.setAttribute('role','alertdialog');
  d.style.cssText='position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;padding:22px;background:linear-gradient(160deg,#0b1b3d,#12306e);color:#fff;text-align:center';
  d.innerHTML='<div style="max-width:360px"><div style="font-size:56px">🚀</div><b style="font-size:22px;display:block;margin:8px 0">'+T('New update available','نیا اپڈیٹ آ گیا ہے')+'</b><p style="opacity:.85;line-height:1.7;margin:0 0 18px">'+T('Please update the app to keep using CrownEarn. It takes a few seconds.','کراؤن ارن استعمال جاری رکھنے کے لیے ایپ اپڈیٹ کریں۔ چند سیکنڈ لگتے ہیں۔')+'</p><button class="g w" id="upb" style="font-size:17px;padding:14px">'+T('Update now','ابھی اپڈیٹ کریں')+'</button></div>';
  document.body.appendChild(d);
  d.querySelector('#upb').onclick=function(){this.disabled=true;this.textContent=T('Updating…','اپڈیٹ ہو رہا ہے…');ceDoUpdate()}}
 window.ceDoUpdate=function(){
  var go=function(){location.replace(location.pathname+'?app=1&u='+Date.now())};
  var p=[];try{if(window.caches)p.push(caches.keys().then(function(k){return Promise.all(k.map(function(x){return caches.delete(x)}))}))}catch(e){}
  try{if(navigator.serviceWorker)p.push(navigator.serviceWorker.getRegistrations().then(function(r){return Promise.all(r.map(function(x){return x.unregister()}))}))}catch(e){}
  Promise.all(p).then(go,go);setTimeout(go,4000)};
 function mtShow(){
  upShow();
  var old=document.getElementById('ce-mt'),p=me();
  /* staff always get in. Before anyone is logged in the login screen stays reachable so staff can sign in. */
  if(!MT.on||isStaff()||!p){if(old)old.remove();return}
  if(old){var b=old.querySelector('.mtm');if(b)b.textContent=MT.msg||T('We are making things better. Please come back in a little while.','ہم ایپ کو بہتر بنا رہے ہیں۔ براہِ کرم تھوڑی دیر بعد آئیں۔');return}
  var d=document.createElement('div');d.id='ce-mt';d.setAttribute('role','alertdialog');d.setAttribute('aria-live','polite');
  d.innerHTML='<div class="mtc"><div class="mti">🛠️</div><b>'+T('Under maintenance','مینٹیننس جاری ہے')+'</b><p class="mtm">'+H(MT.msg||T('We are making things better. Please come back in a little while.','ہم ایپ کو بہتر بنا رہے ہیں۔ براہِ کرم تھوڑی دیر بعد آئیں۔'))+'</p><button class="g w" id="mtr">'+T('Try again','دوبارہ کوشش')+'</button><button class="o w" id="mto" style="margin-top:8px">'+T('Log out','لاگ آؤٹ')+'</button></div>';
  document.body.appendChild(d);
  d.querySelector('#mtr').onclick=function(){MT.t=0;mtFetch();toast(T('Checking…','چیک ہو رہا ہے…'))};
  d.querySelector('#mto').onclick=function(){try{logout()}catch(e){}};}
 setInterval(function(){MT.t=0;mtFetch()},60000);

 /* ---------- 3) level card ---------- */
 var LV={t:0,d:null,busy:false,fail:false};
 function lvFetch(){
  if(LV.busy||Date.now()-LV.t<45000||typeof sb==='undefined')return;LV.busy=true;
  Promise.resolve(sb.rpc('my_level')).then(function(r){LV.busy=false;LV.t=Date.now();if(r&&r.data&&typeof r.data==='object'&&r.data.levels&&r.data.levels.length){LV.fail=false;LV.d=r.data;try{localStorage.setItem('ce_lv',JSON.stringify(r.data))}catch(e){}lvCard()}else{LV.fail=true;var e0=document.getElementById('lvc');if(e0&&!LV.d)e0.innerHTML=''}},function(){LV.busy=false;LV.fail=true;var e0=document.getElementById('lvc');if(e0&&!LV.d)e0.innerHTML=''});}
 var dfmt=function(x){try{return new Date(x).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'})}catch(e){return ''}};
 function lvInfo(){
  var d=LV.d;if(!d||!d.levels||!d.levels.length)return null;
  var L=d.levels,cur=Math.max(1,Math.min(L.length,Number(d.level)||1));
  return{L:L,cur:cur,n:L.length,earned:Number(d.earned)||0}}
 var lvName=function(l){return T('Level '+l.n,'لیول '+l.n)+(l.name?' · '+l.name:'')};
 function lvHtml(){
  var I=lvInfo();if(!I){if(LV.fail)return '';return '<div class="lvm"><span class="lvring" style="--p:0deg" aria-hidden="true"><span class="lvin"><small>'+T('LEVEL','لیول')+'</small><b>·</b></span></span><span class="lvx"><span class="lvk">'+T('YOUR LEVEL','آپ کا لیول')+'</span><span class="lvn">'+T('Loading…','لوڈ ہو رہا ہے…')+'</span><small>&nbsp;</small></span></div>'}
  var c=I.L[I.cur-1],nx=I.cur<I.n?I.L[I.cur]:null;
  var base=Number(c.p)||0,next=nx?Number(nx.p):0,pct=nx?Math.max(4,Math.min(100,Math.round((I.earned-base)/Math.max(1,next-base)*100))):100;
  var segs=I.L.map(function(l){return '<i class="'+(l.n<I.cur?'d':l.n===I.cur?'c':'')+'"></i>'}).join('');
  var left=nx?T(num(Math.max(0,next-I.earned))+' more points to reach '+lvName(nx),num(Math.max(0,next-I.earned))+' مزید پوائنٹس سے '+lvName(nx)):T('Top level reached. Thank you!','سب سے اونچا لیول مل گیا۔ شکریہ!');
  return '<div class="lvm"><span class="lvring" style="--p:'+(pct*3.6)+'deg" aria-hidden="true"><span class="lvin"><small>'+T('LEVEL','لیول')+'</small><b>'+I.cur+'</b></span></span>'
   +'<span class="lvx"><span class="lvk">'+T('YOUR LEVEL','آپ کا لیول')+' · '+I.cur+' / '+I.n+'</span><span class="lvn">'+lvName(c)+'</span><span class="lvsegs">'+segs+'</span><small>'+left+'</small></span>'
   +'<span class="lvr"><em aria-hidden="true">›</em></span></div>'+topHtml()}
 function topHtml(){var d=window.CE_TOPD;try{if(!d){var c=localStorage.getItem('ce_top');if(c)d=JSON.parse(c)}}catch(e){}
  if(!d)return '';var top=d.top||[],me=d.me;var medal=function(i){return ['🥇','🥈','🥉'][i]||('<b>'+(i+1)+'</b>')};
  var rows=top.length?top.map(function(t,i){return '<div class="lvtr'+(t.me?' me':'')+'"><span class="lvtm">'+medal(i)+'</span><span class="lvtn">'+esc(t.name)+(t.me?' <em>'+T('you','آپ')+'</em>':'')+'</span><span class="lvtp2">'+num(t.pts)+' '+T('pts','پوائنٹس')+'</span></div>'}).join(''):'<div class="lvte">'+T('No one yet. Complete a task to be first!','ابھی کوئی نہیں۔ ٹاسک مکمل کر کے پہلے بنیں!')+'</div>';
  var mine=me&&!top.some(function(t){return t.me})?'<div class="lvte">'+T('You','آپ')+': #'+me.rank+' · '+num(me.pts)+' '+T('pts','پوائنٹس')+'</div>':'';
  return '<div class="lvtop"><div class="lvth">🏆 '+T('Top earners this week','ہفتے کے بہترین کمانے والے')+'</div>'+rows+mine+'</div>'}
 window.CE_lvRefresh=function(){try{lvCard()}catch(e){}};
 window.CE_lvNow=function(){try{if(!LV.d){var c=localStorage.getItem('ce_lv');if(c){var o=JSON.parse(c);if(o&&o.levels)LV.d=o}}}catch(e){}var I=lvInfo();return I?{n:I.cur,name:I.L[I.cur-1].name||''}:null};
 window.CE_lvHero=function(){try{if(!LV.d){var c=localStorage.getItem('ce_lv');if(c){var o=JSON.parse(c);if(o&&o.levels)LV.d=o}}}catch(e){}return lvHtml()};
 function lvCard(){
  if(typeof tab==='undefined'||tab!=='home'||!LV.d)return;var el=document.getElementById('lvc');if(!el)return;
  var h=lvHtml();if(el.getAttribute('data-h')!==h){el.innerHTML=h;el.setAttribute('data-h',h)}
  el.setAttribute('aria-label',T('Your level. Tap to see all levels','آپ کا لیول۔ سب لیول دیکھنے کے لیے دبائیں'));
  el.onclick=function(){window.CE_lvSheet&&CE_lvSheet()};el.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();el.onclick()}}}
 window.CE_lvSheet=function(){
  var I=lvInfo();if(!I)return;
  var rows=I.L.map(function(l){var reached=l.n<=I.cur,cur=l.n===I.cur,pts=Number(l.p)||0;
   var st=reached?(l.n===1?T('Started with your account','آپ کے اکاؤنٹ کے ساتھ شروع')+(l.at?' · '+dfmt(l.at):''):T('Reached','حاصل ہوا')+(l.at?' '+dfmt(l.at):'')+' · '+T('at '+num(pts)+' points',num(pts)+' پوائنٹس پر')):T('Needs '+num(pts)+' points · '+num(Math.max(0,pts-I.earned))+' to go',num(pts)+' پوائنٹس درکار · '+num(Math.max(0,pts-I.earned))+' باقی');
   return '<div class="lvrow'+(reached?' on':' off')+(cur?' cur':'')+'"><span class="lvq">'+l.n+'</span><span class="lvt"><b>'+lvName(l)+(cur?' <em class="lvhere">'+T('You are here','آپ یہاں ہیں')+'</em>':'')+'</b><small>'+st+'</small></span><span class="lvtick" aria-hidden="true">'+(reached?'✓':'🔒')+'</span></div>'}).join('');
  sheet(T('Your levels','آپ کے لیول'),T('Total earned: '+num(I.earned)+' points','کل کمائی: '+num(I.earned)+' پوائنٹس'),'<div class="lvlad">'+rows+'</div><div class="mute" style="margin-top:10px">'+T('Levels grow with the points you earn from tasks, offers, bonuses and prizes. Deposits do not count.','لیول ان پوائنٹس سے بڑھتا ہے جو آپ ٹاسک، آفرز، بونس اور انعام سے کماتے ہیں۔ ڈپازٹ شمار نہیں ہوتا۔')+'</div>',T('Close','بند کریں'),'closeW()')};

 /* ---------- 4) new-user checklist ---------- */
 var OB={t:0,d:null,busy:false};
 function obFetch(){
  if(OB.busy||Date.now()-OB.t<30000||typeof sb==='undefined')return;OB.busy=true;
  Promise.all([sb.rpc('onboarding_state'),Promise.resolve(sb.from('settings').select('value').eq('key','onboard_card').maybeSingle()).catch(function(){return{}})]).then(function(x){var r=x[0],sw=x[1];OB.busy=false;OB.t=Date.now();if(r&&r.data&&typeof r.data==='object'){OB.d=r.data;OB.off=!!(sw&&sw.data&&Number(sw.data.value)===0);obCard()}},function(){OB.busy=false});}
 function obCard(){
  var old=document.getElementById('obc');if(old)old.remove();
  var d=OB.d;if(typeof tab==='undefined'||tab!=='home'||!d||d.claimed||OB.off)return;var app=document.getElementById('app');if(!app)return;
  var bonus=Number(d.bonus)||0,done=(d.task?1:0)+(d.push?1:0),ready=d.task&&d.push;
  var row=function(ok,txt,btn){return '<div class="obr'+(ok?' ok':'')+'"><span class="obk">'+(ok?'✓':'')+'</span><span>'+txt+'</span>'+(!ok&&btn?btn:'')+'</div>'};
  var el=document.createElement('div');el.id='obc';el.className='card obc';
  el.innerHTML='<div class="obh"><b>'+T('Get started','شروع کریں')+'</b><span class="mute">'+done+'/2</span></div>'
   +row(d.task,T('Send proof for your first task','اپنے پہلے ٹاسک کا ثبوت بھیجیں'),'<button class="o" onclick="go(\'tasks\')">'+T('Open','کھولیں')+'</button>')
   +row(d.push,T('Turn on phone alerts','فون الرٹ آن کریں'),'<button class="o" onclick="window.Notify&&Notify.open()">'+T('Turn on','آن کریں')+'</button>')
   +'<button class="g w" id="obclaim" '+(ready?'':'disabled style="opacity:.5"')+'>'+(bonus>0?T('Claim '+num(bonus)+' bonus points','بونس '+num(bonus)+' پوائنٹس لیں'):T('Finish setup','سیٹ اپ مکمل کریں'))+'</button>';
  var anchor=document.getElementById('lvc')||document.getElementById('gvc')||app.querySelector('.hero')||app.firstElementChild;
  if(anchor&&anchor.nextSibling)app.insertBefore(el,anchor.nextSibling);else app.appendChild(el);
  var b=el.querySelector('#obclaim');if(b&&ready)b.onclick=function(){b.disabled=true;
   Promise.resolve(sb.rpc('claim_onboarding')).then(function(r){if(r&&r.error){toast(r.error.message);b.disabled=false;return}
    toast(bonus>0?T('Bonus added to your points','بونس آپ کے پوائنٹس میں شامل ہو گیا'):T('Done','مکمل'));OB.t=Date.now();LV.t=0;if(typeof P==='object'&&P&&r&&typeof r.data==='number'&&r.data>0)P.points=Number(P.points||0)+r.data;
    OB.d=Object.assign({},OB.d,{claimed:true});obCard();try{if(typeof draw==='function')draw()}catch(e){}},function(){toast(T('Network error. Try again','نیٹ ورک کا مسئلہ۔ دوبارہ کوشش کریں'));b.disabled=false})}}

 /* ---------- 6) FAQ with search (shown on the Help page) ---------- */
 var FQ={t:0,items:null,busy:false};
 var FQD=[
  ['How do I earn points?','Open Tasks or Offers, complete a task, and send a clear screenshot as proof. Points are added after a person checks it.','پوائنٹس کیسے کمائوں؟','ٹاسک یا آفرز کھولیں، کام مکمل کریں اور واضح اسکرین شاٹ بطور ثبوت بھیجیں۔ جانچ کے بعد پوائنٹس شامل ہو جاتے ہیں۔'],
  ['How long does a proof check take?','Usually within a day. You get a message when it is approved or rejected.','ثبوت کی جانچ میں کتنا وقت لگتا ہے؟','عموماً ایک دن کے اندر۔ منظور یا مسترد ہونے پر آپ کو پیغام ملتا ہے۔'],
  ['My proof was rejected. What now?','Read the reason, fix the problem and send a new proof if the task is still open. If you think it was a mistake, use "Ask admin to check" on that task.','میرا ثبوت مسترد ہو گیا، اب کیا کروں؟','وجہ پڑھیں، مسئلہ ٹھیک کریں اور ٹاسک کھلا ہو تو نیا ثبوت بھیجیں۔ اگر غلطی لگے تو اسی ٹاسک پر "ایڈمن سے چیک کروائیں" دبائیں۔'],
  ['How do I withdraw money?','Open Wallet, choose Withdraw, pick JazzCash, Easypaisa or a bank, enter your account details and the amount. Requests are paid after review.','پیسے کیسے نکلوائوں؟','والٹ کھولیں، نکلوانا چنیں، جاز کیش، ایزی پیسہ یا بینک منتخب کریں، اکاؤنٹ کی تفصیل اور رقم لکھیں۔ جانچ کے بعد ادائیگی ہوتی ہے۔'],
  ['Why can I not log in or why was I blocked?','Check your email and password first. If your account was blocked, the reason is shown on screen. Write to Customer Service from the Help page.','لاگ اِن کیوں نہیں ہوتا یا بلاک کیوں ہوا؟','پہلے ای میل اور پاس ورڈ دیکھیں۔ اکاؤنٹ بلاک ہو تو وجہ اسکرین پر دکھائی جاتی ہے۔ مدد کے صفحے سے کسٹمر سروس کو لکھیں۔'],
  ['Can I have more than one account?','No. One person, one account. Extra accounts can be blocked.','کیا ایک سے زیادہ اکاؤنٹ بن سکتے ہیں؟','نہیں۔ ایک شخص، ایک اکاؤنٹ۔ اضافی اکاؤنٹ بلاک ہو سکتے ہیں۔']];
 function faqList(){
  var a=Array.isArray(FQ.items)&&FQ.items.length?FQ.items.map(function(x){return[x.q,x.a,x.qu||x.q,x.au||x.a]}):FQD;
  return a.map(function(x){return{q:ur()?x[2]:x[0],a:ur()?x[3]:x[1]}})}
 function faqFetch(){
  if(FQ.busy||Date.now()-FQ.t<120000||typeof sb==='undefined')return;FQ.busy=true;
  Promise.resolve(sb.from('settings').select('text_value').eq('key','faq_items').maybeSingle()).then(function(r){FQ.busy=false;FQ.t=Date.now();
   try{var a=JSON.parse((r&&r.data&&r.data.text_value)||'[]');FQ.items=Array.isArray(a)?a.filter(function(x){return x&&x.q&&x.a}).slice(0,60):null}catch(e){FQ.items=null}
   var b=document.getElementById('faqb');if(b)b.innerHTML=faqInner()},function(){FQ.busy=false})}
 function faqInner(){return faqList().map(function(f){return '<details class="faqi"><summary>'+H(f.q)+'</summary><div>'+H(f.a).replace(/\n/g,'<br>')+'</div></details>'}).join('')+'<div class="mute faqn" style="display:none;padding:8px 2px">'+T('No answer found. Ask us in the chat below.','جواب نہیں ملا۔ نیچے چیٹ میں ہم سے پوچھیں۔')+'</div>'}
 window.faqHtml=function(){
  return '<div class="card faq"><b>'+T('Common questions','عام سوالات')+'</b><input id="faqs" type="search" placeholder="'+T('Search answers…','جواب تلاش کریں…')+'" aria-label="'+T('Search answers','جواب تلاش کریں')+'" oninput="CE_faqFilter(this.value)" autocomplete="off"><div id="faqb">'+faqInner()+'</div></div>'};
 window.CE_faqFilter=function(v){
  v=String(v||'').trim().toLowerCase();var n=0;
  document.querySelectorAll('#faqb .faqi').forEach(function(d){var ok=!v||d.textContent.toLowerCase().indexOf(v)>=0;d.style.display=ok?'':'none';if(ok)n++;if(v&&ok)d.open=n===1});
  var e=document.querySelector('#faqb .faqn');if(e)e.style.display=(v&&!n)?'':'none'};

 /* ---------- 7) privacy policy ---------- */
 var PR={t:0,en:'',ur:''};
 var PRD={en:'# Privacy Policy\nThis page explains what CrownEarn keeps about you and why.\n\n# What we keep\n- Your name, email address and the password you choose (stored securely, we cannot read it).\n- Your points, tasks, proofs (screenshots), deposits, withdrawals and chat messages.\n- A device code and basic technical details, used only to stop fake or duplicate accounts and to fix errors.\n- If you turn on phone alerts, the address your phone gives us so we can send alerts.\n\n# How we use it\n- To run your account, check proofs and pay withdrawals.\n- To keep the platform safe from cheating.\n- To contact you about your account.\n\n# What we do not do\n- We do not sell your personal data.\n- We never ask for your password, card details or PIN.\n\n# Who can see it\nOnly the CrownEarn team, and only to do their work. Proofs and messages are private. Payment and offer partners may receive the minimum needed to credit your reward.\n\n# Age\nCrownEarn is for people aged 18 or older.\n\n# Your choices\nYou can turn alerts on or off and choose what you hear about in Settings. To ask for your account or data to be removed, write to Customer Service from the Help page.\n\n# Changes\nWe may update this page. Continuing to use CrownEarn means you accept the latest version.',
  ur:'# رازداری کی پالیسی\nیہ صفحہ بتاتا ہے کہ کراؤن ارن آپ کے بارے میں کیا محفوظ رکھتا ہے اور کیوں۔\n\n# ہم کیا محفوظ رکھتے ہیں\n- آپ کا نام، ای میل اور آپ کا چنا ہوا پاس ورڈ (محفوظ طریقے سے، ہم اسے پڑھ نہیں سکتے)۔\n- آپ کے پوائنٹس، ٹاسک، ثبوت (اسکرین شاٹ)، ڈپازٹ، نکلوانے کی درخواستیں اور چیٹ پیغام۔\n- ڈیوائس کوڈ اور بنیادی تکنیکی معلومات، صرف جعلی یا دہرے اکاؤنٹ روکنے اور خرابی ٹھیک کرنے کے لیے۔\n- فون الرٹ آن کریں تو آپ کے فون کا وہ پتہ جس پر الرٹ بھیجے جاتے ہیں۔\n\n# ہم اسے کیسے استعمال کرتے ہیں\n- آپ کا اکاؤنٹ چلانے، ثبوت جانچنے اور ادائیگی کرنے کے لیے۔\n- پلیٹ فارم کو دھوکے سے محفوظ رکھنے کے لیے۔\n- آپ کے اکاؤنٹ کے بارے میں رابطے کے لیے۔\n\n# ہم کیا نہیں کرتے\n- ہم آپ کا ذاتی ڈیٹا فروخت نہیں کرتے۔\n- ہم آپ سے کبھی پاس ورڈ، کارڈ کی تفصیل یا پن نہیں مانگتے۔\n\n# کون دیکھ سکتا ہے\nصرف کراؤن ارن ٹیم، اور صرف اپنا کام کرنے کے لیے۔ ثبوت اور پیغام نجی ہیں۔ ادائیگی اور آفر پارٹنرز کو انعام جمع کرنے کے لیے کم سے کم ضروری معلومات مل سکتی ہیں۔\n\n# عمر\nکراؤن ارن 18 سال یا اس سے زیادہ عمر کے افراد کے لیے ہے۔\n\n# آپ کے اختیارات\nسیٹنگز میں الرٹ آن یا بند کریں اور چنیں کہ کیا سننا ہے۔ اکاؤنٹ یا ڈیٹا ہٹوانے کے لیے مدد کے صفحے سے کسٹمر سروس کو لکھیں۔\n\n# تبدیلیاں\nہم یہ صفحہ تبدیل کر سکتے ہیں۔ کراؤن ارن استعمال جاری رکھنے کا مطلب ہے کہ آپ تازہ ورژن مانتے ہیں۔'};
 function prGet(){
  if(Date.now()-PR.t<60000||typeof sb==='undefined')return Promise.resolve();
  return Promise.resolve(sb.from('settings').select('key,text_value').in('key',['privacy_text','privacy_text_ur'])).then(function(r){var m={};((r&&r.data)||[]).forEach(function(x){m[x.key]=(x.text_value||'').trim()});PR={t:Date.now(),en:m.privacy_text||'',ur:m.privacy_text_ur||''}}).catch(function(){})}
 window.CE_openPrivacy=function(){
  prGet().then(function(){
   var txt=ur()?(PR.ur||PRD.ur):(PR.en||PRD.en);
   var body='<div class="ce-tbody gd">'+(typeof guideHtml==='function'?guideHtml(txt):H(txt))+'</div>';
   sheet(T('Privacy Policy','رازداری کی پالیسی'),'',body,T('Close','بند کریں'),'closeW()')})};

 /* ---------- wiring ---------- */
 function onDraw(){mtFetch();mtShow();
  if(typeof tab!=='undefined'&&tab==='home'){lvFetch();obFetch();lvCard();obCard()}
  if(typeof tab!=='undefined'&&tab==='help')faqFetch()}
 onHook('draw',onDraw);
 /* the first screen can be drawn before this file runs, so run once right away and once more after load */
 setTimeout(onDraw,0);window.addEventListener('load',function(){setTimeout(onDraw,400)});
 /* some screens refresh part of the page without a full redraw; put the cards back if that removed them */
 var rq=0;function ensure(){rq=0;try{if(typeof tab==='undefined'||tab!=='home'||!document.getElementById('app'))return;
  if(LV.d&&!document.getElementById('lvc'))lvCard();if(OB.d&&!OB.d.claimed&&!OB.off&&!document.getElementById('obc'))obCard()}catch(e){}}
 try{new MutationObserver(function(){if(!rq)rq=setTimeout(ensure,120)}).observe(document.body,{childList:true,subtree:true})}catch(e){}
 onHook('auth',function(){MT.t=0;mtFetch();LV.t=0;OB.t=0});
 setTimeout(mtFetch,0);window.addEventListener('load',function(){setTimeout(mtFetch,500)});

 var css=document.createElement('style');
 css.textContent='#ce-mt{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:24px;background:var(--bg,#0b0b14);color:var(--ink,#fff)}'
 +'#ce-mt .mtc{max-width:360px;width:100%;text-align:center}#ce-mt .mti{font-size:52px;margin-bottom:8px}#ce-mt b{font-size:20px}#ce-mt p{margin:10px 0 18px;line-height:1.6;opacity:.85}'
 +'.lvh{display:flex!important;flex-direction:column;align-items:stretch!important;gap:14px;cursor:pointer;min-height:118px;margin-bottom:12px;padding:18px 16px;color:#fff;text-align:start;overflow:hidden}.lvh:focus-visible{outline:2px solid #fff;outline-offset:2px}.lvh:active{transform:scale(.99)}'
 +'.lvring{flex:none;width:78px;height:78px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:conic-gradient(#ffe08a var(--p,0deg),rgba(255,255,255,.2) 0);box-shadow:0 0 0 1px rgba(255,255,255,.25),0 8px 22px rgba(0,0,0,.25)}'
 +'.lvin{width:62px;height:62px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:linear-gradient(160deg,rgba(8,16,60,.92),rgba(24,48,140,.92));line-height:1}.lvin small{font-size:8.5px;letter-spacing:.18em;font-weight:800;opacity:.75;margin-bottom:2px}.lvin b{font-size:30px;font-weight:800;color:#ffe08a}'
 +'.lvm{display:flex;align-items:center;gap:16px;position:relative;z-index:2}.lvtop{position:relative;z-index:2;border-top:1px solid rgba(255,255,255,.22);padding-top:12px;display:grid;gap:7px}.lvth{font-size:12.5px;font-weight:800;letter-spacing:.04em;opacity:.95}.lvtr{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.14);border-radius:12px;padding:8px 12px;font-size:14px}.lvtr.me{background:rgba(255,255,255,.28);font-weight:800}.lvtm{width:26px;text-align:center;font-size:17px}.lvtn{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:700}.lvtn em{font-style:normal;font-size:10px;font-weight:800;padding:2px 7px;border-radius:99px;background:rgba(255,255,255,.3);margin-inline-start:6px}.lvtp2{font-weight:800;opacity:.95;font-size:13px}.lvte{font-size:12.5px;opacity:.85}.lvx{flex:1;min-width:0;display:flex;flex-direction:column;gap:7px;position:relative;z-index:2}.lvh .lvk{font-size:10.5px;letter-spacing:.14em;font-weight:800;opacity:.75}.lvh .lvn{font-size:22px;font-weight:800;line-height:1.1}.lvh .lvx small{opacity:.88;font-size:12.5px;line-height:1.35}'
 +'.lvsegs{display:flex;gap:4px}.lvsegs i{flex:1;height:7px;border-radius:99px;background:rgba(255,255,255,.2)}.lvsegs i.d{background:#ffe08a}.lvsegs i.c{background:linear-gradient(90deg,#ffe08a,rgba(255,255,255,.35));box-shadow:0 0 10px rgba(255,224,138,.6)}'
 +'.lvr{flex:none;position:relative;z-index:2}.lvr em{font-style:normal;font-size:28px;opacity:.85;line-height:1}'
 +'.lvq{flex:none;width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:18px;background:var(--grad,linear-gradient(135deg,#3566ff,#6d5dfc));color:#fff}'
 +'.lvt{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}.lvt small{opacity:.75;font-size:12px}'
 +'.lvrow{display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:16px;border:1px solid var(--line,rgba(128,128,160,.3));background:rgba(128,128,160,.08)}.lvrow.off{opacity:.62}.lvrow.off .lvq{background:rgba(128,128,160,.3);color:inherit}.lvrow b{font-size:15px}.lvrow.cur{border-color:var(--pri,#6d5dfc);box-shadow:0 0 0 2px var(--pri,#6d5dfc)}'
 +'.lvhere{font-style:normal;font-size:10px;font-weight:800;padding:2px 7px;border-radius:99px;background:var(--pri,#6d5dfc);color:#fff;margin-inline-start:6px;vertical-align:middle}.lvtick{font-weight:800;font-size:16px;color:#12994a}.lvrow.off .lvtick{color:inherit;opacity:.7}'
 +'.lvlad{display:flex;flex-direction:column;gap:8px}'
 +'.obc .obh{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}.obr{display:flex;align-items:center;gap:10px;padding:8px 0}.obr>span:nth-child(2){flex:1}'
 +'.obk{width:22px;height:22px;border-radius:50%;border:2px solid var(--line,rgba(128,128,160,.4));display:inline-flex;align-items:center;justify-content:center;font-size:13px;flex:none}.obr.ok .obk{background:#12994a;border-color:#12994a;color:#fff}'
 +'.obc .g{margin-top:8px}.faq input{width:100%;margin:10px 0 6px}.faqi{border-top:1px solid var(--line,rgba(128,128,160,.25));padding:8px 0}.faqi summary{cursor:pointer;font-weight:600}.faqi div{margin-top:6px;opacity:.85;line-height:1.55}';
 document.head.appendChild(css);
})();

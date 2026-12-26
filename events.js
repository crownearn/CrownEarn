/* Special-day events: greeting pop-up (once or a few times per phone) with the event logo, shared presets for admin and members. */
window.CE_EV=window.CE_EV||{
 'logo-v1.png':['Ramadan Mubarak!','رمضان مبارک!','Wishing you a blessed month. Enjoy our special Ramadan rewards.','آپ کو بابرکت مہینہ مبارک ہو۔ رمضان کے خصوصی انعامات سے لطف اٹھائیں۔'],
 'logo-v2.png':['Shab-e-Qadr Mubarak','شبِ قدر مبارک','May this blessed night bring you peace and rewards.','یہ بابرکت رات آپ کے لیے سکون اور برکتیں لائے۔'],
 'logo-v3.png':['Eid Mubarak!','عید مبارک!','Celebrate with us. Check the special Eid rewards inside.','ہمارے ساتھ خوشیاں منائیں۔ اندر عید کے خصوصی انعامات دیکھیں۔'],
 'logo-v4.png':['Eid ul-Adha Mubarak!','عید الاضحیٰ مبارک!','Wishing you and your family a joyful Eid.','آپ اور آپ کے گھر والوں کو عید کی خوشیاں مبارک ہوں۔'],
 'logo-v5.png':['Hajj Mubarak','حج مبارک','Prayers for every pilgrim and for you.','تمام حاجیوں اور آپ کے لیے دعائیں۔'],
 'logo-v6.png':['Happy Islamic New Year','نیا اسلامی سال مبارک','A fresh year, a fresh start. Welcome!','نیا سال، نئی شروعات۔ خوش آمدید!'],
 'logo-v7.png':['12 Rabi ul Awwal Mubarak','عید میلاد النبی ﷺ مبارک','Wishing you a blessed Milad day.','آپ کو بابرکت یومِ میلاد مبارک ہو۔'],
 'logo-v8.png':['Shab-e-Meraj Mubarak','شبِ معراج مبارک','Wishing you a blessed night.','آپ کو بابرکت رات مبارک ہو۔'],
 'logo-v9.png':['Shab-e-Barat Mubarak','شبِ برات مبارک','Wishing you a blessed night of mercy.','رحمت کی بابرکت رات مبارک ہو۔'],
 'logo-v10.png':['Jumma Mubarak!','جمعہ مبارک!','Have a blessed Friday.','آپ کا جمعہ بابرکت ہو۔'],
 'logo-v11.png':['Blessed days to you','بابرکت دن مبارک','Wishing you light and peace.','آپ کو نور اور سکون مبارک ہو۔'],
 'logo-v12.png':['Blessed days to you','بابرکت دن مبارک','Wishing you peace and calm.','آپ کو سکون اور اطمینان مبارک ہو۔'],
 'logo-v13.png':['Happy Independence Day!','یومِ آزادی مبارک!','14 August: celebrate with special rewards.','14 اگست: خصوصی انعامات کے ساتھ جشن منائیں۔'],
 'logo-v14.png':['Happy Pakistan Day!','یومِ پاکستان مبارک!','23 March: celebrate with special rewards.','23 مارچ: خصوصی انعامات کے ساتھ جشن منائیں۔'],
 'logo-v15.png':['Happy Quaid Day','یومِ قائد مبارک','Remembering the founder with pride.','بانیِ پاکستان کو فخر سے یاد کرتے ہیں۔'],
 'logo-v16.png':['Happy Winter!','سردیاں مبارک!','Stay warm. Enjoy our winter rewards.','گرم رہیں۔ سردیوں کے انعامات سے لطف اٹھائیں۔'],
 'logo-v17.png':['Happy Summer!','گرمیاں مبارک!','Stay cool. Enjoy our summer rewards.','ٹھنڈے رہیں۔ گرمیوں کے انعامات سے لطف اٹھائیں۔'],
 'logo-v18.png':['Happy Spring!','بہار مبارک!','Fresh season, fresh rewards.','نیا موسم، نئے انعامات۔'],
 'logo-v19.png':['Happy Autumn!','خزاں مبارک!','Enjoy the season and our rewards.','موسم اور انعامات سے لطف اٹھائیں۔'],
 'logo-v20.png':['Happy Monsoon!','برسات مبارک!','Enjoy the rain and our special rewards.','بارش اور خصوصی انعامات سے لطف اٹھائیں۔'],
 'logo-v21.png':['Good morning!','صبح بخیر!','A new day, a new chance to earn.','نیا دن، کمانے کا نیا موقع۔'],
 'logo-v22.png':['Happy New Year!','نیا سال مبارک!','Wishing you a happy and successful year.','آپ کو خوشیوں اور کامیابی بھرا سال مبارک ہو۔'],
 'logo-v23.png':['Congratulations!','مبارک ہو!','A big celebration with special rewards for you.','آپ کے لیے خصوصی انعامات کے ساتھ بڑا جشن۔']
};
window.ceEvCfg=function(){var r='';try{r=(window.CE&&CE.evRaw)||JSON.parse(localStorage.getItem('ce_ui')||'{}').ev||''}catch(e){}if(!r)return null;try{var o=JSON.parse(r);return o&&o.on&&o.id?o:null}catch(e){return null}};

/* Ready-made special-day templates: website colour (a white-family theme), "what is special" text, mission reward and lucky draw. */
window.ceEvTpl=function(f){
 var n=+((/logo-v(\d+)\.png/.exec(f||'')||[])[1]||0),P=(window.CE_EV||{})[f]||['Special day','خاص دن','',''];
 var nm=String(P[0]).replace(/[!.]+$/,''),nu=String(P[1]).replace(/[!۔.]+$/,'');
 var th='ivory',m=150,pz=10000,c=20;
 if(n===1){th='mint';m=300;pz=20000}else if(n===3){th='mint';m=500;pz=50000}else if(n===4){th='ivory';m=500;pz=50000}
 else if(n>=2&&n<=12){th=(n===10||n===7)?'mint':'ivory';m=200}
 else if(n>=13&&n<=15){th='mint';m=300;pz=20000}
 else if(n===16||n===20){th='sky'}else if(n===17){th='peach'}else if(n===18){th='rosequartz'}else if(n===19){th='ivory'}
 else if(n===21){th='ivory';m=100;pz=5000;c=10}else if(n===22){th='lavender';m=300;pz=50000}else if(n===23){th='rosequartz';m=300;pz=20000}
 return{th:th,fen:nm+' special missions and a cheap special lucky draw with big prizes',fur:nu+' کے خصوصی مشن اور سستی خصوصی لکی ڈرا، بڑے انعامات کے ساتھ',pts:m,prize:pz,cost:c,name:nm,nameUr:nu}};
/* While an event is ON, its website colour (a full theme) replaces the normal theme for every member. Off or classic = normal theme. */
window.ceEvTheme=function(){try{var o=window.ceEvCfg&&ceEvCfg();if(o&&o.th&&window.CE_THEMES&&CE_THEMES.some(function(t){return t.id===o.th}))return o.th}catch(e){}return ''};
window.ceEvShow=function(o,preview){
 if(document.getElementById('ce-ev'))return;
 var ur=false;try{ur=localStorage.getItem('lang')==='ur'}catch(e){}
 var g=(ur&&o.ur)?o.ur:(o.en||''),sub=(ur&&o.sub_ur)?o.sub_ur:(o.sub_en||''),ft=(ur&&o.feat_ur)?o.feat_ur:(o.feat_en||'');
 var lg=o.logo||'';var img=window.ceLogoPick?ceLogoPick(120,lg):'';
 var d=document.createElement('div');d.id='ce-ev';d.setAttribute('role','dialog');d.setAttribute('aria-label',g);
 var e=function(t){return String(t||'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
 d.innerHTML='<div class="evc"><div class="evl">'+img+'</div><div class="evt">'+e(g)+'</div>'+(sub?'<div class="evs">'+e(sub)+'</div>':'')+(ft?'<div class="evf"><b>✨ '+(ur?'اس بار خاص':'Special this time')+'</b><br>'+e(ft)+'</div>':'')+'<button class="evb" id="ce-evb">'+(ur?'شکریہ':'Thank you')+'</button></div>';
 document.body.appendChild(d);
 var close=function(){d.classList.add('out');setTimeout(function(){d.remove()},260)};
 document.getElementById('ce-evb').onclick=close;d.addEventListener('click',function(x){if(x.target===d)close()});
 if(!preview){try{var k='ce_evs_'+o.id;localStorage.setItem(k,String((+localStorage.getItem(k)||0)+1))}catch(x){}}
};
window.ceEvMaybe=function(){if(window.__evShown)return;
 try{var o=ceEvCfg();if(!o)return;var n=Math.max(1,Math.min(5,+o.times||1)),k='ce_evs_'+o.id;if((+localStorage.getItem(k)||0)>=n)return;window.__evShown=1;ceEvShow(o)}catch(e){}
};
(function(){var s=document.createElement('style');s.textContent='#ce-ev{position:fixed;inset:0;z-index:9500;display:flex;align-items:center;justify-content:center;padding:22px;background:rgba(5,10,26,.62);backdrop-filter:blur(8px);animation:evIn .3s ease}#ce-ev.out{opacity:0;transition:opacity .26s}'
+'#ce-ev .evc{position:relative;max-width:340px;width:100%;text-align:center;padding:28px 22px 22px;border-radius:28px;background:linear-gradient(160deg,#10204a,#0a1330);color:#fff;border:1px solid rgba(246,200,95,.6);box-shadow:0 24px 60px rgba(0,0,0,.5),0 0 0 6px rgba(246,200,95,.08);animation:evPop .45s cubic-bezier(.2,1.3,.4,1);overflow:hidden}'
+'#ce-ev .evc:before{content:"";position:absolute;inset:-40% -20% auto;height:70%;background:radial-gradient(circle,rgba(246,200,95,.35),transparent 65%)}'
+'#ce-ev .evl{position:relative;display:flex;justify-content:center;margin-bottom:14px}#ce-ev .evt{position:relative;font-weight:800;font-size:26px;line-height:1.3;background:linear-gradient(90deg,#ffe9a3,#f6c85f,#ffe9a3);-webkit-background-clip:text;background-clip:text;color:transparent}'
+'#ce-ev .evs{position:relative;margin-top:10px;font-size:14.5px;line-height:1.7;opacity:.92}#ce-ev .evb{position:relative;margin-top:20px;width:100%;padding:13px;border:0;border-radius:16px;font:inherit;font-weight:800;color:#3a2a00;background:linear-gradient(135deg,#ffe27a,#e0a800);box-shadow:0 8px 20px rgba(224,168,0,.35);cursor:pointer}'
+'#ce-ev .evf{position:relative;margin-top:14px;padding:11px 12px;border-radius:14px;background:rgba(246,200,95,.14);border:1px solid rgba(246,200,95,.45);font-size:13.5px;line-height:1.6;text-align:start}'
+'@keyframes evIn{from{opacity:0}}@keyframes evPop{from{opacity:0;transform:scale(.8) translateY(20px)}}';document.head.appendChild(s)})();

window.ceIc=function(ic){var m=/^ev:(\d+)$/.exec(ic||'');return m?'<img src="logo-v'+m[1]+'.png" width="26" height="26" alt="" style="vertical-align:-7px;border-radius:8px;box-shadow:0 0 0 1px rgba(246,200,95,.6)">':String(ic||'🎯').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};

window.ceEvBanner=function(){var o=ceEvCfg();if(!o)return '';var ur=false;try{ur=localStorage.getItem('lang')==='ur'}catch(e){}
 var e=function(t){return String(t||'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
 var g=(ur&&o.ur)?o.ur:o.en,ft=(ur&&o.feat_ur)?o.feat_ur:(o.feat_en||'');var lg=window.ceLogoPick&&o.logo?ceLogoPick(46,o.logo):'';
 return '<div class="card evbn" role="region" aria-label="'+e(g)+'"><div class="evbl">'+lg+'</div><div class="evbt"><b>'+e(g)+'</b>'+(ft?'<div>'+e(ft)+'</div>':'')+'</div></div>'};
(function(){var s=document.createElement('style');s.textContent='.evbn{display:flex;align-items:center;gap:12px;border:1px solid rgba(246,200,95,.6)!important;background:linear-gradient(135deg,rgba(246,200,95,.18),rgba(246,200,95,.04))}.evbl{flex:none;display:flex}.evbt{min-width:0;line-height:1.5}.evbt div{font-size:13px;opacity:.85}';document.head.appendChild(s)})();

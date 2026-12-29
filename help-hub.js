/* ===== help-hub.js (member): the help icon + the "Terms, Privacy & Help" hub. Every option is one tidy button. ===== */
(function(){
 var ur=function(){try{return localStorage.getItem('lang')==='ur'}catch(e){return false}};
 var T=function(e,u){return ur()?u:e};
 var H=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
 var SV={
  wa:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.8-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.1.1.6-.1 1.1z"/></svg>',
  em:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/></svg>',
  ch:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.6L4 20l1-4.2A8.5 8.5 0 1 1 21 11.5z"/><path d="M9 11.5h.01M13 11.5h.01M17 11.5h.01"/></svg>',
  tc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h8l4 4v14H7z"/><path d="M15 3v4h4M10 12h6M10 16h6"/></svg>',
  pv:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
  gd:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M9 8h6"/></svg>',
  ab:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/></svg>'};
 function row(c1,c2,icon,title,sub,go,href){
  var inner='<span class="ce-ic" style="--c1:'+c1+';--c2:'+c2+'">'+icon+'</span><span class="ce-tx"><b>'+title+'</b>'+(sub?'<small>'+sub+'</small>':'')+'</span><span class="ce-ch">›</span>';
  return href?'<a class="ce-row" style="--c1:'+c1+';--c2:'+c2+';text-decoration:none" href="'+H(href)+'" target="_blank" rel="noopener">'+inner+'</a>'
   :'<button class="ce-row" style="--c1:'+c1+';--c2:'+c2+'" onclick="'+go+'">'+inner+'</button>'}
 function waLink(v){v=String(v||'').trim();if(/^https:\/\/(wa\.me|api\.whatsapp\.com|chat\.whatsapp\.com)\//i.test(v))return v;var d=v.replace(/[^0-9]/g,'');return d.length>=7&&d.length<=15?'https://wa.me/'+d:''}
 function mailLink(v){v=String(v||'').trim();return /^[^@\s<>"']+@[^@\s<>"']+\.[^@\s<>"']+$/.test(v)?'mailto:'+v:''}

 /* the help icon: contact buttons + chat */
 window.CE_contactHub=async function(){
  var c={};try{var r=await sb.rpc('public_contact');if(r&&r.data&&typeof r.data==='object')c=r.data}catch(e){}
  var w=waLink(c.wa),m=mailLink(c.em),loggedIn=typeof U!=='undefined'&&!!U;
  var h='<div class="ce-set">'+(w?row('#25d366','#128c7e',SV.wa,T('Contact on WhatsApp','واٹس ایپ پر رابطہ کریں'),T('Opens WhatsApp directly','سیدھا واٹس ایپ کھلے گا'),'',w):'')
   +(m?row('#3b82f6','#6366f1',SV.em,T('Contact by Email','ای میل پر رابطہ کریں'),T('Opens your email app','آپ کی ای میل ایپ کھلے گی'),'',m):'')
   +(loggedIn?row('#f5c542','#d4a017',SV.ch,T('Chat with Customer Service','کسٹمر سروس سے چیٹ کریں'),T('Write to us here in the app','ایپ میں ہی ہمیں لکھیں'),"closeW();openHelpChat()"):'')+'</div>';
  sheet(T('Contact us','ہم سے رابطہ'),T('Pick the way you like','جو طریقہ پسند ہو چنیں'),h,'','')};
 /* login footer + settings: terms, privacy, how to use, about */
 window.CE_infoHub=function(){
  var h='<div class="ce-set">'+row('#0ea5e9','#22d3ee',SV.tc,T('Terms & Conditions','شرائط و ضوابط'),T('The rules of using CrownEarn','کراؤن ارن استعمال کرنے کے اصول'),"closeW();CE_openTerms&&CE_openTerms()")
   +row('#10b981','#34d399',SV.pv,T('Privacy policy','رازداری کی پالیسی'),T('How we handle your data','ہم آپ کا ڈیٹا کیسے سنبھالتے ہیں'),"closeW();window.CE_openPrivacy&&CE_openPrivacy()")
   +row('#f59e0b','#fbbf24',SV.gd,T('How to use CrownEarn','کراؤن ارن کیسے استعمال کریں'),T('Step by step guide','قدم بہ قدم رہنمائی'),"closeW();CE_openGuide()")
   +row('#7c4dff','#c77dff',SV.ab,T('About CrownEarn','کراؤن ارن کے بارے میں'),T('Who we are and how it works','ہم کون ہیں اور یہ کیسے کام کرتا ہے'),"closeW();CE_about()")+'</div>';
  sheet(T('Terms, privacy & help','شرائط، رازداری اور رہنمائی'),'',h,'','')};
 window.CE_openGuide=function(){if(typeof U!=='undefined'&&U&&typeof openGuide==='function')openGuide();else CE_about()};
})();

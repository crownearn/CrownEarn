/* =====================================================================
   CrownEarn - Offers (member side): the Offers tab of the Tasks page
   Shows the offerwall partners the admin added (SQL section 20), split into
   Available / Started / Completed (the member's offer rewards). Opening a partner uses a normal link in a
   new tab, with the member id already placed in it by the database.
   Uses globals from the app scripts: $, esc, L, sb, tab, draw, go, TFLT.
   ===================================================================== */
(function(){
  var NET=null,HIS=null,BUSY=false;

  function ago(s){
    var m=Math.max(0,Math.round((Date.now()-new Date(s))/60000));
    if(m<1)return L('just now','ابھی');
    if(m<60)return m+L(' min ago',' منٹ پہلے');
    if(m<1440)return Math.round(m/60)+L(' h ago',' گھنٹے پہلے');
    return Math.round(m/1440)+L(' d ago',' دن پہلے');
  }
  function safeUrl(u){return /^https:\/\/[^\s"'<>]+$/i.test(String(u||''))?u:''}

  /* The partner list is kept on this phone for the next visit and refreshed quietly in the background, so the
     Tasks page opens complete at once instead of filling in a moment later. */
  var CK='ce_off_cache';
  function uid(){try{return (typeof U!=='undefined'&&U&&U.id)||''}catch(e){return ''}}
  function hydrate(){
    if(NET!==null||!uid())return;
    try{var c=JSON.parse(localStorage.getItem(CK)||'null');if(c&&c.u===uid()&&Array.isArray(c.n)&&Array.isArray(c.h)){NET=c.n;HIS=c.h}}catch(e){}
  }
  async function load(){
    if(BUSY)return;BUSY=true;
    var before=JSON.stringify([NET,HIS]),ok=false;
    try{
      var r=await Promise.all([sb.rpc('my_offer_networks'),sb.rpc('my_offer_history')]);
      if(!r[0].error){NET=r[0].data||[];HIS=r[1].error?(HIS||[]):(r[1].data||[]);ok=true}
      else if(NET===null){NET=[];HIS=[]}
    }catch(e){if(NET===null){NET=[];HIS=[]}}
    BUSY=false;
    if(ok){try{localStorage.setItem(CK,JSON.stringify({u:uid(),n:NET,h:HIS}))}catch(e){}}
    /* redraw only if something really changed */
    if(tab==='tasks'&&JSON.stringify([NET,HIS])!==before)draw();
  }
  window.offersPrefetch=function(){hydrate();load()};

  /* Offers live inside the Tasks page (tab "Offers"). offersGo() opens that tab from anywhere. */
  /* "Started" offers = partners this member opened on this phone (kept in the browser only). */
  function started(){try{return JSON.parse(localStorage.getItem('ce_off_started')||'{}')||{}}catch(e){return {}}}
  window.offersMark=function(i){var n=NET&&NET[i];if(!n)return;var o=started();o[n.name]=Date.now();try{localStorage.setItem('ce_off_started',JSON.stringify(o))}catch(e){}};
  window.offersGo=function(){TFLT='offers';TSUB.offers='new';go('tasks')};
  window.offersCounts=function(){
    hydrate();if(!BUSY&&(NET===null||!window.__offFresh)){window.__offFresh=1;load()}
    if(NET===null)return null;
    var ok=NET.filter(function(n){return safeUrl(n.url)}),st=started();
    return {n:ok.length,s:ok.filter(function(n){return st[n.name]}).length,d:(HIS||[]).filter(function(h){return h.status!=='reversed'}).length};
  };
  window.offersCount=function(){hydrate();if(NET===null&&!BUSY)load();return NET===null?null:NET.filter(function(n){return safeUrl(n.url)}).length};

  function partnerCard(n,i,cont){
    var u=safeUrl(n.url);if(!u)return '';
    var st=started()[n.name];
    return '<div class="card tk"><div class="tkh"><span class="ic c'+(i%4)+'">'+esc(n.icon||'🎁')+'</span><div class="tkm"><div class="tkt">'+esc(n.name)+'</div>'
      +'<div class="tks"><span class="tkk">'+L('Offers','آفرز')+'</span>'+(cont&&st?'<span class="tkl">'+L('Opened ','کھولا گیا ')+ago(st)+'</span>':'')+'</div></div></div>'
      +(n.blurb?'<div class="mute" style="margin-top:10px">'+esc(n.blurb)+'</div>':'')
      +'<div class="tact"><a class="bt tkgo" href="'+esc(u)+'" target="_blank" rel="noopener noreferrer" onclick="offersMark('+i+')">'+(cont?L('Continue offers','آفرز جاری رکھیں'):L('Open offers','آفرز کھولیں'))+' →</a></div></div>';
  }
  window.offersBody=function(sub){
    sub=sub||'new';
    hydrate();
    if(NET===null){
      load();
      return '<div class="card skel"><div class="sk-l" style="width:55%"></div><div class="sk-l" style="width:85%"></div><div class="sk-l" style="width:70%"></div></div>';
    }
    var st=started();
    if(sub==='started'){
      var l=NET.map(function(n,i){return st[n.name]?partnerCard(n,i,true):''}).join('');
      return l||emptyCard('🚀',L('Offers you open will show up here, so you can pick up where you stopped.','جو آفرز آپ کھولیں گے وہ یہاں نظر آئیں گے تاکہ جہاں رکے تھے وہیں سے آگے بڑھیں۔'));
    }
    if(sub==='done'){
      var hist=(HIS||[]).map(function(h){
        var rev=h.status==='reversed';
        return '<div class="card"><div class="row"><b>'+esc(h.network)+'</b><span class="rw" style="'+(rev?'color:#e0304a':'')+'">'+(rev?'−':'+')+Math.abs(+h.points||0)+' pts</span></div><div class="mute">'+ago(h.at)+(rev?' · '+L('reversed by the network','نیٹ ورک نے واپس لے لیا'):'')+'</div></div>';
      }).join('');
      return hist||emptyCard('✅',L('Completed offers and the points you earned will be listed here.','مکمل کیے ہوئے آفرز اور ملنے والے پوائنٹس یہاں درج ہوں گے۔'));
    }
    var cards=NET.map(function(n,i){return partnerCard(n,i,false)}).join('');
    return '<div class="mute" style="margin:0 2px 10px">'+L('Finish offers from our partners and points are added to your balance automatically.','ہمارے شراکت داروں کے آفرز مکمل کریں، پوائنٹس خود بخود آپ کے بیلنس میں جمع ہو جاتے ہیں۔')+'</div>'
      +(cards||'<div class="card" style="text-align:center"><div style="font-size:34px">⏳</div><b>'+L('Offers are coming soon','آفرز جلد آ رہے ہیں')+'</b><div class="mute">'+L('We are connecting offer partners. Check back in a few days.','ہم آفر پارٹنرز جوڑ رہے ہیں۔ چند دن بعد دوبارہ دیکھیں۔')+'</div></div>')
      +'<div class="card"><b>'+L('Good to know','جاننے کی باتیں')+'</b><ol class="gtk">'+L('Points can take a few minutes, sometimes a few days, to arrive after you finish an offer.|Complete every step exactly as the offer says, or the network will not pay.|Use only one account per person. Cheating gets the account blocked.','آفر مکمل کرنے کے بعد پوائنٹس آنے میں چند منٹ، کبھی کبھی چند دن لگ سکتے ہیں۔|آفر کے سارے مراحل ہو بہو پورے کریں، ورنہ نیٹ ورک ادائیگی نہیں کرتا۔|ایک شخص کا ایک ہی اکاؤنٹ ہو۔ دھوکہ دینے پر اکاؤنٹ بلاک ہو جاتا ہے۔').split('|').map(function(x){return '<li>'+x+'</li>'}).join('')+'</ol></div>';
  };
  /* start fetching as soon as the member is logged in, long before the Tasks page is opened */
  try{onHook('auth',function(){window.__offFresh=0;setTimeout(function(){window.offersPrefetch()},50)})}catch(e){}
  setTimeout(function(){if(uid())window.offersPrefetch()},600);
})();

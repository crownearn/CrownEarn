/* =====================================================================
   CrownEarn - Offers (member side): the Offers tab of the Tasks page
   Shows the offerwall partners the admin added (SQL section 20) and the
   member's recent offer rewards. Opening a partner uses a normal link in a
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

  async function load(){
    if(BUSY)return;BUSY=true;
    try{
      var r=await Promise.all([sb.rpc('my_offer_networks'),sb.rpc('my_offer_history')]);
      NET=r[0].error?[]:(r[0].data||[]);HIS=r[1].error?[]:(r[1].data||[]);
    }catch(e){NET=[];HIS=[]}
    BUSY=false;if(tab==='tasks')draw();
  }

  /* Offers live inside the Tasks page (tab "Offers"). offersGo() opens that tab from anywhere. */
  window.offersGo=function(){NET=null;HIS=null;TFLT='offers';go('tasks')};
  window.offersCount=function(){if(NET===null&&!BUSY)load();return NET===null?null:NET.filter(function(n){return safeUrl(n.url)}).length};

  window.offersBody=function(){
    if(NET===null){
      load();
      return '<div class="card skel"><div class="sk-l" style="width:55%"></div><div class="sk-l" style="width:85%"></div><div class="sk-l" style="width:70%"></div></div>';
    }
    var cards=NET.map(function(n){
      var u=safeUrl(n.url);if(!u)return '';
      return '<div class="card"><div class="row"><b>'+esc(n.icon||'🎁')+' '+esc(n.name)+'</b></div>'
        +(n.blurb?'<div class="mute" style="margin-top:4px">'+esc(n.blurb)+'</div>':'')
        +'<a href="'+esc(u)+'" target="_blank" rel="noopener noreferrer" style="display:flex;align-items:center;justify-content:center;gap:8px;margin-top:12px;padding:13px;border-radius:16px;text-decoration:none;text-align:center;font-weight:800;color:#2b1c00;background:linear-gradient(135deg,var(--gold),var(--gd));box-shadow:0 6px 16px rgba(0,0,0,.18)">'
        +L('Open offers','آفرز کھولیں')+' →</a></div>';
    }).join('');
    var hist=(HIS||[]).map(function(h){
      var rev=h.status==='reversed';
      return '<div class="card"><div class="row"><b>'+esc(h.network)+'</b><span class="rw" style="'+(rev?'color:#e0304a':'')+'">'+(rev?'−':'+')+Math.abs(+h.points||0)+' pts</span></div><div class="mute">'+ago(h.at)+(rev?' · '+L('reversed by the network','نیٹ ورک نے واپس لے لیا'):'')+'</div></div>';
    }).join('');
    return '<div class="mute" style="margin:4px 2px 8px">'+L('Finish offers from our partners and points are added to your balance automatically.','ہمارے شراکت داروں کے آفرز مکمل کریں، پوائنٹس خود بخود آپ کے بیلنس میں جمع ہو جاتے ہیں۔')+'</div>'
      +(cards||'<div class="card" style="text-align:center"><div style="font-size:34px">⏳</div><b>'+L('Offers are coming soon','آفرز جلد آ رہے ہیں')+'</b><div class="mute">'+L('We are connecting offer partners. Check back in a few days.','ہم آفر پارٹنرز جوڑ رہے ہیں۔ چند دن بعد دوبارہ دیکھیں۔')+'</div></div>')
      +'<div class="card"><b>'+L('Good to know','جاننے کی باتیں')+'</b><div class="mute">'+L('1. Points can take a few minutes, sometimes a few days, to arrive after you finish an offer.<br>2. Complete every step exactly as the offer says, or the network will not pay.<br>3. Use only one account per person. Cheating gets the account blocked.','1. آفر مکمل کرنے کے بعد پوائنٹس آنے میں چند منٹ، کبھی کبھی چند دن لگ سکتے ہیں۔<br>2. آفر کے سارے مراحل ہو بہو پورے کریں، ورنہ نیٹ ورک ادائیگی نہیں کرتا۔<br>3. ایک شخص کا ایک ہی اکاؤنٹ ہو۔ دھوکہ دینے پر اکاؤنٹ بلاک ہو جاتا ہے۔')+'</div></div>'
      +(hist?'<div class="sec">'+L('Your recent offer rewards','آپ کے حالیہ آفر انعامات')+'</div>'+hist:'');
  };
})();

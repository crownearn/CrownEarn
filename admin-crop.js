/* =====================================================================
   CrownEarn admin - picture cropper (works on phone, no library).
   ceCrop(file) opens a full-screen cropper and resolves to
   {blob, ext} (the cropped picture) or null when cancelled.
   You can drag the frame, pull its corners, and pick Free / Original /
   Square / Wide / 4:3. Nothing is forced to a thumbnail shape.
   Used by the draw picture and the task picture.
   ===================================================================== */
function ceCrop(file){
  return new Promise(async function(res){
    var bmp;
    try{bmp=await createImageBitmap(file)}catch(e){toast('This picture could not be opened');return res(null)}
    var W=bmp.width,H=bmp.height,png=/png|webp|gif/i.test(file.type||'');
    var maxw=Math.min(innerWidth-32,620),maxh=Math.max(180,innerHeight-250),sc=Math.min(maxw/W,maxh/H,1),dw=Math.round(W*sc),dh=Math.round(H*sc);
    var o=document.createElement('div');o.id='cecrop';o.setAttribute('role','dialog');o.setAttribute('aria-label','Crop picture');
    o.style.cssText='position:fixed;inset:0;z-index:99999;background:rgba(8,12,28,.94);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px;box-sizing:border-box;color:#fff;font:600 14px system-ui,sans-serif;touch-action:none;overflow:auto';
    o.innerHTML='<div style="font-size:17px;font-weight:800">Crop picture</div>'
      +'<div id="ccst" style="position:relative;width:'+dw+'px;height:'+dh+'px;background:repeating-conic-gradient(#2a3252 0 25%,#1d2440 0 50%) 0 0/16px 16px;border-radius:10px;overflow:hidden;touch-action:none;flex:none"><canvas id="ccv" width="'+dw+'" height="'+dh+'" style="display:block;width:'+dw+'px;height:'+dh+'px"></canvas>'
      +'<div id="ccr" style="position:absolute;border:2px solid #fff;box-shadow:0 0 0 9999px rgba(0,0,0,.58);cursor:move;touch-action:none;box-sizing:border-box">'
      +['nw','ne','sw','se'].map(function(h){return '<i data-h="'+h+'" style="position:absolute;width:30px;height:30px;'+(h[0]==='n'?'top':'bottom')+':-15px;'+(h[1]==='w'?'left':'right')+':-15px;touch-action:none;cursor:'+(h==='nw'||h==='se'?'nwse':'nesw')+'-resize"><b style="position:absolute;left:8px;top:8px;width:14px;height:14px;border-radius:50%;background:#fff;box-shadow:0 0 0 2px #3566ff"></b></i>'}).join('')
      +'</div></div>'
      +'<div id="ccas" style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center"></div>'
      +'<div id="ccsz" style="font-size:12px;opacity:.75"></div>'
      +'<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center"><button id="ccw" style="background:transparent;color:#fff;border:1px solid rgba(255,255,255,.45);border-radius:12px;padding:10px 16px;font:inherit">Use whole picture</button><button id="ccx" style="background:transparent;color:#fff;border:1px solid rgba(255,255,255,.45);border-radius:12px;padding:10px 16px;font:inherit">Cancel</button><button id="ccok" style="background:linear-gradient(135deg,#3566ff,#18b6d8);color:#fff;border:0;border-radius:12px;padding:10px 22px;font:inherit;font-weight:800">Crop &amp; use</button></div>';
    document.body.appendChild(o);
    o.querySelector('#ccv').getContext('2d').drawImage(bmp,0,0,dw,dh);
    var rc=o.querySelector('#ccr'),r={x:0,y:0,w:dw,h:dh},ratio=null,drag=null;
    var AS=[['Free',null],['Original',W/H],['1:1',1],['16:9',16/9],['4:3',4/3]],cur=0;
    var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))};
    function show(){
      rc.style.left=r.x+'px';rc.style.top=r.y+'px';rc.style.width=r.w+'px';rc.style.height=r.h+'px';
      o.querySelector('#ccsz').textContent=Math.round(r.w/sc)+' × '+Math.round(r.h/sc)+' px';
    }
    function chips(){
      o.querySelector('#ccas').innerHTML=AS.map(function(a,i){return '<button data-i="'+i+'" style="background:'+(i===cur?'#fff':'transparent')+';color:'+(i===cur?'#12307f':'#fff')+';border:1px solid rgba(255,255,255,.45);border-radius:99px;padding:7px 14px;font:inherit;font-size:13px">'+a[0]+'</button>'}).join('');
    }
    function setRatio(i){
      cur=i;ratio=AS[i][1];
      if(ratio){var w=r.w,h=w/ratio;if(h>r.h){h=r.h;w=h*ratio}var cx=r.x+r.w/2,cy=r.y+r.h/2;r.w=w;r.h=h;r.x=clamp(cx-w/2,0,dw-w);r.y=clamp(cy-h/2,0,dh-h)}
      chips();show();
    }
    o.querySelector('#ccas').addEventListener('click',function(e){var b=e.target.closest('button');if(b)setRatio(+b.dataset.i)});
    rc.addEventListener('pointerdown',function(e){
      var hd=e.target.closest('i[data-h]');
      drag={m:hd?hd.dataset.h:'move',sx:e.clientX,sy:e.clientY,r0:{x:r.x,y:r.y,w:r.w,h:r.h}};
      try{rc.setPointerCapture(e.pointerId)}catch(x){}e.preventDefault();
    });
    rc.addEventListener('pointermove',function(e){
      if(!drag)return;var dx=e.clientX-drag.sx,dy=e.clientY-drag.sy,b=drag.r0;
      if(drag.m==='move'){r.x=clamp(b.x+dx,0,dw-b.w);r.y=clamp(b.y+dy,0,dh-b.h);show();return}
      var h=drag.m,fx=h.indexOf('w')>-1?b.x+b.w:b.x,fy=h.indexOf('n')>-1?b.y+b.h:b.y;
      var px=clamp((h.indexOf('w')>-1?b.x:b.x+b.w)+dx,0,dw),py=clamp((h.indexOf('n')>-1?b.y:b.y+b.h)+dy,0,dh);
      var w=Math.abs(px-fx),hh=Math.abs(py-fy);
      if(ratio){if(w/ratio>hh)w=hh*ratio;else hh=w/ratio}
      var mw=Math.min(36,dw),mh=Math.min(36,dh);
      if(ratio){if(w<mw){w=mw;hh=w/ratio}if(hh<mh){hh=mh;w=hh*ratio}}else{w=Math.max(w,mw);hh=Math.max(hh,mh)}
      var nx=px<fx?fx-w:fx,ny=py<fy?fy-hh:fy;
      r.w=Math.min(w,dw);r.h=Math.min(hh,dh);r.x=clamp(nx,0,dw-r.w);r.y=clamp(ny,0,dh-r.h);show();
    });
    var up=function(){drag=null};rc.addEventListener('pointerup',up);rc.addEventListener('pointercancel',up);
    function done(v){document.removeEventListener('keydown',key);o.remove();res(v)}
    function key(e){if(e.key==='Escape')done(null)}document.addEventListener('keydown',key);
    function out(full){
      var x=full?0:r.x/sc,y=full?0:r.y/sc,w=full?W:r.w/sc,h=full?H:r.h/sc;
      x=clamp(x,0,W-1);y=clamp(y,0,H-1);w=clamp(w,1,W-x);h=clamp(h,1,H-y);
      var k=Math.min(1,960/Math.max(w,h));
      function mk(k,asPng,q){var c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));var g=c.getContext('2d');if(!asPng){g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height)}g.drawImage(bmp,x,y,w,h,0,0,c.width,c.height);return new Promise(function(r){c.toBlob(r,asPng?'image/png':'image/jpeg',q)})}
      /* keep the file small: big PNGs are switched to JPEG, then quality and size are lowered until it is under about 450 KB */
      (async function(){var asPng=png,q=.9,b=await mk(k,asPng,q),n=0;while(b&&b.size>450000&&n<8){n++;if(asPng)asPng=false;else if(q>.6)q-=.1;else k*=.8;b=await mk(k,asPng,q)}done(b?{blob:b,ext:asPng?'png':'jpg'}:null)})();
    }
    o.querySelector('#ccok').onclick=function(){out(false)};
    o.querySelector('#ccw').onclick=function(){out(true)};
    o.querySelector('#ccx').onclick=function(){done(null)};
    chips();show();o.querySelector('#ccok').focus();
  });
}
/* Pick helper for a file input: crop, then remember the result under window[slot] and show a small preview. */
async function cePickCrop(inp,slot,pv){
  var f=inp.files&&inp.files[0],box=document.getElementById(pv);
  window[slot]=null;if(box)box.innerHTML='';
  if(!f)return;
  var r=await ceCrop(f);
  if(!r){inp.value='';return}
  window[slot]=r;
  if(box){var u=URL.createObjectURL(r.blob);box.innerHTML='<img alt="" src="'+u+'" style="max-width:120px;max-height:80px;border-radius:10px;background:var(--soft);margin-top:8px;display:block"><span class="mute">✓ Picture is ready. Choose the file again to crop it again.</span>';box.firstChild.onload=function(){URL.revokeObjectURL(u)}}
}

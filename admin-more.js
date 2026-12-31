/* ===== admin-extra.js ===== */
/* CrownEarn admin extra (English only). Adds to Settings:
   1) WhatsApp + Email contact buttons for Customer Service
   2) Guide pages manager (edit, add, move, delete pages, upload pictures)
   3) Terms & Conditions editor
   Extra file: if it fails, the admin panel keeps working as before. */
(function () {
  try {
    var $x = function (id) { return document.getElementById(id); };
    var A = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
    var val = function (k) { try { return (sv(k).text_value || ''); } catch (e) { return ''; } };

    /* ---------- 1) contact buttons ---------- */
    function supBody() {
      var u = {}; try { u = ceUi(); } catch (e) { }
      var url = ''; try { url = u.sa ? ceUrl(u.sa) : ''; } catch (e) { }
      return '<div id="ce-supp">' +
        '<div class="mute hlp" dir="rtl" style="font:500 13px/1.9 \'Noto Naskh Arabic\',serif">چیٹ کے اوپر ممبر کو یہ نام اور تصویر نظر آتی ہے۔ خالی چھوڑیں تو "Customer Service" اور ڈیفالٹ تصویر دکھے گی۔</div>' +
        '<div class="row" style="justify-content:flex-start;gap:12px;margin:10px 0">' + (url ? '<img src="' + A(url) + '" alt="" style="width:64px;height:64px;border-radius:50%;object-fit:cover;border:2px solid var(--gold,#d4a017)">' : '<div style="width:64px;height:64px;border-radius:50%;background:rgba(127,127,127,.15);display:grid;place-items:center">👤</div>') +
        '<div style="flex:1;min-width:150px"><input id="s_sn" maxlength="40" value="' + A(u.sn || '') + '" placeholder="Owner Admin"></div></div>' +
        '<input id="s_sa" type="file" accept="image/*"><div class="row" style="justify-content:flex-start;margin-top:8px">' +
        B('ok', 'Save name and picture', 'supSave()') + (u.sa ? B('no', 'Remove picture', 'supSave(true)') : '') + '</div></div>';
    }
    window.supSave = async function (rm) {
      try {
        var u = ceUi(), f = $x('s_sa') && $x('s_sa').files && $x('s_sa').files[0];
        u.sn = ($x('s_sn').value || '').trim().slice(0, 40);
        if (rm) delete u.sa;
        if (f) {
          var ss = (await sb.auth.getSession()).data.session, path = ss.user.id + '/support_' + Date.now() + '.png';
          var b = await createImageBitmap(f), side = Math.min(b.width, b.height), c = document.createElement('canvas'); c.width = c.height = 256;
          c.getContext('2d').drawImage(b, (b.width - side) / 2, (b.height - side) / 2, side, side, 0, 0, 256, 256);
          var blob = await new Promise(function (r) { c.toBlob(r, 'image/png'); });
          var up = await sb.storage.from('logos').upload(path, blob, { contentType: 'image/png' });
          if (up.error) { toast(up.error.message); return; }
          u.sa = path;
        }
        var ok = await rpc('set_text_setting', { p_key: 'ui_config', p_text: JSON.stringify(u) }, 'Saved');
        if (ok !== false) { try { var cc = JSON.parse(localStorage.getItem('ce_ui') || '{}'); cc.u = u; localStorage.setItem('ce_ui', JSON.stringify(cc)); } catch (e) { } }
      } catch (e) { toast(e.message || 'Could not save'); }
    };
    function supCard() { return foldCard('sup', '🎧', 'Customer service profile', 'Name and picture members see at the top of the chat.', supBody); }
    function contactBody() {
      return '<div id="ce-contact">' +
        '<label style="margin-top:0">WhatsApp number or link shown to users (optional)</label>' +
        '<input id="s_wa" value="' + A(val('support_whatsapp')) + '" placeholder="923001234567 or https://wa.me/923001234567">' +
        '<div class="hlp mute" style="margin:6px 0">Start with the country code, for example 92 for Pakistan. Leave it empty to hide the WhatsApp button.</div>' +
        '<div style="margin-bottom:14px">' + B('ok', 'Save', "saveContact('support_whatsapp','s_wa')") + '</div>' +
        '<label>Contact email shown to users (optional)</label>' +
        '<input id="s_em" type="email" value="' + A(val('support_email')) + '" placeholder="support@example.com">' +
        '<div class="hlp mute" style="margin:6px 0">Users tap the button and their email app opens with your address. Leave it empty to hide the Email button.</div>' +
        '<div>' + B('ok', 'Save', "saveContact('support_email','s_em')") + '</div></div>';
    }
    function contactCard() { return supCard() + foldCard('contact', '📞', 'WhatsApp and email contacts', 'The WhatsApp and Email buttons members see in Help.', contactBody); }
    window.saveContact = function (k, id) {
      return rpc('set_contact_setting', { p_key: k, p_text: ($x(id).value || '').trim() }, 'Saved');
    };

    /* ---------- 2) guide pages manager ---------- */
    var GPA = null, fromOld = false, GPD = 0;
    function normPage(p) {
      p = p || {};
      return { t: String(p.t || ''), b: String(p.b || ''), tu: String(p.tu || ''), bu: String(p.bu || ''), img: String(p.img || '') };
    }
    function legacyPages() {
      function parts(t) {
        return String(t || '').split(/\n(?=# )/).map(function (x) { return x.trim(); }).filter(Boolean).map(function (p) {
          var m = p.match(/^# (.*)\n?([\s\S]*)$/);
          return m ? { t: m[1].trim(), b: m[2].trim() } : { t: '', b: p };
        });
      }
      var en = parts(val('help_guide')), ur = parts(val('help_guide_ur')), n = Math.max(en.length, ur.length), out = [];
      for (var i = 0; i < n; i++) {
        out.push(normPage({ t: (en[i] || {}).t, b: (en[i] || {}).b, tu: (ur[i] || {}).t, bu: (ur[i] || {}).b }));
      }
      if (!out.length && window.CE_GUIDE_DEF) out = window.CE_GUIDE_DEF.map(normPage);
      return out;
    }
    function initPages() {
      var raw = val('guide_pages');
      if (raw.trim()) {
        try { var a = JSON.parse(raw); if (Array.isArray(a)) { GPA = a.map(normPage); fromOld = false; return; } } catch (e) { }
      }
      GPA = legacyPages(); fromOld = true;
    }
    function imgSrc(v) {
      v = String(v || '');
      if (/^https:\/\/[^\s"'<>]+$/.test(v)) return v;
      try { return logoUrl(v); } catch (e) { return ''; }
    }
    function pageEditor(p, i) {
      var h = '<div class="card" data-gp="' + i + '" style="margin:10px 0;background:rgba(127,127,170,.08)">' +
        '<div class="row"><b>Page ' + (i + 1) + '</b><div style="display:flex;gap:6px">' +
        '<button class="o" aria-label="Move up" onclick="gpMove(' + i + ',-1)">&#8593;</button>' + '<button class="o" aria-label="Move down" onclick="gpMove(' + i + ',1)">&#8595;</button>' + B('no', 'Delete', 'gpDel(' + i + ')') + '</div></div>' +
        '<label>Title</label><input data-f="t" value="' + A(p.t) + '" placeholder="For example: How to earn">' +
        '<label>Text</label><textarea data-f="b" rows="4" style="width:100%" placeholder="Write the page text. A line starting with - becomes a bullet.">' + A(p.b) + '</textarea>';
      if (p.img) {
        h += '<div style="padding:4px;border-radius:16px;background:linear-gradient(145deg,var(--gold,#f3c969),rgba(243,201,105,.25));margin:10px 0 6px"><img src="' + A(imgSrc(p.img)) + '" alt="" style="width:100%;max-height:220px;object-fit:cover;border-radius:12px;display:block"></div>' +
          '<div>' + B('o', 'Remove picture', 'gpImgDel(' + i + ')') + '</div>';
      }
      h += '<label>' + (p.img ? 'Replace picture' : 'Picture (optional)') + '</label>' +
        '<input type="file" accept="image/*" onchange="gpUpload(' + i + ',this)">' +
        '<details style="margin-top:10px"><summary class="mute">Urdu version (optional)</summary>' +
        '<label>Title</label><input data-f="tu" dir="rtl" value="' + A(p.tu) + '">' +
        '<label>Text</label><textarea data-f="bu" dir="rtl" rows="4" style="width:100%;text-align:right">' + A(p.bu) + '</textarea></details></div>';
      return h;
    }
    function pagesCard() {
      if (GPA === null) initPages();
      return '<div class="card" id="ce-gp">' +
        '<label style="margin-top:0">Guide pages shown after login / register</label>' +
        '<div class="hlp mute" style="margin:6px 0 4px">Each page is one step of the guide. Edit any page, add a picture, move it up or down, or delete it. Delete every page and press Save to hide the guide completely.</div>' +
        (fromOld ? '<div class="hlp" style="margin:8px 0;color:#f59e0b">These are the built-in pages users see now. Change anything, add your own pages or pictures, then press Save pages. Until you save, users keep seeing these.</div>' : '') +
        GPA.map(pageEditor).join('') +
        '<div id="gp-dirty" style="display:' + (GPD ? 'block' : 'none') + ';margin-top:10px;color:#f59e0b;font-weight:700">● Unsaved changes. Press Save pages to make them live.</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">' + B('o', '+ Add page', 'gpAdd()') + B('o', 'Preview', 'gpPreview()') + B('ok', 'Save pages', 'gpSave()') + '</div>' +
        '<div style="margin-top:12px">' + B('o', 'Back to the built-in guide', 'gpReset()') + '</div></div>';
    }
    function gpRender() { var c = $x('ce-gp'); if (c) c.outerHTML = pagesCard(); }
    document.addEventListener('input', function (e) {
      try {
        var t = e.target, box = t && t.closest && t.closest('[data-gp]');
        if (!box || !t.dataset || !t.dataset.f || !GPA) return;
        var i = +box.dataset.gp;
        if (GPA[i]) { GPA[i][t.dataset.f] = t.value; GPD = 1; var u = $x('gp-dirty'); if (u) u.style.display = 'block'; }
      } catch (x) { }
    });
    window.gpAdd = function () {
      if (GPA === null) initPages();
      GPA.push(normPage({ t: 'New page' }));
      GPD = 1; gpRender();
      var cards = document.querySelectorAll('[data-gp]');
      if (cards.length) cards[cards.length - 1].scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    window.gpDel = async function (i) {
      if (!GPA || !GPA[i]) return;
      if (!await uiConfirm('Delete page ' + (i + 1) + '?', 'Press Save pages afterwards to make it live.', 'Delete', true)) return;
      GPA.splice(i, 1); GPD = 1; gpRender();
    };
    window.gpMove = function (i, d) {
      var j = i + d;
      if (!GPA || j < 0 || j >= GPA.length) return;
      var t = GPA[i]; GPA[i] = GPA[j]; GPA[j] = t; GPD = 1; gpRender();
    };
    window.gpPreview = function () {
      if (!GPA || !GPA.length) { toast('No pages to preview'); return; }
      var i = 0, w = document.createElement('div');
      w.style.cssText = 'position:fixed;inset:0;z-index:98;background:rgba(2,6,20,.9);display:flex;align-items:center;justify-content:center;padding:18px';
      function body(t) {
        var out = '', list = false;
        String(t || '').split('\n').forEach(function (l) {
          if (/^\s*-\s+/.test(l)) { if (!list) { out += '<ul style="margin:6px 0;padding-left:20px">'; list = true; } out += '<li>' + A(l.replace(/^\s*-\s+/, '')) + '</li>'; }
          else { if (list) { out += '</ul>'; list = false; } if (l.trim()) out += '<p style="margin:6px 0">' + A(l) + '</p>'; }
        });
        return out + (list ? '</ul>' : '');
      }
      function paint() {
        var p = GPA[i];
        w.innerHTML = '<div style="width:100%;max-width:380px;max-height:86vh;display:flex;flex-direction:column;background:var(--card);border:1px solid var(--gold,#f3c969);border-radius:26px;overflow:hidden"><div style="padding:14px 18px;font-weight:800">Preview (' + (i + 1) + '/' + GPA.length + ')</div><div style="flex:1;overflow:auto;padding:0 18px 12px">' +
          (p.img ? '<div style="padding:5px;border-radius:20px;background:linear-gradient(145deg,var(--gold,#f3c969),rgba(243,201,105,.25));margin-bottom:12px"><img src="' + A(imgSrc(p.img)) + '" alt="" style="width:100%;max-height:260px;object-fit:cover;border-radius:15px;display:block"></div>' : '') +
          (p.t ? '<h3 style="margin:4px 0 6px">' + A(p.t) + '</h3>' : '') + body(p.b) + '</div><div style="display:flex;gap:8px;padding:12px 18px 18px">' +
          '<button class="o" id="gpv-b" style="flex:1"' + (i ? '' : ' disabled') + '>Back</button><button class="o" id="gpv-n" style="flex:1"' + (i < GPA.length - 1 ? '' : ' disabled') + '>Next</button><button class="ok" id="gpv-x" style="flex:1">Close</button></div></div>';
        $x('gpv-b').onclick = function () { i--; paint(); }; $x('gpv-n').onclick = function () { i++; paint(); }; $x('gpv-x').onclick = function () { w.remove(); };
      }
      document.body.appendChild(w); paint();
    };
    window.gpImgDel = function (i) { if (GPA && GPA[i]) { GPA[i].img = ''; GPD = 1; gpRender(); } };
    window.gpUpload = async function (i, input) {
      try {
        var f = input.files && input.files[0];
        if (!f || !GPA || !GPA[i]) return;
        toast('Uploading picture...');
        var s = await sb.auth.getSession();
        var isPng = f.type === 'image/png';
        var path = s.data.session.user.id + '/guide_' + Date.now() + (isPng ? '.png' : '.jpg');
        var blob = isPng ? await shrinkPng(f, 1100) : await shrink(f, 1100, .85);
        var up = await sb.storage.from('logos').upload(path, blob, { contentType: isPng ? 'image/png' : 'image/jpeg' });
        if (up.error) { toast(upMsg(up.error)); return; }
        GPA[i].img = path; GPD = 1;
        toast('Picture added. Press Save pages to apply.');
        gpRender();
      } catch (e) { toast('Could not upload the picture'); }
    };
    window.gpSave = function () {
      if (!GPA) return;
      var clean = GPA.map(function (p) {
        return { t: p.t.trim(), b: p.b.trim(), tu: p.tu.trim(), bu: p.bu.trim(), img: p.img.trim() };
      }).filter(function (p) { return p.t || p.b || p.img; });
      var json = JSON.stringify(clean);
      if (json.length > 19000) { toast('The guide is too long. Shorten some pages.'); return; }
      GPA = clean.map(normPage); fromOld = false; GPD = 0;
      var du = $x('gp-dirty'); if (du) du.style.display = 'none';
      return rpc('set_guide_pages', { p_json: json }, clean.length ? 'Guide saved. Users see it now ✓' : 'Guide hidden (no pages)');
    };
    window.gpReset = async function () {
      if (!await uiConfirm('Back to the built-in guide?', 'Your own pages will be removed and users will see the built-in guide again.', 'Yes, go back', true)) return;
      GPA = null; GPD = 0;
      return rpc('set_guide_pages', { p_json: '' }, 'Built-in guide is active again');
    };

    /* ---------- 3) Terms & Conditions editor ---------- */
    var FOLD = {};
    window.ceFold = function (k) { var f = FOLD[k]; if (!f) return; var d = document.getElementById('fold-' + k); if (d) { var g = d.querySelector('.gb'); if (g) g.innerHTML = ''; d.removeAttribute('data-f'); d.open = false; try { SO[k] = false; } catch (e) {} } xmOpen(f.t, f.h()); };
    function foldCard(k, icon, title, sub, htmlFn) {
      FOLD[k] = { t: title, h: htmlFn };
      var o = (typeof SO !== 'undefined') && SO[k] === true, body = '';
      if (o) { try { body = htmlFn(); } catch (e) { body = ''; } }
      return '<details class="grp" id="fold-' + k + '"' + (o ? ' open data-f="1"' : '') + ' ontoggle="SO[\'' + k + '\']=this.open;ceFoldFill(\'' + k + '\',this)"><summary><span class="ic c1">' + icon + '</span><div><div class="sec">' + title + '</div><div class="mute hlp">' + sub + '</div></div></summary><div class="gb">' + body + '</div></details>';
    }
    window.ceFoldFill = function (k, el) {
      var f = FOLD[k]; if (!f || !el.open || el.getAttribute('data-f')) return;
      el.setAttribute('data-f', '1');
      var g = el.querySelector('.gb'); if (g) { try { g.innerHTML = f.h(); } catch (e) {} }
    };
    window.ceFoldCard = foldCard;
    function termsCard() {
      return foldCard('terms', '📜', 'Terms &amp; Conditions', 'Shown on the login screen. Open it to change the English or Urdu text.', termsBody);
    }
    function termsBody() {
      var d = window.CE_TERMS || { en: '', ur: '' };
      var en = val('terms_text') || d.en, ur = val('terms_text_ur') || d.ur;
      return '<div id="ce-terms-ed">' +
        '<label style="margin-top:0">Terms &amp; Conditions shown on the login screen (English)</label>' +
        '<textarea id="tm_en" rows="14" style="width:100%;min-height:260px">' + A(en) + '</textarea>' +
        '<div class="hlp mute" style="margin:6px 0">A line starting with # is a heading, a line starting with - is a bullet. This text is already live; change it freely.</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap">' + B('ok', 'Save', "tmSave('en')") + B('o', 'Reset to default', "tmReset('en')") + '</div>' +
        '<details style="margin-top:16px"><summary class="mute">Urdu version for users who choose Urdu (optional)</summary>' +
        '<textarea id="tm_ur" dir="rtl" rows="14" style="width:100%;min-height:260px;text-align:right;margin-top:8px">' + A(ur) + '</textarea>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">' + B('ok', 'Save', "tmSave('ur')") + B('o', 'Reset to default', "tmReset('ur')") + '</div></details></div>';
    }
    window.tmSave = function (l) {
      var t = ($x(l === 'ur' ? 'tm_ur' : 'tm_en').value || '').trim();
      return rpc('set_terms', { p_lang: l, p_text: t }, 'Saved');
    };
    window.tmReset = async function (l) {
      if (!await uiConfirm('Reset to the default text?', 'Your own wording will be replaced by the built-in Terms.', 'Reset', true)) return;
      return rpc('set_terms', { p_lang: l, p_text: '' }, 'Default text restored');
    };

    /* ---------- put everything into the Settings page ---------- */
    window.CE_CARDS = function () { try { return foldCard('gp', '📖', 'Guide pages after login', 'The step-by-step guide new members see. Open it to change pages and pictures.', pagesCard) + termsCard() + contactCard(); } catch (e) { return ''; } };
    function mount() {
      if (window.CE_HUB) return;
      /* Settings page marker: the support-hours input. The three editors are direct children of #app. */
      if (!$x('s_sh') || $x('ce-gp')) return;
      var g = $x('app') && $x('app').querySelector('.grp');
      if (!g) return;
      g.insertAdjacentHTML('beforebegin', pagesCard() + termsCard() + contactCard());
      ['g_en', 'g_ur', 'gmode'].forEach(function (id) {
        var el = $x(id), cd = el && el.closest('.card');
        if (cd && cd.style.display !== 'none') cd.style.display = 'none';
      });
    }
    var raf = 0;
    new MutationObserver(function () {
      if (raf) return;
      raf = requestAnimationFrame(function () { raf = 0; try { mount(); } catch (e) { } });
    }).observe(document.body, { childList: true, subtree: true });
  } catch (e) { try { console.warn('admin-extra', e); } catch (x) { } }
})();
;

/* ===== admin v22: full website RESET (own page, 3 steps with 5 second waits) ===== */
function notice(title,msg,okTxt,bad){return new Promise(function(res){var w=document.createElement('div');w.style.cssText='position:fixed;inset:0;z-index:99;background:rgba(2,6,20,.82);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:20px';w.innerHTML='<div role="alertdialog" aria-modal="true" style="width:100%;max-width:360px;background:var(--card);color:var(--ink);border:1px solid '+(bad?'var(--bad,#e5484d)':'var(--gold,#f3c969)')+';border-radius:22px;padding:22px 18px;text-align:center"><div style="font-size:38px;line-height:1">'+(bad?'⚠️':'✅')+'</div><b style="font-size:18px;display:block;margin:10px 0 8px">'+esc(title)+'</b><div class="mute" style="white-space:pre-wrap;text-align:left;line-height:1.6;font-size:14px">'+esc(msg)+'</div><button class="ok" style="width:100%;margin-top:16px">'+esc(okTxt||'OK')+'</button></div>';document.body.appendChild(w);w.querySelector('button').onclick=function(){w.remove();res()}})}
function holdConfirm(title,msg,okTxt,secs,word){
 return new Promise(res=>{
  const id='hc'+Date.now();const wrap=document.createElement('div');wrap.id=id;
  wrap.style.cssText='position:fixed;inset:0;z-index:95;background:rgba(40,0,8,.88);display:flex;align-items:center;justify-content:center;padding:20px';
  wrap.innerHTML='<div style="width:100%;max-width:360px;background:var(--card,#0c1530);border:2px solid #e0475b;border-radius:24px;padding:22px 18px;text-align:center;box-shadow:0 16px 46px rgba(0,0,0,.6)">'
   +'<div style="font-size:34px;line-height:1">⚠️</div><div style="font-weight:800;font-size:18px;margin:8px 0 6px;color:#e0475b">'+esc(title)+'</div>'
   +'<div style="color:var(--ink);font-size:14.5px;white-space:pre-line;line-height:1.65">'+esc(msg)+'</div>'
   +(word?'<input id="'+id+'w" autocomplete="off" autocapitalize="characters" placeholder="Type '+(typeof word==='string'?word:'RESET')+' here" style="margin-top:14px;text-align:center;font-weight:800;letter-spacing:3px">':'')
   +'<div style="display:flex;gap:10px;margin-top:18px"><button class="o" id="'+id+'c" style="flex:1">Cancel</button><button class="no" id="'+id+'o" disabled style="flex:1;opacity:.55"></button></div></div>';
  document.body.appendChild(wrap);
  const ok=document.getElementById(id+'o'),inp=document.getElementById(id+'w');let left=secs;
  const upd=()=>{const WD=typeof word==='string'?word:'RESET';const typed=!word||(inp.value||'').trim().toUpperCase()===WD;const ready=left<=0&&typed;ok.disabled=!ready;ok.style.opacity=ready?'1':'.55';
   ok.textContent=left>0?okTxt+' ('+left+')':(typed?okTxt:'Type '+WD+' first')};
  upd();const tm=setInterval(()=>{left--;upd();if(left<=0)clearInterval(tm)},1000);
  if(inp)inp.oninput=upd;
  const done=v=>{clearInterval(tm);wrap.remove();res(v)};
  document.getElementById(id+'c').onclick=()=>done(false);
  ok.onclick=()=>{if(!ok.disabled)done(true)};
 })}
let RSTC=null;
async function rstCounts(){const c={};const q=async(t,f)=>{try{let r=sb.from(t).select('id',{count:'exact',head:true});if(f)r=f(r);const{count}=await r;c[t]=count||0}catch(e){c[t]=0}};
 let me='';try{me=(await sb.auth.getSession()).data.session.user.id}catch(e){}
 await Promise.all([q('profiles',r=>r.neq('id',me)),q('deposits'),q('withdrawals'),q('messages'),q('submissions')]);RSTC=c;
 const e=$('rstc');if(e)e.innerHTML=rstCountsHtml()}
function rstCountsHtml(){const c=RSTC;if(!c)return 'Counting...';return `Users to be removed: <b>${c.profiles}</b> · Deposits: <b>${c.deposits}</b> · Withdrawals: <b>${c.withdrawals}</b> · Messages: <b>${c.messages}</b> · Proofs: <b>${c.submissions}</b>`}
function resetV(){return `<div class="row"><h1 style="color:var(--bad)">Reset website</h1>${B('o','Back',"tab='inbox';draw();scrollTo(0,0)")}</div>
<div class="card" style="border-color:var(--bad)"><b>Start the whole website again from zero</b>
<div class="mute" style="margin-top:8px"><b>Deleted for good:</b> every user except your own admin account (their logins too), and all their points, deposits, withdrawals, proofs, chats, pictures, notifications, lucky draws, activity history, user-made tasks and every closed task of yours.</div>
<div class="mute" style="margin-top:8px"><b>Kept:</b> all settings, design, logos, texts, payment accounts, announcements, your own live tasks (their done-counts go back to 0) and your admin account (its points and credit go back to 0).</div>
<div class="mute" style="margin-top:10px" id="rstc">${rstCountsHtml()}</div>
<div class="mute" style="margin-top:8px">You will be asked <b>3 times</b>. Each time the button unlocks after 5 seconds. The last step also needs the word RESET. <b>There is no undo.</b></div>
<div style="margin-top:14px">${B('no','Reset the whole website','rstStart()')}</div></div>`}
async function rstFiles(){let n=0;for(const bk of ['proofs','voice','chatmedia']){try{const b=sb.storage.from(bk),top=(await b.list('',{limit:1000})).data||[];
  for(const f of top){if(f.id){await b.remove([f.name]);n++;continue}const fs=(await b.list(f.name,{limit:1000})).data||[],ps=fs.filter(x=>x.id).map(x=>f.name+'/'+x.name);if(ps.length){await b.remove(ps);n+=ps.length}}}catch(e){}}return n}
async function rstStart(){
 if(window.RSTBUSY)return;window.RSTBUSY=1;
 try{
  if(!await holdConfirm('Step 1 of 3','Reset the whole website?\nEvery user except you and all their data will be deleted.\nSettings and design stay.','Continue',5))return;
  if(!await holdConfirm('Step 2 of 3','Are you really sure?\nThis can NOT be undone. There is no backup.','Yes, I am sure',5))return;
  if(!await holdConfirm('Final step 3 of 3','Type RESET in the box and press the red button.\nAfter this only your admin account is left.','Delete everything now',5,true))return;
  toast('Resetting... please wait');
  const{data,error}=await sb.rpc('admin_reset_all',{p_confirm:'RESET'});
  if(error){const m=error.message||String(error),miss=/could not find|schema cache|permission denied|not found|does not exist|404/i.test(m);
   await notice('Reset did NOT run',m+(miss?'\n\nThe reset function is not installed in your Supabase yet.\nOpen Supabase > SQL Editor, paste the whole latest security_fixes.sql, press Run, then try the reset again.':''),'OK',true);return}
  let files=0;try{files=await rstFiles()}catch(e){}
  let left='?';try{const r=await sb.from('profiles').select('id',{count:'exact',head:true});if(!r.error&&r.count!=null)left=r.count}catch(e){}
  RSTC=null;tab='inbox';try{await load()}catch(e){}scrollTo(0,0);
  const d=data||{};
  await notice('Website reset done ✓','Users removed: '+(d.users_removed||0)+'\nDeposits removed: '+(d.deposits||0)+'\nWithdrawals removed: '+(d.withdrawals||0)+'\nMessages removed: '+(d.messages||0)+(files?'\nFiles removed: '+files:'')+'\n\nAccounts left now: '+left,'OK')
 }finally{window.RSTBUSY=0}}
{const _dR=draw;draw=function(){const mine=tab==='reset';if(mine)tab='inbox';_dR.apply(this,arguments);
  if(mine){tab='reset';$('app').innerHTML=resetV();const n=$('nav');if(n)n.querySelectorAll('button.on').forEach(b=>b.classList.remove('on'));rstCounts()}}}

/* ===== admin v22: help (i): Urdu usage for EVERY button, only while the (i) switch is on ===== */
Object.assign(CE_HELP,{
 'add':'صارف کے اکاؤنٹ میں پوائنٹس یا کریڈٹ جمع کرنے کا موڈ چنیں۔',
 'deduct now':'لکھے ہوئے پوائنٹس یا کریڈٹ صارف کے اکاؤنٹ سے کاٹ لیں۔ وجہ لکھنا ضروری ہے۔',
 'deduct':'صارف کے اکاؤنٹ سے پوائنٹس یا کریڈٹ کاٹنے کا موڈ چنیں۔ بس سادہ نمبر لکھیں، مائنس کا نشان نہیں چاہیے۔',
 'details':'اس صارف کا حساب، ڈپازٹ، ودڈرا اور پوائنٹس بدلنے کا خانہ کھولیں۔',
 'hide':'اس صارف کی تفصیل بند کریں۔',
 'entries':'اس ڈرا میں شامل ہونے والے لوگ دیکھیں۔',
 'hide entries':'ڈرا کے شرکاء کی فہرست بند کریں۔',
 'shown':'یہ ادائیگی لاگ اِن صفحے پر سب کو دکھائی جا رہی ہے۔ دبائیں تو چھپ جائے گی۔',
 'hidden':'یہ ادائیگی لاگ اِن صفحے پر چھپی ہوئی ہے۔ دبائیں تو سب کو دکھائی دے گی۔',
 'refresh':'تازہ ترین ڈیٹا دوبارہ لوڈ کرتا ہے۔',
 'back to app':'ایڈمن پینل بند کر کے اصل ایپ پر واپس جائیں۔',
 'go back to the old text guide':'نئے صفحوں والی ہدایات ہٹا کر پرانی سادہ تحریر والی ہدایات دوبارہ چلائیں۔',
 'reset to default':'یہ متن مٹا کر اصل ڈیفالٹ متن واپس لائیں۔',
 'reset the whole website':'پوری ویب سائٹ شروع سے کریں۔ آپ کے اکاؤنٹ کے سوا تمام صارف اور ان کا سارا ڈیٹا مٹ جاتا ہے۔ سیٹنگز رہتی ہیں۔ تین بار تصدیق مانگی جائے گی اور واپسی نہیں۔',
 'create draw':'نیا لکی ڈرا شروع کریں۔',
 'show':'یہ ادائیگی لاگ اِن صفحے پر سب کو دکھائیں (زیادہ سے زیادہ 8)۔',
 'remove':'ہٹائیں: لوگو ہو تو اصل ڈیزائن واپس آ جاتا ہے، اور ادائیگی ہو تو وہ لاگ اِن صفحے سے ہٹ جاتی ہے۔',
 'hide':'اس حصے کو بند کریں یا چھپائیں۔'
});
{const k=Object.keys(CE_HELP).sort((a,b)=>b.length-a.length);CE_HELP_KEYS.length=0;k.forEach(x=>CE_HELP_KEYS.push(x))}
const CE_TABHELP={inbox:'ان باکس: یہاں ڈپازٹ، ودڈرا، ٹاسک اور ثبوت منظوری کے لیے آتے ہیں۔ سب سے اوپر ویب سائٹ کا حساب (ڈیش بورڈ) ہے۔',
 tasks:'ٹاسک: نیا ٹاسک شائع کریں اور پرانے ٹاسک بند کریں۔',users:'یوزرز: صارف ڈھونڈیں، ان کا حساب دیکھیں، پوائنٹس جمع یا کم کریں، بلاک کریں۔',
 msgs:'میسجز: صارفین کے ساتھ چیٹ۔',settings:'سیٹنگز: پوائنٹ کی قیمت، ودڈرا، لوگو، ڈیزائن، ہدایات اور دوسرے اختیارات۔',
 draws:'ڈرا: لکی ڈرا بنائیں، شرکاء دیکھیں اور فاتح چنیں۔',reset:'ری سیٹ: پوری ویب سائٹ شروع سے کرنے کا خطرناک صفحہ۔ احتیاط کریں۔'};
{const _h=ceHelp;ceHelp=function(){_h.apply(this,arguments);try{const on=localStorage.getItem('adm_help')==='1',old=document.querySelector('.uh.ban');
  if(!on){if(old)old.remove();return}
  const app=document.getElementById('app');if(!app)return;
  const t=(CE_TABHELP[tab]||'')+' نیچے کی پٹی کے بٹن: ان باکس، ٹاسک، یوزرز، میسجز، سیٹنگز، ڈرا۔ ویب سائٹ ری سیٹ کا بٹن سیٹنگز کے سب سے نیچے ہے۔ ہر بٹن کے نیچے اس کا استعمال اردو میں لکھا ہے۔ ℹ️ دوبارہ دبائیں تو اردو ہٹ جائے گی۔';
  if(old){if(old.textContent!==t)old.textContent=t;return}
  const d=document.createElement('div');d.className='uh ban';d.dir='rtl';d.textContent=t;d.style.cssText='background:var(--soft);border-radius:14px;padding:10px 12px;margin:8px 0';app.insertBefore(d,app.firstChild)}catch(e){}}}
{const hb=document.getElementById('uhb');if(hb){hb.setAttribute('aria-label','Help');hb.title='Help'}ceHelpBtn()}

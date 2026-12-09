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
    function contactCard() {
      return '<div class="card" id="ce-contact">' +
        '<label style="margin-top:0">WhatsApp number or link shown to users (optional)</label>' +
        '<input id="s_wa" value="' + A(val('support_whatsapp')) + '" placeholder="923001234567 or https://wa.me/923001234567">' +
        '<div class="hlp mute" style="margin:6px 0">Start with the country code, for example 92 for Pakistan. Leave it empty to hide the WhatsApp button.</div>' +
        '<div style="margin-bottom:14px">' + B('ok', 'Save', "saveContact('support_whatsapp','s_wa')") + '</div>' +
        '<label>Contact email shown to users (optional)</label>' +
        '<input id="s_em" type="email" value="' + A(val('support_email')) + '" placeholder="support@example.com">' +
        '<div class="hlp mute" style="margin:6px 0">Users tap the button and their email app opens with your address. Leave it empty to hide the Email button.</div>' +
        '<div>' + B('ok', 'Save', "saveContact('support_email','s_em')") + '</div></div>';
    }
    window.saveContact = function (k, id) {
      return rpc('set_contact_setting', { p_key: k, p_text: ($x(id).value || '').trim() }, 'Saved');
    };

    /* ---------- 2) guide pages manager ---------- */
    var GPA = null, fromOld = false;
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
        B('o', '&#8593;', 'gpMove(' + i + ',-1)') + B('o', '&#8595;', 'gpMove(' + i + ',1)') + B('no', 'Delete', 'gpDel(' + i + ')') + '</div></div>' +
        '<label>Title</label><input data-f="t" value="' + A(p.t) + '" placeholder="For example: How to earn">' +
        '<label>Text</label><textarea data-f="b" rows="4" style="width:100%" placeholder="Write the page text. A line starting with - becomes a bullet.">' + A(p.b) + '</textarea>';
      if (p.img) {
        h += '<img src="' + A(imgSrc(p.img)) + '" alt="" style="max-width:100%;border-radius:12px;margin:10px 0 6px;display:block">' +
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
        (fromOld ? '<div class="hlp" style="margin:8px 0;color:#f59e0b">These are the current default pages. Change what you like, then press Save pages to take control.</div>' : '') +
        GPA.map(pageEditor).join('') +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">' + B('o', '+ Add page', 'gpAdd()') + B('ok', 'Save pages', 'gpSave()') + '</div>' +
        '<div style="margin-top:12px">' + B('o', 'Go back to the old text guide', 'gpReset()') + '</div></div>';
    }
    function gpRender() { var c = $x('ce-gp'); if (c) c.outerHTML = pagesCard(); }
    document.addEventListener('input', function (e) {
      try {
        var t = e.target, box = t && t.closest && t.closest('[data-gp]');
        if (!box || !t.dataset || !t.dataset.f || !GPA) return;
        var i = +box.dataset.gp;
        if (GPA[i]) GPA[i][t.dataset.f] = t.value;
      } catch (x) { }
    });
    window.gpAdd = function () {
      if (GPA === null) initPages();
      GPA.push(normPage({ t: 'New page' }));
      gpRender();
      var cards = document.querySelectorAll('[data-gp]');
      if (cards.length) cards[cards.length - 1].scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    window.gpDel = function (i) {
      if (!GPA || !GPA[i]) return;
      if (!confirm('Delete page ' + (i + 1) + '? Press Save pages afterwards to apply.')) return;
      GPA.splice(i, 1); gpRender();
    };
    window.gpMove = function (i, d) {
      var j = i + d;
      if (!GPA || j < 0 || j >= GPA.length) return;
      var t = GPA[i]; GPA[i] = GPA[j]; GPA[j] = t; gpRender();
    };
    window.gpImgDel = function (i) { if (GPA && GPA[i]) { GPA[i].img = ''; gpRender(); } };
    window.gpUpload = async function (i, input) {
      try {
        var f = input.files && input.files[0];
        if (!f || !GPA || !GPA[i]) return;
        toast('Uploading picture...');
        var s = await sb.auth.getSession();
        var path = s.data.session.user.id + '/guide_' + Date.now() + '.jpg';
        var blob = await shrink(f, 900, .82);
        var up = await sb.storage.from('logos').upload(path, blob, { contentType: 'image/jpeg' });
        if (up.error) { toast(up.error.message); return; }
        GPA[i].img = path;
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
      GPA = clean.map(normPage); fromOld = false;
      return rpc('set_guide_pages', { p_json: json }, clean.length ? 'Guide saved' : 'Guide hidden (no pages)');
    };
    window.gpReset = function () {
      if (!confirm('Go back to the old text guide? Your pages will be removed.')) return;
      GPA = null;
      return rpc('set_guide_pages', { p_json: '' }, 'The old text guide is active again');
    };

    /* ---------- 3) Terms & Conditions editor ---------- */
    function termsCard() {
      var d = window.CE_TERMS || { en: '', ur: '' };
      var en = val('terms_text') || d.en, ur = val('terms_text_ur') || d.ur;
      return '<div class="card" id="ce-terms-ed">' +
        '<label style="margin-top:0">Terms &amp; Conditions shown on the login screen (English)</label>' +
        '<textarea id="tm_en" rows="14" style="width:100%;min-height:260px">' + A(en) + '</textarea>' +
        '<div class="hlp mute" style="margin:6px 0">A line starting with # is a heading, a line starting with - is a bullet. This text is already live; change it freely.</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap">' + B('ok', 'Save', "tmSave('en')") + B('o', 'Reset to default', "tmReset('en')") + '</div>' +
        '<label style="margin-top:16px">Terms &amp; Conditions for users who choose Urdu (optional)</label>' +
        '<textarea id="tm_ur" dir="rtl" rows="14" style="width:100%;min-height:260px;text-align:right">' + A(ur) + '</textarea>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">' + B('ok', 'Save', "tmSave('ur')") + B('o', 'Reset to default', "tmReset('ur')") + '</div></div>';
    }
    window.tmSave = function (l) {
      var t = ($x(l === 'ur' ? 'tm_ur' : 'tm_en').value || '').trim();
      return rpc('set_terms', { p_lang: l, p_text: t }, 'Saved');
    };
    window.tmReset = function (l) {
      if (!confirm('Reset to the default text?')) return;
      return rpc('set_terms', { p_lang: l, p_text: '' }, 'Default text restored');
    };

    /* ---------- put everything into the Settings page ---------- */
    function mount() {
      var sh = $x('s_sh');
      if (sh && !$x('ce-contact')) {
        var c = sh.closest('.card');
        if (c) c.insertAdjacentHTML('afterend', contactCard());
      }
      var gm = $x('gmode');
      if (gm) {
        var gc = gm.closest('.card');
        if (gc && !$x('ce-gp')) {
          gc.insertAdjacentHTML('beforebegin', pagesCard());
          if (!$x('ce-terms-ed')) $x('ce-gp').insertAdjacentHTML('afterend', termsCard());
        }
        /* purane guide ke teen card ab zaroorat nahi: naya manager un ki jagah leta hai */
        ['g_en', 'g_ur', 'gmode'].forEach(function (id) {
          var el = $x(id), cd = el && el.closest('.card');
          if (cd && cd.style.display !== 'none') cd.style.display = 'none';
        });
      }
    }
    var raf = 0;
    new MutationObserver(function () {
      if (raf) return;
      raf = requestAnimationFrame(function () { raf = 0; try { mount(); } catch (e) { } });
    }).observe(document.body, { childList: true, subtree: true });
  } catch (e) { try { console.warn('admin-extra', e); } catch (x) { } }
})();

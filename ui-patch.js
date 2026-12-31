/* ===== ui-patch.js ===== */
/* CrownEarn - UI patch (extra file, app.js is NOT changed)
   1) The Settings (gear) button no longer disappears and comes back when you change pages
   2) Language button moved from the top row into Settings
   3) Settings sheet redesigned with nicer icons
   4) Lucky Draw: slot-machine icon replaced with a ticket
   Everything is wrapped in try/catch: if something fails, the site keeps working as before. */
(function () {
  try {
    var $ = function (id) { return document.getElementById(id); };
    var isUr = function () { try { return localStorage.getItem('lang') === 'ur'; } catch (e) { return false; } };
    var escH = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

    /* ---------- styles ---------- */
    var css = '' +
      '#lt button[onclick*="Lang.toggle"]{display:none!important}' + /* language button now lives in Settings */
      '.ce-set{display:flex;flex-direction:column;gap:10px;margin-top:14px}' +
      '.ce-row{all:unset;box-sizing:border-box;width:100%;display:flex;align-items:center;gap:12px;padding:12px;border-radius:16px;cursor:pointer;color:inherit;background:rgba(127,127,170,.13);border:1px solid rgba(127,127,170,.18);-webkit-tap-highlight-color:transparent;transition:transform .12s,background .12s}' +
      '.ce-row:active{transform:scale(.98);background:rgba(127,127,170,.22)}' +
      '.ce-ic{flex:none;width:42px;height:42px;border-radius:13px;display:grid;place-items:center;color:#fff;background:linear-gradient(135deg,var(--c1),var(--c2));box-shadow:0 6px 14px rgba(0,0,0,.18)}' +
      '.ce-ic svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' +
      '.ce-tx{flex:1;min-width:0;display:block}' +
      '.ce-tx b{display:block;font-size:15px;font-weight:700}' +
      '.ce-tx small{display:block;font-size:12px;opacity:.7;margin-top:2px}' +
      '.ce-ch{flex:none;font-size:22px;opacity:.5;line-height:1}' +
      '[dir=rtl] .ce-ch{transform:scaleX(-1)}' +
      '.ce-row.ce-danger .ce-tx b{color:#ff6b6b}' +
      /* customer service: purana hamesha-chalne wala hara nuqta band; sirf unread par nishan */
      '#fab .dot-live{display:none!important}' +
      '#fbd{min-width:12px;height:12px;padding:0!important;border:2px solid #fff;box-sizing:content-box}' +
      /* WhatsApp / Email buttons */
      '.ce-ct{display:flex;flex-direction:column;gap:8px}' +
      '.ce-ct.ce-ct-top{flex-direction:row;margin:10px 0 4px}' +
      '.ce-cbtn{flex:1;display:flex;align-items:center;justify-content:center;gap:10px;padding:13px 16px;border-radius:999px;font-weight:800;font-size:14.5px;text-decoration:none;color:#fff;box-shadow:0 6px 16px rgba(0,0,0,.22);-webkit-tap-highlight-color:transparent}' +
      '.ce-cbtn:active{transform:scale(.97)}' +
      '.ce-cbtn svg{flex:none;width:22px;height:22px;fill:currentColor}' +
      '.ce-ct-top .ce-cbtn{padding:10px 12px;font-size:13px;gap:7px}' +
      '.ce-cs{background:linear-gradient(135deg,#f5c542,#d4a017);color:#3b2a00;border:0;font-family:inherit;cursor:pointer;width:100%}' +
      '.ce-wa{background:linear-gradient(135deg,#25d366,#128c7e)}' +
      '.ce-em{background:linear-gradient(135deg,#3b82f6,#6366f1)}' +
      /* login screen: terms line */
      '.ce-terms{margin-top:12px;font-size:12.5px;opacity:.85;text-align:center;line-height:1.6}' +
      'html body #app .ce-terms label.ce-agree{display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:center!important;gap:12px!important;cursor:pointer;font-weight:600;margin:6px 0 14px;text-align:start}.ce-agree span{flex:0 1 auto;min-width:0;line-height:1.4;font-size:15px}'+
      'html body #app .ce-agree input{-webkit-appearance:none!important;appearance:none!important;display:block!important;width:26px!important;height:26px!important;min-width:26px!important;padding:0!important;margin:0!important;flex:none!important;border-radius:9px!important;border:2px solid #9aa8cf!important;background:#fff!important;box-shadow:none!important;cursor:pointer;position:relative;transition:background .15s,border-color .15s,transform .1s}'+
      'html body #app .ce-agree input:active{transform:scale(.92)}html body #app .ce-agree input:checked{background:linear-gradient(135deg,#3b6cff,#7b5cff)!important;border-color:transparent!important;box-shadow:0 6px 14px -6px #3b6cff!important}html body #app .ce-agree input:checked:after{content:"";position:absolute;left:50%;top:46%;width:7px;height:13px;border:solid #fff;border-width:0 3px 3px 0;transform:translate(-50%,-55%) rotate(45deg)}.ce-agree input:focus-visible{outline:3px solid rgba(91,141,255,.45);outline-offset:2px}' +
      '.ce-terms a{color:var(--pri,#6a4cf5);font-weight:700;text-decoration:underline}' +
      '.ce-tbody{max-height:62vh;overflow:auto;text-align:start;margin-top:10px}';
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);

    /* ---------- 1) gear button: put it back immediately, before the screen is painted ---------- */
    new MutationObserver(function () {
      try {
        if ($('lt') && !$('acctb') && window.CE && typeof CE.mountAcct === 'function') CE.mountAcct();
      } catch (e) { }
    }).observe(document.body, { childList: true, subtree: true });

    /* ---------- 2+3) Settings sheet ---------- */
    var I = {
      globe: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.6 2.7 3.9 5.7 3.9 9s-1.3 6.3-3.9 9c-2.6-2.7-3.9-5.7-3.9-9S9.4 5.7 12 3z"/></svg>',
      info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><circle cx="12" cy="7.8" r="1" fill="currentColor"/></svg>',
      lock: '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1" fill="currentColor"/></svg>',
      bell: '<svg viewBox="0 0 24 24"><path d="M6 9a6 6 0 0 1 12 0c0 6 2 7.5 2 7.5H4S6 15 6 9z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>',
      tune: '<svg viewBox="0 0 24 24"><path d="M4 7h9"/><path d="M17 7h3"/><circle cx="15" cy="7" r="2"/><path d="M4 17h3"/><path d="M11 17h9"/><circle cx="9" cy="17" r="2"/></svg>',
      shield: '<svg viewBox="0 0 24 24"><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/></svg>',
      down: '<svg viewBox="0 0 24 24"><path d="M12 4v11"/><path d="M7.5 11 12 15.5 16.5 11"/><path d="M5 20h14"/></svg>',
      out: '<svg viewBox="0 0 24 24"><path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4"/><path d="M15 8l4 4-4 4"/><path d="M19 12H9"/></svg>'
    };
    function row(icon, c1, c2, title, sub, onclick, extra) {
      return '<button class="ce-row' + (extra ? ' ' + extra : '') + '" style="--c1:' + c1 + ';--c2:' + c2 + '" onclick="' + onclick + '">' +
        '<span class="ce-ic">' + icon + '</span>' +
        '<span class="ce-tx"><b>' + title + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '</span>' +
        '<span class="ce-ch">›</span></button>';
    }
    function openSettings() {
      var u = isUr();
      var who = '';
      try {
        who = escH((typeof P !== 'undefined' && P && P.name) || '') + ((typeof U !== 'undefined' && U && U.email) ? ' \u00b7 ' + escH(U.email) : '');
      } catch (e) { }
      var h = '<div class="ce-set">' +
        row(I.globe, '#3b82f6', '#22d3ee', u ? 'زبان' : 'Language', (window.CE_LANGNAME?CE_LANGNAME():(u ? 'اردو' : 'English')), "Lang.toggle()", "ce-lang") +
        row(I.info, '#10b981', '#34d399', u ? 'شرائط، رازداری اور رہنمائی' : 'Terms, privacy and help', u ? 'شرائط، پالیسی، استعمال کا طریقہ' : 'Terms, policy, how to use', "closeW();CE_infoHub()") +
        row(I.bell, '#f59e0b', '#fbbf24', u ? 'فون الرٹ' : 'Phone alerts', u ? 'الرٹ آن یا بند کریں' : 'Turn alerts on or off', "closeW();window.ceAlertsSheet?ceAlertsSheet():(window.Notify&&Notify.open())") +
        ((window.CE && CE.bip) ? row(I.down, '#12994a', '#2fd08a', u ? 'ایپ انسٹال کریں' : 'Install app', u ? 'ہوم اسکرین پر لگائیں' : 'Add to your home screen', "closeW();CE.install()") : '') +
        row(I.lock, '#7c4dff', '#c77dff', u ? 'پاس ورڈ بدلیں' : 'Change password', '', "closeW();openChangePw()") +
        row(I.out, '#f59e0b', '#fbbf24', u ? 'ہر ڈیوائس سے لاگ آؤٹ' : 'Log out from all devices', u ? 'فون اور براؤزر سب سے' : 'Every phone and browser', "closeW();logoutAll()") +
        row(I.out, '#e11d48', '#fb7185', u ? 'لاگ آؤٹ' : 'Log out', '', "closeW();logout()", 'ce-danger') +
        '</div><div style="text-align:center;font-size:11px;opacity:.55;margin-top:12px">CrownEarn</div>';
      sheet(u ? 'سیٹنگز' : 'Settings', who, h, '', '');
    }
    function install() { window.openAcct = openSettings; }
    install();
    /* agar app.js ne baad mein purana wala wapas rakh diya to dobara laga dete hain */
    setTimeout(install, 1000); setTimeout(install, 3000); setTimeout(install, 8000);

    /* ---------- 5) customer service: WhatsApp + Email buttons (set by admin) ---------- */
    var WA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>';
    var MAIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1.6 2L12 12.6 19.4 7H4.6zM4 8.6V17h16V8.6l-8 6-8-6z"/></svg>';
    var CT = { t: 0, wa: '', em: '' };
    function loadContacts() {
      if (Date.now() - CT.t < 300000 || typeof sb === 'undefined') return Promise.resolve();
      return Promise.resolve(sb.from('settings').select('key,text_value').in('key', ['support_whatsapp', 'support_email']))
        .then(function (r) {
          var m = {};
          ((r && r.data) || []).forEach(function (x) { m[x.key] = (x.text_value || '').trim(); });
          if (r && r.error) return;
          var logged = (typeof U !== 'undefined' && U);
          CT = { t: logged ? Date.now() : 0, wa: m.support_whatsapp || '', em: m.support_email || '' };
        }).catch(function () { });
    }
    function waLink(v) {
      v = (v || '').trim();
      if (!v) return '';
      if (/^https:\/\/(wa\.me|api\.whatsapp\.com|chat\.whatsapp\.com)\//i.test(v)) return v;
      var d = v.replace(/[^0-9]/g, '');
      return d.length >= 7 ? 'https://wa.me/' + d : '';
    }
    function mailLink(v) {
      v = (v || '').trim();
      return /^[^@\s<>"']+@[^@\s<>"']+\.[^@\s<>"']+$/.test(v) ? 'mailto:' + v : '';
    }
    function contactHtml() {
      var u = isUr(), w = waLink(CT.wa), e = mailLink(CT.em), h = '';
      if (w) h += '<a class="ce-cbtn ce-wa" href="' + escH(w) + '" target="_blank" rel="noopener">' + WA + '<span>' + (u ? 'واٹس ایپ پر رابطہ کریں' : 'Contact on WhatsApp') + '</span></a>';
      if (e) h += '<a class="ce-cbtn ce-em" href="' + escH(e) + '">' + MAIL + '<span>' + (u ? 'ای میل پر رابطہ کریں' : 'Contact by Email') + '</span></a>';
      return h;
    }
    function mountContacts() {
      if (!$('gdp') && !$('hp')) return;
      var _run = function () {
        var html = contactHtml();
        if (!html) return;
        var g = $('gdp');
        if (g && !g.querySelector('.ce-ct')) {
          var b = g.querySelector('button[onclick*="_openHelpChat"]');
          if (b && b.parentNode) {
            var p = b.parentNode, d = document.createElement('div');
            p.style.display = 'flex'; p.style.flexDirection = 'column'; p.style.gap = '8px';
            d.className = 'ce-ct'; d.innerHTML = html;
            p.appendChild(d);
          }
        }
        var h = null;
        if (h && !h.querySelector('.ce-ct')) {
          var row = h.querySelector('.sh > .row');
          if (row) {
            var d2 = document.createElement('div');
            d2.className = 'ce-ct ce-ct-top'; d2.innerHTML = html;
            row.insertAdjacentElement('afterend', d2);
          }
        }
      };
      /* cached: buttons are added in the same frame as the sheet; otherwise wait for the data */
      if (CT.t) { _run(); loadContacts(); } else loadContacts().then(_run);
    }
    /* load the contact buttons early so Customer Service opens complete */
    [0, 1500, 4000, 9000, 20000].forEach(function (ms) { setTimeout(function () { try { loadContacts(); } catch (e) { } }, ms); });
    setInterval(function () { try { loadContacts(); } catch (e) { } }, 240000);
    helpGate = function (run) {
      if (CT.t) return run();
      return Promise.race([loadContacts(), new Promise(function (r) { setTimeout(r, 1200); })]).then(run);
    };
    new MutationObserver(function () {
      try { mountContacts(); } catch (e) { }
    }).observe(document.body, { childList: true, subtree: true });

    /* ---------- 6) guide pages after login/register: admin controls them (edit, add, delete, pictures) ---------- */
    var GPG = { t: 0, v: undefined };
    function pagesGet() {
      if (GPG.v !== undefined) {
        if (Date.now() - GPG.t >= 60000 && !GPG.b) { GPG.b = 1; pagesFetch().then(function () { GPG.b = 0; }, function () { GPG.b = 0; }); }
        return Promise.resolve(GPG.v);
      }
      return pagesFetch();
    }
    function pagesFetch() {
      if (typeof sb === 'undefined') return Promise.resolve(null);
      return Promise.resolve(sb.from('settings').select('text_value').eq('key', 'guide_pages').maybeSingle())
        .then(function (r) {
          var v = null, tv = r && r.data && r.data.text_value;
          if (typeof tv === 'string' && tv.trim()) { try { var a = JSON.parse(tv); if (Array.isArray(a)) v = a; } catch (e) { } }
          GPG = { t: Date.now(), v: v };
          return v;
        }).catch(function () { return GPG.v === undefined ? null : GPG.v; });
    }
    function pgPick(p, ur) {
      var useUr = ur && (p.tu || p.bu);
      return { t: String((useUr ? (p.tu || p.t) : p.t) || '').trim(), b: String((useUr ? (p.bu || '') : (p.b || '')) || '').trim() };
    }
    function pgText(pages, ur) {
      return pages.map(function (p) { var x = pgPick(p, ur); return (x.t ? '# ' + x.t + '\n' : '') + x.b; })
        .filter(function (t) { return t.trim(); }).join('\n\n');
    }
    function pgImg(v) {
      v = String(v || '').trim();
      if (!v) return '';
      if (/^https:\/\/[^\s"'<>]+$/.test(v)) return v;
      if (/^[\w][\w.\/-]*$/.test(v) && typeof logoUrl === 'function') return logoUrl(v);
      return '';
    }
    function pgHtml(p) {
      var x = pgPick(p, isUr()), h = '', im = pgImg(p.img);
      if (im) h += '<div style="padding:5px;border-radius:20px;background:linear-gradient(145deg,var(--gold,#f3c969),rgba(243,201,105,.25));box-shadow:0 10px 26px rgba(0,0,0,.35);margin-bottom:12px"><img src="' + escH(im) + '" alt="" style="width:100%;max-height:260px;object-fit:cover;border-radius:15px;display:block;background:var(--card,#0c1530)" loading="lazy"></div>';
      var body = (x.t ? '# ' + x.t + '\n' : '') + x.b;
      if (body.trim() && typeof guideHtml === 'function') h += guideHtml(body);
      return h;
    }
    function installGuide() {
      if (window.__ceGuide) return;
      if (typeof guideGet !== 'function' || typeof guideSlides !== 'function') return;
      var og = guideGet, os = guideSlides;
      window.guideGet = async function () {
        var g = await og(), p = await pagesGet();
        if (!p || !p.length) {
          p = null;
          /* admin has not set pages: old text guide if he wrote one, otherwise the built-in guide */
          var hasOld = !!((g && (g.en || g.ur)) || (g && g.mode === 'image' && g.images && g.images.length));
          if (hasOld || !window.CE_GUIDE_DEF) return g;
          p = window.CE_GUIDE_DEF;
        }
        return Object.assign({}, g, { pages: p, mode: 'text', en: pgText(p, false), ur: pgText(p, true) });
      };
      window.guideSlides = function (g) {
        if (g && g.pages && g.pages.length) return g.pages.map(pgHtml).filter(function (h) { return h; });
        return os(g);
      };
      window.__ceGuide = 1;
    }
    installGuide(); setTimeout(installGuide, 500); setTimeout(installGuide, 2000); setTimeout(installGuide, 6000);

    /* ---------- 7) Terms & Conditions on the login screen ---------- */
    var TM = { t: 0, en: '', ur: '' };
    function termsGet() {
      if (Date.now() - TM.t < 60000 || typeof sb === 'undefined') return Promise.resolve();
      return Promise.resolve(sb.from('settings').select('key,text_value').in('key', ['terms_text', 'terms_text_ur']))
        .then(function (r) {
          var m = {};
          ((r && r.data) || []).forEach(function (x) { m[x.key] = (x.text_value || '').trim(); });
          TM = { t: Date.now(), en: m.terms_text || '', ur: m.terms_text_ur || '' };
        }).catch(function () { });
    }
    window.CE_openTerms = function () {
      termsGet().then(function () {
        var u = isUr(), d = window.CE_TERMS || {};
        var txt = u ? (TM.ur || d.ur || TM.en || d.en || '') : (TM.en || d.en || '');
        if (!txt) return;
        var body = '<div class="ce-tbody gd">' + (typeof guideHtml === 'function' ? guideHtml(txt) : escH(txt)) + '</div>';
        if (typeof sheet === 'function') sheet(u ? 'شرائط و ضوابط' : 'Terms & Conditions', '', body, u ? 'بند کریں' : 'Close', 'closeW()');
      });
    };
    function mountTerms() {
      var pr = $('proof');
      if (!pr || document.querySelector('.ce-terms')) return;
      var u = isUr(), signup = (typeof mode !== 'undefined' && mode === 'signup');
      var line = u
        ? (signup ? 'اکاؤنٹ بنانے کا مطلب ہے کہ آپ ہماری ' : 'لاگ اِن کرنے کا مطلب ہے کہ آپ ہماری ') + '<a href="#" onclick="CE_openTerms();return false">شرائط و ضوابط</a> سے متفق ہیں۔'
        : (signup ? 'By creating an account you agree to our ' : 'By logging in you agree to our ') + '<a href="#" onclick="CE_openTerms();return false">Terms &amp; Conditions</a>.';
      var d = document.createElement('div');
      d.className = 'ce-terms';
      if (signup) {
        d.innerHTML = '<label class="ce-agree"><input type="checkbox" id="ce_agree"><span>' + (u
          ? 'میں <a href="#" onclick="CE_openTerms();return false">شرائط و ضوابط</a> سے متفق ہوں'
          : 'I agree to the <a href="#" onclick="CE_openTerms();return false">Terms &amp; Conditions</a>') + '</span></label>';
      } else d.innerHTML = line;
      var cb = signup ? document.querySelector('#app button.g.w') : null;
      if (cb && cb.parentNode) cb.parentNode.insertBefore(d, cb); else pr.parentNode.insertBefore(d, pr);
    }
    var traf = 0;
    new MutationObserver(function () {
      if (traf) return;
      traf = requestAnimationFrame(function () { traf = 0; try { mountTerms(); } catch (e) { } });
    }).observe(document.body, { childList: true, subtree: true });

    /* ---------- 4) lucky draw icon: slot machine -> ticket ---------- */
    function swapIcon(root) {
      try {
        var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n, hit = [];
        while ((n = w.nextNode())) if (n.nodeValue.indexOf('\uD83C\uDFB0') !== -1) hit.push(n);
        hit.forEach(function (t) { t.nodeValue = t.nodeValue.split('\uD83C\uDFB0').join('\uD83C\uDF9F\uFE0F'); });
      } catch (e) { }
    }
    new MutationObserver(function (list) {
      try {
        list.forEach(function (m) {
          m.addedNodes.forEach(function (nd) { if (nd.nodeType === 1) swapIcon(nd); });
        });
      } catch (e) { }
    }).observe(document.body, { childList: true, subtree: true });
    swapIcon(document.body);
  } catch (e) { try { console.warn('ui-patch', e); } catch (x) { } }
})();
/* Close (X) button in the corner of every bottom sheet */
(function(){
  function addX(sh){
    if(!sh||sh.querySelector(':scope>.xcl')||sh.querySelector('button[aria-label="Close"]'))return;
    var ov=sh.closest('.ov');if(!ov)return;
    if(sh.classList.contains('hpfull')||ov.id==='hp'||sh.querySelector(':scope>.hphd2'))return;
    var b=document.createElement('button');b.type='button';b.className='xcl';b.setAttribute('aria-label','Close');b.textContent='\u2715';
    b.onclick=function(e){e.stopPropagation();if(ov.parentNode&&ov.parentNode.id==='sheet'&&typeof closeW==='function')closeW();else if(ov.id==='hp'&&typeof closeHelp==='function')closeHelp();else if(ov.onclick||ov.getAttribute('onclick'))ov.click();else ov.remove()};
    sh.insertBefore(b,sh.firstChild);
  }
  function scan(){document.querySelectorAll('.ov>.sh').forEach(addX)}
  try{new MutationObserver(scan).observe(document.body,{childList:true,subtree:true})}catch(e){}
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){var x=document.querySelector('.ov>.sh>.xcl');if(x)x.click()}});
  scan();
})();
;

;(function(){/* ripple on every button press so it is clear the tap was received */
 document.addEventListener('pointerdown',function(e){try{var b=e.target.closest&&e.target.closest('button,.ce-row,a.b,a.bt');if(!b||b.disabled||b.tagName==='INPUT')return;var r=b.getBoundingClientRect(),d=Math.max(r.width,r.height)*.9,s=document.createElement('span');s.className='ce-rip';s.style.cssText='width:'+d+'px;height:'+d+'px;left:'+(e.clientX-r.left-d/2)+'px;top:'+(e.clientY-r.top-d/2)+'px';var cs=getComputedStyle(b);if(cs.position==='static')b.style.position='relative';b.appendChild(s);setTimeout(function(){s.remove()},600)}catch(x){}},{passive:true})})();

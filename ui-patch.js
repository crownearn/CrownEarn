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
      '.ce-row.ce-danger .ce-tx b{color:#ff6b6b}';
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
      lock: '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1" fill="currentColor"/></svg>',
      bell: '<svg viewBox="0 0 24 24"><path d="M6 9a6 6 0 0 1 12 0c0 6 2 7.5 2 7.5H4S6 15 6 9z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>',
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
        row(I.globe, '#3b82f6', '#22d3ee', u ? 'زبان' : 'Language', u ? 'Switch to English' : 'اردو میں تبدیل کریں', "Lang.toggle()") +
        row(I.lock, '#7c4dff', '#c77dff', u ? 'پاس ورڈ بدلیں' : 'Change password', '', "closeW();openChangePw()") +
        row(I.bell, '#f59e0b', '#fbbf24', u ? 'فون الرٹ' : 'Phone alerts', u ? 'الرٹ آن یا بند کریں' : 'Turn alerts on or off', "closeW();window.Notify&&Notify.open()") +
        ((window.CE && CE.bip) ? row(I.down, '#12994a', '#2fd08a', u ? 'ایپ انسٹال کریں' : 'Install app', u ? 'ہوم اسکرین پر لگائیں' : 'Add to your home screen', "closeW();CE.install()") : '') +
        row(I.out, '#e11d48', '#fb7185', u ? 'لاگ آؤٹ' : 'Log out', '', "closeW();logout()", 'ce-danger') +
        '</div>';
      sheet(u ? 'سیٹنگز' : 'Settings', who, h, u ? 'بند کریں' : 'Close', 'closeW()');
    }
    function install() { window.openAcct = openSettings; }
    install();
    /* agar app.js ne baad mein purana wala wapas rakh diya to dobara laga dete hain */
    setTimeout(install, 1000); setTimeout(install, 3000); setTimeout(install, 8000);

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

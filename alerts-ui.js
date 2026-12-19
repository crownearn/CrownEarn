/* ===== alerts-ui.js ===== */
/* CrownEarn - phone alerts UI
   1) Pretty "Turn on alerts" card, permanently inside the bell (notifications) panel
   2) Top banner after every app open / login / sign-up: install app + turn on alerts
   3) Coin sound + "+points" pop when points are added while the app is open
   Extra file only: everything is wrapped in try/catch, so if anything fails the site keeps working. */
(function () {
  try {
    var $ = function (id) { return document.getElementById(id); };
    var lg = function () { try { return localStorage.getItem('lang') === 'ur' ? 'ur' : 'en'; } catch (e) { return 'en'; } };

    var TXT = {
      en: {
        ttl: 'Phone alerts',
        sub: 'Get payments, approvals and offers even when the app is closed.',
        on: 'Turn on alerts', off: 'Turn off', is: 'Alerts are on',
        isSub: 'You will get alerts even when the app is closed.',
        no: 'Alerts are blocked. Allow notifications for this app in your phone settings.',
        ios: 'On iPhone: tap Share, then "Add to Home Screen". Open the app from there and turn on alerts.',
        na: 'Phone alerts are not supported in this browser.',
        inst: 'Install app', instSub: 'Add CrownEarn to your home screen.',
        pts: 'points added'
      },
      ur: {
        ttl: 'فون الرٹ',
        sub: 'ایپ بند ہونے پر بھی ادائیگی، منظوری اور آفرز کے الرٹ ملیں۔',
        on: 'الرٹ آن کریں', off: 'بند کریں', is: 'الرٹ آن ہیں',
        isSub: 'ایپ بند ہونے پر بھی آپ کو الرٹ ملیں گے۔',
        no: 'الرٹ بلاک ہیں۔ اپنے فون کی سیٹنگز میں اس ایپ کے نوٹیفکیشن کی اجازت دیں۔',
        ios: 'آئی فون پر: Share دبائیں، پھر "Add to Home Screen" چنیں۔ ایپ وہاں سے کھولیں اور الرٹ آن کریں۔',
        na: 'اس براؤزر میں فون الرٹ ممکن نہیں۔',
        inst: 'ایپ انسٹال کریں', instSub: 'CrownEarn کو اپنی ہوم اسکرین پر لگائیں۔',
        pts: 'پوائنٹس شامل ہوئے'
      }
    };

    /* ---------- styles ---------- */
    var css = '' +
      '#ib{display:none!important}' + /* purana install banner chhupa dete hain, nayi banner mein install bhi hai */
      '.ca-card{margin:10px 0;padding:14px;border-radius:18px;color:#fff;background:linear-gradient(135deg,#6a4cf5,#9b5cff 60%,#c77dff);box-shadow:0 8px 22px rgba(106,76,245,.35)}' +
      '.ca-card.ca-green{background:linear-gradient(135deg,#12994a,#2fd08a);box-shadow:0 8px 22px rgba(18,153,74,.3)}' +
      '.ca-card.ca-grey{background:#8a87a3;box-shadow:none}' +
      '.ca-row{display:flex;align-items:center;gap:12px}' +
      '.ca-bell{flex:none;width:46px;height:46px;border-radius:50%;background:rgba(255,255,255,.22);display:grid;place-items:center;font-size:24px;transform-origin:50% 12%;animation:ca-ring 2.6s ease-in-out infinite}' +
      '@keyframes ca-ring{0%,60%,100%{transform:rotate(0)}64%{transform:rotate(14deg)}68%{transform:rotate(-12deg)}72%{transform:rotate(9deg)}76%{transform:rotate(-6deg)}80%{transform:rotate(0)}}' +
      '.ca-t{flex:1;min-width:0}.ca-t b{display:block;font-size:15px}.ca-t span{display:block;font-size:12.5px;opacity:.93;line-height:1.4;margin-top:2px}' +
      '.ca-btns{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}' +
      '.ca-btn{flex:1;min-width:120px;border:0;border-radius:999px;padding:11px 18px;font:inherit;font-weight:800;background:#fff;color:#5a3de0;box-shadow:0 4px 12px rgba(0,0,0,.18);cursor:pointer}' +
      '.ca-btn:active{transform:scale(.96)}.ca-btn[disabled]{opacity:.6}' +
      '.ca-btn.ghost{background:rgba(255,255,255,.2);color:#fff;box-shadow:none;flex:none;min-width:0;padding:8px 14px;font-weight:700}' +
      '#ca-top{position:fixed;left:10px;right:10px;top:calc(env(safe-area-inset-top,0px) + 10px);z-index:45;max-width:520px;margin:0 auto;animation:ca-in .35s ease}' +
      '#ca-top .ca-card{margin:0;position:relative}' +
      '#ca-x{position:absolute;top:6px;right:8px;border:0;background:rgba(255,255,255,.2);color:#fff;width:26px;height:26px;border-radius:50%;font-size:14px;line-height:1;cursor:pointer}' +
      '[dir=rtl] #ca-x{right:auto;left:8px}' +
      '@keyframes ca-in{from{opacity:0;transform:translateY(-14px)}to{opacity:1;transform:none}}' +
      '.ca-pop{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:70;padding:12px 20px;border-radius:999px;font-weight:800;font-size:16px;color:#4a3400;background:linear-gradient(135deg,#ffd86b,#ffb300);box-shadow:0 10px 26px rgba(255,179,0,.5);animation:ca-pop 2.6s ease forwards;pointer-events:none;white-space:nowrap}' +
      '@keyframes ca-pop{0%{opacity:0;transform:translate(-50%,24px) scale(.8)}12%{opacity:1;transform:translate(-50%,0) scale(1.08)}22%{transform:translate(-50%,0) scale(1)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-30px)}}' +
      '@media (prefers-reduced-motion:reduce){.ca-bell,#ca-top,.ca-pop{animation:none}}';
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);

    /* ---------- helpers ---------- */
    var sup = function () { return 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window; };
    var standalone = function () { try { return matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; } catch (e) { return false; } };
    var isIos = function () { return /iphone|ipad|ipod/i.test(navigator.userAgent); };
    var appReady = function () { return typeof P !== 'undefined' && P && typeof sb !== 'undefined'; };
    var canInstall = function () { return !standalone() && typeof dip !== 'undefined' && !!dip; };

    function regReady() {
      return Promise.race([
        navigator.serviceWorker.ready,
        new Promise(function (_, rej) { setTimeout(rej, 4000); })
      ]);
    }
    function alertState() {
      if (!sup()) return Promise.resolve({ sup: false });
      if (Notification.permission === 'denied') return Promise.resolve({ sup: true, denied: true });
      return regReady().then(function (r) { return r.pushManager.getSubscription(); })
        .then(function (s) { return { sup: true, on: !!s && Notification.permission === 'granted' }; })
        .catch(function () { return { sup: true, on: false }; });
    }
    function mk(html, cls, id) {
      var d = document.createElement('div');
      if (cls) d.className = cls;
      if (id) d.id = id;
      d.innerHTML = html;
      return d;
    }
    function bellHtml(icon) { return '<div class="ca-bell">' + icon + '</div>'; }

    /* ---------- card inside the bell panel (always there) ---------- */
    function drawCard() {
      var box = $('ca-card');
      if (!box) return;
      var t = TXT[lg()];
      alertState().then(function (s) {
        if (!$('ca-card')) return;
        var h, cls = 'ca-card';
        if (!s.sup) {
          if (isIos() && !standalone()) { h = '<div class="ca-row">' + bellHtml('📲') + '<div class="ca-t" dir="auto"><b>' + t.ttl + '</b><span>' + t.ios + '</span></div></div>'; }
          else { cls += ' ca-grey'; h = '<div class="ca-row">' + bellHtml('🔕') + '<div class="ca-t" dir="auto"><b>' + t.ttl + '</b><span>' + t.na + '</span></div></div>'; }
        } else if (s.denied) {
          cls += ' ca-grey';
          h = '<div class="ca-row">' + bellHtml('🔕') + '<div class="ca-t" dir="auto"><b>' + t.ttl + '</b><span>' + t.no + '</span></div></div>';
        } else if (s.on) {
          cls += ' ca-green';
          h = '<div class="ca-row">' + bellHtml('✅') + '<div class="ca-t" dir="auto"><b>' + t.is + '</b><span>' + t.isSub + '</span></div><button class="ca-btn ghost" id="ca-off">' + t.off + '</button></div>';
        } else {
          h = '<div class="ca-row">' + bellHtml('🔔') + '<div class="ca-t" dir="auto"><b>' + t.ttl + '</b><span>' + t.sub + '</span></div></div>' +
              '<div class="ca-btns"><button class="ca-btn" id="ca-on">🔔 ' + t.on + '</button></div>';
        }
        box.className = cls;
        box.innerHTML = h;
        var bOn = $('ca-on'), bOff = $('ca-off');
        if (bOn) bOn.onclick = function () { turnOn(bOn, drawCard); };
        if (bOff) bOff.onclick = function () { turnOff(bOff, drawCard); };
      });
    }
    function turnOn(btn, done) {
      btn.disabled = true;
      var p;
      try { p = window.Alerts && Alerts.on ? Alerts.on() : null; } catch (e) { p = null; }
      Promise.resolve(p).catch(function () { }).then(function () { btn.disabled = false; done(); hideTopIfDone(); });
    }
    function turnOff(btn, done) {
      btn.disabled = true;
      var p;
      try { p = window.Alerts && Alerts.off ? Alerts.off() : null; } catch (e) { p = null; }
      Promise.resolve(p).catch(function () { }).then(function () { btn.disabled = false; done(); });
    }

    var raf = 0;
    new MutationObserver(function () {
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        var sh = document.querySelector('#nl .sh');
        if (sh && sh.firstElementChild && !$('ca-card')) {
          var d = document.createElement('div');
          d.id = 'ca-card';
          sh.firstElementChild.insertAdjacentElement('afterend', d);
          drawCard();
        }
      });
    }).observe(document.body, { childList: true, subtree: true });

    /* ---------- top banner: install + alerts (every app open / login / sign-up) ---------- */
    var topEl = null, topTimer = 0;
    function hideTop() { if (topTimer) { clearTimeout(topTimer); topTimer = 0; } if (topEl) { topEl.remove(); topEl = null; } }
    function hideTopIfDone() { if (!topEl) return; alertState().then(function (s) { if (s.on || s.denied) hideTop(); }); }

    function showTop() {
      if (topEl || !appReady()) return;
      alertState().then(function (s) {
        if (topEl) return;
        var t = TXT[lg()];
        var needAlerts = s.sup && !s.on && !s.denied;
        var needInstall = canInstall();
        var iosHint = isIos() && !standalone() && !s.sup;
        if (!needAlerts && !needInstall && !iosHint) return;

        var title = needAlerts ? t.ttl : (needInstall ? t.inst : t.ttl);
        var sub = needAlerts ? t.sub : (needInstall ? t.instSub : t.ios);
        var btns = '';
        if (needAlerts) btns += '<button class="ca-btn" id="ca-t-on">🔔 ' + t.on + '</button>';
        if (needInstall) btns += '<button class="ca-btn' + (needAlerts ? ' ghost' : '') + '" id="ca-t-inst">📲 ' + t.inst + '</button>';
        var html = '<div class="ca-card"><button id="ca-x" aria-label="Close">✕</button>' +
          '<div class="ca-row">' + bellHtml(needAlerts ? '🔔' : '📲') + '<div class="ca-t" dir="auto"><b>' + title + '</b><span>' + sub + '</span></div></div>' +
          (btns ? '<div class="ca-btns">' + btns + '</div>' : '') + '</div>';
        topEl = mk(html, '', 'ca-top');
        document.body.appendChild(topEl);

        $('ca-x').onclick = hideTop;
        var bOn = $('ca-t-on'), bIn = $('ca-t-inst');
        if (bOn) bOn.onclick = function () { turnOn(bOn, function () { }); };
        if (bIn) bIn.onclick = function () {
          try { var e = dip; e.prompt(); Promise.resolve(e.userChoice).catch(function () { }).then(hideTop); } catch (x) { hideTop(); }
        };
        topTimer = setTimeout(hideTop, 25000); /* khud hat jata hai, tang nahi karta */
      });
    }
    addEventListener('appinstalled', hideTop);

    /* ---------- coin sound ---------- */
    var AC = null;
    function ctx() {
      var C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      if (!AC) AC = new C();
      if (AC.state === 'suspended') { try { AC.resume(); } catch (e) { } }
      return AC;
    }
    /* browser pehle touch ke baad hi awaaz allow karta hai */
    ['pointerdown', 'touchstart', 'keydown'].forEach(function (ev) {
      addEventListener(ev, function () { try { ctx(); } catch (e) { } }, { once: true, passive: true });
    });
    function coin() {
      try {
        var a = ctx();
        if (!a) return;
        var t0 = a.currentTime + 0.02;
        var note = function (f, s, d, type, v) {
          var o = a.createOscillator(), g = a.createGain();
          o.type = type; o.frequency.value = f;
          g.gain.setValueAtTime(0.0001, t0 + s);
          g.gain.exponentialRampToValueAtTime(v, t0 + s + 0.012);
          g.gain.exponentialRampToValueAtTime(0.0001, t0 + s + d);
          o.connect(g); g.connect(a.destination);
          o.start(t0 + s); o.stop(t0 + s + d + 0.05);
        };
        /* teen sikkon ki khanak (har ek pichhli se oonchi) phir chamak */
        [[0, 0], [0.14, 3], [0.28, 7]].forEach(function (x) {
          var k = Math.pow(2, x[1] / 12);
          note(988 * k, x[0], 0.10, 'square', 0.05);
          note(1319 * k, x[0] + 0.07, 0.40, 'triangle', 0.16);
          note(2637 * k, x[0] + 0.07, 0.30, 'sine', 0.05);
        });
        [2093, 2637, 3136, 4186].forEach(function (f, i) { note(f, 0.5 + i * 0.05, 0.25, 'sine', 0.04); });
        if (navigator.vibrate) navigator.vibrate([40, 30, 40]);
      } catch (e) { }
    }
    function coinPop(n) {
      var d = document.createElement('div');
      d.className = 'ca-pop';
      d.textContent = '🪙 +' + n + ' ' + TXT[lg()].pts;
      document.body.appendChild(d);
      setTimeout(function () { d.remove(); }, 2700);
    }

    /* points milte hi (notification aate hi) awaaz + pop */
    var listening = false;
    function listen() {
      if (listening || !appReady()) return;
      listening = true;
      try {
        sb.channel('coins' + Date.now()).on('postgres_changes',
          { event: 'INSERT', schema: 'public', table: 'notifications' },
          function (p) {
            var n = (p && p.new) || {}, d = n.data || {};
            if (n.kind === 'proof_ok' && +d.pts > 0) { coin(); coinPop(d.pts); }
          }).subscribe();
      } catch (e) { listening = false; }
    }

    /* ---------- when to show ---------- */
    var lastUser = null;
    setInterval(function () {
      try {
        if (!appReady()) { lastUser = null; return; }
        listen();
        if (lastUser !== P.id) { lastUser = P.id; setTimeout(showTop, 1200); }
      } catch (e) { }
    }, 1500);

    window.CEAlerts = { coin: coin, showTop: showTop, hideTop: hideTop };
  } catch (e) { try { console.warn('alerts-ui', e); } catch (x) { } }
})();
;

/* ===== sfx.js ===== */
/* CrownEarn sounds + vibration.
   Only a few special moments make a sound (success popup, daily bonus, lucky draw join,
   new notification, errors). Everything is synthesised with Web Audio, so there are no sound files.
   One switch (the speaker button at the top) turns sound and vibration on or off. */
(function () {
  if (window.SFX) return;
  var KEY = 'ce_sfx', on = true, ctx = null;
  on = true; /* sound is always on (device volume / silent mode decides) */
  var AC = window.AudioContext || window.webkitAudioContext;

  function ac() {
    if (!AC) return null;
    try {
      if (!ctx) ctx = new AC();
      if (ctx.state === 'suspended') ctx.resume();
    } catch (e) { return null; }
    return ctx;
  }

  var mst = null;
  function master(c) {
    if (mst && mst.c === c) return mst.n;
    var g = c.createGain(); g.gain.value = 2.1;
    var k = c.createDynamicsCompressor(); k.threshold.value = -14; k.ratio.value = 4; k.attack.value = 0.003; k.release.value = 0.2;
    g.connect(k); k.connect(c.destination); mst = { c: c, n: g }; return g;
  }
  /* one soft note: frequency, start offset, length, wave, loudness, optional glide-to frequency */
  function note(c, f, at, len, type, vol, to) {
    var t0 = c.currentTime + at, o = c.createOscillator(), g = c.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(f, t0);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t0 + len);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + len);
    o.connect(g); g.connect(master(c));
    o.start(t0); o.stop(t0 + len + 0.03);
  }

  var SND = {
    /* happy popup (request sent, task sent) */
    win: function (c) { [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) { note(c, f, i * 0.085, 0.32, 'triangle', 0.09); }); note(c, 1318.5, 0.36, 0.45, 'sine', 0.05); },
    /* coin ping (daily bonus) */
    coin: function (c) { note(c, 988, 0, 0.09, 'square', 0.035); note(c, 1319, 0.08, 0.38, 'square', 0.035); note(c, 1976, 0.08, 0.3, 'sine', 0.04); },
    /* lucky draw joined: sparkling rise */
    join: function (c) { [523.25, 659.25, 783.99, 1046.5, 1318.5, 1568].forEach(function (f, i) { note(c, f, i * 0.07, 0.28, 'triangle', 0.075); }); note(c, 2093, 0.46, 0.5, 'sine', 0.04); },
    /* small confirmation */
    success: function (c) { note(c, 659.25, 0, 0.14, 'triangle', 0.08); note(c, 987.77, 0.1, 0.26, 'triangle', 0.08); },
    /* new notification: two-note bell */
    notify: function (c) { note(c, 880, 0, 0.35, 'sine', 0.09); note(c, 1318.5, 0.14, 0.55, 'sine', 0.07); },
    /* something went wrong: soft low thud, not harsh */
    error: function (c) { note(c, 220, 0, 0.18, 'sine', 0.09, 150); note(c, 165, 0.14, 0.24, 'sine', 0.08, 110); }
  };

  var VIB = {
    win: [25, 40, 25, 40, 60], coin: [18, 30, 18], join: [20, 40, 20, 40, 20, 40, 70],
    success: [20, 40, 20], notify: [30, 60, 30], error: [70, 50, 70]
  };

  function play(name) {
    if (!on) return;
    try { if (navigator.vibrate && VIB[name]) navigator.vibrate(VIB[name]); } catch (e) {}
    try { var c = ac(); if (c && SND[name]) SND[name](c); } catch (e) {}
  }

  function label(b) { if (b) b.textContent = on ? '🔊' : '🔇'; }

  window.SFX = {
    play: play,
    isOn: function () { return on; },
    toggle: function () { return true; }
  };

  /* Browsers only allow sound after the first tap: prepare the audio engine on the first touch */
  var arm = function () { ac(); document.removeEventListener('pointerdown', arm, true); };
  document.addEventListener('pointerdown', arm, true);
})();
;

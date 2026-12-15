/* ============================================================
   NIGHT SHIFT — audio.js
   Tiny WebAudio synth: no audio files, no network. Sounds are
   short oscillator envelopes (found chime, wrong buzz, hint
   ping, level fanfare). Muted until the first user gesture.
   ============================================================ */
window.NS = window.NS || {};

NS.Audio = (function () {
  var ctx = null, enabled = true;

  function ensure() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function tone(freq, start, dur, type, vol) {
    if (!enabled || !ensure()) return;
    var t = ctx.currentTime + start;
    var osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(vol || 0.16, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(t); osc.stop(t + dur + 0.05);
  }

  return {
    get enabled() { return enabled; },
    toggle: function () { enabled = !enabled; if (enabled) tone(880, 0, 0.12, "sine", 0.12); return enabled; },
    unlock: function () { ensure(); },
    click: function () { tone(620, 0, 0.07, "triangle", 0.1); },
    found: function (combo) {
      var base = 660 + Math.min(combo, 8) * 55;
      tone(base, 0, 0.14, "sine", 0.18);
      tone(base * 1.335, 0.07, 0.18, "sine", 0.16);
      tone(base * 2, 0.14, 0.22, "triangle", 0.1);
    },
    wrong: function () { tone(160, 0, 0.22, "sawtooth", 0.1); tone(118, 0.05, 0.24, "sawtooth", 0.08); },
    hint: function () { tone(1175, 0, 0.16, "sine", 0.13); tone(1568, 0.1, 0.2, "sine", 0.11); },
    tick: function () { tone(980, 0, 0.05, "square", 0.05); },
    levelClear: function () {
      [523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * 0.11, 0.3, "triangle", 0.16); });
    },
    gameOver: function () {
      [392, 330, 262].forEach(function (f, i) { tone(f, i * 0.16, 0.32, "triangle", 0.14); });
    }
  };
})();

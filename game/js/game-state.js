/* ============================================================
   NIGHT SHIFT — game-state.js
   Game flow: start overlay -> 3 sets x 10 differences ->
   set-clear screens -> final score. Rules:
     find = 100 pts + 25 per combo step, wrong tap = -5s,
     hint (3 per set) = -10s, time bonus = 5 pts / second left.
   Either panel accepts clicks; hit radius is generous.
   ============================================================ */
window.NS = window.NS || {};

NS.Game = (function () {
  var $ = function (id) { return document.getElementById(id); };
  var els = {};
  var state = {
    screen: "start",          /* start | playing | paused | clear | final | over */
    level: 0,
    found: [],                /* difference ids found this set */
    foundLog: [],             /* labels, in find order */
    score: 0,
    combo: 0,
    bestCombo: 0,
    mistakes: 0,
    hintsLeft: 3,
    hintsUsed: 0,
    timeLeft: 0,
    hintId: null,
    hintUntil: 0,
    lastTickSecond: -1,
    levelScores: [],
    levelStartScore: 0, levelStartMistakes: 0,
    levelStartHints: 0, levelStartBestCombo: 0
  };
  var rafId = null, lastFrame = 0;

  function level() { return NS.LEVELS[state.level]; }
  function remaining() { return level().differences.length - state.found.length; }

  /* ---------- rendering ---------- */
  function draw(t) {
    NS.drawPanel(els.left, state.level, false, state.found,
      performance.now() < state.hintUntil ? state.hintId : null, t);
    NS.drawPanel(els.right, state.level, true, state.found,
      performance.now() < state.hintUntil ? state.hintId : null, t);
  }

  function fmtTime(s) {
    s = Math.max(0, Math.ceil(s));
    return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2);
  }

  function syncHud() {
    els.setTag.textContent = level().tag + " · " + level().name;
    els.remaining.textContent = remaining();
    els.score.textContent = state.score;
    els.combo.textContent = state.combo > 1 ? "COMBO ×" + state.combo : "";
    els.combo.classList.toggle("hot", state.combo >= 3);
    els.timer.textContent = fmtTime(state.timeLeft);
    els.timer.classList.toggle("low", state.timeLeft <= 20 && state.screen === "playing");
    var frac = Math.max(0, state.timeLeft / level().time);
    els.timeBar.style.width = (frac * 100) + "%";
    els.timeBar.classList.toggle("low", frac < 0.16);
    els.hintBtn.textContent = "💡 Hint (" + state.hintsLeft + ")";
    els.hintBtn.disabled = state.screen !== "playing" || state.hintsLeft <= 0;
    els.pauseBtn.textContent = state.screen === "paused" ? "▶ Resume" : "⏸ Pause";
    els.pauseBtn.disabled = state.screen !== "playing" && state.screen !== "paused";
    /* found log chips */
    var html = "";
    var lastId = state.found[state.found.length - 1];
    var popId = (lastId && state._popFor !== lastId) ? lastId : null;
    if (popId) state._popFor = popId;
    level().differences.forEach(function (d, i) {
      if (state.found.indexOf(d.id) >= 0) {
        html += '<span class="chip found' + (d.id === popId ? " new" : "") + '">✓ ' + d.label + "</span>";
      } else {
        html += '<span class="chip todo">' + (i + 1) + " · ?</span>";
      }
    });
    els.foundLog.innerHTML = html;
  }

  function showOverlay(html) {
    els.overlay.innerHTML = html;
    els.overlay.classList.add("show");
  }
  function hideOverlay() { els.overlay.classList.remove("show"); els.overlay.innerHTML = ""; }

  function flash(text, cls) {
    els.flash.textContent = text;
    els.flash.className = "flash show " + (cls || "");
    clearTimeout(flash._t);
    flash._t = setTimeout(function () { els.flash.className = "flash"; }, 1100);
  }

  /* ---------- flow ---------- */
  function startGame() {
    state.score = 0; state.bestCombo = 0; state.mistakes = 0;
    state.hintsUsed = 0; state.levelScores = [];
    state.level = -1;
    startLevel(0);
  }

  function startLevel(idx) {
    if (idx !== state.level) {
      state.levelStartScore = state.score;
      state.levelStartMistakes = state.mistakes;
      state.levelStartHints = state.hintsUsed;
      state.levelStartBestCombo = state.bestCombo;
    } else {
      /* restart / retry same set: roll back points & stats earned
         in the abandoned attempt so they cannot be farmed */
      state.score = state.levelStartScore;
      state.mistakes = state.levelStartMistakes;
      state.hintsUsed = state.levelStartHints;
      state.bestCombo = state.levelStartBestCombo;
    }
    state.levelScores.length = Math.min(state.levelScores.length, idx);
    state.level = idx;
    state.found = []; state.foundLog = [];
    state.combo = 0; state.hintsLeft = 3;
    state.timeLeft = level().time;
    state.hintId = null; state.hintUntil = 0;
    state.lastTickSecond = -1;
    state.screen = "playing";
    hideOverlay();
    syncHud();
    flash(level().tag + " — " + level().name, "info");
  }

  function levelClear() {
    var bonus = Math.ceil(state.timeLeft) * 5;
    state.score += bonus;
    state.levelScores.push({ name: level().name, bonus: bonus, timeLeft: Math.ceil(state.timeLeft) });
    NS.Audio.levelClear();
    if (state.level >= NS.LEVELS.length - 1) { finalScreen(); return; }
    state.screen = "clear";
    showOverlay(
      '<div class="card">' +
      "<h2>✓ " + level().name + " cleared!</h2>" +
      '<p class="big">All 10 differences found</p>' +
      "<p>Time bonus: <b>+" + bonus + "</b> (" + fmtTime(state.timeLeft) + " to spare)</p>" +
      "<p>Score so far: <b>" + state.score + "</b></p>" +
      '<button class="primary" id="nextBtn">Next set: ' + NS.LEVELS[state.level + 1].name + " →</button>" +
      "</div>");
    $("nextBtn").onclick = function () { NS.Audio.click(); startLevel(state.level + 1); };
    syncHud();
  }

  function timeUp() {
    state.screen = "over";
    NS.Audio.gameOver();
    showOverlay(
      '<div class="card">' +
      "<h2>⏰ Shift over!</h2>" +
      '<p class="big">' + remaining() + " difference" + (remaining() === 1 ? "" : "s") +
      " still hiding in " + level().name + "</p>" +
      "<p>Score: <b>" + state.score + "</b> · Best combo ×" + Math.max(1, state.bestCombo) + "</p>" +
      '<button class="primary" id="retryBtn">↻ Retry this set</button>' +
      '<button class="ghost" id="restartAllBtn">Restart night shift</button>' +
      "</div>");
    $("retryBtn").onclick = function () { NS.Audio.click(); startLevel(state.level); };
    $("restartAllBtn").onclick = function () { NS.Audio.click(); startGame(); };
    syncHud();
  }

  function finalScreen() {
    state.screen = "final";
    var rows = state.levelScores.map(function (r) {
      return "<tr><td>" + r.name + "</td><td>10 / 10</td><td>" +
        fmtTime(r.timeLeft) + " left</td><td>+" + r.bonus + "</td></tr>";
    }).join("");
    var grade = state.mistakes === 0 && state.hintsUsed === 0 ? "🏆 Flawless night shift!"
      : state.score >= 3600 ? "⭐ Star operator" : "🌙 Shift complete";
    showOverlay(
      '<div class="card">' +
      "<h2>" + grade + "</h2>" +
      '<p class="big">All ' + NS.TOTAL_DIFFERENCES + " differences found across 3 sets</p>" +
      '<table class="results"><tr><th>Set</th><th>Found</th><th>Time</th><th>Bonus</th></tr>' + rows + "</table>" +
      "<p>Final score: <b class=\"final-score\">" + state.score + "</b></p>" +
      "<p>Best combo ×" + Math.max(1, state.bestCombo) + " · Wrong taps " + state.mistakes +
      " · Hints used " + state.hintsUsed + "</p>" +
      '<button class="primary" id="againBtn">↻ Play again</button>' +
      "</div>");
    $("againBtn").onclick = function () { NS.Audio.click(); startGame(); };
    syncHud();
  }

  function startScreen() {
    state.screen = "start";
    state.level = 0; state.found = []; state.timeLeft = NS.LEVELS[0].time;
    showOverlay(
      '<div class="card start-card">' +
      '<div class="kicker">AGV WAREHOUSE · SPOT THE DIFFERENCE</div>' +
      "<h1>NIGHT SHIFT</h1>" +
      '<p class="big">The robots rearranged the warehouse again.<br>' +
      "Find <b>10 differences</b> in each of <b>3 sets</b> before the shift ends.</p>" +
      '<div class="rules">' +
      "<span>🖱 Click either picture</span><span>🔥 Combos score more</span>" +
      "<span>✖ Wrong tap −5s</span><span>💡 Hint −10s (3 per set)</span>" +
      "<span>⌨ H hint · R restart · P pause</span></div>" +
      '<button class="primary" id="startBtn">▶ Start the shift</button>' +
      "</div>");
    $("startBtn").onclick = function () { NS.Audio.unlock(); NS.Audio.click(); startGame(); };
    syncHud();
  }

  function togglePause() {
    if (state.screen === "playing") {
      state.screen = "paused";
      showOverlay('<div class="card"><h2>⏸ Paused</h2>' +
        "<p>The AGVs are holding position.</p>" +
        '<button class="primary" id="resumeBtn">▶ Resume</button></div>');
      $("resumeBtn").onclick = togglePause;
    } else if (state.screen === "paused") {
      state.screen = "playing";
      hideOverlay();
    }
    syncHud();
  }

  /* ---------- input ---------- */
  function useHint() {
    if (state.screen !== "playing" || state.hintsLeft <= 0) return;
    var unfound = level().differences.filter(function (d) {
      return state.found.indexOf(d.id) < 0;
    });
    if (!unfound.length) return;
    /* hint the hardest remaining first: detail > medium > obvious */
    var order = { detail: 0, medium: 1, obvious: 2 };
    unfound.sort(function (a, b) { return order[a.tier] - order[b.tier]; });
    state.hintsLeft--; state.hintsUsed++;
    state.combo = 0;
    state.timeLeft = Math.max(0, state.timeLeft - 10);
    state.hintId = unfound[0].id;
    state.hintUntil = performance.now() + 2200;
    NS.Audio.hint();
    flash("Hint −10s", "warn");
    syncHud();
    if (state.timeLeft <= 0) timeUp();
  }

  function onPanelClick(canvas, ev) {
    if (state.screen !== "playing" || remaining() === 0) return;
    NS.Audio.unlock();
    var rect = canvas.getBoundingClientRect();
    var x = (ev.clientX - rect.left) * NS.W / rect.width;
    var y = (ev.clientY - rect.top) * NS.H / rect.height;
    /* clicking an already-found ring is not a mistake */
    var onFound = level().differences.some(function (d) {
      return state.found.indexOf(d.id) >= 0 && Math.hypot(x - d.x, y - d.y) <= (d.hitR || d.r + 14);
    });
    if (onFound) return;
    var hit = null, best = 1e9;
    level().differences.forEach(function (d) {
      if (state.found.indexOf(d.id) >= 0) return;
      var dist = Math.hypot(x - d.x, y - d.y);
      if (dist <= (d.hitR || d.r + 14) && dist < best) { best = dist; hit = d; }
    });
    if (hit) {
      state.found.push(hit.id);
      state.foundLog.push(hit.label);
      state.combo++;
      state.bestCombo = Math.max(state.bestCombo, state.combo);
      var pts = 100 + (state.combo - 1) * 25;
      state.score += pts;
      if (state.hintId === hit.id) state.hintUntil = 0;
      NS.Audio.found(state.combo);
      flash("+" + pts + (state.combo > 1 ? "  COMBO ×" + state.combo : ""), "good");
      syncHud();
      if (remaining() === 0) setTimeout(function () {
        if (state.screen === "playing" && remaining() === 0) levelClear();
      }, 650);
    } else {
      state.combo = 0;
      state.mistakes++;
      state.timeLeft = Math.max(0, state.timeLeft - 5);
      NS.Audio.wrong();
      flash("✖ −5s", "bad");
      document.body.classList.remove("shake");
      void document.body.offsetWidth;
      document.body.classList.add("shake");
      syncHud();
      if (state.timeLeft <= 0) timeUp();
    }
  }

  /* ---------- main loop ---------- */
  function frame(t) {
    rafId = requestAnimationFrame(frame);
    var dt = Math.min(0.1, (t - lastFrame) / 1000 || 0);
    lastFrame = t;
    if (state.screen === "playing") {
      state.timeLeft -= dt;
      var sec = Math.ceil(state.timeLeft);
      if (sec !== state.lastTickSecond) {
        state.lastTickSecond = sec;
        if (sec <= 10 && sec > 0) NS.Audio.tick();
        syncHud();
      }
      if (state.timeLeft <= 0 && remaining() > 0) { state.timeLeft = 0; syncHud(); timeUp(); }
    }
    draw(t);
  }

  /* ---------- boot ---------- */
  function init() {
    ["left", "right", "setTag", "remaining", "score", "combo", "timer",
     "timeBar", "hintBtn", "pauseBtn", "restartBtn", "soundBtn",
     "foundLog", "overlay", "flash"].forEach(function (id) { els[id] = $(id); });
    els.left.addEventListener("click", function (e) { onPanelClick(els.left, e); });
    els.right.addEventListener("click", function (e) { onPanelClick(els.right, e); });
    els.hintBtn.onclick = useHint;
    els.pauseBtn.onclick = function () { NS.Audio.click(); togglePause(); };
    els.restartBtn.onclick = function () {
      NS.Audio.click();
      if (state.screen === "playing" || state.screen === "paused") startLevel(state.level);
      else startGame();
    };
    els.soundBtn.onclick = function () {
      var on = NS.Audio.toggle();
      els.soundBtn.textContent = on ? "🔊 Sound" : "🔇 Muted";
    };
    document.addEventListener("keydown", function (e) {
      var k = e.key.toLowerCase();
      if (k === "h") useHint();
      else if (k === "p") togglePause();
      else if (k === "r" && (state.screen === "playing" || state.screen === "paused")) startLevel(state.level);
      else if (k === "enter") {
        var btn = els.overlay.querySelector(".primary");
        if (btn) { e.preventDefault(); btn.click(); }
      }
    });
    /* keep focus off buttons so Enter/Space cannot re-trigger them mid-game */
    document.addEventListener("click", function (e) {
      if (e.target && e.target.tagName === "BUTTON") e.target.blur();
    });
    startScreen();
    rafId = requestAnimationFrame(frame);
  }

  return { init: init, state: state, startGame: startGame, startLevel: startLevel };
})();

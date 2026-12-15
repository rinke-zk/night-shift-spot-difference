/* ============================================================
   NIGHT SHIFT — renderer.js
   Flat-vector drawing primitives shared by every scene, plus
   the panel painter (scene + found markers + hint pulse).
   Both panels run the exact same code; the right panel passes
   alt=true, which applies the 10 answer-key changes and
   nothing else, so the pair is geometrically identical.
   ============================================================ */
window.NS = window.NS || {};

NS.W = 640;
NS.H = 520;

NS.PAL = {
  ink: "#14282c", wallTop: "#1f3f45", wallBot: "#2a4d4c",
  floorTop: "#33565a", floorBot: "#1d383c",
  amber: "#f2b13d", cream: "#f7e7c3", orange: "#e87a35",
  green: "#3cb57f", red: "#e05252", teal: "#35b3a4",
  steel: "#93aeb2", steelDark: "#4f6d6e", cardboard: "#cf9a5c",
  cardboardDark: "#b57f3e", white: "#f4f1e6"
};

var P = NS.P = {};

P.rr = function (c, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
};

P.rect = function (c, x, y, w, h, fill) {
  c.fillStyle = fill; c.fillRect(x, y, w, h);
};

P.rrect = function (c, x, y, w, h, r, fill, stroke) {
  P.rr(c, x, y, w, h, r);
  c.fillStyle = fill; c.fill();
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = 2; c.stroke(); }
};

P.circle = function (c, x, y, r, fill, stroke) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  c.fillStyle = fill; c.fill();
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = 2; c.stroke(); }
};

P.line = function (c, x1, y1, x2, y2, stroke, w) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = stroke; c.lineWidth = w || 3; c.lineCap = "round"; c.stroke();
};

P.poly = function (c, pts, fill, stroke) {
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath();
  c.fillStyle = fill; c.fill();
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = 2; c.stroke(); }
};

P.text = function (c, str, x, y, size, fill, align, weight) {
  c.fillStyle = fill;
  c.font = (weight || 700) + " " + size + "px 'Segoe UI', Arial, sans-serif";
  c.textAlign = align || "center";
  c.textBaseline = "middle";
  c.fillText(str, x, y);
};

/* Room shell: wall, floor, skirting, floor guide lines. */
P.room = function (c, wallTop, wallBot, floorY) {
  var g = c.createLinearGradient(0, 0, 0, floorY);
  g.addColorStop(0, wallTop); g.addColorStop(1, wallBot);
  c.fillStyle = g; c.fillRect(0, 0, NS.W, floorY);
  var f = c.createLinearGradient(0, floorY, 0, NS.H);
  f.addColorStop(0, NS.PAL.floorTop); f.addColorStop(1, NS.PAL.floorBot);
  c.fillStyle = f; c.fillRect(0, floorY, NS.W, NS.H - floorY);
  P.rect(c, 0, floorY - 4, NS.W, 4, "rgba(0,0,0,.35)");
  /* faint wall panel seams + warm wash: depth without clutter */
  c.fillStyle = "rgba(255,233,189,.045)";
  for (var sx = 80; sx < NS.W; sx += 80) c.fillRect(sx, 0, 2, floorY - 4);
  var wash = c.createRadialGradient(NS.W / 2, -40, 60, NS.W / 2, -40, 560);
  wash.addColorStop(0, "rgba(255,190,90,.10)");
  wash.addColorStop(1, "rgba(255,190,90,0)");
  c.fillStyle = wash; c.fillRect(0, 0, NS.W, floorY);
  /* wall panel seams */
  c.strokeStyle = "rgba(255,255,255,.06)"; c.lineWidth = 2;
  for (var x = 80; x < NS.W; x += 80) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, floorY); c.stroke(); }
  /* floor perspective joints */
  c.strokeStyle = "rgba(0,0,0,.22)";
  for (var i = -2; i <= 8; i++) {
    c.beginPath(); c.moveTo(i * 80, NS.H); c.lineTo(320 + (i * 80 - 320) * 0.55, floorY); c.stroke();
  }
  P.line(c, 0, floorY + 42, NS.W, floorY + 42, "rgba(0,0,0,.18)", 2);
  P.line(c, 0, floorY + 88, NS.W, floorY + 88, "rgba(0,0,0,.18)", 2);
};

/* Black/yellow hazard stripe strip. */
P.hazard = function (c, x, y, w, h) {
  c.save();
  c.beginPath(); c.rect(x, y, w, h); c.clip();
  P.rect(c, x, y, w, h, NS.PAL.amber);
  c.fillStyle = "#1c2b33";
  for (var i = -1; i < w / 16 + 1; i++) {
    c.beginPath();
    c.moveTo(x + i * 16, y + h); c.lineTo(x + i * 16 + 8, y);
    c.lineTo(x + i * 16 + 16, y); c.lineTo(x + i * 16 + 8, y + h);
    c.closePath(); c.fill();
  }
  c.restore();
};

/* Cardboard carton with tape cross + label. */
P.carton = function (c, x, y, w, h, body, labelStripes) {
  P.rrect(c, x, y, w, h, 3, body || NS.PAL.cardboard, "rgba(90,55,15,.55)");
  P.rect(c, x, y + h * 0.32, w, 3, "rgba(90,55,15,.45)");
  P.rect(c, x + w / 2 - 4, y, 8, h * 0.32, "rgba(255,244,214,.65)");
  P.rrect(c, x + w * 0.12, y + h * 0.48, w * 0.34, h * 0.34, 2, NS.PAL.white);
  if (labelStripes !== false) {
    P.rect(c, x + w * 0.17, y + h * 0.55, w * 0.24, 4.5, "#5a6d76");
    P.rect(c, x + w * 0.17, y + h * 0.68, w * 0.18, 4.5, "#5a6d76");
  }
  P.poly(c, [[x + w * 0.78, y + h * 0.86], [x + w * 0.86, y + h * 0.62], [x + w * 0.94, y + h * 0.86]],
    "rgba(90,55,15,.6)");
};

/* Traffic cone. */
P.cone = function (c, x, y, s) {
  s = s || 1;
  P.ellipse(c, x, y + 26 * s, 26 * s, 6 * s, "rgba(0,0,0,.3)");
  P.poly(c, [[x - 17 * s, y + 26 * s], [x - 5 * s, y - 24 * s], [x + 5 * s, y - 24 * s], [x + 17 * s, y + 26 * s]],
    NS.PAL.orange, "rgba(120,45,0,.6)");
  P.poly(c, [[x - 11.5 * s, y + 6 * s], [x - 8 * s, y - 8 * s], [x + 8 * s, y - 8 * s], [x + 11.5 * s, y + 6 * s]],
    NS.PAL.white);
  P.rrect(c, x - 22 * s, y + 24 * s, 44 * s, 7 * s, 2, "#d95f16");
};

P.ellipse = function (c, x, y, rx, ry, fill) {
  c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  c.fillStyle = fill; c.fill();
};

/* AGV robot: rounded body, lidar puck, status LED, wheels.
   opts: {body, led, load:"carton"|"tote"|null, label} */
P.agv = function (c, x, y, w, opts) {
  opts = opts || {};
  var h = w * 0.42;
  P.ellipse(c, x + w / 2, y + h + 8, w * 0.52, 9, "rgba(0,0,0,.35)");
  if (opts.load === "carton") P.carton(c, x + w * 0.2, y - h * 0.78, w * 0.6, h * 0.82);
  if (opts.load === "tote") {
    P.rrect(c, x + w * 0.18, y - h * 0.72, w * 0.64, h * 0.76, 5, "#2e7fb8", "rgba(10,40,70,.6)");
    P.rect(c, x + w * 0.18, y - h * 0.72, w * 0.64, 7, "#1d5a86");
    P.rect(c, x + w * 0.42, y - h * 0.45, w * 0.16, 6, NS.PAL.cream);
  }
  P.rrect(c, x, y, w, h, h * 0.32, opts.body || "#e8eef0", "rgba(20,40,50,.55)");
  P.rrect(c, x + 4, y + h * 0.55, w - 8, h * 0.3, 6, opts.bodyDark || "#c3d2d9");
  P.hazard(c, x + 6, y + h - 9, w - 12, 6);
  /* lidar puck + mast */
  P.rect(c, x + w * 0.47, y - 12, 5, 12, NS.PAL.steelDark);
  P.rrect(c, x + w * 0.47 - 11, y - 24, 27, 13, 6, "#22333d");
  P.circle(c, x + w * 0.47 + 2, y - 17, 4, NS.PAL.red);
  /* face: sensor eyes + LED */
  P.circle(c, x + w * 0.3, y + h * 0.34, 5, "#22333d");
  P.circle(c, x + w * 0.7, y + h * 0.34, 5, "#22333d");
  P.circle(c, x + w * 0.3, y + h * 0.34, 2, NS.PAL.teal);
  P.circle(c, x + w * 0.7, y + h * 0.34, 2, NS.PAL.teal);
  P.circle(c, x + w * 0.5, y + h * 0.34, 4.5, opts.led || NS.PAL.green, "rgba(0,0,0,.4)");
  if (opts.label) P.text(c, opts.label, x + w / 2, y + h * 0.72, 11, "#33505e");
  /* wheels */
  P.circle(c, x + w * 0.2, y + h + 2, 9, "#22333d");
  P.circle(c, x + w * 0.8, y + h + 2, 9, "#22333d");
  P.circle(c, x + w * 0.2, y + h + 2, 3.5, NS.PAL.steel);
  P.circle(c, x + w * 0.8, y + h + 2, 3.5, NS.PAL.steel);
};

/* Pallet with stacked cartons. */
P.pallet = function (c, x, y, w) {
  P.rect(c, x, y, w, 8, "#a9743c");
  for (var i = 0; i < 4; i++) P.rect(c, x + 4 + i * (w - 12) / 3, y + 8, 10, 8, "#8a5a2c");
  P.rect(c, x, y + 16, w, 5, "#a9743c");
};

/* Wall monitor with a simple chart. bars: array of heights 0..1 */
P.monitor = function (c, x, y, w, h, bars, title) {
  P.rrect(c, x - 4, y - 4, w + 8, h + 8, 6, "#16262f");
  P.rrect(c, x, y, w, h, 4, "#0e2a33");
  if (title) P.text(c, title, x + w / 2, y + 13, 11, NS.PAL.teal);
  var bw = (w - 24) / bars.length;
  for (var i = 0; i < bars.length; i++) {
    var bh = (h - 38) * bars[i];
    P.rrect(c, x + 12 + i * bw + 2, y + h - 10 - bh, bw - 5, bh, 2,
      i % 2 ? NS.PAL.amber : NS.PAL.teal);
  }
  P.line(c, x + 10, y + h - 10, x + w - 10, y + h - 10, "rgba(255,255,255,.35)", 2);
};

/* Hanging industrial lamp. on=false renders dark. */
P.lamp = function (c, x, y, on) {
  P.line(c, x, 0, x, y, "#101d24", 4);
  P.poly(c, [[x - 26, y + 22], [x - 10, y], [x + 10, y], [x + 26, y + 22]], "#22333d", "rgba(0,0,0,.5)");
  if (on) {
    var g = c.createRadialGradient(x, y + 26, 4, x, y + 26, 74);
    g.addColorStop(0, "rgba(255,214,120,.5)");
    g.addColorStop(1, "rgba(255,214,120,0)");
    c.fillStyle = g;
    c.beginPath(); c.arc(x, y + 26, 74, 0, Math.PI * 2); c.fill();
    P.circle(c, x, y + 24, 9, "#ffe6a3");
  } else {
    P.circle(c, x, y + 24, 9, "#5a6d76");
  }
};

/* Wall clock. hour/min as clock positions. */
P.clock = function (c, x, y, r, hourAngle, minAngle) {
  P.circle(c, x, y, r + 3, "#22333d");
  P.circle(c, x, y, r, NS.PAL.white);
  for (var i = 0; i < 12; i++) {
    var a = i * Math.PI / 6;
    P.circle(c, x + Math.sin(a) * (r - 5), y - Math.cos(a) * (r - 5), i % 3 === 0 ? 2.4 : 1.3, "#33505e");
  }
  P.line(c, x, y, x + Math.sin(hourAngle) * r * 0.52, y - Math.cos(hourAngle) * r * 0.52, "#22333d", 4);
  P.line(c, x, y, x + Math.sin(minAngle) * r * 0.78, y - Math.cos(minAngle) * r * 0.78, NS.PAL.orange, 3);
  P.circle(c, x, y, 3, "#22333d");
};

/* Safety poster / sign board. */
P.poster = function (c, x, y, w, h, head, lines, headColour) {
  P.rrect(c, x, y, w, h, 4, NS.PAL.white, "rgba(0,0,0,.4)");
  P.rect(c, x, y, w, 18, headColour || NS.PAL.orange);
  P.text(c, head, x + w / 2, y + 10, 11, "#fff");
  for (var i = 0; i < lines; i++) {
    P.rect(c, x + 8, y + 28 + i * 11, w - 16 - (i % 2) * 14, 5, "#b9c6cc");
  }
};

/* Paint one panel: scene, then gold rings on found differences,
   then a pulsing hint ring. t = performance.now() for pulses. */
NS.drawPanel = function (canvas, levelIndex, alt, foundIds, hintId, t) {
  var c = canvas.getContext("2d");
  c.clearRect(0, 0, NS.W, NS.H);
  NS.SCENES[levelIndex].draw(c, alt);
  var diffs = NS.LEVELS[levelIndex].differences;
  diffs.forEach(function (d) {
    if (foundIds.indexOf(d.id) >= 0) {
      var pulse = 1 + Math.sin(t / 280) * 0.045;
      c.beginPath(); c.arc(d.x, d.y, d.r * pulse, 0, Math.PI * 2);
      c.strokeStyle = "rgba(255,182,46,.35)"; c.lineWidth = 9; c.stroke();
      c.beginPath(); c.arc(d.x, d.y, d.r * pulse, 0, Math.PI * 2);
      c.strokeStyle = NS.PAL.amber; c.lineWidth = 3.5; c.stroke();
      P.circle(c, d.x + d.r * 0.72, d.y - d.r * 0.72, 10, NS.PAL.green, "#fff");
      P.text(c, "✓", d.x + d.r * 0.72, d.y - d.r * 0.72 + 1, 12, "#fff");
    } else if (hintId === d.id) {
      var hp = 1 + Math.sin(t / 130) * 0.16;
      c.beginPath(); c.arc(d.x, d.y, d.r * hp, 0, Math.PI * 2);
      c.strokeStyle = NS.PAL.teal; c.lineWidth = 4;
      c.setLineDash([9, 7]); c.stroke(); c.setLineDash([]);
    }
  });
};

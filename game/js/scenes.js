/* ============================================================
   NIGHT SHIFT — scenes.js
   Three hand-drawn flat-vector warehouse scenes. Each draw()
   receives alt=false for the ORIGINAL panel and alt=true for
   the panel WITH 10 DIFFERENCES. The only branches on `alt`
   are the 10 answer-key changes listed in differences.js.
   ============================================================ */
window.NS = window.NS || {};
var P = NS.P, PAL = NS.PAL;

NS.SCENES = [];

/* ---------------- Set 1: Inbound Dock ---------------- */
NS.SCENES.push({
  draw: function (c, alt) {
    P.room(c, "#1b3644", "#275263", 402);

    /* ceiling pipes + cable tray */
    P.rect(c, 0, 18, 640, 10, "#33586a");
    P.rect(c, 0, 34, 640, 6, "#2a4a5a");
    for (var px = 40; px < 640; px += 120) P.rect(c, px, 12, 8, 34, "#223f4e");

    /* wall clock — detail: hands move */
    P.clock(c, 104, 82, 26, alt ? 5.6 : 3.55, alt ? 0.7 : 5.5);
    P.text(c, "SHIFT C", 104, 122, 10, PAL.steel);

    /* vent fan — detail: 4 blades become 3 */
    P.circle(c, 140, 150, 27, "#16262f");
    P.circle(c, 140, 150, 23, "#33586a");
    var blades = alt ? 3 : 4;
    for (var b = 0; b < blades; b++) {
      var a = b * Math.PI * 2 / blades + 0.5;
      P.poly(c, [[140, 150],
        [140 + Math.cos(a) * 20, 150 + Math.sin(a) * 20],
        [140 + Math.cos(a + 0.55) * 13, 150 + Math.sin(a + 0.55) * 13]], PAL.steel);
    }
    P.circle(c, 140, 150, 5, "#16262f");

    /* safety poster */
    P.poster(c, 52, 208, 76, 104, "SAFETY", 6, PAL.orange);
    P.circle(c, 90, 286, 13, PAL.amber);
    P.text(c, "!", 90, 287, 16, "#7a4a00");

    /* roller shutter door */
    P.rrect(c, 160, 108, 196, 300, 6, "#3d6375", "#16262f");
    for (var sy = 122; sy < 396; sy += 24) {
      P.rect(c, 168, sy, 180, 17, sy % 48 === 122 % 48 ? "#4a7285" : "#446a7c");
      P.rect(c, 168, sy + 15, 180, 2, "rgba(0,0,0,.3)");
    }
    /* medium: one shutter stripe turns orange */
    P.rect(c, 168, 230, 180, 17, alt ? PAL.orange : "#4a7285");
    P.rect(c, 168, 245, 180, 2, "rgba(0,0,0,.3)");
    P.rrect(c, 196, 128, 124, 34, 4, "#223f4e");
    P.text(c, "DOCK 07", 258, 146, 22, PAL.amber);
    for (var wx = 0; wx < 4; wx++)
      P.rrect(c, 182 + wx * 44, 176, 34, 26, 3, "#9fd8e8");
    P.hazard(c, 160, 392, 196, 12);
    /* dock bumpers + control box */
    P.rrect(c, 150, 330, 14, 52, 3, "#22333d");
    P.rrect(c, 352, 330, 14, 52, 3, "#22333d");
    P.rrect(c, 362, 252, 26, 44, 4, "#e8eef0", "#22333d");
    P.circle(c, 375, 266, 6, PAL.green);
    P.circle(c, 375, 284, 6, PAL.red);

    /* hanging lamps — medium: middle lamp goes dark */
    P.lamp(c, 258, 44, true);
    P.lamp(c, 392, 70, !alt);
    P.lamp(c, 580, 40, true);

    /* overhead dock sign — obvious: arrow flips */
    P.line(c, 470, 0, 470, 58, "#101d24", 4);
    P.line(c, 558, 0, 558, 58, "#101d24", 4);
    P.rrect(c, 446, 58, 136, 56, 8, "#17303d", PAL.amber);
    P.text(c, "INBOUND", 500, 78, 17, PAL.cream);
    var ax = alt ? 533 : 495, dir = alt ? -1 : 1;
    P.poly(c, [[ax, 96], [ax + dir * 22, 96], [ax + dir * 22, 88],
      [ax + dir * 38, 101], [ax + dir * 22, 114], [ax + dir * 22, 106], [ax, 106]], PAL.amber);

    /* wall monitor — medium: bar chart changes */
    P.monitor(c, 390, 136, 86, 62,
      alt ? [0.85, 0.35, 0.95, 0.45] : [0.4, 0.7, 0.55, 0.9], "THROUGHPUT");

    /* stacked pallets, left */
    P.carton(c, 36, 322, 84, 62);
    P.carton(c, 48, 268, 62, 56, "#c98f4a");
    P.pallet(c, 30, 384, 96);

    /* conveyor with parcels */
    P.rrect(c, 118, 424, 168, 20, 8, "#22333d");
    for (var rx = 132; rx < 282; rx += 22) P.circle(c, rx, 434, 7, PAL.steelDark, "#16262f");
    P.line(c, 138, 444, 128, 486, "#22333d", 7);
    P.line(c, 262, 444, 272, 486, "#22333d", 7);
    P.carton(c, 128, 386, 52, 40, "#c98f4a");
    P.carton(c, 196, 392, 44, 34, "#e0aa63");

    /* AGV with cargo — obvious: cargo box vanishes */
    P.agv(c, 282, 402, 116, { load: alt ? null : "carton", label: "AGV-12", led: PAL.green });

    /* forklift — medium: body repainted coral */
    var fk = alt ? "#f2604c" : "#ffb62e", fkDark = alt ? "#c74334" : "#d98f14";
    P.ellipse(c, 512, 446, 86, 10, "rgba(0,0,0,.35)");
    P.rect(c, 436, 196, 10, 216, "#33505e");            /* mast */
    P.rect(c, 452, 196, 8, 216, "#33505e");
    P.rect(c, 436, 196, 24, 10, "#22333d");
    P.rect(c, 392, 404, 52, 8, PAL.steel);              /* forks */
    P.carton(c, 386, 356, 58, 50, "#d9a05b");
    P.pallet(c, 382, 406, 66);
    P.rrect(c, 462, 300, 122, 96, 16, fk, "rgba(90,45,0,.55)");
    P.rrect(c, 462, 362, 122, 34, 12, fkDark);
    P.rrect(c, 486, 222, 76, 86, 10, "rgba(159,216,232,.85)", "#22333d"); /* cab glass */
    P.rect(c, 486, 222, 76, 12, "#22333d");
    P.rect(c, 478, 214, 92, 12, "#22333d");             /* cab roof */
    P.circle(c, 524, 262, 13, "#f2c79b");               /* driver */
    P.poly(c, [[510, 252], [538, 252], [534, 240], [514, 240]], PAL.orange); /* hard hat */
    P.rrect(c, 506, 276, 36, 34, 8, "#2e7fb8");
    P.circle(c, 492, 414, 24, "#22333d"); P.circle(c, 492, 414, 10, PAL.steel);
    P.circle(c, 562, 420, 18, "#22333d"); P.circle(c, 562, 420, 7, PAL.steel);
    P.circle(c, 578, 322, 7, PAL.cream, "#7a4a00");     /* headlight */
    P.text(c, "FL-3", 520, 340, 15, "#5c3a00");

    /* barrel — detail: lid turns white */
    P.rrect(c, 566, 410, 46, 78, 8, "#2e7fb8", "rgba(10,40,70,.6)");
    P.ellipse(c, 589, 412, 23, 7, alt ? PAL.white : "#1d5a86");
    P.rect(c, 566, 436, 46, 6, "rgba(255,255,255,.35)");
    P.rect(c, 566, 462, 46, 6, "rgba(255,255,255,.35)");

    /* floor markings */
    P.line(c, 20, 500, 620, 500, "rgba(255,182,46,.55)", 4);
    P.text(c, "KEEP CLEAR", 470, 478, 13, "rgba(255,233,189,.75)");

    /* obvious: traffic cone vanishes */
    if (!alt) P.cone(c, 64, 458, 1);
    P.cone(c, 610, 486, 0.8);
  }
});

/* ---------------- Set 2: Picking Aisle ---------------- */
function shelfUnit(c, x, w, rows) {
  /* uprights + beams */
  P.rect(c, x, 92, 12, 318, "#d96c1e");
  P.rect(c, x + w - 12, 92, 12, 318, "#d96c1e");
  for (var i = 0; i < rows.length; i++) {
    var y = 92 + i * 80;
    P.rect(c, x, y + 66, w, 10, "#b85512");
    rows[i].forEach(function (cell, j) {
      if (!cell) return;
      var cw = (w - 36) / 3;
      var cx = x + 16 + j * (cw + 2);
      if (cell.tote) {
        P.rrect(c, cx, y + 66 - cell.h, cw, cell.h, 4, cell.col, "rgba(0,0,0,.45)");
        P.rect(c, cx, y + 66 - cell.h, cw, 7, "rgba(0,0,0,.3)");
        P.rect(c, cx + cw * 0.36, y + 66 - cell.h * 0.55, cw * 0.28, 6, PAL.cream);
      } else {
        P.carton(c, cx, y + 66 - cell.h, cw, cell.h, cell.col);
      }
    });
  }
  P.rect(c, x, 84, w, 10, "#b85512");
}

NS.SCENES.push({
  draw: function (c, alt) {
    P.room(c, "#1a3342", "#24485a", 410);

    /* ceiling tube lights — detail: right tube goes dark */
    function tube(x, on) {
      P.line(c, x + 14, 0, x + 14, 44, "#101d24", 3);
      P.line(c, x + 98, 0, x + 98, 44, "#101d24", 3);
      P.rrect(c, x, 44, 112, 14, 7, "#22333d");
      P.rrect(c, x + 6, 48, 100, 6, 3, on ? "#fff3cf" : "#5a6d76");
      if (on) {
        var g = c.createRadialGradient(x + 56, 62, 6, x + 56, 62, 90);
        g.addColorStop(0, "rgba(255,240,200,.28)"); g.addColorStop(1, "rgba(255,240,200,0)");
        c.fillStyle = g; c.beginPath(); c.arc(x + 56, 62, 90, 0, Math.PI * 2); c.fill();
      }
    }
    tube(56, true);
    tube(430, !alt);

    /* aisle sign — obvious: A-03 becomes A-08 */
    P.line(c, 292, 0, 292, 38, "#101d24", 4);
    P.line(c, 348, 0, 348, 38, "#101d24", 4);
    P.rrect(c, 233, 34, 174, 62, 9, "#17303d", PAL.amber);
    P.text(c, alt ? "AISLE A-08" : "AISLE A-03", 320, 58, 27, PAL.amber);
    P.text(c, "PICKING ZONE", 320, 84, 11, PAL.cream);

    /* racking, left and right.
       medium: top-left carton turns teal (cell colour swap)
       medium: right-mid carton vanishes (cell removed) */
    shelfUnit(c, 24, 196, [
      [{ h: 52, col: "#c98f4a" }, { h: 56, col: alt ? "#2ec4b6" : "#d9a05b" }, { h: 48, tote: 1, col: "#2e7fb8" }],
      [{ h: 54, tote: 1, col: "#35a06f" }, { h: 50, col: "#e0aa63" }, { h: 56, col: "#c98f4a" }],
      [{ h: 50, col: "#d9a05b" }, { h: 54, tote: 1, col: "#7a5fb0" }, { h: 48, col: "#e0aa63" }],
      [{ h: 56, col: "#c98f4a" }, { h: 52, tote: 1, col: "#2e7fb8" }, { h: 54, col: "#d9a05b" }]
    ]);
    shelfUnit(c, 420, 196, [
      [{ h: 50, tote: 1, col: "#2e7fb8" }, { h: 56, col: "#d9a05b" }, { h: 52, col: "#c98f4a" }],
      [{ h: 54, col: "#e0aa63" }, alt ? null : { h: 56, col: "#d9a05b" }, { h: 50, tote: 1, col: "#35a06f" }],
      [{ h: 52, col: "#c98f4a" }, { h: 48, tote: 1, col: "#c7504a" }, { h: 56, col: "#e0aa63" }],
      [{ h: 54, tote: 1, col: "#7a5fb0" }, { h: 56, col: "#d9a05b" }, { h: 50, col: "#c98f4a" }]
    ]);

    /* end-of-aisle glow + back pallet */
    P.rrect(c, 252, 196, 136, 150, 8, "rgba(159,216,232,.14)");
    P.carton(c, 282, 292, 76, 56, "#b57f3e");
    P.pallet(c, 276, 348, 88);

    /* scanner arch — medium: light green -> red */
    P.rrect(c, 256, 150, 16, 262, 6, "#33586a", "#16262f");
    P.rrect(c, 368, 150, 16, 262, 6, "#33586a", "#16262f");
    P.rrect(c, 248, 126, 144, 34, 9, "#223f4e", "#16262f");
    P.text(c, "SCAN", 320, 136, 12, PAL.steel);
    P.circle(c, 320, 152, 9, alt ? PAL.red : PAL.green, "#101d24");
    P.line(c, 272, 196, 368, 196, "rgba(255,82,82,.5)", 2);
    P.line(c, 272, 240, 368, 240, "rgba(255,82,82,.35)", 2);

    /* obvious: rolling ladder vanishes */
    if (!alt) {
      P.line(c, 78, 196, 58, 412, "#e8eef0", 7);
      P.line(c, 132, 196, 118, 412, "#e8eef0", 7);
      for (var s = 0; s < 6; s++) {
        var t = s / 5, ly = 222 + t * 168;
        P.line(c, 76 - t * 16, ly, 130 - t * 12, ly, PAL.amber, 6);
      }
      P.rrect(c, 70, 182, 70, 16, 5, "#d96c1e");
      P.circle(c, 58, 420, 10, "#22333d"); P.circle(c, 58, 420, 4, PAL.steel);
      P.circle(c, 118, 420, 10, "#22333d"); P.circle(c, 118, 420, 4, PAL.steel);
    }

    /* picking trolley + carton — detail: label stripes vanish */
    P.rrect(c, 186, 356, 84, 10, 4, PAL.steelDark);
    P.line(c, 196, 366, 190, 404, PAL.steelDark, 6);
    P.line(c, 260, 366, 266, 404, PAL.steelDark, 6);
    P.circle(c, 190, 410, 8, "#22333d"); P.circle(c, 266, 410, 8, "#22333d");
    P.carton(c, 192, 300, 66, 58, "#d9a05b", !alt);
    P.rrect(c, 186, 282, 34, 24, 4, "#22333d");        /* hand scanner */
    P.rect(c, 192, 288, 22, 8, PAL.teal);

    /* AGV in the aisle — obvious: tote bin vanishes */
    P.agv(c, 262, 400, 118, { load: alt ? null : "tote", label: "AGV-07", led: PAL.green });

    /* floor guide lines + marker — detail: marker vanishes */
    P.line(c, 238, 410, 196, 520, "rgba(255,182,46,.6)", 5);
    P.line(c, 402, 410, 444, 520, "rgba(255,182,46,.6)", 5);
    if (!alt) {
      P.poly(c, [[196, 448], [214, 470], [196, 492], [178, 470]], PAL.teal, "#0e3a34");
      P.text(c, "7", 196, 471, 15, "#0e3a34");
    }
    P.poly(c, [[444, 448], [462, 470], [444, 492], [426, 470]], PAL.teal, "#0e3a34");
    P.text(c, "8", 444, 471, 15, "#0e3a34");

    /* medium: fire extinguisher vanishes */
    P.rrect(c, 540, 404, 54, 66, 5, "#8a2f28");
    P.text(c, "FIRE", 567, 416, 11, "#ffd9d4");
    if (!alt) {
      P.rrect(c, 556, 428, 22, 42, 9, PAL.red, "#7a1616");
      P.rect(c, 563, 418, 8, 12, "#22333d");
      P.line(c, 571, 422, 584, 438, "#22333d", 4);
      P.rect(c, 556, 444, 22, 10, PAL.white);
    }
    P.cone(c, 500, 478, 0.85);
  }
});

/* ---------------- Set 3: Charging Bay ---------------- */
NS.SCENES.push({
  draw: function (c, alt) {
    P.room(c, "#19313f", "#234556", 406);

    /* ceiling lamps */
    P.lamp(c, 320, 26, true);
    P.lamp(c, 556, 34, true);

    /* charge sign — medium: lightning bolt vanishes */
    P.rrect(c, 52, 62, 128, 60, 9, "#17303d", PAL.green);
    P.text(c, "CHARGING", 116, 82, 16, PAL.cream);
    if (!alt) {
      P.poly(c, [[124, 92], [106, 114], [118, 114], [110, 128], [132, 104], [119, 104]],
        PAL.amber, "#7a4a00");
    }
    P.text(c, "BAY 1-3", 84, 108, 12, PAL.steel);

    /* battery board — obvious: 86% drops to 42% */
    P.rrect(c, 234, 54, 172, 100, 10, "#16262f", "#33586a");
    P.text(c, "FLEET BATTERY", 320, 72, 12, PAL.steel);
    P.rrect(c, 256, 86, 112, 38, 7, "#0e2a33", PAL.steel);
    P.rect(c, 368, 96, 8, 18, PAL.steel);
    var pct = alt ? 0.42 : 0.86;
    P.rrect(c, 260, 90, 104 * pct, 30, 5, alt ? PAL.orange : PAL.green);
    P.text(c, alt ? "42%" : "86%", 320, 106, 20, "#ffffff");
    P.text(c, alt ? "CHARGING…" : "READY SOON", 320, 140, 12, alt ? PAL.orange : PAL.green);

    /* wall graph — detail: line shape changes */
    P.rrect(c, 404, 88, 96, 76, 7, "#16262f");
    P.rrect(c, 410, 94, 84, 64, 5, "#0e2a33");
    P.text(c, "kWh", 452, 104, 10, PAL.teal);
    var pts = alt
      ? [[416, 112], [434, 140], [450, 118], [466, 146], [488, 128]]
      : [[416, 146], [434, 128], [450, 136], [466, 112], [488, 104]];
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (var gi = 1; gi < pts.length; gi++) c.lineTo(pts[gi][0], pts[gi][1]);
    c.strokeStyle = PAL.amber; c.lineWidth = 3; c.lineJoin = "round"; c.stroke();
    pts.forEach(function (p) { P.circle(c, p[0], p[1], 3, PAL.cream); });

    /* spare battery shelf — medium: one battery turns orange */
    P.rect(c, 502, 216, 112, 9, "#33586a");
    P.rect(c, 508, 150, 8, 76, "#33586a");
    P.rect(c, 600, 150, 8, 76, "#33586a");
    for (var bi = 0; bi < 3; bi++) {
      var bx = 518 + bi * 32;
      var bcol = (alt && bi === 0) ? PAL.orange : "#2e7fb8";
      P.rrect(c, bx, 162, 26, 54, 5, bcol, "rgba(0,0,0,.45)");
      P.rect(c, bx + 8, 154, 10, 8, "#22333d");
      P.poly(c, [[bx + 15, 172], [bx + 8, 190], [bx + 13, 190], [bx + 10, 204], [bx + 20, 184], [bx + 14, 184]],
        PAL.cream);
    }
    P.text(c, "SPARES", 558, 238, 11, PAL.steel);

    /* tool cabinet — obvious: door swings open */
    P.rrect(c, 42, 232, 100, 150, 7, "#c7504a", "#6e201c");
    P.rect(c, 42, 232, 100, 16, "#a03a34");
    P.text(c, "TOOLS", 92, 241, 12, "#ffe1dc");
    if (!alt) {
      P.rrect(c, 52, 256, 80, 116, 5, "#b5443e", "#6e201c");
      for (var dr = 0; dr < 4; dr++) {
        P.rect(c, 60, 268 + dr * 27, 64, 18, "#a03a34");
        P.rect(c, 80, 275 + dr * 27, 24, 5, PAL.steel);
      }
    } else {
      P.rrect(c, 52, 256, 80, 116, 5, "#3a2a28");
      P.rect(c, 60, 266, 64, 8, "#5a443e");
      P.rect(c, 66, 276, 10, 34, PAL.amber);           /* wrench silhouettes */
      P.rect(c, 86, 276, 8, 28, PAL.teal);
      P.circle(c, 112, 292, 11, PAL.steel);
      P.rect(c, 60, 322, 64, 8, "#5a443e");
      P.rrect(c, 66, 334, 24, 30, 4, PAL.orange);
      P.rrect(c, 98, 334, 24, 30, 4, "#2e7fb8");
      P.poly(c, [[52, 256], [14, 274], [14, 390], [52, 372]], "#b5443e", "#6e201c");
      P.circle(c, 24, 322, 5, PAL.steel);
    }
    P.circle(c, 62, 390, 9, "#22333d"); P.circle(c, 122, 390, 9, "#22333d");

    /* three charging docks */
    var dockX = [168, 320, 472];
    dockX.forEach(function (cx, i) {
      /* floor pad */
      P.poly(c, [[cx - 74, 406], [cx + 74, 406], [cx + 88, 486], [cx - 88, 486]],
        "rgba(53,208,127,.13)", "rgba(53,208,127,.5)");
      P.text(c, "PAD " + (i + 1), cx, 472, 12, "rgba(190,255,220,.8)");
      /* charger pillar */
      P.rrect(c, cx - 30, 196, 60, 150, 10, "#e8eef0", "#33505e");
      P.rrect(c, cx - 20, 210, 40, 34, 5, "#0e2a33");
      P.poly(c, [[cx + 4, 214], [cx - 7, 230], [cx, 230], [cx - 4, 242], [cx + 9, 224], [cx + 1, 224]],
        PAL.amber);
      /* status light — medium: left charger green -> amber */
      var light = (alt && i === 0) ? PAL.amber : PAL.green;
      P.circle(c, cx, 186, 11, light, "#16262f");
      P.circle(c, cx, 186, 5, "#ffffff");
      P.rect(c, cx - 18, 262, 36, 6, "#b9c6cc");
      P.rect(c, cx - 18, 276, 36, 6, "#b9c6cc");
      P.rrect(c, cx - 14, 296, 28, 20, 4, "#22333d");
      P.circle(c, cx, 306, 6, PAL.teal);
    });

    /* detail: left pad corner stripe vanishes */
    if (!alt) P.poly(c, [[196, 452], [226, 452], [232, 486], [188, 486]], PAL.amber);
    P.poly(c, [[348, 452], [378, 452], [384, 486], [340, 486]], PAL.amber);
    P.poly(c, [[500, 452], [530, 452], [536, 486], [492, 486]], PAL.amber);

    /* parked AGVs — obvious: right AGV has left its dock */
    P.agv(c, 112, 356, 114, { label: "AGV-03", led: PAL.amber });
    P.agv(c, 264, 356, 114, { label: "AGV-07", led: PAL.green });
    if (!alt) P.agv(c, 416, 356, 114, { label: "AGV-12", led: PAL.green });

    /* charge cables — medium: middle cable unplugged */
    function cable(x1, y1, x2, y2, sag) {
      c.beginPath(); c.moveTo(x1, y1);
      c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
      c.strokeStyle = "#16262f"; c.lineWidth = 6; c.lineCap = "round"; c.stroke();
      c.strokeStyle = PAL.orange; c.lineWidth = 2.5; c.stroke();
    }
    cable(186, 306, 196, 356, 26);
    if (!alt) {
      cable(338, 306, 348, 356, 26);
      P.rrect(c, 340, 344, 16, 16, 4, "#22333d");
    } else {
      cable(338, 306, 366, 392, 8);
      P.rrect(c, 358, 390, 16, 16, 4, "#22333d");
      P.circle(c, 348, 352, 6, "#5a6d76");
    }
    if (!alt) cable(490, 306, 500, 356, 26);

    /* safety chain — detail: one segment vanishes */
    P.rrect(c, 380, 428, 10, 58, 4, PAL.amber, "#7a4a00");
    P.rrect(c, 458, 428, 10, 58, 4, PAL.amber, "#7a4a00");
    P.circle(c, 385, 426, 8, "#22333d"); P.circle(c, 463, 426, 8, "#22333d");
    c.strokeStyle = PAL.red; c.lineWidth = 5; c.lineCap = "round";
    c.beginPath(); c.moveTo(390, 434);
    c.quadraticCurveTo(408, 462, 424, 458); c.stroke();
    if (!alt) {
      c.beginPath(); c.moveTo(424, 458);
      c.quadraticCurveTo(442, 462, 458, 434); c.stroke();
    }
    P.cone(c, 84, 470, 0.9);
    P.poster(c, 566, 286, 62, 88, "PPE", 5, "#2e7fb8");
  }
});

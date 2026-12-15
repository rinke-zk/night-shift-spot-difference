/* ============================================================
   NIGHT SHIFT — differences.js
   Answer key for all 3 levels. Every difference owns exactly
   one object in the scene (slot rule), so the key can never
   disagree with the artwork: the right-hand panel is drawn by
   the same scene code with these 10 changes applied.
   Coordinates are in the shared 640 x 520 scene space.
   tier: "obvious" (3) / "medium" (4) / "detail" (3) per level.
   ============================================================ */
window.NS = window.NS || {};

NS.LEVELS = [
  {
    id: "dock",
    name: "Inbound Dock",
    tag: "Set 1 of 3",
    time: 150,
    differences: [
      { id: "cone-gone",      x: 64,  y: 458, r: 34, tier: "obvious", type: "removed", label: "Traffic cone vanished" },
      { id: "agv-load-gone", hitR: 56,  x: 338, y: 378, r: 40, tier: "obvious", type: "removed", label: "AGV cargo box vanished" },
      { id: "sign-arrow",     x: 514, y: 86,  r: 42, tier: "obvious", type: "state",   label: "Dock sign arrow flipped" },
      { id: "door-stripe", hitR: 72,    x: 212, y: 238, r: 38, tier: "medium",  type: "colour",  label: "Shutter stripe turned orange" },
      { id: "forklift-paint", hitR: 72, x: 512, y: 306, r: 42, tier: "medium",  type: "colour",  label: "Forklift repainted coral" },
      { id: "screen-bars",    x: 432, y: 158, r: 38, tier: "medium",  type: "state",   label: "Monitor bar chart changed" },
      { id: "lamp-off", hitR: 62,       x: 392, y: 96,  r: 36, tier: "medium",  type: "state",   label: "Hanging lamp switched off" },
      { id: "clock-hands",    x: 104, y: 82,  r: 34, tier: "detail",  type: "state",   label: "Wall clock shows a new time" },
      { id: "vent-blades",    x: 140, y: 150, r: 34, tier: "detail",  type: "shape",   label: "Vent fan lost a blade" },
      { id: "barrel-lid",     x: 588, y: 448, r: 34, tier: "detail",  type: "colour",  label: "Barrel lid turned white" }
    ]
  },
  {
    id: "aisle",
    name: "Picking Aisle",
    tag: "Set 2 of 3",
    time: 150,
    differences: [
      { id: "ladder-gone", hitR: 62,    x: 104, y: 318, r: 44, tier: "obvious", type: "removed", label: "Rolling ladder vanished" },
      { id: "tote-gone", hitR: 58,      x: 320, y: 392, r: 42, tier: "obvious", type: "removed", label: "AGV tote bin vanished" },
      { id: "aisle-number",   x: 320, y: 66,  r: 44, tier: "obvious", type: "state",   label: "Aisle sign A-03 became A-08" },
      { id: "shelf-box-paint",x: 148, y: 148, r: 38, tier: "medium",  type: "colour",  label: "Top shelf carton turned teal" },
      { id: "shelf-box-gone", x: 502, y: 232, r: 38, tier: "medium",  type: "removed", label: "Right shelf carton vanished" },
      { id: "scanner-light",  x: 320, y: 150, r: 38, tier: "medium",  type: "state",   label: "Scanner arch light turned red" },
      { id: "extinguisher",   x: 566, y: 448, r: 36, tier: "medium",  type: "removed", label: "Fire extinguisher vanished" },
      { id: "box-label",      x: 224, y: 330, r: 34, tier: "detail",  type: "shape",   label: "Carton label lost its stripes" },
      { id: "tube-off",       x: 486, y: 58,  r: 36, tier: "detail",  type: "state",   label: "Ceiling tube light switched off" },
      { id: "floor-marker",   x: 196, y: 470, r: 34, tier: "detail",  type: "removed", label: "Floor guide marker vanished" }
    ]
  },
  {
    id: "charging",
    name: "Charging Bay",
    tag: "Set 3 of 3",
    time: 150,
    differences: [
      { id: "agv-gone", hitR: 64,       x: 516, y: 372, r: 48, tier: "obvious", type: "removed", label: "Right AGV left its dock" },
      { id: "battery-level", hitR: 58,  x: 320, y: 104, r: 46, tier: "obvious", type: "state",   label: "Battery board dropped to 42%" },
      { id: "cabinet-door", hitR: 58,   x: 92,  y: 306, r: 42, tier: "obvious", type: "state",   label: "Tool cabinet door swung open" },
      { id: "charger-light",  x: 148, y: 186, r: 36, tier: "medium",  type: "state",   label: "Charger light turned amber" },
      { id: "cable-unplugged",x: 330, y: 316, r: 40, tier: "medium",  type: "shape",   label: "Middle charge cable unplugged" },
      { id: "spare-battery",  x: 542, y: 176, r: 38, tier: "medium",  type: "colour",  label: "Spare battery turned orange" },
      { id: "charge-sign",    x: 116, y: 92,  r: 40, tier: "medium",  type: "state",   label: "Charge sign lost its bolt" },
      { id: "pad-corner",     x: 214, y: 472, r: 34, tier: "detail",  type: "removed", label: "Charge pad corner stripe gone" },
      { id: "screen-graph",   x: 452, y: 128, r: 36, tier: "detail",  type: "shape",   label: "Wall graph line changed shape" },
      { id: "safety-chain",   x: 424, y: 458, r: 38, tier: "detail",  type: "removed", label: "Safety chain segment vanished" }
    ]
  }
];

NS.TOTAL_DIFFERENCES = NS.LEVELS.reduce(function (n, l) { return n + l.differences.length; }, 0);

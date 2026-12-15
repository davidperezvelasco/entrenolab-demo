import {
  ChangeDetectionStrategy,
  Component,
  Input,
  __spreadProps,
  __spreadValues,
  computed,
  input,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-3NWPBVNG.js";

// projects/trainlab/src/app/core/field-specs.ts
var FIELD_SPECS = {
  full: { id: "full", label: "Campo completo", width: 1050, height: 680 },
  vertical: { id: "vertical", label: "Campo vertical", width: 680, height: 1050 },
  half: { id: "half", label: "Medio campo", width: 680, height: 525 },
  third: { id: "third", label: "Tercio de campo", width: 680, height: 350 },
  box: { id: "box", label: "\xC1rea y porter\xEDa", width: 440, height: 220 },
  f7: { id: "f7", label: "F\xFAtbol 7", width: 600, height: 400 },
  f7cross: { id: "f7cross", label: "F7 transversal", width: 680, height: 525 },
  futsal: { id: "futsal", label: "F\xFAtbol sala", width: 400, height: 200 },
  blank: { id: "blank", label: "Lienzo", width: 1e3, height: 700 }
};
var FIELD_LIST = [
  FIELD_SPECS.full,
  FIELD_SPECS.vertical,
  FIELD_SPECS.half,
  FIELD_SPECS.third,
  FIELD_SPECS.box,
  FIELD_SPECS.f7,
  FIELD_SPECS.f7cross,
  FIELD_SPECS.futsal,
  FIELD_SPECS.blank
];
function fieldPalette(field) {
  if (field === "futsal") {
    return {
      surface: "#1e3a8a",
      alt: "#1e3a8a",
      line: "#ffffff",
      lineOpacity: 0.9,
      overlayColor: "#38bdf8",
      stripes: false
    };
  }
  if (field === "blank") {
    return {
      surface: "#14241d",
      alt: "#14241d",
      line: "#ffffff",
      lineOpacity: 0,
      overlayColor: "#38bdf8",
      stripes: false
    };
  }
  return {
    surface: "#1e7a4c",
    alt: "#196b42",
    line: "#ffffff",
    lineOpacity: 0.78,
    overlayColor: "#38bdf8",
    stripes: true
  };
}
var r = (n) => Math.round(n * 10) / 10;
function rectPath(x, y, w, h) {
  return `M${r(x)} ${r(y)}h${r(w)}v${r(h)}h${r(-w)}Z`;
}
function circlePath(cx, cy, radius) {
  const x = r(cx - radius);
  const y = r(cy);
  return `M${x} ${y}a${r(radius)} ${r(radius)} 0 1 0 ${r(radius * 2)} 0a${r(radius)} ${r(radius)} 0 1 0 ${r(-radius * 2)} 0`;
}
function arcPath(cx, cy, radius, startDeg, endDeg) {
  const start = startDeg * Math.PI / 180;
  const end = endDeg * Math.PI / 180;
  const x1 = cx + radius * Math.cos(start);
  const y1 = cy + radius * Math.sin(start);
  const x2 = cx + radius * Math.cos(end);
  const y2 = cy + radius * Math.sin(end);
  const large = Math.abs(endDeg - startDeg) > 180 ? 1 : 0;
  const sweep = endDeg > startDeg ? 1 : 0;
  return `M${r(x1)} ${r(y1)}A${r(radius)} ${r(radius)} 0 ${large} ${sweep} ${r(x2)} ${r(y2)}`;
}
function buildField(field) {
  const spec = FIELD_SPECS[field];
  const W = spec.width;
  const H = spec.height;
  const stripes = {
    width: W,
    height: H,
    count: field === "half" || field === "futsal" ? 6 : 10,
    stripeWidth: 0
  };
  stripes.stripeWidth = W / stripes.count;
  const empty = () => ({
    lines: "",
    overlayLines: "",
    spots: [],
    goals: [],
    stripes: __spreadProps(__spreadValues({}, stripes), { count: 0, stripeWidth: W })
  });
  if (field === "blank") return empty();
  if (field === "full") {
    const cx2 = W / 2;
    const cy2 = H / 2;
    const paW = 165;
    const paH = 403;
    const gaW = 55;
    const gaH = 183;
    const lines2 = [
      rectPath(0, 0, W, H),
      `M${r(cx2)} 0V${r(H)}`,
      circlePath(cx2, cy2, 91.5),
      rectPath(0, cy2 - paH / 2, paW, paH),
      rectPath(W - paW, cy2 - paH / 2, paW, paH),
      rectPath(0, cy2 - gaH / 2, gaW, gaH),
      rectPath(W - gaW, cy2 - gaH / 2, gaW, gaH),
      arcPath(110, cy2, 91.5, -36.5, 36.5),
      arcPath(W - 110, cy2, 91.5, 143.5, 216.5),
      arcPath(0, 0, 10, 0, 90),
      arcPath(W, 0, 10, 90, 180),
      arcPath(0, H, 10, 270, 360),
      arcPath(W, H, 10, 180, 270)
    ].join(" ");
    return {
      lines: lines2,
      overlayLines: "",
      spots: [
        { x: cx2, y: cy2 },
        { x: 110, y: cy2 },
        { x: W - 110, y: cy2 }
      ],
      goals: [
        { x: -18, y: cy2 - 36.6, width: 18, height: 73.2 },
        { x: W, y: cy2 - 36.6, width: 18, height: 73.2 }
      ],
      stripes
    };
  }
  if (field === "vertical") {
    const cx2 = W / 2;
    const cy2 = H / 2;
    const paW = 403;
    const paH = 165;
    const gaW = 183;
    const gaH = 55;
    const lines2 = [
      rectPath(0, 0, W, H),
      `M0 ${r(cy2)}H${r(W)}`,
      circlePath(cx2, cy2, 91.5),
      rectPath(cx2 - paW / 2, 0, paW, paH),
      rectPath(cx2 - paW / 2, H - paH, paW, paH),
      rectPath(cx2 - gaW / 2, 0, gaW, gaH),
      rectPath(cx2 - gaW / 2, H - gaH, gaW, gaH),
      arcPath(cx2, 110, 91.5, 36.9, 143.1),
      arcPath(cx2, H - 110, 91.5, 216.9, 323.1),
      arcPath(0, 0, 10, 0, 90),
      arcPath(W, 0, 10, 90, 180),
      arcPath(0, H, 10, 270, 360),
      arcPath(W, H, 10, 180, 270)
    ].join(" ");
    return {
      lines: lines2,
      overlayLines: "",
      spots: [
        { x: cx2, y: cy2 },
        { x: cx2, y: 110 },
        { x: cx2, y: H - 110 }
      ],
      goals: [
        { x: cx2 - 36.6, y: -18, width: 73.2, height: 18 },
        { x: cx2 - 36.6, y: H, width: 73.2, height: 18 }
      ],
      stripes
    };
  }
  if (field === "half" || field === "third" || field === "box") {
    const cx2 = W / 2;
    const goalY = H;
    const paW = field === "box" ? 403 : 403;
    const paH = 165;
    const gaW = 183;
    const gaH = 55;
    const lines2 = [
      rectPath(0, 0, W, H),
      rectPath(cx2 - paW / 2, goalY - paH, paW, paH),
      rectPath(cx2 - gaW / 2, goalY - gaH, gaW, gaH),
      arcPath(cx2, goalY - 110, 91.5, 216.5, 323.5),
      arcPath(0, 0, 10, 0, 90),
      arcPath(W, 0, 10, 90, 180),
      arcPath(0, H, 10, 270, 360),
      arcPath(W, H, 10, 180, 270)
    ].join(" ");
    return {
      lines: field === "half" ? `${lines2} ${arcPath(cx2, 0, 91.5, 0, 180)}` : lines2,
      overlayLines: "",
      spots: [{ x: cx2, y: goalY - 110 }, ...field === "half" ? [{ x: cx2, y: 91.5 }] : []],
      goals: [{ x: cx2 - 36.6, y: goalY, width: 73.2, height: 18 }],
      stripes
    };
  }
  if (field === "f7") {
    const cx2 = W / 2;
    const cy2 = H / 2;
    const paW = 110;
    const paH = 230;
    const gaW = 42;
    const gaH = 110;
    const lines2 = [
      rectPath(0, 0, W, H),
      `M${r(cx2)} 0V${r(H)}`,
      circlePath(cx2, cy2, 60),
      rectPath(0, cy2 - paH / 2, paW, paH),
      rectPath(W - paW, cy2 - paH / 2, paW, paH),
      rectPath(0, cy2 - gaH / 2, gaW, gaH),
      rectPath(W - gaW, cy2 - gaH / 2, gaW, gaH),
      arcPath(80, cy2, 60, -40, 40),
      arcPath(W - 80, cy2, 60, 140, 220),
      arcPath(0, 0, 8, 0, 90),
      arcPath(W, 0, 8, 90, 180),
      arcPath(0, H, 8, 270, 360),
      arcPath(W, H, 8, 180, 270)
    ].join(" ");
    return {
      lines: lines2,
      overlayLines: "",
      spots: [
        { x: cx2, y: cy2 },
        { x: 80, y: cy2 },
        { x: W - 80, y: cy2 }
      ],
      goals: [
        { x: -16, y: cy2 - 24, width: 16, height: 48 },
        { x: W, y: cy2 - 24, width: 16, height: 48 }
      ],
      stripes
    };
  }
  if (field === "f7cross") {
    const cx2 = W / 2;
    const goalY = H;
    const white = [
      rectPath(0, 0, W, H),
      rectPath(cx2 - 201.5, goalY - 165, 403, 165),
      rectPath(cx2 - 91.5, goalY - 55, 183, 55),
      arcPath(cx2, goalY - 110, 91.5, 216.5, 323.5)
    ].join(" ");
    const y0 = 0.115 * H;
    const y1 = 0.875 * H;
    const fh = y1 - y0;
    const depthBig = 0.14 * W;
    const depthSmall = 0.046 * W;
    const bigY = y0 + 0.193 * fh;
    const bigH = 0.614 * fh;
    const smallY = y0 + 0.353 * fh;
    const smallH = 0.294 * fh;
    const cy2 = (y0 + y1) / 2;
    const blue = [
      rectPath(0, y0, W, fh),
      `M${cx2} ${r(y0)}V${r(y1)}`,
      circlePath(cx2, cy2, 60),
      rectPath(0, bigY, depthBig, bigH),
      rectPath(W - depthBig, bigY, depthBig, bigH),
      rectPath(0, smallY, depthSmall, smallH),
      rectPath(W - depthSmall, smallY, depthSmall, smallH),
      `M${r(0.2035 * W)} ${r(y0)}V${r(y1)}M${r(0.7965 * W)} ${r(y0)}V${r(y1)}`,
      rectPath(-14, cy2 - 20, 14, 40),
      rectPath(W, cy2 - 20, 14, 40)
    ].join(" ");
    return {
      lines: white,
      overlayLines: blue,
      spots: [
        { x: cx2, y: goalY - 110 },
        { x: cx2, y: cy2 }
      ],
      goals: [{ x: cx2 - 36.6, y: goalY, width: 73.2, height: 18 }],
      stripes
    };
  }
  const cx = W / 2;
  const cy = H / 2;
  const lines = [
    rectPath(0, 0, W, H),
    `M${r(cx)} 0V${r(H)}`,
    circlePath(cx, cy, 30),
    arcPath(0, cy, 60, -55, 55),
    arcPath(W, cy, 60, 125, 235),
    arcPath(0, 0, 8, 0, 90),
    arcPath(W, 0, 8, 90, 180),
    arcPath(0, H, 8, 270, 360),
    arcPath(W, H, 8, 180, 270)
  ].join(" ");
  return {
    lines,
    overlayLines: "",
    spots: [{ x: cx, y: cy }],
    goals: [
      { x: -12, y: cy - 15, width: 12, height: 30 },
      { x: W, y: cy - 15, width: 12, height: 30 }
    ],
    stripes
  };
}

// projects/trainlab/src/app/features/pizarra/board-shapes.ts
var INK = "#0e1f18";
var CREAM = "#f4f2ea";
var ORANGE = "#e2552b";
var VOLT = "#d7ff5f";
var CONE = "#f06a35";
var POLE = "#f6f4ec";
var YELLOW = "#f2b84b";
var BOARD_COLORS = [
  { value: "#1a73e8", label: "Azul" },
  { value: "#d64545", label: "Rojo" },
  { value: "#f2b84b", label: "Amarillo" },
  { value: "#2f9e5f", label: "Verde" },
  { value: "#b884ff", label: "Morado" },
  { value: "#f4f2ea", label: "Blanco" },
  { value: "#1f2937", label: "Negro" },
  { value: "#f97316", label: "Naranja" }
];
function round(n) {
  return Math.round(n * 10) / 10;
}
function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean.padEnd(6, "0").slice(0, 6);
  return [
    parseInt(full.slice(0, 2), 16),
    parseInt(full.slice(2, 4), 16),
    parseInt(full.slice(4, 6), 16)
  ];
}
function rgba(hex, alpha) {
  const [r2, g, b] = hexToRgb(hex);
  return `rgba(${r2}, ${g}, ${b}, ${alpha})`;
}
function shade(hex, amount) {
  const [r2, g, b] = hexToRgb(hex);
  const adjust = (value) => Math.max(
    0,
    Math.min(
      255,
      Math.round(amount >= 0 ? value + (255 - value) * amount : value * (1 + amount))
    )
  );
  const toHex = (value) => value.toString(16).padStart(2, "0");
  return `#${toHex(adjust(r2))}${toHex(adjust(g))}${toHex(adjust(b))}`;
}
function isLight(hex) {
  const [r2, g, b] = hexToRgb(hex);
  return (r2 * 299 + g * 587 + b * 114) / 1e3 > 150;
}
function arrowHead(x, y, ux, uy, size = 12) {
  const px = -uy;
  const py = ux;
  const baseX = x - ux * size;
  const baseY = y - uy * size;
  return `M${round(baseX + px * 6)} ${round(baseY + py * 6)}L${round(x)} ${round(y)}L${round(baseX - px * 6)} ${round(baseY - py * 6)}`;
}
function arrowGeometry(arrow) {
  const { x1, y1, x2, y2, kind } = arrow;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const length = Math.hypot(dx, dy) || 1;
  const ux = dx / length;
  const uy = dy / length;
  const px = -uy;
  const py = ux;
  if (kind === "curve-left" || kind === "curve-right") {
    const side = kind === "curve-left" ? 1 : -1;
    const bend = length * 0.34 * side;
    const cx = (x1 + x2) / 2 - uy * bend;
    const cy = (y1 + y2) / 2 + ux * bend;
    const tx = x2 - cx;
    const ty = y2 - cy;
    const tlen = Math.hypot(tx, ty) || 1;
    const tux = tx / tlen;
    const tuy = ty / tlen;
    const endX2 = x2 - tux * 10;
    const endY2 = y2 - tuy * 10;
    const points = [];
    const steps = 12;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const inv = 1 - t;
      points.push([
        round(inv * inv * x1 + 2 * inv * t * cx + t * t * x2),
        round(inv * inv * y1 + 2 * inv * t * cy + t * t * y2)
      ]);
    }
    return {
      path: `M${round(x1)} ${round(y1)}Q${round(cx)} ${round(cy)} ${round(endX2)} ${round(endY2)}`,
      heads: [arrowHead(x2, y2, tux, tuy)],
      points
    };
  }
  if (kind === "double") {
    const startX = x1 + ux * 10;
    const startY = y1 + uy * 10;
    const endX2 = x2 - ux * 10;
    const endY2 = y2 - uy * 10;
    return {
      path: `M${round(startX)} ${round(startY)}L${round(endX2)} ${round(endY2)}`,
      heads: [arrowHead(x2, y2, ux, uy), arrowHead(x1, y1, -ux, -uy)],
      points: [
        [x1, y1],
        [x2, y2]
      ]
    };
  }
  if (kind === "dribble") {
    const steps = Math.max(4, Math.round(length / 16));
    const amp = 6;
    const points = [[x1, y1]];
    const path = [`M${round(x1)} ${round(y1)}`];
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const side = i % 2 === 0 ? 1 : -1;
      const fade = Math.sin(Math.PI * t);
      const cx = x1 + dx * t + px * amp * side * fade;
      const cy = y1 + dy * t + py * amp * side * fade;
      path.push(`L${round(cx)} ${round(cy)}`);
      points.push([round(cx), round(cy)]);
    }
    return {
      path: path.join(" "),
      heads: [arrowHead(x2, y2, ux, uy)],
      points
    };
  }
  const endX = x2 - ux * 10;
  const endY = y2 - uy * 10;
  return {
    path: `M${round(x1)} ${round(y1)}L${round(endX)} ${round(endY)}`,
    heads: [arrowHead(x2, y2, ux, uy)],
    points: [
      [x1, y1],
      [x2, y2]
    ]
  };
}
function materialShapes(m) {
  const transform = `translate(${round(m.x)} ${round(m.y)}) rotate(${round(m.rotation)})`;
  const base = { transform };
  const stroke = INK;
  const shadow = "rgba(0, 0, 0, 0.28)";
  const custom = m.color;
  const colorFor = (fallback) => custom ?? fallback;
  switch (m.kind) {
    case "cone": {
      const color = colorFor(CONE);
      return [
        __spreadProps(__spreadValues({}, base), { tag: "ellipse", cx: 3, cy: 12, rx: 13, ry: 4.5, fill: shadow }),
        __spreadProps(__spreadValues({}, base), {
          tag: "path",
          d: "M-9 11L0 -14L9 11Z",
          fill: color,
          stroke,
          strokeWidth: 1.3,
          join: "round"
        }),
        __spreadProps(__spreadValues({}, base), { tag: "path", d: "M0 -14L9 11L2 13Z", fill: shade(color, -0.22) }),
        __spreadProps(__spreadValues({}, base), { tag: "path", d: "M-4.5 -2H4.5", stroke: "#fff", strokeWidth: 3, cap: "round" }),
        __spreadProps(__spreadValues({}, base), { tag: "path", d: "M-13 12H13", stroke, strokeWidth: 1.5, cap: "round" })
      ];
    }
    case "flat-cone": {
      const color = colorFor(YELLOW);
      return [
        __spreadProps(__spreadValues({}, base), { tag: "ellipse", cx: 1.5, cy: 3, rx: 10, ry: 5, fill: shadow }),
        __spreadProps(__spreadValues({}, base), {
          tag: "circle",
          cx: 0,
          cy: 0,
          r: 9,
          fill: shade(color, -0.25),
          stroke,
          strokeWidth: 1.2
        }),
        __spreadProps(__spreadValues({}, base), { tag: "circle", cx: 0, cy: -1.5, r: 7.5, fill: color, stroke, strokeWidth: 1 }),
        __spreadProps(__spreadValues({}, base), { tag: "circle", cx: -1, cy: -3.5, r: 3.2, fill: "rgba(255,255,255,0.35)" })
      ];
    }
    case "disc": {
      const color = colorFor("#2f9e5f");
      return [
        __spreadProps(__spreadValues({}, base), { tag: "ellipse", cx: 1.5, cy: 4, rx: 12, ry: 5, fill: shadow }),
        __spreadProps(__spreadValues({}, base), {
          tag: "ellipse",
          cx: 0,
          cy: 1.5,
          rx: 11,
          ry: 5.5,
          fill: shade(color, -0.28),
          stroke,
          strokeWidth: 1.2
        }),
        __spreadProps(__spreadValues({}, base), {
          tag: "ellipse",
          cx: 0,
          cy: -0.5,
          rx: 11,
          ry: 5.5,
          fill: color,
          stroke,
          strokeWidth: 1
        }),
        __spreadProps(__spreadValues({}, base), {
          tag: "ellipse",
          cx: 0,
          cy: -0.5,
          rx: 5,
          ry: 2.4,
          fill: "rgba(255,255,255,0.45)"
        })
      ];
    }
    case "flag": {
      const color = colorFor(YELLOW);
      return [
        __spreadProps(__spreadValues({}, base), { tag: "ellipse", cx: 0, cy: 20, rx: 9, ry: 3.4, fill: shadow }),
        __spreadProps(__spreadValues({}, base), { tag: "path", d: "M-5 20V-19", stroke: CREAM, strokeWidth: 2.6, cap: "round" }),
        __spreadProps(__spreadValues({}, base), {
          tag: "path",
          d: "M-5 -19C3 -22 7 -13 17 -16L15 -2C6 1 2 -8 -5 -5Z",
          fill: color,
          stroke,
          strokeWidth: 1.2,
          join: "round"
        }),
        __spreadProps(__spreadValues({}, base), {
          tag: "path",
          d: "M-5 -19C3 -22 7 -13 17 -16",
          stroke: "rgba(255,255,255,0.5)",
          strokeWidth: 1.4,
          cap: "round"
        }),
        __spreadProps(__spreadValues({}, base), { tag: "path", d: "M-8 21H8", stroke, strokeWidth: 1.4, cap: "round" })
      ];
    }
    case "pole": {
      const color = colorFor(ORANGE);
      return [
        __spreadProps(__spreadValues({}, base), { tag: "ellipse", cx: 2, cy: 21, rx: 10, ry: 3.4, fill: shadow }),
        __spreadProps(__spreadValues({}, base), {
          tag: "rect",
          x: -4,
          y: -21,
          w: 8,
          h: 42,
          rx: 4,
          fill: POLE,
          stroke,
          strokeWidth: 1.3
        }),
        __spreadProps(__spreadValues({}, base), {
          tag: "rect",
          x: -4,
          y: -21,
          w: 8,
          h: 13,
          rx: 4,
          fill: color,
          stroke,
          strokeWidth: 1.3
        }),
        __spreadProps(__spreadValues({}, base), {
          tag: "path",
          d: "M-1 -18V-12",
          stroke: "rgba(255,255,255,0.55)",
          strokeWidth: 1.4,
          cap: "round"
        }),
        __spreadProps(__spreadValues({}, base), {
          tag: "ellipse",
          cx: 0,
          cy: 21,
          rx: 8,
          ry: 2.6,
          fill: shade(color, -0.3),
          stroke,
          strokeWidth: 1.2
        })
      ];
    }
    case "hurdle": {
      const color = colorFor(ORANGE);
      return [
        __spreadProps(__spreadValues({}, base), { tag: "ellipse", cx: 2, cy: 13, rx: 16, ry: 4, fill: shadow }),
        __spreadProps(__spreadValues({}, base), {
          tag: "path",
          d: "M-13 12V-8M13 12V-8",
          stroke: CREAM,
          strokeWidth: 3.2,
          cap: "round"
        }),
        __spreadProps(__spreadValues({}, base), { tag: "path", d: "M-13 -4H13", stroke: color, strokeWidth: 4.4, cap: "round" }),
        __spreadProps(__spreadValues({}, base), { tag: "path", d: "M-4 -4H4", stroke: CREAM, strokeWidth: 2, cap: "round" }),
        __spreadProps(__spreadValues({}, base), {
          tag: "path",
          d: "M-16 13H-9M9 13H16",
          stroke: CREAM,
          strokeWidth: 2.4,
          cap: "round"
        })
      ];
    }
    case "ladder": {
      const color = colorFor(YELLOW);
      return [
        __spreadProps(__spreadValues({}, base), {
          tag: "rect",
          x: -17,
          y: -10,
          w: 34,
          h: 20,
          rx: 3,
          fill: "rgba(0,0,0,0.25)",
          transform: `translate(${round(m.x + 2)} ${round(m.y + 3)}) rotate(${round(m.rotation)})`
        }),
        __spreadProps(__spreadValues({}, base), {
          tag: "rect",
          x: -17,
          y: -10,
          w: 34,
          h: 20,
          rx: 2,
          fill: "none",
          stroke: color,
          strokeWidth: 2.2
        }),
        __spreadProps(__spreadValues({}, base), {
          tag: "path",
          d: "M-9 -10V10M0 -10V10M9 -10V10",
          stroke: color,
          strokeWidth: 1.9
        }),
        __spreadProps(__spreadValues({}, base), {
          tag: "path",
          d: "M-17 -10H17",
          stroke: shade(color, 0.35),
          strokeWidth: 1.2,
          cap: "round"
        })
      ];
    }
    case "mannequin": {
      const color = colorFor(CREAM);
      return [
        __spreadProps(__spreadValues({}, base), { tag: "ellipse", cx: 2, cy: 20, rx: 13, ry: 4, fill: shadow }),
        __spreadProps(__spreadValues({}, base), { tag: "path", d: "M-10 20H10", stroke: INK, strokeWidth: 2, cap: "round" }),
        __spreadProps(__spreadValues({}, base), { tag: "circle", cx: 0, cy: -12, r: 5, fill: color, stroke, strokeWidth: 1.2 }),
        __spreadProps(__spreadValues({}, base), {
          tag: "path",
          d: "M-9 0a9 9 0 0 1 18 0v7h-5l-2 11h-4l-2 -11H-9Z",
          fill: color,
          stroke,
          strokeWidth: 1.2,
          join: "round"
        }),
        __spreadProps(__spreadValues({}, base), { tag: "path", d: "M-7 -2C-2 -5 2 -5 7 -2L5 2H-5Z", fill: shade(color, -0.18) }),
        __spreadProps(__spreadValues({}, base), {
          tag: "path",
          d: "M0 -2V20",
          stroke: "rgba(14,31,24,0.35)",
          strokeWidth: 1,
          cap: "round"
        })
      ];
    }
    case "mannequin-wall": {
      const color = colorFor(CREAM);
      const shapes = [];
      for (const offset of [-21, 0, 21]) {
        const t = `translate(${round(m.x)} ${round(m.y)}) rotate(${round(m.rotation)}) translate(${offset} 0) scale(0.72)`;
        shapes.push(
          { tag: "ellipse", cx: 2, cy: 20, rx: 11, ry: 3.5, fill: shadow, transform: t },
          {
            tag: "circle",
            cx: 0,
            cy: -12,
            r: 5,
            fill: color,
            stroke,
            strokeWidth: 1.2,
            transform: t
          },
          {
            tag: "path",
            d: "M-9 0a9 9 0 0 1 18 0v8h-5l-2 10h-4l-2 -10H-9Z",
            fill: color,
            stroke,
            strokeWidth: 1.2,
            join: "round",
            transform: t
          },
          {
            tag: "path",
            d: "M-7 -2C-2 -5 2 -5 7 -2L5 2H-5Z",
            fill: shade(color, -0.18),
            transform: t
          }
        );
      }
      return shapes;
    }
    case "goal": {
      const color = colorFor(CREAM);
      const paths = [
        __spreadProps(__spreadValues({}, base), { tag: "ellipse", cx: 3, cy: 17, rx: 31, ry: 4.5, fill: shadow }),
        __spreadProps(__spreadValues({}, base), {
          tag: "path",
          d: "M-28 13V-9H28V13",
          stroke: color,
          strokeWidth: 3.6,
          fill: "none",
          cap: "round",
          join: "round"
        }),
        __spreadProps(__spreadValues({}, base), {
          tag: "path",
          d: "M-28 -9L-22 13M-18 -9L-12 13M-8 -9L-2 13M2 -9L8 13M12 -9L18 13M22 -9L28 5",
          stroke: "rgba(244,242,234,0.55)",
          strokeWidth: 0.9
        }),
        __spreadProps(__spreadValues({}, base), {
          tag: "path",
          d: "M-27 -3L-13 13M-27 3L-20 13M-11 -9L3 13M1 -9L15 13M13 -9L27 13M25 -9L28 -4",
          stroke: "rgba(244,242,234,0.35)",
          strokeWidth: 0.9
        }),
        __spreadProps(__spreadValues({}, base), {
          tag: "path",
          d: "M-28 -9H28",
          stroke: shade(color, 0.15),
          strokeWidth: 2.2,
          cap: "round"
        })
      ];
      return paths;
    }
    case "mini-goal": {
      const color = colorFor(CREAM);
      return [
        __spreadProps(__spreadValues({}, base), { tag: "ellipse", cx: 2, cy: 9, rx: 19, ry: 3, fill: shadow }),
        __spreadProps(__spreadValues({}, base), {
          tag: "path",
          d: "M-17 8V-7H17V8",
          stroke: color,
          strokeWidth: 2.8,
          fill: "none",
          cap: "round",
          join: "round"
        }),
        __spreadProps(__spreadValues({}, base), {
          tag: "path",
          d: "M-17 -7L-12 8M-9 -7L-4 8M0 -7L5 8M9 -7L14 8M15 -7L17 0",
          stroke: "rgba(244,242,234,0.5)",
          strokeWidth: 0.9
        }),
        __spreadProps(__spreadValues({}, base), {
          tag: "path",
          d: "M-17 -2L-11 8M-17 3L-15 8M-5 -7L1 8M4 -7L10 8M13 -7L17 0",
          stroke: "rgba(244,242,234,0.32)",
          strokeWidth: 0.9
        })
      ];
    }
    case "ring": {
      const color = colorFor(YELLOW);
      return [
        __spreadProps(__spreadValues({}, base), { tag: "ellipse", cx: 2, cy: 4, rx: 13, ry: 8, fill: shadow }),
        __spreadProps(__spreadValues({}, base), {
          tag: "circle",
          cx: 0,
          cy: 0,
          r: 11,
          fill: "none",
          stroke: shade(color, -0.25),
          strokeWidth: 4.4
        }),
        __spreadProps(__spreadValues({}, base), {
          tag: "circle",
          cx: 0,
          cy: 0,
          r: 11,
          fill: "none",
          stroke: color,
          strokeWidth: 3.4
        }),
        __spreadProps(__spreadValues({}, base), {
          tag: "path",
          d: "M-8 -5A10 10 0 0 1 5 -9",
          stroke: "rgba(255,255,255,0.5)",
          strokeWidth: 1.4,
          cap: "round",
          fill: "none"
        })
      ];
    }
  }
}
function ballShapes(element) {
  const { x, y } = element;
  const points = Array.from({ length: 5 }, (_, i) => {
    const angle = (-90 + i * 72) * (Math.PI / 180);
    return [round(x + Math.cos(angle) * 3.4), round(y + Math.sin(angle) * 3.4)];
  });
  const pentagon = `M${points.map(([px, py]) => `${px} ${py}`).join("L")}Z`;
  const lines = Array.from({ length: 5 }, (_, i) => {
    const angle = (-90 + i * 72) * (Math.PI / 180);
    const sx = x + Math.cos(angle) * 4.6;
    const sy = y + Math.sin(angle) * 4.6;
    const ex = x + Math.cos(angle) * 6.8;
    const ey = y + Math.sin(angle) * 6.8;
    return `M${round(sx)} ${round(sy)}L${round(ex)} ${round(ey)}`;
  }).join(" ");
  return [
    { tag: "ellipse", cx: x + 1.5, cy: y + 3, rx: 7.5, ry: 3.2, fill: "rgba(0,0,0,0.25)" },
    { tag: "circle", cx: x, cy: y, r: 7.4, fill: "#ffffff", stroke: INK, strokeWidth: 1.5 },
    { tag: "path", d: pentagon, fill: INK },
    { tag: "path", d: lines, stroke: INK, strokeWidth: 1.1, cap: "round" },
    {
      tag: "path",
      d: `M${round(x - 5)} ${round(y - 3)}A6 6 0 0 1 ${round(x + 1)} ${round(y - 5.5)}`,
      stroke: "rgba(255,255,255,0.8)",
      strokeWidth: 1,
      cap: "round",
      fill: "none"
    }
  ];
}
function freehandShapes(element) {
  if (element.points.length === 0) return [];
  const path = element.points.map(([px, py], index) => `${index === 0 ? "M" : "L"}${round(px)} ${round(py)}`).join(" ");
  return [
    {
      tag: "path",
      d: path,
      fill: "none",
      stroke: element.color ?? CREAM,
      strokeWidth: element.width ?? 3.4,
      cap: "round",
      join: "round"
    }
  ];
}
function elementShapes(element) {
  switch (element.type) {
    case "player": {
      const fill = element.color ?? (element.side === "home" ? CREAM : element.side === "away" ? ORANGE : VOLT);
      const text = isLight(fill) ? INK : "#fff";
      const shapes = [
        {
          tag: "ellipse",
          cx: element.x + 2,
          cy: element.y + 17,
          rx: 15,
          ry: 4.5,
          fill: "rgba(0,0,0,0.25)"
        },
        { tag: "circle", cx: element.x, cy: element.y, r: 16, fill, stroke: INK, strokeWidth: 2 },
        {
          tag: "path",
          d: `M${round(element.x - 11)} ${round(element.y - 6)}A13 13 0 0 1 ${round(element.x + 5)} ${round(element.y - 12)}`,
          stroke: "rgba(255,255,255,0.4)",
          strokeWidth: 1.3,
          cap: "round",
          fill: "none"
        },
        {
          tag: "text",
          x: element.x,
          y: element.y + 6.5,
          text: String(element.number),
          fill: text,
          size: 19,
          weight: 800,
          anchor: "middle",
          family: "Barlow Condensed, sans-serif"
        }
      ];
      if (element.label) {
        const label = element.label.slice(0, 16);
        shapes.push(
          {
            tag: "text",
            x: element.x,
            y: element.y + 31,
            text: label,
            fill: INK,
            stroke: INK,
            strokeWidth: 3,
            size: 13,
            weight: 700,
            anchor: "middle",
            family: "Inter, sans-serif"
          },
          {
            tag: "text",
            x: element.x,
            y: element.y + 31,
            text: label,
            fill: "#fff",
            size: 13,
            weight: 700,
            anchor: "middle",
            family: "Inter, sans-serif"
          }
        );
      }
      return shapes;
    }
    case "ball":
      return ballShapes(element);
    case "material":
      return materialShapes(element);
    case "arrow": {
      const geo = arrowGeometry(element);
      const dash = element.kind === "run" ? "9 7" : void 0;
      const color = element.color ?? CREAM;
      const shapes = [
        {
          tag: "path",
          d: geo.path,
          stroke: color,
          strokeWidth: 3,
          dash,
          cap: "round",
          join: "round"
        }
      ];
      for (const head of geo.heads) {
        shapes.push({
          tag: "path",
          d: head,
          stroke: color,
          strokeWidth: 3,
          cap: "round",
          join: "round"
        });
      }
      return shapes;
    }
    case "line":
      return [
        {
          tag: "path",
          d: `M${round(element.x1)} ${round(element.y1)}L${round(element.x2)} ${round(element.y2)}`,
          stroke: element.color ?? CREAM,
          strokeWidth: 2.6,
          dash: element.dashed ? "9 7" : void 0,
          cap: "round"
        }
      ];
    case "freehand":
      return freehandShapes(element);
    case "zone": {
      const color = element.color ?? VOLT;
      if (element.kind === "circle") {
        return [
          {
            tag: "ellipse",
            cx: element.x + element.w / 2,
            cy: element.y + element.h / 2,
            rx: Math.abs(element.w) / 2,
            ry: Math.abs(element.h) / 2,
            fill: rgba(color, 0.16),
            stroke: color,
            strokeWidth: 2,
            dash: "8 6"
          }
        ];
      }
      return [
        {
          tag: "rect",
          x: Math.min(element.x, element.x + element.w),
          y: Math.min(element.y, element.y + element.h),
          w: Math.abs(element.w),
          h: Math.abs(element.h),
          rx: 10,
          fill: rgba(color, 0.16),
          stroke: color,
          strokeWidth: 2,
          dash: "8 6"
        }
      ];
    }
    case "text":
      return [
        {
          tag: "text",
          x: element.x,
          y: element.y,
          text: element.text,
          fill: "#fff",
          stroke: "rgba(11,23,18,0.45)",
          strokeWidth: 2,
          size: element.size,
          weight: 700,
          anchor: "middle",
          family: "Barlow Condensed, sans-serif"
        }
      ];
  }
}

// projects/trainlab/src/app/features/pizarra/board-preview.ts
var _forTrack0 = ($index, $item) => $item.id;
function BoardPreviewComponent_Conditional_2_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElement(0, "rect", 5);
  }
  if (rf & 2) {
    const x_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("x", x_r1)("width", ctx_r1.markings().stripes.stripeWidth)("height", ctx_r1.spec().height)("fill", ctx_r1.palette().alt);
  }
}
function BoardPreviewComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, BoardPreviewComponent_Conditional_2_For_1_Template, 1, 4, "rect", 5, \u0275\u0275repeaterTrackByIdentity);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r1.stripeXs());
  }
}
function BoardPreviewComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElement(0, "path", 2);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275attribute("d", ctx_r1.markings().overlayLines)("stroke", ctx_r1.palette().overlayColor);
  }
}
function BoardPreviewComponent_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElement(0, "circle", 3);
  }
  if (rf & 2) {
    const spot_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275attribute("cx", spot_r3.x)("cy", spot_r3.y)("fill", ctx_r1.palette().line);
  }
}
function BoardPreviewComponent_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElement(0, "rect", 4);
  }
  if (rf & 2) {
    const goal_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275attribute("x", goal_r4.x)("y", goal_r4.y)("width", goal_r4.width)("height", goal_r4.height)("stroke", ctx_r1.palette().line);
  }
}
function BoardPreviewComponent_For_10_For_1_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElement(0, "circle");
  }
  if (rf & 2) {
    const s_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("cx", s_r5.cx)("cy", s_r5.cy)("r", s_r5.r)("fill", s_r5.fill)("stroke", s_r5.stroke)("stroke-width", s_r5.strokeWidth)("opacity", s_r5.opacity)("transform", s_r5.transform);
  }
}
function BoardPreviewComponent_For_10_For_1_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElement(0, "ellipse");
  }
  if (rf & 2) {
    const s_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("cx", s_r5.cx)("cy", s_r5.cy)("rx", s_r5.rx)("ry", s_r5.ry)("fill", s_r5.fill)("stroke", s_r5.stroke)("stroke-width", s_r5.strokeWidth)("stroke-dasharray", s_r5.dash)("transform", s_r5.transform);
  }
}
function BoardPreviewComponent_For_10_For_1_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElement(0, "rect");
  }
  if (rf & 2) {
    const s_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("x", s_r5.x)("y", s_r5.y)("width", s_r5.w)("height", s_r5.h)("rx", s_r5.rx)("fill", s_r5.fill)("stroke", s_r5.stroke)("stroke-width", s_r5.strokeWidth)("stroke-dasharray", s_r5.dash)("transform", s_r5.transform);
  }
}
function BoardPreviewComponent_For_10_For_1_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElement(0, "path");
  }
  if (rf & 2) {
    const s_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("d", s_r5.d)("fill", s_r5.fill ?? "none")("stroke", s_r5.stroke)("stroke-width", s_r5.strokeWidth)("stroke-dasharray", s_r5.dash)("stroke-linecap", s_r5.cap)("stroke-linejoin", s_r5.join)("opacity", s_r5.opacity)("transform", s_r5.transform);
  }
}
function BoardPreviewComponent_For_10_For_1_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElementStart(0, "text");
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const s_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("x", s_r5.x)("y", s_r5.y)("fill", s_r5.fill)("stroke", s_r5.stroke)("stroke-width", s_r5.strokeWidth)("font-size", s_r5.size)("font-weight", s_r5.weight)("text-anchor", s_r5.anchor)("font-family", s_r5.family)("transform", s_r5.transform);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", s_r5.text, " ");
  }
}
function BoardPreviewComponent_For_10_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, BoardPreviewComponent_For_10_For_1_Case_0_Template, 1, 8, "circle")(1, BoardPreviewComponent_For_10_For_1_Case_1_Template, 1, 9, "ellipse")(2, BoardPreviewComponent_For_10_For_1_Case_2_Template, 1, 10, "rect")(3, BoardPreviewComponent_For_10_For_1_Case_3_Template, 1, 9, "path")(4, BoardPreviewComponent_For_10_For_1_Case_4_Template, 2, 11, "text");
  }
  if (rf & 2) {
    let tmp_20_0;
    const s_r5 = ctx.$implicit;
    \u0275\u0275conditional((tmp_20_0 = s_r5.tag) === "circle" ? 0 : tmp_20_0 === "ellipse" ? 1 : tmp_20_0 === "rect" ? 2 : tmp_20_0 === "path" ? 3 : tmp_20_0 === "text" ? 4 : -1);
  }
}
function BoardPreviewComponent_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, BoardPreviewComponent_For_10_For_1_Template, 5, 1, null, null, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const element_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r1.shapes(element_r6));
  }
}
var BoardPreviewComponent = class _BoardPreviewComponent {
  doc = input.required(
    ...ngDevMode ? [{ debugName: "doc" }] : (
      /* istanbul ignore next */
      []
    )
  );
  spec = computed(
    () => FIELD_SPECS[this.doc().field],
    ...ngDevMode ? [{ debugName: "spec" }] : (
      /* istanbul ignore next */
      []
    )
  );
  palette = computed(
    () => fieldPalette(this.doc().field),
    ...ngDevMode ? [{ debugName: "palette" }] : (
      /* istanbul ignore next */
      []
    )
  );
  markings = computed(
    () => buildField(this.doc().field),
    ...ngDevMode ? [{ debugName: "markings" }] : (
      /* istanbul ignore next */
      []
    )
  );
  viewBox = computed(
    () => {
      const s = this.spec();
      return `-28 -28 ${s.width + 56} ${s.height + 56}`;
    },
    ...ngDevMode ? [{ debugName: "viewBox" }] : (
      /* istanbul ignore next */
      []
    )
  );
  stripeXs = computed(
    () => {
      const s = this.markings().stripes;
      if (!s.count)
        return [];
      return Array.from({ length: s.count }, (_, i) => i * s.stripeWidth).filter((_, i) => i % 2 === 1);
    },
    ...ngDevMode ? [{ debugName: "stripeXs" }] : (
      /* istanbul ignore next */
      []
    )
  );
  shapes(element) {
    return elementShapes(element);
  }
  static \u0275fac = function BoardPreviewComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _BoardPreviewComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BoardPreviewComponent, selectors: [["tl-board-preview"]], inputs: { doc: [1, "doc"] }, decls: 11, vars: 9, consts: [["preserveAspectRatio", "xMidYMid meet", "aria-hidden", "true", 1, "preview"], ["fill", "none", "stroke-width", "2.4"], ["fill", "none", "stroke-opacity", "0.95", "stroke-width", "2.2"], ["r", "3.2", "fill-opacity", "0.82"], ["fill", "none", "stroke-opacity", "0.72", "stroke-width", "2.2"], ["y", "0"]], template: function BoardPreviewComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(0, "svg", 0);
      \u0275\u0275domElement(1, "rect");
      \u0275\u0275conditionalCreate(2, BoardPreviewComponent_Conditional_2_Template, 2, 0);
      \u0275\u0275domElement(3, "path", 1);
      \u0275\u0275conditionalCreate(4, BoardPreviewComponent_Conditional_4_Template, 1, 2, "path", 2);
      \u0275\u0275repeaterCreate(5, BoardPreviewComponent_For_6_Template, 1, 3, "circle", 3, \u0275\u0275repeaterTrackByIndex);
      \u0275\u0275repeaterCreate(7, BoardPreviewComponent_For_8_Template, 1, 5, "rect", 4, \u0275\u0275repeaterTrackByIndex);
      \u0275\u0275repeaterCreate(9, BoardPreviewComponent_For_10_Template, 2, 0, null, null, _forTrack0);
      \u0275\u0275domElementEnd();
    }
    if (rf & 2) {
      \u0275\u0275attribute("viewBox", ctx.viewBox());
      \u0275\u0275advance();
      \u0275\u0275attribute("width", ctx.spec().width)("height", ctx.spec().height)("fill", ctx.palette().surface);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.palette().stripes ? 2 : -1);
      \u0275\u0275advance();
      \u0275\u0275attribute("d", ctx.markings().lines)("stroke", ctx.palette().line)("stroke-opacity", ctx.palette().lineOpacity);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.markings().overlayLines ? 4 : -1);
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.markings().spots);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.markings().goals);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.doc().elements);
    }
  }, styles: ["\n[_nghost-%COMP%] {\n  position: absolute;\n  inset: 0;\n  display: block;\n}\n.preview[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n}"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BoardPreviewComponent, [{
    type: Component,
    args: [{ selector: "tl-board-preview", standalone: true, template: `
    <svg
      class="preview"
      [attr.viewBox]="viewBox()"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <rect
        [attr.width]="spec().width"
        [attr.height]="spec().height"
        [attr.fill]="palette().surface"
      />
      @if (palette().stripes) {
        @for (x of stripeXs(); track x) {
          <rect
            [attr.x]="x"
            y="0"
            [attr.width]="markings().stripes.stripeWidth"
            [attr.height]="spec().height"
            [attr.fill]="palette().alt"
          />
        }
      }
      <path
        [attr.d]="markings().lines"
        fill="none"
        [attr.stroke]="palette().line"
        [attr.stroke-opacity]="palette().lineOpacity"
        stroke-width="2.4"
      />
      @if (markings().overlayLines) {
        <path
          [attr.d]="markings().overlayLines"
          fill="none"
          [attr.stroke]="palette().overlayColor"
          stroke-opacity="0.95"
          stroke-width="2.2"
        />
      }
      @for (spot of markings().spots; track $index) {
        <circle
          [attr.cx]="spot.x"
          [attr.cy]="spot.y"
          r="3.2"
          [attr.fill]="palette().line"
          fill-opacity="0.82"
        />
      }
      @for (goal of markings().goals; track $index) {
        <rect
          [attr.x]="goal.x"
          [attr.y]="goal.y"
          [attr.width]="goal.width"
          [attr.height]="goal.height"
          fill="none"
          [attr.stroke]="palette().line"
          stroke-opacity="0.72"
          stroke-width="2.2"
        />
      }
      @for (element of doc().elements; track element.id) {
        @for (s of shapes(element); track $index) {
          @switch (s.tag) {
            @case ('circle') {
              <circle
                [attr.cx]="s.cx"
                [attr.cy]="s.cy"
                [attr.r]="s.r"
                [attr.fill]="s.fill"
                [attr.stroke]="s.stroke"
                [attr.stroke-width]="s.strokeWidth"
                [attr.opacity]="s.opacity"
                [attr.transform]="s.transform"
              />
            }
            @case ('ellipse') {
              <ellipse
                [attr.cx]="s.cx"
                [attr.cy]="s.cy"
                [attr.rx]="s.rx"
                [attr.ry]="s.ry"
                [attr.fill]="s.fill"
                [attr.stroke]="s.stroke"
                [attr.stroke-width]="s.strokeWidth"
                [attr.stroke-dasharray]="s.dash"
                [attr.transform]="s.transform"
              />
            }
            @case ('rect') {
              <rect
                [attr.x]="s.x"
                [attr.y]="s.y"
                [attr.width]="s.w"
                [attr.height]="s.h"
                [attr.rx]="s.rx"
                [attr.fill]="s.fill"
                [attr.stroke]="s.stroke"
                [attr.stroke-width]="s.strokeWidth"
                [attr.stroke-dasharray]="s.dash"
                [attr.transform]="s.transform"
              />
            }
            @case ('path') {
              <path
                [attr.d]="s.d"
                [attr.fill]="s.fill ?? 'none'"
                [attr.stroke]="s.stroke"
                [attr.stroke-width]="s.strokeWidth"
                [attr.stroke-dasharray]="s.dash"
                [attr.stroke-linecap]="s.cap"
                [attr.stroke-linejoin]="s.join"
                [attr.opacity]="s.opacity"
                [attr.transform]="s.transform"
              />
            }
            @case ('text') {
              <text
                [attr.x]="s.x"
                [attr.y]="s.y"
                [attr.fill]="s.fill"
                [attr.stroke]="s.stroke"
                [attr.stroke-width]="s.strokeWidth"
                [attr.font-size]="s.size"
                [attr.font-weight]="s.weight"
                [attr.text-anchor]="s.anchor"
                [attr.font-family]="s.family"
                [attr.transform]="s.transform"
              >
                {{ s.text }}
              </text>
            }
          }
        }
      }
    </svg>
  `, changeDetection: ChangeDetectionStrategy.OnPush, styles: ["/* angular:styles/component:scss;3ff03d44e857353b;F:\\Proyectos\\EntrenoLab-Comercial\\projects\\trainlab\\src\\app\\features\\pizarra\\board-preview.ts */\n:host {\n  position: absolute;\n  inset: 0;\n  display: block;\n}\n.preview {\n  display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n}\n"] }]
  }], null, { doc: [{ type: Input, args: [{ isSignal: true, alias: "doc", required: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BoardPreviewComponent, { className: "BoardPreviewComponent", filePath: "projects/trainlab/src/app/features/pizarra/board-preview.ts", lineNumber: 161 });
})();

export {
  FIELD_SPECS,
  FIELD_LIST,
  fieldPalette,
  buildField,
  BOARD_COLORS,
  arrowGeometry,
  elementShapes,
  BoardPreviewComponent
};

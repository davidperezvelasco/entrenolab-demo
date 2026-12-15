import {
  takeUntilDestroyed
} from "./chunk-5T23VVXK.js";
import {
  BOARD_COLORS,
  BoardPreviewComponent,
  FIELD_LIST,
  FIELD_SPECS,
  arrowGeometry,
  buildField,
  elementShapes,
  fieldPalette
} from "./chunk-5YWBEQYX.js";
import {
  ActivatedRoute,
  Router,
  RouterLink
} from "./chunk-4RX2FWVT.js";
import {
  SheetComponent,
  ToastService
} from "./chunk-2HH6LCVI.js";
import {
  CATEGORIES,
  WorkspaceStore,
  newId,
  todayIso
} from "./chunk-NYFR6DZG.js";
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  HostListener,
  IconComponent,
  Input,
  ViewChild,
  __spreadProps,
  __spreadValues,
  computed,
  inject,
  input,
  setClassMetadata,
  signal,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction2,
  ɵɵqueryAdvance,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵresolveWindow,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuerySignal
} from "./chunk-3NWPBVNG.js";

// projects/trainlab/src/app/shared/shape-preview.ts
function ShapePreviewComponent_For_2_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElement(0, "circle");
  }
  if (rf & 2) {
    const s_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("cx", s_r1.cx)("cy", s_r1.cy)("r", s_r1.r)("fill", s_r1.fill)("stroke", s_r1.stroke)("stroke-width", s_r1.strokeWidth)("opacity", s_r1.opacity)("transform", s_r1.transform);
  }
}
function ShapePreviewComponent_For_2_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElement(0, "ellipse");
  }
  if (rf & 2) {
    const s_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("cx", s_r1.cx)("cy", s_r1.cy)("rx", s_r1.rx)("ry", s_r1.ry)("fill", s_r1.fill)("stroke", s_r1.stroke)("stroke-width", s_r1.strokeWidth)("stroke-dasharray", s_r1.dash)("transform", s_r1.transform);
  }
}
function ShapePreviewComponent_For_2_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElement(0, "rect");
  }
  if (rf & 2) {
    const s_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("x", s_r1.x)("y", s_r1.y)("width", s_r1.w)("height", s_r1.h)("rx", s_r1.rx)("fill", s_r1.fill)("stroke", s_r1.stroke)("stroke-width", s_r1.strokeWidth)("stroke-dasharray", s_r1.dash)("transform", s_r1.transform);
  }
}
function ShapePreviewComponent_For_2_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElement(0, "path");
  }
  if (rf & 2) {
    const s_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("d", s_r1.d)("fill", s_r1.fill ?? "none")("stroke", s_r1.stroke)("stroke-width", s_r1.strokeWidth)("stroke-dasharray", s_r1.dash)("stroke-linecap", s_r1.cap)("stroke-linejoin", s_r1.join)("opacity", s_r1.opacity)("transform", s_r1.transform);
  }
}
function ShapePreviewComponent_For_2_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElementStart(0, "text");
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const s_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("x", s_r1.x)("y", s_r1.y)("fill", s_r1.fill)("stroke", s_r1.stroke)("stroke-width", s_r1.strokeWidth)("font-size", s_r1.size)("font-weight", s_r1.weight)("text-anchor", s_r1.anchor)("font-family", s_r1.family)("transform", s_r1.transform);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", s_r1.text, " ");
  }
}
function ShapePreviewComponent_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, ShapePreviewComponent_For_2_Case_0_Template, 1, 8, "circle")(1, ShapePreviewComponent_For_2_Case_1_Template, 1, 9, "ellipse")(2, ShapePreviewComponent_For_2_Case_2_Template, 1, 10, "rect")(3, ShapePreviewComponent_For_2_Case_3_Template, 1, 9, "path")(4, ShapePreviewComponent_For_2_Case_4_Template, 2, 11, "text");
  }
  if (rf & 2) {
    let tmp_10_0;
    const s_r1 = ctx.$implicit;
    \u0275\u0275conditional((tmp_10_0 = s_r1.tag) === "circle" ? 0 : tmp_10_0 === "ellipse" ? 1 : tmp_10_0 === "rect" ? 2 : tmp_10_0 === "path" ? 3 : tmp_10_0 === "text" ? 4 : -1);
  }
}
var ShapePreviewComponent = class _ShapePreviewComponent {
  shapes = input.required(
    ...ngDevMode ? [{ debugName: "shapes" }] : (
      /* istanbul ignore next */
      []
    )
  );
  viewBox = input(
    "-34 -34 68 68",
    ...ngDevMode ? [{ debugName: "viewBox" }] : (
      /* istanbul ignore next */
      []
    )
  );
  static \u0275fac = function ShapePreviewComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ShapePreviewComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ShapePreviewComponent, selectors: [["tl-shape-preview"]], inputs: { shapes: [1, "shapes"], viewBox: [1, "viewBox"] }, decls: 3, vars: 1, consts: [["preserveAspectRatio", "xMidYMid meet", "aria-hidden", "true", "focusable", "false"]], template: function ShapePreviewComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(0, "svg", 0);
      \u0275\u0275repeaterCreate(1, ShapePreviewComponent_For_2_Template, 5, 1, null, null, \u0275\u0275repeaterTrackByIndex);
      \u0275\u0275domElementEnd();
    }
    if (rf & 2) {
      \u0275\u0275attribute("viewBox", ctx.viewBox());
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.shapes());
    }
  }, styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n  height: 100%;\n}\nsvg[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: 100%;\n}"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ShapePreviewComponent, [{
    type: Component,
    args: [{ selector: "tl-shape-preview", standalone: true, template: `
    <svg
      [attr.viewBox]="viewBox()"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      @for (s of shapes(); track $index) {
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
    </svg>
  `, changeDetection: ChangeDetectionStrategy.OnPush, styles: ["/* angular:styles/component:scss;40fcf6e6e2b76062;F:\\Proyectos\\EntrenoLab-Comercial\\projects\\trainlab\\src\\app\\shared\\shape-preview.ts */\n:host {\n  display: block;\n  width: 100%;\n  height: 100%;\n}\nsvg {\n  display: block;\n  width: 100%;\n  height: 100%;\n}\n"] }]
  }], null, { shapes: [{ type: Input, args: [{ isSignal: true, alias: "shapes", required: true }] }], viewBox: [{ type: Input, args: [{ isSignal: true, alias: "viewBox", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ShapePreviewComponent, { className: "ShapePreviewComponent", filePath: "projects/trainlab/src/app/shared/shape-preview.ts", lineNumber: 103 });
})();

// projects/trainlab/src/app/features/pizarra/board-edit.ts
function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}
function distanceToSegment(p, a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len2 = dx * dx + dy * dy;
  if (len2 === 0) return distance(p, a);
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / len2));
  return distance(p, { x: a.x + t * dx, y: a.y + t * dy });
}
function polylineHit(points, p, tolerance) {
  for (let i = 0; i < points.length - 1; i++) {
    const a = { x: points[i][0], y: points[i][1] };
    const b = { x: points[i + 1][0], y: points[i + 1][1] };
    if (distanceToSegment(p, a, b) <= tolerance) return true;
  }
  return points.length === 1 && Math.hypot(p.x - points[0][0], p.y - points[0][1]) <= tolerance;
}
function elementBounds(el) {
  switch (el.type) {
    case "player":
    case "ball": {
      const r = el.type === "player" ? 20 : 12;
      const extra = el.type === "player" && el.label ? 12 : 0;
      return { x: el.x - r, y: el.y - r, w: r * 2, h: r * 2 + extra };
    }
    case "material": {
      const r = el.kind === "goal" ? 34 : el.kind === "mannequin-wall" ? 32 : el.kind === "ladder" || el.kind === "mannequin" ? 24 : 22;
      return { x: el.x - r, y: el.y - r, w: r * 2, h: r * 2 };
    }
    case "arrow":
    case "line": {
      const minX = Math.min(el.x1, el.x2);
      const minY = Math.min(el.y1, el.y2);
      return {
        x: minX - 12,
        y: minY - 12,
        w: Math.abs(el.x2 - el.x1) + 24,
        h: Math.abs(el.y2 - el.y1) + 24
      };
    }
    case "freehand": {
      if (el.points.length === 0) return { x: 0, y: 0, w: 0, h: 0 };
      const xs = el.points.map((p) => p[0]);
      const ys = el.points.map((p) => p[1]);
      const pad = (el.width ?? 3.4) + 6;
      return {
        x: Math.min(...xs) - pad,
        y: Math.min(...ys) - pad,
        w: Math.max(...xs) - Math.min(...xs) + pad * 2,
        h: Math.max(...ys) - Math.min(...ys) + pad * 2
      };
    }
    case "zone": {
      return {
        x: Math.min(el.x, el.x + el.w),
        y: Math.min(el.y, el.y + el.h),
        w: Math.abs(el.w),
        h: Math.abs(el.h)
      };
    }
    case "text": {
      const size = el.size || 22;
      const width = Math.max(30, el.text.length * size * 0.48);
      return { x: el.x - width / 2 - 8, y: el.y - size - 6, w: width + 16, h: size + 16 };
    }
  }
}
function inside(b, p, pad = 0) {
  return p.x >= b.x - pad && p.x <= b.x + b.w + pad && p.y >= b.y - pad && p.y <= b.y + b.h + pad;
}
function hitElement(el, p, slop) {
  switch (el.type) {
    case "player":
      return distance(p, el) <= 22 + slop;
    case "ball":
      return distance(p, el) <= 15 + slop;
    case "material":
      return inside(elementBounds(el), p, slop + 4);
    case "arrow":
      return polylineHit(arrowGeometry(el).points, p, 12 + slop);
    case "line":
      return distanceToSegment(p, { x: el.x1, y: el.y1 }, { x: el.x2, y: el.y2 }) <= 11 + slop;
    case "freehand":
      return polylineHit(el.points, p, 10 + slop);
    case "zone": {
      const b = elementBounds(el);
      if (el.kind === "circle") {
        const rx = Math.max(1, b.w / 2);
        const ry = Math.max(1, b.h / 2);
        const nx = (p.x - (b.x + rx)) / rx;
        const ny = (p.y - (b.y + ry)) / ry;
        const r = Math.hypot(nx, ny);
        return Math.abs(r - 1) * Math.min(rx, ry) <= 10 + slop;
      }
      if (!inside(b, p, slop + 10)) return false;
      const inner = {
        x: b.x + 10 + slop,
        y: b.y + 10 + slop,
        w: Math.max(0, b.w - 20 - slop * 2),
        h: Math.max(0, b.h - 20 - slop * 2)
      };
      return !inside(inner, p);
    }
    case "text":
      return inside(elementBounds(el), p, slop);
  }
}
function hitTest(elements, p, slop = 0) {
  for (let i = elements.length - 1; i >= 0; i--) {
    const el = elements[i];
    if (hitElement(el, p, slop)) return el;
  }
  return null;
}
function clampToBounds(field, p, margin) {
  const spec = FIELD_SPECS[field];
  return {
    x: Math.max(margin, Math.min(spec.width - margin, p.x)),
    y: Math.max(margin, Math.min(spec.height - margin, p.y))
  };
}
function moveSegment(spec, x1, y1, x2, y2, dx, dy) {
  const minX = Math.min(x1, x2);
  const maxX = Math.max(x1, x2);
  const minY = Math.min(y1, y2);
  const maxY = Math.max(y1, y2);
  return {
    dx: Math.max(-minX + 6, Math.min(spec.width - maxX - 6, dx)),
    dy: Math.max(-minY + 6, Math.min(spec.height - maxY - 6, dy))
  };
}
function moveElement(el, dx, dy, field) {
  const spec = FIELD_SPECS[field];
  if (el.type === "player" || el.type === "ball" || el.type === "material") {
    const margin = el.type === "ball" ? 12 : el.type === "player" ? 20 : 26;
    const next = clampToBounds(field, { x: el.x + dx, y: el.y + dy }, margin);
    return __spreadProps(__spreadValues({}, el), { x: next.x, y: next.y });
  }
  if (el.type === "text") {
    const next = clampToBounds(field, { x: el.x + dx, y: el.y + dy }, 20);
    return __spreadProps(__spreadValues({}, el), { x: next.x, y: next.y });
  }
  if (el.type === "arrow" || el.type === "line") {
    const clamped = moveSegment(spec, el.x1, el.y1, el.x2, el.y2, dx, dy);
    return __spreadProps(__spreadValues({}, el), {
      x1: el.x1 + clamped.dx,
      y1: el.y1 + clamped.dy,
      x2: el.x2 + clamped.dx,
      y2: el.y2 + clamped.dy
    });
  }
  if (el.type === "freehand") {
    if (el.points.length === 0) return el;
    const xs = el.points.map((p) => p[0]);
    const ys = el.points.map((p) => p[1]);
    const left2 = Math.min(...xs);
    const right2 = Math.max(...xs);
    const top2 = Math.min(...ys);
    const bottom2 = Math.max(...ys);
    const cdx2 = Math.max(-left2, Math.min(spec.width - right2, dx));
    const cdy2 = Math.max(-top2, Math.min(spec.height - bottom2, dy));
    return __spreadProps(__spreadValues({}, el), {
      points: el.points.map(([px, py]) => [px + cdx2, py + cdy2])
    });
  }
  const left = Math.min(el.x, el.x + el.w);
  const right = Math.max(el.x, el.x + el.w);
  const top = Math.min(el.y, el.y + el.h);
  const bottom = Math.max(el.y, el.y + el.h);
  const cdx = Math.max(-left, Math.min(spec.width - right, dx));
  const cdy = Math.max(-top, Math.min(spec.height - bottom, dy));
  return __spreadProps(__spreadValues({}, el), { x: el.x + cdx, y: el.y + cdy });
}
function normalizeZone(el) {
  const x = el.w < 0 ? el.x + el.w : el.x;
  const y = el.h < 0 ? el.y + el.h : el.y;
  return __spreadProps(__spreadValues({}, el), { x, y, w: Math.abs(el.w), h: Math.abs(el.h) });
}
function nextPlayerNumber(elements, side) {
  const numbers = elements.filter(
    (el) => el.type === "player" && el.side === side
  ).map((el) => el.number);
  if (side === "gk") return 1;
  for (let n = 1; n <= 99; n++) {
    if (!numbers.includes(n)) return n;
  }
  return 1;
}
function duplicateElement(el, field) {
  const copy = JSON.parse(JSON.stringify(el));
  copy.id = `${el.id.split("_")[0]}_${Math.random().toString(36).slice(2, 10)}`;
  return moveElement(copy, 18, 18, field);
}
function rescaleElements(elements, from, to) {
  if (from === to) return elements;
  const source = FIELD_SPECS[from];
  const target = FIELD_SPECS[to];
  const sx = target.width / source.width;
  const sy = target.height / source.height;
  const scaleSize = Math.min(sx, sy);
  return elements.map((el) => {
    switch (el.type) {
      case "player":
      case "ball":
      case "material": {
        const margin = el.type === "ball" ? 12 : el.type === "player" ? 20 : 26;
        const pos = clampToBounds(to, { x: el.x * sx, y: el.y * sy }, margin);
        return __spreadProps(__spreadValues({}, el), { x: pos.x, y: pos.y });
      }
      case "text": {
        const pos = clampToBounds(to, { x: el.x * sx, y: el.y * sy }, 20);
        return __spreadProps(__spreadValues({}, el), {
          x: pos.x,
          y: pos.y,
          size: Math.max(12, Math.min(72, Math.round(el.size * Math.max(0.6, scaleSize))))
        });
      }
      case "arrow":
      case "line": {
        const start = clampToBounds(to, { x: el.x1 * sx, y: el.y1 * sy }, 6);
        const end = clampToBounds(to, { x: el.x2 * sx, y: el.y2 * sy }, 6);
        return __spreadProps(__spreadValues({}, el), { x1: start.x, y1: start.y, x2: end.x, y2: end.y });
      }
      case "freehand": {
        return __spreadProps(__spreadValues({}, el), {
          points: el.points.map(
            ([px, py]) => [
              Math.max(0, Math.min(target.width, px * sx)),
              Math.max(0, Math.min(target.height, py * sy))
            ]
          )
        });
      }
      case "zone": {
        const left = Math.max(0, Math.min(target.width, Math.min(el.x, el.x + el.w) * sx));
        const right = Math.max(0, Math.min(target.width, Math.max(el.x, el.x + el.w) * sx));
        const top = Math.max(0, Math.min(target.height, Math.min(el.y, el.y + el.h) * sy));
        const bottom = Math.max(0, Math.min(target.height, Math.max(el.y, el.y + el.h) * sy));
        return __spreadProps(__spreadValues({}, el), {
          x: left,
          y: top,
          w: Math.max(20, right - left),
          h: Math.max(20, bottom - top)
        });
      }
    }
  });
}
function boardSnapshot(doc) {
  return JSON.parse(JSON.stringify(doc));
}

// projects/trainlab/src/app/features/pizarra/board-history.ts
var BoardHistory = class {
  constructor(initial, limit = 60) {
    this.limit = limit;
    this.stack = [clone(initial)];
  }
  limit;
  stack;
  index = 0;
  get canUndo() {
    return this.index > 0;
  }
  get canRedo() {
    return this.index < this.stack.length - 1;
  }
  push(snapshot) {
    const next = clone(snapshot);
    const current = this.stack[this.index];
    if (JSON.stringify(current) === JSON.stringify(next)) return;
    this.stack = this.stack.slice(0, this.index + 1);
    this.stack.push(next);
    if (this.stack.length > this.limit) {
      this.stack.shift();
    }
    this.index = this.stack.length - 1;
  }
  undo() {
    if (!this.canUndo) return null;
    this.index -= 1;
    return clone(this.stack[this.index]);
  }
  redo() {
    if (!this.canRedo) return null;
    this.index += 1;
    return clone(this.stack[this.index]);
  }
};
function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

// projects/trainlab/src/app/features/pizarra/board-export.ts
var PAD = 28;
var BACKGROUND = "#0b1712";
function xmlEscape(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function attrs(shape) {
  const pairs = [
    ["x", shape.x],
    ["y", shape.y],
    ["width", shape.w],
    ["height", shape.h],
    ["cx", shape.cx],
    ["cy", shape.cy],
    ["r", shape.r],
    ["rx", shape.rx],
    ["ry", shape.ry],
    ["d", shape.d],
    ["fill", shape.fill ?? (shape.tag === "path" ? "none" : void 0)],
    ["stroke", shape.stroke],
    ["stroke-width", shape.strokeWidth],
    ["stroke-dasharray", shape.dash],
    ["stroke-linecap", shape.cap],
    ["stroke-linejoin", shape.join],
    ["opacity", shape.opacity],
    ["transform", shape.transform],
    ["font-size", shape.size],
    ["font-weight", shape.weight],
    ["text-anchor", shape.anchor],
    ["font-family", shape.family]
  ];
  return pairs.filter(([, value]) => value !== void 0).map(
    ([key, value]) => `${key}="${typeof value === "number" ? Math.round(value * 100) / 100 : xmlEscape(String(value))}"`
  ).join(" ");
}
function shapeToSvg(shape) {
  const tagName = shape.tag === "circle" ? "circle" : shape.tag === "ellipse" ? "ellipse" : shape.tag === "rect" ? "rect" : shape.tag === "text" ? "text" : "path";
  const content = shape.tag === "text" ? xmlEscape(shape.text ?? "") : "";
  return `<${tagName} ${attrs(shape)}>${content}</${tagName}>`;
}
function boardToSvgString(doc) {
  const spec = FIELD_SPECS[doc.field];
  const marks = buildField(doc.field);
  const palette = fieldPalette(doc.field);
  const totalW = spec.width + PAD * 2;
  const totalH = spec.height + PAD * 2;
  const scale = 1920 / Math.max(totalW, totalH);
  const width = Math.round(totalW * scale);
  const height = Math.round(totalH * scale);
  const stripes = palette.stripes ? Array.from({ length: marks.stripes.count }, (_, index) => index).filter((index) => index % 2 === 1).map(
    (index) => `<rect x="${Math.round(index * marks.stripes.stripeWidth * 100) / 100}" y="0" width="${Math.round(marks.stripes.stripeWidth * 100) / 100}" height="${spec.height}" fill="${palette.alt}"/>`
  ).join("") : "";
  const spots = marks.spots.map(
    (spot) => `<circle cx="${spot.x}" cy="${spot.y}" r="3.4" fill="${palette.line}" fill-opacity="0.82"/>`
  ).join("");
  const goals = marks.goals.map(
    (goal) => `<rect x="${goal.x}" y="${goal.y}" width="${goal.width}" height="${goal.height}" fill="none" stroke="${palette.line}" stroke-opacity="0.72" stroke-width="2.2"/>`
  ).join("");
  const elements = doc.elements.map(
    (element) => `<g data-element="${element.type}">${elementShapes(element).map(shapeToSvg).join("")}</g>`
  ).join("");
  const body = [
    `<rect x="${-PAD}" y="${-PAD}" width="${totalW}" height="${totalH}" fill="${BACKGROUND}"/>`,
    `<rect x="0" y="0" width="${spec.width}" height="${spec.height}" fill="${palette.surface}"/>`,
    stripes,
    marks.lines ? `<path d="${marks.lines}" fill="none" stroke="${palette.line}" stroke-opacity="${palette.lineOpacity}" stroke-width="2.4"/>` : "",
    marks.overlayLines ? `<path d="${marks.overlayLines}" fill="none" stroke="${palette.overlayColor}" stroke-opacity="0.95" stroke-width="2.2"/>` : "",
    spots,
    goals,
    elements
  ].join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-PAD} ${-PAD} ${totalW} ${totalH}" width="${width}" height="${height}">${body}</svg>`;
  return { svg, width, height };
}
function safePngName(title) {
  const base = title.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-+|-+$/g, "").toLowerCase();
  return `${base || "ejercicio"}.png`;
}
async function exportBoardPng(doc, fileName) {
  const { svg, width, height } = boardToSvgString(doc);
  const svgBlob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(svgBlob);
  try {
    const image = await loadImage(url);
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    if (!context) return false;
    context.drawImage(image, 0, 0, width, height);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    if (!blob) return false;
    const link = document.createElement("a");
    const pngUrl = URL.createObjectURL(blob);
    link.href = pngUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(pngUrl), 1e3);
    return true;
  } catch {
    return false;
  } finally {
    URL.revokeObjectURL(url);
  }
}
function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("svg_image_error"));
    image.src = src;
  });
}

// projects/trainlab/src/app/features/pizarra/board-formations.ts
var FORMATIONS = [
  {
    id: "4-3-3",
    label: "4-3-3",
    positions: [
      [0.06, 0.5],
      [0.26, 0.12],
      [0.26, 0.37],
      [0.26, 0.63],
      [0.26, 0.88],
      [0.5, 0.25],
      [0.5, 0.5],
      [0.5, 0.75],
      [0.82, 0.2],
      [0.82, 0.5],
      [0.82, 0.8]
    ]
  },
  {
    id: "4-4-2",
    label: "4-4-2",
    positions: [
      [0.06, 0.5],
      [0.26, 0.12],
      [0.26, 0.37],
      [0.26, 0.63],
      [0.26, 0.88],
      [0.5, 0.15],
      [0.5, 0.38],
      [0.5, 0.62],
      [0.5, 0.85],
      [0.8, 0.35],
      [0.8, 0.65]
    ]
  },
  {
    id: "3-5-2",
    label: "3-5-2",
    positions: [
      [0.06, 0.5],
      [0.26, 0.2],
      [0.26, 0.5],
      [0.26, 0.8],
      [0.5, 0.1],
      [0.5, 0.3],
      [0.5, 0.5],
      [0.5, 0.7],
      [0.5, 0.9],
      [0.8, 0.35],
      [0.8, 0.65]
    ]
  },
  {
    id: "4-2-3-1",
    label: "4-2-3-1",
    positions: [
      [0.06, 0.5],
      [0.26, 0.12],
      [0.26, 0.37],
      [0.26, 0.63],
      [0.26, 0.88],
      [0.45, 0.4],
      [0.45, 0.6],
      [0.62, 0.2],
      [0.62, 0.5],
      [0.62, 0.8],
      [0.8, 0.5]
    ]
  },
  {
    id: "4-1-4-1",
    label: "4-1-4-1",
    positions: [
      [0.06, 0.5],
      [0.26, 0.12],
      [0.26, 0.37],
      [0.26, 0.63],
      [0.26, 0.88],
      [0.4, 0.5],
      [0.58, 0.15],
      [0.58, 0.38],
      [0.58, 0.62],
      [0.58, 0.85],
      [0.8, 0.5]
    ]
  }
];
function buildFormationPlayers(field, formationId, side, reflect) {
  const formation = FORMATIONS.find((f) => f.id === formationId);
  if (!formation) return null;
  const spec = FIELD_SPECS[field];
  const portrait = spec.height > spec.width;
  return formation.positions.map(([lx, ly], index) => {
    let nx = lx;
    let ny = ly;
    if (portrait) {
      nx = ly;
      ny = 1 - lx;
    }
    if (reflect) {
      if (portrait) ny = 1 - ny;
      else nx = 1 - nx;
    }
    return {
      x: Math.max(18, Math.min(spec.width - 18, nx * spec.width)),
      y: Math.max(18, Math.min(spec.height - 18, ny * spec.height)),
      number: index + 1,
      side
    };
  });
}

// projects/trainlab/src/app/features/pizarra/board-materials.ts
var MATERIAL_CATALOG = [
  { kind: "cone", label: "Cono alto", group: "Se\xF1alizaci\xF3n", color: "#f06a35" },
  { kind: "flat-cone", label: "Cono plano", group: "Se\xF1alizaci\xF3n", color: "#f2b84b" },
  { kind: "disc", label: "Chino", group: "Se\xF1alizaci\xF3n", color: "#2f9e5f" },
  { kind: "flag", label: "Bander\xEDn", group: "Se\xF1alizaci\xF3n", color: "#f2b84b" },
  { kind: "pole", label: "Pica", group: "Se\xF1alizaci\xF3n", color: "#e2552b" },
  { kind: "goal", label: "Porter\xEDa", group: "Porter\xEDas y redes", color: "#f4f2ea" },
  { kind: "mini-goal", label: "Mini porter\xEDa", group: "Porter\xEDas y redes", color: "#f4f2ea" },
  { kind: "hurdle", label: "Valla", group: "Coordinaci\xF3n", color: "#e2552b" },
  { kind: "ladder", label: "Escalera", group: "Coordinaci\xF3n", color: "#f2b84b" },
  { kind: "mannequin", label: "Maniqu\xED", group: "Coordinaci\xF3n", color: "#f4f2ea" },
  { kind: "mannequin-wall", label: "Barrera maniqu\xEDes", group: "Coordinaci\xF3n", color: "#f4f2ea" },
  { kind: "ring", label: "Aro", group: "Coordinaci\xF3n", color: "#f2b84b" }
];
var MATERIAL_GROUPS = ["Se\xF1alizaci\xF3n", "Porter\xEDas y redes", "Coordinaci\xF3n"];
function materialDef(kind) {
  return MATERIAL_CATALOG.find((m) => m.kind === kind) ?? MATERIAL_CATALOG[0];
}
function materialPreviewShapes(kind, color) {
  return elementShapes({
    id: "preview",
    type: "material",
    x: 0,
    y: 0,
    kind,
    rotation: 0,
    color
  });
}
function filteredMaterials(query) {
  const q = query.trim().toLowerCase();
  if (!q) return MATERIAL_CATALOG;
  return MATERIAL_CATALOG.filter(
    (m) => m.label.toLowerCase().includes(q) || m.group.toLowerCase().includes(q)
  );
}

// projects/trainlab/src/app/features/pizarra/board-anim.ts
function lerp(a, b, t) {
  return Math.round((a + (b - a) * t) * 100) / 100;
}
function interpolateElement(from, to, t) {
  if (from.type !== to.type) return t < 0.5 ? from : to;
  switch (from.type) {
    case "player":
    case "ball":
    case "material": {
      if (to.type !== from.type) return from;
      return __spreadValues(__spreadProps(__spreadValues({}, from), {
        x: lerp(from.x, to.x, t),
        y: lerp(from.y, to.y, t)
      }), from.type === "material" && to.type === "material" ? { rotation: lerp(from.rotation, to.rotation, t) } : {});
    }
    case "text": {
      if (to.type !== "text") return from;
      return __spreadProps(__spreadValues({}, from), { x: lerp(from.x, to.x, t), y: lerp(from.y, to.y, t) });
    }
    case "arrow":
    case "line": {
      if (to.type !== from.type) return from;
      return __spreadProps(__spreadValues({}, from), {
        x1: lerp(from.x1, to.x1, t),
        y1: lerp(from.y1, to.y1, t),
        x2: lerp(from.x2, to.x2, t),
        y2: lerp(from.y2, to.y2, t)
      });
    }
    case "zone": {
      if (to.type !== "zone") return from;
      return __spreadProps(__spreadValues({}, from), {
        x: lerp(from.x, to.x, t),
        y: lerp(from.y, to.y, t),
        w: lerp(from.w, to.w, t),
        h: lerp(from.h, to.h, t)
      });
    }
    case "freehand": {
      if (to.type !== "freehand" || from.points.length !== to.points.length) {
        return t < 0.5 ? from : to;
      }
      return __spreadProps(__spreadValues({}, from), {
        points: from.points.map(([x, y], index) => [
          lerp(x, to.points[index][0], t),
          lerp(y, to.points[index][1], t)
        ])
      });
    }
  }
}
function interpolateElements(from, to, t) {
  const progress = Math.max(0, Math.min(1, t));
  const fromMap = new Map(from.map((el) => [el.id, el]));
  const toMap = new Map(to.map((el) => [el.id, el]));
  const result = [];
  for (const element of to) {
    const source = fromMap.get(element.id);
    if (source) {
      result.push(interpolateElement(source, element, progress));
    } else if (progress >= 0.5) {
      result.push(element);
    }
  }
  for (const element of from) {
    if (!toMap.has(element.id) && progress < 0.5) result.push(element);
  }
  return result;
}

// projects/trainlab/src/app/features/pizarra/pizarra.component.ts
var _c0 = ["svg"];
var _c1 = ["canvas"];
var _c2 = ["textInput"];
var _c3 = () => [];
var _c4 = (a0, a1) => ({ field: a0, elements: a1 });
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.value;
var _forTrack2 = ($index, $item) => $item.group;
var _forTrack3 = ($index, $item) => $item.kind;
function PizarraComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275element(1, "img", 5);
    \u0275\u0275elementStart(2, "h1", 6);
    \u0275\u0275text(3, "Ejercicio no encontrado");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5, "Puede que se haya eliminado o que el enlace no sea v\xE1lido.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "a", 7);
    \u0275\u0275text(7, "Volver a la biblioteca");
    \u0275\u0275elementEnd()();
  }
}
function PizarraComponent_Conditional_1_Conditional_31_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "rect", 95);
  }
  if (rf & 2) {
    const x_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275attribute("x", x_r3)("width", ctx_r1.markings().stripes.stripeWidth)("height", ctx_r1.spec().height)("fill", ctx_r1.palette().alt);
  }
}
function PizarraComponent_Conditional_1_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, PizarraComponent_Conditional_1_Conditional_31_For_1_Template, 1, 4, "rect", 95, \u0275\u0275repeaterTrackByIdentity);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275repeater(ctx_r1.stripeXs());
  }
}
function PizarraComponent_Conditional_1_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "path", 32);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("d", ctx_r1.markings().lines)("stroke", ctx_r1.palette().line)("stroke-opacity", ctx_r1.palette().lineOpacity);
  }
}
function PizarraComponent_Conditional_1_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "path", 33);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("d", ctx_r1.markings().overlayLines)("stroke", ctx_r1.palette().overlayColor);
  }
}
function PizarraComponent_Conditional_1_For_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "circle", 34);
  }
  if (rf & 2) {
    const spot_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("cx", spot_r4.x)("cy", spot_r4.y)("fill", ctx_r1.palette().line);
  }
}
function PizarraComponent_Conditional_1_For_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "rect", 35);
  }
  if (rf & 2) {
    const goal_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("x", goal_r5.x)("y", goal_r5.y)("width", goal_r5.width)("height", goal_r5.height)("stroke", ctx_r1.palette().line);
  }
}
function PizarraComponent_Conditional_1_For_39_For_2_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "circle");
  }
  if (rf & 2) {
    const s_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("cx", s_r6.cx)("cy", s_r6.cy)("r", s_r6.r)("fill", s_r6.fill)("stroke", s_r6.stroke)("stroke-width", s_r6.strokeWidth)("opacity", s_r6.opacity)("transform", s_r6.transform);
  }
}
function PizarraComponent_Conditional_1_For_39_For_2_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "ellipse");
  }
  if (rf & 2) {
    const s_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("cx", s_r6.cx)("cy", s_r6.cy)("rx", s_r6.rx)("ry", s_r6.ry)("fill", s_r6.fill)("stroke", s_r6.stroke)("stroke-width", s_r6.strokeWidth)("stroke-dasharray", s_r6.dash)("transform", s_r6.transform);
  }
}
function PizarraComponent_Conditional_1_For_39_For_2_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "rect");
  }
  if (rf & 2) {
    const s_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("x", s_r6.x)("y", s_r6.y)("width", s_r6.w)("height", s_r6.h)("rx", s_r6.rx)("fill", s_r6.fill)("stroke", s_r6.stroke)("stroke-width", s_r6.strokeWidth)("stroke-dasharray", s_r6.dash)("transform", s_r6.transform);
  }
}
function PizarraComponent_Conditional_1_For_39_For_2_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "path");
  }
  if (rf & 2) {
    const s_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("d", s_r6.d)("fill", s_r6.fill ?? "none")("stroke", s_r6.stroke)("stroke-width", s_r6.strokeWidth)("stroke-dasharray", s_r6.dash)("stroke-linecap", s_r6.cap)("stroke-linejoin", s_r6.join)("opacity", s_r6.opacity)("transform", s_r6.transform);
  }
}
function PizarraComponent_Conditional_1_For_39_For_2_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "text");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("x", s_r6.x)("y", s_r6.y)("fill", s_r6.fill)("stroke", s_r6.stroke)("stroke-width", s_r6.strokeWidth)("stroke-linejoin", "round")("font-size", s_r6.size)("font-weight", s_r6.weight)("text-anchor", s_r6.anchor)("font-family", s_r6.family)("transform", s_r6.transform);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", s_r6.text, " ");
  }
}
function PizarraComponent_Conditional_1_For_39_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, PizarraComponent_Conditional_1_For_39_For_2_Case_0_Template, 1, 8, "circle")(1, PizarraComponent_Conditional_1_For_39_For_2_Case_1_Template, 1, 9, "ellipse")(2, PizarraComponent_Conditional_1_For_39_For_2_Case_2_Template, 1, 10, "rect")(3, PizarraComponent_Conditional_1_For_39_For_2_Case_3_Template, 1, 9, "path")(4, PizarraComponent_Conditional_1_For_39_For_2_Case_4_Template, 2, 12, "text");
  }
  if (rf & 2) {
    let tmp_23_0;
    const s_r6 = ctx.$implicit;
    \u0275\u0275conditional((tmp_23_0 = s_r6.tag) === "circle" ? 0 : tmp_23_0 === "ellipse" ? 1 : tmp_23_0 === "rect" ? 2 : tmp_23_0 === "path" ? 3 : tmp_23_0 === "text" ? 4 : -1);
  }
}
function PizarraComponent_Conditional_1_For_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "g");
    \u0275\u0275repeaterCreate(1, PizarraComponent_Conditional_1_For_39_For_2_Template, 5, 1, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("data-element", element_r7.type)("data-id", element_r7.id);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.shapes(element_r7));
  }
}
function PizarraComponent_Conditional_1_Conditional_40_For_2_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "circle");
  }
  if (rf & 2) {
    const s_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("cx", s_r8.cx)("cy", s_r8.cy)("r", s_r8.r)("fill", s_r8.fill)("stroke", s_r8.stroke)("stroke-width", s_r8.strokeWidth)("opacity", s_r8.opacity)("transform", s_r8.transform);
  }
}
function PizarraComponent_Conditional_1_Conditional_40_For_2_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "ellipse");
  }
  if (rf & 2) {
    const s_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("cx", s_r8.cx)("cy", s_r8.cy)("rx", s_r8.rx)("ry", s_r8.ry)("fill", s_r8.fill)("stroke", s_r8.stroke)("stroke-width", s_r8.strokeWidth)("stroke-dasharray", s_r8.dash)("transform", s_r8.transform);
  }
}
function PizarraComponent_Conditional_1_Conditional_40_For_2_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "rect");
  }
  if (rf & 2) {
    const s_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("x", s_r8.x)("y", s_r8.y)("width", s_r8.w)("height", s_r8.h)("rx", s_r8.rx)("fill", s_r8.fill)("stroke", s_r8.stroke)("stroke-width", s_r8.strokeWidth)("stroke-dasharray", s_r8.dash)("transform", s_r8.transform);
  }
}
function PizarraComponent_Conditional_1_Conditional_40_For_2_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "path");
  }
  if (rf & 2) {
    const s_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("d", s_r8.d)("fill", s_r8.fill ?? "none")("stroke", s_r8.stroke)("stroke-width", s_r8.strokeWidth)("stroke-dasharray", s_r8.dash)("stroke-linecap", s_r8.cap)("stroke-linejoin", s_r8.join)("opacity", s_r8.opacity)("transform", s_r8.transform);
  }
}
function PizarraComponent_Conditional_1_Conditional_40_For_2_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "text");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("x", s_r8.x)("y", s_r8.y)("fill", s_r8.fill)("stroke", s_r8.stroke)("stroke-width", s_r8.strokeWidth)("stroke-linejoin", "round")("font-size", s_r8.size)("font-weight", s_r8.weight)("text-anchor", s_r8.anchor)("font-family", s_r8.family)("transform", s_r8.transform);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", s_r8.text, " ");
  }
}
function PizarraComponent_Conditional_1_Conditional_40_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, PizarraComponent_Conditional_1_Conditional_40_For_2_Case_0_Template, 1, 8, "circle")(1, PizarraComponent_Conditional_1_Conditional_40_For_2_Case_1_Template, 1, 9, "ellipse")(2, PizarraComponent_Conditional_1_Conditional_40_For_2_Case_2_Template, 1, 10, "rect")(3, PizarraComponent_Conditional_1_Conditional_40_For_2_Case_3_Template, 1, 9, "path")(4, PizarraComponent_Conditional_1_Conditional_40_For_2_Case_4_Template, 2, 12, "text");
  }
  if (rf & 2) {
    let tmp_15_0;
    const s_r8 = ctx.$implicit;
    \u0275\u0275conditional((tmp_15_0 = s_r8.tag) === "circle" ? 0 : tmp_15_0 === "ellipse" ? 1 : tmp_15_0 === "rect" ? 2 : tmp_15_0 === "path" ? 3 : tmp_15_0 === "text" ? 4 : -1);
  }
}
function PizarraComponent_Conditional_1_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "g", 36);
    \u0275\u0275repeaterCreate(1, PizarraComponent_Conditional_1_Conditional_40_For_2_Template, 5, 1, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.draftShapes());
  }
}
function PizarraComponent_Conditional_1_Conditional_41_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "circle", 97)(1, "circle", 97);
  }
  if (rf & 2) {
    const arrow_r9 = ctx;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275attribute("cx", arrow_r9.x1)("cy", arrow_r9.y1)("r", ctx_r1.handleRadius());
    \u0275\u0275advance();
    \u0275\u0275attribute("cx", arrow_r9.x2)("cy", arrow_r9.y2)("r", ctx_r1.handleRadius());
  }
}
function PizarraComponent_Conditional_1_Conditional_41_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "circle", 97);
  }
  if (rf & 2) {
    const zone_r10 = ctx;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275attribute("cx", zone_r10.x + zone_r10.w)("cy", zone_r10.y + zone_r10.h)("r", ctx_r1.handleRadius());
  }
}
function PizarraComponent_Conditional_1_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "g", 37);
    \u0275\u0275element(1, "rect", 96);
    \u0275\u0275conditionalCreate(2, PizarraComponent_Conditional_1_Conditional_41_Conditional_2_Template, 2, 6);
    \u0275\u0275conditionalCreate(3, PizarraComponent_Conditional_1_Conditional_41_Conditional_3_Template, 1, 3, "circle", 97);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_9_0;
    let tmp_10_0;
    const box_r11 = ctx;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275attribute("x", box_r11.x)("y", box_r11.y)("width", box_r11.w)("height", box_r11.h);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_9_0 = ctx_r1.selectedArrow()) ? 2 : -1, tmp_9_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_10_0 = ctx_r1.selectedZone()) ? 3 : -1, tmp_10_0);
  }
}
function PizarraComponent_Conditional_1_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 98, 2);
    \u0275\u0275listener("input", function PizarraComponent_Conditional_1_Conditional_42_Template_input_input_0_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onTextInput($event));
    })("keydown", function PizarraComponent_Conditional_1_Conditional_42_Template_input_keydown_0_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onTextKeydown($event));
    })("blur", function PizarraComponent_Conditional_1_Conditional_42_Template_input_blur_0_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.commitText());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ed_r13 = ctx;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("left", ed_r13.left, "px")("top", ed_r13.top, "px")("font-size", ed_r13.size, "px");
    \u0275\u0275property("value", ctx_r1.editingValue());
  }
}
function PizarraComponent_Conditional_1_Conditional_59_Case_8_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 117);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Conditional_59_Case_8_For_5_Template_button_click_0_listener() {
      const side_r17 = \u0275\u0275restoreView(_r16).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.pickPlayerSide(side_r17.value));
    });
    \u0275\u0275element(1, "span", 118);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const side_r17 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275classProp("is-active", ctx_r1.playerSide() === side_r17.value && !ctx_r1.playerColor());
    \u0275\u0275advance();
    \u0275\u0275classProp("pick-dot--home", side_r17.value === "home")("pick-dot--away", side_r17.value === "away")("pick-dot--gk", side_r17.value === "gk");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", side_r17.label, " ");
  }
}
function PizarraComponent_Conditional_1_Conditional_59_Case_8_For_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 119);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Conditional_59_Case_8_For_8_Template_button_click_0_listener() {
      const color_r19 = \u0275\u0275restoreView(_r18).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.pickPlayerColor(color_r19.value));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const color_r19 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275styleProp("background", color_r19.value);
    \u0275\u0275classProp("is-active", ctx_r1.playerColor() === color_r19.value);
    \u0275\u0275property("title", color_r19.label);
    \u0275\u0275attribute("aria-label", "Jugador " + color_r19.label);
  }
}
function PizarraComponent_Conditional_1_Conditional_59_Case_8_For_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 120);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Conditional_59_Case_8_For_17_Template_button_click_0_listener() {
      const formation_r21 = \u0275\u0275restoreView(_r20).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.applyFormation(formation_r21.id));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const formation_r21 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", formation_r21.label, " ");
  }
}
function PizarraComponent_Conditional_1_Conditional_59_Case_8_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 115);
    \u0275\u0275text(1, "A\xF1ade jugadores en Equipo para colocarlos aqu\xED.");
    \u0275\u0275elementEnd();
  }
}
function PizarraComponent_Conditional_1_Conditional_59_Case_8_Conditional_22_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 122);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Conditional_59_Case_8_Conditional_22_For_2_Template_button_click_0_listener() {
      const player_r23 = \u0275\u0275restoreView(_r22).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.pickRosterPlayer(player_r23));
    });
    \u0275\u0275elementStart(1, "span", 123);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const player_r23 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(player_r23.number ?? "\u2013");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(player_r23.name);
  }
}
function PizarraComponent_Conditional_1_Conditional_59_Case_8_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 116);
    \u0275\u0275repeaterCreate(1, PizarraComponent_Conditional_1_Conditional_59_Case_8_Conditional_22_For_2_Template, 5, 2, "button", 121, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.roster());
  }
}
function PizarraComponent_Conditional_1_Conditional_59_Case_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 106)(1, "h3");
    \u0275\u0275text(2, "R\xE1pidos");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 107);
    \u0275\u0275repeaterCreate(4, PizarraComponent_Conditional_1_Conditional_59_Case_8_For_5_Template, 3, 9, "button", 108, _forTrack1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 109);
    \u0275\u0275repeaterCreate(7, PizarraComponent_Conditional_1_Conditional_59_Case_8_For_8_Template, 1, 6, "button", 110, _forTrack1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "section", 106)(10, "h3");
    \u0275\u0275text(11, "Formaciones");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "label", 111)(13, "input", 112);
    \u0275\u0275listener("change", function PizarraComponent_Conditional_1_Conditional_59_Case_8_Template_input_change_13_listener($event) {
      \u0275\u0275restoreView(_r15);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.formationReflect.set($event.target.checked));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(14, " Reflejar en el otro lado ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 113);
    \u0275\u0275repeaterCreate(16, PizarraComponent_Conditional_1_Conditional_59_Case_8_For_17_Template, 2, 1, "button", 114, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "section", 106)(19, "h3");
    \u0275\u0275text(20, "Desde tu plantilla");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(21, PizarraComponent_Conditional_1_Conditional_59_Case_8_Conditional_21_Template, 2, 0, "p", 115)(22, PizarraComponent_Conditional_1_Conditional_59_Case_8_Conditional_22_Template, 3, 0, "div", 116);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r1.playerSides);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.quickColors);
    \u0275\u0275advance(6);
    \u0275\u0275property("checked", ctx_r1.formationReflect());
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.formations);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r1.roster().length === 0 ? 21 : 22);
  }
}
function PizarraComponent_Conditional_1_Conditional_59_Case_9_For_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 119);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Conditional_59_Case_9_For_10_Template_button_click_0_listener() {
      const color_r26 = \u0275\u0275restoreView(_r25).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.toggleMaterialColor(color_r26.value));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const color_r26 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275styleProp("background", color_r26.value);
    \u0275\u0275classProp("is-active", ctx_r1.materialColor() === color_r26.value);
    \u0275\u0275property("title", color_r26.label);
    \u0275\u0275attribute("aria-label", color_r26.label);
  }
}
function PizarraComponent_Conditional_1_Conditional_59_Case_9_For_12_For_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 132);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Conditional_59_Case_9_For_12_For_4_Template_button_click_0_listener() {
      const mat_r28 = \u0275\u0275restoreView(_r27).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.pickMaterial(mat_r28.kind));
    });
    \u0275\u0275elementStart(1, "span", 133);
    \u0275\u0275element(2, "tl-shape-preview", 134);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 135);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const mat_r28 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275classProp("is-active", ctx_r1.materialKind() === mat_r28.kind);
    \u0275\u0275advance(2);
    \u0275\u0275property("shapes", ctx_r1.materialPreview(mat_r28.kind));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(mat_r28.label);
  }
}
function PizarraComponent_Conditional_1_Conditional_59_Case_9_For_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h3");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 130);
    \u0275\u0275repeaterCreate(3, PizarraComponent_Conditional_1_Conditional_59_Case_9_For_12_For_4_Template, 5, 4, "button", 131, _forTrack3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const group_r29 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(group_r29.group);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(group_r29.items);
  }
}
function PizarraComponent_Conditional_1_Conditional_59_Case_9_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 115);
    \u0275\u0275text(1, "No hay material que coincida con la b\xFAsqueda.");
    \u0275\u0275elementEnd();
  }
}
function PizarraComponent_Conditional_1_Conditional_59_Case_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 106)(1, "label", 124);
    \u0275\u0275element(2, "tl-icon", 125);
    \u0275\u0275elementStart(3, "span", 126);
    \u0275\u0275text(4, "Buscar material");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "input", 127);
    \u0275\u0275listener("input", function PizarraComponent_Conditional_1_Conditional_59_Case_9_Template_input_input_5_listener($event) {
      \u0275\u0275restoreView(_r24);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.materialSearch.set($event.target.value));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 128)(7, "button", 129);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Conditional_59_Case_9_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r24);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.materialColor.set(null));
    });
    \u0275\u0275text(8, " Original ");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(9, PizarraComponent_Conditional_1_Conditional_59_Case_9_For_10_Template, 1, 6, "button", 110, _forTrack1);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(11, PizarraComponent_Conditional_1_Conditional_59_Case_9_For_12_Template, 5, 1, null, null, _forTrack2);
    \u0275\u0275conditionalCreate(13, PizarraComponent_Conditional_1_Conditional_59_Case_9_Conditional_13_Template, 2, 0, "p", 115);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 16);
    \u0275\u0275advance(3);
    \u0275\u0275property("value", ctx_r1.materialSearch());
    \u0275\u0275advance(2);
    \u0275\u0275classProp("is-active", !ctx_r1.materialColor());
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.boardColors);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.materialGroupsView());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.materialResults().length === 0 ? 13 : -1);
  }
}
function PizarraComponent_Conditional_1_Conditional_59_Case_10_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r31 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 138);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Conditional_59_Case_10_For_5_Template_button_click_0_listener() {
      const kind_r32 = \u0275\u0275restoreView(_r31).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.pickArrow(kind_r32.value));
    });
    \u0275\u0275elementStart(1, "span", 139);
    \u0275\u0275element(2, "tl-shape-preview", 134);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 140);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const kind_r32 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275classProp("is-active", ctx_r1.tool() === "arrow" && ctx_r1.arrowKind() === kind_r32.value);
    \u0275\u0275advance(2);
    \u0275\u0275property("shapes", ctx_r1.arrowPreview(kind_r32.value));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(kind_r32.label);
  }
}
function PizarraComponent_Conditional_1_Conditional_59_Case_10_For_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r33 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 138);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Conditional_59_Case_10_For_11_Template_button_click_0_listener() {
      const kind_r34 = \u0275\u0275restoreView(_r33).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.pickZone(kind_r34.value));
    });
    \u0275\u0275elementStart(1, "span", 139);
    \u0275\u0275element(2, "tl-shape-preview", 134);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 140);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const kind_r34 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275classProp("is-active", ctx_r1.tool() === "zone" && ctx_r1.zoneKind() === kind_r34.value);
    \u0275\u0275advance(2);
    \u0275\u0275property("shapes", ctx_r1.zonePreview(kind_r34.value));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(kind_r34.label);
  }
}
function PizarraComponent_Conditional_1_Conditional_59_Case_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r30 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 106)(1, "h3");
    \u0275\u0275text(2, "Flechas");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 136);
    \u0275\u0275repeaterCreate(4, PizarraComponent_Conditional_1_Conditional_59_Case_10_For_5_Template, 5, 4, "button", 137, _forTrack1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "section", 106)(7, "h3");
    \u0275\u0275text(8, "Formas, l\xEDneas y dibujo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 136);
    \u0275\u0275repeaterCreate(10, PizarraComponent_Conditional_1_Conditional_59_Case_10_For_11_Template, 5, 4, "button", 137, _forTrack1);
    \u0275\u0275elementStart(12, "button", 138);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Conditional_59_Case_10_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r30);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.pickLine(false));
    });
    \u0275\u0275elementStart(13, "span", 139);
    \u0275\u0275element(14, "tl-shape-preview", 134);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 140);
    \u0275\u0275text(16, "L\xEDnea continua");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "button", 138);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Conditional_59_Case_10_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r30);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.pickLine(true));
    });
    \u0275\u0275elementStart(18, "span", 139);
    \u0275\u0275element(19, "tl-shape-preview", 134);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span", 140);
    \u0275\u0275text(21, "L\xEDnea discontinua");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "button", 138);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Conditional_59_Case_10_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r30);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.pickFreehand());
    });
    \u0275\u0275elementStart(23, "span", 139);
    \u0275\u0275element(24, "tl-icon", 141);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "span", 140);
    \u0275\u0275text(26, "Mano alzada");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "button", 138);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Conditional_59_Case_10_Template_button_click_27_listener() {
      \u0275\u0275restoreView(_r30);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.pickText());
    });
    \u0275\u0275elementStart(28, "span", 139);
    \u0275\u0275element(29, "tl-icon", 142);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "span", 140);
    \u0275\u0275text(31, "Texto");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r1.arrowKinds);
    \u0275\u0275advance(6);
    \u0275\u0275repeater(ctx_r1.zoneKinds);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("is-active", ctx_r1.tool() === "line" && !ctx_r1.lineDashed());
    \u0275\u0275advance(2);
    \u0275\u0275property("shapes", ctx_r1.linePreview(false));
    \u0275\u0275advance(3);
    \u0275\u0275classProp("is-active", ctx_r1.tool() === "line" && ctx_r1.lineDashed());
    \u0275\u0275advance(2);
    \u0275\u0275property("shapes", ctx_r1.linePreview(true));
    \u0275\u0275advance(3);
    \u0275\u0275classProp("is-active", ctx_r1.tool() === "freehand");
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 22);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("is-active", ctx_r1.tool() === "text");
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 22);
  }
}
function PizarraComponent_Conditional_1_Conditional_59_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 99);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Conditional_59_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closePanel());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(1, "aside", 100)(2, "header", 101)(3, "h2", 102);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 103);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Conditional_59_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closePanel());
    });
    \u0275\u0275element(6, "tl-icon", 104);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 105);
    \u0275\u0275conditionalCreate(8, PizarraComponent_Conditional_1_Conditional_59_Case_8_Template, 23, 2)(9, PizarraComponent_Conditional_1_Conditional_59_Case_9_Template, 14, 5, "section", 106)(10, PizarraComponent_Conditional_1_Conditional_59_Case_10_Template, 32, 12);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_8_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", ctx_r1.panelTitle());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.panelTitle());
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 18);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_8_0 = ctx) === "player" ? 8 : tmp_8_0 === "material" ? 9 : tmp_8_0 === "draw" ? 10 : -1);
  }
}
function PizarraComponent_Conditional_1_Conditional_60_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 143);
    \u0275\u0275element(1, "tl-shape-preview", 134);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("shapes", ctx_r1.armedPreview());
  }
}
function PizarraComponent_Conditional_1_Conditional_60_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r36 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 148);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Conditional_60_Conditional_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r36);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openArmedPanel());
    });
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "tl-icon", 41);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.armed());
    \u0275\u0275advance();
    \u0275\u0275property("size", 14);
  }
}
function PizarraComponent_Conditional_1_Conditional_60_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 145);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.armed());
  }
}
function PizarraComponent_Conditional_1_Conditional_60_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r37 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 149);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Conditional_60_Conditional_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r37);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.continuous.set(!ctx_r1.continuous()));
    });
    \u0275\u0275text(1, " Seguir colocando ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("is-active", ctx_r1.continuous());
    \u0275\u0275attribute("aria-pressed", ctx_r1.continuous());
  }
}
function PizarraComponent_Conditional_1_Conditional_60_Template(rf, ctx) {
  if (rf & 1) {
    const _r35 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 49);
    \u0275\u0275conditionalCreate(1, PizarraComponent_Conditional_1_Conditional_60_Conditional_1_Template, 2, 1, "span", 143);
    \u0275\u0275conditionalCreate(2, PizarraComponent_Conditional_1_Conditional_60_Conditional_2_Template, 4, 2, "button", 144)(3, PizarraComponent_Conditional_1_Conditional_60_Conditional_3_Template, 2, 1, "span", 145);
    \u0275\u0275conditionalCreate(4, PizarraComponent_Conditional_1_Conditional_60_Conditional_4_Template, 2, 3, "button", 146);
    \u0275\u0275elementStart(5, "button", 147);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Conditional_60_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r35);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setTool("select"));
    });
    \u0275\u0275text(6, "Cursor");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.armedPreview().length > 0 ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.armedPanel() ? 2 : 3);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.tool() !== "text" ? 4 : -1);
  }
}
function PizarraComponent_Conditional_1_Conditional_61_Case_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r40 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 160);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Conditional_61_Case_1_For_2_Template_button_click_0_listener() {
      const side_r41 = \u0275\u0275restoreView(_r40).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.setSelectedPlayerSide(side_r41.value));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const side_r41 = ctx.$implicit;
    const el_r42 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("ctx-chip--active", el_r42.side === side_r41.value);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", side_r41.label, " ");
  }
}
function PizarraComponent_Conditional_1_Conditional_61_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r39 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 150);
    \u0275\u0275repeaterCreate(1, PizarraComponent_Conditional_1_Conditional_61_Case_1_For_2_Template, 2, 3, "button", 157, _forTrack1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "label", 158)(4, "span");
    \u0275\u0275text(5, "Dorsal");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "input", 159);
    \u0275\u0275listener("change", function PizarraComponent_Conditional_1_Conditional_61_Case_1_Template_input_change_6_listener($event) {
      \u0275\u0275restoreView(_r39);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.setPlayerNumber($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const el_r42 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.playerSides);
    \u0275\u0275advance(5);
    \u0275\u0275property("value", el_r42.number);
  }
}
function PizarraComponent_Conditional_1_Conditional_61_Case_2_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r43 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 160);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Conditional_61_Case_2_For_2_Template_button_click_0_listener() {
      const kind_r44 = \u0275\u0275restoreView(_r43).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.setSelectedArrowKind(kind_r44.value));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const kind_r44 = ctx.$implicit;
    const el_r42 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("ctx-chip--active", el_r42.kind === kind_r44.value);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", kind_r44.label, " ");
  }
}
function PizarraComponent_Conditional_1_Conditional_61_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 150);
    \u0275\u0275repeaterCreate(1, PizarraComponent_Conditional_1_Conditional_61_Case_2_For_2_Template, 2, 3, "button", 157, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.arrowKinds);
  }
}
function PizarraComponent_Conditional_1_Conditional_61_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r45 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 161);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Conditional_61_Case_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r45);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.editSelectedText());
    });
    \u0275\u0275element(1, "tl-icon", 141);
    \u0275\u0275text(2, " Editar ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 162)(4, "button", 163);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Conditional_61_Case_3_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r45);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.changeTextSize(-2));
    });
    \u0275\u0275text(5, " A\u2212 ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 164);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Conditional_61_Case_3_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r45);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.changeTextSize(2));
    });
    \u0275\u0275text(7, " A+ ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 16);
  }
}
function PizarraComponent_Conditional_1_Conditional_61_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r46 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 161);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Conditional_61_Case_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r46);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.toggleSelectedLine());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const el_r42 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", el_r42.dashed ? "Continua" : "Discontinua", " ");
  }
}
function PizarraComponent_Conditional_1_Conditional_61_Case_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r47 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 161);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Conditional_61_Case_5_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r47);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.toggleSelectedZoneShape());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const el_r42 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", el_r42.kind === "rect" ? "C\xEDrculo" : "Rect\xE1ngulo", " ");
  }
}
function PizarraComponent_Conditional_1_Conditional_61_Case_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r48 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 161);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Conditional_61_Case_6_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r48);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.rotateSelected());
    });
    \u0275\u0275element(1, "tl-icon", 17);
    \u0275\u0275text(2, " Girar ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 16);
  }
}
function PizarraComponent_Conditional_1_Conditional_61_Conditional_7_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r49 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 166);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Conditional_61_Conditional_7_For_2_Template_button_click_0_listener() {
      const color_r50 = \u0275\u0275restoreView(_r49).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.setSelectedColor(color_r50.value));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const color_r50 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275styleProp("background", color_r50.value);
    \u0275\u0275classProp("is-active", ctx_r1.selectedColor() === color_r50.value);
    \u0275\u0275property("title", color_r50.label);
    \u0275\u0275attribute("aria-label", "Color " + color_r50.label);
  }
}
function PizarraComponent_Conditional_1_Conditional_61_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 152);
    \u0275\u0275repeaterCreate(1, PizarraComponent_Conditional_1_Conditional_61_Conditional_7_For_2_Template, 1, 6, "button", 165, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.boardColors);
  }
}
function PizarraComponent_Conditional_1_Conditional_61_Template(rf, ctx) {
  if (rf & 1) {
    const _r38 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 50);
    \u0275\u0275conditionalCreate(1, PizarraComponent_Conditional_1_Conditional_61_Case_1_Template, 7, 1)(2, PizarraComponent_Conditional_1_Conditional_61_Case_2_Template, 3, 0, "div", 150)(3, PizarraComponent_Conditional_1_Conditional_61_Case_3_Template, 8, 1)(4, PizarraComponent_Conditional_1_Conditional_61_Case_4_Template, 2, 1, "button", 151)(5, PizarraComponent_Conditional_1_Conditional_61_Case_5_Template, 2, 1, "button", 151)(6, PizarraComponent_Conditional_1_Conditional_61_Case_6_Template, 3, 1, "button", 151);
    \u0275\u0275conditionalCreate(7, PizarraComponent_Conditional_1_Conditional_61_Conditional_7_Template, 3, 0, "div", 152);
    \u0275\u0275element(8, "span", 153);
    \u0275\u0275elementStart(9, "button", 154);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Conditional_61_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r38);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.duplicateSelected());
    });
    \u0275\u0275element(10, "tl-icon", 155);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "button", 156);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Conditional_61_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r38);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.deleteSelected());
    });
    \u0275\u0275element(12, "tl-icon", 64);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_5_0;
    const el_r42 = ctx;
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_5_0 = el_r42.type) === "player" ? 1 : tmp_5_0 === "arrow" ? 2 : tmp_5_0 === "text" ? 3 : tmp_5_0 === "line" ? 4 : tmp_5_0 === "zone" ? 5 : tmp_5_0 === "material" ? 6 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(el_r42.type === "player" || el_r42.type === "material" || el_r42.type === "arrow" || el_r42.type === "zone" || el_r42.type === "line" || el_r42.type === "freehand" ? 7 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 16);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 16);
  }
}
function PizarraComponent_Conditional_1_For_66_Template(rf, ctx) {
  if (rf & 1) {
    const _r51 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 167);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_For_66_Template_button_click_0_listener() {
      const t_r52 = \u0275\u0275restoreView(_r51).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onRail(t_r52.id));
    });
    \u0275\u0275element(1, "tl-icon", 56);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r52 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("tool-btn--active", ctx_r1.isRailActive(t_r52.id));
    \u0275\u0275property("title", t_r52.label + " (" + t_r52.shortcut + ")");
    \u0275\u0275attribute("aria-pressed", ctx_r1.isRailActive(t_r52.id))("aria-label", t_r52.label);
    \u0275\u0275advance();
    \u0275\u0275property("name", t_r52.icon)("size", 20);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r52.short);
  }
}
function PizarraComponent_Conditional_1_For_72_Template(rf, ctx) {
  if (rf & 1) {
    const _r53 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 168);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_For_72_Template_button_click_0_listener() {
      const \u0275$index_471_r54 = \u0275\u0275restoreView(_r53).$index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.selectPhase(\u0275$index_471_r54));
    });
    \u0275\u0275elementStart(1, "span", 169);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const \u0275$index_471_r54 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("phase-chip--active", ctx_r1.displayedPhaseIndex() === \u0275$index_471_r54);
    \u0275\u0275attribute("aria-selected", ctx_r1.activePhase() === \u0275$index_471_r54)("aria-label", "Fase " + (\u0275$index_471_r54 + 1));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("F", \u0275$index_471_r54 + 1);
  }
}
function PizarraComponent_Conditional_1_For_106_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 74);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r55 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("value", cat_r55)("selected", cat_r55 === ctx_r1.detailsDraft().category);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(cat_r55);
  }
}
function PizarraComponent_Conditional_1_For_143_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tl-icon", 176);
  }
  if (rf & 2) {
    \u0275\u0275property("size", 18);
  }
}
function PizarraComponent_Conditional_1_For_143_Template(rf, ctx) {
  if (rf & 1) {
    const _r56 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 170);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_For_143_Template_button_click_0_listener() {
      const f_r57 = \u0275\u0275restoreView(_r56).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.chooseField(f_r57.id));
    });
    \u0275\u0275elementStart(1, "span", 171);
    \u0275\u0275element(2, "tl-board-preview", 172);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 173)(4, "span", 174);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 175);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(8, PizarraComponent_Conditional_1_For_143_Conditional_8_Template, 1, 1, "tl-icon", 176);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const f_r57 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("field-option--active", ctx_r1.field() === f_r57.id);
    \u0275\u0275advance(2);
    \u0275\u0275property("doc", \u0275\u0275pureFunction2(7, _c4, f_r57.id, \u0275\u0275pureFunction0(6, _c3)));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(f_r57.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.fieldSizeLabel(f_r57.id));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.field() === f_r57.id ? 8 : -1);
  }
}
function PizarraComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "header", 8)(2, "a", 9);
    \u0275\u0275element(3, "tl-icon", 10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 11);
    \u0275\u0275listener("input", function PizarraComponent_Conditional_1_Template_input_input_4_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onTitleInput($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 12);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 13)(8, "button", 14);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.undo());
    });
    \u0275\u0275element(9, "tl-icon", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "button", 16);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.redo());
    });
    \u0275\u0275element(11, "tl-icon", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 18);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDetails());
    });
    \u0275\u0275element(13, "tl-icon", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 20);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.exportPng());
    });
    \u0275\u0275element(15, "tl-icon", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "button", 22);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.moreOpen.set(true));
    });
    \u0275\u0275element(17, "tl-icon", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "button", 24);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.save());
    });
    \u0275\u0275element(19, "tl-icon", 25);
    \u0275\u0275elementStart(20, "span");
    \u0275\u0275text(21, "Guardar");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(22, "div", 26)(23, "div", 27, 0);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(25, "svg", 28, 1);
    \u0275\u0275listener("pointerdown", function PizarraComponent_Conditional_1_Template_svg_pointerdown_25_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onPointerDown($event));
    })("pointermove", function PizarraComponent_Conditional_1_Template_svg_pointermove_25_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onPointerMove($event));
    })("pointerup", function PizarraComponent_Conditional_1_Template_svg_pointerup_25_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onPointerUp($event));
    })("pointercancel", function PizarraComponent_Conditional_1_Template_svg_pointercancel_25_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onPointerCancel($event));
    })("dblclick", function PizarraComponent_Conditional_1_Template_svg_dblclick_25_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onDoubleClick($event));
    })("wheel", function PizarraComponent_Conditional_1_Template_svg_wheel_25_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onWheel($event));
    });
    \u0275\u0275element(27, "rect", 29);
    \u0275\u0275elementStart(28, "g", 30)(29, "g", 31);
    \u0275\u0275element(30, "rect");
    \u0275\u0275conditionalCreate(31, PizarraComponent_Conditional_1_Conditional_31_Template, 2, 0);
    \u0275\u0275conditionalCreate(32, PizarraComponent_Conditional_1_Conditional_32_Template, 1, 3, "path", 32);
    \u0275\u0275conditionalCreate(33, PizarraComponent_Conditional_1_Conditional_33_Template, 1, 2, "path", 33);
    \u0275\u0275repeaterCreate(34, PizarraComponent_Conditional_1_For_35_Template, 1, 3, "circle", 34, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275repeaterCreate(36, PizarraComponent_Conditional_1_For_37_Template, 1, 5, "rect", 35, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(38, PizarraComponent_Conditional_1_For_39_Template, 3, 2, "g", null, _forTrack0);
    \u0275\u0275conditionalCreate(40, PizarraComponent_Conditional_1_Conditional_40_Template, 3, 0, "g", 36);
    \u0275\u0275conditionalCreate(41, PizarraComponent_Conditional_1_Conditional_41_Template, 4, 6, "g", 37);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(42, PizarraComponent_Conditional_1_Conditional_42_Template, 2, 7, "input", 38);
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(43, "button", 39);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Template_button_click_43_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.fieldSheetOpen.set(true));
    });
    \u0275\u0275element(44, "tl-icon", 40);
    \u0275\u0275elementStart(45, "span");
    \u0275\u0275text(46);
    \u0275\u0275elementEnd();
    \u0275\u0275element(47, "tl-icon", 41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "div", 42)(49, "button", 43);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Template_button_click_49_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.zoomBy(0.82));
    });
    \u0275\u0275elementStart(50, "span", 44);
    \u0275\u0275text(51, "\u2212");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(52, "span", 45);
    \u0275\u0275text(53);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "button", 46);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Template_button_click_54_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.zoomBy(1.22));
    });
    \u0275\u0275elementStart(55, "span", 44);
    \u0275\u0275text(56, "+");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(57, "button", 47);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Template_button_click_57_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.resetCamera());
    });
    \u0275\u0275element(58, "tl-icon", 48);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(59, PizarraComponent_Conditional_1_Conditional_59_Template, 11, 4);
    \u0275\u0275conditionalCreate(60, PizarraComponent_Conditional_1_Conditional_60_Template, 7, 3, "div", 49);
    \u0275\u0275conditionalCreate(61, PizarraComponent_Conditional_1_Conditional_61_Template, 13, 4, "div", 50);
    \u0275\u0275elementStart(62, "p", 51);
    \u0275\u0275text(63);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(64, "aside", 52);
    \u0275\u0275repeaterCreate(65, PizarraComponent_Conditional_1_For_66_Template, 4, 8, "button", 53, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(67, "div", 54)(68, "button", 55);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Template_button_click_68_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.togglePlayback());
    });
    \u0275\u0275element(69, "tl-icon", 56);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(70, "div", 57);
    \u0275\u0275repeaterCreate(71, PizarraComponent_Conditional_1_For_72_Template, 3, 5, "button", 58, _forTrack0);
    \u0275\u0275elementStart(73, "button", 59);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Template_button_click_73_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.addPhase());
    });
    \u0275\u0275element(74, "tl-icon", 60);
    \u0275\u0275elementStart(75, "span");
    \u0275\u0275text(76, "Fase");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(77, "label", 61)(78, "span");
    \u0275\u0275text(79, "Duraci\xF3n");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(80, "input", 62);
    \u0275\u0275listener("change", function PizarraComponent_Conditional_1_Template_input_change_80_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setPhaseDuration($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(81, "span");
    \u0275\u0275text(82, "s");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(83, "button", 63);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Template_button_click_83_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.deletePhase());
    });
    \u0275\u0275element(84, "tl-icon", 64);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(85, "tl-sheet", 65);
    \u0275\u0275listener("closed", function PizarraComponent_Conditional_1_Template_tl_sheet_closed_85_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.moreOpen.set(false));
    });
    \u0275\u0275elementStart(86, "div", 66)(87, "button", 67);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Template_button_click_87_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.moreOpen.set(false);
      return \u0275\u0275resetView(ctx_r1.openDetails());
    });
    \u0275\u0275element(88, "tl-icon", 19);
    \u0275\u0275elementStart(89, "span");
    \u0275\u0275text(90, "Detalles del ejercicio");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(91, "button", 68);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Template_button_click_91_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.moreOpen.set(false);
      return \u0275\u0275resetView(ctx_r1.exportPng());
    });
    \u0275\u0275element(92, "tl-icon", 21);
    \u0275\u0275elementStart(93, "span");
    \u0275\u0275text(94, "Exportar imagen PNG");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(95, "button", 67);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Template_button_click_95_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleFullscreen());
    });
    \u0275\u0275element(96, "tl-icon", 48);
    \u0275\u0275elementStart(97, "span");
    \u0275\u0275text(98, "Pantalla completa");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(99, "tl-sheet", 69);
    \u0275\u0275listener("closed", function PizarraComponent_Conditional_1_Template_tl_sheet_closed_99_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.detailsOpen.set(false));
    });
    \u0275\u0275elementStart(100, "form", 70);
    \u0275\u0275listener("submit", function PizarraComponent_Conditional_1_Template_form_submit_100_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.applyDetails($event));
    });
    \u0275\u0275elementStart(101, "div", 71)(102, "label", 72);
    \u0275\u0275text(103, "Categor\xEDa");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(104, "select", 73);
    \u0275\u0275listener("change", function PizarraComponent_Conditional_1_Template_select_change_104_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.updateDetailsCategory($event));
    });
    \u0275\u0275repeaterCreate(105, PizarraComponent_Conditional_1_For_106_Template, 2, 3, "option", 74, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(107, "div", 75)(108, "div", 71)(109, "label", 76);
    \u0275\u0275text(110, "Duraci\xF3n (min)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(111, "input", 77);
    \u0275\u0275listener("change", function PizarraComponent_Conditional_1_Template_input_change_111_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.updateDetailsNumber("durationMin", $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(112, "div", 71)(113, "label", 78);
    \u0275\u0275text(114, "Jugadores");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(115, "input", 79);
    \u0275\u0275listener("change", function PizarraComponent_Conditional_1_Template_input_change_115_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.updateDetailsNumber("playersMin", $event));
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(116, "div", 71)(117, "label", 80);
    \u0275\u0275text(118, "Objetivo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(119, "textarea", 81);
    \u0275\u0275listener("input", function PizarraComponent_Conditional_1_Template_textarea_input_119_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.updateDetailsString("objective", $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(120, "div", 71)(121, "label", 82);
    \u0275\u0275text(122, "Descripci\xF3n y organizaci\xF3n");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(123, "textarea", 83);
    \u0275\u0275listener("input", function PizarraComponent_Conditional_1_Template_textarea_input_123_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.updateDetailsString("description", $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(124, "div", 71)(125, "label", 84);
    \u0275\u0275text(126, "Material");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(127, "input", 85);
    \u0275\u0275listener("input", function PizarraComponent_Conditional_1_Template_input_input_127_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.updateDetailsString("material", $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(128, "div", 71)(129, "label", 86);
    \u0275\u0275text(130, "Etiquetas");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(131, "input", 87);
    \u0275\u0275listener("input", function PizarraComponent_Conditional_1_Template_input_input_131_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.updateDetailsString("tagsText", $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(132, "p", 88);
    \u0275\u0275text(133, "Sep\xE1ralas con comas para encontrarlas en la biblioteca.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(134, "div", 89)(135, "button", 90);
    \u0275\u0275listener("click", function PizarraComponent_Conditional_1_Template_button_click_135_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.detailsOpen.set(false));
    });
    \u0275\u0275text(136, " Cancelar ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(137, "button", 91);
    \u0275\u0275element(138, "tl-icon", 25);
    \u0275\u0275text(139, " Guardar ejercicio ");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(140, "tl-sheet", 92);
    \u0275\u0275listener("closed", function PizarraComponent_Conditional_1_Template_tl_sheet_closed_140_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.fieldSheetOpen.set(false));
    });
    \u0275\u0275elementStart(141, "div", 93);
    \u0275\u0275repeaterCreate(142, PizarraComponent_Conditional_1_For_143_Template, 9, 10, "button", 94, _forTrack0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_30_0;
    let tmp_31_0;
    let tmp_32_0;
    let tmp_38_0;
    let tmp_40_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 22);
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r1.title());
    \u0275\u0275advance();
    \u0275\u0275classProp("board__status--dirty", ctx_r1.dirty());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.statusText());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r1.canUndo());
    \u0275\u0275advance();
    \u0275\u0275property("size", 20);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r1.canRedo());
    \u0275\u0275advance();
    \u0275\u0275property("size", 20);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 20);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.exporting());
    \u0275\u0275advance();
    \u0275\u0275property("size", 20);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 20);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 17);
    \u0275\u0275advance(6);
    \u0275\u0275attribute("aria-label", "Pizarra t\xE1ctica. " + ctx_r1.fieldLabel())("viewBox", ctx_r1.viewBox());
    \u0275\u0275advance(2);
    \u0275\u0275attribute("width", ctx_r1.spec().width + 56)("height", ctx_r1.spec().height + 56);
    \u0275\u0275advance();
    \u0275\u0275attribute("transform", ctx_r1.cameraTransform());
    \u0275\u0275advance(2);
    \u0275\u0275attribute("width", ctx_r1.spec().width)("height", ctx_r1.spec().height)("fill", ctx_r1.palette().surface);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.palette().stripes ? 31 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.markings().lines ? 32 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.markings().overlayLines ? 33 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.markings().spots);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.markings().goals);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.renderedElements());
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_30_0 = ctx_r1.draft()) ? 40 : -1, tmp_30_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_31_0 = ctx_r1.selectionOverlay()) ? 41 : -1, tmp_31_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_32_0 = ctx_r1.editing()) ? 42 : -1, tmp_32_0);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 17);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.fieldLabel());
    \u0275\u0275advance();
    \u0275\u0275property("size", 15);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("", ctx_r1.zoomPercent(), "%");
    \u0275\u0275advance(5);
    \u0275\u0275property("size", 17);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_38_0 = ctx_r1.panel()) ? 59 : -1, tmp_38_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.tool() !== "select" ? 60 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_40_0 = ctx_r1.selectedEl()) ? 61 : -1, tmp_40_0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.hint());
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.railTools);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("is-playing", ctx_r1.playing());
    \u0275\u0275property("title", ctx_r1.playing() ? "Pausar animaci\xF3n" : "Reproducir animaci\xF3n");
    \u0275\u0275attribute("aria-label", ctx_r1.playing() ? "Pausar animaci\xF3n" : "Reproducir animaci\xF3n");
    \u0275\u0275advance();
    \u0275\u0275property("name", ctx_r1.playing() ? "pause" : "play")("size", 18);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.phases());
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 16);
    \u0275\u0275advance(6);
    \u0275\u0275property("value", ctx_r1.durationSec())("disabled", ctx_r1.playing());
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r1.phases().length <= 1 || ctx_r1.playing());
    \u0275\u0275advance();
    \u0275\u0275property("size", 16);
    \u0275\u0275advance();
    \u0275\u0275property("open", ctx_r1.moreOpen());
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 18);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r1.exporting());
    \u0275\u0275advance();
    \u0275\u0275property("size", 18);
    \u0275\u0275advance(4);
    \u0275\u0275property("size", 18);
    \u0275\u0275advance(3);
    \u0275\u0275property("open", ctx_r1.detailsOpen());
    \u0275\u0275advance(5);
    \u0275\u0275property("value", ctx_r1.detailsDraft().category);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.categories);
    \u0275\u0275advance(6);
    \u0275\u0275property("value", ctx_r1.detailsDraft().durationMin);
    \u0275\u0275advance(4);
    \u0275\u0275property("value", ctx_r1.detailsDraft().playersMin);
    \u0275\u0275advance(4);
    \u0275\u0275property("value", ctx_r1.detailsDraft().objective);
    \u0275\u0275advance(4);
    \u0275\u0275property("value", ctx_r1.detailsDraft().description);
    \u0275\u0275advance(4);
    \u0275\u0275property("value", ctx_r1.detailsDraft().material);
    \u0275\u0275advance(4);
    \u0275\u0275property("value", ctx_r1.detailsDraft().tagsText);
    \u0275\u0275advance(7);
    \u0275\u0275property("size", 17);
    \u0275\u0275advance(2);
    \u0275\u0275property("open", ctx_r1.fieldSheetOpen());
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.fields);
  }
}
var DEFAULT_META = {
  category: "T\xE9cnica",
  objective: "",
  description: "",
  durationMin: 15,
  playersMin: 8,
  material: "",
  tags: []
};
var MIN_SCALE = 0.6;
var MAX_SCALE = 4;
function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}
function clone2(value) {
  return JSON.parse(JSON.stringify(value));
}
var PizarraComponent = class _PizarraComponent {
  store = inject(WorkspaceStore);
  route = inject(ActivatedRoute);
  router = inject(Router);
  toast = inject(ToastService);
  destroyRef = inject(DestroyRef);
  railTools = [
    { id: "select", label: "Seleccionar y mover", short: "Mover", icon: "pointer", shortcut: "V" },
    { id: "player", label: "Jugador", short: "Jugador", icon: "player", shortcut: "J" },
    { id: "ball", label: "Bal\xF3n", short: "Bal\xF3n", icon: "ball", shortcut: "B" },
    { id: "material", label: "Material", short: "Material", icon: "material", shortcut: "M" },
    { id: "draw", label: "Dibujo y formas", short: "Dibujo", icon: "zone", shortcut: "D" },
    { id: "text", label: "Texto", short: "Texto", icon: "text", shortcut: "T" }
  ];
  playerSides = [
    { value: "home", label: "Local" },
    { value: "away", label: "Visitante" },
    { value: "gk", label: "Portero" }
  ];
  quickColors = BOARD_COLORS.slice(0, 5);
  boardColors = BOARD_COLORS;
  arrowKinds = [
    { value: "pass", label: "Pase" },
    { value: "run", label: "Desmarque" },
    { value: "dribble", label: "Conducci\xF3n" },
    { value: "curve-left", label: "Curva izq." },
    { value: "curve-right", label: "Curva der." },
    { value: "double", label: "Doble sentido" }
  ];
  zoneKinds = [
    { value: "rect", label: "Zona rect\xE1ngulo" },
    { value: "circle", label: "Zona c\xEDrculo" }
  ];
  formations = FORMATIONS;
  materialGroups = MATERIAL_GROUPS;
  fields = FIELD_LIST;
  categories = CATEGORIES;
  exerciseId = signal(
    null,
    ...ngDevMode ? [{ debugName: "exerciseId" }] : (
      /* istanbul ignore next */
      []
    )
  );
  existingExercise = signal(
    null,
    ...ngDevMode ? [{ debugName: "existingExercise" }] : (
      /* istanbul ignore next */
      []
    )
  );
  notFound = signal(
    false,
    ...ngDevMode ? [{ debugName: "notFound" }] : (
      /* istanbul ignore next */
      []
    )
  );
  title = signal(
    "Nuevo ejercicio",
    ...ngDevMode ? [{ debugName: "title" }] : (
      /* istanbul ignore next */
      []
    )
  );
  field = signal(
    "full",
    ...ngDevMode ? [{ debugName: "field" }] : (
      /* istanbul ignore next */
      []
    )
  );
  elements = signal(
    [],
    ...ngDevMode ? [{ debugName: "elements" }] : (
      /* istanbul ignore next */
      []
    )
  );
  phases = signal(
    [],
    ...ngDevMode ? [{ debugName: "phases" }] : (
      /* istanbul ignore next */
      []
    )
  );
  activePhase = signal(
    0,
    ...ngDevMode ? [{ debugName: "activePhase" }] : (
      /* istanbul ignore next */
      []
    )
  );
  playing = signal(
    false,
    ...ngDevMode ? [{ debugName: "playing" }] : (
      /* istanbul ignore next */
      []
    )
  );
  playbackElements = signal(
    null,
    ...ngDevMode ? [{ debugName: "playbackElements" }] : (
      /* istanbul ignore next */
      []
    )
  );
  playbackPhaseIndex = signal(
    0,
    ...ngDevMode ? [{ debugName: "playbackPhaseIndex" }] : (
      /* istanbul ignore next */
      []
    )
  );
  dirty = signal(
    false,
    ...ngDevMode ? [{ debugName: "dirty" }] : (
      /* istanbul ignore next */
      []
    )
  );
  savedOnce = signal(
    false,
    ...ngDevMode ? [{ debugName: "savedOnce" }] : (
      /* istanbul ignore next */
      []
    )
  );
  exporting = signal(
    false,
    ...ngDevMode ? [{ debugName: "exporting" }] : (
      /* istanbul ignore next */
      []
    )
  );
  tool = signal(
    "select",
    ...ngDevMode ? [{ debugName: "tool" }] : (
      /* istanbul ignore next */
      []
    )
  );
  panel = signal(
    null,
    ...ngDevMode ? [{ debugName: "panel" }] : (
      /* istanbul ignore next */
      []
    )
  );
  playerSide = signal(
    "home",
    ...ngDevMode ? [{ debugName: "playerSide" }] : (
      /* istanbul ignore next */
      []
    )
  );
  playerColor = signal(
    null,
    ...ngDevMode ? [{ debugName: "playerColor" }] : (
      /* istanbul ignore next */
      []
    )
  );
  playerName = signal(
    "",
    ...ngDevMode ? [{ debugName: "playerName" }] : (
      /* istanbul ignore next */
      []
    )
  );
  playerFixedNumber = signal(
    null,
    ...ngDevMode ? [{ debugName: "playerFixedNumber" }] : (
      /* istanbul ignore next */
      []
    )
  );
  formationReflect = signal(
    false,
    ...ngDevMode ? [{ debugName: "formationReflect" }] : (
      /* istanbul ignore next */
      []
    )
  );
  materialKind = signal(
    "cone",
    ...ngDevMode ? [{ debugName: "materialKind" }] : (
      /* istanbul ignore next */
      []
    )
  );
  materialColor = signal(
    null,
    ...ngDevMode ? [{ debugName: "materialColor" }] : (
      /* istanbul ignore next */
      []
    )
  );
  materialSearch = signal(
    "",
    ...ngDevMode ? [{ debugName: "materialSearch" }] : (
      /* istanbul ignore next */
      []
    )
  );
  arrowKind = signal(
    "pass",
    ...ngDevMode ? [{ debugName: "arrowKind" }] : (
      /* istanbul ignore next */
      []
    )
  );
  zoneKind = signal(
    "rect",
    ...ngDevMode ? [{ debugName: "zoneKind" }] : (
      /* istanbul ignore next */
      []
    )
  );
  lineDashed = signal(
    true,
    ...ngDevMode ? [{ debugName: "lineDashed" }] : (
      /* istanbul ignore next */
      []
    )
  );
  continuous = signal(
    false,
    ...ngDevMode ? [{ debugName: "continuous" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedId = signal(
    null,
    ...ngDevMode ? [{ debugName: "selectedId" }] : (
      /* istanbul ignore next */
      []
    )
  );
  draft = signal(
    null,
    ...ngDevMode ? [{ debugName: "draft" }] : (
      /* istanbul ignore next */
      []
    )
  );
  camera = signal(
    { tx: 0, ty: 0, scale: 1 },
    ...ngDevMode ? [{ debugName: "camera" }] : (
      /* istanbul ignore next */
      []
    )
  );
  editing = signal(
    null,
    ...ngDevMode ? [{ debugName: "editing" }] : (
      /* istanbul ignore next */
      []
    )
  );
  editingValue = signal(
    "",
    ...ngDevMode ? [{ debugName: "editingValue" }] : (
      /* istanbul ignore next */
      []
    )
  );
  fieldSheetOpen = signal(
    false,
    ...ngDevMode ? [{ debugName: "fieldSheetOpen" }] : (
      /* istanbul ignore next */
      []
    )
  );
  meta = signal(
    __spreadValues({}, DEFAULT_META),
    ...ngDevMode ? [{ debugName: "meta" }] : (
      /* istanbul ignore next */
      []
    )
  );
  detailsOpen = signal(
    false,
    ...ngDevMode ? [{ debugName: "detailsOpen" }] : (
      /* istanbul ignore next */
      []
    )
  );
  detailsDraft = signal(
    __spreadProps(__spreadValues({}, DEFAULT_META), { tagsText: "" }),
    ...ngDevMode ? [{ debugName: "detailsDraft" }] : (
      /* istanbul ignore next */
      []
    )
  );
  moreOpen = signal(
    false,
    ...ngDevMode ? [{ debugName: "moreOpen" }] : (
      /* istanbul ignore next */
      []
    )
  );
  history = new BoardHistory({
    doc: { field: "full", elements: [] },
    active: 0
  });
  canUndo = signal(
    false,
    ...ngDevMode ? [{ debugName: "canUndo" }] : (
      /* istanbul ignore next */
      []
    )
  );
  canRedo = signal(
    false,
    ...ngDevMode ? [{ debugName: "canRedo" }] : (
      /* istanbul ignore next */
      []
    )
  );
  rafId = null;
  playStart = 0;
  playIndex = 0;
  renderedElements = computed(
    () => this.playbackElements() ?? this.elements(),
    ...ngDevMode ? [{ debugName: "renderedElements" }] : (
      /* istanbul ignore next */
      []
    )
  );
  displayedPhaseIndex = computed(
    () => this.playing() ? this.playbackPhaseIndex() : this.activePhase(),
    ...ngDevMode ? [{ debugName: "displayedPhaseIndex" }] : (
      /* istanbul ignore next */
      []
    )
  );
  durationSec = computed(
    () => {
      const phase = this.phases()[this.activePhase()];
      return phase ? Math.round(phase.durationMs / 1e3 * 10) / 10 : 1.2;
    },
    ...ngDevMode ? [{ debugName: "durationSec" }] : (
      /* istanbul ignore next */
      []
    )
  );
  pointers = /* @__PURE__ */ new Map();
  shapeCache = /* @__PURE__ */ new WeakMap();
  gesture = null;
  pinch = null;
  svgRef = viewChild.required(
    "svg",
    ...ngDevMode ? [{ debugName: "svgRef" }] : (
      /* istanbul ignore next */
      []
    )
  );
  canvasRef = viewChild.required(
    "canvas",
    ...ngDevMode ? [{ debugName: "canvasRef" }] : (
      /* istanbul ignore next */
      []
    )
  );
  textInputRef = viewChild(
    "textInput",
    ...ngDevMode ? [{ debugName: "textInputRef" }] : (
      /* istanbul ignore next */
      []
    )
  );
  spec = computed(
    () => FIELD_SPECS[this.field()],
    ...ngDevMode ? [{ debugName: "spec" }] : (
      /* istanbul ignore next */
      []
    )
  );
  palette = computed(
    () => fieldPalette(this.field()),
    ...ngDevMode ? [{ debugName: "palette" }] : (
      /* istanbul ignore next */
      []
    )
  );
  markings = computed(
    () => buildField(this.field()),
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
  fieldLabel = computed(
    () => FIELD_SPECS[this.field()].label,
    ...ngDevMode ? [{ debugName: "fieldLabel" }] : (
      /* istanbul ignore next */
      []
    )
  );
  stripeXs = computed(
    () => {
      const stripes = this.markings().stripes;
      return Array.from({ length: stripes.count }, (_, i) => i * stripes.stripeWidth).filter((_, i) => i % 2 === 1);
    },
    ...ngDevMode ? [{ debugName: "stripeXs" }] : (
      /* istanbul ignore next */
      []
    )
  );
  cameraTransform = computed(
    () => {
      const cam = this.camera();
      return `translate(${cam.tx} ${cam.ty}) scale(${cam.scale})`;
    },
    ...ngDevMode ? [{ debugName: "cameraTransform" }] : (
      /* istanbul ignore next */
      []
    )
  );
  zoomPercent = computed(
    () => Math.round(this.camera().scale * 100),
    ...ngDevMode ? [{ debugName: "zoomPercent" }] : (
      /* istanbul ignore next */
      []
    )
  );
  materialResults = computed(
    () => filteredMaterials(this.materialSearch()),
    ...ngDevMode ? [{ debugName: "materialResults" }] : (
      /* istanbul ignore next */
      []
    )
  );
  materialGroupsView = computed(
    () => this.materialGroups.map((group) => ({
      group,
      items: this.materialResults().filter((mat) => mat.group === group)
    })).filter((entry) => entry.items.length > 0),
    ...ngDevMode ? [{ debugName: "materialGroupsView" }] : (
      /* istanbul ignore next */
      []
    )
  );
  roster = computed(
    () => this.store.activePlayers(),
    ...ngDevMode ? [{ debugName: "roster" }] : (
      /* istanbul ignore next */
      []
    )
  );
  armed = computed(
    () => {
      switch (this.tool()) {
        case "player":
          return this.playerName() ? `Jugador \xB7 ${this.playerName()}` : this.playerColor() ? `Jugador ${this.quickColors.find((c) => c.value === this.playerColor())?.label ?? ""}` : `Jugador ${this.playerSide() === "away" ? "visitante" : this.playerSide() === "gk" ? "portero" : "local"}`;
        case "ball":
          return "Bal\xF3n";
        case "material":
          return materialDef(this.materialKind()).label;
        case "arrow":
          return this.arrowKinds.find((a) => a.value === this.arrowKind())?.label ?? "Flecha";
        case "zone":
          return this.zoneKinds.find((z) => z.value === this.zoneKind())?.label ?? "Zona";
        case "line":
          return this.lineDashed() ? "L\xEDnea discontinua" : "L\xEDnea continua";
        case "freehand":
          return "Dibujo a mano alzada";
        case "text":
          return "Texto";
        default:
          return "";
      }
    },
    ...ngDevMode ? [{ debugName: "armed" }] : (
      /* istanbul ignore next */
      []
    )
  );
  panelTitle = computed(
    () => {
      switch (this.panel()) {
        case "player":
          return "Jugadores";
        case "material":
          return "Material";
        case "draw":
          return "Dibujo y formas";
        default:
          return "";
      }
    },
    ...ngDevMode ? [{ debugName: "panelTitle" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedArrow = computed(
    () => {
      const el = this.selectedEl();
      return el?.type === "arrow" || el?.type === "line" ? el : null;
    },
    ...ngDevMode ? [{ debugName: "selectedArrow" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedZone = computed(
    () => {
      const el = this.selectedEl();
      return el?.type === "zone" ? el : null;
    },
    ...ngDevMode ? [{ debugName: "selectedZone" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedColor = computed(
    () => {
      const el = this.selectedEl();
      if (!el)
        return null;
      switch (el.type) {
        case "player":
        case "material":
        case "arrow":
        case "zone":
        case "line":
        case "freehand":
          return el.color ?? null;
        default:
          return null;
      }
    },
    ...ngDevMode ? [{ debugName: "selectedColor" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedEl = computed(
    () => {
      const id = this.selectedId();
      if (!id)
        return null;
      return this.elements().find((el) => el.id === id) ?? null;
    },
    ...ngDevMode ? [{ debugName: "selectedEl" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectionOverlay = computed(
    () => {
      const el = this.selectedEl();
      if (!el || this.editing() || this.playing())
        return null;
      const b = elementBounds(el);
      const pad = 8;
      return { x: b.x - pad, y: b.y - pad, w: b.w + pad * 2, h: b.h + pad * 2 };
    },
    ...ngDevMode ? [{ debugName: "selectionOverlay" }] : (
      /* istanbul ignore next */
      []
    )
  );
  handleRadius = computed(
    () => 9 / this.camera().scale,
    ...ngDevMode ? [{ debugName: "handleRadius" }] : (
      /* istanbul ignore next */
      []
    )
  );
  draftShapes = computed(
    () => {
      const d = this.draft();
      return d ? elementShapes(d) : [];
    },
    ...ngDevMode ? [{ debugName: "draftShapes" }] : (
      /* istanbul ignore next */
      []
    )
  );
  statusText = computed(
    () => {
      if (this.dirty())
        return "Cambios sin guardar";
      if (this.savedOnce() || this.exerciseId())
        return "Guardado";
      return "Borrador";
    },
    ...ngDevMode ? [{ debugName: "statusText" }] : (
      /* istanbul ignore next */
      []
    )
  );
  hint = computed(
    () => {
      switch (this.tool()) {
        case "player":
          return "Toca el campo para colocar un jugador";
        case "ball":
          return "Toca el campo para colocar el bal\xF3n";
        case "material":
          return "Toca el campo para colocar el material";
        case "arrow":
          return "Arrastra desde el origen hasta el destino";
        case "zone":
          return "Arrastra para marcar la zona";
        case "line":
          return "Arrastra para dibujar la l\xEDnea";
        case "freehand":
          return "Dibuja libremente con el dedo o el rat\xF3n";
        case "text":
          return "Toca el campo para escribir";
        default:
          return this.selectedId() ? "Arrastra para mover \xB7 doble toque en un texto para editarlo" : "Arrastra el campo para desplazarte \xB7 rueda o pinza para acercar";
      }
    },
    ...ngDevMode ? [{ debugName: "hint" }] : (
      /* istanbul ignore next */
      []
    )
  );
  armedPreview = computed(
    () => {
      switch (this.tool()) {
        case "material":
          return materialPreviewShapes(this.materialKind(), this.materialColor() ?? void 0);
        case "arrow":
          return this.arrowPreview(this.arrowKind());
        case "zone":
          return this.zonePreview(this.zoneKind());
        default:
          return [];
      }
    },
    ...ngDevMode ? [{ debugName: "armedPreview" }] : (
      /* istanbul ignore next */
      []
    )
  );
  armedPanel = computed(
    () => {
      switch (this.tool()) {
        case "player":
          return "player";
        case "material":
          return "material";
        case "arrow":
        case "zone":
        case "line":
        case "freehand":
          return "draw";
        default:
          return null;
      }
    },
    ...ngDevMode ? [{ debugName: "armedPanel" }] : (
      /* istanbul ignore next */
      []
    )
  );
  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.rafId !== null)
        cancelAnimationFrame(this.rafId);
    });
    this.route.paramMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      const id = params.get("id");
      if (id && id === this.exerciseId() && this.existingExercise())
        return;
      this.load(id);
    });
  }
  load(id) {
    this.stopPlayback(false);
    this.notFound.set(false);
    this.selectedId.set(null);
    this.editing.set(null);
    this.draft.set(null);
    this.gesture = null;
    this.pointers.clear();
    this.pinch = null;
    this.panel.set(null);
    this.tool.set("select");
    this.camera.set({ tx: 0, ty: 0, scale: 1 });
    this.fieldSheetOpen.set(false);
    if (!id) {
      this.exerciseId.set(null);
      this.existingExercise.set(null);
      this.title.set("Nuevo ejercicio");
      this.meta.set(__spreadValues({}, DEFAULT_META));
      this.detailsOpen.set(false);
      this.field.set(typeof window !== "undefined" && window.innerWidth < 820 ? "vertical" : "full");
      this.elements.set([]);
      this.phases.set([{ id: newId("fase"), durationMs: 1200, elements: [] }]);
      this.activePhase.set(0);
      this.dirty.set(false);
      this.savedOnce.set(false);
      this.resetHistory();
      return;
    }
    const exercise = this.store.exercises().find((e) => e.id === id) ?? null;
    if (!exercise) {
      this.notFound.set(true);
      return;
    }
    this.exerciseId.set(exercise.id);
    this.existingExercise.set(exercise);
    this.title.set(exercise.title);
    this.meta.set({
      category: exercise.category,
      objective: exercise.objective,
      description: exercise.description,
      durationMin: exercise.durationMin,
      playersMin: exercise.playersMin,
      material: exercise.material,
      tags: [...exercise.tags]
    });
    this.field.set(exercise.board.field);
    const phases = exercise.board.phases && exercise.board.phases.length > 0 ? clone2(exercise.board.phases) : [
      {
        id: newId("fase"),
        durationMs: 1200,
        elements: clone2(exercise.board.elements)
      }
    ];
    this.phases.set(phases);
    this.activePhase.set(0);
    this.elements.set(clone2(phases[0].elements));
    this.dirty.set(false);
    this.savedOnce.set(true);
    this.resetHistory();
    if (this.route.snapshot.queryParamMap.get("detalles") === "1") {
      this.openDetails();
    }
  }
  resetHistory() {
    this.history = new BoardHistory(this.historyState());
    this.syncHistoryFlags();
  }
  syncHistoryFlags() {
    this.canUndo.set(this.history.canUndo);
    this.canRedo.set(this.history.canRedo);
  }
  syncActivePhase() {
    const phases = this.phases();
    const index = this.activePhase();
    if (phases.length === 0) {
      this.phases.set([{ id: newId("fase"), durationMs: 1200, elements: clone2(this.elements()) }]);
      this.activePhase.set(0);
      return;
    }
    if (!phases[index])
      return;
    this.phases.set(phases.map((phase, i) => i === index ? __spreadProps(__spreadValues({}, phase), { elements: clone2(this.elements()) }) : phase));
  }
  buildDoc() {
    this.syncActivePhase();
    return {
      field: this.field(),
      elements: clone2(this.elements()),
      phases: clone2(this.phases())
    };
  }
  historyState() {
    return { doc: this.buildDoc(), active: this.activePhase() };
  }
  commitHistory() {
    this.history.push(this.historyState());
    this.syncHistoryFlags();
    this.dirty.set(true);
  }
  shapes(element) {
    let cached = this.shapeCache.get(element);
    if (!cached) {
      cached = elementShapes(element);
      this.shapeCache.set(element, cached);
    }
    return cached;
  }
  setTool(tool) {
    if (this.playing())
      this.stopPlayback(true);
    if (this.editing())
      this.commitText();
    this.tool.set(tool);
    this.panel.set(null);
    if (tool !== "select")
      this.selectedId.set(null);
    this.draft.set(null);
    if (this.gesture && this.gesture.kind !== "drag" && this.gesture.kind !== "handle" && this.gesture.kind !== "pan") {
      this.gesture = null;
    }
  }
  onRail(tool) {
    if (this.editing())
      this.commitText();
    if (tool === "select") {
      this.setTool("select");
      return;
    }
    if (tool === "player") {
      this.openPanel("player");
      return;
    }
    if (tool === "material") {
      this.materialSearch.set("");
      this.openPanel("material");
      return;
    }
    if (tool === "draw") {
      this.openPanel("draw");
      return;
    }
    if (tool === "ball") {
      this.setTool("ball");
      return;
    }
    this.setTool("text");
  }
  openPanel(panel) {
    this.selectedId.set(null);
    this.panel.set(panel);
  }
  openArmedPanel() {
    const target = this.armedPanel();
    if (!target)
      return;
    if (target === "material")
      this.materialSearch.set("");
    this.openPanel(target);
  }
  closePanel() {
    this.panel.set(null);
  }
  isRailActive(id) {
    const open = this.panel();
    if (open) {
      return id === "player" && open === "player" || id === "material" && open === "material" || id === "draw" && open === "draw";
    }
    switch (id) {
      case "select":
        return this.tool() === "select";
      case "ball":
        return this.tool() === "ball";
      case "text":
        return this.tool() === "text";
      case "player":
        return this.tool() === "player";
      case "material":
        return this.tool() === "material";
      case "draw":
        return this.tool() === "arrow" || this.tool() === "zone" || this.tool() === "line" || this.tool() === "freehand";
    }
  }
  pickPlayerSide(side) {
    this.playerSide.set(side);
    this.playerColor.set(null);
    this.playerName.set("");
    this.playerFixedNumber.set(null);
    this.setTool("player");
  }
  pickPlayerColor(color) {
    this.playerSide.set("home");
    this.playerColor.set(color);
    this.playerName.set("");
    this.playerFixedNumber.set(null);
    this.setTool("player");
  }
  pickRosterPlayer(player) {
    this.playerSide.set("home");
    this.playerColor.set(null);
    this.playerFixedNumber.set(player.number);
    this.playerName.set(player.name);
    this.setTool("player");
  }
  applyFormation(id) {
    const side = this.playerSide() === "away" ? "away" : "home";
    const points = buildFormationPlayers(this.field(), id, side, this.formationReflect());
    if (!points)
      return;
    const color = this.playerColor() ?? void 0;
    const players = points.map((p) => ({
      id: newId("el"),
      type: "player",
      x: p.x,
      y: p.y,
      side,
      number: p.number,
      color
    }));
    this.elements.update((list) => [
      ...list.filter((el) => !(el.type === "player" && el.side === side)),
      ...players
    ]);
    this.selectedId.set(null);
    this.setTool("select");
    this.commitHistory();
    this.toast.show(`Formaci\xF3n ${id} colocada`, "success");
  }
  pickMaterial(kind) {
    this.materialKind.set(kind);
    this.setTool("material");
  }
  toggleMaterialColor(color) {
    this.materialColor.update((current) => current === color ? null : color);
  }
  pickArrow(kind) {
    this.arrowKind.set(kind);
    this.setTool("arrow");
  }
  pickZone(kind) {
    this.zoneKind.set(kind);
    this.setTool("zone");
  }
  pickLine(dashed) {
    this.lineDashed.set(dashed);
    this.setTool("line");
  }
  pickFreehand() {
    this.setTool("freehand");
  }
  pickText() {
    this.setTool("text");
  }
  arrowPreview(kind) {
    return elementShapes({
      id: "preview",
      type: "arrow",
      x1: -22,
      y1: 9,
      x2: 22,
      y2: -9,
      kind
    });
  }
  zonePreview(kind) {
    return elementShapes({
      id: "preview",
      type: "zone",
      x: kind === "circle" ? -18 : -20,
      y: -14,
      w: kind === "circle" ? 36 : 40,
      h: 28,
      kind
    });
  }
  materialPreview(kind) {
    return materialPreviewShapes(kind, this.materialColor() ?? void 0);
  }
  linePreview(dashed) {
    return elementShapes({
      id: "preview",
      type: "line",
      x1: -20,
      y1: 8,
      x2: 20,
      y2: -8,
      dashed
    });
  }
  onTitleInput(event) {
    this.title.set(event.target.value);
    this.dirty.set(true);
  }
  undo() {
    this.stopPlayback(false);
    const snapshot = this.history.undo();
    if (!snapshot)
      return;
    this.applySnapshot(snapshot);
  }
  redo() {
    this.stopPlayback(false);
    const snapshot = this.history.redo();
    if (!snapshot)
      return;
    this.applySnapshot(snapshot);
  }
  applySnapshot(snapshot) {
    this.field.set(snapshot.doc.field);
    const phases = snapshot.doc.phases && snapshot.doc.phases.length > 0 ? clone2(snapshot.doc.phases) : [{ id: newId("fase"), durationMs: 1200, elements: clone2(snapshot.doc.elements) }];
    const active = Math.max(0, Math.min(phases.length - 1, snapshot.active));
    this.phases.set(phases);
    this.activePhase.set(active);
    this.elements.set(clone2(phases[active].elements));
    const selected = this.selectedId();
    if (selected && !phases[active].elements.some((el) => el.id === selected)) {
      this.selectedId.set(null);
    }
    this.syncHistoryFlags();
    this.dirty.set(true);
  }
  async save() {
    this.stopPlayback(false);
    const title = this.title().trim() || "Nuevo ejercicio";
    this.title.set(title);
    const base = this.existingExercise() ?? this.store.createBlankExercise(title);
    const meta = this.meta();
    const exercise = __spreadProps(__spreadValues({}, base), {
      title,
      teamId: base.teamId || this.store.team()?.id || "",
      category: meta.category,
      objective: meta.objective,
      description: meta.description,
      durationMin: meta.durationMin,
      playersMin: meta.playersMin,
      material: meta.material,
      tags: meta.tags,
      board: this.buildDoc(),
      updatedAt: todayIso()
    });
    const saved = this.store.saveExercise(exercise);
    this.existingExercise.set(saved);
    this.savedOnce.set(true);
    await this.store.persistNow();
    if (this.store.saveState() === "error") {
      this.dirty.set(true);
      this.toast.show("No se pudo guardar en este dispositivo", "error");
      return;
    }
    this.dirty.set(false);
    if (this.exerciseId() !== saved.id) {
      this.exerciseId.set(saved.id);
      void this.router.navigate(["/pizarra", saved.id], { replaceUrl: true });
    }
    this.toast.show("Ejercicio guardado", "success");
  }
  async exportPng() {
    if (this.exporting())
      return;
    this.exporting.set(true);
    const ok = await exportBoardPng({ field: this.field(), elements: this.renderedElements() }, safePngName(this.title()));
    this.exporting.set(false);
    if (ok) {
      this.toast.show("Imagen PNG exportada", "success");
    } else {
      this.toast.show("No se pudo exportar la imagen", "error");
    }
  }
  openDetails() {
    const meta = this.meta();
    this.detailsDraft.set(__spreadProps(__spreadValues({}, meta), { tagsText: meta.tags.join(", ") }));
    this.detailsOpen.set(true);
  }
  updateDetailsString(key, event) {
    const value = event.target.value;
    this.detailsDraft.update((draft) => __spreadProps(__spreadValues({}, draft), { [key]: value }));
  }
  updateDetailsCategory(event) {
    const value = event.target.value;
    this.detailsDraft.update((draft) => __spreadProps(__spreadValues({}, draft), { category: value }));
  }
  updateDetailsNumber(key, event) {
    const raw = Number(event.target.value);
    const max = key === "durationMin" ? 240 : 60;
    const value = Number.isFinite(raw) ? Math.max(1, Math.min(max, Math.round(raw))) : 1;
    this.detailsDraft.update((draft) => __spreadProps(__spreadValues({}, draft), { [key]: value }));
  }
  async applyDetails(event) {
    event.preventDefault();
    const draft = this.detailsDraft();
    const tags = draft.tagsText.split(",").map((tag) => tag.trim()).filter((tag) => tag.length > 0).slice(0, 8);
    this.meta.set({
      category: draft.category,
      objective: draft.objective.trim(),
      description: draft.description.trim(),
      durationMin: draft.durationMin,
      playersMin: draft.playersMin,
      material: draft.material.trim(),
      tags
    });
    this.dirty.set(true);
    this.detailsOpen.set(false);
    await this.save();
  }
  chooseField(field) {
    if (field === this.field()) {
      this.fieldSheetOpen.set(false);
      return;
    }
    this.stopPlayback(false);
    this.syncActivePhase();
    const previous = this.field();
    this.field.set(field);
    this.phases.set(this.phases().map((phase) => __spreadProps(__spreadValues({}, phase), {
      elements: rescaleElements(phase.elements, previous, field)
    })));
    this.elements.set(rescaleElements(this.elements(), previous, field));
    this.selectedId.set(null);
    this.camera.set({ tx: 0, ty: 0, scale: 1 });
    this.fieldSheetOpen.set(false);
    this.commitHistory();
  }
  selectPhase(index) {
    if (this.playing())
      this.stopPlayback(false);
    if (index === this.activePhase() || !this.phases()[index])
      return;
    this.syncActivePhase();
    const phases = this.phases();
    this.activePhase.set(index);
    this.elements.set(clone2(phases[index].elements));
    this.selectedId.set(null);
    this.draft.set(null);
  }
  addPhase() {
    this.stopPlayback(false);
    this.syncActivePhase();
    const phases = this.phases();
    const index = this.activePhase();
    const current = phases[index];
    const next = {
      id: newId("fase"),
      durationMs: current?.durationMs ?? 1200,
      elements: clone2(this.elements())
    };
    const updated = [...phases];
    updated.splice(index + 1, 0, next);
    this.phases.set(updated);
    this.activePhase.set(index + 1);
    this.selectedId.set(null);
    this.commitHistory();
  }
  deletePhase() {
    if (this.phases().length <= 1)
      return;
    this.stopPlayback(false);
    this.syncActivePhase();
    const phases = this.phases();
    const index = this.activePhase();
    const updated = phases.filter((_, i) => i !== index);
    const nextActive = Math.max(0, Math.min(updated.length - 1, index));
    this.phases.set(updated);
    this.activePhase.set(nextActive);
    this.elements.set(clone2(updated[nextActive].elements));
    this.selectedId.set(null);
    this.commitHistory();
  }
  setPhaseDuration(event) {
    const seconds = Number(event.target.value);
    const durationMs = clamp(Math.round((Number.isFinite(seconds) ? seconds : 1.2) * 1e3), 200, 1e4);
    this.syncActivePhase();
    const index = this.activePhase();
    this.phases.set(this.phases().map((phase, i) => i === index ? __spreadProps(__spreadValues({}, phase), { durationMs }) : phase));
    this.commitHistory();
  }
  togglePlayback() {
    if (this.playing()) {
      this.stopPlayback(true);
      return;
    }
    this.startPlayback();
  }
  startPlayback() {
    if (this.phases().length < 2) {
      this.toast.show("A\xF1ade una segunda fase para reproducir la animaci\xF3n");
      return;
    }
    this.syncActivePhase();
    this.selectedId.set(null);
    this.draft.set(null);
    this.panel.set(null);
    this.playIndex = this.activePhase();
    this.playStart = performance.now();
    this.playbackPhaseIndex.set(this.playIndex);
    this.playing.set(true);
    this.rafId = requestAnimationFrame(this.tick);
  }
  tick = () => {
    if (!this.playing())
      return;
    const phases = this.phases();
    if (phases.length < 2) {
      this.stopPlayback(false);
      return;
    }
    const index = this.playIndex % phases.length;
    const nextIndex = (index + 1) % phases.length;
    const duration = Math.max(250, phases[index].durationMs || 1200);
    const elapsed = performance.now() - this.playStart;
    const t = Math.min(1, elapsed / duration);
    this.playbackElements.set(interpolateElements(phases[index].elements, phases[nextIndex].elements, t));
    this.playbackPhaseIndex.set(t >= 1 ? nextIndex : index);
    if (t >= 1) {
      this.playIndex = nextIndex;
      this.playStart = performance.now();
    }
    this.rafId = requestAnimationFrame(this.tick);
  };
  stopPlayback(commitCurrentPhase) {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    const wasPlaying = this.playing();
    this.playing.set(false);
    this.playbackElements.set(null);
    if (wasPlaying && commitCurrentPhase) {
      const phases = this.phases();
      const index = Math.max(0, Math.min(phases.length - 1, this.playbackPhaseIndex()));
      this.activePhase.set(index);
      this.elements.set(clone2(phases[index]?.elements ?? []));
      this.selectedId.set(null);
    }
  }
  zoomBy(factor) {
    const spec = this.spec();
    const base = { x: spec.width / 2, y: spec.height / 2 };
    this.zoomAround(base, this.camera().scale * factor);
  }
  resetCamera() {
    this.camera.set({ tx: 0, ty: 0, scale: 1 });
  }
  zoomAround(base, targetScale) {
    const cam = this.camera();
    const scale = clamp(targetScale, MIN_SCALE, MAX_SCALE);
    const fx = (base.x - cam.tx) / cam.scale;
    const fy = (base.y - cam.ty) / cam.scale;
    this.camera.set({
      scale,
      tx: base.x - fx * scale,
      ty: base.y - fy * scale
    });
  }
  basePoint(event) {
    const svg = this.svgRef().nativeElement;
    const ctm = svg.getScreenCTM();
    if (!ctm)
      return null;
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(ctm.inverse());
    return { x: point.x, y: point.y };
  }
  logicalFromBase(base) {
    const cam = this.camera();
    return { x: (base.x - cam.tx) / cam.scale, y: (base.y - cam.ty) / cam.scale };
  }
  containerPoint(logical) {
    const svg = this.svgRef().nativeElement;
    const canvas = this.canvasRef().nativeElement;
    const ctm = svg.getScreenCTM();
    const cam = this.camera();
    if (!ctm)
      return { left: 0, top: 0, scale: 1 };
    const base = { x: cam.tx + cam.scale * logical.x, y: cam.ty + cam.scale * logical.y };
    const client = new DOMPoint(base.x, base.y).matrixTransform(ctm);
    const rect = canvas.getBoundingClientRect();
    const factor = Math.hypot(ctm.a, ctm.b) * cam.scale;
    return { left: client.x - rect.left, top: client.y - rect.top, scale: factor };
  }
  onWheel(event) {
    if (this.editing())
      return;
    event.preventDefault();
    const base = this.basePoint(event);
    if (!base)
      return;
    const factor = Math.exp(-event.deltaY * 15e-4);
    this.zoomAround(base, this.camera().scale * factor);
  }
  onPointerDown(event) {
    if (event.pointerType === "mouse" && event.button !== 0)
      return;
    if (this.editing())
      return;
    if (this.playing()) {
      this.stopPlayback(true);
      return;
    }
    const base = this.basePoint(event);
    if (!base)
      return;
    const svg = this.svgRef().nativeElement;
    try {
      svg.setPointerCapture(event.pointerId);
    } catch {
    }
    this.pointers.set(event.pointerId, { base });
    if (this.pointers.size === 2) {
      this.cancelGesture();
      this.startPinch();
      return;
    }
    if (this.pointers.size > 1)
      return;
    const logical = this.logicalFromBase(base);
    const tool = this.tool();
    const touch = event.pointerType === "touch";
    const hitSlop = (touch ? 18 : 8) / this.camera().scale;
    const handleRadius = (touch ? 26 : 18) / this.camera().scale;
    if (tool === "select") {
      const selected = this.selectedEl();
      if (selected) {
        const handle = this.handleAt(selected, logical, handleRadius);
        if (handle) {
          this.gesture = {
            kind: "handle",
            pointerId: event.pointerId,
            handle,
            original: clone2(selected),
            before: boardSnapshot(this.buildDoc()),
            moved: false
          };
          return;
        }
      }
      const hit = hitTest(this.elements(), logical, hitSlop);
      if (hit) {
        this.selectedId.set(hit.id);
        this.gesture = {
          kind: "drag",
          pointerId: event.pointerId,
          start: logical,
          original: clone2(hit),
          before: boardSnapshot(this.buildDoc()),
          moved: false
        };
      } else {
        this.selectedId.set(null);
        this.gesture = { kind: "pan", pointerId: event.pointerId, lastBase: base };
      }
      return;
    }
    if (tool === "player" || tool === "ball" || tool === "material") {
      this.gesture = { kind: "place", pointerId: event.pointerId, start: logical, moved: false };
      return;
    }
    if (tool === "arrow") {
      this.gesture = { kind: "arrow", pointerId: event.pointerId, start: logical };
      this.draft.set({
        id: "draft",
        type: "arrow",
        x1: logical.x,
        y1: logical.y,
        x2: logical.x,
        y2: logical.y,
        kind: this.arrowKind()
      });
      return;
    }
    if (tool === "line") {
      this.gesture = { kind: "line", pointerId: event.pointerId, start: logical };
      this.draft.set({
        id: "draft",
        type: "line",
        x1: logical.x,
        y1: logical.y,
        x2: logical.x,
        y2: logical.y,
        dashed: this.lineDashed()
      });
      return;
    }
    if (tool === "freehand") {
      this.gesture = {
        kind: "freehand",
        pointerId: event.pointerId,
        points: [[logical.x, logical.y]]
      };
      this.draft.set({
        id: "draft",
        type: "freehand",
        points: [[logical.x, logical.y]],
        width: 3.4
      });
      return;
    }
    if (tool === "zone") {
      this.gesture = { kind: "zone", pointerId: event.pointerId, start: logical };
      this.draft.set({
        id: "draft",
        type: "zone",
        x: logical.x,
        y: logical.y,
        w: 0,
        h: 0,
        kind: this.zoneKind()
      });
      return;
    }
    if (tool === "text") {
      const pos = clampToBounds(this.field(), logical, 20);
      const text = {
        id: newId("el"),
        type: "text",
        x: pos.x,
        y: pos.y,
        text: "",
        size: 22
      };
      this.elements.update((list) => [...list, text]);
      this.tool.set("select");
      this.openTextEditor(text.id, true);
    }
  }
  placePoint(logical) {
    const tool = this.tool();
    if (tool === "player") {
      const side = this.playerSide();
      const pos = clampToBounds(this.field(), logical, 22);
      const player = {
        id: newId("el"),
        type: "player",
        x: pos.x,
        y: pos.y,
        side,
        number: this.playerFixedNumber() ?? nextPlayerNumber(this.elements(), side),
        color: this.playerColor() ?? void 0,
        label: this.playerName() || void 0
      };
      this.addElement(player, this.continuous());
      return;
    }
    if (tool === "ball") {
      const pos = clampToBounds(this.field(), logical, 14);
      this.addElement({ id: newId("el"), type: "ball", x: pos.x, y: pos.y }, this.continuous());
      return;
    }
    if (tool === "material") {
      const pos = clampToBounds(this.field(), logical, 28);
      const material = {
        id: newId("el"),
        type: "material",
        x: pos.x,
        y: pos.y,
        kind: this.materialKind(),
        rotation: 0,
        color: this.materialColor() ?? void 0
      };
      this.addElement(material, this.continuous());
    }
  }
  addElement(element, keepTool = false) {
    this.elements.update((list) => [...list, element]);
    if (keepTool) {
      this.commitHistory();
      return;
    }
    this.tool.set("select");
    this.selectedId.set(element.id);
    this.commitHistory();
  }
  onPointerMove(event) {
    const base = this.basePoint(event);
    if (!base)
      return;
    const entry = this.pointers.get(event.pointerId);
    if (entry)
      entry.base = base;
    if (this.pinch && this.pointers.size >= 2) {
      this.updatePinch();
      return;
    }
    const gesture = this.gesture;
    if (!gesture || gesture.pointerId !== event.pointerId)
      return;
    const logical = this.logicalFromBase(base);
    if (gesture.kind === "pan") {
      const dx = base.x - gesture.lastBase.x;
      const dy = base.y - gesture.lastBase.y;
      const cam = this.camera();
      this.camera.set(__spreadProps(__spreadValues({}, cam), { tx: cam.tx + dx, ty: cam.ty + dy }));
      gesture.lastBase = base;
      return;
    }
    if (gesture.kind === "place") {
      if (distance(logical, gesture.start) > 12 / this.camera().scale)
        gesture.moved = true;
      return;
    }
    if (gesture.kind === "drag") {
      const dx = logical.x - gesture.start.x;
      const dy = logical.y - gesture.start.y;
      if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5)
        gesture.moved = true;
      const next = moveElement(gesture.original, dx, dy, this.field());
      this.replaceElement(next);
      return;
    }
    if (gesture.kind === "handle") {
      gesture.moved = true;
      const original = gesture.original;
      if ((original.type === "arrow" || original.type === "line") && (gesture.handle === "start" || gesture.handle === "end")) {
        const p = clampToBounds(this.field(), logical, 6);
        const next = gesture.handle === "start" ? __spreadProps(__spreadValues({}, original), { x1: p.x, y1: p.y }) : __spreadProps(__spreadValues({}, original), { x2: p.x, y2: p.y });
        this.replaceElement(next);
      } else if (original.type === "zone" && gesture.handle === "zone") {
        const next = __spreadProps(__spreadValues({}, original), {
          w: logical.x - original.x,
          h: logical.y - original.y
        });
        this.replaceElement(next);
      }
      return;
    }
    if (gesture.kind === "arrow") {
      const p = clampToBounds(this.field(), logical, 6);
      this.draft.set({
        id: "draft",
        type: "arrow",
        x1: gesture.start.x,
        y1: gesture.start.y,
        x2: p.x,
        y2: p.y,
        kind: this.arrowKind()
      });
      return;
    }
    if (gesture.kind === "zone") {
      const p = clampToBounds(this.field(), logical, 0);
      this.draft.set({
        id: "draft",
        type: "zone",
        x: gesture.start.x,
        y: gesture.start.y,
        w: p.x - gesture.start.x,
        h: p.y - gesture.start.y,
        kind: this.zoneKind()
      });
      return;
    }
    if (gesture.kind === "line") {
      const p = clampToBounds(this.field(), logical, 4);
      this.draft.set({
        id: "draft",
        type: "line",
        x1: gesture.start.x,
        y1: gesture.start.y,
        x2: p.x,
        y2: p.y,
        dashed: this.lineDashed()
      });
      return;
    }
    if (gesture.kind === "freehand") {
      const last = gesture.points[gesture.points.length - 1];
      const minDistance = 2.5 / this.camera().scale;
      if (!last || Math.hypot(logical.x - last[0], logical.y - last[1]) >= minDistance) {
        if (gesture.points.length < 600) {
          gesture.points.push([logical.x, logical.y]);
          this.draft.set({
            id: "draft",
            type: "freehand",
            points: [...gesture.points],
            width: 3.4
          });
        }
      }
    }
  }
  onPointerUp(event) {
    this.releasePointer(event.pointerId);
    this.pointers.delete(event.pointerId);
    if (this.pinch) {
      if (this.pointers.size < 2)
        this.pinch = null;
      return;
    }
    const gesture = this.gesture;
    if (!gesture || gesture.pointerId !== event.pointerId)
      return;
    this.gesture = null;
    if (gesture.kind === "place") {
      if (!gesture.moved)
        this.placePoint(gesture.start);
      return;
    }
    if (gesture.kind === "arrow") {
      const draft = this.draft();
      this.draft.set(null);
      if (draft && draft.type === "arrow" && Math.hypot(draft.x2 - draft.x1, draft.y2 - draft.y1) > 14) {
        const created = __spreadProps(__spreadValues({}, draft), { id: newId("el") });
        this.addElement(created, this.continuous());
      }
      return;
    }
    if (gesture.kind === "zone") {
      const draft = this.draft();
      this.draft.set(null);
      if (draft && draft.type === "zone" && Math.abs(draft.w) > 18 && Math.abs(draft.h) > 18) {
        const normalized = normalizeZone(__spreadProps(__spreadValues({}, draft), { id: newId("el") }));
        this.addElement(normalized, this.continuous());
      }
      return;
    }
    if (gesture.kind === "line") {
      const draft = this.draft();
      this.draft.set(null);
      if (draft && draft.type === "line" && Math.hypot(draft.x2 - draft.x1, draft.y2 - draft.y1) > 14) {
        this.addElement(__spreadProps(__spreadValues({}, draft), { id: newId("el") }), this.continuous());
      }
      return;
    }
    if (gesture.kind === "freehand") {
      const draft = this.draft();
      this.draft.set(null);
      if (draft && draft.type === "freehand" && draft.points.length >= 2) {
        this.addElement(__spreadProps(__spreadValues({}, draft), { id: newId("el") }), this.continuous());
      }
      return;
    }
    if (gesture.kind === "drag" || gesture.kind === "handle") {
      if (!gesture.moved)
        return;
      const selected = this.selectedEl();
      if (selected?.type === "zone") {
        const normalized = normalizeZone(selected);
        if (normalized.w < 20 || normalized.h < 20) {
          this.replaceElement(__spreadProps(__spreadValues({}, normalized), {
            w: Math.max(20, normalized.w),
            h: Math.max(20, normalized.h)
          }));
        } else {
          this.replaceElement(normalized);
        }
      }
      this.commitHistory();
    }
  }
  onPointerCancel(event) {
    this.releasePointer(event.pointerId);
    this.pointers.delete(event.pointerId);
    if (this.pinch) {
      if (this.pointers.size < 2)
        this.pinch = null;
      return;
    }
    this.cancelGesture();
  }
  releasePointer(pointerId) {
    const svg = this.svgRef().nativeElement;
    try {
      if (svg.hasPointerCapture(pointerId))
        svg.releasePointerCapture(pointerId);
    } catch {
    }
  }
  cancelGesture() {
    const gesture = this.gesture;
    this.gesture = null;
    this.draft.set(null);
    if (!gesture)
      return;
    if (gesture.kind === "drag" || gesture.kind === "handle") {
      this.field.set(gesture.before.field);
      this.elements.set(clone2(gesture.before.elements));
    }
  }
  startPinch() {
    const points = [...this.pointers.values()].map((p) => p.base);
    if (points.length < 2)
      return;
    const [a, b] = points;
    const cam = this.camera();
    const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    this.pinch = {
      startDist: Math.hypot(a.x - b.x, a.y - b.y) || 1,
      startScale: cam.scale,
      focal: { x: (mid.x - cam.tx) / cam.scale, y: (mid.y - cam.ty) / cam.scale }
    };
  }
  updatePinch() {
    const pinch = this.pinch;
    if (!pinch)
      return;
    const points = [...this.pointers.values()].map((p) => p.base);
    if (points.length < 2)
      return;
    const [a, b] = points;
    const dist = Math.hypot(a.x - b.x, a.y - b.y) || 1;
    const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    const scale = clamp(pinch.startScale * (dist / pinch.startDist), MIN_SCALE, MAX_SCALE);
    this.camera.set({
      scale,
      tx: mid.x - pinch.focal.x * scale,
      ty: mid.y - pinch.focal.y * scale
    });
  }
  handleAt(selected, logical, radius) {
    if (selected.type === "arrow" || selected.type === "line") {
      if (distance(logical, { x: selected.x1, y: selected.y1 }) <= radius)
        return "start";
      if (distance(logical, { x: selected.x2, y: selected.y2 }) <= radius)
        return "end";
    }
    if (selected.type === "zone") {
      const b = elementBounds(selected);
      if (distance(logical, { x: b.x + b.w, y: b.y + b.h }) <= radius)
        return "zone";
    }
    return null;
  }
  replaceElement(next) {
    this.elements.update((list) => list.map((el) => el.id === next.id ? next : el));
  }
  onDoubleClick(event) {
    if (this.editing())
      return;
    const base = this.basePoint(event);
    if (!base)
      return;
    const logical = this.logicalFromBase(base);
    const hit = hitTest(this.elements(), logical, 8 / this.camera().scale);
    if (hit?.type === "text") {
      this.selectedId.set(hit.id);
      this.openTextEditor(hit.id, false);
    }
  }
  openTextEditor(id, isNew) {
    const el = this.elements().find((item) => item.id === id);
    if (!el || el.type !== "text")
      return;
    const pos = this.containerPoint({ x: el.x, y: el.y });
    this.editing.set({
      id,
      isNew,
      originalText: el.text,
      dirtyBefore: this.dirty(),
      left: pos.left,
      top: pos.top,
      size: clamp(Math.round(el.size * pos.scale), 16, 42)
    });
    this.editingValue.set(el.text);
    setTimeout(() => {
      const input2 = this.textInputRef()?.nativeElement;
      input2?.focus();
      input2?.select();
    });
  }
  onTextInput(event) {
    const value = event.target.value;
    this.editingValue.set(value);
    const ed = this.editing();
    if (!ed)
      return;
    this.elements.update((list) => list.map((el) => el.id === ed.id && el.type === "text" ? __spreadProps(__spreadValues({}, el), { text: value }) : el));
    this.dirty.set(true);
  }
  onTextKeydown(event) {
    if (event.key === "Enter") {
      event.preventDefault();
      this.commitText();
    } else if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      this.cancelText();
    }
  }
  commitText() {
    const ed = this.editing();
    if (!ed)
      return;
    const value = this.editingValue().trim();
    this.editing.set(null);
    if (!value) {
      this.elements.update((list) => list.filter((el) => el.id !== ed.id));
      if (ed.isNew) {
        this.selectedId.set(null);
        this.dirty.set(ed.dirtyBefore);
      } else {
        this.commitHistory();
      }
      return;
    }
    this.elements.update((list) => list.map((el) => el.id === ed.id && el.type === "text" ? __spreadProps(__spreadValues({}, el), { text: value }) : el));
    this.tool.set("select");
    this.selectedId.set(ed.id);
    this.commitHistory();
  }
  cancelText() {
    const ed = this.editing();
    if (!ed)
      return;
    this.editing.set(null);
    if (ed.isNew) {
      this.elements.update((list) => list.filter((el) => el.id !== ed.id));
      this.selectedId.set(null);
    } else {
      this.elements.update((list) => list.map((el) => el.id === ed.id && el.type === "text" ? __spreadProps(__spreadValues({}, el), { text: ed.originalText }) : el));
    }
    this.dirty.set(ed.dirtyBefore);
  }
  setSelectedPlayerSide(side) {
    const el = this.selectedEl();
    if (!el || el.type !== "player")
      return;
    this.replaceElement(__spreadProps(__spreadValues({}, el), { side, color: void 0 }));
    this.commitHistory();
  }
  setSelectedColor(color) {
    const el = this.selectedEl();
    if (!el)
      return;
    const current = this.selectedColor();
    const nextColor = current === color ? void 0 : color;
    switch (el.type) {
      case "player":
      case "material":
      case "arrow":
      case "zone":
      case "line":
      case "freehand":
        this.replaceElement(__spreadProps(__spreadValues({}, el), { color: nextColor }));
        this.commitHistory();
        return;
      default:
        return;
    }
  }
  toggleSelectedLine() {
    const el = this.selectedEl();
    if (!el || el.type !== "line")
      return;
    this.replaceElement(__spreadProps(__spreadValues({}, el), { dashed: !el.dashed }));
    this.commitHistory();
  }
  toggleSelectedZoneShape() {
    const el = this.selectedEl();
    if (!el || el.type !== "zone")
      return;
    this.replaceElement(__spreadProps(__spreadValues({}, el), { kind: el.kind === "rect" ? "circle" : "rect" }));
    this.commitHistory();
  }
  toggleFullscreen() {
    this.moreOpen.set(false);
    if (typeof document === "undefined")
      return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else {
      void document.documentElement.requestFullscreen?.();
    }
  }
  setPlayerNumber(event) {
    const el = this.selectedEl();
    if (!el || el.type !== "player")
      return;
    const value = Number(event.target.value);
    const number = Number.isFinite(value) ? clamp(Math.round(value), 0, 99) : el.number;
    this.replaceElement(__spreadProps(__spreadValues({}, el), { number }));
    this.commitHistory();
  }
  setSelectedArrowKind(kind) {
    const el = this.selectedEl();
    if (!el || el.type !== "arrow")
      return;
    this.replaceElement(__spreadProps(__spreadValues({}, el), { kind }));
    this.commitHistory();
  }
  changeTextSize(delta) {
    const el = this.selectedEl();
    if (!el || el.type !== "text")
      return;
    this.replaceElement(__spreadProps(__spreadValues({}, el), { size: clamp(el.size + delta, 12, 72) }));
    this.commitHistory();
  }
  rotateSelected() {
    const el = this.selectedEl();
    if (!el || el.type !== "material")
      return;
    this.replaceElement(__spreadProps(__spreadValues({}, el), { rotation: (el.rotation + 45) % 360 }));
    this.commitHistory();
  }
  editSelectedText() {
    const el = this.selectedEl();
    if (el?.type === "text")
      this.openTextEditor(el.id, false);
  }
  duplicateSelected() {
    const el = this.selectedEl();
    if (!el)
      return;
    const copy = duplicateElement(el, this.field());
    const index = this.elements().findIndex((item) => item.id === el.id);
    this.elements.update((list) => {
      const next = [...list];
      next.splice(index + 1, 0, copy);
      return next;
    });
    this.selectedId.set(copy.id);
    this.tool.set("select");
    this.commitHistory();
  }
  deleteSelected() {
    const id = this.selectedId();
    if (!id)
      return;
    this.elements.update((list) => list.filter((el) => el.id !== id));
    this.selectedId.set(null);
    this.commitHistory();
  }
  fieldSizeLabel(id) {
    const spec = FIELD_SPECS[id];
    return `${spec.width} \xD7 ${spec.height}`;
  }
  onBeforeUnload(event) {
    if (this.dirty()) {
      event.preventDefault();
      event.returnValue = "";
    }
  }
  onKeydown(event) {
    const target = event.target;
    if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable)) {
      return;
    }
    const key = event.key.toLowerCase();
    const mod = event.ctrlKey || event.metaKey;
    if (mod && key === "s") {
      event.preventDefault();
      void this.save();
      return;
    }
    if (mod && key === "z") {
      event.preventDefault();
      if (event.shiftKey)
        this.redo();
      else
        this.undo();
      return;
    }
    if (mod && key === "y") {
      event.preventDefault();
      this.redo();
      return;
    }
    if (mod && key === "d") {
      event.preventDefault();
      this.duplicateSelected();
      return;
    }
    if (key === "delete" || key === "backspace") {
      if (this.selectedId()) {
        event.preventDefault();
        this.deleteSelected();
      }
      return;
    }
    if (key === "escape") {
      this.cancelGesture();
      if (this.panel()) {
        this.panel.set(null);
        return;
      }
      this.selectedId.set(null);
      this.setTool("select");
      return;
    }
    if (!mod && !event.altKey) {
      if (key === "j") {
        event.preventDefault();
        this.openPanel("player");
        return;
      }
      if (key === "m") {
        event.preventDefault();
        this.materialSearch.set("");
        this.openPanel("material");
        return;
      }
      if (key === "d") {
        event.preventDefault();
        this.openPanel("draw");
        return;
      }
      const shortcuts = {
        v: "select",
        b: "ball",
        f: "arrow",
        z: "zone",
        l: "line",
        g: "freehand",
        t: "text"
      };
      const tool = shortcuts[key];
      if (tool) {
        event.preventDefault();
        this.setTool(tool);
      }
    }
  }
  static \u0275fac = function PizarraComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PizarraComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PizarraComponent, selectors: [["tl-pizarra"]], viewQuery: function PizarraComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx.svgRef, _c0, 5)(ctx.canvasRef, _c1, 5)(ctx.textInputRef, _c2, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance(3);
    }
  }, hostBindings: function PizarraComponent_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("beforeunload", function PizarraComponent_beforeunload_HostBindingHandler($event) {
        return ctx.onBeforeUnload($event);
      }, \u0275\u0275resolveWindow)("keydown", function PizarraComponent_keydown_HostBindingHandler($event) {
        return ctx.onKeydown($event);
      }, \u0275\u0275resolveWindow);
    }
  }, decls: 2, vars: 1, consts: [["canvas", ""], ["svg", ""], ["textInput", ""], [1, "not-found"], [1, "board"], ["src", "assets/brand/trainlab-mark.svg", "alt", "", "width", "42", "height", "42"], [1, "display"], ["routerLink", "/biblioteca", 1, "btn", "btn--primary", "btn--lg"], [1, "board__top"], ["routerLink", "/biblioteca", "aria-label", "Volver a la biblioteca", 1, "icon-btn"], ["name", "chevron-left", 3, "size"], ["aria-label", "T\xEDtulo del ejercicio", "placeholder", "Nuevo ejercicio", "maxlength", "70", 1, "board__title", 3, "input", "value"], [1, "board__status"], [1, "board__top-actions"], ["type", "button", "aria-label", "Deshacer", "title", "Deshacer (Ctrl+Z)", 1, "icon-btn", 3, "click", "disabled"], ["name", "undo", 3, "size"], ["type", "button", "aria-label", "Rehacer", "title", "Rehacer (Ctrl+Shift+Z)", 1, "icon-btn", 3, "click", "disabled"], ["name", "redo", 3, "size"], ["type", "button", "aria-label", "Detalles del ejercicio", "title", "Detalles del ejercicio", 1, "icon-btn", "board__desktop-action", 3, "click"], ["name", "sliders", 3, "size"], ["type", "button", "aria-label", "Exportar PNG", "title", "Exportar imagen PNG", 1, "icon-btn", "board__desktop-action", 3, "click", "disabled"], ["name", "download", 3, "size"], ["type", "button", "aria-label", "M\xE1s acciones", 1, "icon-btn", "board__more", 3, "click"], ["name", "more", 3, "size"], ["type", "button", 1, "btn", "btn--primary", "board__save", 3, "click"], ["name", "save", 3, "size"], [1, "board__stage"], [1, "board__canvas"], ["role", "application", "preserveAspectRatio", "xMidYMid meet", 1, "board__svg", 3, "pointerdown", "pointermove", "pointerup", "pointercancel", "dblclick", "wheel"], ["x", "-28", "y", "-28", "fill", "transparent", "pointer-events", "all"], [1, "board__world"], [1, "board__field"], ["fill", "none", "stroke-width", "2.4"], ["fill", "none", "stroke-opacity", "0.95", "stroke-width", "2.2"], ["r", "3.4", "fill-opacity", "0.82"], ["fill", "none", "stroke-opacity", "0.72", "stroke-width", "2.2"], [1, "board__draft"], ["pointer-events", "none", 1, "board__selection"], ["aria-label", "Texto en la pizarra", 1, "board__text-input", 3, "left", "top", "font-size", "value"], ["type", "button", 1, "field-chip", 3, "click"], ["name", "pitch", 3, "size"], ["name", "chevron-down", 3, "size"], ["role", "group", "aria-label", "Zoom", 1, "zoom-controls"], ["type", "button", "aria-label", "Alejar", 1, "zoom-btn", 3, "click"], ["aria-hidden", "true"], [1, "zoom-value", "tabular"], ["type", "button", "aria-label", "Acercar", 1, "zoom-btn", 3, "click"], ["type", "button", "aria-label", "Ajustar vista", "title", "Ajustar vista", 1, "zoom-btn", 3, "click"], ["name", "target", 3, "size"], ["role", "status", 1, "armed"], ["role", "toolbar", "aria-label", "Acciones del elemento seleccionado", 1, "context-bar"], [1, "board__hint"], ["aria-label", "Herramientas de dibujo", 1, "tool-rail"], ["type", "button", 1, "tool-btn", 3, "tool-btn--active", "title"], ["aria-label", "Fases de la animaci\xF3n", 1, "board__timeline"], ["type", "button", 1, "phase-play", 3, "click", "title"], [3, "name", "size"], ["role", "tablist", "aria-label", "Fases", 1, "phase-chips"], ["type", "button", "role", "tab", 1, "phase-chip", 3, "phase-chip--active"], ["type", "button", "aria-label", "A\xF1adir fase duplicando la actual", 1, "phase-add", 3, "click"], ["name", "plus", 3, "size"], [1, "phase-duration"], ["type", "number", "min", "0.2", "max", "10", "step", "0.2", "aria-label", "Duraci\xF3n de la fase en segundos", 1, "tabular", 3, "change", "value", "disabled"], ["type", "button", "aria-label", "Eliminar fase actual", 1, "phase-delete", 3, "click", "disabled"], ["name", "trash", 3, "size"], ["title", "M\xE1s acciones", "eyebrow", "Ejercicio", 3, "closed", "open"], [1, "more-sheet"], ["type", "button", 1, "more-sheet__item", 3, "click"], ["type", "button", 1, "more-sheet__item", 3, "click", "disabled"], ["title", "Detalles del ejercicio", "eyebrow", "Ficha del ejercicio", 3, "closed", "open"], ["novalidate", "", 1, "details-form", 3, "submit"], [1, "field"], ["for", "ex-category", 1, "field__label"], ["id", "ex-category", 1, "select", 3, "change", "value"], [3, "value", "selected"], [1, "details-row"], ["for", "ex-duration", 1, "field__label"], ["id", "ex-duration", "type", "number", "min", "1", "max", "240", 1, "input", "tabular", 3, "change", "value"], ["for", "ex-players", 1, "field__label"], ["id", "ex-players", "type", "number", "min", "1", "max", "60", 1, "input", "tabular", 3, "change", "value"], ["for", "ex-objective", 1, "field__label"], ["id", "ex-objective", "rows", "2", "placeholder", "\xBFQu\xE9 busca este ejercicio?", 1, "textarea", 3, "input", "value"], ["for", "ex-description", 1, "field__label"], ["id", "ex-description", "rows", "4", "placeholder", "Pasos, reglas, variantes\u2026", 1, "textarea", 3, "input", "value"], ["for", "ex-material", 1, "field__label"], ["id", "ex-material", "placeholder", "Conos, petos, balones\u2026", 1, "input", 3, "input", "value"], ["for", "ex-tags", 1, "field__label"], ["id", "ex-tags", "placeholder", "Rondo, Posesi\xF3n, T\xE9cnica", 1, "input", 3, "input", "value"], [1, "field__hint"], [1, "details-actions"], ["type", "button", 1, "btn", "btn--outline", 3, "click"], ["type", "submit", 1, "btn", "btn--primary"], ["title", "Tipo de campo", "eyebrow", "Dise\xF1o del ejercicio", 3, "closed", "open"], [1, "field-options"], ["type", "button", 1, "field-option", 3, "field-option--active"], ["y", "0"], ["fill", "none", "stroke", "var(--board-active)", "stroke-width", "1.6", "stroke-dasharray", "5 4", "vector-effect", "non-scaling-stroke"], ["fill", "var(--board-active)", "stroke", "#0b1712", "stroke-width", "1.5"], ["aria-label", "Texto en la pizarra", 1, "board__text-input", 3, "input", "keydown", "blur", "value"], [1, "board__panel-backdrop", 3, "click"], [1, "board__panel"], [1, "board__panel-head"], [1, "board__panel-title"], ["type", "button", "aria-label", "Cerrar panel", 1, "panel-close", 3, "click"], ["name", "close", 3, "size"], [1, "board__panel-body"], [1, "panel-section"], [1, "side-grid"], ["type", "button", 1, "panel-pick", 3, "is-active"], [1, "color-row"], ["type", "button", 1, "color-dot", 3, "background", "is-active", "title"], [1, "panel-check"], ["type", "checkbox", 3, "change", "checked"], [1, "formation-grid"], ["type", "button", 1, "panel-pick", "panel-pick--formation"], [1, "panel-hint"], [1, "roster-pick-list"], ["type", "button", 1, "panel-pick", 3, "click"], [1, "pick-dot"], ["type", "button", 1, "color-dot", 3, "click", "title"], ["type", "button", 1, "panel-pick", "panel-pick--formation", 3, "click"], ["type", "button", 1, "roster-pick"], ["type", "button", 1, "roster-pick", 3, "click"], [1, "roster-pick__num", "tabular"], [1, "panel-search"], ["name", "search", 3, "size"], [1, "sr-only"], ["type", "search", "placeholder", "Buscar material\u2026", 3, "input", "value"], [1, "material-color-row"], ["type", "button", 1, "color-reset", 3, "click"], [1, "material-grid"], ["type", "button", 1, "material-card", 3, "is-active"], ["type", "button", 1, "material-card", 3, "click"], [1, "material-card__preview"], [3, "shapes"], [1, "material-card__label"], [1, "draw-grid"], ["type", "button", 1, "draw-card", 3, "is-active"], ["type", "button", 1, "draw-card", 3, "click"], [1, "draw-card__preview"], [1, "draw-card__label"], ["name", "edit", 3, "size"], ["name", "text", 3, "size"], [1, "armed__preview"], ["type", "button", 1, "armed__label"], [1, "armed__text"], ["type", "button", 1, "armed__toggle", 3, "is-active"], ["type", "button", 1, "armed__done", 3, "click"], ["type", "button", 1, "armed__label", 3, "click"], ["type", "button", 1, "armed__toggle", 3, "click"], [1, "ctx-chips"], ["type", "button", 1, "ctx-btn"], ["role", "group", "aria-label", "Color del elemento", 1, "ctx-colors"], ["aria-hidden", "true", 1, "ctx-sep"], ["type", "button", "aria-label", "Duplicar elemento", "title", "Duplicar (Ctrl+D)", 1, "ctx-btn", 3, "click"], ["name", "copy", 3, "size"], ["type", "button", "aria-label", "Eliminar elemento", "title", "Eliminar (Supr)", 1, "ctx-btn", "ctx-btn--danger", 3, "click"], ["type", "button", 1, "ctx-chip", 3, "ctx-chip--active"], [1, "ctx-number"], ["type", "number", "min", "0", "max", "99", "aria-label", "N\xFAmero de dorsal", 1, "tabular", 3, "change", "value"], ["type", "button", 1, "ctx-chip", 3, "click"], ["type", "button", 1, "ctx-btn", 3, "click"], [1, "ctx-size"], ["type", "button", "aria-label", "Reducir texto", 1, "ctx-btn", 3, "click"], ["type", "button", "aria-label", "Aumentar texto", 1, "ctx-btn", 3, "click"], ["type", "button", 1, "ctx-color", 3, "background", "is-active", "title"], ["type", "button", 1, "ctx-color", 3, "click", "title"], ["type", "button", 1, "tool-btn", 3, "click", "title"], ["type", "button", "role", "tab", 1, "phase-chip", 3, "click"], [1, "tabular"], ["type", "button", 1, "field-option", 3, "click"], [1, "field-option__preview"], [3, "doc"], [1, "field-option__text"], [1, "field-option__name"], [1, "field-option__size", "tabular"], ["name", "check", 3, "size"]], template: function PizarraComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, PizarraComponent_Conditional_0_Template, 8, 0, "div", 3)(1, PizarraComponent_Conditional_1_Template, 144, 63, "div", 4);
    }
    if (rf & 2) {
      \u0275\u0275conditional(ctx.notFound() ? 0 : 1);
    }
  }, dependencies: [
    RouterLink,
    IconComponent,
    ShapePreviewComponent,
    SheetComponent,
    BoardPreviewComponent
  ], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  height: 100dvh;\n  background: var(--%NS%board-bg);\n}\n.board[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  height: 100dvh;\n  background: var(--%NS%board-bg);\n  color: var(--%NS%board-text);\n}\n.board__top[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 20;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  height: 58px;\n  padding: 0 14px;\n  border-bottom: 1px solid var(--%NS%board-line);\n  background: var(--%NS%board-panel);\n}\n.icon-btn[_ngcontent-%COMP%] {\n  display: inline-grid;\n  place-items: center;\n  width: 40px;\n  height: 40px;\n  flex: none;\n  border: 1px solid transparent;\n  border-radius: var(--%NS%radius-sm);\n  background: transparent;\n  color: var(--%NS%board-text);\n  transition: background-color 0.16s ease, opacity 0.16s ease;\n}\n.icon-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--%NS%board-panel-2);\n}\n.icon-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.32;\n  cursor: default;\n}\n.icon-btn[_ngcontent-%COMP%]:focus-visible, \n.tool-btn[_ngcontent-%COMP%]:focus-visible, \n.ctx-btn[_ngcontent-%COMP%]:focus-visible, \n.ctx-chip[_ngcontent-%COMP%]:focus-visible, \n.field-chip[_ngcontent-%COMP%]:focus-visible, \n.zoom-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%board-active);\n  outline-offset: 2px;\n}\n.board__title[_ngcontent-%COMP%] {\n  min-width: 0;\n  flex: 1;\n  height: 40px;\n  padding: 0 10px;\n  border: 1px solid transparent;\n  border-radius: var(--%NS%radius-sm);\n  background: transparent;\n  color: var(--%NS%board-text);\n  font-family: var(--%NS%font-display);\n  font-size: 24px;\n  font-weight: 700;\n  letter-spacing: 0.01em;\n}\n.board__title[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%board-line);\n}\n.board__title[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--%NS%board-active);\n  background: var(--%NS%board-bg);\n}\n.board__status[_ngcontent-%COMP%] {\n  flex: none;\n  color: var(--%NS%board-muted);\n  font-size: var(--%NS%fs-2xs);\n  font-weight: 600;\n  white-space: nowrap;\n}\n.board__status--dirty[_ngcontent-%COMP%] {\n  color: #ffb37a;\n}\n.board__top-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  flex: none;\n}\n.board__save[_ngcontent-%COMP%] {\n  min-height: 40px;\n  margin-left: 6px;\n}\n.board__stage[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 78px minmax(0, 1fr);\n  grid-template-rows: minmax(0, 1fr) auto;\n  flex: 1;\n  min-height: 0;\n}\n.board__canvas[_ngcontent-%COMP%] {\n  position: relative;\n  grid-column: 2;\n  grid-row: 1;\n  min-width: 0;\n  min-height: 0;\n  overflow: hidden;\n}\n.board__svg[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  display: block;\n  touch-action: none;\n  -webkit-user-select: none;\n  user-select: none;\n  cursor: grab;\n}\n.board__svg[_ngcontent-%COMP%]:active {\n  cursor: grabbing;\n}\n.board__field[_ngcontent-%COMP%], \n.board__world[_ngcontent-%COMP%] {\n  pointer-events: none;\n}\n.board__text-input[_ngcontent-%COMP%] {\n  position: absolute;\n  z-index: 12;\n  min-width: 190px;\n  width: 240px;\n  padding: 4px 8px;\n  border: 2px solid var(--%NS%board-active);\n  border-radius: 8px;\n  background: rgba(11, 23, 18, 0.92);\n  color: #fff;\n  font-family: var(--%NS%font-display);\n  font-weight: 700;\n  text-align: center;\n  transform: translate(-50%, -115%);\n  outline: none;\n}\n.field-chip[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 14px;\n  left: 14px;\n  z-index: 10;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  min-height: 38px;\n  padding: 0 12px;\n  border: 1px solid var(--%NS%board-line);\n  border-radius: var(--%NS%radius-pill);\n  background: rgba(20, 36, 29, 0.9);\n  color: var(--%NS%board-text);\n  font-size: var(--%NS%fs-xs);\n  font-weight: 600;\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n}\n.field-chip[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%board-active);\n}\n.zoom-controls[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 14px;\n  bottom: 14px;\n  z-index: 10;\n  display: flex;\n  align-items: center;\n  gap: 2px;\n  padding: 3px;\n  border: 1px solid var(--%NS%board-line);\n  border-radius: var(--%NS%radius-pill);\n  background: rgba(20, 36, 29, 0.9);\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n}\n.zoom-btn[_ngcontent-%COMP%] {\n  display: inline-grid;\n  place-items: center;\n  width: 34px;\n  height: 34px;\n  border: 0;\n  border-radius: 50%;\n  background: transparent;\n  color: var(--%NS%board-text);\n  font-size: 18px;\n  font-weight: 600;\n}\n.zoom-btn[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%board-panel-2);\n}\n.zoom-value[_ngcontent-%COMP%] {\n  min-width: 44px;\n  text-align: center;\n  color: var(--%NS%board-muted);\n  font-size: var(--%NS%fs-2xs);\n  font-weight: 600;\n}\n.tool-rail[_ngcontent-%COMP%] {\n  z-index: 10;\n  grid-column: 1;\n  grid-row: 1;\n  align-self: center;\n  justify-self: center;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  padding: 5px;\n  border: 1px solid var(--%NS%board-line);\n  border-radius: var(--%NS%radius-md);\n  background: rgba(20, 36, 29, 0.94);\n  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.32);\n  -webkit-backdrop-filter: blur(10px);\n  backdrop-filter: blur(10px);\n}\n.tool-btn[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 3px;\n  width: 62px;\n  height: 54px;\n  border: 0;\n  border-radius: var(--%NS%radius-sm);\n  background: transparent;\n  color: #b8c6be;\n  font-size: 10px;\n  font-weight: 600;\n  transition: background-color 0.14s ease, color 0.14s ease;\n}\n.tool-btn[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%board-panel-2);\n  color: var(--%NS%board-text);\n}\n.tool-btn--active[_ngcontent-%COMP%] {\n  background: var(--%NS%board-active);\n  color: #15290f;\n}\n.tool-btn--%NS%active[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%board-active);\n  color: #15290f;\n}\n.context-bar[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 50%;\n  bottom: 14px;\n  z-index: 11;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  padding: 5px;\n  border: 1px solid var(--%NS%board-line);\n  border-radius: var(--%NS%radius-md);\n  background: rgba(20, 36, 29, 0.96);\n  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.32);\n  transform: translateX(-50%);\n  -webkit-backdrop-filter: blur(10px);\n  backdrop-filter: blur(10px);\n}\n.ctx-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  min-width: 36px;\n  min-height: 36px;\n  padding: 0 9px;\n  border: 0;\n  border-radius: var(--%NS%radius-sm);\n  background: transparent;\n  color: var(--%NS%board-text);\n  font-size: var(--%NS%fs-xs);\n  font-weight: 600;\n  white-space: nowrap;\n}\n.ctx-btn[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%board-panel-2);\n}\n.ctx-btn--danger[_ngcontent-%COMP%] {\n  color: #ff9b88;\n}\n.ctx-btn--%NS%danger[_ngcontent-%COMP%]:hover {\n  background: rgba(191, 51, 43, 0.24);\n}\n.ctx-sep[_ngcontent-%COMP%] {\n  width: 1px;\n  height: 22px;\n  background: var(--%NS%board-line);\n}\n.ctx-number[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 0 8px;\n  color: var(--%NS%board-muted);\n  font-size: var(--%NS%fs-xs);\n  font-weight: 600;\n}\n.ctx-number[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 54px;\n  height: 34px;\n  padding: 0 6px;\n  border: 1px solid var(--%NS%board-line);\n  border-radius: var(--%NS%radius-sm);\n  background: var(--%NS%board-bg);\n  color: var(--%NS%board-text);\n  font-size: var(--%NS%fs-sm);\n  font-weight: 700;\n  text-align: center;\n}\n.ctx-chips[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 2px;\n}\n.ctx-chip[_ngcontent-%COMP%] {\n  min-height: 34px;\n  padding: 0 10px;\n  border: 0;\n  border-radius: var(--%NS%radius-sm);\n  background: transparent;\n  color: #c6d2cb;\n  font-size: var(--%NS%fs-xs);\n  font-weight: 600;\n  white-space: nowrap;\n}\n.ctx-chip[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%board-panel-2);\n}\n.ctx-chip--active[_ngcontent-%COMP%] {\n  background: var(--%NS%board-active);\n  color: #15290f;\n}\n.ctx-size[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 2px;\n}\n.ctx-colors[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  padding: 0 4px;\n}\n.ctx-color[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  flex: none;\n  border: 2px solid rgba(255, 255, 255, 0.25);\n  border-radius: 50%;\n}\n.ctx-color.is-active[_ngcontent-%COMP%] {\n  border-color: #fff;\n  box-shadow: 0 0 0 2px var(--%NS%board-active);\n}\n.board__panel-backdrop[_ngcontent-%COMP%] {\n  display: none;\n}\n.board__panel[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 14px;\n  bottom: 14px;\n  left: 14px;\n  z-index: 24;\n  display: flex;\n  flex-direction: column;\n  width: 300px;\n  border: 1px solid var(--%NS%board-line);\n  border-radius: var(--%NS%radius-md);\n  background: rgba(20, 36, 29, 0.98);\n  color: var(--%NS%board-text);\n  box-shadow: 0 18px 44px rgba(0, 0, 0, 0.45);\n  overflow: hidden;\n  -webkit-backdrop-filter: blur(12px);\n  backdrop-filter: blur(12px);\n}\n.board__panel-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 12px 12px 10px 14px;\n  border-bottom: 1px solid var(--%NS%board-line);\n}\n.board__panel-title[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 23px;\n  font-weight: 700;\n  line-height: 1;\n}\n.panel-close[_ngcontent-%COMP%] {\n  display: inline-grid;\n  place-items: center;\n  width: 32px;\n  height: 32px;\n  border: 0;\n  border-radius: var(--%NS%radius-sm);\n  background: transparent;\n  color: var(--%NS%board-text);\n}\n.panel-close[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%board-panel-2);\n}\n.board__panel-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  padding: 12px;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n}\n.panel-section[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.panel-section[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.14em;\n  text-transform: uppercase;\n  color: var(--%NS%board-muted);\n}\n.panel-hint[_ngcontent-%COMP%] {\n  color: var(--%NS%board-muted);\n  font-size: var(--%NS%fs-xs);\n  line-height: 1.45;\n}\n.panel-search[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-height: 38px;\n  padding: 0 10px;\n  border: 1px solid var(--%NS%board-line);\n  border-radius: var(--%NS%radius-sm);\n  background: var(--%NS%board-bg);\n  color: var(--%NS%board-muted);\n}\n.panel-search[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  border: 0;\n  outline: none;\n  background: transparent;\n  color: var(--%NS%board-text);\n  font-size: var(--%NS%fs-xs);\n}\n.side-grid[_ngcontent-%COMP%], \n.formation-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 6px;\n}\n.formation-grid[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.panel-pick[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  min-height: 36px;\n  padding: 0 8px;\n  border: 1px solid var(--%NS%board-line);\n  border-radius: var(--%NS%radius-sm);\n  background: transparent;\n  color: #d5dfd8;\n  font-size: var(--%NS%fs-xs);\n  font-weight: 600;\n  white-space: nowrap;\n}\n.panel-pick[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%board-active);\n  color: #fff;\n}\n.panel-pick.is-active[_ngcontent-%COMP%] {\n  border-color: var(--%NS%board-active);\n  background: rgba(215, 255, 95, 0.14);\n  color: var(--%NS%board-active);\n}\n.panel-pick--formation[_ngcontent-%COMP%] {\n  min-height: 36px;\n  font-family: var(--%NS%font-display);\n  font-size: 18px;\n  letter-spacing: 0.03em;\n}\n.pick-dot[_ngcontent-%COMP%] {\n  width: 12px;\n  height: 12px;\n  border: 1px solid rgba(0, 0, 0, 0.35);\n  border-radius: 50%;\n}\n.pick-dot--home[_ngcontent-%COMP%] {\n  background: var(--%NS%paper);\n}\n.pick-dot--away[_ngcontent-%COMP%] {\n  background: #e2552b;\n}\n.pick-dot--gk[_ngcontent-%COMP%] {\n  background: var(--%NS%volt);\n}\n.color-row[_ngcontent-%COMP%], \n.material-color-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 4px;\n}\n.color-dot[_ngcontent-%COMP%] {\n  width: 20px;\n  height: 20px;\n  flex: none;\n  border: 2px solid rgba(255, 255, 255, 0.18);\n  border-radius: 50%;\n}\n.color-dot.is-active[_ngcontent-%COMP%] {\n  border-color: #fff;\n  box-shadow: 0 0 0 2px var(--%NS%board-active);\n}\n.color-reset[_ngcontent-%COMP%] {\n  min-height: 28px;\n  padding: 0 10px;\n  border: 1px solid var(--%NS%board-line);\n  border-radius: var(--%NS%radius-pill);\n  background: transparent;\n  color: #c6d2cb;\n  font-size: 11px;\n  font-weight: 600;\n}\n.color-reset.is-active[_ngcontent-%COMP%] {\n  border-color: var(--%NS%board-active);\n  color: var(--%NS%board-active);\n}\n.panel-check[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  color: #c6d2cb;\n  font-size: var(--%NS%fs-xs);\n}\n.panel-check[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  accent-color: var(--%NS%board-active);\n}\n.material-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 6px;\n}\n.material-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n  padding: 7px 4px 6px;\n  border: 1px solid var(--%NS%board-line);\n  border-radius: var(--%NS%radius-sm);\n  background: rgba(255, 255, 255, 0.03);\n  color: #d5dfd8;\n}\n.material-card[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%board-active);\n  color: #fff;\n}\n.material-card.is-active[_ngcontent-%COMP%] {\n  border-color: var(--%NS%board-active);\n  background: rgba(215, 255, 95, 0.12);\n}\n.material-card__preview[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  height: 54px;\n}\n.material-card__label[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 600;\n  line-height: 1.15;\n  text-align: center;\n}\n.roster-pick-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  max-height: 210px;\n  overflow-y: auto;\n}\n.roster-pick[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-height: 36px;\n  padding: 0 8px;\n  border: 1px solid transparent;\n  border-radius: var(--%NS%radius-sm);\n  background: transparent;\n  color: #d5dfd8;\n  font-size: var(--%NS%fs-xs);\n  font-weight: 600;\n  text-align: left;\n}\n.roster-pick[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%board-line);\n  background: var(--%NS%board-panel-2);\n  color: #fff;\n}\n.roster-pick__num[_ngcontent-%COMP%] {\n  display: inline-grid;\n  place-items: center;\n  width: 26px;\n  height: 26px;\n  flex: none;\n  border-radius: 7px;\n  background: var(--%NS%paper);\n  color: var(--%NS%ink);\n  font-family: var(--%NS%font-display);\n  font-size: 16px;\n  font-weight: 800;\n}\n.draw-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 6px;\n}\n.draw-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-height: 48px;\n  padding: 6px 8px;\n  border: 1px solid var(--%NS%board-line);\n  border-radius: var(--%NS%radius-sm);\n  background: rgba(255, 255, 255, 0.03);\n  color: #d5dfd8;\n  text-align: left;\n}\n.draw-card[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%board-active);\n  color: #fff;\n}\n.draw-card.is-active[_ngcontent-%COMP%] {\n  border-color: var(--%NS%board-active);\n  background: rgba(215, 255, 95, 0.12);\n}\n.draw-card__preview[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-grid;\n  place-items: center;\n  width: 40px;\n  height: 36px;\n  flex: none;\n  border-radius: 7px;\n  background: rgba(11, 23, 18, 0.7);\n  color: var(--%NS%board-text);\n}\n.draw-card__label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 600;\n  line-height: 1.2;\n}\n.armed[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 14px;\n  left: 50%;\n  z-index: 12;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  max-width: calc(100% - 120px);\n  padding: 5px;\n  border: 1px solid var(--%NS%board-line);\n  border-radius: var(--%NS%radius-pill);\n  background: rgba(20, 36, 29, 0.96);\n  color: var(--%NS%board-text);\n  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.32);\n  transform: translateX(-50%);\n  -webkit-backdrop-filter: blur(10px);\n  backdrop-filter: blur(10px);\n}\n.armed__preview[_ngcontent-%COMP%] {\n  position: relative;\n  width: 32px;\n  height: 32px;\n  flex: none;\n  padding: 2px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.07);\n}\n.armed__label[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 34px;\n  padding: 0 8px;\n  border: 0;\n  border-radius: var(--%NS%radius-pill);\n  background: transparent;\n  color: var(--%NS%board-text);\n  font-size: var(--%NS%fs-xs);\n  font-weight: 700;\n  white-space: nowrap;\n}\n.armed__label[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%board-panel-2);\n}\n.armed__text[_ngcontent-%COMP%] {\n  padding: 0 8px;\n  font-size: var(--%NS%fs-xs);\n  font-weight: 700;\n  white-space: nowrap;\n}\n.armed__toggle[_ngcontent-%COMP%] {\n  min-height: 34px;\n  padding: 0 10px;\n  border: 1px solid var(--%NS%board-line);\n  border-radius: var(--%NS%radius-pill);\n  background: transparent;\n  color: #c6d2cb;\n  font-size: var(--%NS%fs-xs);\n  font-weight: 600;\n  white-space: nowrap;\n}\n.armed__toggle.is-active[_ngcontent-%COMP%] {\n  border-color: var(--%NS%board-active);\n  background: var(--%NS%board-active);\n  color: #15290f;\n}\n.armed__done[_ngcontent-%COMP%] {\n  min-height: 34px;\n  padding: 0 12px;\n  border: 0;\n  border-radius: var(--%NS%radius-pill);\n  background: var(--%NS%board-panel-2);\n  color: var(--%NS%board-text);\n  font-size: var(--%NS%fs-xs);\n  font-weight: 700;\n}\n.board__hint[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 14px;\n  bottom: 16px;\n  z-index: 9;\n  max-width: min(420px, 100% - 220px);\n  margin: 0;\n  color: var(--%NS%board-muted);\n  font-size: var(--%NS%fs-2xs);\n  font-weight: 500;\n  line-height: 1.35;\n  pointer-events: none;\n}\n.field-options[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 10px;\n}\n.field-option[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  align-items: stretch;\n  gap: 7px;\n  padding: 7px;\n  border: 1px solid var(--%NS%line);\n  border-radius: var(--%NS%radius-sm);\n  background: var(--%NS%surface);\n  color: var(--%NS%text);\n  text-align: left;\n}\n.field-option[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%ink);\n}\n.field-option--active[_ngcontent-%COMP%] {\n  border-color: var(--%NS%brand);\n  background: var(--%NS%brand-tint);\n}\n.field-option__preview[_ngcontent-%COMP%] {\n  position: relative;\n  display: block;\n  height: 84px;\n  border-radius: 8px;\n  background: #0b1712;\n  overflow: hidden;\n}\n.field-option__text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n}\n.field-option__name[_ngcontent-%COMP%] {\n  font-size: var(--%NS%fs-xs);\n  font-weight: 700;\n}\n.field-option__size[_ngcontent-%COMP%] {\n  color: var(--%NS%muted);\n  font-size: 10px;\n}\n.field-option[_ngcontent-%COMP%]   tl-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 12px;\n  right: 12px;\n  padding: 2px;\n  border-radius: 50%;\n  background: var(--%NS%volt);\n  color: var(--%NS%volt-ink);\n}\n.board__more[_ngcontent-%COMP%] {\n  display: none;\n}\n.more-sheet[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  margin: calc(var(--%NS%space-2) * -1);\n}\n.more-sheet__item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-height: 48px;\n  padding: 0 12px;\n  border: 0;\n  border-radius: var(--%NS%radius-sm);\n  background: transparent;\n  color: var(--%NS%text);\n  font-size: var(--%NS%fs-sm);\n  font-weight: 600;\n  text-align: left;\n}\n.more-sheet__item[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%surface-2);\n}\n.details-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.details-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n}\n.details-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--%NS%space-2);\n  margin-top: 4px;\n}\n.not-found[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 14px;\n  height: 100dvh;\n  padding: 24px;\n  background: var(--%NS%paper);\n  color: var(--%NS%text);\n  text-align: center;\n}\n.not-found[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 40px;\n}\n.not-found[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: var(--%NS%text-2);\n}\n@media (max-width: 820px) {\n  .board__top[_ngcontent-%COMP%] {\n    height: 54px;\n    padding: 0 8px;\n    gap: 4px;\n  }\n  .board__title[_ngcontent-%COMP%] {\n    font-size: 18px;\n    padding: 0 4px;\n    height: 38px;\n  }\n  .board__status[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .board__desktop-action[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .board__more[_ngcontent-%COMP%] {\n    display: inline-grid;\n  }\n  .board__save[_ngcontent-%COMP%] {\n    margin-left: 2px;\n    padding: 0 12px;\n    width: 40px;\n  }\n  .board__save[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .board__panel-backdrop[_ngcontent-%COMP%] {\n    position: fixed;\n    inset: 0;\n    z-index: 55;\n    display: block;\n    background: rgba(0, 0, 0, 0.48);\n  }\n  .board__panel[_ngcontent-%COMP%] {\n    position: fixed;\n    top: auto;\n    right: 0;\n    bottom: 0;\n    left: 0;\n    z-index: 60;\n    width: auto;\n    max-height: 74dvh;\n    border-bottom: 0;\n    border-radius: var(--%NS%radius-lg) var(--%NS%radius-lg) 0 0;\n    padding-bottom: env(safe-area-inset-bottom, 0);\n  }\n  .armed[_ngcontent-%COMP%] {\n    right: 8px;\n    bottom: 10px;\n    left: 8px;\n    max-width: none;\n    justify-content: flex-start;\n    border-radius: var(--%NS%radius-md);\n    overflow-x: auto;\n    transform: none;\n  }\n  .armed__label[_ngcontent-%COMP%], \n   .armed__toggle[_ngcontent-%COMP%], \n   .armed__done[_ngcontent-%COMP%] {\n    min-height: 40px;\n  }\n  .ctx-color[_ngcontent-%COMP%] {\n    width: 28px;\n    height: 28px;\n  }\n  .field-option__preview[_ngcontent-%COMP%] {\n    height: 70px;\n  }\n  .details-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .details-actions[_ngcontent-%COMP%] {\n    flex-direction: column-reverse;\n  }\n  .details-actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .board__stage[_ngcontent-%COMP%] {\n    display: flex;\n    flex-direction: column;\n  }\n  .board__canvas[_ngcontent-%COMP%] {\n    flex: 1;\n    width: 100%;\n    order: 1;\n  }\n  .board__timeline[_ngcontent-%COMP%] {\n    grid-column: auto;\n    grid-row: auto;\n    order: 2;\n    padding: 6px 8px;\n  }\n  .phase-duration[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]:first-child {\n    display: none;\n  }\n  .tool-rail[_ngcontent-%COMP%] {\n    grid-column: auto;\n    grid-row: auto;\n    order: 3;\n    align-self: stretch;\n    justify-self: stretch;\n    flex-direction: row;\n    justify-content: space-between;\n    gap: 0;\n    margin: 6px 8px calc(8px + env(safe-area-inset-bottom, 0));\n    padding: 4px;\n    border-radius: var(--%NS%radius-md);\n  }\n  .tool-btn[_ngcontent-%COMP%] {\n    flex: 1;\n    width: auto;\n    min-width: 0;\n    height: 52px;\n    font-size: 9px;\n  }\n  .context-bar[_ngcontent-%COMP%] {\n    top: auto;\n    bottom: 10px;\n    max-width: calc(100% - 16px);\n    overflow-x: auto;\n    scrollbar-width: none;\n  }\n  .context-bar[_ngcontent-%COMP%]::-webkit-scrollbar {\n    display: none;\n  }\n  .field-chip[_ngcontent-%COMP%] {\n    top: 10px;\n    left: 10px;\n  }\n  .zoom-controls[_ngcontent-%COMP%] {\n    top: 10px;\n    right: 10px;\n    bottom: auto;\n  }\n  .zoom-value[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .board__hint[_ngcontent-%COMP%] {\n    display: none;\n  }\n}"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PizarraComponent, [{
    type: Component,
    args: [{ selector: "tl-pizarra", standalone: true, imports: [
      RouterLink,
      IconComponent,
      ShapePreviewComponent,
      SheetComponent,
      BoardPreviewComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `@if (notFound()) {
  <div class="not-found">
    <img src="assets/brand/trainlab-mark.svg" alt="" width="42" height="42" />
    <h1 class="display">Ejercicio no encontrado</h1>
    <p>Puede que se haya eliminado o que el enlace no sea v\xE1lido.</p>
    <a class="btn btn--primary btn--lg" routerLink="/biblioteca">Volver a la biblioteca</a>
  </div>
} @else {
  <div class="board">
    <header class="board__top">
      <a class="icon-btn" routerLink="/biblioteca" aria-label="Volver a la biblioteca">
        <tl-icon name="chevron-left" [size]="22" />
      </a>
      <input
        class="board__title"
        aria-label="T\xEDtulo del ejercicio"
        placeholder="Nuevo ejercicio"
        [value]="title()"
        (input)="onTitleInput($event)"
        maxlength="70"
      />
      <span class="board__status" [class.board__status--dirty]="dirty()">{{ statusText() }}</span>
      <div class="board__top-actions">
        <button
          type="button"
          class="icon-btn"
          [disabled]="!canUndo()"
          (click)="undo()"
          aria-label="Deshacer"
          title="Deshacer (Ctrl+Z)"
        >
          <tl-icon name="undo" [size]="20" />
        </button>
        <button
          type="button"
          class="icon-btn"
          [disabled]="!canRedo()"
          (click)="redo()"
          aria-label="Rehacer"
          title="Rehacer (Ctrl+Shift+Z)"
        >
          <tl-icon name="redo" [size]="20" />
        </button>
        <button
          type="button"
          class="icon-btn board__desktop-action"
          (click)="openDetails()"
          aria-label="Detalles del ejercicio"
          title="Detalles del ejercicio"
        >
          <tl-icon name="sliders" [size]="20" />
        </button>
        <button
          type="button"
          class="icon-btn board__desktop-action"
          [disabled]="exporting()"
          (click)="exportPng()"
          aria-label="Exportar PNG"
          title="Exportar imagen PNG"
        >
          <tl-icon name="download" [size]="20" />
        </button>
        <button
          type="button"
          class="icon-btn board__more"
          (click)="moreOpen.set(true)"
          aria-label="M\xE1s acciones"
        >
          <tl-icon name="more" [size]="20" />
        </button>
        <button type="button" class="btn btn--primary board__save" (click)="save()">
          <tl-icon name="save" [size]="17" />
          <span>Guardar</span>
        </button>
      </div>
    </header>

    <div class="board__stage">
      <div class="board__canvas" #canvas>
        <svg
          #svg
          class="board__svg"
          role="application"
          [attr.aria-label]="'Pizarra t\xE1ctica. ' + fieldLabel()"
          [attr.viewBox]="viewBox()"
          preserveAspectRatio="xMidYMid meet"
          (pointerdown)="onPointerDown($event)"
          (pointermove)="onPointerMove($event)"
          (pointerup)="onPointerUp($event)"
          (pointercancel)="onPointerCancel($event)"
          (dblclick)="onDoubleClick($event)"
          (wheel)="onWheel($event)"
        >
          <rect
            x="-28"
            y="-28"
            [attr.width]="spec().width + 56"
            [attr.height]="spec().height + 56"
            fill="transparent"
            pointer-events="all"
          />

          <g [attr.transform]="cameraTransform()" class="board__world">
            <g class="board__field">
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
              @if (markings().lines) {
                <path
                  [attr.d]="markings().lines"
                  fill="none"
                  [attr.stroke]="palette().line"
                  [attr.stroke-opacity]="palette().lineOpacity"
                  stroke-width="2.4"
                />
              }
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
                  r="3.4"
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
            </g>

            @for (element of renderedElements(); track element.id) {
              <g [attr.data-element]="element.type" [attr.data-id]="element.id">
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
                        [attr.stroke-linejoin]="'round'"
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
              </g>
            }

            @if (draft(); as draft) {
              <g class="board__draft">
                @for (s of draftShapes(); track $index) {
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
                        [attr.stroke-linejoin]="'round'"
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
              </g>
            }

            @if (selectionOverlay(); as box) {
              <g class="board__selection" pointer-events="none">
                <rect
                  [attr.x]="box.x"
                  [attr.y]="box.y"
                  [attr.width]="box.w"
                  [attr.height]="box.h"
                  fill="none"
                  stroke="var(--board-active)"
                  stroke-width="1.6"
                  stroke-dasharray="5 4"
                  vector-effect="non-scaling-stroke"
                />
                @if (selectedArrow(); as arrow) {
                  <circle
                    [attr.cx]="arrow.x1"
                    [attr.cy]="arrow.y1"
                    [attr.r]="handleRadius()"
                    fill="var(--board-active)"
                    stroke="#0b1712"
                    stroke-width="1.5"
                  />
                  <circle
                    [attr.cx]="arrow.x2"
                    [attr.cy]="arrow.y2"
                    [attr.r]="handleRadius()"
                    fill="var(--board-active)"
                    stroke="#0b1712"
                    stroke-width="1.5"
                  />
                }
                @if (selectedZone(); as zone) {
                  <circle
                    [attr.cx]="$any(zone).x + $any(zone).w"
                    [attr.cy]="$any(zone).y + $any(zone).h"
                    [attr.r]="handleRadius()"
                    fill="var(--board-active)"
                    stroke="#0b1712"
                    stroke-width="1.5"
                  />
                }
              </g>
            }
          </g>
        </svg>

        @if (editing(); as ed) {
          <input
            #textInput
            class="board__text-input"
            aria-label="Texto en la pizarra"
            [style.left.px]="ed.left"
            [style.top.px]="ed.top"
            [style.font-size.px]="ed.size"
            [value]="editingValue()"
            (input)="onTextInput($event)"
            (keydown)="onTextKeydown($event)"
            (blur)="commitText()"
          />
        }

        <button type="button" class="field-chip" (click)="fieldSheetOpen.set(true)">
          <tl-icon name="pitch" [size]="17" />
          <span>{{ fieldLabel() }}</span>
          <tl-icon name="chevron-down" [size]="15" />
        </button>

        <div class="zoom-controls" role="group" aria-label="Zoom">
          <button type="button" class="zoom-btn" (click)="zoomBy(0.82)" aria-label="Alejar">
            <span aria-hidden="true">\u2212</span>
          </button>
          <span class="zoom-value tabular">{{ zoomPercent() }}%</span>
          <button type="button" class="zoom-btn" (click)="zoomBy(1.22)" aria-label="Acercar">
            <span aria-hidden="true">+</span>
          </button>
          <button
            type="button"
            class="zoom-btn"
            (click)="resetCamera()"
            aria-label="Ajustar vista"
            title="Ajustar vista"
          >
            <tl-icon name="target" [size]="17" />
          </button>
        </div>

        @if (panel(); as openPanel) {
          <div class="board__panel-backdrop" (click)="closePanel()"></div>
          <aside class="board__panel" [attr.aria-label]="panelTitle()">
            <header class="board__panel-head">
              <h2 class="board__panel-title">{{ panelTitle() }}</h2>
              <button
                type="button"
                class="panel-close"
                (click)="closePanel()"
                aria-label="Cerrar panel"
              >
                <tl-icon name="close" [size]="18" />
              </button>
            </header>
            <div class="board__panel-body">
              @switch (openPanel) {
                @case ('player') {
                  <section class="panel-section">
                    <h3>R\xE1pidos</h3>
                    <div class="side-grid">
                      @for (side of playerSides; track side.value) {
                        <button
                          type="button"
                          class="panel-pick"
                          [class.is-active]="playerSide() === side.value && !playerColor()"
                          (click)="pickPlayerSide(side.value)"
                        >
                          <span
                            class="pick-dot"
                            [class.pick-dot--home]="side.value === 'home'"
                            [class.pick-dot--away]="side.value === 'away'"
                            [class.pick-dot--gk]="side.value === 'gk'"
                          ></span>
                          {{ side.label }}
                        </button>
                      }
                    </div>
                    <div class="color-row">
                      @for (color of quickColors; track color.value) {
                        <button
                          type="button"
                          class="color-dot"
                          [style.background]="color.value"
                          [class.is-active]="playerColor() === color.value"
                          [attr.aria-label]="'Jugador ' + color.label"
                          [title]="color.label"
                          (click)="pickPlayerColor(color.value)"
                        ></button>
                      }
                    </div>
                  </section>
                  <section class="panel-section">
                    <h3>Formaciones</h3>
                    <label class="panel-check">
                      <input
                        type="checkbox"
                        [checked]="formationReflect()"
                        (change)="formationReflect.set($any($event.target).checked)"
                      />
                      Reflejar en el otro lado
                    </label>
                    <div class="formation-grid">
                      @for (formation of formations; track formation.id) {
                        <button
                          type="button"
                          class="panel-pick panel-pick--formation"
                          (click)="applyFormation(formation.id)"
                        >
                          {{ formation.label }}
                        </button>
                      }
                    </div>
                  </section>
                  <section class="panel-section">
                    <h3>Desde tu plantilla</h3>
                    @if (roster().length === 0) {
                      <p class="panel-hint">A\xF1ade jugadores en Equipo para colocarlos aqu\xED.</p>
                    } @else {
                      <div class="roster-pick-list">
                        @for (player of roster(); track player.id) {
                          <button
                            type="button"
                            class="roster-pick"
                            (click)="pickRosterPlayer(player)"
                          >
                            <span class="roster-pick__num tabular">{{ player.number ?? '\u2013' }}</span>
                            <span>{{ player.name }}</span>
                          </button>
                        }
                      </div>
                    }
                  </section>
                }
                @case ('material') {
                  <section class="panel-section">
                    <label class="panel-search">
                      <tl-icon name="search" [size]="16" />
                      <span class="sr-only">Buscar material</span>
                      <input
                        type="search"
                        placeholder="Buscar material\u2026"
                        [value]="materialSearch()"
                        (input)="materialSearch.set($any($event.target).value)"
                      />
                    </label>
                    <div class="material-color-row">
                      <button
                        type="button"
                        class="color-reset"
                        [class.is-active]="!materialColor()"
                        (click)="materialColor.set(null)"
                      >
                        Original
                      </button>
                      @for (color of boardColors; track color.value) {
                        <button
                          type="button"
                          class="color-dot"
                          [style.background]="color.value"
                          [class.is-active]="materialColor() === color.value"
                          [attr.aria-label]="color.label"
                          [title]="color.label"
                          (click)="toggleMaterialColor(color.value)"
                        ></button>
                      }
                    </div>
                    @for (group of materialGroupsView(); track group.group) {
                      <h3>{{ group.group }}</h3>
                      <div class="material-grid">
                        @for (mat of group.items; track mat.kind) {
                          <button
                            type="button"
                            class="material-card"
                            [class.is-active]="materialKind() === mat.kind"
                            (click)="pickMaterial(mat.kind)"
                          >
                            <span class="material-card__preview">
                              <tl-shape-preview [shapes]="materialPreview(mat.kind)" />
                            </span>
                            <span class="material-card__label">{{ mat.label }}</span>
                          </button>
                        }
                      </div>
                    }
                    @if (materialResults().length === 0) {
                      <p class="panel-hint">No hay material que coincida con la b\xFAsqueda.</p>
                    }
                  </section>
                }
                @case ('draw') {
                  <section class="panel-section">
                    <h3>Flechas</h3>
                    <div class="draw-grid">
                      @for (kind of arrowKinds; track kind.value) {
                        <button
                          type="button"
                          class="draw-card"
                          [class.is-active]="tool() === 'arrow' && arrowKind() === kind.value"
                          (click)="pickArrow(kind.value)"
                        >
                          <span class="draw-card__preview">
                            <tl-shape-preview [shapes]="arrowPreview(kind.value)" />
                          </span>
                          <span class="draw-card__label">{{ kind.label }}</span>
                        </button>
                      }
                    </div>
                  </section>
                  <section class="panel-section">
                    <h3>Formas, l\xEDneas y dibujo</h3>
                    <div class="draw-grid">
                      @for (kind of zoneKinds; track kind.value) {
                        <button
                          type="button"
                          class="draw-card"
                          [class.is-active]="tool() === 'zone' && zoneKind() === kind.value"
                          (click)="pickZone(kind.value)"
                        >
                          <span class="draw-card__preview">
                            <tl-shape-preview [shapes]="zonePreview(kind.value)" />
                          </span>
                          <span class="draw-card__label">{{ kind.label }}</span>
                        </button>
                      }
                      <button
                        type="button"
                        class="draw-card"
                        [class.is-active]="tool() === 'line' && !lineDashed()"
                        (click)="pickLine(false)"
                      >
                        <span class="draw-card__preview">
                          <tl-shape-preview [shapes]="linePreview(false)" />
                        </span>
                        <span class="draw-card__label">L\xEDnea continua</span>
                      </button>
                      <button
                        type="button"
                        class="draw-card"
                        [class.is-active]="tool() === 'line' && lineDashed()"
                        (click)="pickLine(true)"
                      >
                        <span class="draw-card__preview">
                          <tl-shape-preview [shapes]="linePreview(true)" />
                        </span>
                        <span class="draw-card__label">L\xEDnea discontinua</span>
                      </button>
                      <button
                        type="button"
                        class="draw-card"
                        [class.is-active]="tool() === 'freehand'"
                        (click)="pickFreehand()"
                      >
                        <span class="draw-card__preview"><tl-icon name="edit" [size]="22" /></span>
                        <span class="draw-card__label">Mano alzada</span>
                      </button>
                      <button
                        type="button"
                        class="draw-card"
                        [class.is-active]="tool() === 'text'"
                        (click)="pickText()"
                      >
                        <span class="draw-card__preview"><tl-icon name="text" [size]="22" /></span>
                        <span class="draw-card__label">Texto</span>
                      </button>
                    </div>
                  </section>
                }
              }
            </div>
          </aside>
        }

        @if (tool() !== 'select') {
          <div class="armed" role="status">
            @if (armedPreview().length > 0) {
              <span class="armed__preview">
                <tl-shape-preview [shapes]="armedPreview()" />
              </span>
            }
            @if (armedPanel()) {
              <button type="button" class="armed__label" (click)="openArmedPanel()">
                <span>{{ armed() }}</span>
                <tl-icon name="chevron-down" [size]="14" />
              </button>
            } @else {
              <span class="armed__text">{{ armed() }}</span>
            }
            @if (tool() !== 'text') {
              <button
                type="button"
                class="armed__toggle"
                [class.is-active]="continuous()"
                [attr.aria-pressed]="continuous()"
                (click)="continuous.set(!continuous())"
              >
                Seguir colocando
              </button>
            }
            <button type="button" class="armed__done" (click)="setTool('select')">Cursor</button>
          </div>
        }

        @if (selectedEl(); as el) {
          <div class="context-bar" role="toolbar" aria-label="Acciones del elemento seleccionado">
            @switch (el.type) {
              @case ('player') {
                <div class="ctx-chips">
                  @for (side of playerSides; track side.value) {
                    <button
                      type="button"
                      class="ctx-chip"
                      [class.ctx-chip--active]="$any(el).side === side.value"
                      (click)="setSelectedPlayerSide(side.value)"
                    >
                      {{ side.label }}
                    </button>
                  }
                </div>
                <label class="ctx-number">
                  <span>Dorsal</span>
                  <input
                    type="number"
                    min="0"
                    max="99"
                    class="tabular"
                    [value]="$any(el).number"
                    (change)="setPlayerNumber($event)"
                    aria-label="N\xFAmero de dorsal"
                  />
                </label>
              }
              @case ('arrow') {
                <div class="ctx-chips">
                  @for (kind of arrowKinds; track kind.value) {
                    <button
                      type="button"
                      class="ctx-chip"
                      [class.ctx-chip--active]="$any(el).kind === kind.value"
                      (click)="setSelectedArrowKind(kind.value)"
                    >
                      {{ kind.label }}
                    </button>
                  }
                </div>
              }
              @case ('text') {
                <button type="button" class="ctx-btn" (click)="editSelectedText()">
                  <tl-icon name="edit" [size]="16" />
                  Editar
                </button>
                <div class="ctx-size">
                  <button
                    type="button"
                    class="ctx-btn"
                    (click)="changeTextSize(-2)"
                    aria-label="Reducir texto"
                  >
                    A\u2212
                  </button>
                  <button
                    type="button"
                    class="ctx-btn"
                    (click)="changeTextSize(2)"
                    aria-label="Aumentar texto"
                  >
                    A+
                  </button>
                </div>
              }
              @case ('line') {
                <button type="button" class="ctx-btn" (click)="toggleSelectedLine()">
                  {{ $any(el).dashed ? 'Continua' : 'Discontinua' }}
                </button>
              }
              @case ('zone') {
                <button type="button" class="ctx-btn" (click)="toggleSelectedZoneShape()">
                  {{ $any(el).kind === 'rect' ? 'C\xEDrculo' : 'Rect\xE1ngulo' }}
                </button>
              }
              @case ('material') {
                <button type="button" class="ctx-btn" (click)="rotateSelected()">
                  <tl-icon name="redo" [size]="16" />
                  Girar
                </button>
              }
            }
            @if (
              el.type === 'player' ||
              el.type === 'material' ||
              el.type === 'arrow' ||
              el.type === 'zone' ||
              el.type === 'line' ||
              el.type === 'freehand'
            ) {
              <div class="ctx-colors" role="group" aria-label="Color del elemento">
                @for (color of boardColors; track color.value) {
                  <button
                    type="button"
                    class="ctx-color"
                    [style.background]="color.value"
                    [class.is-active]="selectedColor() === color.value"
                    (click)="setSelectedColor(color.value)"
                    [attr.aria-label]="'Color ' + color.label"
                    [title]="color.label"
                  ></button>
                }
              </div>
            }
            <span class="ctx-sep" aria-hidden="true"></span>
            <button
              type="button"
              class="ctx-btn"
              (click)="duplicateSelected()"
              aria-label="Duplicar elemento"
              title="Duplicar (Ctrl+D)"
            >
              <tl-icon name="copy" [size]="16" />
            </button>
            <button
              type="button"
              class="ctx-btn ctx-btn--danger"
              (click)="deleteSelected()"
              aria-label="Eliminar elemento"
              title="Eliminar (Supr)"
            >
              <tl-icon name="trash" [size]="16" />
            </button>
          </div>
        }

        <p class="board__hint">{{ hint() }}</p>
      </div>

      <aside class="tool-rail" aria-label="Herramientas de dibujo">
        @for (t of railTools; track t.id) {
          <button
            type="button"
            class="tool-btn"
            [class.tool-btn--active]="isRailActive(t.id)"
            [attr.aria-pressed]="isRailActive(t.id)"
            [attr.aria-label]="t.label"
            [title]="t.label + ' (' + t.shortcut + ')'"
            (click)="onRail(t.id)"
          >
            <tl-icon [name]="t.icon" [size]="20" />
            <span>{{ t.short }}</span>
          </button>
        }
      </aside>

      <div class="board__timeline" aria-label="Fases de la animaci\xF3n">
        <button
          type="button"
          class="phase-play"
          [class.is-playing]="playing()"
          (click)="togglePlayback()"
          [attr.aria-label]="playing() ? 'Pausar animaci\xF3n' : 'Reproducir animaci\xF3n'"
          [title]="playing() ? 'Pausar animaci\xF3n' : 'Reproducir animaci\xF3n'"
        >
          <tl-icon [name]="playing() ? 'pause' : 'play'" [size]="18" />
        </button>
        <div class="phase-chips" role="tablist" aria-label="Fases">
          @for (phase of phases(); track phase.id; let i = $index) {
            <button
              type="button"
              role="tab"
              class="phase-chip"
              [class.phase-chip--active]="displayedPhaseIndex() === i"
              [attr.aria-selected]="activePhase() === i"
              [attr.aria-label]="'Fase ' + (i + 1)"
              (click)="selectPhase(i)"
            >
              <span class="tabular">F{{ i + 1 }}</span>
            </button>
          }
          <button
            type="button"
            class="phase-add"
            (click)="addPhase()"
            aria-label="A\xF1adir fase duplicando la actual"
          >
            <tl-icon name="plus" [size]="16" />
            <span>Fase</span>
          </button>
        </div>
        <label class="phase-duration">
          <span>Duraci\xF3n</span>
          <input
            type="number"
            class="tabular"
            min="0.2"
            max="10"
            step="0.2"
            [value]="durationSec()"
            [disabled]="playing()"
            (change)="setPhaseDuration($event)"
            aria-label="Duraci\xF3n de la fase en segundos"
          />
          <span>s</span>
        </label>
        <button
          type="button"
          class="phase-delete"
          (click)="deletePhase()"
          [disabled]="phases().length <= 1 || playing()"
          aria-label="Eliminar fase actual"
        >
          <tl-icon name="trash" [size]="16" />
        </button>
      </div>
    </div>

    <tl-sheet
      [open]="moreOpen()"
      title="M\xE1s acciones"
      eyebrow="Ejercicio"
      (closed)="moreOpen.set(false)"
    >
      <div class="more-sheet">
        <button type="button" class="more-sheet__item" (click)="moreOpen.set(false); openDetails()">
          <tl-icon name="sliders" [size]="18" />
          <span>Detalles del ejercicio</span>
        </button>
        <button
          type="button"
          class="more-sheet__item"
          [disabled]="exporting()"
          (click)="moreOpen.set(false); exportPng()"
        >
          <tl-icon name="download" [size]="18" />
          <span>Exportar imagen PNG</span>
        </button>
        <button type="button" class="more-sheet__item" (click)="toggleFullscreen()">
          <tl-icon name="target" [size]="18" />
          <span>Pantalla completa</span>
        </button>
      </div>
    </tl-sheet>

    <tl-sheet
      [open]="detailsOpen()"
      title="Detalles del ejercicio"
      eyebrow="Ficha del ejercicio"
      (closed)="detailsOpen.set(false)"
    >
      <form class="details-form" (submit)="applyDetails($event)" novalidate>
        <div class="field">
          <label class="field__label" for="ex-category">Categor\xEDa</label>
          <select
            id="ex-category"
            class="select"
            [value]="detailsDraft().category"
            (change)="updateDetailsCategory($event)"
          >
            @for (cat of categories; track cat) {
              <option [value]="cat" [selected]="cat === detailsDraft().category">{{ cat }}</option>
            }
          </select>
        </div>
        <div class="details-row">
          <div class="field">
            <label class="field__label" for="ex-duration">Duraci\xF3n (min)</label>
            <input
              id="ex-duration"
              class="input tabular"
              type="number"
              min="1"
              max="240"
              [value]="detailsDraft().durationMin"
              (change)="updateDetailsNumber('durationMin', $event)"
            />
          </div>
          <div class="field">
            <label class="field__label" for="ex-players">Jugadores</label>
            <input
              id="ex-players"
              class="input tabular"
              type="number"
              min="1"
              max="60"
              [value]="detailsDraft().playersMin"
              (change)="updateDetailsNumber('playersMin', $event)"
            />
          </div>
        </div>
        <div class="field">
          <label class="field__label" for="ex-objective">Objetivo</label>
          <textarea
            id="ex-objective"
            class="textarea"
            rows="2"
            placeholder="\xBFQu\xE9 busca este ejercicio?"
            [value]="detailsDraft().objective"
            (input)="updateDetailsString('objective', $event)"
          ></textarea>
        </div>
        <div class="field">
          <label class="field__label" for="ex-description">Descripci\xF3n y organizaci\xF3n</label>
          <textarea
            id="ex-description"
            class="textarea"
            rows="4"
            placeholder="Pasos, reglas, variantes\u2026"
            [value]="detailsDraft().description"
            (input)="updateDetailsString('description', $event)"
          ></textarea>
        </div>
        <div class="field">
          <label class="field__label" for="ex-material">Material</label>
          <input
            id="ex-material"
            class="input"
            placeholder="Conos, petos, balones\u2026"
            [value]="detailsDraft().material"
            (input)="updateDetailsString('material', $event)"
          />
        </div>
        <div class="field">
          <label class="field__label" for="ex-tags">Etiquetas</label>
          <input
            id="ex-tags"
            class="input"
            placeholder="Rondo, Posesi\xF3n, T\xE9cnica"
            [value]="detailsDraft().tagsText"
            (input)="updateDetailsString('tagsText', $event)"
          />
          <p class="field__hint">Sep\xE1ralas con comas para encontrarlas en la biblioteca.</p>
        </div>
        <div class="details-actions">
          <button type="button" class="btn btn--outline" (click)="detailsOpen.set(false)">
            Cancelar
          </button>
          <button type="submit" class="btn btn--primary">
            <tl-icon name="save" [size]="17" />
            Guardar ejercicio
          </button>
        </div>
      </form>
    </tl-sheet>

    <tl-sheet
      [open]="fieldSheetOpen()"
      title="Tipo de campo"
      eyebrow="Dise\xF1o del ejercicio"
      (closed)="fieldSheetOpen.set(false)"
    >
      <div class="field-options">
        @for (f of fields; track f.id) {
          <button
            type="button"
            class="field-option"
            [class.field-option--active]="field() === f.id"
            (click)="chooseField(f.id)"
          >
            <span class="field-option__preview">
              <tl-board-preview [doc]="{ field: f.id, elements: [] }" />
            </span>
            <span class="field-option__text">
              <span class="field-option__name">{{ f.label }}</span>
              <span class="field-option__size tabular">{{ fieldSizeLabel(f.id) }}</span>
            </span>
            @if (field() === f.id) {
              <tl-icon name="check" [size]="18" />
            }
          </button>
        }
      </div>
    </tl-sheet>
  </div>
}
`, styles: ["/* projects/trainlab/src/app/features/pizarra/pizarra.component.scss */\n:host {\n  display: block;\n  height: 100dvh;\n  background: var(--board-bg);\n}\n.board {\n  display: flex;\n  flex-direction: column;\n  height: 100dvh;\n  background: var(--board-bg);\n  color: var(--board-text);\n}\n.board__top {\n  position: relative;\n  z-index: 20;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  height: 58px;\n  padding: 0 14px;\n  border-bottom: 1px solid var(--board-line);\n  background: var(--board-panel);\n}\n.icon-btn {\n  display: inline-grid;\n  place-items: center;\n  width: 40px;\n  height: 40px;\n  flex: none;\n  border: 1px solid transparent;\n  border-radius: var(--radius-sm);\n  background: transparent;\n  color: var(--board-text);\n  transition: background-color 0.16s ease, opacity 0.16s ease;\n}\n.icon-btn:hover:not(:disabled) {\n  background: var(--board-panel-2);\n}\n.icon-btn:disabled {\n  opacity: 0.32;\n  cursor: default;\n}\n.icon-btn:focus-visible,\n.tool-btn:focus-visible,\n.ctx-btn:focus-visible,\n.ctx-chip:focus-visible,\n.field-chip:focus-visible,\n.zoom-btn:focus-visible {\n  outline: 2px solid var(--board-active);\n  outline-offset: 2px;\n}\n.board__title {\n  min-width: 0;\n  flex: 1;\n  height: 40px;\n  padding: 0 10px;\n  border: 1px solid transparent;\n  border-radius: var(--radius-sm);\n  background: transparent;\n  color: var(--board-text);\n  font-family: var(--font-display);\n  font-size: 24px;\n  font-weight: 700;\n  letter-spacing: 0.01em;\n}\n.board__title:hover {\n  border-color: var(--board-line);\n}\n.board__title:focus {\n  outline: none;\n  border-color: var(--board-active);\n  background: var(--board-bg);\n}\n.board__status {\n  flex: none;\n  color: var(--board-muted);\n  font-size: var(--fs-2xs);\n  font-weight: 600;\n  white-space: nowrap;\n}\n.board__status--dirty {\n  color: #ffb37a;\n}\n.board__top-actions {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  flex: none;\n}\n.board__save {\n  min-height: 40px;\n  margin-left: 6px;\n}\n.board__stage {\n  display: grid;\n  grid-template-columns: 78px minmax(0, 1fr);\n  grid-template-rows: minmax(0, 1fr) auto;\n  flex: 1;\n  min-height: 0;\n}\n.board__canvas {\n  position: relative;\n  grid-column: 2;\n  grid-row: 1;\n  min-width: 0;\n  min-height: 0;\n  overflow: hidden;\n}\n.board__svg {\n  width: 100%;\n  height: 100%;\n  display: block;\n  touch-action: none;\n  -webkit-user-select: none;\n  user-select: none;\n  cursor: grab;\n}\n.board__svg:active {\n  cursor: grabbing;\n}\n.board__field,\n.board__world {\n  pointer-events: none;\n}\n.board__text-input {\n  position: absolute;\n  z-index: 12;\n  min-width: 190px;\n  width: 240px;\n  padding: 4px 8px;\n  border: 2px solid var(--board-active);\n  border-radius: 8px;\n  background: rgba(11, 23, 18, 0.92);\n  color: #fff;\n  font-family: var(--font-display);\n  font-weight: 700;\n  text-align: center;\n  transform: translate(-50%, -115%);\n  outline: none;\n}\n.field-chip {\n  position: absolute;\n  top: 14px;\n  left: 14px;\n  z-index: 10;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  min-height: 38px;\n  padding: 0 12px;\n  border: 1px solid var(--board-line);\n  border-radius: var(--radius-pill);\n  background: rgba(20, 36, 29, 0.9);\n  color: var(--board-text);\n  font-size: var(--fs-xs);\n  font-weight: 600;\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n}\n.field-chip:hover {\n  border-color: var(--board-active);\n}\n.zoom-controls {\n  position: absolute;\n  right: 14px;\n  bottom: 14px;\n  z-index: 10;\n  display: flex;\n  align-items: center;\n  gap: 2px;\n  padding: 3px;\n  border: 1px solid var(--board-line);\n  border-radius: var(--radius-pill);\n  background: rgba(20, 36, 29, 0.9);\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n}\n.zoom-btn {\n  display: inline-grid;\n  place-items: center;\n  width: 34px;\n  height: 34px;\n  border: 0;\n  border-radius: 50%;\n  background: transparent;\n  color: var(--board-text);\n  font-size: 18px;\n  font-weight: 600;\n}\n.zoom-btn:hover {\n  background: var(--board-panel-2);\n}\n.zoom-value {\n  min-width: 44px;\n  text-align: center;\n  color: var(--board-muted);\n  font-size: var(--fs-2xs);\n  font-weight: 600;\n}\n.tool-rail {\n  z-index: 10;\n  grid-column: 1;\n  grid-row: 1;\n  align-self: center;\n  justify-self: center;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  padding: 5px;\n  border: 1px solid var(--board-line);\n  border-radius: var(--radius-md);\n  background: rgba(20, 36, 29, 0.94);\n  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.32);\n  -webkit-backdrop-filter: blur(10px);\n  backdrop-filter: blur(10px);\n}\n.tool-btn {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 3px;\n  width: 62px;\n  height: 54px;\n  border: 0;\n  border-radius: var(--radius-sm);\n  background: transparent;\n  color: #b8c6be;\n  font-size: 10px;\n  font-weight: 600;\n  transition: background-color 0.14s ease, color 0.14s ease;\n}\n.tool-btn:hover {\n  background: var(--board-panel-2);\n  color: var(--board-text);\n}\n.tool-btn--active {\n  background: var(--board-active);\n  color: #15290f;\n}\n.tool-btn--active:hover {\n  background: var(--board-active);\n  color: #15290f;\n}\n.context-bar {\n  position: absolute;\n  left: 50%;\n  bottom: 14px;\n  z-index: 11;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  padding: 5px;\n  border: 1px solid var(--board-line);\n  border-radius: var(--radius-md);\n  background: rgba(20, 36, 29, 0.96);\n  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.32);\n  transform: translateX(-50%);\n  -webkit-backdrop-filter: blur(10px);\n  backdrop-filter: blur(10px);\n}\n.ctx-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  min-width: 36px;\n  min-height: 36px;\n  padding: 0 9px;\n  border: 0;\n  border-radius: var(--radius-sm);\n  background: transparent;\n  color: var(--board-text);\n  font-size: var(--fs-xs);\n  font-weight: 600;\n  white-space: nowrap;\n}\n.ctx-btn:hover {\n  background: var(--board-panel-2);\n}\n.ctx-btn--danger {\n  color: #ff9b88;\n}\n.ctx-btn--danger:hover {\n  background: rgba(191, 51, 43, 0.24);\n}\n.ctx-sep {\n  width: 1px;\n  height: 22px;\n  background: var(--board-line);\n}\n.ctx-number {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 0 8px;\n  color: var(--board-muted);\n  font-size: var(--fs-xs);\n  font-weight: 600;\n}\n.ctx-number input {\n  width: 54px;\n  height: 34px;\n  padding: 0 6px;\n  border: 1px solid var(--board-line);\n  border-radius: var(--radius-sm);\n  background: var(--board-bg);\n  color: var(--board-text);\n  font-size: var(--fs-sm);\n  font-weight: 700;\n  text-align: center;\n}\n.ctx-chips {\n  display: flex;\n  gap: 2px;\n}\n.ctx-chip {\n  min-height: 34px;\n  padding: 0 10px;\n  border: 0;\n  border-radius: var(--radius-sm);\n  background: transparent;\n  color: #c6d2cb;\n  font-size: var(--fs-xs);\n  font-weight: 600;\n  white-space: nowrap;\n}\n.ctx-chip:hover {\n  background: var(--board-panel-2);\n}\n.ctx-chip--active {\n  background: var(--board-active);\n  color: #15290f;\n}\n.ctx-size {\n  display: flex;\n  gap: 2px;\n}\n.ctx-colors {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  padding: 0 4px;\n}\n.ctx-color {\n  width: 24px;\n  height: 24px;\n  flex: none;\n  border: 2px solid rgba(255, 255, 255, 0.25);\n  border-radius: 50%;\n}\n.ctx-color.is-active {\n  border-color: #fff;\n  box-shadow: 0 0 0 2px var(--board-active);\n}\n.board__panel-backdrop {\n  display: none;\n}\n.board__panel {\n  position: absolute;\n  top: 14px;\n  bottom: 14px;\n  left: 14px;\n  z-index: 24;\n  display: flex;\n  flex-direction: column;\n  width: 300px;\n  border: 1px solid var(--board-line);\n  border-radius: var(--radius-md);\n  background: rgba(20, 36, 29, 0.98);\n  color: var(--board-text);\n  box-shadow: 0 18px 44px rgba(0, 0, 0, 0.45);\n  overflow: hidden;\n  -webkit-backdrop-filter: blur(12px);\n  backdrop-filter: blur(12px);\n}\n.board__panel-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 12px 12px 10px 14px;\n  border-bottom: 1px solid var(--board-line);\n}\n.board__panel-title {\n  font-family: var(--font-display);\n  font-size: 23px;\n  font-weight: 700;\n  line-height: 1;\n}\n.panel-close {\n  display: inline-grid;\n  place-items: center;\n  width: 32px;\n  height: 32px;\n  border: 0;\n  border-radius: var(--radius-sm);\n  background: transparent;\n  color: var(--board-text);\n}\n.panel-close:hover {\n  background: var(--board-panel-2);\n}\n.board__panel-body {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  padding: 12px;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n}\n.panel-section {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.panel-section h3 {\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.14em;\n  text-transform: uppercase;\n  color: var(--board-muted);\n}\n.panel-hint {\n  color: var(--board-muted);\n  font-size: var(--fs-xs);\n  line-height: 1.45;\n}\n.panel-search {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-height: 38px;\n  padding: 0 10px;\n  border: 1px solid var(--board-line);\n  border-radius: var(--radius-sm);\n  background: var(--board-bg);\n  color: var(--board-muted);\n}\n.panel-search input {\n  width: 100%;\n  border: 0;\n  outline: none;\n  background: transparent;\n  color: var(--board-text);\n  font-size: var(--fs-xs);\n}\n.side-grid,\n.formation-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 6px;\n}\n.formation-grid {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.panel-pick {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  min-height: 36px;\n  padding: 0 8px;\n  border: 1px solid var(--board-line);\n  border-radius: var(--radius-sm);\n  background: transparent;\n  color: #d5dfd8;\n  font-size: var(--fs-xs);\n  font-weight: 600;\n  white-space: nowrap;\n}\n.panel-pick:hover {\n  border-color: var(--board-active);\n  color: #fff;\n}\n.panel-pick.is-active {\n  border-color: var(--board-active);\n  background: rgba(215, 255, 95, 0.14);\n  color: var(--board-active);\n}\n.panel-pick--formation {\n  min-height: 36px;\n  font-family: var(--font-display);\n  font-size: 18px;\n  letter-spacing: 0.03em;\n}\n.pick-dot {\n  width: 12px;\n  height: 12px;\n  border: 1px solid rgba(0, 0, 0, 0.35);\n  border-radius: 50%;\n}\n.pick-dot--home {\n  background: var(--paper);\n}\n.pick-dot--away {\n  background: #e2552b;\n}\n.pick-dot--gk {\n  background: var(--volt);\n}\n.color-row,\n.material-color-row {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 4px;\n}\n.color-dot {\n  width: 20px;\n  height: 20px;\n  flex: none;\n  border: 2px solid rgba(255, 255, 255, 0.18);\n  border-radius: 50%;\n}\n.color-dot.is-active {\n  border-color: #fff;\n  box-shadow: 0 0 0 2px var(--board-active);\n}\n.color-reset {\n  min-height: 28px;\n  padding: 0 10px;\n  border: 1px solid var(--board-line);\n  border-radius: var(--radius-pill);\n  background: transparent;\n  color: #c6d2cb;\n  font-size: 11px;\n  font-weight: 600;\n}\n.color-reset.is-active {\n  border-color: var(--board-active);\n  color: var(--board-active);\n}\n.panel-check {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  color: #c6d2cb;\n  font-size: var(--fs-xs);\n}\n.panel-check input {\n  width: 16px;\n  height: 16px;\n  accent-color: var(--board-active);\n}\n.material-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 6px;\n}\n.material-card {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n  padding: 7px 4px 6px;\n  border: 1px solid var(--board-line);\n  border-radius: var(--radius-sm);\n  background: rgba(255, 255, 255, 0.03);\n  color: #d5dfd8;\n}\n.material-card:hover {\n  border-color: var(--board-active);\n  color: #fff;\n}\n.material-card.is-active {\n  border-color: var(--board-active);\n  background: rgba(215, 255, 95, 0.12);\n}\n.material-card__preview {\n  position: relative;\n  width: 100%;\n  height: 54px;\n}\n.material-card__label {\n  font-size: 10px;\n  font-weight: 600;\n  line-height: 1.15;\n  text-align: center;\n}\n.roster-pick-list {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  max-height: 210px;\n  overflow-y: auto;\n}\n.roster-pick {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-height: 36px;\n  padding: 0 8px;\n  border: 1px solid transparent;\n  border-radius: var(--radius-sm);\n  background: transparent;\n  color: #d5dfd8;\n  font-size: var(--fs-xs);\n  font-weight: 600;\n  text-align: left;\n}\n.roster-pick:hover {\n  border-color: var(--board-line);\n  background: var(--board-panel-2);\n  color: #fff;\n}\n.roster-pick__num {\n  display: inline-grid;\n  place-items: center;\n  width: 26px;\n  height: 26px;\n  flex: none;\n  border-radius: 7px;\n  background: var(--paper);\n  color: var(--ink);\n  font-family: var(--font-display);\n  font-size: 16px;\n  font-weight: 800;\n}\n.draw-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 6px;\n}\n.draw-card {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-height: 48px;\n  padding: 6px 8px;\n  border: 1px solid var(--board-line);\n  border-radius: var(--radius-sm);\n  background: rgba(255, 255, 255, 0.03);\n  color: #d5dfd8;\n  text-align: left;\n}\n.draw-card:hover {\n  border-color: var(--board-active);\n  color: #fff;\n}\n.draw-card.is-active {\n  border-color: var(--board-active);\n  background: rgba(215, 255, 95, 0.12);\n}\n.draw-card__preview {\n  position: relative;\n  display: inline-grid;\n  place-items: center;\n  width: 40px;\n  height: 36px;\n  flex: none;\n  border-radius: 7px;\n  background: rgba(11, 23, 18, 0.7);\n  color: var(--board-text);\n}\n.draw-card__label {\n  font-size: 11px;\n  font-weight: 600;\n  line-height: 1.2;\n}\n.armed {\n  position: absolute;\n  bottom: 14px;\n  left: 50%;\n  z-index: 12;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  max-width: calc(100% - 120px);\n  padding: 5px;\n  border: 1px solid var(--board-line);\n  border-radius: var(--radius-pill);\n  background: rgba(20, 36, 29, 0.96);\n  color: var(--board-text);\n  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.32);\n  transform: translateX(-50%);\n  -webkit-backdrop-filter: blur(10px);\n  backdrop-filter: blur(10px);\n}\n.armed__preview {\n  position: relative;\n  width: 32px;\n  height: 32px;\n  flex: none;\n  padding: 2px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.07);\n}\n.armed__label {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 34px;\n  padding: 0 8px;\n  border: 0;\n  border-radius: var(--radius-pill);\n  background: transparent;\n  color: var(--board-text);\n  font-size: var(--fs-xs);\n  font-weight: 700;\n  white-space: nowrap;\n}\n.armed__label:hover {\n  background: var(--board-panel-2);\n}\n.armed__text {\n  padding: 0 8px;\n  font-size: var(--fs-xs);\n  font-weight: 700;\n  white-space: nowrap;\n}\n.armed__toggle {\n  min-height: 34px;\n  padding: 0 10px;\n  border: 1px solid var(--board-line);\n  border-radius: var(--radius-pill);\n  background: transparent;\n  color: #c6d2cb;\n  font-size: var(--fs-xs);\n  font-weight: 600;\n  white-space: nowrap;\n}\n.armed__toggle.is-active {\n  border-color: var(--board-active);\n  background: var(--board-active);\n  color: #15290f;\n}\n.armed__done {\n  min-height: 34px;\n  padding: 0 12px;\n  border: 0;\n  border-radius: var(--radius-pill);\n  background: var(--board-panel-2);\n  color: var(--board-text);\n  font-size: var(--fs-xs);\n  font-weight: 700;\n}\n.board__hint {\n  position: absolute;\n  left: 14px;\n  bottom: 16px;\n  z-index: 9;\n  max-width: min(420px, 100% - 220px);\n  margin: 0;\n  color: var(--board-muted);\n  font-size: var(--fs-2xs);\n  font-weight: 500;\n  line-height: 1.35;\n  pointer-events: none;\n}\n.field-options {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 10px;\n}\n.field-option {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  align-items: stretch;\n  gap: 7px;\n  padding: 7px;\n  border: 1px solid var(--line);\n  border-radius: var(--radius-sm);\n  background: var(--surface);\n  color: var(--text);\n  text-align: left;\n}\n.field-option:hover {\n  border-color: var(--ink);\n}\n.field-option--active {\n  border-color: var(--brand);\n  background: var(--brand-tint);\n}\n.field-option__preview {\n  position: relative;\n  display: block;\n  height: 84px;\n  border-radius: 8px;\n  background: #0b1712;\n  overflow: hidden;\n}\n.field-option__text {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n}\n.field-option__name {\n  font-size: var(--fs-xs);\n  font-weight: 700;\n}\n.field-option__size {\n  color: var(--muted);\n  font-size: 10px;\n}\n.field-option tl-icon {\n  position: absolute;\n  top: 12px;\n  right: 12px;\n  padding: 2px;\n  border-radius: 50%;\n  background: var(--volt);\n  color: var(--volt-ink);\n}\n.board__more {\n  display: none;\n}\n.more-sheet {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  margin: calc(var(--space-2) * -1);\n}\n.more-sheet__item {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-height: 48px;\n  padding: 0 12px;\n  border: 0;\n  border-radius: var(--radius-sm);\n  background: transparent;\n  color: var(--text);\n  font-size: var(--fs-sm);\n  font-weight: 600;\n  text-align: left;\n}\n.more-sheet__item:hover {\n  background: var(--surface-2);\n}\n.details-form {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.details-row {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n}\n.details-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  margin-top: 4px;\n}\n.not-found {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 14px;\n  height: 100dvh;\n  padding: 24px;\n  background: var(--paper);\n  color: var(--text);\n  text-align: center;\n}\n.not-found h1 {\n  font-size: 40px;\n}\n.not-found p {\n  color: var(--text-2);\n}\n@media (max-width: 820px) {\n  .board__top {\n    height: 54px;\n    padding: 0 8px;\n    gap: 4px;\n  }\n  .board__title {\n    font-size: 18px;\n    padding: 0 4px;\n    height: 38px;\n  }\n  .board__status {\n    display: none;\n  }\n  .board__desktop-action {\n    display: none;\n  }\n  .board__more {\n    display: inline-grid;\n  }\n  .board__save {\n    margin-left: 2px;\n    padding: 0 12px;\n    width: 40px;\n  }\n  .board__save span {\n    display: none;\n  }\n  .board__panel-backdrop {\n    position: fixed;\n    inset: 0;\n    z-index: 55;\n    display: block;\n    background: rgba(0, 0, 0, 0.48);\n  }\n  .board__panel {\n    position: fixed;\n    top: auto;\n    right: 0;\n    bottom: 0;\n    left: 0;\n    z-index: 60;\n    width: auto;\n    max-height: 74dvh;\n    border-bottom: 0;\n    border-radius: var(--radius-lg) var(--radius-lg) 0 0;\n    padding-bottom: env(safe-area-inset-bottom, 0);\n  }\n  .armed {\n    right: 8px;\n    bottom: 10px;\n    left: 8px;\n    max-width: none;\n    justify-content: flex-start;\n    border-radius: var(--radius-md);\n    overflow-x: auto;\n    transform: none;\n  }\n  .armed__label,\n  .armed__toggle,\n  .armed__done {\n    min-height: 40px;\n  }\n  .ctx-color {\n    width: 28px;\n    height: 28px;\n  }\n  .field-option__preview {\n    height: 70px;\n  }\n  .details-row {\n    grid-template-columns: 1fr;\n  }\n  .details-actions {\n    flex-direction: column-reverse;\n  }\n  .details-actions .btn {\n    width: 100%;\n  }\n  .board__stage {\n    display: flex;\n    flex-direction: column;\n  }\n  .board__canvas {\n    flex: 1;\n    width: 100%;\n    order: 1;\n  }\n  .board__timeline {\n    grid-column: auto;\n    grid-row: auto;\n    order: 2;\n    padding: 6px 8px;\n  }\n  .phase-duration > span:first-child {\n    display: none;\n  }\n  .tool-rail {\n    grid-column: auto;\n    grid-row: auto;\n    order: 3;\n    align-self: stretch;\n    justify-self: stretch;\n    flex-direction: row;\n    justify-content: space-between;\n    gap: 0;\n    margin: 6px 8px calc(8px + env(safe-area-inset-bottom, 0));\n    padding: 4px;\n    border-radius: var(--radius-md);\n  }\n  .tool-btn {\n    flex: 1;\n    width: auto;\n    min-width: 0;\n    height: 52px;\n    font-size: 9px;\n  }\n  .context-bar {\n    top: auto;\n    bottom: 10px;\n    max-width: calc(100% - 16px);\n    overflow-x: auto;\n    scrollbar-width: none;\n  }\n  .context-bar::-webkit-scrollbar {\n    display: none;\n  }\n  .field-chip {\n    top: 10px;\n    left: 10px;\n  }\n  .zoom-controls {\n    top: 10px;\n    right: 10px;\n    bottom: auto;\n  }\n  .zoom-value {\n    display: none;\n  }\n  .board__hint {\n    display: none;\n  }\n}\n"] }]
  }], () => [], { svgRef: [{ type: ViewChild, args: ["svg", { isSignal: true }] }], canvasRef: [{ type: ViewChild, args: ["canvas", { isSignal: true }] }], textInputRef: [{ type: ViewChild, args: ["textInput", { isSignal: true }] }], onBeforeUnload: [{
    type: HostListener,
    args: ["window:beforeunload", ["$event"]]
  }], onKeydown: [{
    type: HostListener,
    args: ["window:keydown", ["$event"]]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PizarraComponent, { className: "PizarraComponent", filePath: "projects/trainlab/src/app/features/pizarra/pizarra.component.ts", lineNumber: 165 });
})();
export {
  PizarraComponent
};

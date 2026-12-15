import {
  addDaysIso,
  formatDuration,
  formatSessionDate,
  sessionTitleOrFallback,
  startOfWeekIso,
  totalMinutes,
  weekDaysFor,
  weekRangeLabel
} from "./chunk-JUYOA4FZ.js";
import {
  Router,
  RouterLink
} from "./chunk-4RX2FWVT.js";
import {
  SheetComponent,
  ToastService
} from "./chunk-2HH6LCVI.js";
import {
  WorkspaceStore,
  todayIso
} from "./chunk-NYFR6DZG.js";
import {
  ChangeDetectionStrategy,
  Component,
  IconComponent,
  __spreadProps,
  __spreadValues,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-3NWPBVNG.js";

// projects/trainlab/src/app/features/sesiones/sesiones.component.ts
var _c0 = (a0) => ["/sesiones", a0];
var _forTrack0 = ($index, $item) => $item.iso;
var _forTrack1 = ($index, $item) => $item.id;
function SesionesComponent_Conditional_20_For_15_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 40)(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 42);
    \u0275\u0275element(4, "tl-icon", 43);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const session_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(4, _c0, session_r4.id));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.title(session_r4));
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 12);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.minutes(session_r4), " ");
  }
}
function SesionesComponent_Conditional_20_For_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 35)(1, "header", 36)(2, "span", 37);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 38);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 39);
    \u0275\u0275repeaterCreate(7, SesionesComponent_Conditional_20_For_15_For_8_Template, 6, 6, "a", 40, _forTrack1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 41);
    \u0275\u0275listener("click", function SesionesComponent_Conditional_20_For_15_Template_button_click_9_listener() {
      const day_r5 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.addOnDate(day_r5.iso));
    });
    \u0275\u0275element(10, "tl-icon", 12);
    \u0275\u0275text(11, " A\xF1adir ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const day_r5 = ctx.$implicit;
    \u0275\u0275classProp("week-day--today", day_r5.isToday);
    \u0275\u0275attribute("data-date", day_r5.iso);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(day_r5.weekdayShort);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(day_r5.dayNumber);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(day_r5.sessions);
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", "A\xF1adir sesi\xF3n el " + day_r5.iso);
    \u0275\u0275advance();
    \u0275\u0275property("size", 16);
  }
}
function SesionesComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 13)(1, "div", 24)(2, "div", 25)(3, "button", 26);
    \u0275\u0275listener("click", function SesionesComponent_Conditional_20_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.prevWeek());
    });
    \u0275\u0275element(4, "tl-icon", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 28);
    \u0275\u0275listener("click", function SesionesComponent_Conditional_20_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.currentWeek());
    });
    \u0275\u0275text(6, " Hoy ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 29);
    \u0275\u0275listener("click", function SesionesComponent_Conditional_20_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.nextWeek());
    });
    \u0275\u0275element(8, "tl-icon", 30);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "h2", 31);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 32);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 33);
    \u0275\u0275repeaterCreate(14, SesionesComponent_Conditional_20_For_15_Template, 12, 7, "article", 34, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275property("size", 18);
    \u0275\u0275advance(4);
    \u0275\u0275property("size", 18);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.weekLabel());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", ctx_r1.weekTotal(), " ", ctx_r1.weekTotal() === 1 ? "sesi\xF3n" : "sesiones", " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.weekColumns());
  }
}
function SesionesComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 14)(1, "div", 44);
    \u0275\u0275element(2, "tl-icon", 10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 45);
    \u0275\u0275text(4, "A\xFAn no hay sesiones");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 46);
    \u0275\u0275text(6, " Crea una sesi\xF3n y a\xF1ade ejercicios de tu biblioteca con sus minutos. Despu\xE9s podr\xE1s imprimirla o guardarla en PDF para llevarla al campo. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 11);
    \u0275\u0275listener("click", function SesionesComponent_Conditional_21_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.newSession());
    });
    \u0275\u0275element(8, "tl-icon", 12);
    \u0275\u0275text(9, " Crear primera sesi\xF3n ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 24);
    \u0275\u0275advance(6);
    \u0275\u0275property("size", 18);
  }
}
function SesionesComponent_Conditional_22_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 47)(1, "a", 48)(2, "span", 49);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 50);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 51)(7, "a", 52);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 53);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 54)(12, "span");
    \u0275\u0275element(13, "tl-icon", 10);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span");
    \u0275\u0275element(16, "tl-icon", 43);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span");
    \u0275\u0275element(19, "tl-icon", 55);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(21, "div", 56)(22, "a", 57);
    \u0275\u0275text(23, "Abrir");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "button", 58);
    \u0275\u0275listener("click", function SesionesComponent_Conditional_22_For_2_Template_button_click_24_listener() {
      const session_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.menuTarget.set(session_r8));
    });
    \u0275\u0275element(25, "tl-icon", 59);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const session_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(16, _c0, session_r8.id));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.date(session_r8.date).day);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.date(session_r8.date).month);
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(18, _c0, session_r8.id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.title(session_r8), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", session_r8.objective || "Sin objetivo definido", " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 14);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.date(session_r8.date).weekday);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 14);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.minutes(session_r8));
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 14);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", session_r8.blocks.length, " ", session_r8.blocks.length === 1 ? "bloque" : "bloques", " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(20, _c0, session_r8.id));
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", "Acciones de " + ctx_r1.title(session_r8));
    \u0275\u0275advance();
    \u0275\u0275property("size", 18);
  }
}
function SesionesComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 15);
    \u0275\u0275repeaterCreate(1, SesionesComponent_Conditional_22_For_2_Template, 26, 22, "article", 47, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.sessions());
  }
}
function SesionesComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 17)(1, "a", 60);
    \u0275\u0275listener("click", function SesionesComponent_Conditional_24_Template_a_click_1_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.menuTarget.set(null));
    });
    \u0275\u0275element(2, "tl-icon", 61);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Abrir sesi\xF3n");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "button", 62);
    \u0275\u0275listener("click", function SesionesComponent_Conditional_24_Template_button_click_5_listener() {
      const session_r10 = \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.duplicate(session_r10));
    });
    \u0275\u0275element(6, "tl-icon", 63);
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8, "Duplicar sesi\xF3n");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 64);
    \u0275\u0275listener("click", function SesionesComponent_Conditional_24_Template_button_click_9_listener() {
      const session_r10 = \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.askDelete(session_r10));
    });
    \u0275\u0275element(10, "tl-icon", 23);
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12, "Eliminar sesi\xF3n");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(4, _c0, ctx.id));
    \u0275\u0275advance();
    \u0275\u0275property("size", 18);
    \u0275\u0275advance(4);
    \u0275\u0275property("size", 18);
    \u0275\u0275advance(4);
    \u0275\u0275property("size", 18);
  }
}
var SesionesComponent = class _SesionesComponent {
  store = inject(WorkspaceStore);
  router = inject(Router);
  toast = inject(ToastService);
  menuTarget = signal(
    null,
    ...ngDevMode ? [{ debugName: "menuTarget" }] : (
      /* istanbul ignore next */
      []
    )
  );
  deleteTarget = signal(
    null,
    ...ngDevMode ? [{ debugName: "deleteTarget" }] : (
      /* istanbul ignore next */
      []
    )
  );
  view = signal(
    "lista",
    ...ngDevMode ? [{ debugName: "view" }] : (
      /* istanbul ignore next */
      []
    )
  );
  weekOffset = signal(
    0,
    ...ngDevMode ? [{ debugName: "weekOffset" }] : (
      /* istanbul ignore next */
      []
    )
  );
  constructor() {
    try {
      if (globalThis.localStorage?.getItem("trainlab:sesiones:view") === "semana") {
        this.view.set("semana");
      }
    } catch {
    }
  }
  setView(view) {
    this.view.set(view);
    try {
      globalThis.localStorage?.setItem("trainlab:sesiones:view", view);
    } catch {
    }
  }
  weekAnchor = computed(
    () => addDaysIso(startOfWeekIso(todayIso()), this.weekOffset() * 7),
    ...ngDevMode ? [{ debugName: "weekAnchor" }] : (
      /* istanbul ignore next */
      []
    )
  );
  weekLabel = computed(
    () => weekRangeLabel(this.weekAnchor()),
    ...ngDevMode ? [{ debugName: "weekLabel" }] : (
      /* istanbul ignore next */
      []
    )
  );
  weekColumns = computed(
    () => {
      const byDate = /* @__PURE__ */ new Map();
      for (const session of this.store.sessions()) {
        const list = byDate.get(session.date) ?? [];
        list.push(session);
        byDate.set(session.date, list);
      }
      return weekDaysFor(this.weekAnchor()).map((day) => __spreadProps(__spreadValues({}, day), {
        sessions: (byDate.get(day.iso) ?? []).sort((a, b) => sessionTitleOrFallback(a.title).localeCompare(sessionTitleOrFallback(b.title)))
      }));
    },
    ...ngDevMode ? [{ debugName: "weekColumns" }] : (
      /* istanbul ignore next */
      []
    )
  );
  weekTotal = computed(
    () => this.weekColumns().reduce((sum, day) => sum + day.sessions.length, 0),
    ...ngDevMode ? [{ debugName: "weekTotal" }] : (
      /* istanbul ignore next */
      []
    )
  );
  sessions = computed(
    () => [...this.store.sessions()].sort((a, b) => b.date.localeCompare(a.date) || b.updatedAt.localeCompare(a.updatedAt)),
    ...ngDevMode ? [{ debugName: "sessions" }] : (
      /* istanbul ignore next */
      []
    )
  );
  date(iso) {
    return formatSessionDate(iso);
  }
  minutes(session) {
    return formatDuration(totalMinutes(session.blocks));
  }
  title(session) {
    return sessionTitleOrFallback(session.title);
  }
  newSession() {
    const session = this.store.createSession();
    void this.router.navigate(["/sesiones", session.id]);
  }
  addOnDate(iso) {
    const session = this.store.createSession("Sesi\xF3n sin t\xEDtulo", iso);
    void this.router.navigate(["/sesiones", session.id]);
  }
  prevWeek() {
    this.weekOffset.update((value) => value - 1);
  }
  nextWeek() {
    this.weekOffset.update((value) => value + 1);
  }
  currentWeek() {
    this.weekOffset.set(0);
  }
  duplicate(session) {
    const copy = this.store.duplicateSession(session.id);
    this.menuTarget.set(null);
    if (copy)
      this.toast.show("Sesi\xF3n duplicada", "success");
  }
  askDelete(session) {
    this.menuTarget.set(null);
    this.deleteTarget.set(session);
  }
  confirmDelete() {
    const target = this.deleteTarget();
    if (!target)
      return;
    this.store.deleteSession(target.id);
    this.deleteTarget.set(null);
    this.toast.show("Sesi\xF3n eliminada");
  }
  static \u0275fac = function SesionesComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SesionesComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SesionesComponent, selectors: [["tl-sesiones"]], decls: 38, vars: 18, consts: [[1, "page"], [1, "page-head"], [1, "page-head__main"], [1, "eyebrow"], [1, "page-head__title"], [1, "page-sub"], [1, "page-head__actions"], ["role", "group", "aria-label", "Vista de sesiones", 1, "segmented"], ["type", "button", 1, "segmented__btn", 3, "click"], ["name", "menu", 3, "size"], ["name", "calendar", 3, "size"], ["type", "button", 1, "btn", "btn--primary", 3, "click"], ["name", "plus", 3, "size"], ["aria-label", "Planificaci\xF3n semanal", 1, "week"], [1, "empty"], ["aria-label", "Sesiones", 1, "session-list"], ["eyebrow", "Acciones de la sesi\xF3n", 3, "closed", "open", "title"], [1, "menu-sheet"], ["title", "\xBFEliminar sesi\xF3n?", "eyebrow", "Esta acci\xF3n no se puede deshacer", 3, "closed", "open"], [1, "confirm-body"], [1, "sheet-actions"], ["type", "button", 1, "btn", "btn--outline", 3, "click"], ["type", "button", 1, "btn", "btn--danger-solid", 3, "click"], ["name", "trash", 3, "size"], [1, "week__bar"], [1, "week__nav"], ["type", "button", "aria-label", "Semana anterior", 1, "btn", "btn--ghost", "btn--icon", "btn--sm", 3, "click"], ["name", "chevron-left", 3, "size"], ["type", "button", 1, "btn", "btn--outline", "btn--sm", 3, "click"], ["type", "button", "aria-label", "Semana siguiente", 1, "btn", "btn--ghost", "btn--icon", "btn--sm", 3, "click"], ["name", "chevron-right", 3, "size"], [1, "week__label"], [1, "week__summary", "tabular"], [1, "week__grid"], [1, "week-day", 3, "week-day--today"], [1, "week-day"], [1, "week-day__head"], [1, "week-day__name"], [1, "week-day__num", "tabular"], [1, "week-day__sessions"], [1, "week-session", 3, "routerLink"], ["type", "button", 1, "week-day__add", 3, "click"], [1, "tabular"], ["name", "clock", 3, "size"], [1, "empty__icon"], [1, "empty__title"], [1, "empty__text"], [1, "session-card", "card"], ["aria-hidden", "true", "tabindex", "-1", 1, "session-card__date", 3, "routerLink"], [1, "session-card__day", "tabular"], [1, "session-card__month"], [1, "session-card__main"], [1, "session-card__title", 3, "routerLink"], [1, "session-card__objective"], [1, "session-card__meta", "tabular"], ["name", "library", 3, "size"], [1, "session-card__actions"], [1, "btn", "btn--outline", "btn--sm", 3, "routerLink"], ["type", "button", 1, "btn", "btn--ghost", "btn--icon", "btn--sm", 3, "click"], ["name", "more", 3, "size"], [1, "menu-sheet__item", 3, "click", "routerLink"], ["name", "edit", 3, "size"], ["type", "button", 1, "menu-sheet__item", 3, "click"], ["name", "copy", 3, "size"], ["type", "button", 1, "menu-sheet__item", "menu-sheet__item--danger", 3, "click"]], template: function SesionesComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "div", 2)(3, "p", 3);
      \u0275\u0275text(4, "Planificaci\xF3n");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "h1", 4);
      \u0275\u0275text(6, "Sesiones");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p", 5);
      \u0275\u0275text(8);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div", 6)(10, "div", 7)(11, "button", 8);
      \u0275\u0275listener("click", function SesionesComponent_Template_button_click_11_listener() {
        return ctx.setView("lista");
      });
      \u0275\u0275element(12, "tl-icon", 9);
      \u0275\u0275text(13, " Lista ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "button", 8);
      \u0275\u0275listener("click", function SesionesComponent_Template_button_click_14_listener() {
        return ctx.setView("semana");
      });
      \u0275\u0275element(15, "tl-icon", 10);
      \u0275\u0275text(16, " Semana ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(17, "button", 11);
      \u0275\u0275listener("click", function SesionesComponent_Template_button_click_17_listener() {
        return ctx.newSession();
      });
      \u0275\u0275element(18, "tl-icon", 12);
      \u0275\u0275text(19, " Nueva sesi\xF3n ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(20, SesionesComponent_Conditional_20_Template, 16, 5, "section", 13)(21, SesionesComponent_Conditional_21_Template, 10, 2, "div", 14)(22, SesionesComponent_Conditional_22_Template, 3, 0, "section", 15);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "tl-sheet", 16);
      \u0275\u0275listener("closed", function SesionesComponent_Template_tl_sheet_closed_23_listener() {
        return ctx.menuTarget.set(null);
      });
      \u0275\u0275conditionalCreate(24, SesionesComponent_Conditional_24_Template, 13, 6, "div", 17);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "tl-sheet", 18);
      \u0275\u0275listener("closed", function SesionesComponent_Template_tl_sheet_closed_25_listener() {
        return ctx.deleteTarget.set(null);
      });
      \u0275\u0275elementStart(26, "div", 19)(27, "p");
      \u0275\u0275text(28, " Se eliminar\xE1 ");
      \u0275\u0275elementStart(29, "strong");
      \u0275\u0275text(30);
      \u0275\u0275elementEnd();
      \u0275\u0275text(31);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "div", 20)(33, "button", 21);
      \u0275\u0275listener("click", function SesionesComponent_Template_button_click_33_listener() {
        return ctx.deleteTarget.set(null);
      });
      \u0275\u0275text(34, " Cancelar ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(35, "button", 22);
      \u0275\u0275listener("click", function SesionesComponent_Template_button_click_35_listener() {
        return ctx.confirmDelete();
      });
      \u0275\u0275element(36, "tl-icon", 23);
      \u0275\u0275text(37, " Eliminar ");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      let tmp_11_0;
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate1(" ", ctx.sessions().length === 0 ? "Prepara tus entrenamientos encadenando ejercicios de tu biblioteca." : ctx.sessions().length + (ctx.sessions().length === 1 ? " sesi\xF3n preparada" : " sesiones preparadas") + " para " + (ctx.store.team()?.name ?? "tu equipo") + ".", " ");
      \u0275\u0275advance(3);
      \u0275\u0275classProp("segmented__btn--active", ctx.view() === "lista");
      \u0275\u0275attribute("aria-pressed", ctx.view() === "lista");
      \u0275\u0275advance();
      \u0275\u0275property("size", 15);
      \u0275\u0275advance(2);
      \u0275\u0275classProp("segmented__btn--active", ctx.view() === "semana");
      \u0275\u0275attribute("aria-pressed", ctx.view() === "semana");
      \u0275\u0275advance();
      \u0275\u0275property("size", 15);
      \u0275\u0275advance(3);
      \u0275\u0275property("size", 18);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.view() === "semana" ? 20 : ctx.sessions().length === 0 ? 21 : 22);
      \u0275\u0275advance(3);
      \u0275\u0275property("open", !!ctx.menuTarget())("title", ctx.menuTarget() ? ctx.title(ctx.menuTarget()) : "");
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_11_0 = ctx.menuTarget()) ? 24 : -1, tmp_11_0);
      \u0275\u0275advance();
      \u0275\u0275property("open", !!ctx.deleteTarget());
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.deleteTarget() ? ctx.title(ctx.deleteTarget()) : "");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" con sus ", ctx.deleteTarget()?.blocks?.length ?? 0, " bloques. Los ejercicios de la biblioteca se conservan. ");
      \u0275\u0275advance(5);
      \u0275\u0275property("size", 17);
    }
  }, dependencies: [RouterLink, IconComponent, SheetComponent], styles: ["\n.segmented[_ngcontent-%COMP%] {\n  display: inline-flex;\n  padding: 3px;\n  border: 1px solid var(--%NS%line-strong);\n  border-radius: var(--%NS%radius-sm);\n  background: var(--%NS%surface);\n}\n.segmented__btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  min-height: 34px;\n  padding: 0 11px;\n  border: 0;\n  border-radius: 7px;\n  background: transparent;\n  color: var(--%NS%text-2);\n  font-size: var(--%NS%fs-xs);\n  font-weight: 600;\n}\n.segmented__btn[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%text);\n}\n.segmented__btn--active[_ngcontent-%COMP%] {\n  background: var(--%NS%ink);\n  color: var(--%NS%paper);\n}\n.segmented__btn--%NS%active[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%paper);\n}\n.week[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--%NS%space-4);\n}\n.week__bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--%NS%space-3);\n}\n.week__nav[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.week__label[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 24px;\n  font-weight: 700;\n  text-transform: capitalize;\n}\n.week__summary[_ngcontent-%COMP%] {\n  color: var(--%NS%muted);\n  font-size: var(--%NS%fs-xs);\n  font-weight: 600;\n}\n.week__grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(7, minmax(0, 1fr));\n  gap: 10px;\n}\n.week-day[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  min-height: 280px;\n  padding: 10px;\n  border: 1px solid var(--%NS%line);\n  border-radius: var(--%NS%radius-md);\n  background: var(--%NS%surface);\n}\n.week-day--today[_ngcontent-%COMP%] {\n  border-color: var(--%NS%brand);\n  box-shadow: 0 0 0 2px var(--%NS%brand-tint);\n}\n.week-day__head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  padding: 2px 2px 8px;\n  border-bottom: 1px solid var(--%NS%line);\n}\n.week-day__name[_ngcontent-%COMP%] {\n  color: var(--%NS%muted);\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n}\n.week-day--today[_ngcontent-%COMP%]   .week-day__name[_ngcontent-%COMP%] {\n  color: var(--%NS%brand);\n}\n.week-day__num[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 24px;\n  font-weight: 800;\n  line-height: 1;\n}\n.week-day__sessions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  flex: 1;\n}\n.week-session[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  padding: 9px 10px;\n  border-left: 3px solid var(--%NS%brand);\n  border-radius: 0 8px 8px 0;\n  background: var(--%NS%brand-tint);\n  color: var(--%NS%text);\n}\n.week-session[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%brand-line);\n}\n.week-session[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: var(--%NS%fs-xs);\n  font-weight: 700;\n  line-height: 1.25;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.week-session[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n  color: var(--%NS%text-2);\n  font-size: 11px;\n}\n.week-day__add[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n  min-height: 36px;\n  border: 1px dashed var(--%NS%line-strong);\n  border-radius: var(--%NS%radius-sm);\n  background: transparent;\n  color: var(--%NS%muted);\n  font-size: var(--%NS%fs-xs);\n  font-weight: 600;\n}\n.week-day__add[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%brand);\n  color: var(--%NS%brand);\n  background: var(--%NS%brand-tint);\n}\n.session-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--%NS%space-3);\n}\n.session-card[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr) auto;\n  align-items: center;\n  gap: var(--%NS%space-4);\n  padding: var(--%NS%space-4) var(--%NS%space-5);\n  transition: border-color 0.16s ease, box-shadow 0.16s ease;\n}\n.session-card[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%line-strong);\n  box-shadow: var(--%NS%shadow-sm);\n}\n.session-card__date[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  width: 58px;\n  height: 62px;\n  border-radius: var(--%NS%radius-md);\n  background: var(--%NS%ink);\n  color: var(--%NS%paper);\n}\n.session-card__day[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 28px;\n  font-weight: 800;\n  line-height: 0.9;\n  color: var(--%NS%volt);\n}\n.session-card__month[_ngcontent-%COMP%] {\n  margin-top: 2px;\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n  color: #c6d2cb;\n}\n.session-card__main[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  min-width: 0;\n}\n.session-card__title[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 24px;\n  font-weight: 700;\n  line-height: 1.05;\n  color: var(--%NS%text);\n}\n.session-card__title[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%brand);\n}\n.session-card__objective[_ngcontent-%COMP%] {\n  color: var(--%NS%text-2);\n  font-size: var(--%NS%fs-sm);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.session-card__meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px 14px;\n  margin-top: 4px;\n  color: var(--%NS%muted);\n  font-size: var(--%NS%fs-xs);\n  font-weight: 500;\n}\n.session-card__meta[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n}\n.session-card__actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.menu-sheet[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  margin: calc(var(--%NS%space-2) * -1);\n}\n.menu-sheet__item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-height: 48px;\n  padding: 0 12px;\n  border: 0;\n  border-radius: var(--%NS%radius-sm);\n  background: transparent;\n  color: var(--%NS%text);\n  font-size: var(--%NS%fs-sm);\n  font-weight: 600;\n  text-align: left;\n}\n.menu-sheet__item[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%surface-2);\n}\n.menu-sheet__item--danger[_ngcontent-%COMP%] {\n  color: var(--%NS%danger);\n}\n.menu-sheet__item--%NS%danger[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%danger-tint);\n}\n.confirm-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--%NS%space-4);\n  color: var(--%NS%text-2);\n  line-height: 1.55;\n}\n.sheet-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--%NS%space-2);\n}\n@media (max-width: 960px) {\n  .week__grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .week-day[_ngcontent-%COMP%] {\n    min-height: 0;\n    flex-direction: row;\n    align-items: center;\n    flex-wrap: wrap;\n    padding: 10px 12px;\n  }\n  .week-day__head[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: center;\n    gap: 2px;\n    width: 44px;\n    padding: 0 6px 0 0;\n    border-bottom: 0;\n    border-right: 1px solid var(--%NS%line);\n  }\n  .week-day__num[_ngcontent-%COMP%] {\n    font-size: 22px;\n  }\n  .week-day__sessions[_ngcontent-%COMP%] {\n    flex: 1;\n    min-width: 0;\n  }\n  .week-day__add[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .week__bar[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n  }\n  .week__label[_ngcontent-%COMP%] {\n    order: -1;\n    width: 100%;\n    font-size: 22px;\n  }\n  .week__summary[_ngcontent-%COMP%] {\n    margin-left: auto;\n  }\n}\n@media (max-width: 720px) {\n  .page-head__actions[_ngcontent-%COMP%]   .segmented[_ngcontent-%COMP%] {\n    flex: none;\n  }\n  .page-head__actions[_ngcontent-%COMP%]   .btn--primary[_ngcontent-%COMP%] {\n    flex: 1 1 160px;\n  }\n  .session-card[_ngcontent-%COMP%] {\n    grid-template-columns: auto minmax(0, 1fr);\n    gap: 12px;\n    padding: 14px;\n  }\n  .session-card__date[_ngcontent-%COMP%] {\n    width: 48px;\n    height: 52px;\n  }\n  .session-card__day[_ngcontent-%COMP%] {\n    font-size: 23px;\n  }\n  .session-card__title[_ngcontent-%COMP%] {\n    font-size: 21px;\n  }\n  .session-card__objective[_ngcontent-%COMP%] {\n    white-space: normal;\n    display: -webkit-box;\n    -webkit-line-clamp: 2;\n    -webkit-box-orient: vertical;\n    overflow: hidden;\n    font-size: var(--%NS%fs-xs);\n  }\n  .session-card__actions[_ngcontent-%COMP%] {\n    grid-column: 2;\n    justify-content: flex-start;\n  }\n  .session-card__actions[_ngcontent-%COMP%]   .btn--outline[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .session-card__actions[_ngcontent-%COMP%] {\n    position: absolute;\n    top: 10px;\n    right: 8px;\n  }\n  .session-card[_ngcontent-%COMP%] {\n    position: relative;\n  }\n  .sheet-actions[_ngcontent-%COMP%] {\n    flex-direction: column-reverse;\n  }\n  .sheet-actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SesionesComponent, [{
    type: Component,
    args: [{ selector: "tl-sesiones", standalone: true, imports: [RouterLink, IconComponent, SheetComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="page">
  <header class="page-head">
    <div class="page-head__main">
      <p class="eyebrow">Planificaci\xF3n</p>
      <h1 class="page-head__title">Sesiones</h1>
      <p class="page-sub">
        {{
          sessions().length === 0
            ? 'Prepara tus entrenamientos encadenando ejercicios de tu biblioteca.'
            : sessions().length +
              (sessions().length === 1 ? ' sesi\xF3n preparada' : ' sesiones preparadas') +
              ' para ' +
              (store.team()?.name ?? 'tu equipo') +
              '.'
        }}
      </p>
    </div>
    <div class="page-head__actions">
      <div class="segmented" role="group" aria-label="Vista de sesiones">
        <button
          type="button"
          class="segmented__btn"
          [class.segmented__btn--active]="view() === 'lista'"
          [attr.aria-pressed]="view() === 'lista'"
          (click)="setView('lista')"
        >
          <tl-icon name="menu" [size]="15" />
          Lista
        </button>
        <button
          type="button"
          class="segmented__btn"
          [class.segmented__btn--active]="view() === 'semana'"
          [attr.aria-pressed]="view() === 'semana'"
          (click)="setView('semana')"
        >
          <tl-icon name="calendar" [size]="15" />
          Semana
        </button>
      </div>
      <button type="button" class="btn btn--primary" (click)="newSession()">
        <tl-icon name="plus" [size]="18" />
        Nueva sesi\xF3n
      </button>
    </div>
  </header>

  @if (view() === 'semana') {
    <section class="week" aria-label="Planificaci\xF3n semanal">
      <div class="week__bar">
        <div class="week__nav">
          <button
            type="button"
            class="btn btn--ghost btn--icon btn--sm"
            (click)="prevWeek()"
            aria-label="Semana anterior"
          >
            <tl-icon name="chevron-left" [size]="18" />
          </button>
          <button type="button" class="btn btn--outline btn--sm" (click)="currentWeek()">
            Hoy
          </button>
          <button
            type="button"
            class="btn btn--ghost btn--icon btn--sm"
            (click)="nextWeek()"
            aria-label="Semana siguiente"
          >
            <tl-icon name="chevron-right" [size]="18" />
          </button>
        </div>
        <h2 class="week__label">{{ weekLabel() }}</h2>
        <span class="week__summary tabular">
          {{ weekTotal() }} {{ weekTotal() === 1 ? 'sesi\xF3n' : 'sesiones' }}
        </span>
      </div>

      <div class="week__grid">
        @for (day of weekColumns(); track day.iso) {
          <article
            class="week-day"
            [class.week-day--today]="day.isToday"
            [attr.data-date]="day.iso"
          >
            <header class="week-day__head">
              <span class="week-day__name">{{ day.weekdayShort }}</span>
              <span class="week-day__num tabular">{{ day.dayNumber }}</span>
            </header>
            <div class="week-day__sessions">
              @for (session of day.sessions; track session.id) {
                <a class="week-session" [routerLink]="['/sesiones', session.id]">
                  <strong>{{ title(session) }}</strong>
                  <span class="tabular">
                    <tl-icon name="clock" [size]="12" />
                    {{ minutes(session) }}
                  </span>
                </a>
              }
            </div>
            <button
              type="button"
              class="week-day__add"
              (click)="addOnDate(day.iso)"
              [attr.aria-label]="'A\xF1adir sesi\xF3n el ' + day.iso"
            >
              <tl-icon name="plus" [size]="16" />
              A\xF1adir
            </button>
          </article>
        }
      </div>
    </section>
  } @else if (sessions().length === 0) {
    <div class="empty">
      <div class="empty__icon"><tl-icon name="calendar" [size]="24" /></div>
      <h2 class="empty__title">A\xFAn no hay sesiones</h2>
      <p class="empty__text">
        Crea una sesi\xF3n y a\xF1ade ejercicios de tu biblioteca con sus minutos. Despu\xE9s podr\xE1s
        imprimirla o guardarla en PDF para llevarla al campo.
      </p>
      <button type="button" class="btn btn--primary" (click)="newSession()">
        <tl-icon name="plus" [size]="18" />
        Crear primera sesi\xF3n
      </button>
    </div>
  } @else {
    <section class="session-list" aria-label="Sesiones">
      @for (session of sessions(); track session.id) {
        <article class="session-card card">
          <a
            class="session-card__date"
            [routerLink]="['/sesiones', session.id]"
            aria-hidden="true"
            tabindex="-1"
          >
            <span class="session-card__day tabular">{{ date(session.date).day }}</span>
            <span class="session-card__month">{{ date(session.date).month }}</span>
          </a>
          <div class="session-card__main">
            <a class="session-card__title" [routerLink]="['/sesiones', session.id]">
              {{ title(session) }}
            </a>
            <p class="session-card__objective">
              {{ session.objective || 'Sin objetivo definido' }}
            </p>
            <p class="session-card__meta tabular">
              <span><tl-icon name="calendar" [size]="14" /> {{ date(session.date).weekday }}</span>
              <span><tl-icon name="clock" [size]="14" /> {{ minutes(session) }}</span>
              <span>
                <tl-icon name="library" [size]="14" />
                {{ session.blocks.length }}
                {{ session.blocks.length === 1 ? 'bloque' : 'bloques' }}
              </span>
            </p>
          </div>
          <div class="session-card__actions">
            <a class="btn btn--outline btn--sm" [routerLink]="['/sesiones', session.id]">Abrir</a>
            <button
              type="button"
              class="btn btn--ghost btn--icon btn--sm"
              (click)="menuTarget.set(session)"
              [attr.aria-label]="'Acciones de ' + title(session)"
            >
              <tl-icon name="more" [size]="18" />
            </button>
          </div>
        </article>
      }
    </section>
  }
</div>

<tl-sheet
  [open]="!!menuTarget()"
  [title]="menuTarget() ? title(menuTarget()!) : ''"
  eyebrow="Acciones de la sesi\xF3n"
  (closed)="menuTarget.set(null)"
>
  @if (menuTarget(); as session) {
    <div class="menu-sheet">
      <a
        class="menu-sheet__item"
        [routerLink]="['/sesiones', session.id]"
        (click)="menuTarget.set(null)"
      >
        <tl-icon name="edit" [size]="18" />
        <span>Abrir sesi\xF3n</span>
      </a>
      <button type="button" class="menu-sheet__item" (click)="duplicate(session)">
        <tl-icon name="copy" [size]="18" />
        <span>Duplicar sesi\xF3n</span>
      </button>
      <button
        type="button"
        class="menu-sheet__item menu-sheet__item--danger"
        (click)="askDelete(session)"
      >
        <tl-icon name="trash" [size]="18" />
        <span>Eliminar sesi\xF3n</span>
      </button>
    </div>
  }
</tl-sheet>

<tl-sheet
  [open]="!!deleteTarget()"
  title="\xBFEliminar sesi\xF3n?"
  eyebrow="Esta acci\xF3n no se puede deshacer"
  (closed)="deleteTarget.set(null)"
>
  <div class="confirm-body">
    <p>
      Se eliminar\xE1 <strong>{{ deleteTarget() ? title(deleteTarget()!) : '' }}</strong> con sus
      {{ deleteTarget()?.blocks?.length ?? 0 }} bloques. Los ejercicios de la biblioteca se
      conservan.
    </p>
    <div class="sheet-actions">
      <button type="button" class="btn btn--outline" (click)="deleteTarget.set(null)">
        Cancelar
      </button>
      <button type="button" class="btn btn--danger-solid" (click)="confirmDelete()">
        <tl-icon name="trash" [size]="17" />
        Eliminar
      </button>
    </div>
  </div>
</tl-sheet>
`, styles: ["/* projects/trainlab/src/app/features/sesiones/sesiones.component.scss */\n.segmented {\n  display: inline-flex;\n  padding: 3px;\n  border: 1px solid var(--line-strong);\n  border-radius: var(--radius-sm);\n  background: var(--surface);\n}\n.segmented__btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  min-height: 34px;\n  padding: 0 11px;\n  border: 0;\n  border-radius: 7px;\n  background: transparent;\n  color: var(--text-2);\n  font-size: var(--fs-xs);\n  font-weight: 600;\n}\n.segmented__btn:hover {\n  color: var(--text);\n}\n.segmented__btn--active {\n  background: var(--ink);\n  color: var(--paper);\n}\n.segmented__btn--active:hover {\n  color: var(--paper);\n}\n.week {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.week__bar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-3);\n}\n.week__nav {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.week__label {\n  font-family: var(--font-display);\n  font-size: 24px;\n  font-weight: 700;\n  text-transform: capitalize;\n}\n.week__summary {\n  color: var(--muted);\n  font-size: var(--fs-xs);\n  font-weight: 600;\n}\n.week__grid {\n  display: grid;\n  grid-template-columns: repeat(7, minmax(0, 1fr));\n  gap: 10px;\n}\n.week-day {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  min-height: 280px;\n  padding: 10px;\n  border: 1px solid var(--line);\n  border-radius: var(--radius-md);\n  background: var(--surface);\n}\n.week-day--today {\n  border-color: var(--brand);\n  box-shadow: 0 0 0 2px var(--brand-tint);\n}\n.week-day__head {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  padding: 2px 2px 8px;\n  border-bottom: 1px solid var(--line);\n}\n.week-day__name {\n  color: var(--muted);\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n}\n.week-day--today .week-day__name {\n  color: var(--brand);\n}\n.week-day__num {\n  font-family: var(--font-display);\n  font-size: 24px;\n  font-weight: 800;\n  line-height: 1;\n}\n.week-day__sessions {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  flex: 1;\n}\n.week-session {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  padding: 9px 10px;\n  border-left: 3px solid var(--brand);\n  border-radius: 0 8px 8px 0;\n  background: var(--brand-tint);\n  color: var(--text);\n}\n.week-session:hover {\n  background: var(--brand-line);\n}\n.week-session strong {\n  font-size: var(--fs-xs);\n  font-weight: 700;\n  line-height: 1.25;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.week-session span {\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n  color: var(--text-2);\n  font-size: 11px;\n}\n.week-day__add {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n  min-height: 36px;\n  border: 1px dashed var(--line-strong);\n  border-radius: var(--radius-sm);\n  background: transparent;\n  color: var(--muted);\n  font-size: var(--fs-xs);\n  font-weight: 600;\n}\n.week-day__add:hover {\n  border-color: var(--brand);\n  color: var(--brand);\n  background: var(--brand-tint);\n}\n.session-list {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.session-card {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr) auto;\n  align-items: center;\n  gap: var(--space-4);\n  padding: var(--space-4) var(--space-5);\n  transition: border-color 0.16s ease, box-shadow 0.16s ease;\n}\n.session-card:hover {\n  border-color: var(--line-strong);\n  box-shadow: var(--shadow-sm);\n}\n.session-card__date {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  width: 58px;\n  height: 62px;\n  border-radius: var(--radius-md);\n  background: var(--ink);\n  color: var(--paper);\n}\n.session-card__day {\n  font-family: var(--font-display);\n  font-size: 28px;\n  font-weight: 800;\n  line-height: 0.9;\n  color: var(--volt);\n}\n.session-card__month {\n  margin-top: 2px;\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n  color: #c6d2cb;\n}\n.session-card__main {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  min-width: 0;\n}\n.session-card__title {\n  font-family: var(--font-display);\n  font-size: 24px;\n  font-weight: 700;\n  line-height: 1.05;\n  color: var(--text);\n}\n.session-card__title:hover {\n  color: var(--brand);\n}\n.session-card__objective {\n  color: var(--text-2);\n  font-size: var(--fs-sm);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.session-card__meta {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px 14px;\n  margin-top: 4px;\n  color: var(--muted);\n  font-size: var(--fs-xs);\n  font-weight: 500;\n}\n.session-card__meta span {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n}\n.session-card__actions {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.menu-sheet {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  margin: calc(var(--space-2) * -1);\n}\n.menu-sheet__item {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-height: 48px;\n  padding: 0 12px;\n  border: 0;\n  border-radius: var(--radius-sm);\n  background: transparent;\n  color: var(--text);\n  font-size: var(--fs-sm);\n  font-weight: 600;\n  text-align: left;\n}\n.menu-sheet__item:hover {\n  background: var(--surface-2);\n}\n.menu-sheet__item--danger {\n  color: var(--danger);\n}\n.menu-sheet__item--danger:hover {\n  background: var(--danger-tint);\n}\n.confirm-body {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  color: var(--text-2);\n  line-height: 1.55;\n}\n.sheet-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n@media (max-width: 960px) {\n  .week__grid {\n    grid-template-columns: 1fr;\n  }\n  .week-day {\n    min-height: 0;\n    flex-direction: row;\n    align-items: center;\n    flex-wrap: wrap;\n    padding: 10px 12px;\n  }\n  .week-day__head {\n    flex-direction: column;\n    align-items: center;\n    gap: 2px;\n    width: 44px;\n    padding: 0 6px 0 0;\n    border-bottom: 0;\n    border-right: 1px solid var(--line);\n  }\n  .week-day__num {\n    font-size: 22px;\n  }\n  .week-day__sessions {\n    flex: 1;\n    min-width: 0;\n  }\n  .week-day__add {\n    width: 100%;\n  }\n  .week__bar {\n    flex-wrap: wrap;\n  }\n  .week__label {\n    order: -1;\n    width: 100%;\n    font-size: 22px;\n  }\n  .week__summary {\n    margin-left: auto;\n  }\n}\n@media (max-width: 720px) {\n  .page-head__actions .segmented {\n    flex: none;\n  }\n  .page-head__actions .btn--primary {\n    flex: 1 1 160px;\n  }\n  .session-card {\n    grid-template-columns: auto minmax(0, 1fr);\n    gap: 12px;\n    padding: 14px;\n  }\n  .session-card__date {\n    width: 48px;\n    height: 52px;\n  }\n  .session-card__day {\n    font-size: 23px;\n  }\n  .session-card__title {\n    font-size: 21px;\n  }\n  .session-card__objective {\n    white-space: normal;\n    display: -webkit-box;\n    -webkit-line-clamp: 2;\n    -webkit-box-orient: vertical;\n    overflow: hidden;\n    font-size: var(--fs-xs);\n  }\n  .session-card__actions {\n    grid-column: 2;\n    justify-content: flex-start;\n  }\n  .session-card__actions .btn--outline {\n    display: none;\n  }\n  .session-card__actions {\n    position: absolute;\n    top: 10px;\n    right: 8px;\n  }\n  .session-card {\n    position: relative;\n  }\n  .sheet-actions {\n    flex-direction: column-reverse;\n  }\n  .sheet-actions .btn {\n    width: 100%;\n  }\n}\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SesionesComponent, { className: "SesionesComponent", filePath: "projects/trainlab/src/app/features/sesiones/sesiones.component.ts", lineNumber: 27 });
})();
export {
  SesionesComponent
};

import {
  matchAttendance,
  matchResult,
  matchSummary
} from "./chunk-QDSNAWYY.js";
import {
  formatSessionDate
} from "./chunk-JUYOA4FZ.js";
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
  __spreadValues,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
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
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3
} from "./chunk-3NWPBVNG.js";

// projects/trainlab/src/app/features/partidos/partidos.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function PartidosComponent_Conditional_34_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 45)(1, "div", 46)(2, "strong", 11);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "small");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 47)(7, "strong", 48);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 49);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 50)(12, "button", 51);
    \u0275\u0275listener("click", function PartidosComponent_Conditional_34_For_6_Template_button_click_12_listener() {
      const match_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openEdit(match_r2));
    });
    \u0275\u0275element(13, "tl-icon", 52);
    \u0275\u0275text(14, " Editar ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "button", 53);
    \u0275\u0275listener("click", function PartidosComponent_Conditional_34_For_6_Template_button_click_15_listener() {
      const match_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.askDelete(match_r2));
    });
    \u0275\u0275element(16, "tl-icon", 44);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const match_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.date(match_r2.date).day);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.date(match_r2.date).month);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(match_r2.rival);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3(" ", match_r2.competition, " \xB7 ", match_r2.venue === "home" ? "Local" : "Visitante", " \xB7 ", ctx_r2.date(match_r2.date).weekday, " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 15);
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", "Eliminar partido contra " + match_r2.rival);
    \u0275\u0275advance();
    \u0275\u0275property("size", 16);
  }
}
function PartidosComponent_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section")(1, "div", 12)(2, "h2", 13);
    \u0275\u0275text(3, "Pr\xF3ximos partidos");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 15);
    \u0275\u0275repeaterCreate(5, PartidosComponent_Conditional_34_For_6_Template, 17, 9, "article", 45, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275repeater(ctx_r2.upcoming());
  }
}
function PartidosComponent_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 14)(1, "div", 54);
    \u0275\u0275element(2, "tl-icon", 55);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 56);
    \u0275\u0275text(4, "Todav\xEDa no hay partidos jugados");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 57);
    \u0275\u0275text(6, " Registra los partidos y sus resultados para ver la forma del equipo, los goles y la asistencia. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 7);
    \u0275\u0275listener("click", function PartidosComponent_Conditional_39_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.openNew());
    });
    \u0275\u0275text(8, " A\xF1adir primer partido ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 24);
  }
}
function PartidosComponent_Conditional_40_For_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 59);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const match_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(match_r6.notes);
  }
}
function PartidosComponent_Conditional_40_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 58)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 47)(4, "strong", 48);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 49);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(8, PartidosComponent_Conditional_40_For_2_Conditional_8_Template, 2, 1, "p", 59);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 60)(10, "strong");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13, "\u2013");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "strong");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 50)(17, "button", 51);
    \u0275\u0275listener("click", function PartidosComponent_Conditional_40_For_2_Template_button_click_17_listener() {
      const match_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openEdit(match_r6));
    });
    \u0275\u0275element(18, "tl-icon", 52);
    \u0275\u0275text(19, " Editar ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "button", 53);
    \u0275\u0275listener("click", function PartidosComponent_Conditional_40_For_2_Template_button_click_20_listener() {
      const match_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.askDelete(match_r6));
    });
    \u0275\u0275element(21, "tl-icon", 44);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const match_r6 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classMap("result-badge " + ctx_r2.resultClass(match_r6));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.result(match_r6));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(match_r6.rival);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3(" ", ctx_r2.date(match_r6.date).full, " \xB7 ", match_r6.competition, " \xB7 ", match_r6.venue === "home" ? "Local" : "Visitante", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(match_r6.notes ? 8 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(match_r6.goalsFor);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(match_r6.goalsAgainst);
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 15);
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", "Eliminar partido contra " + match_r6.rival);
    \u0275\u0275advance();
    \u0275\u0275property("size", 16);
  }
}
function PartidosComponent_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275repeaterCreate(1, PartidosComponent_Conditional_40_For_2_Template, 22, 13, "article", 58, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.played());
  }
}
function PartidosComponent_Conditional_70_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 33)(1, "div", 19)(2, "label", 61);
    \u0275\u0275text(3, "Goles a favor");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 62);
    \u0275\u0275listener("input", function PartidosComponent_Conditional_70_Template_input_input_4_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.formGoalsFor.set($event.target.value));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 19)(6, "label", 63);
    \u0275\u0275text(7, "Goles en contra");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "input", 64);
    \u0275\u0275listener("input", function PartidosComponent_Conditional_70_Template_input_input_8_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.formGoalsAgainst.set($event.target.value));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275property("value", ctx_r2.formGoalsFor());
    \u0275\u0275advance(4);
    \u0275\u0275property("value", ctx_r2.formGoalsAgainst());
  }
}
function PartidosComponent_Conditional_75_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 68)(1, "span", 69);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 70);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 71);
    \u0275\u0275listener("click", function PartidosComponent_Conditional_75_For_5_Template_button_click_5_listener() {
      const player_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.toggleAttendance(player_r9.id, true));
    });
    \u0275\u0275element(6, "tl-icon", 40);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 72);
    \u0275\u0275listener("click", function PartidosComponent_Conditional_75_For_5_Template_button_click_7_listener() {
      const player_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.toggleAttendance(player_r9.id, false));
    });
    \u0275\u0275element(8, "tl-icon", 73);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const player_r9 = ctx.$implicit;
    const status_r10 = \u0275\u0275nextContext(2).attendanceOf(player_r9.id);
    \u0275\u0275classProp("att-row--present", status_r10 === "present")("att-row--absent", status_r10 === "absent");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(player_r9.number ?? "\u2013");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(player_r9.name);
    \u0275\u0275advance();
    \u0275\u0275classProp("is-active", status_r10 === "present");
    \u0275\u0275attribute("aria-label", "Marcar presente a " + player_r9.name);
    \u0275\u0275advance();
    \u0275\u0275property("size", 14);
    \u0275\u0275advance();
    \u0275\u0275classProp("is-active", status_r10 === "absent");
    \u0275\u0275attribute("aria-label", "Marcar ausente a " + player_r9.name);
    \u0275\u0275advance();
    \u0275\u0275property("size", 14);
  }
}
function PartidosComponent_Conditional_75_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19)(1, "p", 65);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 66);
    \u0275\u0275repeaterCreate(4, PartidosComponent_Conditional_75_For_5_Template, 9, 14, "div", 67, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" Asistencia \xB7 ", ctx_r2.presentCount(), "/", ctx_r2.store.activePlayers().length, " presentes ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.store.activePlayers());
  }
}
function PartidosComponent_Conditional_76_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.formError());
  }
}
var PartidosComponent = class _PartidosComponent {
  store = inject(WorkspaceStore);
  toast = inject(ToastService);
  summary = computed(
    () => matchSummary(this.store.matches()),
    ...ngDevMode ? [{ debugName: "summary" }] : (
      /* istanbul ignore next */
      []
    )
  );
  attendance = computed(
    () => matchAttendance(this.store.matches()),
    ...ngDevMode ? [{ debugName: "attendance" }] : (
      /* istanbul ignore next */
      []
    )
  );
  upcoming = computed(
    () => this.store.matches().filter((match) => !match.played).sort((a, b) => a.date.localeCompare(b.date)),
    ...ngDevMode ? [{ debugName: "upcoming" }] : (
      /* istanbul ignore next */
      []
    )
  );
  played = computed(
    () => this.store.matches().filter((match) => match.played),
    ...ngDevMode ? [{ debugName: "played" }] : (
      /* istanbul ignore next */
      []
    )
  );
  sheetOpen = signal(
    false,
    ...ngDevMode ? [{ debugName: "sheetOpen" }] : (
      /* istanbul ignore next */
      []
    )
  );
  editingId = signal(
    null,
    ...ngDevMode ? [{ debugName: "editingId" }] : (
      /* istanbul ignore next */
      []
    )
  );
  formRival = signal(
    "",
    ...ngDevMode ? [{ debugName: "formRival" }] : (
      /* istanbul ignore next */
      []
    )
  );
  formDate = signal(
    todayIso(),
    ...ngDevMode ? [{ debugName: "formDate" }] : (
      /* istanbul ignore next */
      []
    )
  );
  formCompetition = signal(
    "Liga",
    ...ngDevMode ? [{ debugName: "formCompetition" }] : (
      /* istanbul ignore next */
      []
    )
  );
  formVenue = signal(
    "home",
    ...ngDevMode ? [{ debugName: "formVenue" }] : (
      /* istanbul ignore next */
      []
    )
  );
  formPlayed = signal(
    false,
    ...ngDevMode ? [{ debugName: "formPlayed" }] : (
      /* istanbul ignore next */
      []
    )
  );
  formGoalsFor = signal(
    "0",
    ...ngDevMode ? [{ debugName: "formGoalsFor" }] : (
      /* istanbul ignore next */
      []
    )
  );
  formGoalsAgainst = signal(
    "0",
    ...ngDevMode ? [{ debugName: "formGoalsAgainst" }] : (
      /* istanbul ignore next */
      []
    )
  );
  formNotes = signal(
    "",
    ...ngDevMode ? [{ debugName: "formNotes" }] : (
      /* istanbul ignore next */
      []
    )
  );
  formAttendance = signal(
    {},
    ...ngDevMode ? [{ debugName: "formAttendance" }] : (
      /* istanbul ignore next */
      []
    )
  );
  submitted = signal(
    false,
    ...ngDevMode ? [{ debugName: "submitted" }] : (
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
  formError = computed(
    () => {
      if (!this.submitted())
        return "";
      if (this.formRival().trim().length < 2)
        return "Escribe el nombre del rival.";
      if (!this.formDate())
        return "Indica la fecha del partido.";
      if (this.formPlayed()) {
        const gf = Number(this.formGoalsFor());
        const ga = Number(this.formGoalsAgainst());
        if (!Number.isInteger(gf) || gf < 0 || gf > 30)
          return "Los goles a favor deben ser un n\xFAmero v\xE1lido.";
        if (!Number.isInteger(ga) || ga < 0 || ga > 30)
          return "Los goles en contra deben ser un n\xFAmero v\xE1lido.";
      }
      return "";
    },
    ...ngDevMode ? [{ debugName: "formError" }] : (
      /* istanbul ignore next */
      []
    )
  );
  date(iso) {
    return formatSessionDate(iso);
  }
  result(match) {
    const r = matchResult(match);
    return r === "W" ? "Victoria" : r === "D" ? "Empate" : r === "L" ? "Derrota" : "Programado";
  }
  resultClass(match) {
    const r = matchResult(match);
    return r ? `result--${r.toLowerCase()}` : "result--pending";
  }
  openNew() {
    this.editingId.set(null);
    this.formRival.set("");
    this.formDate.set(todayIso());
    this.formCompetition.set("Liga");
    this.formVenue.set("home");
    this.formPlayed.set(false);
    this.formGoalsFor.set("0");
    this.formGoalsAgainst.set("0");
    this.formNotes.set("");
    this.formAttendance.set({});
    this.submitted.set(false);
    this.sheetOpen.set(true);
  }
  openEdit(match) {
    this.editingId.set(match.id);
    this.formRival.set(match.rival);
    this.formDate.set(match.date);
    this.formCompetition.set(match.competition);
    this.formVenue.set(match.venue);
    this.formPlayed.set(match.played);
    this.formGoalsFor.set(String(match.goalsFor));
    this.formGoalsAgainst.set(String(match.goalsAgainst));
    this.formNotes.set(match.notes);
    this.formAttendance.set(__spreadValues({}, match.attendance ?? {}));
    this.submitted.set(false);
    this.sheetOpen.set(true);
  }
  closeSheet() {
    this.sheetOpen.set(false);
  }
  toggleAttendance(playerId, present) {
    this.formAttendance.update((attendance) => {
      const next = __spreadValues({}, attendance);
      if (next[playerId] === present)
        delete next[playerId];
      else
        next[playerId] = present;
      return next;
    });
  }
  attendanceOf(playerId) {
    const value = this.formAttendance()[playerId];
    return value === void 0 ? "unset" : value ? "present" : "absent";
  }
  presentCount() {
    return Object.values(this.formAttendance()).filter((value) => value).length;
  }
  save(event) {
    event.preventDefault();
    this.submitted.set(true);
    if (this.formError())
      return;
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const existing = this.editingId() ? this.store.matches().find((m) => m.id === this.editingId()) : null;
    const played = this.formPlayed();
    const match = {
      id: existing?.id ?? "",
      teamId: this.store.team()?.id ?? "",
      date: this.formDate(),
      rival: this.formRival().trim(),
      competition: this.formCompetition().trim() || "Amistoso",
      venue: this.formVenue(),
      goalsFor: played ? Number(this.formGoalsFor()) : 0,
      goalsAgainst: played ? Number(this.formGoalsAgainst()) : 0,
      played,
      notes: this.formNotes().trim(),
      attendance: __spreadValues({}, this.formAttendance()),
      createdAt: existing?.createdAt ?? now,
      updatedAt: now
    };
    if (!match.id) {
      match.id = `partido_${crypto.randomUUID?.().slice(0, 8) ?? Date.now()}`;
    }
    this.store.saveMatch(match);
    this.sheetOpen.set(false);
    this.toast.show(existing ? "Partido actualizado" : "Partido a\xF1adido", "success");
  }
  askDelete(match) {
    this.deleteTarget.set(match);
  }
  confirmDelete() {
    const target = this.deleteTarget();
    if (!target)
      return;
    this.store.deleteMatch(target.id);
    this.deleteTarget.set(null);
    this.toast.show("Partido eliminado");
  }
  static \u0275fac = function PartidosComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PartidosComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PartidosComponent, selectors: [["tl-partidos"]], decls: 96, vars: 29, consts: [[1, "page"], [1, "page-head"], [1, "page-head__main"], [1, "eyebrow"], [1, "page-head__title"], [1, "page-sub"], [1, "page-head__actions"], ["type", "button", 1, "btn", "btn--primary", 3, "click"], ["name", "plus", 3, "size"], ["aria-label", "Resumen de partidos", 1, "match-kpis"], [1, "kpi", "card"], [1, "tabular"], [1, "section-head"], [1, "section-head__title"], [1, "empty"], [1, "match-list"], ["eyebrow", "Calendario y resultado", 3, "closed", "open", "title", "wide"], ["novalidate", "", 1, "match-form", 3, "submit"], [1, "match-form__row"], [1, "field"], ["for", "match-rival", 1, "field__label"], ["id", "match-rival", "placeholder", "Nombre del rival", 1, "input", 3, "input", "value"], ["for", "match-date", 1, "field__label"], ["id", "match-date", "type", "date", 1, "input", 3, "input", "value"], [1, "match-form__row", "match-form__row--three"], ["for", "match-competition", 1, "field__label"], ["id", "match-competition", "placeholder", "Liga, Copa, Amistoso\u2026", 1, "input", 3, "input", "value"], ["for", "match-venue", 1, "field__label"], ["id", "match-venue", 1, "select", 3, "change", "value"], ["value", "home", 3, "selected"], ["value", "away", 3, "selected"], [1, "check-row", "check-row--compact"], ["type", "checkbox", 3, "change", "checked"], [1, "score-row"], ["for", "match-notes", 1, "field__label"], ["id", "match-notes", "rows", "2", "placeholder", "An\xE1lisis, incidencias, jugadas clave\u2026", 1, "textarea", 3, "input", "value"], ["role", "alert", 1, "field__error"], [1, "sheet-actions"], ["type", "button", 1, "btn", "btn--outline", 3, "click"], ["type", "submit", 1, "btn", "btn--primary"], ["name", "check", 3, "size"], ["title", "\xBFEliminar partido?", "eyebrow", "Esta acci\xF3n no se puede deshacer", 3, "closed", "open"], [1, "confirm-body"], ["type", "button", 1, "btn", "btn--danger-solid", 3, "click"], ["name", "trash", 3, "size"], [1, "match-card", "card", "match-card--upcoming"], [1, "match-card__date"], [1, "match-card__main"], [1, "match-card__rival"], [1, "match-card__meta"], [1, "match-card__actions"], ["type", "button", 1, "btn", "btn--outline", "btn--sm", 3, "click"], ["name", "edit", 3, "size"], ["type", "button", 1, "btn", "btn--ghost", "btn--icon", "btn--sm", "match-card__delete", 3, "click"], [1, "empty__icon"], ["name", "target", 3, "size"], [1, "empty__title"], [1, "empty__text"], [1, "match-card", "card"], [1, "match-card__notes"], [1, "match-card__score", "tabular"], ["for", "match-gf", 1, "field__label"], ["id", "match-gf", "type", "number", "min", "0", "max", "30", 1, "input", "tabular", 3, "input", "value"], ["for", "match-ga", 1, "field__label"], ["id", "match-ga", "type", "number", "min", "0", "max", "30", 1, "input", "tabular", 3, "input", "value"], [1, "field__label"], [1, "att-grid"], [1, "att-row", 3, "att-row--present", "att-row--absent"], [1, "att-row"], [1, "att-row__num", "tabular"], [1, "att-row__name"], ["type", "button", 1, "att-btn", 3, "click"], ["type", "button", 1, "att-btn", "att-btn--absent", 3, "click"], ["name", "close", 3, "size"]], template: function PartidosComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "div", 2)(3, "p", 3);
      \u0275\u0275text(4, "Competici\xF3n");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "h1", 4);
      \u0275\u0275text(6, "Partidos");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p", 5);
      \u0275\u0275text(8, "Resultados, pr\xF3ximos encuentros y asistencia del equipo.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div", 6)(10, "button", 7);
      \u0275\u0275listener("click", function PartidosComponent_Template_button_click_10_listener() {
        return ctx.openNew();
      });
      \u0275\u0275element(11, "tl-icon", 8);
      \u0275\u0275text(12, " Nuevo partido ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(13, "section", 9)(14, "div", 10)(15, "p", 3);
      \u0275\u0275text(16, "Jugados");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "strong", 11);
      \u0275\u0275text(18);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(19, "div", 10)(20, "p", 3);
      \u0275\u0275text(21, "Balance");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "strong", 11);
      \u0275\u0275text(23);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(24, "div", 10)(25, "p", 3);
      \u0275\u0275text(26, "Goles");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "strong", 11);
      \u0275\u0275text(28);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(29, "div", 10)(30, "p", 3);
      \u0275\u0275text(31, "Asistencia");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "strong", 11);
      \u0275\u0275text(33);
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(34, PartidosComponent_Conditional_34_Template, 7, 0, "section");
      \u0275\u0275elementStart(35, "section")(36, "div", 12)(37, "h2", 13);
      \u0275\u0275text(38, "Resultados");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(39, PartidosComponent_Conditional_39_Template, 9, 1, "div", 14)(40, PartidosComponent_Conditional_40_Template, 3, 0, "div", 15);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(41, "tl-sheet", 16);
      \u0275\u0275listener("closed", function PartidosComponent_Template_tl_sheet_closed_41_listener() {
        return ctx.closeSheet();
      });
      \u0275\u0275elementStart(42, "form", 17);
      \u0275\u0275listener("submit", function PartidosComponent_Template_form_submit_42_listener($event) {
        return ctx.save($event);
      });
      \u0275\u0275elementStart(43, "div", 18)(44, "div", 19)(45, "label", 20);
      \u0275\u0275text(46, "Rival *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(47, "input", 21);
      \u0275\u0275listener("input", function PartidosComponent_Template_input_input_47_listener($event) {
        return ctx.formRival.set($event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(48, "div", 19)(49, "label", 22);
      \u0275\u0275text(50, "Fecha *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(51, "input", 23);
      \u0275\u0275listener("input", function PartidosComponent_Template_input_input_51_listener($event) {
        return ctx.formDate.set($event.target.value);
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(52, "div", 24)(53, "div", 19)(54, "label", 25);
      \u0275\u0275text(55, "Competici\xF3n");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(56, "input", 26);
      \u0275\u0275listener("input", function PartidosComponent_Template_input_input_56_listener($event) {
        return ctx.formCompetition.set($event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(57, "div", 19)(58, "label", 27);
      \u0275\u0275text(59, "Condici\xF3n");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(60, "select", 28);
      \u0275\u0275listener("change", function PartidosComponent_Template_select_change_60_listener($event) {
        return ctx.formVenue.set($event.target.value);
      });
      \u0275\u0275elementStart(61, "option", 29);
      \u0275\u0275text(62, "Local");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(63, "option", 30);
      \u0275\u0275text(64, "Visitante");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(65, "label", 31)(66, "input", 32);
      \u0275\u0275listener("change", function PartidosComponent_Template_input_change_66_listener($event) {
        return ctx.formPlayed.set($event.target.checked);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(67, "span")(68, "strong");
      \u0275\u0275text(69, "Jugado");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275conditionalCreate(70, PartidosComponent_Conditional_70_Template, 9, 2, "div", 33);
      \u0275\u0275elementStart(71, "div", 19)(72, "label", 34);
      \u0275\u0275text(73, "Notas del partido");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(74, "textarea", 35);
      \u0275\u0275listener("input", function PartidosComponent_Template_textarea_input_74_listener($event) {
        return ctx.formNotes.set($event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(75, PartidosComponent_Conditional_75_Template, 6, 2, "div", 19);
      \u0275\u0275conditionalCreate(76, PartidosComponent_Conditional_76_Template, 2, 1, "p", 36);
      \u0275\u0275elementStart(77, "div", 37)(78, "button", 38);
      \u0275\u0275listener("click", function PartidosComponent_Template_button_click_78_listener() {
        return ctx.closeSheet();
      });
      \u0275\u0275text(79, "Cancelar");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(80, "button", 39);
      \u0275\u0275element(81, "tl-icon", 40);
      \u0275\u0275text(82);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(83, "tl-sheet", 41);
      \u0275\u0275listener("closed", function PartidosComponent_Template_tl_sheet_closed_83_listener() {
        return ctx.deleteTarget.set(null);
      });
      \u0275\u0275elementStart(84, "div", 42)(85, "p");
      \u0275\u0275text(86, " Se eliminar\xE1 el partido contra ");
      \u0275\u0275elementStart(87, "strong");
      \u0275\u0275text(88);
      \u0275\u0275elementEnd();
      \u0275\u0275text(89, " y sus datos de asistencia. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(90, "div", 37)(91, "button", 38);
      \u0275\u0275listener("click", function PartidosComponent_Template_button_click_91_listener() {
        return ctx.deleteTarget.set(null);
      });
      \u0275\u0275text(92, " Cancelar ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(93, "button", 43);
      \u0275\u0275listener("click", function PartidosComponent_Template_button_click_93_listener() {
        return ctx.confirmDelete();
      });
      \u0275\u0275element(94, "tl-icon", 44);
      \u0275\u0275text(95, " Eliminar ");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(11);
      \u0275\u0275property("size", 18);
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(ctx.summary().played);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate3("", ctx.summary().wins, "V \xB7 ", ctx.summary().draws, "E \xB7 ", ctx.summary().losses, "D");
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate2("", ctx.summary().goalsFor, " : ", ctx.summary().goalsAgainst);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.attendance().rate === null ? "\u2014" : ctx.attendance().rate + "%");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.upcoming().length > 0 ? 34 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275conditional(ctx.played().length === 0 ? 39 : 40);
      \u0275\u0275advance(2);
      \u0275\u0275property("open", ctx.sheetOpen())("title", ctx.editingId() ? "Editar partido" : "Nuevo partido")("wide", true);
      \u0275\u0275advance(6);
      \u0275\u0275property("value", ctx.formRival());
      \u0275\u0275advance(4);
      \u0275\u0275property("value", ctx.formDate());
      \u0275\u0275advance(5);
      \u0275\u0275property("value", ctx.formCompetition());
      \u0275\u0275advance(4);
      \u0275\u0275property("value", ctx.formVenue());
      \u0275\u0275advance();
      \u0275\u0275property("selected", ctx.formVenue() === "home");
      \u0275\u0275advance(2);
      \u0275\u0275property("selected", ctx.formVenue() === "away");
      \u0275\u0275advance(3);
      \u0275\u0275property("checked", ctx.formPlayed());
      \u0275\u0275advance(4);
      \u0275\u0275conditional(ctx.formPlayed() ? 70 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275property("value", ctx.formNotes());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.store.activePlayers().length > 0 ? 75 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.formError() ? 76 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275property("size", 17);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.editingId() ? "Guardar cambios" : "A\xF1adir partido", " ");
      \u0275\u0275advance();
      \u0275\u0275property("open", !!ctx.deleteTarget());
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.deleteTarget()?.rival);
      \u0275\u0275advance(6);
      \u0275\u0275property("size", 17);
    }
  }, dependencies: [IconComponent, SheetComponent], styles: ["\n.match-kpis[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: var(--%NS%space-3);\n}\n.kpi[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  padding: var(--%NS%space-4);\n}\n.kpi[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 30px;\n  font-weight: 800;\n  line-height: 1;\n}\n.match-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.match-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--%NS%space-4);\n  padding: var(--%NS%space-4);\n}\n.result-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 72px;\n  min-height: 30px;\n  padding: 0 10px;\n  border-radius: var(--%NS%radius-pill);\n  font-size: var(--%NS%fs-xs);\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.03em;\n}\n.result--w[_ngcontent-%COMP%] {\n  background: var(--%NS%brand-tint);\n  color: var(--%NS%brand);\n}\n.result--d[_ngcontent-%COMP%] {\n  background: var(--%NS%warn-tint);\n  color: var(--%NS%warn);\n}\n.result--l[_ngcontent-%COMP%] {\n  background: var(--%NS%danger-tint);\n  color: var(--%NS%danger);\n}\n.result--pending[_ngcontent-%COMP%] {\n  background: var(--%NS%surface-2);\n  color: var(--%NS%text-2);\n}\n.match-card__date[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  width: 52px;\n  height: 56px;\n  flex: none;\n  border-radius: var(--%NS%radius-md);\n  background: var(--%NS%ink);\n  color: var(--%NS%paper);\n}\n.match-card__date[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 25px;\n  font-weight: 800;\n  line-height: 0.9;\n  color: var(--%NS%volt);\n}\n.match-card__date[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n  color: #c6d2cb;\n}\n.match-card__main[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  min-width: 0;\n  flex: 1;\n}\n.match-card__rival[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 24px;\n  font-weight: 700;\n  line-height: 1.05;\n}\n.match-card__meta[_ngcontent-%COMP%], \n.match-card__notes[_ngcontent-%COMP%] {\n  color: var(--%NS%text-2);\n  font-size: var(--%NS%fs-xs);\n}\n.match-card__notes[_ngcontent-%COMP%] {\n  color: var(--%NS%muted);\n}\n.match-card__score[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex: none;\n  padding: 8px 14px;\n  border-radius: var(--%NS%radius-sm);\n  background: var(--%NS%ink);\n  color: var(--%NS%paper);\n  font-family: var(--%NS%font-display);\n  font-size: 28px;\n  font-weight: 800;\n}\n.match-card__score[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--%NS%volt);\n  font-size: 18px;\n}\n.match-card__actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  flex: none;\n}\n.match-card__delete[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%danger);\n  background: var(--%NS%danger-tint);\n}\n.match-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--%NS%space-4);\n}\n.match-form__row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1.3fr 0.7fr;\n  gap: var(--%NS%space-3);\n}\n.match-form__row--three[_ngcontent-%COMP%] {\n  grid-template-columns: 1fr 0.7fr 0.6fr;\n  align-items: end;\n}\n.score-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: var(--%NS%space-3);\n}\n.check-row--compact[_ngcontent-%COMP%] {\n  min-height: 48px;\n  align-items: center;\n}\n.att-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 6px;\n  max-height: 220px;\n  padding-right: 4px;\n  overflow-y: auto;\n}\n.att-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  min-height: 40px;\n  padding: 4px 6px;\n  border: 1px solid var(--%NS%line);\n  border-radius: var(--%NS%radius-sm);\n  background: var(--%NS%paper);\n}\n.att-row--present[_ngcontent-%COMP%] {\n  border-color: var(--%NS%brand-line);\n  background: var(--%NS%brand-tint);\n}\n.att-row--absent[_ngcontent-%COMP%] {\n  border-color: #efc8c2;\n  background: var(--%NS%danger-tint);\n}\n.att-row__num[_ngcontent-%COMP%] {\n  display: inline-grid;\n  place-items: center;\n  width: 24px;\n  height: 24px;\n  flex: none;\n  border-radius: 6px;\n  background: var(--%NS%surface);\n  font-size: 11px;\n  font-weight: 700;\n}\n.att-row__name[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-size: var(--%NS%fs-xs);\n  font-weight: 600;\n}\n.att-btn[_ngcontent-%COMP%] {\n  display: inline-grid;\n  place-items: center;\n  width: 32px;\n  height: 32px;\n  flex: none;\n  border: 1px solid var(--%NS%line-strong);\n  border-radius: 7px;\n  background: var(--%NS%surface);\n  color: var(--%NS%muted);\n}\n.att-btn.is-active[_ngcontent-%COMP%] {\n  border-color: var(--%NS%brand);\n  background: var(--%NS%brand);\n  color: #fff;\n}\n.att-btn--absent.is-active[_ngcontent-%COMP%] {\n  border-color: var(--%NS%danger);\n  background: var(--%NS%danger);\n}\n.sheet-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--%NS%space-2);\n}\n.confirm-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--%NS%space-4);\n  color: var(--%NS%text-2);\n  line-height: 1.55;\n}\n@media (max-width: 820px) {\n  .match-kpis[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .match-card[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n    gap: 10px;\n    padding: 12px;\n  }\n  .match-card__main[_ngcontent-%COMP%] {\n    flex-basis: calc(100% - 70px);\n  }\n  .match-card__score[_ngcontent-%COMP%] {\n    margin-left: auto;\n    order: 3;\n  }\n  .match-card__actions[_ngcontent-%COMP%] {\n    order: 4;\n    margin-left: auto;\n  }\n  .match-form__row[_ngcontent-%COMP%], \n   .match-form__row--three[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .att-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .att-btn[_ngcontent-%COMP%] {\n    width: 40px;\n    height: 40px;\n  }\n  .sheet-actions[_ngcontent-%COMP%] {\n    flex-direction: column-reverse;\n  }\n  .sheet-actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PartidosComponent, [{
    type: Component,
    args: [{ selector: "tl-partidos", standalone: true, imports: [IconComponent, SheetComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="page">
  <header class="page-head">
    <div class="page-head__main">
      <p class="eyebrow">Competici\xF3n</p>
      <h1 class="page-head__title">Partidos</h1>
      <p class="page-sub">Resultados, pr\xF3ximos encuentros y asistencia del equipo.</p>
    </div>
    <div class="page-head__actions">
      <button type="button" class="btn btn--primary" (click)="openNew()">
        <tl-icon name="plus" [size]="18" />
        Nuevo partido
      </button>
    </div>
  </header>

  <section class="match-kpis" aria-label="Resumen de partidos">
    <div class="kpi card">
      <p class="eyebrow">Jugados</p>
      <strong class="tabular">{{ summary().played }}</strong>
    </div>
    <div class="kpi card">
      <p class="eyebrow">Balance</p>
      <strong class="tabular"
        >{{ summary().wins }}V \xB7 {{ summary().draws }}E \xB7 {{ summary().losses }}D</strong
      >
    </div>
    <div class="kpi card">
      <p class="eyebrow">Goles</p>
      <strong class="tabular">{{ summary().goalsFor }} : {{ summary().goalsAgainst }}</strong>
    </div>
    <div class="kpi card">
      <p class="eyebrow">Asistencia</p>
      <strong class="tabular">{{
        attendance().rate === null ? '\u2014' : attendance().rate + '%'
      }}</strong>
    </div>
  </section>

  @if (upcoming().length > 0) {
    <section>
      <div class="section-head">
        <h2 class="section-head__title">Pr\xF3ximos partidos</h2>
      </div>
      <div class="match-list">
        @for (match of upcoming(); track match.id) {
          <article class="match-card card match-card--upcoming">
            <div class="match-card__date">
              <strong class="tabular">{{ date(match.date).day }}</strong>
              <small>{{ date(match.date).month }}</small>
            </div>
            <div class="match-card__main">
              <strong class="match-card__rival">{{ match.rival }}</strong>
              <p class="match-card__meta">
                {{ match.competition }} \xB7 {{ match.venue === 'home' ? 'Local' : 'Visitante' }} \xB7
                {{ date(match.date).weekday }}
              </p>
            </div>
            <div class="match-card__actions">
              <button type="button" class="btn btn--outline btn--sm" (click)="openEdit(match)">
                <tl-icon name="edit" [size]="15" />
                Editar
              </button>
              <button
                type="button"
                class="btn btn--ghost btn--icon btn--sm match-card__delete"
                (click)="askDelete(match)"
                [attr.aria-label]="'Eliminar partido contra ' + match.rival"
              >
                <tl-icon name="trash" [size]="16" />
              </button>
            </div>
          </article>
        }
      </div>
    </section>
  }

  <section>
    <div class="section-head">
      <h2 class="section-head__title">Resultados</h2>
    </div>
    @if (played().length === 0) {
      <div class="empty">
        <div class="empty__icon"><tl-icon name="target" [size]="24" /></div>
        <h2 class="empty__title">Todav\xEDa no hay partidos jugados</h2>
        <p class="empty__text">
          Registra los partidos y sus resultados para ver la forma del equipo, los goles y la
          asistencia.
        </p>
        <button type="button" class="btn btn--primary" (click)="openNew()">
          A\xF1adir primer partido
        </button>
      </div>
    } @else {
      <div class="match-list">
        @for (match of played(); track match.id) {
          <article class="match-card card">
            <span [class]="'result-badge ' + resultClass(match)">{{ result(match) }}</span>
            <div class="match-card__main">
              <strong class="match-card__rival">{{ match.rival }}</strong>
              <p class="match-card__meta">
                {{ date(match.date).full }} \xB7 {{ match.competition }} \xB7
                {{ match.venue === 'home' ? 'Local' : 'Visitante' }}
              </p>
              @if (match.notes) {
                <p class="match-card__notes">{{ match.notes }}</p>
              }
            </div>
            <div class="match-card__score tabular">
              <strong>{{ match.goalsFor }}</strong>
              <span>\u2013</span>
              <strong>{{ match.goalsAgainst }}</strong>
            </div>
            <div class="match-card__actions">
              <button type="button" class="btn btn--outline btn--sm" (click)="openEdit(match)">
                <tl-icon name="edit" [size]="15" />
                Editar
              </button>
              <button
                type="button"
                class="btn btn--ghost btn--icon btn--sm match-card__delete"
                (click)="askDelete(match)"
                [attr.aria-label]="'Eliminar partido contra ' + match.rival"
              >
                <tl-icon name="trash" [size]="16" />
              </button>
            </div>
          </article>
        }
      </div>
    }
  </section>
</div>

<tl-sheet
  [open]="sheetOpen()"
  [title]="editingId() ? 'Editar partido' : 'Nuevo partido'"
  eyebrow="Calendario y resultado"
  [wide]="true"
  (closed)="closeSheet()"
>
  <form class="match-form" (submit)="save($event)" novalidate>
    <div class="match-form__row">
      <div class="field">
        <label class="field__label" for="match-rival">Rival *</label>
        <input
          id="match-rival"
          class="input"
          placeholder="Nombre del rival"
          [value]="formRival()"
          (input)="formRival.set($any($event.target).value)"
        />
      </div>
      <div class="field">
        <label class="field__label" for="match-date">Fecha *</label>
        <input
          id="match-date"
          class="input"
          type="date"
          [value]="formDate()"
          (input)="formDate.set($any($event.target).value)"
        />
      </div>
    </div>

    <div class="match-form__row match-form__row--three">
      <div class="field">
        <label class="field__label" for="match-competition">Competici\xF3n</label>
        <input
          id="match-competition"
          class="input"
          placeholder="Liga, Copa, Amistoso\u2026"
          [value]="formCompetition()"
          (input)="formCompetition.set($any($event.target).value)"
        />
      </div>
      <div class="field">
        <label class="field__label" for="match-venue">Condici\xF3n</label>
        <select
          id="match-venue"
          class="select"
          [value]="formVenue()"
          (change)="formVenue.set($any($event.target).value)"
        >
          <option value="home" [selected]="formVenue() === 'home'">Local</option>
          <option value="away" [selected]="formVenue() === 'away'">Visitante</option>
        </select>
      </div>
      <label class="check-row check-row--compact">
        <input
          type="checkbox"
          [checked]="formPlayed()"
          (change)="formPlayed.set($any($event.target).checked)"
        />
        <span><strong>Jugado</strong></span>
      </label>
    </div>

    @if (formPlayed()) {
      <div class="score-row">
        <div class="field">
          <label class="field__label" for="match-gf">Goles a favor</label>
          <input
            id="match-gf"
            class="input tabular"
            type="number"
            min="0"
            max="30"
            [value]="formGoalsFor()"
            (input)="formGoalsFor.set($any($event.target).value)"
          />
        </div>
        <div class="field">
          <label class="field__label" for="match-ga">Goles en contra</label>
          <input
            id="match-ga"
            class="input tabular"
            type="number"
            min="0"
            max="30"
            [value]="formGoalsAgainst()"
            (input)="formGoalsAgainst.set($any($event.target).value)"
          />
        </div>
      </div>
    }

    <div class="field">
      <label class="field__label" for="match-notes">Notas del partido</label>
      <textarea
        id="match-notes"
        class="textarea"
        rows="2"
        placeholder="An\xE1lisis, incidencias, jugadas clave\u2026"
        [value]="formNotes()"
        (input)="formNotes.set($any($event.target).value)"
      ></textarea>
    </div>

    @if (store.activePlayers().length > 0) {
      <div class="field">
        <p class="field__label">
          Asistencia \xB7 {{ presentCount() }}/{{ store.activePlayers().length }} presentes
        </p>
        <div class="att-grid">
          @for (player of store.activePlayers(); track player.id) {
            @let status = attendanceOf(player.id);
            <div
              class="att-row"
              [class.att-row--present]="status === 'present'"
              [class.att-row--absent]="status === 'absent'"
            >
              <span class="att-row__num tabular">{{ player.number ?? '\u2013' }}</span>
              <span class="att-row__name">{{ player.name }}</span>
              <button
                type="button"
                class="att-btn"
                [class.is-active]="status === 'present'"
                (click)="toggleAttendance(player.id, true)"
                [attr.aria-label]="'Marcar presente a ' + player.name"
              >
                <tl-icon name="check" [size]="14" />
              </button>
              <button
                type="button"
                class="att-btn att-btn--absent"
                [class.is-active]="status === 'absent'"
                (click)="toggleAttendance(player.id, false)"
                [attr.aria-label]="'Marcar ausente a ' + player.name"
              >
                <tl-icon name="close" [size]="14" />
              </button>
            </div>
          }
        </div>
      </div>
    }

    @if (formError()) {
      <p class="field__error" role="alert">{{ formError() }}</p>
    }

    <div class="sheet-actions">
      <button type="button" class="btn btn--outline" (click)="closeSheet()">Cancelar</button>
      <button type="submit" class="btn btn--primary">
        <tl-icon name="check" [size]="17" />
        {{ editingId() ? 'Guardar cambios' : 'A\xF1adir partido' }}
      </button>
    </div>
  </form>
</tl-sheet>

<tl-sheet
  [open]="!!deleteTarget()"
  title="\xBFEliminar partido?"
  eyebrow="Esta acci\xF3n no se puede deshacer"
  (closed)="deleteTarget.set(null)"
>
  <div class="confirm-body">
    <p>
      Se eliminar\xE1 el partido contra <strong>{{ deleteTarget()?.rival }}</strong> y sus datos de
      asistencia.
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
`, styles: ["/* projects/trainlab/src/app/features/partidos/partidos.component.scss */\n.match-kpis {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.kpi {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  padding: var(--space-4);\n}\n.kpi strong {\n  font-family: var(--font-display);\n  font-size: 30px;\n  font-weight: 800;\n  line-height: 1;\n}\n.match-list {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.match-card {\n  display: flex;\n  align-items: center;\n  gap: var(--space-4);\n  padding: var(--space-4);\n}\n.result-badge {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 72px;\n  min-height: 30px;\n  padding: 0 10px;\n  border-radius: var(--radius-pill);\n  font-size: var(--fs-xs);\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.03em;\n}\n.result--w {\n  background: var(--brand-tint);\n  color: var(--brand);\n}\n.result--d {\n  background: var(--warn-tint);\n  color: var(--warn);\n}\n.result--l {\n  background: var(--danger-tint);\n  color: var(--danger);\n}\n.result--pending {\n  background: var(--surface-2);\n  color: var(--text-2);\n}\n.match-card__date {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  width: 52px;\n  height: 56px;\n  flex: none;\n  border-radius: var(--radius-md);\n  background: var(--ink);\n  color: var(--paper);\n}\n.match-card__date strong {\n  font-family: var(--font-display);\n  font-size: 25px;\n  font-weight: 800;\n  line-height: 0.9;\n  color: var(--volt);\n}\n.match-card__date small {\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n  color: #c6d2cb;\n}\n.match-card__main {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  min-width: 0;\n  flex: 1;\n}\n.match-card__rival {\n  font-family: var(--font-display);\n  font-size: 24px;\n  font-weight: 700;\n  line-height: 1.05;\n}\n.match-card__meta,\n.match-card__notes {\n  color: var(--text-2);\n  font-size: var(--fs-xs);\n}\n.match-card__notes {\n  color: var(--muted);\n}\n.match-card__score {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex: none;\n  padding: 8px 14px;\n  border-radius: var(--radius-sm);\n  background: var(--ink);\n  color: var(--paper);\n  font-family: var(--font-display);\n  font-size: 28px;\n  font-weight: 800;\n}\n.match-card__score span {\n  color: var(--volt);\n  font-size: 18px;\n}\n.match-card__actions {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  flex: none;\n}\n.match-card__delete:hover {\n  color: var(--danger);\n  background: var(--danger-tint);\n}\n.match-form {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.match-form__row {\n  display: grid;\n  grid-template-columns: 1.3fr 0.7fr;\n  gap: var(--space-3);\n}\n.match-form__row--three {\n  grid-template-columns: 1fr 0.7fr 0.6fr;\n  align-items: end;\n}\n.score-row {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: var(--space-3);\n}\n.check-row--compact {\n  min-height: 48px;\n  align-items: center;\n}\n.att-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 6px;\n  max-height: 220px;\n  padding-right: 4px;\n  overflow-y: auto;\n}\n.att-row {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  min-height: 40px;\n  padding: 4px 6px;\n  border: 1px solid var(--line);\n  border-radius: var(--radius-sm);\n  background: var(--paper);\n}\n.att-row--present {\n  border-color: var(--brand-line);\n  background: var(--brand-tint);\n}\n.att-row--absent {\n  border-color: #efc8c2;\n  background: var(--danger-tint);\n}\n.att-row__num {\n  display: inline-grid;\n  place-items: center;\n  width: 24px;\n  height: 24px;\n  flex: none;\n  border-radius: 6px;\n  background: var(--surface);\n  font-size: 11px;\n  font-weight: 700;\n}\n.att-row__name {\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-size: var(--fs-xs);\n  font-weight: 600;\n}\n.att-btn {\n  display: inline-grid;\n  place-items: center;\n  width: 32px;\n  height: 32px;\n  flex: none;\n  border: 1px solid var(--line-strong);\n  border-radius: 7px;\n  background: var(--surface);\n  color: var(--muted);\n}\n.att-btn.is-active {\n  border-color: var(--brand);\n  background: var(--brand);\n  color: #fff;\n}\n.att-btn--absent.is-active {\n  border-color: var(--danger);\n  background: var(--danger);\n}\n.sheet-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n.confirm-body {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  color: var(--text-2);\n  line-height: 1.55;\n}\n@media (max-width: 820px) {\n  .match-kpis {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .match-card {\n    flex-wrap: wrap;\n    gap: 10px;\n    padding: 12px;\n  }\n  .match-card__main {\n    flex-basis: calc(100% - 70px);\n  }\n  .match-card__score {\n    margin-left: auto;\n    order: 3;\n  }\n  .match-card__actions {\n    order: 4;\n    margin-left: auto;\n  }\n  .match-form__row,\n  .match-form__row--three {\n    grid-template-columns: 1fr;\n  }\n  .att-grid {\n    grid-template-columns: 1fr;\n  }\n  .att-btn {\n    width: 40px;\n    height: 40px;\n  }\n  .sheet-actions {\n    flex-direction: column-reverse;\n  }\n  .sheet-actions .btn {\n    width: 100%;\n  }\n}\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PartidosComponent, { className: "PartidosComponent", filePath: "projects/trainlab/src/app/features/partidos/partidos.component.ts", lineNumber: 18 });
})();
export {
  PartidosComponent
};

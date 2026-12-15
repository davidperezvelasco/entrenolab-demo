import {
  formatEuro
} from "./chunk-N26PXBPI.js";
import {
  financeSummary,
  matchAttendance,
  matchSummary,
  nextMatch,
  trainingAttendance
} from "./chunk-QDSNAWYY.js";
import {
  formatDuration,
  formatSessionDate,
  totalMinutes
} from "./chunk-JUYOA4FZ.js";
import {
  BoardPreviewComponent
} from "./chunk-5YWBEQYX.js";
import {
  Router,
  RouterLink
} from "./chunk-4RX2FWVT.js";
import {
  POSITION_LABEL,
  WorkspaceStore,
  todayIso
} from "./chunk-NYFR6DZG.js";
import {
  ChangeDetectionStrategy,
  Component,
  IconComponent,
  computed,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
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
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵtextInterpolate4
} from "./chunk-3NWPBVNG.js";

// projects/trainlab/src/app/features/inicio/inicio.component.ts
var _c0 = (a0) => ["/sesiones", a0];
var _c1 = (a0) => ["/pizarra", a0];
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.title;
function InicioComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const team_r1 = ctx;
    \u0275\u0275textInterpolate3(" ", team_r1.club || team_r1.category, " \xB7 ", team_r1.name, " \xB7 Temporada ", team_r1.season, " ");
  }
}
function InicioComponent_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate2(" ", ctx_r1.trainingAttendance().present, " presentes \xB7 ", ctx_r1.trainingAttendance().absent, " ausentes ");
  }
}
function InicioComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Sin listas de entrenamiento todav\xEDa ");
  }
}
function InicioComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 18);
    \u0275\u0275element(1, "i");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275styleProp("width", ctx_r1.trainingAttendance().rate, "%");
  }
}
function InicioComponent_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate2(" ", ctx_r1.matchAttendance().present, " presentes \xB7 ", ctx_r1.matchAttendance().absent, " ausentes ");
  }
}
function InicioComponent_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Sin asistencia registrada en partidos ");
  }
}
function InicioComponent_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 18);
    \u0275\u0275element(1, "i");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275styleProp("width", ctx_r1.matchAttendance().rate, "%");
  }
}
function InicioComponent_Conditional_47_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const result_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classMap("form-pill form-pill--" + result_r3.toLowerCase());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.formLabel(result_r3));
  }
}
function InicioComponent_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 34);
    \u0275\u0275repeaterCreate(3, InicioComponent_Conditional_47_For_4_Template, 2, 3, "span", 35, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 22);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate3(" ", ctx_r1.matchSummary().wins, "V \xB7 ", ctx_r1.matchSummary().draws, "E \xB7 ", ctx_r1.matchSummary().losses, "D ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.recentForm());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", ctx_r1.matchSummary().goalsFor, " goles a favor \xB7 ", ctx_r1.matchSummary().goalsAgainst, " en contra ");
  }
}
function InicioComponent_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong", 36);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p", 17);
    \u0275\u0275text(3, "Registra partidos para ver la forma del equipo");
    \u0275\u0275elementEnd();
  }
}
function InicioComponent_Conditional_69_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 29)(1, "span", 37)(2, "strong", 38);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "small");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "span", 39)(7, "strong", 40);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 41);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(11, "tl-icon", 24);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const session_r4 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(9, _c0, session_r4.id));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.sessionDate(session_r4.date).day);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.sessionDate(session_r4.date).month);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(session_r4.title || "Sesi\xF3n sin t\xEDtulo");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate4(" ", ctx_r1.sessionDate(session_r4.date).weekday, " \xB7 ", ctx_r1.sessionMinutes(session_r4.blocks), " \xB7 ", session_r4.blocks.length, " ", session_r4.blocks.length === 1 ? "bloque" : "bloques", " ");
    \u0275\u0275advance();
    \u0275\u0275property("size", 18);
  }
}
function InicioComponent_Conditional_70_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 30)(1, "p");
    \u0275\u0275text(2, "Planifica el pr\xF3ximo entrenamiento con ejercicios de tu biblioteca.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 42);
    \u0275\u0275listener("click", function InicioComponent_Conditional_70_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.newSession());
    });
    \u0275\u0275text(4, " Crear sesi\xF3n ");
    \u0275\u0275elementEnd()();
  }
}
function InicioComponent_Conditional_77_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 32)(1, "span", 37)(2, "strong", 38);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "small");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "span", 39)(7, "strong", 40);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 41);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(11, "tl-icon", 24);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const match_r6 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.sessionDate(match_r6.date).day);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.sessionDate(match_r6.date).month);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("vs ", match_r6.rival);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", match_r6.competition, " \xB7 ", match_r6.venue === "home" ? "Local" : "Visitante", " ");
    \u0275\u0275advance();
    \u0275\u0275property("size", 18);
  }
}
function InicioComponent_Conditional_78_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30)(1, "p");
    \u0275\u0275text(2, "A\xF1ade el pr\xF3ximo partido para tenerlo en el calendario del equipo.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "a", 43);
    \u0275\u0275text(4, "A\xF1adir partido");
    \u0275\u0275elementEnd()();
  }
}
function InicioComponent_Conditional_79_For_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 48)(1, "span", 49);
    \u0275\u0275element(2, "tl-board-preview", 50);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 51)(4, "span", 52);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "strong");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "small", 38);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const exercise_r7 = ctx.$implicit;
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(6, _c1, exercise_r7.id));
    \u0275\u0275advance(2);
    \u0275\u0275property("doc", exercise_r7.board);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(exercise_r7.category);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(exercise_r7.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", exercise_r7.durationMin, " min \xB7 ", exercise_r7.playersMin, " jug.");
  }
}
function InicioComponent_Conditional_79_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section")(1, "div", 44)(2, "h2", 45);
    \u0275\u0275text(3, "\xDAltimos ejercicios");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "a", 46);
    \u0275\u0275text(5, " Ver biblioteca ");
    \u0275\u0275element(6, "tl-icon", 24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 47);
    \u0275\u0275repeaterCreate(8, InicioComponent_Conditional_79_For_9_Template, 10, 8, "a", 48, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275property("size", 15);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.recent());
  }
}
function InicioComponent_Conditional_80_For_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 57)(1, "span", 58);
    \u0275\u0275element(2, "tl-icon", 59);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 60)(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "a", 61);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const step_r8 = ctx.$implicit;
    \u0275\u0275classProp("step--done", step_r8.done);
    \u0275\u0275advance(2);
    \u0275\u0275property("name", step_r8.done ? "check" : step_r8.icon)("size", 19);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(step_r8.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(step_r8.text);
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", step_r8.link);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(step_r8.action);
  }
}
function InicioComponent_Conditional_80_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 33)(1, "div", 53)(2, "div")(3, "p", 3);
    \u0275\u0275text(4, "Primeros pasos");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h2", 45);
    \u0275\u0275text(6, "Completa la configuraci\xF3n de tu equipo");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "span", 54);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 55);
    \u0275\u0275repeaterCreate(10, InicioComponent_Conditional_80_For_11_Template, 10, 8, "div", 56, _forTrack1);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate2("", ctx_r1.completedSteps(), "/", ctx_r1.steps().length);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.steps());
  }
}
var InicioComponent = class _InicioComponent {
  store = inject(WorkspaceStore);
  router = inject(Router);
  greeting = computed(
    () => {
      const hour = (/* @__PURE__ */ new Date()).getHours();
      if (hour < 13)
        return "Buenos d\xEDas";
      if (hour < 20)
        return "Buenas tardes";
      return "Buenas noches";
    },
    ...ngDevMode ? [{ debugName: "greeting" }] : (
      /* istanbul ignore next */
      []
    )
  );
  todayLabel = computed(
    () => {
      const formatted = new Intl.DateTimeFormat("es-ES", {
        weekday: "long",
        day: "numeric",
        month: "long"
      }).format(/* @__PURE__ */ new Date());
      return formatted.charAt(0).toUpperCase() + formatted.slice(1);
    },
    ...ngDevMode ? [{ debugName: "todayLabel" }] : (
      /* istanbul ignore next */
      []
    )
  );
  trainingAttendance = computed(
    () => trainingAttendance(this.store.sessions()),
    ...ngDevMode ? [{ debugName: "trainingAttendance" }] : (
      /* istanbul ignore next */
      []
    )
  );
  matchAttendance = computed(
    () => matchAttendance(this.store.matches()),
    ...ngDevMode ? [{ debugName: "matchAttendance" }] : (
      /* istanbul ignore next */
      []
    )
  );
  matchSummary = computed(
    () => matchSummary(this.store.matches()),
    ...ngDevMode ? [{ debugName: "matchSummary" }] : (
      /* istanbul ignore next */
      []
    )
  );
  finance = computed(
    () => financeSummary(this.store.fineCharges(), this.store.finePayments(), this.store.teamExpenses()),
    ...ngDevMode ? [{ debugName: "finance" }] : (
      /* istanbul ignore next */
      []
    )
  );
  nextSession = computed(
    () => {
      const today = todayIso();
      return [...this.store.sessions()].filter((session) => session.date >= today).sort((a, b) => a.date.localeCompare(b.date))[0] ?? [...this.store.sessions()].sort((a, b) => b.date.localeCompare(a.date))[0] ?? null;
    },
    ...ngDevMode ? [{ debugName: "nextSession" }] : (
      /* istanbul ignore next */
      []
    )
  );
  nextMatch = computed(
    () => {
      const upcoming = nextMatch(this.store.matches());
      if (upcoming)
        return upcoming;
      return this.store.matches().find((match) => !match.played) ?? null;
    },
    ...ngDevMode ? [{ debugName: "nextMatch" }] : (
      /* istanbul ignore next */
      []
    )
  );
  recent = computed(
    () => this.store.exercises().slice(0, 3),
    ...ngDevMode ? [{ debugName: "recent" }] : (
      /* istanbul ignore next */
      []
    )
  );
  recentForm = computed(
    () => this.matchSummary().form.slice(0, 5),
    ...ngDevMode ? [{ debugName: "recentForm" }] : (
      /* istanbul ignore next */
      []
    )
  );
  rosterByPosition = computed(
    () => {
      const players = this.store.activePlayers();
      const order = ["GK", "DF", "MF", "FW"];
      return order.map((position) => ({
        position,
        label: POSITION_LABEL[position],
        count: players.filter((player) => player.position === position).length
      })).filter((item) => item.count > 0);
    },
    ...ngDevMode ? [{ debugName: "rosterByPosition" }] : (
      /* istanbul ignore next */
      []
    )
  );
  steps = computed(
    () => {
      const hasPlayers = this.store.activePlayers().length > 0;
      const hasExercises = this.store.exercises().length > 0;
      const hasSessions = this.store.sessions().length > 0;
      const hasMatches = this.store.matches().length > 0;
      return [
        {
          title: "A\xF1ade tu plantilla",
          text: "Crea los jugadores y dorsales de tu equipo.",
          done: hasPlayers,
          link: "/equipo",
          action: "Ir a jugadores",
          icon: "users"
        },
        {
          title: "Dise\xF1a un ejercicio",
          text: "Dibuja tu primera tarea en la pizarra t\xE1ctica.",
          done: hasExercises,
          link: "/pizarra",
          action: "Abrir pizarra",
          icon: "pitch"
        },
        {
          title: "Prepara una sesi\xF3n",
          text: "Planifica entrenamientos con ejercicios y tiempos.",
          done: hasSessions,
          link: "/sesiones",
          action: "Ir a sesiones",
          icon: "calendar"
        },
        {
          title: "Registra un partido",
          text: "Anota resultados y asistencia para ver la evoluci\xF3n.",
          done: hasMatches,
          link: "/partidos",
          action: "Ir a partidos",
          icon: "target"
        }
      ];
    },
    ...ngDevMode ? [{ debugName: "steps" }] : (
      /* istanbul ignore next */
      []
    )
  );
  completedSteps = computed(
    () => this.steps().filter((step) => step.done).length,
    ...ngDevMode ? [{ debugName: "completedSteps" }] : (
      /* istanbul ignore next */
      []
    )
  );
  formatEuro(cents) {
    return formatEuro(cents);
  }
  sessionDate(iso) {
    return formatSessionDate(iso);
  }
  sessionMinutes(blocks) {
    return formatDuration(totalMinutes(blocks));
  }
  newBoard() {
    void this.router.navigateByUrl("/pizarra");
  }
  newSession() {
    const session = this.store.createSession();
    void this.router.navigate(["/sesiones", session.id]);
  }
  formLabel(result) {
    return result === "W" ? "V" : result === "D" ? "E" : "D";
  }
  static \u0275fac = function InicioComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _InicioComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _InicioComponent, selectors: [["tl-inicio"]], decls: 81, vars: 24, consts: [[1, "page"], [1, "page-head"], [1, "page-head__main"], [1, "eyebrow"], [1, "page-head__title"], [1, "page-sub"], [1, "page-head__actions"], ["type", "button", 1, "btn", "btn--outline", 3, "click"], ["name", "calendar", 3, "size"], ["type", "button", 1, "btn", "btn--primary", 3, "click"], ["name", "plus", 3, "size"], ["aria-label", "Rendimiento del equipo", 1, "dash-kpis"], [1, "dash-kpi", "card"], [1, "dash-kpi__top"], [1, "dash-kpi__icon"], ["name", "users", 3, "size"], [1, "dash-kpi__value", "tabular"], [1, "dash-kpi__meta"], [1, "meter"], ["name", "target", 3, "size"], ["name", "pitch", 3, "size"], ["name", "save", 3, "size"], [1, "dash-kpi__meta", "tabular"], ["routerLink", "/economia", 1, "text-link", "dash-kpi__link"], ["name", "chevron-right", 3, "size"], [1, "agenda-grid"], [1, "agenda", "card"], [1, "agenda__head"], ["routerLink", "/sesiones", 1, "text-link"], [1, "agenda__body", 3, "routerLink"], [1, "agenda__empty"], ["routerLink", "/partidos", 1, "text-link"], ["routerLink", "/partidos", 1, "agenda__body"], [1, "card", "checklist"], ["aria-label", "\xDAltimos resultados", 1, "form-strip"], [3, "class"], [1, "dash-kpi__value"], [1, "agenda__date"], [1, "tabular"], [1, "agenda__main"], [1, "agenda__title"], [1, "agenda__meta"], ["type", "button", 1, "btn", "btn--outline", "btn--sm", 3, "click"], ["routerLink", "/partidos", 1, "btn", "btn--outline", "btn--sm"], [1, "section-head"], [1, "section-head__title"], ["routerLink", "/biblioteca", 1, "text-link"], [1, "recent-grid"], [1, "recent", "card", 3, "routerLink"], [1, "recent__thumb"], [3, "doc"], [1, "recent__body"], [1, "recent__cat"], [1, "checklist__head"], [1, "checklist__count", "tabular"], [1, "checklist__grid"], [1, "step", 3, "step--done"], [1, "step"], [1, "step__icon"], [3, "name", "size"], [1, "step__text"], [1, "btn", "btn--outline", "btn--sm", 3, "routerLink"]], template: function InicioComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "div", 2)(3, "p", 3);
      \u0275\u0275text(4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "h1", 4);
      \u0275\u0275text(6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p", 5);
      \u0275\u0275conditionalCreate(8, InicioComponent_Conditional_8_Template, 1, 3);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div", 6)(10, "button", 7);
      \u0275\u0275listener("click", function InicioComponent_Template_button_click_10_listener() {
        return ctx.newSession();
      });
      \u0275\u0275element(11, "tl-icon", 8);
      \u0275\u0275text(12, " Nueva sesi\xF3n ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "button", 9);
      \u0275\u0275listener("click", function InicioComponent_Template_button_click_13_listener() {
        return ctx.newBoard();
      });
      \u0275\u0275element(14, "tl-icon", 10);
      \u0275\u0275text(15, " Nueva pizarra ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(16, "section", 11)(17, "article", 12)(18, "div", 13)(19, "span", 14);
      \u0275\u0275element(20, "tl-icon", 15);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "span", 3);
      \u0275\u0275text(22, "Asistencia entrenos");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(23, "strong", 16);
      \u0275\u0275text(24);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "p", 17);
      \u0275\u0275conditionalCreate(26, InicioComponent_Conditional_26_Template, 1, 2)(27, InicioComponent_Conditional_27_Template, 1, 0);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(28, InicioComponent_Conditional_28_Template, 2, 2, "span", 18);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "article", 12)(30, "div", 13)(31, "span", 14);
      \u0275\u0275element(32, "tl-icon", 19);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(33, "span", 3);
      \u0275\u0275text(34, "Asistencia partidos");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(35, "strong", 16);
      \u0275\u0275text(36);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "p", 17);
      \u0275\u0275conditionalCreate(38, InicioComponent_Conditional_38_Template, 1, 2)(39, InicioComponent_Conditional_39_Template, 1, 0);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(40, InicioComponent_Conditional_40_Template, 2, 2, "span", 18);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "article", 12)(42, "div", 13)(43, "span", 14);
      \u0275\u0275element(44, "tl-icon", 20);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(45, "span", 3);
      \u0275\u0275text(46, "Forma reciente");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(47, InicioComponent_Conditional_47_Template, 7, 5)(48, InicioComponent_Conditional_48_Template, 4, 0);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(49, "article", 12)(50, "div", 13)(51, "span", 14);
      \u0275\u0275element(52, "tl-icon", 21);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(53, "span", 3);
      \u0275\u0275text(54, "Multas pendientes");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(55, "strong", 16);
      \u0275\u0275text(56);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(57, "p", 22);
      \u0275\u0275text(58);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(59, "a", 23);
      \u0275\u0275text(60, " Ir a econom\xEDa ");
      \u0275\u0275element(61, "tl-icon", 24);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(62, "section", 25)(63, "article", 26)(64, "div", 27)(65, "p", 3);
      \u0275\u0275text(66, "Pr\xF3xima sesi\xF3n");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(67, "a", 28);
      \u0275\u0275text(68, "Ver sesiones");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(69, InicioComponent_Conditional_69_Template, 12, 11, "a", 29)(70, InicioComponent_Conditional_70_Template, 5, 0, "div", 30);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(71, "article", 26)(72, "div", 27)(73, "p", 3);
      \u0275\u0275text(74, "Pr\xF3ximo partido");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(75, "a", 31);
      \u0275\u0275text(76, "Ver partidos");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(77, InicioComponent_Conditional_77_Template, 12, 6, "a", 32)(78, InicioComponent_Conditional_78_Template, 5, 0, "div", 30);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(79, InicioComponent_Conditional_79_Template, 10, 1, "section");
      \u0275\u0275conditionalCreate(80, InicioComponent_Conditional_80_Template, 12, 2, "section", 33);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_2_0;
      let tmp_19_0;
      let tmp_20_0;
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(ctx.todayLabel());
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1("", ctx.greeting(), ", m\xEDster.");
      \u0275\u0275advance(2);
      \u0275\u0275conditional((tmp_2_0 = ctx.store.team()) ? 8 : -1, tmp_2_0);
      \u0275\u0275advance(3);
      \u0275\u0275property("size", 17);
      \u0275\u0275advance(3);
      \u0275\u0275property("size", 18);
      \u0275\u0275advance(6);
      \u0275\u0275property("size", 18);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1(" ", ctx.trainingAttendance().rate === null ? "\u2014" : ctx.trainingAttendance().rate + "%", " ");
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.trainingAttendance().total > 0 ? 26 : 27);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.trainingAttendance().rate !== null ? 28 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275property("size", 18);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1(" ", ctx.matchAttendance().rate === null ? "\u2014" : ctx.matchAttendance().rate + "%", " ");
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.matchAttendance().total > 0 ? 38 : 39);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.matchAttendance().rate !== null ? 40 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275property("size", 18);
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.matchSummary().played > 0 ? 47 : 48);
      \u0275\u0275advance(5);
      \u0275\u0275property("size", 18);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(ctx.formatEuro(ctx.finance().pending));
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate2(" Cobrado ", ctx.formatEuro(ctx.finance().collected), " \xB7 Gastos ", ctx.formatEuro(ctx.finance().expenses), " ");
      \u0275\u0275advance(3);
      \u0275\u0275property("size", 15);
      \u0275\u0275advance(8);
      \u0275\u0275conditional((tmp_19_0 = ctx.nextSession()) ? 69 : 70, tmp_19_0);
      \u0275\u0275advance(8);
      \u0275\u0275conditional((tmp_20_0 = ctx.nextMatch()) ? 77 : 78, tmp_20_0);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.recent().length > 0 ? 79 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.completedSteps() < ctx.steps().length ? 80 : -1);
    }
  }, dependencies: [RouterLink, IconComponent, BoardPreviewComponent], styles: ["\n.dash-kpis[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: var(--%NS%space-4);\n}\n.dash-kpi[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  padding: var(--%NS%space-5);\n}\n.dash-kpi__top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 4px;\n}\n.dash-kpi__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 34px;\n  height: 34px;\n  flex: none;\n  border-radius: 10px;\n  background: var(--%NS%brand-tint);\n  color: var(--%NS%brand);\n}\n.dash-kpi__value[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 38px;\n  font-weight: 800;\n  line-height: 0.95;\n}\n.dash-kpi__meta[_ngcontent-%COMP%] {\n  color: var(--%NS%muted);\n  font-size: var(--%NS%fs-xs);\n  line-height: 1.4;\n}\n.dash-kpi__link[_ngcontent-%COMP%] {\n  margin-top: 4px;\n}\n.meter[_ngcontent-%COMP%] {\n  display: block;\n  height: 6px;\n  margin-top: 4px;\n  border-radius: 999px;\n  background: var(--%NS%surface-2);\n  overflow: hidden;\n}\n.meter[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  display: block;\n  height: 100%;\n  border-radius: inherit;\n  background: var(--%NS%brand);\n}\n.form-strip[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 5px;\n  margin-top: 2px;\n}\n.form-pill[_ngcontent-%COMP%] {\n  display: inline-grid;\n  place-items: center;\n  width: 28px;\n  height: 28px;\n  border-radius: 8px;\n  font-family: var(--%NS%font-display);\n  font-size: 16px;\n  font-weight: 800;\n}\n.form-pill--w[_ngcontent-%COMP%] {\n  background: var(--%NS%brand-tint);\n  color: var(--%NS%brand);\n}\n.form-pill--d[_ngcontent-%COMP%] {\n  background: var(--%NS%warn-tint);\n  color: var(--%NS%warn);\n}\n.form-pill--l[_ngcontent-%COMP%] {\n  background: var(--%NS%danger-tint);\n  color: var(--%NS%danger);\n}\n.agenda-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: var(--%NS%space-4);\n}\n.agenda[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  padding: var(--%NS%space-5);\n}\n.agenda__head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}\n.agenda__body[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 10px;\n  border-radius: var(--%NS%radius-md);\n  background: var(--%NS%paper);\n  transition: background-color 0.16s ease;\n}\n.agenda__body[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%brand-tint);\n}\n.agenda__date[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  width: 50px;\n  height: 54px;\n  flex: none;\n  border-radius: var(--%NS%radius-md);\n  background: var(--%NS%ink);\n  color: var(--%NS%paper);\n}\n.agenda__date[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 25px;\n  font-weight: 800;\n  line-height: 0.9;\n  color: var(--%NS%volt);\n}\n.agenda__date[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n  color: #c6d2cb;\n}\n.agenda__main[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  min-width: 0;\n  flex: 1;\n}\n.agenda__title[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 23px;\n  font-weight: 700;\n  line-height: 1.05;\n}\n.agenda__meta[_ngcontent-%COMP%] {\n  color: var(--%NS%muted);\n  font-size: var(--%NS%fs-xs);\n}\n.agenda__empty[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 10px;\n  padding: 14px;\n  border: 1px dashed var(--%NS%line-strong);\n  border-radius: var(--%NS%radius-md);\n  color: var(--%NS%text-2);\n  font-size: var(--%NS%fs-sm);\n  line-height: 1.5;\n  background: var(--%NS%paper);\n}\n.recent-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: var(--%NS%space-4);\n}\n.recent[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  transition:\n    transform 0.16s ease,\n    box-shadow 0.16s ease,\n    border-color 0.16s ease;\n}\n.recent[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%line-strong);\n  box-shadow: var(--%NS%shadow-sm);\n  transform: translateY(-2px);\n}\n.recent__thumb[_ngcontent-%COMP%] {\n  position: relative;\n  display: block;\n  aspect-ratio: 16/9;\n  background: #0d1a15;\n  overflow: hidden;\n}\n.recent__body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  padding: 14px 16px 16px;\n}\n.recent__cat[_ngcontent-%COMP%] {\n  color: var(--%NS%brand);\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n}\n.recent__body[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 22px;\n  font-weight: 700;\n  line-height: 1.05;\n}\n.recent__body[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--%NS%muted);\n  font-size: var(--%NS%fs-xs);\n}\n.checklist[_ngcontent-%COMP%] {\n  padding: var(--%NS%space-6);\n}\n.checklist__head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: var(--%NS%space-4);\n  margin-bottom: var(--%NS%space-5);\n}\n.checklist__count[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 34px;\n  font-weight: 800;\n  color: var(--%NS%brand);\n}\n.checklist__grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: var(--%NS%space-3);\n}\n.step[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 10px;\n  padding: var(--%NS%space-4);\n  border: 1px solid var(--%NS%line);\n  border-radius: var(--%NS%radius-md);\n  background: var(--%NS%paper);\n}\n.step--done[_ngcontent-%COMP%] {\n  background: var(--%NS%brand-tint);\n  border-color: var(--%NS%brand-line);\n}\n.step__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 34px;\n  height: 34px;\n  border-radius: 10px;\n  background: var(--%NS%surface);\n  color: var(--%NS%text-2);\n}\n.step--done[_ngcontent-%COMP%]   .step__icon[_ngcontent-%COMP%] {\n  background: var(--%NS%brand);\n  color: #fff;\n}\n.step__text[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.step__text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: var(--%NS%fs-sm);\n  font-weight: 700;\n}\n.step__text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin-top: 4px;\n  color: var(--%NS%text-2);\n  font-size: var(--%NS%fs-xs);\n  line-height: 1.45;\n}\n@media (max-width: 1100px) {\n  .dash-kpis[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .checklist__grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n@media (max-width: 820px) {\n  .agenda-grid[_ngcontent-%COMP%], \n   .recent-grid[_ngcontent-%COMP%], \n   .checklist__grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .dash-kpi[_ngcontent-%COMP%] {\n    padding: var(--%NS%space-4);\n  }\n  .dash-kpi__value[_ngcontent-%COMP%] {\n    font-size: 31px;\n  }\n  .recent[_ngcontent-%COMP%] {\n    flex-direction: row;\n  }\n  .recent__thumb[_ngcontent-%COMP%] {\n    width: 42%;\n    flex: none;\n    aspect-ratio: 4/3;\n  }\n  .recent__body[_ngcontent-%COMP%] {\n    justify-content: center;\n    padding: 12px;\n  }\n  .recent__body[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n    font-size: 20px;\n  }\n  .checklist[_ngcontent-%COMP%] {\n    padding: var(--%NS%space-4);\n  }\n}"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(InicioComponent, [{
    type: Component,
    args: [{ selector: "tl-inicio", standalone: true, imports: [RouterLink, IconComponent, BoardPreviewComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="page">
  <header class="page-head">
    <div class="page-head__main">
      <p class="eyebrow">{{ todayLabel() }}</p>
      <h1 class="page-head__title">{{ greeting() }}, m\xEDster.</h1>
      <p class="page-sub">
        @if (store.team(); as team) {
          {{ team.club || team.category }} \xB7 {{ team.name }} \xB7 Temporada {{ team.season }}
        }
      </p>
    </div>
    <div class="page-head__actions">
      <button type="button" class="btn btn--outline" (click)="newSession()">
        <tl-icon name="calendar" [size]="17" />
        Nueva sesi\xF3n
      </button>
      <button type="button" class="btn btn--primary" (click)="newBoard()">
        <tl-icon name="plus" [size]="18" />
        Nueva pizarra
      </button>
    </div>
  </header>

  <section class="dash-kpis" aria-label="Rendimiento del equipo">
    <article class="dash-kpi card">
      <div class="dash-kpi__top">
        <span class="dash-kpi__icon"><tl-icon name="users" [size]="18" /></span>
        <span class="eyebrow">Asistencia entrenos</span>
      </div>
      <strong class="dash-kpi__value tabular">
        {{ trainingAttendance().rate === null ? '\u2014' : trainingAttendance().rate + '%' }}
      </strong>
      <p class="dash-kpi__meta">
        @if (trainingAttendance().total > 0) {
          {{ trainingAttendance().present }} presentes \xB7 {{ trainingAttendance().absent }} ausentes
        } @else {
          Sin listas de entrenamiento todav\xEDa
        }
      </p>
      @if (trainingAttendance().rate !== null) {
        <span class="meter"><i [style.width.%]="trainingAttendance().rate"></i></span>
      }
    </article>

    <article class="dash-kpi card">
      <div class="dash-kpi__top">
        <span class="dash-kpi__icon"><tl-icon name="target" [size]="18" /></span>
        <span class="eyebrow">Asistencia partidos</span>
      </div>
      <strong class="dash-kpi__value tabular">
        {{ matchAttendance().rate === null ? '\u2014' : matchAttendance().rate + '%' }}
      </strong>
      <p class="dash-kpi__meta">
        @if (matchAttendance().total > 0) {
          {{ matchAttendance().present }} presentes \xB7 {{ matchAttendance().absent }} ausentes
        } @else {
          Sin asistencia registrada en partidos
        }
      </p>
      @if (matchAttendance().rate !== null) {
        <span class="meter"><i [style.width.%]="matchAttendance().rate"></i></span>
      }
    </article>

    <article class="dash-kpi card">
      <div class="dash-kpi__top">
        <span class="dash-kpi__icon"><tl-icon name="pitch" [size]="18" /></span>
        <span class="eyebrow">Forma reciente</span>
      </div>
      @if (matchSummary().played > 0) {
        <strong class="dash-kpi__value tabular">
          {{ matchSummary().wins }}V \xB7 {{ matchSummary().draws }}E \xB7 {{ matchSummary().losses }}D
        </strong>
        <div class="form-strip" aria-label="\xDAltimos resultados">
          @for (result of recentForm(); track $index) {
            <span [class]="'form-pill form-pill--' + result.toLowerCase()">{{
              formLabel(result)
            }}</span>
          }
        </div>
        <p class="dash-kpi__meta tabular">
          {{ matchSummary().goalsFor }} goles a favor \xB7 {{ matchSummary().goalsAgainst }} en contra
        </p>
      } @else {
        <strong class="dash-kpi__value">\u2014</strong>
        <p class="dash-kpi__meta">Registra partidos para ver la forma del equipo</p>
      }
    </article>

    <article class="dash-kpi card">
      <div class="dash-kpi__top">
        <span class="dash-kpi__icon"><tl-icon name="save" [size]="18" /></span>
        <span class="eyebrow">Multas pendientes</span>
      </div>
      <strong class="dash-kpi__value tabular">{{ formatEuro(finance().pending) }}</strong>
      <p class="dash-kpi__meta tabular">
        Cobrado {{ formatEuro(finance().collected) }} \xB7 Gastos {{ formatEuro(finance().expenses) }}
      </p>
      <a class="text-link dash-kpi__link" routerLink="/economia">
        Ir a econom\xEDa
        <tl-icon name="chevron-right" [size]="15" />
      </a>
    </article>
  </section>

  <section class="agenda-grid">
    <article class="agenda card">
      <div class="agenda__head">
        <p class="eyebrow">Pr\xF3xima sesi\xF3n</p>
        <a class="text-link" routerLink="/sesiones">Ver sesiones</a>
      </div>
      @if (nextSession(); as session) {
        <a class="agenda__body" [routerLink]="['/sesiones', session.id]">
          <span class="agenda__date">
            <strong class="tabular">{{ sessionDate(session.date).day }}</strong>
            <small>{{ sessionDate(session.date).month }}</small>
          </span>
          <span class="agenda__main">
            <strong class="agenda__title">{{ session.title || 'Sesi\xF3n sin t\xEDtulo' }}</strong>
            <span class="agenda__meta">
              {{ sessionDate(session.date).weekday }} \xB7 {{ sessionMinutes(session.blocks) }} \xB7
              {{ session.blocks.length }}
              {{ session.blocks.length === 1 ? 'bloque' : 'bloques' }}
            </span>
          </span>
          <tl-icon name="chevron-right" [size]="18" />
        </a>
      } @else {
        <div class="agenda__empty">
          <p>Planifica el pr\xF3ximo entrenamiento con ejercicios de tu biblioteca.</p>
          <button type="button" class="btn btn--outline btn--sm" (click)="newSession()">
            Crear sesi\xF3n
          </button>
        </div>
      }
    </article>

    <article class="agenda card">
      <div class="agenda__head">
        <p class="eyebrow">Pr\xF3ximo partido</p>
        <a class="text-link" routerLink="/partidos">Ver partidos</a>
      </div>
      @if (nextMatch(); as match) {
        <a class="agenda__body" routerLink="/partidos">
          <span class="agenda__date">
            <strong class="tabular">{{ sessionDate(match.date).day }}</strong>
            <small>{{ sessionDate(match.date).month }}</small>
          </span>
          <span class="agenda__main">
            <strong class="agenda__title">vs {{ match.rival }}</strong>
            <span class="agenda__meta">
              {{ match.competition }} \xB7 {{ match.venue === 'home' ? 'Local' : 'Visitante' }}
            </span>
          </span>
          <tl-icon name="chevron-right" [size]="18" />
        </a>
      } @else {
        <div class="agenda__empty">
          <p>A\xF1ade el pr\xF3ximo partido para tenerlo en el calendario del equipo.</p>
          <a class="btn btn--outline btn--sm" routerLink="/partidos">A\xF1adir partido</a>
        </div>
      }
    </article>
  </section>

  @if (recent().length > 0) {
    <section>
      <div class="section-head">
        <h2 class="section-head__title">\xDAltimos ejercicios</h2>
        <a class="text-link" routerLink="/biblioteca">
          Ver biblioteca
          <tl-icon name="chevron-right" [size]="15" />
        </a>
      </div>
      <div class="recent-grid">
        @for (exercise of recent(); track exercise.id) {
          <a class="recent card" [routerLink]="['/pizarra', exercise.id]">
            <span class="recent__thumb"><tl-board-preview [doc]="exercise.board" /></span>
            <span class="recent__body">
              <span class="recent__cat">{{ exercise.category }}</span>
              <strong>{{ exercise.title }}</strong>
              <small class="tabular"
                >{{ exercise.durationMin }} min \xB7 {{ exercise.playersMin }} jug.</small
              >
            </span>
          </a>
        }
      </div>
    </section>
  }

  @if (completedSteps() < steps().length) {
    <section class="card checklist">
      <div class="checklist__head">
        <div>
          <p class="eyebrow">Primeros pasos</p>
          <h2 class="section-head__title">Completa la configuraci\xF3n de tu equipo</h2>
        </div>
        <span class="checklist__count tabular">{{ completedSteps() }}/{{ steps().length }}</span>
      </div>
      <div class="checklist__grid">
        @for (step of steps(); track step.title) {
          <div class="step" [class.step--done]="step.done">
            <span class="step__icon"
              ><tl-icon [name]="step.done ? 'check' : step.icon" [size]="19"
            /></span>
            <div class="step__text">
              <strong>{{ step.title }}</strong>
              <p>{{ step.text }}</p>
            </div>
            <a class="btn btn--outline btn--sm" [routerLink]="step.link">{{ step.action }}</a>
          </div>
        }
      </div>
    </section>
  }
</div>
`, styles: ["/* projects/trainlab/src/app/features/inicio/inicio.component.scss */\n.dash-kpis {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: var(--space-4);\n}\n.dash-kpi {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  padding: var(--space-5);\n}\n.dash-kpi__top {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 4px;\n}\n.dash-kpi__icon {\n  display: grid;\n  place-items: center;\n  width: 34px;\n  height: 34px;\n  flex: none;\n  border-radius: 10px;\n  background: var(--brand-tint);\n  color: var(--brand);\n}\n.dash-kpi__value {\n  font-family: var(--font-display);\n  font-size: 38px;\n  font-weight: 800;\n  line-height: 0.95;\n}\n.dash-kpi__meta {\n  color: var(--muted);\n  font-size: var(--fs-xs);\n  line-height: 1.4;\n}\n.dash-kpi__link {\n  margin-top: 4px;\n}\n.meter {\n  display: block;\n  height: 6px;\n  margin-top: 4px;\n  border-radius: 999px;\n  background: var(--surface-2);\n  overflow: hidden;\n}\n.meter i {\n  display: block;\n  height: 100%;\n  border-radius: inherit;\n  background: var(--brand);\n}\n.form-strip {\n  display: flex;\n  gap: 5px;\n  margin-top: 2px;\n}\n.form-pill {\n  display: inline-grid;\n  place-items: center;\n  width: 28px;\n  height: 28px;\n  border-radius: 8px;\n  font-family: var(--font-display);\n  font-size: 16px;\n  font-weight: 800;\n}\n.form-pill--w {\n  background: var(--brand-tint);\n  color: var(--brand);\n}\n.form-pill--d {\n  background: var(--warn-tint);\n  color: var(--warn);\n}\n.form-pill--l {\n  background: var(--danger-tint);\n  color: var(--danger);\n}\n.agenda-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: var(--space-4);\n}\n.agenda {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  padding: var(--space-5);\n}\n.agenda__head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}\n.agenda__body {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 10px;\n  border-radius: var(--radius-md);\n  background: var(--paper);\n  transition: background-color 0.16s ease;\n}\n.agenda__body:hover {\n  background: var(--brand-tint);\n}\n.agenda__date {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  width: 50px;\n  height: 54px;\n  flex: none;\n  border-radius: var(--radius-md);\n  background: var(--ink);\n  color: var(--paper);\n}\n.agenda__date strong {\n  font-family: var(--font-display);\n  font-size: 25px;\n  font-weight: 800;\n  line-height: 0.9;\n  color: var(--volt);\n}\n.agenda__date small {\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n  color: #c6d2cb;\n}\n.agenda__main {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  min-width: 0;\n  flex: 1;\n}\n.agenda__title {\n  font-family: var(--font-display);\n  font-size: 23px;\n  font-weight: 700;\n  line-height: 1.05;\n}\n.agenda__meta {\n  color: var(--muted);\n  font-size: var(--fs-xs);\n}\n.agenda__empty {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 10px;\n  padding: 14px;\n  border: 1px dashed var(--line-strong);\n  border-radius: var(--radius-md);\n  color: var(--text-2);\n  font-size: var(--fs-sm);\n  line-height: 1.5;\n  background: var(--paper);\n}\n.recent-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: var(--space-4);\n}\n.recent {\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  transition:\n    transform 0.16s ease,\n    box-shadow 0.16s ease,\n    border-color 0.16s ease;\n}\n.recent:hover {\n  border-color: var(--line-strong);\n  box-shadow: var(--shadow-sm);\n  transform: translateY(-2px);\n}\n.recent__thumb {\n  position: relative;\n  display: block;\n  aspect-ratio: 16/9;\n  background: #0d1a15;\n  overflow: hidden;\n}\n.recent__body {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  padding: 14px 16px 16px;\n}\n.recent__cat {\n  color: var(--brand);\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n}\n.recent__body strong {\n  font-family: var(--font-display);\n  font-size: 22px;\n  font-weight: 700;\n  line-height: 1.05;\n}\n.recent__body small {\n  color: var(--muted);\n  font-size: var(--fs-xs);\n}\n.checklist {\n  padding: var(--space-6);\n}\n.checklist__head {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: var(--space-4);\n  margin-bottom: var(--space-5);\n}\n.checklist__count {\n  font-family: var(--font-display);\n  font-size: 34px;\n  font-weight: 800;\n  color: var(--brand);\n}\n.checklist__grid {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.step {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 10px;\n  padding: var(--space-4);\n  border: 1px solid var(--line);\n  border-radius: var(--radius-md);\n  background: var(--paper);\n}\n.step--done {\n  background: var(--brand-tint);\n  border-color: var(--brand-line);\n}\n.step__icon {\n  display: grid;\n  place-items: center;\n  width: 34px;\n  height: 34px;\n  border-radius: 10px;\n  background: var(--surface);\n  color: var(--text-2);\n}\n.step--done .step__icon {\n  background: var(--brand);\n  color: #fff;\n}\n.step__text {\n  flex: 1;\n}\n.step__text strong {\n  display: block;\n  font-size: var(--fs-sm);\n  font-weight: 700;\n}\n.step__text p {\n  margin-top: 4px;\n  color: var(--text-2);\n  font-size: var(--fs-xs);\n  line-height: 1.45;\n}\n@media (max-width: 1100px) {\n  .dash-kpis {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .checklist__grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n@media (max-width: 820px) {\n  .agenda-grid,\n  .recent-grid,\n  .checklist__grid {\n    grid-template-columns: 1fr;\n  }\n  .dash-kpi {\n    padding: var(--space-4);\n  }\n  .dash-kpi__value {\n    font-size: 31px;\n  }\n  .recent {\n    flex-direction: row;\n  }\n  .recent__thumb {\n    width: 42%;\n    flex: none;\n    aspect-ratio: 4/3;\n  }\n  .recent__body {\n    justify-content: center;\n    padding: 12px;\n  }\n  .recent__body strong {\n    font-size: 20px;\n  }\n  .checklist {\n    padding: var(--space-4);\n  }\n}\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(InicioComponent, { className: "InicioComponent", filePath: "projects/trainlab/src/app/features/inicio/inicio.component.ts", lineNumber: 26 });
})();
export {
  InicioComponent
};

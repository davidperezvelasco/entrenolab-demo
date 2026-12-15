import {
  BoardPreviewComponent
} from "./chunk-5YWBEQYX.js";
import {
  Router,
  RouterLink
} from "./chunk-4RX2FWVT.js";
import {
  SheetComponent,
  ToastService
} from "./chunk-2HH6LCVI.js";
import {
  CATEGORIES,
  WorkspaceStore
} from "./chunk-NYFR6DZG.js";
import {
  ChangeDetectionStrategy,
  Component,
  IconComponent,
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
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate3
} from "./chunk-3NWPBVNG.js";

// projects/trainlab/src/app/features/biblioteca/biblioteca.component.ts
var _c0 = (a0) => ["/pizarra", a0];
var _forTrack0 = ($index, $item) => $item.id;
function BibliotecaComponent_Conditional_13_For_12_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 25);
    \u0275\u0275listener("click", function BibliotecaComponent_Conditional_13_For_12_Conditional_0_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const cat_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.category.set(cat_r4));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "span", 26);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const cat_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("chip--active", ctx_r1.category() === cat_r4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", cat_r4, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.countFor().get(cat_r4));
  }
}
function BibliotecaComponent_Conditional_13_For_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, BibliotecaComponent_Conditional_13_For_12_Conditional_0_Template, 4, 4, "button", 27);
  }
  if (rf & 2) {
    const cat_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r1.countFor().get(cat_r4) ? 0 : -1);
  }
}
function BibliotecaComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 9)(1, "label", 20);
    \u0275\u0275element(2, "tl-icon", 21);
    \u0275\u0275elementStart(3, "span", 22);
    \u0275\u0275text(4, "Buscar ejercicios");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "input", 23);
    \u0275\u0275listener("input", function BibliotecaComponent_Conditional_13_Template_input_input_5_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.search.set($event.target.value));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 24)(7, "button", 25);
    \u0275\u0275listener("click", function BibliotecaComponent_Conditional_13_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.category.set("all"));
    });
    \u0275\u0275text(8, " Todas ");
    \u0275\u0275elementStart(9, "span", 26);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(11, BibliotecaComponent_Conditional_13_For_12_Template, 1, 1, null, null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 18);
    \u0275\u0275advance(3);
    \u0275\u0275property("value", ctx_r1.search());
    \u0275\u0275advance(2);
    \u0275\u0275classProp("chip--active", ctx_r1.category() === "all");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.store.exercises().length);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.categories);
  }
}
function BibliotecaComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 28);
    \u0275\u0275element(2, "tl-icon", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 30);
    \u0275\u0275text(4, "Tu biblioteca est\xE1 vac\xEDa");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 31);
    \u0275\u0275text(6, " Dise\xF1a tu primer ejercicio en la pizarra: coloca jugadores, materiales y flechas, y gu\xE1rdalo aqu\xED para reutilizarlo en tus sesiones. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 7);
    \u0275\u0275listener("click", function BibliotecaComponent_Conditional_14_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.newExercise());
    });
    \u0275\u0275element(8, "tl-icon", 29);
    \u0275\u0275text(9, " Abrir la pizarra ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 24);
    \u0275\u0275advance(6);
    \u0275\u0275property("size", 18);
  }
}
function BibliotecaComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 28);
    \u0275\u0275element(2, "tl-icon", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 30);
    \u0275\u0275text(4, "Sin resultados");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 31);
    \u0275\u0275text(6, "Prueba con otra b\xFAsqueda o quita el filtro de categor\xEDa.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 17);
    \u0275\u0275listener("click", function BibliotecaComponent_Conditional_15_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clearFilters());
    });
    \u0275\u0275text(8, " Limpiar filtros ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 24);
  }
}
function BibliotecaComponent_Conditional_16_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 32)(1, "a", 33);
    \u0275\u0275element(2, "tl-board-preview", 34);
    \u0275\u0275elementStart(3, "span", 35);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 36)(6, "a", 37);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 38)(9, "span");
    \u0275\u0275element(10, "tl-icon", 39);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275element(13, "tl-icon", 40);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "button", 41);
    \u0275\u0275listener("click", function BibliotecaComponent_Conditional_16_For_2_Template_button_click_15_listener() {
      const exercise_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openMenu(exercise_r8));
    });
    \u0275\u0275element(16, "tl-icon", 42);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const exercise_r8 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(12, _c0, exercise_r8.id));
    \u0275\u0275attribute("aria-label", "Abrir " + exercise_r8.title + " en la pizarra");
    \u0275\u0275advance();
    \u0275\u0275property("doc", exercise_r8.board);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(exercise_r8.category);
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(14, _c0, exercise_r8.id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(exercise_r8.title);
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 14);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", exercise_r8.durationMin, " min");
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 14);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", exercise_r8.playersMin, " jug.");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", "Acciones de " + exercise_r8.title);
    \u0275\u0275advance();
    \u0275\u0275property("size", 18);
  }
}
function BibliotecaComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 11);
    \u0275\u0275repeaterCreate(1, BibliotecaComponent_Conditional_16_For_2_Template, 17, 16, "article", 32, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.filtered());
  }
}
function BibliotecaComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 13)(1, "a", 43);
    \u0275\u0275listener("click", function BibliotecaComponent_Conditional_18_Template_a_click_1_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.menuTarget.set(null));
    });
    \u0275\u0275element(2, "tl-icon", 44);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Abrir en la pizarra");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "button", 45);
    \u0275\u0275listener("click", function BibliotecaComponent_Conditional_18_Template_button_click_5_listener() {
      const exercise_r10 = \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.editDetails(exercise_r10));
    });
    \u0275\u0275element(6, "tl-icon", 46);
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8, "Editar detalles");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 45);
    \u0275\u0275listener("click", function BibliotecaComponent_Conditional_18_Template_button_click_9_listener() {
      const exercise_r10 = \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.duplicate(exercise_r10));
    });
    \u0275\u0275element(10, "tl-icon", 47);
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12, "Duplicar ejercicio");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "button", 48);
    \u0275\u0275listener("click", function BibliotecaComponent_Conditional_18_Template_button_click_13_listener() {
      const exercise_r10 = \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.askDelete(exercise_r10));
    });
    \u0275\u0275element(14, "tl-icon", 19);
    \u0275\u0275elementStart(15, "span");
    \u0275\u0275text(16, "Eliminar ejercicio");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(5, _c0, ctx.id));
    \u0275\u0275advance();
    \u0275\u0275property("size", 18);
    \u0275\u0275advance(4);
    \u0275\u0275property("size", 18);
    \u0275\u0275advance(4);
    \u0275\u0275property("size", 18);
    \u0275\u0275advance(4);
    \u0275\u0275property("size", 18);
  }
}
var BibliotecaComponent = class _BibliotecaComponent {
  store = inject(WorkspaceStore);
  router = inject(Router);
  toast = inject(ToastService);
  search = signal(
    "",
    ...ngDevMode ? [{ debugName: "search" }] : (
      /* istanbul ignore next */
      []
    )
  );
  category = signal(
    "all",
    ...ngDevMode ? [{ debugName: "category" }] : (
      /* istanbul ignore next */
      []
    )
  );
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
  categories = CATEGORIES;
  hasExercises = computed(
    () => this.store.exercises().length > 0,
    ...ngDevMode ? [{ debugName: "hasExercises" }] : (
      /* istanbul ignore next */
      []
    )
  );
  countFor = computed(
    () => {
      const map = /* @__PURE__ */ new Map();
      for (const ex of this.store.exercises()) {
        map.set(ex.category, (map.get(ex.category) ?? 0) + 1);
      }
      return map;
    },
    ...ngDevMode ? [{ debugName: "countFor" }] : (
      /* istanbul ignore next */
      []
    )
  );
  filtered = computed(
    () => {
      const q = this.search().trim().toLowerCase();
      const cat = this.category();
      return this.store.exercises().filter((ex) => {
        if (cat !== "all" && ex.category !== cat)
          return false;
        if (!q)
          return true;
        return ex.title.toLowerCase().includes(q) || ex.tags.some((tag) => tag.toLowerCase().includes(q)) || ex.objective.toLowerCase().includes(q);
      });
    },
    ...ngDevMode ? [{ debugName: "filtered" }] : (
      /* istanbul ignore next */
      []
    )
  );
  newExercise() {
    void this.router.navigateByUrl("/pizarra");
  }
  openMenu(exercise) {
    this.menuTarget.set(exercise);
  }
  editDetails(exercise) {
    this.menuTarget.set(null);
    void this.router.navigate(["/pizarra", exercise.id], { queryParams: { detalles: "1" } });
  }
  duplicate(exercise) {
    const copy = this.store.duplicateExercise(exercise.id);
    this.menuTarget.set(null);
    if (copy)
      this.toast.show("Ejercicio duplicado", "success");
  }
  askDelete(exercise) {
    this.menuTarget.set(null);
    this.deleteTarget.set(exercise);
  }
  confirmDelete() {
    const target = this.deleteTarget();
    if (!target)
      return;
    this.store.deleteExercise(target.id);
    this.deleteTarget.set(null);
    this.toast.show("Ejercicio eliminado");
  }
  clearFilters() {
    this.search.set("");
    this.category.set("all");
  }
  static \u0275fac = function BibliotecaComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _BibliotecaComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BibliotecaComponent, selectors: [["tl-biblioteca"]], decls: 32, vars: 12, consts: [[1, "page"], [1, "page-head"], [1, "page-head__main"], [1, "eyebrow"], [1, "page-head__title"], [1, "page-sub"], [1, "page-head__actions"], ["type", "button", 1, "btn", "btn--primary", 3, "click"], ["name", "plus", 3, "size"], ["aria-label", "Buscar y filtrar ejercicios", 1, "library-tools"], [1, "empty"], ["aria-label", "Ejercicios guardados", 1, "exercise-grid"], ["eyebrow", "Acciones del ejercicio", 3, "closed", "open", "title"], [1, "menu-sheet"], ["title", "\xBFEliminar ejercicio?", "eyebrow", "Esta acci\xF3n no se puede deshacer", 3, "closed", "open"], [1, "confirm-body"], [1, "sheet-actions"], ["type", "button", 1, "btn", "btn--outline", 3, "click"], ["type", "button", 1, "btn", "btn--danger-solid", 3, "click"], ["name", "trash", 3, "size"], [1, "search-box"], ["name", "search", 3, "size"], [1, "sr-only"], ["type", "search", "placeholder", "Buscar por t\xEDtulo, objetivo o etiqueta\u2026", 3, "input", "value"], ["role", "group", "aria-label", "Filtrar por categor\xEDa", 1, "filters"], ["type", "button", 1, "chip", 3, "click"], [1, "chip__count"], ["type", "button", 1, "chip", 3, "chip--active"], [1, "empty__icon"], ["name", "pitch", 3, "size"], [1, "empty__title"], [1, "empty__text"], [1, "exercise-card", "card"], [1, "exercise-card__thumb", 3, "routerLink"], [3, "doc"], [1, "exercise-card__category"], [1, "exercise-card__body"], [1, "exercise-card__title", 3, "routerLink"], [1, "exercise-card__meta", "tabular"], ["name", "clock", 3, "size"], ["name", "users", 3, "size"], ["type", "button", 1, "btn", "btn--ghost", "btn--icon", "btn--sm", "exercise-card__more", 3, "click"], ["name", "more", 3, "size"], [1, "menu-sheet__item", 3, "click", "routerLink"], ["name", "edit", 3, "size"], ["type", "button", 1, "menu-sheet__item", 3, "click"], ["name", "sliders", 3, "size"], ["name", "copy", 3, "size"], ["type", "button", 1, "menu-sheet__item", "menu-sheet__item--danger", 3, "click"]], template: function BibliotecaComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "div", 2)(3, "p", 3);
      \u0275\u0275text(4, "Biblioteca");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "h1", 4);
      \u0275\u0275text(6, "Tus ejercicios");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p", 5);
      \u0275\u0275text(8);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div", 6)(10, "button", 7);
      \u0275\u0275listener("click", function BibliotecaComponent_Template_button_click_10_listener() {
        return ctx.newExercise();
      });
      \u0275\u0275element(11, "tl-icon", 8);
      \u0275\u0275text(12, " Nuevo ejercicio ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(13, BibliotecaComponent_Conditional_13_Template, 13, 5, "section", 9);
      \u0275\u0275conditionalCreate(14, BibliotecaComponent_Conditional_14_Template, 10, 2, "div", 10)(15, BibliotecaComponent_Conditional_15_Template, 9, 1, "div", 10)(16, BibliotecaComponent_Conditional_16_Template, 3, 0, "section", 11);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "tl-sheet", 12);
      \u0275\u0275listener("closed", function BibliotecaComponent_Template_tl_sheet_closed_17_listener() {
        return ctx.menuTarget.set(null);
      });
      \u0275\u0275conditionalCreate(18, BibliotecaComponent_Conditional_18_Template, 17, 7, "div", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "tl-sheet", 14);
      \u0275\u0275listener("closed", function BibliotecaComponent_Template_tl_sheet_closed_19_listener() {
        return ctx.deleteTarget.set(null);
      });
      \u0275\u0275elementStart(20, "div", 15)(21, "p");
      \u0275\u0275text(22, " Se eliminar\xE1 ");
      \u0275\u0275elementStart(23, "strong");
      \u0275\u0275text(24);
      \u0275\u0275elementEnd();
      \u0275\u0275text(25, " de tu biblioteca y de la pizarra. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "div", 16)(27, "button", 17);
      \u0275\u0275listener("click", function BibliotecaComponent_Template_button_click_27_listener() {
        return ctx.deleteTarget.set(null);
      });
      \u0275\u0275text(28, " Cancelar ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "button", 18);
      \u0275\u0275listener("click", function BibliotecaComponent_Template_button_click_29_listener() {
        return ctx.confirmDelete();
      });
      \u0275\u0275element(30, "tl-icon", 19);
      \u0275\u0275text(31, " Eliminar ");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      let tmp_6_0;
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate3(" ", ctx.store.exercises().length, " ", ctx.store.exercises().length === 1 ? "ejercicio guardado" : "ejercicios guardados", " en ", ctx.store.team()?.name, ". Abre uno para editarlo en la pizarra. ");
      \u0275\u0275advance(3);
      \u0275\u0275property("size", 18);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.hasExercises() ? 13 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(!ctx.hasExercises() ? 14 : ctx.filtered().length === 0 ? 15 : 16);
      \u0275\u0275advance(3);
      \u0275\u0275property("open", !!ctx.menuTarget())("title", ctx.menuTarget()?.title ?? "");
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_6_0 = ctx.menuTarget()) ? 18 : -1, tmp_6_0);
      \u0275\u0275advance();
      \u0275\u0275property("open", !!ctx.deleteTarget());
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.deleteTarget()?.title);
      \u0275\u0275advance(6);
      \u0275\u0275property("size", 17);
    }
  }, dependencies: [RouterLink, IconComponent, SheetComponent, BoardPreviewComponent], styles: ["\n.library-tools[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--%NS%space-3);\n}\n.search-box[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  max-width: 520px;\n  min-height: var(--%NS%control-lg);\n  padding: 0 14px;\n  border: 1px solid var(--%NS%line-strong);\n  border-radius: var(--%NS%radius-sm);\n  background: var(--%NS%surface);\n  color: var(--%NS%muted);\n}\n.search-box[_ngcontent-%COMP%]:focus-within {\n  border-color: var(--%NS%brand);\n  box-shadow: 0 0 0 3px var(--%NS%brand-tint);\n}\n.search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  border: 0;\n  outline: 0;\n  background: transparent;\n  color: var(--%NS%text);\n  font-size: var(--%NS%fs-sm);\n}\n.filters[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.chip__count[_ngcontent-%COMP%] {\n  font-variant-numeric: tabular-nums;\n  opacity: 0.65;\n}\n.exercise-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));\n  gap: var(--%NS%space-4);\n}\n.exercise-card[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  transition:\n    transform 0.16s ease,\n    box-shadow 0.16s ease,\n    border-color 0.16s ease;\n}\n.exercise-card[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%line-strong);\n  box-shadow: var(--%NS%shadow-sm);\n  transform: translateY(-2px);\n}\n.exercise-card__thumb[_ngcontent-%COMP%] {\n  position: relative;\n  display: block;\n  aspect-ratio: 16/10;\n  background: #0d1a15;\n  overflow: hidden;\n}\n.exercise-card__category[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 10px;\n  left: 10px;\n  padding: 4px 9px;\n  border-radius: var(--%NS%radius-pill);\n  background: rgba(14, 31, 24, 0.78);\n  color: var(--%NS%paper);\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.04em;\n  -webkit-backdrop-filter: blur(6px);\n  backdrop-filter: blur(6px);\n}\n.exercise-card__body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  padding: 14px 16px 16px;\n  padding-right: 46px;\n}\n.exercise-card__title[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 23px;\n  font-weight: 700;\n  line-height: 1.02;\n  color: var(--%NS%text);\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.exercise-card__title[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%brand);\n}\n.exercise-card__meta[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  color: var(--%NS%muted);\n  font-size: var(--%NS%fs-xs);\n  font-weight: 500;\n}\n.exercise-card__meta[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n}\n.exercise-card__more[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 8px;\n  bottom: 14px;\n}\n.menu-sheet[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  margin: calc(var(--%NS%space-2) * -1);\n}\n.menu-sheet__item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-height: 48px;\n  padding: 0 12px;\n  border: 0;\n  border-radius: var(--%NS%radius-sm);\n  background: transparent;\n  color: var(--%NS%text);\n  font-size: var(--%NS%fs-sm);\n  font-weight: 600;\n  text-align: left;\n}\n.menu-sheet__item[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%surface-2);\n}\n.menu-sheet__item--danger[_ngcontent-%COMP%] {\n  color: var(--%NS%danger);\n}\n.menu-sheet__item--%NS%danger[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%danger-tint);\n}\n.confirm-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--%NS%space-4);\n  color: var(--%NS%text-2);\n  line-height: 1.55;\n}\n.sheet-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--%NS%space-2);\n}\n@media (max-width: 720px) {\n  .exercise-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 10px;\n  }\n  .exercise-card[_ngcontent-%COMP%] {\n    flex-direction: row;\n    align-items: stretch;\n    border-radius: var(--%NS%radius-md);\n  }\n  .exercise-card[_ngcontent-%COMP%]:hover {\n    transform: none;\n  }\n  .exercise-card__thumb[_ngcontent-%COMP%] {\n    width: 118px;\n    flex: none;\n    aspect-ratio: auto;\n    min-height: 86px;\n  }\n  .exercise-card__body[_ngcontent-%COMP%] {\n    padding: 12px 46px 12px 12px;\n    justify-content: center;\n    gap: 4px;\n  }\n  .exercise-card__title[_ngcontent-%COMP%] {\n    font-size: 19px;\n  }\n  .exercise-card__meta[_ngcontent-%COMP%] {\n    gap: 8px;\n    font-size: 11px;\n  }\n  .exercise-card__meta[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n    gap: 3px;\n  }\n  .exercise-card__category[_ngcontent-%COMP%] {\n    top: 6px;\n    left: 6px;\n    padding: 2px 6px;\n    font-size: 9px;\n  }\n  .exercise-card__more[_ngcontent-%COMP%] {\n    right: 4px;\n    bottom: auto;\n    top: 50%;\n    width: 44px;\n    min-height: 44px;\n    transform: translateY(-50%);\n  }\n  .sheet-actions[_ngcontent-%COMP%] {\n    flex-direction: column-reverse;\n  }\n  .sheet-actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BibliotecaComponent, [{
    type: Component,
    args: [{ selector: "tl-biblioteca", standalone: true, imports: [RouterLink, IconComponent, SheetComponent, BoardPreviewComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="page">
  <header class="page-head">
    <div class="page-head__main">
      <p class="eyebrow">Biblioteca</p>
      <h1 class="page-head__title">Tus ejercicios</h1>
      <p class="page-sub">
        {{ store.exercises().length }}
        {{ store.exercises().length === 1 ? 'ejercicio guardado' : 'ejercicios guardados' }} en
        {{ store.team()?.name }}. Abre uno para editarlo en la pizarra.
      </p>
    </div>
    <div class="page-head__actions">
      <button type="button" class="btn btn--primary" (click)="newExercise()">
        <tl-icon name="plus" [size]="18" />
        Nuevo ejercicio
      </button>
    </div>
  </header>

  @if (hasExercises()) {
    <section class="library-tools" aria-label="Buscar y filtrar ejercicios">
      <label class="search-box">
        <tl-icon name="search" [size]="18" />
        <span class="sr-only">Buscar ejercicios</span>
        <input
          type="search"
          placeholder="Buscar por t\xEDtulo, objetivo o etiqueta\u2026"
          [value]="search()"
          (input)="search.set($any($event.target).value)"
        />
      </label>
      <div class="filters" role="group" aria-label="Filtrar por categor\xEDa">
        <button
          type="button"
          class="chip"
          [class.chip--active]="category() === 'all'"
          (click)="category.set('all')"
        >
          Todas
          <span class="chip__count">{{ store.exercises().length }}</span>
        </button>
        @for (cat of categories; track cat) {
          @if (countFor().get(cat)) {
            <button
              type="button"
              class="chip"
              [class.chip--active]="category() === cat"
              (click)="category.set(cat)"
            >
              {{ cat }}
              <span class="chip__count">{{ countFor().get(cat) }}</span>
            </button>
          }
        }
      </div>
    </section>
  }

  @if (!hasExercises()) {
    <div class="empty">
      <div class="empty__icon"><tl-icon name="pitch" [size]="24" /></div>
      <h2 class="empty__title">Tu biblioteca est\xE1 vac\xEDa</h2>
      <p class="empty__text">
        Dise\xF1a tu primer ejercicio en la pizarra: coloca jugadores, materiales y flechas, y gu\xE1rdalo
        aqu\xED para reutilizarlo en tus sesiones.
      </p>
      <button type="button" class="btn btn--primary" (click)="newExercise()">
        <tl-icon name="pitch" [size]="18" />
        Abrir la pizarra
      </button>
    </div>
  } @else if (filtered().length === 0) {
    <div class="empty">
      <div class="empty__icon"><tl-icon name="search" [size]="24" /></div>
      <h2 class="empty__title">Sin resultados</h2>
      <p class="empty__text">Prueba con otra b\xFAsqueda o quita el filtro de categor\xEDa.</p>
      <button type="button" class="btn btn--outline" (click)="clearFilters()">
        Limpiar filtros
      </button>
    </div>
  } @else {
    <section class="exercise-grid" aria-label="Ejercicios guardados">
      @for (exercise of filtered(); track exercise.id) {
        <article class="exercise-card card">
          <a
            class="exercise-card__thumb"
            [routerLink]="['/pizarra', exercise.id]"
            [attr.aria-label]="'Abrir ' + exercise.title + ' en la pizarra'"
          >
            <tl-board-preview [doc]="exercise.board" />
            <span class="exercise-card__category">{{ exercise.category }}</span>
          </a>
          <div class="exercise-card__body">
            <a class="exercise-card__title" [routerLink]="['/pizarra', exercise.id]">{{
              exercise.title
            }}</a>
            <p class="exercise-card__meta tabular">
              <span><tl-icon name="clock" [size]="14" /> {{ exercise.durationMin }} min</span>
              <span><tl-icon name="users" [size]="14" /> {{ exercise.playersMin }} jug.</span>
            </p>
          </div>
          <button
            type="button"
            class="btn btn--ghost btn--icon btn--sm exercise-card__more"
            (click)="openMenu(exercise)"
            [attr.aria-label]="'Acciones de ' + exercise.title"
          >
            <tl-icon name="more" [size]="18" />
          </button>
        </article>
      }
    </section>
  }
</div>

<tl-sheet
  [open]="!!menuTarget()"
  [title]="menuTarget()?.title ?? ''"
  eyebrow="Acciones del ejercicio"
  (closed)="menuTarget.set(null)"
>
  @if (menuTarget(); as exercise) {
    <div class="menu-sheet">
      <a
        class="menu-sheet__item"
        [routerLink]="['/pizarra', exercise.id]"
        (click)="menuTarget.set(null)"
      >
        <tl-icon name="edit" [size]="18" />
        <span>Abrir en la pizarra</span>
      </a>
      <button type="button" class="menu-sheet__item" (click)="editDetails(exercise)">
        <tl-icon name="sliders" [size]="18" />
        <span>Editar detalles</span>
      </button>
      <button type="button" class="menu-sheet__item" (click)="duplicate(exercise)">
        <tl-icon name="copy" [size]="18" />
        <span>Duplicar ejercicio</span>
      </button>
      <button
        type="button"
        class="menu-sheet__item menu-sheet__item--danger"
        (click)="askDelete(exercise)"
      >
        <tl-icon name="trash" [size]="18" />
        <span>Eliminar ejercicio</span>
      </button>
    </div>
  }
</tl-sheet>

<tl-sheet
  [open]="!!deleteTarget()"
  title="\xBFEliminar ejercicio?"
  eyebrow="Esta acci\xF3n no se puede deshacer"
  (closed)="deleteTarget.set(null)"
>
  <div class="confirm-body">
    <p>
      Se eliminar\xE1 <strong>{{ deleteTarget()?.title }}</strong> de tu biblioteca y de la pizarra.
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
`, styles: ["/* projects/trainlab/src/app/features/biblioteca/biblioteca.component.scss */\n.library-tools {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.search-box {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  max-width: 520px;\n  min-height: var(--control-lg);\n  padding: 0 14px;\n  border: 1px solid var(--line-strong);\n  border-radius: var(--radius-sm);\n  background: var(--surface);\n  color: var(--muted);\n}\n.search-box:focus-within {\n  border-color: var(--brand);\n  box-shadow: 0 0 0 3px var(--brand-tint);\n}\n.search-box input {\n  width: 100%;\n  border: 0;\n  outline: 0;\n  background: transparent;\n  color: var(--text);\n  font-size: var(--fs-sm);\n}\n.filters {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.chip__count {\n  font-variant-numeric: tabular-nums;\n  opacity: 0.65;\n}\n.exercise-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));\n  gap: var(--space-4);\n}\n.exercise-card {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  transition:\n    transform 0.16s ease,\n    box-shadow 0.16s ease,\n    border-color 0.16s ease;\n}\n.exercise-card:hover {\n  border-color: var(--line-strong);\n  box-shadow: var(--shadow-sm);\n  transform: translateY(-2px);\n}\n.exercise-card__thumb {\n  position: relative;\n  display: block;\n  aspect-ratio: 16/10;\n  background: #0d1a15;\n  overflow: hidden;\n}\n.exercise-card__category {\n  position: absolute;\n  top: 10px;\n  left: 10px;\n  padding: 4px 9px;\n  border-radius: var(--radius-pill);\n  background: rgba(14, 31, 24, 0.78);\n  color: var(--paper);\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.04em;\n  -webkit-backdrop-filter: blur(6px);\n  backdrop-filter: blur(6px);\n}\n.exercise-card__body {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  padding: 14px 16px 16px;\n  padding-right: 46px;\n}\n.exercise-card__title {\n  font-family: var(--font-display);\n  font-size: 23px;\n  font-weight: 700;\n  line-height: 1.02;\n  color: var(--text);\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.exercise-card__title:hover {\n  color: var(--brand);\n}\n.exercise-card__meta {\n  display: flex;\n  gap: 12px;\n  color: var(--muted);\n  font-size: var(--fs-xs);\n  font-weight: 500;\n}\n.exercise-card__meta span {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n}\n.exercise-card__more {\n  position: absolute;\n  right: 8px;\n  bottom: 14px;\n}\n.menu-sheet {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  margin: calc(var(--space-2) * -1);\n}\n.menu-sheet__item {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-height: 48px;\n  padding: 0 12px;\n  border: 0;\n  border-radius: var(--radius-sm);\n  background: transparent;\n  color: var(--text);\n  font-size: var(--fs-sm);\n  font-weight: 600;\n  text-align: left;\n}\n.menu-sheet__item:hover {\n  background: var(--surface-2);\n}\n.menu-sheet__item--danger {\n  color: var(--danger);\n}\n.menu-sheet__item--danger:hover {\n  background: var(--danger-tint);\n}\n.confirm-body {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  color: var(--text-2);\n  line-height: 1.55;\n}\n.sheet-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n@media (max-width: 720px) {\n  .exercise-grid {\n    grid-template-columns: 1fr;\n    gap: 10px;\n  }\n  .exercise-card {\n    flex-direction: row;\n    align-items: stretch;\n    border-radius: var(--radius-md);\n  }\n  .exercise-card:hover {\n    transform: none;\n  }\n  .exercise-card__thumb {\n    width: 118px;\n    flex: none;\n    aspect-ratio: auto;\n    min-height: 86px;\n  }\n  .exercise-card__body {\n    padding: 12px 46px 12px 12px;\n    justify-content: center;\n    gap: 4px;\n  }\n  .exercise-card__title {\n    font-size: 19px;\n  }\n  .exercise-card__meta {\n    gap: 8px;\n    font-size: 11px;\n  }\n  .exercise-card__meta span {\n    gap: 3px;\n  }\n  .exercise-card__category {\n    top: 6px;\n    left: 6px;\n    padding: 2px 6px;\n    font-size: 9px;\n  }\n  .exercise-card__more {\n    right: 4px;\n    bottom: auto;\n    top: 50%;\n    width: 44px;\n    min-height: 44px;\n    transform: translateY(-50%);\n  }\n  .sheet-actions {\n    flex-direction: column-reverse;\n  }\n  .sheet-actions .btn {\n    width: 100%;\n  }\n}\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BibliotecaComponent, { className: "BibliotecaComponent", filePath: "projects/trainlab/src/app/features/biblioteca/biblioteca.component.ts", lineNumber: 20 });
})();
export {
  BibliotecaComponent
};

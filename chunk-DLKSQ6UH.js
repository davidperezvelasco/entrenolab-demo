import {
  SheetComponent,
  ToastService
} from "./chunk-2HH6LCVI.js";
import {
  POSITION_LABEL,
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
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-3NWPBVNG.js";

// projects/trainlab/src/app/features/equipo/equipo.component.ts
var _forTrack0 = ($index, $item) => $item.value;
var _forTrack1 = ($index, $item) => $item.id;
function EquipoComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" \xB7 ", ctx_r0.store.players().length - ctx_r0.store.activePlayers().length, " inactivos ");
  }
}
function EquipoComponent_For_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 40);
    \u0275\u0275listener("click", function EquipoComponent_For_22_Template_button_click_0_listener() {
      const option_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.filter.set(option_r3.value));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const option_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("chip--active", ctx_r0.filter() === option_r3.value);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", option_r3.label, " ");
  }
}
function EquipoComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 16)(1, "div", 41);
    \u0275\u0275element(2, "tl-icon", 42);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 43);
    \u0275\u0275text(4, "A\xFAn no hay jugadores");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 44);
    \u0275\u0275text(6, " A\xF1ade a tu plantilla para tener dorsales, posiciones y disponibilidad a mano cuando prepares sesiones o pizarras. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 7);
    \u0275\u0275listener("click", function EquipoComponent_Conditional_23_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.openAdd());
    });
    \u0275\u0275element(8, "tl-icon", 8);
    \u0275\u0275text(9, " A\xF1adir primer jugador ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 24);
    \u0275\u0275advance(6);
    \u0275\u0275property("size", 18);
  }
}
function EquipoComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 16)(1, "div", 41);
    \u0275\u0275element(2, "tl-icon", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 43);
    \u0275\u0275text(4, "Sin resultados");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 44);
    \u0275\u0275text(6, "No hay jugadores que coincidan con esa b\xFAsqueda o filtro.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 33);
    \u0275\u0275listener("click", function EquipoComponent_Conditional_24_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      ctx_r0.search.set("");
      return \u0275\u0275resetView(ctx_r0.filter.set("all"));
    });
    \u0275\u0275text(8, " Limpiar filtros ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 24);
  }
}
function EquipoComponent_Conditional_25_For_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 47)(1, "span", 48);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 49)(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 50);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "span", 51);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 52);
    \u0275\u0275element(11, "i");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 53)(14, "button", 54);
    \u0275\u0275listener("click", function EquipoComponent_Conditional_25_For_12_Template_button_click_14_listener() {
      const player_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openEdit(player_r7));
    });
    \u0275\u0275element(15, "tl-icon", 55);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "button", 56);
    \u0275\u0275listener("click", function EquipoComponent_Conditional_25_For_12_Template_button_click_16_listener() {
      const player_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.deleteTarget.set(player_r7));
    });
    \u0275\u0275element(17, "tl-icon", 39);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const player_r7 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("roster__row--inactive", !player_r7.active);
    \u0275\u0275advance();
    \u0275\u0275classProp("number-badge--empty", player_r7.number === null);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", player_r7.number ?? "\u2013", " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(player_r7.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", ctx_r0.positionLabel(player_r7.position), " \xB7 ", player_r7.active ? "Activo" : "Inactivo", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.positionLabel(player_r7.position));
    \u0275\u0275advance();
    \u0275\u0275classProp("status-pill--off", !player_r7.active);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", player_r7.active ? "Activo" : "Inactivo", " ");
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", "Editar a " + player_r7.name);
    \u0275\u0275advance();
    \u0275\u0275property("size", 17);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", "Eliminar a " + player_r7.name);
    \u0275\u0275advance();
    \u0275\u0275property("size", 17);
  }
}
function EquipoComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 17)(1, "div", 45)(2, "span");
    \u0275\u0275text(3, "Dorsal");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "Jugador");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7, "Posici\xF3n");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span");
    \u0275\u0275text(9, "Estado");
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "span");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(11, EquipoComponent_Conditional_25_For_12_Template, 18, 16, "article", 46, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(11);
    \u0275\u0275repeater(ctx_r0.filtered());
  }
}
function EquipoComponent_For_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const option_r8 = ctx.$implicit;
    \u0275\u0275property("value", option_r8.value);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(option_r8.label);
  }
}
function EquipoComponent_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.formError());
  }
}
var EquipoComponent = class _EquipoComponent {
  store = inject(WorkspaceStore);
  toast = inject(ToastService);
  positionOptions = [
    { value: "GK", label: "Portero" },
    { value: "DF", label: "Defensa" },
    { value: "MF", label: "Medio" },
    { value: "FW", label: "Delantero" }
  ];
  filters = [
    { value: "all", label: "Todos" },
    { value: "GK", label: "Porteros" },
    { value: "DF", label: "Defensas" },
    { value: "MF", label: "Medios" },
    { value: "FW", label: "Delanteros" }
  ];
  search = signal(
    "",
    ...ngDevMode ? [{ debugName: "search" }] : (
      /* istanbul ignore next */
      []
    )
  );
  filter = signal(
    "all",
    ...ngDevMode ? [{ debugName: "filter" }] : (
      /* istanbul ignore next */
      []
    )
  );
  filtered = computed(
    () => {
      const q = this.search().trim().toLowerCase();
      const f = this.filter();
      return this.store.players().filter((player) => {
        if (f !== "all" && player.position !== f)
          return false;
        if (!q)
          return true;
        const number = player.number !== null ? String(player.number) : "";
        return player.name.toLowerCase().includes(q) || number.includes(q);
      });
    },
    ...ngDevMode ? [{ debugName: "filtered" }] : (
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
  formName = signal(
    "",
    ...ngDevMode ? [{ debugName: "formName" }] : (
      /* istanbul ignore next */
      []
    )
  );
  formNumber = signal(
    "",
    ...ngDevMode ? [{ debugName: "formNumber" }] : (
      /* istanbul ignore next */
      []
    )
  );
  formPosition = signal(
    "MF",
    ...ngDevMode ? [{ debugName: "formPosition" }] : (
      /* istanbul ignore next */
      []
    )
  );
  formActive = signal(
    true,
    ...ngDevMode ? [{ debugName: "formActive" }] : (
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
  formError = computed(
    () => {
      if (!this.submitted())
        return "";
      if (this.formName().trim().length < 2)
        return "Escribe el nombre del jugador.";
      const raw = this.formNumber().trim();
      if (raw.length > 0) {
        const num = Number(raw);
        if (!Number.isInteger(num) || num < 1 || num > 99)
          return "El dorsal debe estar entre 1 y 99.";
        const duplicate = this.formActive() && this.store.players().some((p) => p.id !== this.editingId() && p.active && p.number === num);
        if (duplicate)
          return "Ese dorsal ya est\xE1 asignado en este equipo.";
      }
      return "";
    },
    ...ngDevMode ? [{ debugName: "formError" }] : (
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
  positionLabel(position) {
    return position ? POSITION_LABEL[position] : "Sin posici\xF3n";
  }
  initials(name) {
    return name.split(/\s+/).slice(0, 2).map((part) => part.charAt(0).toUpperCase()).join("");
  }
  openAdd() {
    this.editingId.set(null);
    this.formName.set("");
    const used = new Set(this.store.players().map((p) => p.number ?? 0));
    let next = 1;
    while (used.has(next) && next < 100)
      next++;
    this.formNumber.set(next < 100 ? String(next) : "");
    this.formPosition.set("MF");
    this.formActive.set(true);
    this.submitted.set(false);
    this.sheetOpen.set(true);
  }
  openEdit(player) {
    this.editingId.set(player.id);
    this.formName.set(player.name);
    this.formNumber.set(player.number !== null ? String(player.number) : "");
    this.formPosition.set(player.position);
    this.formActive.set(player.active);
    this.submitted.set(false);
    this.sheetOpen.set(true);
  }
  closeSheet() {
    this.sheetOpen.set(false);
  }
  save(event) {
    event.preventDefault();
    this.submitted.set(true);
    if (this.formError())
      return;
    const raw = this.formNumber().trim();
    const number = raw.length > 0 ? Number(raw) : null;
    const payload = {
      name: this.formName().trim(),
      number,
      position: this.formPosition(),
      active: this.formActive()
    };
    const editingId = this.editingId();
    if (editingId) {
      this.store.updatePlayer(editingId, payload);
      this.toast.show("Jugador actualizado", "success");
    } else {
      this.store.addPlayer(payload);
      this.toast.show("Jugador a\xF1adido", "success");
    }
    this.sheetOpen.set(false);
  }
  confirmDelete() {
    const target = this.deleteTarget();
    if (!target)
      return;
    this.store.deletePlayer(target.id);
    this.deleteTarget.set(null);
    this.toast.show("Jugador eliminado");
  }
  static \u0275fac = function EquipoComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EquipoComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EquipoComponent, selectors: [["tl-equipo"]], decls: 70, vars: 23, consts: [[1, "page"], [1, "page-head"], [1, "page-head__main"], [1, "eyebrow"], [1, "page-head__title"], [1, "page-sub"], [1, "page-head__actions"], ["type", "button", 1, "btn", "btn--primary", 3, "click"], ["name", "plus", 3, "size"], ["aria-label", "Buscar y filtrar jugadores", 1, "roster-tools"], [1, "search-box"], ["name", "search", 3, "size"], [1, "sr-only"], ["type", "search", "placeholder", "Buscar por nombre o dorsal\u2026", 3, "input", "value"], ["role", "group", "aria-label", "Filtrar por posici\xF3n", 1, "filters"], ["type", "button", 1, "chip", 3, "chip--active"], [1, "empty"], ["aria-label", "Jugadores", 1, "roster", "card"], [3, "closed", "open", "title", "eyebrow"], ["novalidate", "", 1, "player-form", 3, "submit"], [1, "field"], ["for", "player-name", 1, "field__label"], ["id", "player-name", "placeholder", "Nombre y apellido", 1, "input", 3, "input", "value"], [1, "player-form__row"], ["for", "player-number", 1, "field__label"], ["id", "player-number", "inputmode", "numeric", "placeholder", "Sin dorsal", 1, "input", "tabular", 3, "input", "value"], ["for", "player-position", 1, "field__label"], ["id", "player-position", 1, "select", 3, "change", "value"], [3, "value"], [1, "check-row"], ["type", "checkbox", 3, "change", "checked"], ["role", "alert", 1, "field__error"], [1, "sheet-actions"], ["type", "button", 1, "btn", "btn--outline", 3, "click"], ["type", "submit", 1, "btn", "btn--primary"], ["name", "check", 3, "size"], ["title", "\xBFEliminar jugador?", "eyebrow", "Esta acci\xF3n no se puede deshacer", 3, "closed", "open"], [1, "confirm-body"], ["type", "button", 1, "btn", "btn--danger-solid", 3, "click"], ["name", "trash", 3, "size"], ["type", "button", 1, "chip", 3, "click"], [1, "empty__icon"], ["name", "users", 3, "size"], [1, "empty__title"], [1, "empty__text"], ["aria-hidden", "true", 1, "roster__head"], [1, "roster__row", 3, "roster__row--inactive"], [1, "roster__row"], [1, "number-badge", "tabular"], [1, "roster__player"], [1, "roster__mobile-meta"], [1, "position-pill"], [1, "status-pill"], [1, "roster__actions"], ["type", "button", 1, "btn", "btn--ghost", "btn--icon", "btn--sm", 3, "click"], ["name", "edit", 3, "size"], ["type", "button", 1, "btn", "btn--ghost", "btn--icon", "btn--sm", "roster__delete", 3, "click"]], template: function EquipoComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "div", 2)(3, "p", 3);
      \u0275\u0275text(4, "Equipo");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "h1", 4);
      \u0275\u0275text(6, "Plantilla");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p", 5);
      \u0275\u0275text(8);
      \u0275\u0275conditionalCreate(9, EquipoComponent_Conditional_9_Template, 1, 1);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(10, "div", 6)(11, "button", 7);
      \u0275\u0275listener("click", function EquipoComponent_Template_button_click_11_listener() {
        return ctx.openAdd();
      });
      \u0275\u0275element(12, "tl-icon", 8);
      \u0275\u0275text(13, " A\xF1adir jugador ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(14, "section", 9)(15, "label", 10);
      \u0275\u0275element(16, "tl-icon", 11);
      \u0275\u0275elementStart(17, "span", 12);
      \u0275\u0275text(18, "Buscar por nombre o dorsal");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "input", 13);
      \u0275\u0275listener("input", function EquipoComponent_Template_input_input_19_listener($event) {
        return ctx.search.set($event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(20, "div", 14);
      \u0275\u0275repeaterCreate(21, EquipoComponent_For_22_Template, 2, 3, "button", 15, _forTrack0);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(23, EquipoComponent_Conditional_23_Template, 10, 2, "div", 16)(24, EquipoComponent_Conditional_24_Template, 9, 1, "div", 16)(25, EquipoComponent_Conditional_25_Template, 13, 0, "section", 17);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "tl-sheet", 18);
      \u0275\u0275listener("closed", function EquipoComponent_Template_tl_sheet_closed_26_listener() {
        return ctx.closeSheet();
      });
      \u0275\u0275elementStart(27, "form", 19);
      \u0275\u0275listener("submit", function EquipoComponent_Template_form_submit_27_listener($event) {
        return ctx.save($event);
      });
      \u0275\u0275elementStart(28, "div", 20)(29, "label", 21);
      \u0275\u0275text(30, "Nombre *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "input", 22);
      \u0275\u0275listener("input", function EquipoComponent_Template_input_input_31_listener($event) {
        return ctx.formName.set($event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(32, "div", 23)(33, "div", 20)(34, "label", 24);
      \u0275\u0275text(35, "Dorsal");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "input", 25);
      \u0275\u0275listener("input", function EquipoComponent_Template_input_input_36_listener($event) {
        return ctx.formNumber.set($event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(37, "div", 20)(38, "label", 26);
      \u0275\u0275text(39, "Posici\xF3n");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(40, "select", 27);
      \u0275\u0275listener("change", function EquipoComponent_Template_select_change_40_listener($event) {
        return ctx.formPosition.set($event.target.value);
      });
      \u0275\u0275repeaterCreate(41, EquipoComponent_For_42_Template, 2, 2, "option", 28, _forTrack0);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(43, "label", 29)(44, "input", 30);
      \u0275\u0275listener("change", function EquipoComponent_Template_input_change_44_listener($event) {
        return ctx.formActive.set($event.target.checked);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(45, "span")(46, "strong");
      \u0275\u0275text(47, "Disponible");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(48, "small");
      \u0275\u0275text(49, "Los jugadores inactivos se conservan en el historial pero no cuentan en la plantilla activa.");
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(50, EquipoComponent_Conditional_50_Template, 2, 1, "p", 31);
      \u0275\u0275elementStart(51, "div", 32)(52, "button", 33);
      \u0275\u0275listener("click", function EquipoComponent_Template_button_click_52_listener() {
        return ctx.closeSheet();
      });
      \u0275\u0275text(53, "Cancelar");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(54, "button", 34);
      \u0275\u0275element(55, "tl-icon", 35);
      \u0275\u0275text(56);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(57, "tl-sheet", 36);
      \u0275\u0275listener("closed", function EquipoComponent_Template_tl_sheet_closed_57_listener() {
        return ctx.deleteTarget.set(null);
      });
      \u0275\u0275elementStart(58, "div", 37)(59, "p");
      \u0275\u0275text(60, " Se eliminar\xE1 a ");
      \u0275\u0275elementStart(61, "strong");
      \u0275\u0275text(62);
      \u0275\u0275elementEnd();
      \u0275\u0275text(63, " de la plantilla. Si solo quieres retirarlo temporalmente, ed\xEDtalo y desmarca \xABDisponible\xBB. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(64, "div", 32)(65, "button", 33);
      \u0275\u0275listener("click", function EquipoComponent_Template_button_click_65_listener() {
        return ctx.deleteTarget.set(null);
      });
      \u0275\u0275text(66, " Cancelar ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(67, "button", 38);
      \u0275\u0275listener("click", function EquipoComponent_Template_button_click_67_listener() {
        return ctx.confirmDelete();
      });
      \u0275\u0275element(68, "tl-icon", 39);
      \u0275\u0275text(69, " Eliminar ");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate1(" ", ctx.store.activePlayers().length, " jugadores activos ");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.store.players().length > ctx.store.activePlayers().length ? 9 : -1);
      \u0275\u0275advance(3);
      \u0275\u0275property("size", 18);
      \u0275\u0275advance(4);
      \u0275\u0275property("size", 18);
      \u0275\u0275advance(3);
      \u0275\u0275property("value", ctx.search());
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.filters);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.store.players().length === 0 ? 23 : ctx.filtered().length === 0 ? 24 : 25);
      \u0275\u0275advance(3);
      \u0275\u0275property("open", ctx.sheetOpen())("title", ctx.editingId() ? "Editar jugador" : "Nuevo jugador")("eyebrow", ctx.editingId() ? "Plantilla" : "Alta r\xE1pida");
      \u0275\u0275advance(5);
      \u0275\u0275classProp("input--error", ctx.submitted() && ctx.formName().trim().length < 2);
      \u0275\u0275property("value", ctx.formName());
      \u0275\u0275advance(5);
      \u0275\u0275classProp("input--error", ctx.formError().includes("dorsal"));
      \u0275\u0275property("value", ctx.formNumber());
      \u0275\u0275advance(4);
      \u0275\u0275property("value", ctx.formPosition());
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.positionOptions);
      \u0275\u0275advance(3);
      \u0275\u0275property("checked", ctx.formActive());
      \u0275\u0275advance(6);
      \u0275\u0275conditional(ctx.formError() ? 50 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275property("size", 18);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.editingId() ? "Guardar cambios" : "A\xF1adir jugador", " ");
      \u0275\u0275advance();
      \u0275\u0275property("open", !!ctx.deleteTarget());
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.deleteTarget()?.name);
      \u0275\u0275advance(6);
      \u0275\u0275property("size", 17);
    }
  }, dependencies: [IconComponent, SheetComponent], styles: ["\n.roster-tools[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: var(--%NS%space-3);\n}\n.search-box[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex: 1 1 280px;\n  max-width: 420px;\n  min-height: var(--%NS%control-lg);\n  padding: 0 14px;\n  border: 1px solid var(--%NS%line-strong);\n  border-radius: var(--%NS%radius-sm);\n  background: var(--%NS%surface);\n  color: var(--%NS%muted);\n}\n.search-box[_ngcontent-%COMP%]:focus-within {\n  border-color: var(--%NS%brand);\n  box-shadow: 0 0 0 3px var(--%NS%brand-tint);\n}\n.search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  border: 0;\n  outline: 0;\n  background: transparent;\n  color: var(--%NS%text);\n  font-size: var(--%NS%fs-sm);\n}\n.filters[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.roster[_ngcontent-%COMP%] {\n  overflow: hidden;\n}\n.roster__head[_ngcontent-%COMP%], \n.roster__row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 68px minmax(0, 1fr) 120px 108px 84px;\n  align-items: center;\n  gap: var(--%NS%space-3);\n  padding: 0 var(--%NS%space-5);\n}\n.roster__head[_ngcontent-%COMP%] {\n  min-height: 40px;\n  background: var(--%NS%surface-2);\n  border-bottom: 1px solid var(--%NS%line);\n  color: var(--%NS%muted);\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.12em;\n  text-transform: uppercase;\n}\n.roster__row[_ngcontent-%COMP%] {\n  min-height: 62px;\n  border-bottom: 1px solid var(--%NS%line);\n}\n.roster__row[_ngcontent-%COMP%]:last-child {\n  border-bottom: 0;\n}\n.roster__row[_ngcontent-%COMP%]:hover {\n  background: #fbfaf6;\n}\n.roster__row--inactive[_ngcontent-%COMP%] {\n  background: #fbfaf6;\n}\n.roster__row--inactive[_ngcontent-%COMP%]   .roster__player[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--%NS%muted);\n  text-decoration: line-through;\n}\n.number-badge[_ngcontent-%COMP%] {\n  display: inline-grid;\n  place-items: center;\n  width: 38px;\n  height: 38px;\n  border-radius: 12px;\n  background: var(--%NS%ink);\n  color: var(--%NS%volt);\n  font-family: var(--%NS%font-display);\n  font-size: 22px;\n  font-weight: 800;\n  line-height: 1;\n}\n.number-badge--empty[_ngcontent-%COMP%] {\n  background: var(--%NS%surface-2);\n  color: var(--%NS%muted);\n}\n.roster__player[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n.roster__player[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: var(--%NS%fs-sm);\n  font-weight: 600;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.roster__mobile-meta[_ngcontent-%COMP%] {\n  display: none;\n  color: var(--%NS%muted);\n  font-size: var(--%NS%fs-xs);\n}\n.position-pill[_ngcontent-%COMP%] {\n  justify-self: start;\n  padding: 4px 10px;\n  border-radius: var(--%NS%radius-pill);\n  background: var(--%NS%brand-tint);\n  color: var(--%NS%brand);\n  font-size: var(--%NS%fs-xs);\n  font-weight: 700;\n}\n.status-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  color: var(--%NS%text-2);\n  font-size: var(--%NS%fs-xs);\n  font-weight: 600;\n}\n.status-pill[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: var(--%NS%success);\n}\n.status-pill--off[_ngcontent-%COMP%] {\n  color: var(--%NS%muted);\n}\n.status-pill--off[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  background: var(--%NS%line-strong);\n}\n.roster__actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 2px;\n}\n.roster__delete[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%danger);\n  background: var(--%NS%danger-tint);\n}\n.player-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--%NS%space-4);\n}\n.player-form__row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 120px minmax(0, 1fr);\n  gap: var(--%NS%space-3);\n}\n.check-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  padding: 12px 14px;\n  border: 1px solid var(--%NS%line);\n  border-radius: var(--%NS%radius-sm);\n  background: var(--%NS%surface-2);\n  cursor: pointer;\n}\n.check-row[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  margin-top: 2px;\n  accent-color: var(--%NS%brand);\n}\n.check-row[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.check-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: var(--%NS%fs-sm);\n}\n.check-row[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--%NS%muted);\n  font-size: var(--%NS%fs-xs);\n  line-height: 1.4;\n}\n.sheet-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--%NS%space-2);\n  margin-top: var(--%NS%space-2);\n}\n.confirm-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--%NS%space-4);\n  color: var(--%NS%text-2);\n  line-height: 1.55;\n}\n@media (max-width: 720px) {\n  .search-box[_ngcontent-%COMP%] {\n    max-width: none;\n  }\n  .roster__head[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .roster__row[_ngcontent-%COMP%] {\n    grid-template-columns: 44px minmax(0, 1fr) auto;\n    gap: 10px;\n    padding: 12px 14px;\n    min-height: 68px;\n  }\n  .position-pill[_ngcontent-%COMP%], \n   .status-pill[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .roster__mobile-meta[_ngcontent-%COMP%] {\n    display: block;\n  }\n  .roster__actions[_ngcontent-%COMP%]   .btn--icon[_ngcontent-%COMP%] {\n    width: 44px;\n    min-height: 44px;\n  }\n  .sheet-actions[_ngcontent-%COMP%] {\n    flex-direction: column-reverse;\n  }\n  .sheet-actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EquipoComponent, [{
    type: Component,
    args: [{ selector: "tl-equipo", standalone: true, imports: [IconComponent, SheetComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="page">
  <header class="page-head">
    <div class="page-head__main">
      <p class="eyebrow">Equipo</p>
      <h1 class="page-head__title">Plantilla</h1>
      <p class="page-sub">
        {{ store.activePlayers().length }} jugadores activos
        @if (store.players().length > store.activePlayers().length) {
          \xB7 {{ store.players().length - store.activePlayers().length }} inactivos
        }
      </p>
    </div>
    <div class="page-head__actions">
      <button type="button" class="btn btn--primary" (click)="openAdd()">
        <tl-icon name="plus" [size]="18" />
        A\xF1adir jugador
      </button>
    </div>
  </header>

  <section class="roster-tools" aria-label="Buscar y filtrar jugadores">
    <label class="search-box">
      <tl-icon name="search" [size]="18" />
      <span class="sr-only">Buscar por nombre o dorsal</span>
      <input
        type="search"
        placeholder="Buscar por nombre o dorsal\u2026"
        [value]="search()"
        (input)="search.set($any($event.target).value)"
      />
    </label>
    <div class="filters" role="group" aria-label="Filtrar por posici\xF3n">
      @for (option of filters; track option.value) {
        <button
          type="button"
          class="chip"
          [class.chip--active]="filter() === option.value"
          (click)="filter.set(option.value)"
        >
          {{ option.label }}
        </button>
      }
    </div>
  </section>

  @if (store.players().length === 0) {
    <div class="empty">
      <div class="empty__icon"><tl-icon name="users" [size]="24" /></div>
      <h2 class="empty__title">A\xFAn no hay jugadores</h2>
      <p class="empty__text">
        A\xF1ade a tu plantilla para tener dorsales, posiciones y disponibilidad a mano cuando prepares
        sesiones o pizarras.
      </p>
      <button type="button" class="btn btn--primary" (click)="openAdd()">
        <tl-icon name="plus" [size]="18" />
        A\xF1adir primer jugador
      </button>
    </div>
  } @else if (filtered().length === 0) {
    <div class="empty">
      <div class="empty__icon"><tl-icon name="search" [size]="24" /></div>
      <h2 class="empty__title">Sin resultados</h2>
      <p class="empty__text">No hay jugadores que coincidan con esa b\xFAsqueda o filtro.</p>
      <button type="button" class="btn btn--outline" (click)="search.set(''); filter.set('all')">
        Limpiar filtros
      </button>
    </div>
  } @else {
    <section class="roster card" aria-label="Jugadores">
      <div class="roster__head" aria-hidden="true">
        <span>Dorsal</span>
        <span>Jugador</span>
        <span>Posici\xF3n</span>
        <span>Estado</span>
        <span></span>
      </div>
      @for (player of filtered(); track player.id) {
        <article class="roster__row" [class.roster__row--inactive]="!player.active">
          <span class="number-badge tabular" [class.number-badge--empty]="player.number === null">
            {{ player.number ?? '\u2013' }}
          </span>
          <div class="roster__player">
            <strong>{{ player.name }}</strong>
            <span class="roster__mobile-meta">
              {{ positionLabel(player.position) }} \xB7 {{ player.active ? 'Activo' : 'Inactivo' }}
            </span>
          </div>
          <span class="position-pill">{{ positionLabel(player.position) }}</span>
          <span class="status-pill" [class.status-pill--off]="!player.active">
            <i></i>
            {{ player.active ? 'Activo' : 'Inactivo' }}
          </span>
          <div class="roster__actions">
            <button
              type="button"
              class="btn btn--ghost btn--icon btn--sm"
              (click)="openEdit(player)"
              [attr.aria-label]="'Editar a ' + player.name"
            >
              <tl-icon name="edit" [size]="17" />
            </button>
            <button
              type="button"
              class="btn btn--ghost btn--icon btn--sm roster__delete"
              (click)="deleteTarget.set(player)"
              [attr.aria-label]="'Eliminar a ' + player.name"
            >
              <tl-icon name="trash" [size]="17" />
            </button>
          </div>
        </article>
      }
    </section>
  }
</div>

<tl-sheet
  [open]="sheetOpen()"
  [title]="editingId() ? 'Editar jugador' : 'Nuevo jugador'"
  [eyebrow]="editingId() ? 'Plantilla' : 'Alta r\xE1pida'"
  (closed)="closeSheet()"
>
  <form class="player-form" (submit)="save($event)" novalidate>
    <div class="field">
      <label class="field__label" for="player-name">Nombre *</label>
      <input
        id="player-name"
        class="input"
        [class.input--error]="submitted() && formName().trim().length < 2"
        placeholder="Nombre y apellido"
        [value]="formName()"
        (input)="formName.set($any($event.target).value)"
      />
    </div>

    <div class="player-form__row">
      <div class="field">
        <label class="field__label" for="player-number">Dorsal</label>
        <input
          id="player-number"
          class="input tabular"
          inputmode="numeric"
          placeholder="Sin dorsal"
          [class.input--error]="formError().includes('dorsal')"
          [value]="formNumber()"
          (input)="formNumber.set($any($event.target).value)"
        />
      </div>
      <div class="field">
        <label class="field__label" for="player-position">Posici\xF3n</label>
        <select
          id="player-position"
          class="select"
          [value]="formPosition()"
          (change)="formPosition.set($any($event.target).value)"
        >
          @for (option of positionOptions; track option.value) {
            <option [value]="option.value">{{ option.label }}</option>
          }
        </select>
      </div>
    </div>

    <label class="check-row">
      <input
        type="checkbox"
        [checked]="formActive()"
        (change)="formActive.set($any($event.target).checked)"
      />
      <span>
        <strong>Disponible</strong>
        <small
          >Los jugadores inactivos se conservan en el historial pero no cuentan en la plantilla
          activa.</small
        >
      </span>
    </label>

    @if (formError()) {
      <p class="field__error" role="alert">{{ formError() }}</p>
    }

    <div class="sheet-actions">
      <button type="button" class="btn btn--outline" (click)="closeSheet()">Cancelar</button>
      <button type="submit" class="btn btn--primary">
        <tl-icon name="check" [size]="18" />
        {{ editingId() ? 'Guardar cambios' : 'A\xF1adir jugador' }}
      </button>
    </div>
  </form>
</tl-sheet>

<tl-sheet
  [open]="!!deleteTarget()"
  title="\xBFEliminar jugador?"
  eyebrow="Esta acci\xF3n no se puede deshacer"
  (closed)="deleteTarget.set(null)"
>
  <div class="confirm-body">
    <p>
      Se eliminar\xE1 a <strong>{{ deleteTarget()?.name }}</strong> de la plantilla. Si solo quieres
      retirarlo temporalmente, ed\xEDtalo y desmarca \xABDisponible\xBB.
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
`, styles: ["/* projects/trainlab/src/app/features/equipo/equipo.component.scss */\n.roster-tools {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: var(--space-3);\n}\n.search-box {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex: 1 1 280px;\n  max-width: 420px;\n  min-height: var(--control-lg);\n  padding: 0 14px;\n  border: 1px solid var(--line-strong);\n  border-radius: var(--radius-sm);\n  background: var(--surface);\n  color: var(--muted);\n}\n.search-box:focus-within {\n  border-color: var(--brand);\n  box-shadow: 0 0 0 3px var(--brand-tint);\n}\n.search-box input {\n  width: 100%;\n  border: 0;\n  outline: 0;\n  background: transparent;\n  color: var(--text);\n  font-size: var(--fs-sm);\n}\n.filters {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.roster {\n  overflow: hidden;\n}\n.roster__head,\n.roster__row {\n  display: grid;\n  grid-template-columns: 68px minmax(0, 1fr) 120px 108px 84px;\n  align-items: center;\n  gap: var(--space-3);\n  padding: 0 var(--space-5);\n}\n.roster__head {\n  min-height: 40px;\n  background: var(--surface-2);\n  border-bottom: 1px solid var(--line);\n  color: var(--muted);\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.12em;\n  text-transform: uppercase;\n}\n.roster__row {\n  min-height: 62px;\n  border-bottom: 1px solid var(--line);\n}\n.roster__row:last-child {\n  border-bottom: 0;\n}\n.roster__row:hover {\n  background: #fbfaf6;\n}\n.roster__row--inactive {\n  background: #fbfaf6;\n}\n.roster__row--inactive .roster__player strong {\n  color: var(--muted);\n  text-decoration: line-through;\n}\n.number-badge {\n  display: inline-grid;\n  place-items: center;\n  width: 38px;\n  height: 38px;\n  border-radius: 12px;\n  background: var(--ink);\n  color: var(--volt);\n  font-family: var(--font-display);\n  font-size: 22px;\n  font-weight: 800;\n  line-height: 1;\n}\n.number-badge--empty {\n  background: var(--surface-2);\n  color: var(--muted);\n}\n.roster__player {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n.roster__player strong {\n  font-size: var(--fs-sm);\n  font-weight: 600;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.roster__mobile-meta {\n  display: none;\n  color: var(--muted);\n  font-size: var(--fs-xs);\n}\n.position-pill {\n  justify-self: start;\n  padding: 4px 10px;\n  border-radius: var(--radius-pill);\n  background: var(--brand-tint);\n  color: var(--brand);\n  font-size: var(--fs-xs);\n  font-weight: 700;\n}\n.status-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  color: var(--text-2);\n  font-size: var(--fs-xs);\n  font-weight: 600;\n}\n.status-pill i {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: var(--success);\n}\n.status-pill--off {\n  color: var(--muted);\n}\n.status-pill--off i {\n  background: var(--line-strong);\n}\n.roster__actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 2px;\n}\n.roster__delete:hover {\n  color: var(--danger);\n  background: var(--danger-tint);\n}\n.player-form {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.player-form__row {\n  display: grid;\n  grid-template-columns: 120px minmax(0, 1fr);\n  gap: var(--space-3);\n}\n.check-row {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  padding: 12px 14px;\n  border: 1px solid var(--line);\n  border-radius: var(--radius-sm);\n  background: var(--surface-2);\n  cursor: pointer;\n}\n.check-row input {\n  width: 18px;\n  height: 18px;\n  margin-top: 2px;\n  accent-color: var(--brand);\n}\n.check-row span {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.check-row strong {\n  font-size: var(--fs-sm);\n}\n.check-row small {\n  color: var(--muted);\n  font-size: var(--fs-xs);\n  line-height: 1.4;\n}\n.sheet-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  margin-top: var(--space-2);\n}\n.confirm-body {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  color: var(--text-2);\n  line-height: 1.55;\n}\n@media (max-width: 720px) {\n  .search-box {\n    max-width: none;\n  }\n  .roster__head {\n    display: none;\n  }\n  .roster__row {\n    grid-template-columns: 44px minmax(0, 1fr) auto;\n    gap: 10px;\n    padding: 12px 14px;\n    min-height: 68px;\n  }\n  .position-pill,\n  .status-pill {\n    display: none;\n  }\n  .roster__mobile-meta {\n    display: block;\n  }\n  .roster__actions .btn--icon {\n    width: 44px;\n    min-height: 44px;\n  }\n  .sheet-actions {\n    flex-direction: column-reverse;\n  }\n  .sheet-actions .btn {\n    width: 100%;\n  }\n}\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EquipoComponent, { className: "EquipoComponent", filePath: "projects/trainlab/src/app/features/equipo/equipo.component.ts", lineNumber: 23 });
})();
export {
  EquipoComponent
};

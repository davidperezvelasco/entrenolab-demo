import {
  Router,
  RouterLink
} from "./chunk-4RX2FWVT.js";
import {
  SheetComponent,
  ToastService
} from "./chunk-2HH6LCVI.js";
import {
  AuthService,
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
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-3NWPBVNG.js";

// projects/trainlab/src/app/features/ajustes/ajustes.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function AjustesComponent_For_21_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 60);
    \u0275\u0275text(1, "Activo");
    \u0275\u0275elementEnd();
  }
}
function AjustesComponent_For_21_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 62);
    \u0275\u0275listener("click", function AjustesComponent_For_21_Conditional_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const team_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.switchTeam(team_r2.id));
    });
    \u0275\u0275text(1, " Cambiar ");
    \u0275\u0275elementEnd();
  }
}
function AjustesComponent_For_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 58)(1, "div", 59)(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(6, AjustesComponent_For_21_Conditional_6_Template, 2, 0, "span", 60)(7, AjustesComponent_For_21_Conditional_7_Template, 2, 0, "button", 61);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const team_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("team-row--active", team_r2.id === ctx_r2.store.team()?.id);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(team_r2.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", team_r2.club || team_r2.category, " \xB7 ", team_r2.season);
    \u0275\u0275advance();
    \u0275\u0275conditional(team_r2.id === ctx_r2.store.team()?.id ? 6 : 7);
  }
}
function AjustesComponent_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17);
    \u0275\u0275text(1, "Escribe un nombre para el equipo.");
    \u0275\u0275elementEnd();
  }
}
function AjustesComponent_For_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const option_r4 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("value", option_r4)("selected", option_r4 === ctx_r2.category());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(option_r4);
  }
}
function AjustesComponent_Conditional_94_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 46);
    \u0275\u0275text(1, "El correo no coincide con tu cuenta.");
    \u0275\u0275elementEnd();
  }
}
function AjustesComponent_Conditional_95_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.deleteError());
  }
}
function AjustesComponent_Conditional_108_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17);
    \u0275\u0275text(1, "Escribe un nombre para el equipo.");
    \u0275\u0275elementEnd();
  }
}
function AjustesComponent_For_119_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const option_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("value", option_r5)("selected", option_r5 === ctx_r2.newTeamCategory());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(option_r5);
  }
}
var AjustesComponent = class _AjustesComponent {
  store = inject(WorkspaceStore);
  auth = inject(AuthService);
  router = inject(Router);
  toast = inject(ToastService);
  categories = [
    "Prebenjam\xEDn",
    "Benjam\xEDn",
    "Alev\xEDn",
    "Infantil",
    "Cadete",
    "Juvenil",
    "Amateur",
    "Senior"
  ];
  name = signal(
    this.store.team()?.name ?? "",
    ...ngDevMode ? [{ debugName: "name" }] : (
      /* istanbul ignore next */
      []
    )
  );
  club = signal(
    this.store.team()?.club ?? "",
    ...ngDevMode ? [{ debugName: "club" }] : (
      /* istanbul ignore next */
      []
    )
  );
  category = signal(
    this.store.team()?.category ?? "Juvenil",
    ...ngDevMode ? [{ debugName: "category" }] : (
      /* istanbul ignore next */
      []
    )
  );
  season = signal(
    this.store.team()?.season ?? "2026/27",
    ...ngDevMode ? [{ debugName: "season" }] : (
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
  newTeamOpen = signal(
    false,
    ...ngDevMode ? [{ debugName: "newTeamOpen" }] : (
      /* istanbul ignore next */
      []
    )
  );
  newTeamName = signal(
    "",
    ...ngDevMode ? [{ debugName: "newTeamName" }] : (
      /* istanbul ignore next */
      []
    )
  );
  newTeamClub = signal(
    "",
    ...ngDevMode ? [{ debugName: "newTeamClub" }] : (
      /* istanbul ignore next */
      []
    )
  );
  newTeamCategory = signal(
    "Juvenil",
    ...ngDevMode ? [{ debugName: "newTeamCategory" }] : (
      /* istanbul ignore next */
      []
    )
  );
  newTeamSeason = signal(
    "2026/27",
    ...ngDevMode ? [{ debugName: "newTeamSeason" }] : (
      /* istanbul ignore next */
      []
    )
  );
  newTeamSubmitted = signal(
    false,
    ...ngDevMode ? [{ debugName: "newTeamSubmitted" }] : (
      /* istanbul ignore next */
      []
    )
  );
  nameError = () => this.submitted() && this.name().trim().length === 0;
  deleteOpen = signal(
    false,
    ...ngDevMode ? [{ debugName: "deleteOpen" }] : (
      /* istanbul ignore next */
      []
    )
  );
  deleteBusy = signal(
    false,
    ...ngDevMode ? [{ debugName: "deleteBusy" }] : (
      /* istanbul ignore next */
      []
    )
  );
  deleteError = signal(
    "",
    ...ngDevMode ? [{ debugName: "deleteError" }] : (
      /* istanbul ignore next */
      []
    )
  );
  deleteConfirmEmail = signal(
    "",
    ...ngDevMode ? [{ debugName: "deleteConfirmEmail" }] : (
      /* istanbul ignore next */
      []
    )
  );
  deleteMatches = computed(
    () => this.deleteConfirmEmail().trim().toLowerCase() === (this.auth.user()?.email ?? "").trim().toLowerCase(),
    ...ngDevMode ? [{ debugName: "deleteMatches" }] : (
      /* istanbul ignore next */
      []
    )
  );
  cloudLabel = computed(
    () => {
      if (!this.auth.cloudEnabled())
        return "Modo local de desarrollo";
      switch (this.store.cloudState()) {
        case "syncing":
          return "Sincronizando en la nube\u2026";
        case "synced":
          return "Sincronizado en la nube";
        case "offline":
          return "Sin conexi\xF3n: guardado en este dispositivo";
        case "conflict":
          return "Conflicto de sincronizaci\xF3n: copia local conservada";
        default:
          return "Nube disponible";
      }
    },
    ...ngDevMode ? [{ debugName: "cloudLabel" }] : (
      /* istanbul ignore next */
      []
    )
  );
  openDelete() {
    this.deleteError.set("");
    this.deleteConfirmEmail.set("");
    this.deleteOpen.set(true);
  }
  onDeleteConfirmEmail(event) {
    this.deleteConfirmEmail.set(event.target.value);
  }
  async confirmDelete() {
    if (this.deleteBusy() || !this.deleteMatches())
      return;
    const user = this.auth.user();
    if (!user)
      return;
    const videoIds = this.store.allVideoIds();
    this.deleteBusy.set(true);
    this.deleteError.set("");
    await this.store.flushCloudNow();
    const result = await this.auth.deleteAccount();
    if (!result.ok) {
      this.deleteBusy.set(false);
      this.deleteError.set(result.error);
      return;
    }
    await this.store.purgeLocalAccount(user.id, videoIds);
    this.deleteBusy.set(false);
    this.deleteOpen.set(false);
    this.toast.show("Cuenta y datos eliminados", "success");
    void this.router.navigateByUrl("/");
  }
  onInput(signalValue, event) {
    signalValue.set(event.target.value);
  }
  switchTeam(id) {
    if (!this.store.switchTeam(id))
      return;
    this.syncFromStore();
    this.toast.show("Equipo cambiado", "success");
  }
  openNewTeam() {
    this.newTeamName.set("");
    this.newTeamClub.set("");
    this.newTeamCategory.set("Juvenil");
    this.newTeamSeason.set("2026/27");
    this.newTeamSubmitted.set(false);
    this.newTeamOpen.set(true);
  }
  saveNewTeam(event) {
    event.preventDefault();
    this.newTeamSubmitted.set(true);
    if (this.newTeamName().trim().length === 0)
      return;
    this.store.createTeam({
      name: this.newTeamName(),
      club: this.newTeamClub(),
      category: this.newTeamCategory(),
      season: this.newTeamSeason()
    });
    this.newTeamOpen.set(false);
    this.syncFromStore();
    this.toast.show("Equipo creado", "success");
  }
  saveTeam(event) {
    event.preventDefault();
    this.submitted.set(true);
    if (this.name().trim().length === 0)
      return;
    this.store.updateTeam({
      name: this.name().trim(),
      club: this.club().trim(),
      category: this.category(),
      season: this.season().trim() || "2026/27"
    });
    this.toast.show("Equipo actualizado", "success");
  }
  syncFromStore() {
    const team = this.store.team();
    this.name.set(team?.name ?? "");
    this.club.set(team?.club ?? "");
    this.category.set(team?.category ?? "Juvenil");
    this.season.set(team?.season ?? "2026/27");
  }
  async signOut() {
    await this.auth.signOut();
    void this.router.navigateByUrl("/");
  }
  static \u0275fac = function AjustesComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AjustesComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AjustesComponent, selectors: [["tl-ajustes"]], decls: 130, vars: 30, consts: [[1, "page"], [1, "page-head"], [1, "page-head__main"], [1, "eyebrow"], [1, "page-head__title"], [1, "page-sub"], [1, "settings-card", "card"], [1, "section-head"], [1, "section-head__title"], ["type", "button", 1, "btn", "btn--primary", "btn--sm", 3, "click"], ["name", "plus", 3, "size"], [1, "team-list"], [1, "team-row", 3, "team-row--active"], ["novalidate", "", 1, "team-form", 3, "submit"], [1, "field"], ["for", "settings-name", 1, "field__label"], ["id", "settings-name", 1, "input", 3, "input", "value"], ["role", "alert", 1, "field__error"], [1, "team-form__row"], ["for", "settings-club", 1, "field__label"], ["id", "settings-club", "placeholder", "Opcional", 1, "input", 3, "input", "value"], ["for", "settings-category", 1, "field__label"], ["id", "settings-category", 1, "select", 3, "change", "value"], [3, "value", "selected"], ["for", "settings-season", 1, "field__label"], ["id", "settings-season", 1, "input", 3, "input", "value"], [1, "team-form__actions"], ["type", "submit", 1, "btn", "btn--primary"], ["name", "check", 3, "size"], [1, "settings-text"], [1, "sync-status"], [1, "backup-actions"], ["type", "button", 1, "btn", "btn--outline", 3, "click"], ["name", "close", 3, "size"], ["type", "button", 1, "btn", "btn--ghost", "danger-link", 3, "click"], ["name", "trash", 3, "size"], [1, "legal-links"], ["routerLink", "/legal/privacidad"], ["routerLink", "/legal/terminos"], ["routerLink", "/legal/menores"], ["routerLink", "/legal/cookies"], ["routerLink", "/legal/aviso"], ["title", "\xBFEliminar tu cuenta?", "eyebrow", "Esta acci\xF3n no se puede deshacer", 3, "closed", "open"], [1, "confirm-body"], ["for", "delete-confirm-email", 1, "field__label"], ["id", "delete-confirm-email", "type", "email", "autocomplete", "off", 1, "input", 3, "input", "value"], [1, "field__error"], [1, "sheet-actions"], ["type", "button", 1, "btn", "btn--danger-solid", 3, "click", "disabled"], ["title", "Nuevo equipo", "eyebrow", "Se a\xF1adir\xE1 a tu cuenta", 3, "closed", "open"], ["for", "new-team-name", 1, "field__label"], ["id", "new-team-name", "placeholder", "Cadete B", 1, "input", 3, "input", "value"], ["for", "new-team-club", 1, "field__label"], ["id", "new-team-club", "placeholder", "Opcional", 1, "input", 3, "input", "value"], ["for", "new-team-category", 1, "field__label"], ["id", "new-team-category", 1, "select", 3, "change", "value"], ["for", "new-team-season", 1, "field__label"], ["id", "new-team-season", 1, "input", 3, "input", "value"], [1, "team-row"], [1, "team-row__info"], [1, "badge", "team-row__active-badge"], ["type", "button", 1, "btn", "btn--outline", "btn--sm"], ["type", "button", 1, "btn", "btn--outline", "btn--sm", 3, "click"]], template: function AjustesComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "div", 2)(3, "p", 3);
      \u0275\u0275text(4, "Configuraci\xF3n");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "h1", 4);
      \u0275\u0275text(6, "Ajustes");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p", 5);
      \u0275\u0275text(8, "Gestiona tus equipos, la identidad del equipo activo y tu cuenta.");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(9, "section", 6)(10, "div", 7)(11, "div")(12, "p", 3);
      \u0275\u0275text(13, "Tus equipos");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "h2", 8);
      \u0275\u0275text(15, "Equipos");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(16, "button", 9);
      \u0275\u0275listener("click", function AjustesComponent_Template_button_click_16_listener() {
        return ctx.openNewTeam();
      });
      \u0275\u0275element(17, "tl-icon", 10);
      \u0275\u0275text(18, " Nuevo equipo ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(19, "div", 11);
      \u0275\u0275repeaterCreate(20, AjustesComponent_For_21_Template, 8, 6, "div", 12, _forTrack0);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(22, "section", 6)(23, "div", 7)(24, "div")(25, "p", 3);
      \u0275\u0275text(26, "Equipo activo");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "h2", 8);
      \u0275\u0275text(28, "Identidad del equipo");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(29, "form", 13);
      \u0275\u0275listener("submit", function AjustesComponent_Template_form_submit_29_listener($event) {
        return ctx.saveTeam($event);
      });
      \u0275\u0275elementStart(30, "div", 14)(31, "label", 15);
      \u0275\u0275text(32, "Nombre del equipo *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(33, "input", 16);
      \u0275\u0275listener("input", function AjustesComponent_Template_input_input_33_listener($event) {
        return ctx.onInput(ctx.name, $event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(34, AjustesComponent_Conditional_34_Template, 2, 0, "p", 17);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(35, "div", 18)(36, "div", 14)(37, "label", 19);
      \u0275\u0275text(38, "Club");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(39, "input", 20);
      \u0275\u0275listener("input", function AjustesComponent_Template_input_input_39_listener($event) {
        return ctx.onInput(ctx.club, $event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(40, "div", 14)(41, "label", 21);
      \u0275\u0275text(42, "Categor\xEDa");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(43, "select", 22);
      \u0275\u0275listener("change", function AjustesComponent_Template_select_change_43_listener($event) {
        return ctx.onInput(ctx.category, $event);
      });
      \u0275\u0275repeaterCreate(44, AjustesComponent_For_45_Template, 2, 3, "option", 23, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(46, "div", 14)(47, "label", 24);
      \u0275\u0275text(48, "Temporada");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(49, "input", 25);
      \u0275\u0275listener("input", function AjustesComponent_Template_input_input_49_listener($event) {
        return ctx.onInput(ctx.season, $event);
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(50, "div", 26)(51, "button", 27);
      \u0275\u0275element(52, "tl-icon", 28);
      \u0275\u0275text(53, " Guardar cambios ");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(54, "section", 6)(55, "div", 7)(56, "div")(57, "p", 3);
      \u0275\u0275text(58, "Tu cuenta");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(59, "h2", 8);
      \u0275\u0275text(60, "Sesi\xF3n");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(61, "p", 29);
      \u0275\u0275text(62, " Has iniciado sesi\xF3n como ");
      \u0275\u0275elementStart(63, "strong");
      \u0275\u0275text(64);
      \u0275\u0275elementEnd();
      \u0275\u0275text(65, ". Tus equipos y datos de trabajo est\xE1n asociados a esta cuenta. ");
      \u0275\u0275elementStart(66, "span", 30);
      \u0275\u0275text(67);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(68, "div", 31)(69, "button", 32);
      \u0275\u0275listener("click", function AjustesComponent_Template_button_click_69_listener() {
        return ctx.signOut();
      });
      \u0275\u0275element(70, "tl-icon", 33);
      \u0275\u0275text(71, " Cerrar sesi\xF3n ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(72, "button", 34);
      \u0275\u0275listener("click", function AjustesComponent_Template_button_click_72_listener() {
        return ctx.openDelete();
      });
      \u0275\u0275element(73, "tl-icon", 35);
      \u0275\u0275text(74, " Eliminar cuenta y datos ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(75, "p", 36)(76, "a", 37);
      \u0275\u0275text(77, "Privacidad");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(78, "a", 38);
      \u0275\u0275text(79, "T\xE9rminos");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(80, "a", 39);
      \u0275\u0275text(81, "Menores");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(82, "a", 40);
      \u0275\u0275text(83, "Cookies");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(84, "a", 41);
      \u0275\u0275text(85, "Aviso legal");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(86, "tl-sheet", 42);
      \u0275\u0275listener("closed", function AjustesComponent_Template_tl_sheet_closed_86_listener() {
        return ctx.deleteOpen.set(false);
      });
      \u0275\u0275elementStart(87, "div", 43)(88, "p");
      \u0275\u0275text(89, " Se eliminar\xE1n tu cuenta, todos tus equipos, ejercicios, sesiones, partidos y registros econ\xF3micos de la nube y este dispositivo. Los v\xEDdeos locales se borrar\xE1n de este dispositivo. No podr\xE1s recuperar estos datos. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(90, "div", 14)(91, "label", 44);
      \u0275\u0275text(92);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(93, "input", 45);
      \u0275\u0275listener("input", function AjustesComponent_Template_input_input_93_listener($event) {
        return ctx.onDeleteConfirmEmail($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(94, AjustesComponent_Conditional_94_Template, 2, 0, "p", 46);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(95, AjustesComponent_Conditional_95_Template, 2, 1, "p", 17);
      \u0275\u0275elementStart(96, "div", 47)(97, "button", 32);
      \u0275\u0275listener("click", function AjustesComponent_Template_button_click_97_listener() {
        return ctx.deleteOpen.set(false);
      });
      \u0275\u0275text(98, " Cancelar ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(99, "button", 48);
      \u0275\u0275listener("click", function AjustesComponent_Template_button_click_99_listener() {
        return ctx.confirmDelete();
      });
      \u0275\u0275element(100, "tl-icon", 35);
      \u0275\u0275text(101);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(102, "tl-sheet", 49);
      \u0275\u0275listener("closed", function AjustesComponent_Template_tl_sheet_closed_102_listener() {
        return ctx.newTeamOpen.set(false);
      });
      \u0275\u0275elementStart(103, "form", 13);
      \u0275\u0275listener("submit", function AjustesComponent_Template_form_submit_103_listener($event) {
        return ctx.saveNewTeam($event);
      });
      \u0275\u0275elementStart(104, "div", 14)(105, "label", 50);
      \u0275\u0275text(106, "Nombre del nuevo equipo *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(107, "input", 51);
      \u0275\u0275listener("input", function AjustesComponent_Template_input_input_107_listener($event) {
        return ctx.newTeamName.set($event.target.value);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(108, AjustesComponent_Conditional_108_Template, 2, 0, "p", 17);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(109, "div", 18)(110, "div", 14)(111, "label", 52);
      \u0275\u0275text(112, "Club del nuevo equipo");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(113, "input", 53);
      \u0275\u0275listener("input", function AjustesComponent_Template_input_input_113_listener($event) {
        return ctx.newTeamClub.set($event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(114, "div", 14)(115, "label", 54);
      \u0275\u0275text(116, "Categor\xEDa del nuevo equipo");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(117, "select", 55);
      \u0275\u0275listener("change", function AjustesComponent_Template_select_change_117_listener($event) {
        return ctx.newTeamCategory.set($event.target.value);
      });
      \u0275\u0275repeaterCreate(118, AjustesComponent_For_119_Template, 2, 3, "option", 23, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(120, "div", 14)(121, "label", 56);
      \u0275\u0275text(122, "Temporada del nuevo equipo");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(123, "input", 57);
      \u0275\u0275listener("input", function AjustesComponent_Template_input_input_123_listener($event) {
        return ctx.newTeamSeason.set($event.target.value);
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(124, "div", 47)(125, "button", 32);
      \u0275\u0275listener("click", function AjustesComponent_Template_button_click_125_listener() {
        return ctx.newTeamOpen.set(false);
      });
      \u0275\u0275text(126, " Cancelar ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(127, "button", 27);
      \u0275\u0275element(128, "tl-icon", 10);
      \u0275\u0275text(129, " Crear equipo ");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(17);
      \u0275\u0275property("size", 16);
      \u0275\u0275advance(3);
      \u0275\u0275repeater(ctx.store.teams());
      \u0275\u0275advance(13);
      \u0275\u0275classProp("input--error", ctx.nameError());
      \u0275\u0275property("value", ctx.name());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.nameError() ? 34 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275property("value", ctx.club());
      \u0275\u0275advance(4);
      \u0275\u0275property("value", ctx.category());
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.categories);
      \u0275\u0275advance(5);
      \u0275\u0275property("value", ctx.season());
      \u0275\u0275advance(3);
      \u0275\u0275property("size", 17);
      \u0275\u0275advance(12);
      \u0275\u0275textInterpolate(ctx.auth.user()?.email);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.cloudLabel());
      \u0275\u0275advance(3);
      \u0275\u0275property("size", 17);
      \u0275\u0275advance(3);
      \u0275\u0275property("size", 17);
      \u0275\u0275advance(13);
      \u0275\u0275property("open", ctx.deleteOpen());
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate1(" Escribe tu correo (", ctx.auth.user()?.email, ") para confirmar ");
      \u0275\u0275advance();
      \u0275\u0275property("value", ctx.deleteConfirmEmail());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.deleteConfirmEmail().length > 0 && !ctx.deleteMatches() ? 94 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.deleteError() ? 95 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275property("disabled", ctx.deleteBusy() || !ctx.deleteMatches());
      \u0275\u0275advance();
      \u0275\u0275property("size", 17);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.deleteBusy() ? "Eliminando\u2026" : "Eliminar cuenta", " ");
      \u0275\u0275advance();
      \u0275\u0275property("open", ctx.newTeamOpen());
      \u0275\u0275advance(5);
      \u0275\u0275classProp("input--error", ctx.newTeamSubmitted() && ctx.newTeamName().trim().length === 0);
      \u0275\u0275property("value", ctx.newTeamName());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.newTeamSubmitted() && ctx.newTeamName().trim().length === 0 ? 108 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275property("value", ctx.newTeamClub());
      \u0275\u0275advance(4);
      \u0275\u0275property("value", ctx.newTeamCategory());
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.categories);
      \u0275\u0275advance(5);
      \u0275\u0275property("value", ctx.newTeamSeason());
      \u0275\u0275advance(5);
      \u0275\u0275property("size", 17);
    }
  }, dependencies: [IconComponent, SheetComponent, RouterLink], styles: ["\n.settings-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--%NS%space-4);\n  padding: var(--%NS%space-6);\n}\n.settings-card[_ngcontent-%COMP%]   .section-head[_ngcontent-%COMP%] {\n  margin-bottom: 0;\n}\n.settings-text[_ngcontent-%COMP%] {\n  max-width: 68ch;\n  color: var(--%NS%text-2);\n  font-size: var(--%NS%fs-sm);\n  line-height: 1.55;\n}\n.team-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.team-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--%NS%space-3);\n  padding: 12px 14px;\n  border: 1px solid var(--%NS%line);\n  border-radius: var(--%NS%radius-sm);\n  background: var(--%NS%paper);\n}\n.team-row--active[_ngcontent-%COMP%] {\n  border-color: var(--%NS%brand);\n  background: var(--%NS%brand-tint);\n}\n.team-row__info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n.team-row__info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: var(--%NS%fs-sm);\n  font-weight: 700;\n}\n.team-row__info[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--%NS%muted);\n  font-size: var(--%NS%fs-xs);\n}\n.team-row__active-badge[_ngcontent-%COMP%] {\n  background: var(--%NS%brand);\n  color: #fff;\n}\n.team-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--%NS%space-4);\n}\n.team-form__row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1.1fr 0.9fr 0.7fr;\n  gap: var(--%NS%space-3);\n}\n.team-form__actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n}\n.backup-summary[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px 24px;\n  color: var(--%NS%muted);\n  font-size: var(--%NS%fs-xs);\n}\n.backup-summary[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 22px;\n  font-weight: 800;\n  color: var(--%NS%text);\n}\n.backup-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--%NS%space-2);\n}\n.sync-status[_ngcontent-%COMP%] {\n  display: inline-block;\n  margin-left: 6px;\n  padding: 2px 8px;\n  border-radius: var(--%NS%radius-pill);\n  background: var(--%NS%brand-tint);\n  color: var(--%NS%brand);\n  font-size: var(--%NS%fs-2xs);\n  font-weight: 700;\n}\n.danger-link[_ngcontent-%COMP%] {\n  color: var(--%NS%danger);\n}\n.legal-links[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px 16px;\n  margin: 14px 0 0;\n  font-size: var(--%NS%fs-xs);\n}\n.legal-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: var(--%NS%brand);\n  font-weight: 600;\n}\n.file-button[_ngcontent-%COMP%] {\n  position: relative;\n  cursor: pointer;\n}\n.file-button[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  opacity: 0;\n  pointer-events: none;\n}\n.file-button[_ngcontent-%COMP%]:focus-within {\n  outline: 2px solid var(--%NS%brand);\n  outline-offset: 2px;\n}\n.import-result[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  padding: 12px 14px;\n  border: 1px solid var(--%NS%brand-line);\n  border-radius: var(--%NS%radius-sm);\n  background: var(--%NS%brand-tint);\n  color: var(--%NS%brand);\n  font-size: var(--%NS%fs-xs);\n  line-height: 1.5;\n}\n.settings-card--danger[_ngcontent-%COMP%] {\n  border-color: #efc8c2;\n  background: #fdf8f7;\n}\n.confirm-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--%NS%space-4);\n  color: var(--%NS%text-2);\n  line-height: 1.55;\n}\n.sheet-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--%NS%space-2);\n}\n@media (max-width: 720px) {\n  .settings-card[_ngcontent-%COMP%] {\n    padding: var(--%NS%space-4);\n  }\n  .team-form__row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .team-form__actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%], \n   .backup-actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .sheet-actions[_ngcontent-%COMP%] {\n    flex-direction: column-reverse;\n  }\n  .sheet-actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AjustesComponent, [{
    type: Component,
    args: [{ selector: "tl-ajustes", standalone: true, imports: [IconComponent, SheetComponent, RouterLink], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="page">
  <header class="page-head">
    <div class="page-head__main">
      <p class="eyebrow">Configuraci\xF3n</p>
      <h1 class="page-head__title">Ajustes</h1>
      <p class="page-sub">Gestiona tus equipos, la identidad del equipo activo y tu cuenta.</p>
    </div>
  </header>

  <section class="settings-card card">
    <div class="section-head">
      <div>
        <p class="eyebrow">Tus equipos</p>
        <h2 class="section-head__title">Equipos</h2>
      </div>
      <button type="button" class="btn btn--primary btn--sm" (click)="openNewTeam()">
        <tl-icon name="plus" [size]="16" />
        Nuevo equipo
      </button>
    </div>
    <div class="team-list">
      @for (team of store.teams(); track team.id) {
        <div class="team-row" [class.team-row--active]="team.id === store.team()?.id">
          <div class="team-row__info">
            <strong>{{ team.name }}</strong>
            <span>{{ team.club || team.category }} \xB7 {{ team.season }}</span>
          </div>
          @if (team.id === store.team()?.id) {
            <span class="badge team-row__active-badge">Activo</span>
          } @else {
            <button type="button" class="btn btn--outline btn--sm" (click)="switchTeam(team.id)">
              Cambiar
            </button>
          }
        </div>
      }
    </div>
  </section>

  <section class="settings-card card">
    <div class="section-head">
      <div>
        <p class="eyebrow">Equipo activo</p>
        <h2 class="section-head__title">Identidad del equipo</h2>
      </div>
    </div>
    <form class="team-form" (submit)="saveTeam($event)" novalidate>
      <div class="field">
        <label class="field__label" for="settings-name">Nombre del equipo *</label>
        <input
          id="settings-name"
          class="input"
          [class.input--error]="nameError()"
          [value]="name()"
          (input)="onInput(name, $event)"
        />
        @if (nameError()) {
          <p class="field__error" role="alert">Escribe un nombre para el equipo.</p>
        }
      </div>
      <div class="team-form__row">
        <div class="field">
          <label class="field__label" for="settings-club">Club</label>
          <input
            id="settings-club"
            class="input"
            placeholder="Opcional"
            [value]="club()"
            (input)="onInput(club, $event)"
          />
        </div>
        <div class="field">
          <label class="field__label" for="settings-category">Categor\xEDa</label>
          <select
            id="settings-category"
            class="select"
            [value]="category()"
            (change)="onInput(category, $event)"
          >
            @for (option of categories; track option) {
              <option [value]="option" [selected]="option === category()">{{ option }}</option>
            }
          </select>
        </div>
        <div class="field">
          <label class="field__label" for="settings-season">Temporada</label>
          <input
            id="settings-season"
            class="input"
            [value]="season()"
            (input)="onInput(season, $event)"
          />
        </div>
      </div>
      <div class="team-form__actions">
        <button type="submit" class="btn btn--primary">
          <tl-icon name="check" [size]="17" />
          Guardar cambios
        </button>
      </div>
    </form>
  </section>

  <section class="settings-card card">
    <div class="section-head">
      <div>
        <p class="eyebrow">Tu cuenta</p>
        <h2 class="section-head__title">Sesi\xF3n</h2>
      </div>
    </div>
    <p class="settings-text">
      Has iniciado sesi\xF3n como <strong>{{ auth.user()?.email }}</strong
      >. Tus equipos y datos de trabajo est\xE1n asociados a esta cuenta.
      <span class="sync-status">{{ cloudLabel() }}</span>
    </p>
    <div class="backup-actions">
      <button type="button" class="btn btn--outline" (click)="signOut()">
        <tl-icon name="close" [size]="17" />
        Cerrar sesi\xF3n
      </button>
      <button type="button" class="btn btn--ghost danger-link" (click)="openDelete()">
        <tl-icon name="trash" [size]="17" />
        Eliminar cuenta y datos
      </button>
    </div>
    <p class="legal-links">
      <a routerLink="/legal/privacidad">Privacidad</a>
      <a routerLink="/legal/terminos">T\xE9rminos</a>
      <a routerLink="/legal/menores">Menores</a>
      <a routerLink="/legal/cookies">Cookies</a>
      <a routerLink="/legal/aviso">Aviso legal</a>
    </p>
  </section>
</div>

<tl-sheet
  [open]="deleteOpen()"
  title="\xBFEliminar tu cuenta?"
  eyebrow="Esta acci\xF3n no se puede deshacer"
  (closed)="deleteOpen.set(false)"
>
  <div class="confirm-body">
    <p>
      Se eliminar\xE1n tu cuenta, todos tus equipos, ejercicios, sesiones, partidos y registros
      econ\xF3micos de la nube y este dispositivo. Los v\xEDdeos locales se borrar\xE1n de este dispositivo.
      No podr\xE1s recuperar estos datos.
    </p>
    <div class="field">
      <label class="field__label" for="delete-confirm-email">
        Escribe tu correo ({{ auth.user()?.email }}) para confirmar
      </label>
      <input
        id="delete-confirm-email"
        class="input"
        type="email"
        autocomplete="off"
        [value]="deleteConfirmEmail()"
        (input)="onDeleteConfirmEmail($event)"
      />
      @if (deleteConfirmEmail().length > 0 && !deleteMatches()) {
        <p class="field__error">El correo no coincide con tu cuenta.</p>
      }
    </div>
    @if (deleteError()) {
      <p class="field__error" role="alert">{{ deleteError() }}</p>
    }
    <div class="sheet-actions">
      <button type="button" class="btn btn--outline" (click)="deleteOpen.set(false)">
        Cancelar
      </button>
      <button
        type="button"
        class="btn btn--danger-solid"
        [disabled]="deleteBusy() || !deleteMatches()"
        (click)="confirmDelete()"
      >
        <tl-icon name="trash" [size]="17" />
        {{ deleteBusy() ? 'Eliminando\u2026' : 'Eliminar cuenta' }}
      </button>
    </div>
  </div>
</tl-sheet>

<tl-sheet
  [open]="newTeamOpen()"
  title="Nuevo equipo"
  eyebrow="Se a\xF1adir\xE1 a tu cuenta"
  (closed)="newTeamOpen.set(false)"
>
  <form class="team-form" (submit)="saveNewTeam($event)" novalidate>
    <div class="field">
      <label class="field__label" for="new-team-name">Nombre del nuevo equipo *</label>
      <input
        id="new-team-name"
        class="input"
        [class.input--error]="newTeamSubmitted() && newTeamName().trim().length === 0"
        placeholder="Cadete B"
        [value]="newTeamName()"
        (input)="newTeamName.set($any($event.target).value)"
      />
      @if (newTeamSubmitted() && newTeamName().trim().length === 0) {
        <p class="field__error" role="alert">Escribe un nombre para el equipo.</p>
      }
    </div>
    <div class="team-form__row">
      <div class="field">
        <label class="field__label" for="new-team-club">Club del nuevo equipo</label>
        <input
          id="new-team-club"
          class="input"
          placeholder="Opcional"
          [value]="newTeamClub()"
          (input)="newTeamClub.set($any($event.target).value)"
        />
      </div>
      <div class="field">
        <label class="field__label" for="new-team-category">Categor\xEDa del nuevo equipo</label>
        <select
          id="new-team-category"
          class="select"
          [value]="newTeamCategory()"
          (change)="newTeamCategory.set($any($event.target).value)"
        >
          @for (option of categories; track option) {
            <option [value]="option" [selected]="option === newTeamCategory()">{{ option }}</option>
          }
        </select>
      </div>
      <div class="field">
        <label class="field__label" for="new-team-season">Temporada del nuevo equipo</label>
        <input
          id="new-team-season"
          class="input"
          [value]="newTeamSeason()"
          (input)="newTeamSeason.set($any($event.target).value)"
        />
      </div>
    </div>
    <div class="sheet-actions">
      <button type="button" class="btn btn--outline" (click)="newTeamOpen.set(false)">
        Cancelar
      </button>
      <button type="submit" class="btn btn--primary">
        <tl-icon name="plus" [size]="17" />
        Crear equipo
      </button>
    </div>
  </form>
</tl-sheet>
`, styles: ["/* projects/trainlab/src/app/features/ajustes/ajustes.component.scss */\n.settings-card {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-6);\n}\n.settings-card .section-head {\n  margin-bottom: 0;\n}\n.settings-text {\n  max-width: 68ch;\n  color: var(--text-2);\n  font-size: var(--fs-sm);\n  line-height: 1.55;\n}\n.team-list {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.team-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-3);\n  padding: 12px 14px;\n  border: 1px solid var(--line);\n  border-radius: var(--radius-sm);\n  background: var(--paper);\n}\n.team-row--active {\n  border-color: var(--brand);\n  background: var(--brand-tint);\n}\n.team-row__info {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n.team-row__info strong {\n  font-size: var(--fs-sm);\n  font-weight: 700;\n}\n.team-row__info span {\n  color: var(--muted);\n  font-size: var(--fs-xs);\n}\n.team-row__active-badge {\n  background: var(--brand);\n  color: #fff;\n}\n.team-form {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.team-form__row {\n  display: grid;\n  grid-template-columns: 1.1fr 0.9fr 0.7fr;\n  gap: var(--space-3);\n}\n.team-form__actions {\n  display: flex;\n  justify-content: flex-end;\n}\n.backup-summary {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px 24px;\n  color: var(--muted);\n  font-size: var(--fs-xs);\n}\n.backup-summary strong {\n  font-family: var(--font-display);\n  font-size: 22px;\n  font-weight: 800;\n  color: var(--text);\n}\n.backup-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n}\n.sync-status {\n  display: inline-block;\n  margin-left: 6px;\n  padding: 2px 8px;\n  border-radius: var(--radius-pill);\n  background: var(--brand-tint);\n  color: var(--brand);\n  font-size: var(--fs-2xs);\n  font-weight: 700;\n}\n.danger-link {\n  color: var(--danger);\n}\n.legal-links {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px 16px;\n  margin: 14px 0 0;\n  font-size: var(--fs-xs);\n}\n.legal-links a {\n  color: var(--brand);\n  font-weight: 600;\n}\n.file-button {\n  position: relative;\n  cursor: pointer;\n}\n.file-button input {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  opacity: 0;\n  pointer-events: none;\n}\n.file-button:focus-within {\n  outline: 2px solid var(--brand);\n  outline-offset: 2px;\n}\n.import-result {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  padding: 12px 14px;\n  border: 1px solid var(--brand-line);\n  border-radius: var(--radius-sm);\n  background: var(--brand-tint);\n  color: var(--brand);\n  font-size: var(--fs-xs);\n  line-height: 1.5;\n}\n.settings-card--danger {\n  border-color: #efc8c2;\n  background: #fdf8f7;\n}\n.confirm-body {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  color: var(--text-2);\n  line-height: 1.55;\n}\n.sheet-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n@media (max-width: 720px) {\n  .settings-card {\n    padding: var(--space-4);\n  }\n  .team-form__row {\n    grid-template-columns: 1fr;\n  }\n  .team-form__actions .btn,\n  .backup-actions .btn {\n    width: 100%;\n  }\n  .sheet-actions {\n    flex-direction: column-reverse;\n  }\n  .sheet-actions .btn {\n    width: 100%;\n  }\n}\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AjustesComponent, { className: "AjustesComponent", filePath: "projects/trainlab/src/app/features/ajustes/ajustes.component.ts", lineNumber: 24 });
})();
export {
  AjustesComponent
};

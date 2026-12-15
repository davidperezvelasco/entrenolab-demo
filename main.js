import {
  takeUntilDestroyed
} from "./chunk-5T23VVXK.js";
import {
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
  bootstrapApplication,
  provideRouter,
  withComponentInputBinding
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
  ApplicationRef,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  IconComponent,
  Injectable,
  InjectionToken,
  Injector,
  NEVER,
  NgModule,
  NgZone,
  Observable,
  RuntimeError,
  Subject,
  __spreadValues,
  effect,
  filter,
  formatRuntimeError,
  inject,
  isDevMode,
  makeEnvironmentProviders,
  map,
  provideAppInitializer,
  setClassMetadata,
  signal,
  switchMap,
  take,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵdomProperty,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinject,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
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
  ɵɵtextInterpolate2
} from "./chunk-3NWPBVNG.js";

// projects/trainlab/src/app/features/acceso/acceso.component.ts
function AccesoComponent_Conditional_38_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.error());
  }
}
function AccesoComponent_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 24);
    \u0275\u0275text(1, "RECUPERAR ACCESO");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "h2", 25);
    \u0275\u0275text(3, "Elige una nueva contrase\xF1a");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 26);
    \u0275\u0275text(5, "Escribe y confirma tu nueva contrase\xF1a de al menos 8 caracteres.");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, AccesoComponent_Conditional_38_Conditional_6_Template, 2, 1, "p", 27);
    \u0275\u0275elementStart(7, "form", 28);
    \u0275\u0275listener("submit", function AccesoComponent_Conditional_38_Template_form_submit_7_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveNewPassword($event));
    });
    \u0275\u0275elementStart(8, "div", 29)(9, "label", 30);
    \u0275\u0275text(10, "Nueva contrase\xF1a");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "input", 31);
    \u0275\u0275listener("input", function AccesoComponent_Conditional_38_Template_input_input_11_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onNewPassword($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 29)(13, "label", 32);
    \u0275\u0275text(14, "Repite la nueva contrase\xF1a");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "input", 33);
    \u0275\u0275listener("input", function AccesoComponent_Conditional_38_Template_input_input_15_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onConfirmNewPassword($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "button", 34);
    \u0275\u0275text(17, " Guardar nueva contrase\xF1a ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r1.error() ? 6 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("value", ctx_r1.newPassword());
    \u0275\u0275advance(4);
    \u0275\u0275property("value", ctx_r1.confirmNewPassword());
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.submitting());
  }
}
function AccesoComponent_Conditional_39_Conditional_11_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 54);
    \u0275\u0275listener("click", function AccesoComponent_Conditional_39_Conditional_11_Conditional_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.resend());
    });
    \u0275\u0275text(1, " Reenviar correo de confirmaci\xF3n ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", ctx_r1.submitting());
  }
}
function AccesoComponent_Conditional_39_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 51);
    \u0275\u0275element(1, "tl-icon", 52);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(4, AccesoComponent_Conditional_39_Conditional_11_Conditional_4_Template, 2, 1, "button", 53);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("size", 18);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.notice());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.confirmationEmail() ? 4 : -1);
  }
}
function AccesoComponent_Conditional_39_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.error());
  }
}
function AccesoComponent_Conditional_39_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 29)(1, "label", 55);
    \u0275\u0275text(2, "Repite la contrase\xF1a");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 56);
    \u0275\u0275listener("input", function AccesoComponent_Conditional_39_Conditional_22_Template_input_input_3_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onConfirm($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("value", ctx_r1.confirmPassword());
  }
}
function AccesoComponent_Conditional_39_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Procesando\u2026 ");
  }
}
function AccesoComponent_Conditional_39_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275element(1, "tl-icon", 57);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.mode() === "login" ? "Entrar en TrainLab" : "Crear mi cuenta", " ");
    \u0275\u0275advance();
    \u0275\u0275property("size", 18);
  }
}
function AccesoComponent_Conditional_39_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 58);
    \u0275\u0275listener("click", function AccesoComponent_Conditional_39_Conditional_26_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.forgotPassword());
    });
    \u0275\u0275text(1, " \xBFHas olvidado tu contrase\xF1a? ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.submitting());
  }
}
function AccesoComponent_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "h2", 25);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 26);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 35)(7, "button", 36);
    \u0275\u0275listener("click", function AccesoComponent_Conditional_39_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setMode("login"));
    });
    \u0275\u0275text(8, " Entrar ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 36);
    \u0275\u0275listener("click", function AccesoComponent_Conditional_39_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setMode("register"));
    });
    \u0275\u0275text(10, " Crear cuenta ");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(11, AccesoComponent_Conditional_39_Conditional_11_Template, 5, 3);
    \u0275\u0275conditionalCreate(12, AccesoComponent_Conditional_39_Conditional_12_Template, 2, 1, "p", 27);
    \u0275\u0275elementStart(13, "form", 28);
    \u0275\u0275listener("submit", function AccesoComponent_Conditional_39_Template_form_submit_13_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submit($event));
    });
    \u0275\u0275elementStart(14, "div", 29)(15, "label", 37);
    \u0275\u0275text(16, "Correo electr\xF3nico");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "input", 38);
    \u0275\u0275listener("input", function AccesoComponent_Conditional_39_Template_input_input_17_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onEmail($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 29)(19, "label", 39);
    \u0275\u0275text(20, "Contrase\xF1a");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "input", 40);
    \u0275\u0275listener("input", function AccesoComponent_Conditional_39_Template_input_input_21_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onPassword($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(22, AccesoComponent_Conditional_39_Conditional_22_Template, 4, 1, "div", 29);
    \u0275\u0275elementStart(23, "button", 34);
    \u0275\u0275conditionalCreate(24, AccesoComponent_Conditional_39_Conditional_24_Template, 1, 0)(25, AccesoComponent_Conditional_39_Conditional_25_Template, 2, 2);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(26, AccesoComponent_Conditional_39_Conditional_26_Template, 2, 1, "button", 41);
    \u0275\u0275elementStart(27, "p", 42);
    \u0275\u0275text(28, " Al continuar aceptas los ");
    \u0275\u0275elementStart(29, "a", 43);
    \u0275\u0275text(30, "t\xE9rminos de uso");
    \u0275\u0275elementEnd();
    \u0275\u0275text(31, " y la ");
    \u0275\u0275elementStart(32, "a", 44);
    \u0275\u0275text(33, "pol\xEDtica de privacidad");
    \u0275\u0275elementEnd();
    \u0275\u0275text(34, " de TrainLab. ");
    \u0275\u0275elementStart(35, "a", 45);
    \u0275\u0275text(36, "Menores");
    \u0275\u0275elementEnd();
    \u0275\u0275text(37, " \xB7 ");
    \u0275\u0275elementStart(38, "a", 46);
    \u0275\u0275text(39, "Cookies");
    \u0275\u0275elementEnd();
    \u0275\u0275element(40, "br");
    \u0275\u0275text(41, " Recursos: ");
    \u0275\u0275elementStart(42, "a", 47);
    \u0275\u0275text(43, "pizarra t\xE1ctica");
    \u0275\u0275elementEnd();
    \u0275\u0275text(44, " \xB7 ");
    \u0275\u0275elementStart(45, "a", 48);
    \u0275\u0275text(46, "sesiones");
    \u0275\u0275elementEnd();
    \u0275\u0275text(47, " \xB7 ");
    \u0275\u0275elementStart(48, "a", 49);
    \u0275\u0275text(49, "gesti\xF3n de equipos");
    \u0275\u0275elementEnd();
    \u0275\u0275text(50, " \xB7 ");
    \u0275\u0275elementStart(51, "a", 50);
    \u0275\u0275text(52, "clubes");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.mode() === "login" ? "BIENVENIDO DE NUEVO" : "EMPIEZA HOY");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.mode() === "login" ? "Entra en tu equipo" : "Crea tu cuenta", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.mode() === "login" ? "Accede con tu correo para continuar con tu equipo, tus ejercicios y tus sesiones." : "Usa tu correo electr\xF3nico para crear tu cuenta y empezar a organizar tu equipo.", " ");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("acceso__tab--active", ctx_r1.mode() === "login");
    \u0275\u0275attribute("aria-selected", ctx_r1.mode() === "login");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("acceso__tab--active", ctx_r1.mode() === "register");
    \u0275\u0275attribute("aria-selected", ctx_r1.mode() === "register");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.notice() ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.error() ? 12 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("value", ctx_r1.email());
    \u0275\u0275advance(4);
    \u0275\u0275property("value", ctx_r1.password());
    \u0275\u0275attribute("autocomplete", ctx_r1.mode() === "login" ? "current-password" : "new-password");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.mode() === "register" ? 22 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.submitting());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.submitting() ? 24 : 25);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.mode() === "login" ? 26 : -1);
  }
}
var AccesoComponent = class _AccesoComponent {
  auth = inject(AuthService);
  mode = signal(
    "login",
    ...ngDevMode ? [{ debugName: "mode" }] : (
      /* istanbul ignore next */
      []
    )
  );
  email = signal(
    "",
    ...ngDevMode ? [{ debugName: "email" }] : (
      /* istanbul ignore next */
      []
    )
  );
  password = signal(
    "",
    ...ngDevMode ? [{ debugName: "password" }] : (
      /* istanbul ignore next */
      []
    )
  );
  confirmPassword = signal(
    "",
    ...ngDevMode ? [{ debugName: "confirmPassword" }] : (
      /* istanbul ignore next */
      []
    )
  );
  newPassword = signal(
    "",
    ...ngDevMode ? [{ debugName: "newPassword" }] : (
      /* istanbul ignore next */
      []
    )
  );
  confirmNewPassword = signal(
    "",
    ...ngDevMode ? [{ debugName: "confirmNewPassword" }] : (
      /* istanbul ignore next */
      []
    )
  );
  submitting = signal(
    false,
    ...ngDevMode ? [{ debugName: "submitting" }] : (
      /* istanbul ignore next */
      []
    )
  );
  error = signal(
    "",
    ...ngDevMode ? [{ debugName: "error" }] : (
      /* istanbul ignore next */
      []
    )
  );
  notice = signal(
    "",
    ...ngDevMode ? [{ debugName: "notice" }] : (
      /* istanbul ignore next */
      []
    )
  );
  confirmationEmail = signal(
    "",
    ...ngDevMode ? [{ debugName: "confirmationEmail" }] : (
      /* istanbul ignore next */
      []
    )
  );
  setMode(mode) {
    this.mode.set(mode);
    this.error.set("");
    this.notice.set("");
    this.password.set("");
    this.confirmPassword.set("");
  }
  onEmail(event) {
    this.email.set(event.target.value);
  }
  onPassword(event) {
    this.password.set(event.target.value);
  }
  onConfirm(event) {
    this.confirmPassword.set(event.target.value);
  }
  onNewPassword(event) {
    this.newPassword.set(event.target.value);
  }
  onConfirmNewPassword(event) {
    this.confirmNewPassword.set(event.target.value);
  }
  async saveNewPassword(event) {
    event.preventDefault();
    if (this.submitting())
      return;
    this.error.set("");
    this.notice.set("");
    const password = this.newPassword();
    if (password.length < 8) {
      this.error.set("La contrase\xF1a debe tener al menos 8 caracteres.");
      return;
    }
    if (password !== this.confirmNewPassword()) {
      this.error.set("Las contrase\xF1as no coinciden.");
      return;
    }
    this.submitting.set(true);
    const result = await this.auth.updatePassword(password);
    this.submitting.set(false);
    if (!result.ok) {
      this.error.set(result.error);
      return;
    }
    this.newPassword.set("");
    this.confirmNewPassword.set("");
    this.mode.set("login");
    this.notice.set("Contrase\xF1a actualizada. Ya puedes iniciar sesi\xF3n.");
  }
  async submit(event) {
    event.preventDefault();
    if (this.submitting())
      return;
    this.error.set("");
    this.notice.set("");
    const email = this.email().trim();
    const password = this.password();
    const invalid = this.auth.validate(email, password);
    if (invalid) {
      this.error.set(invalid);
      return;
    }
    if (this.mode() === "register" && password !== this.confirmPassword()) {
      this.error.set("Las contrase\xF1as no coinciden.");
      return;
    }
    this.submitting.set(true);
    const result = this.mode() === "register" ? await this.auth.signUp(email, password) : await this.auth.signIn(email, password);
    this.submitting.set(false);
    if (!result.ok) {
      this.error.set(result.error);
      return;
    }
    if (result.needsConfirmation) {
      this.confirmationEmail.set(email.trim().toLowerCase());
      this.notice.set("Te hemos enviado un correo para confirmar tu cuenta. \xC1brelo y despu\xE9s inicia sesi\xF3n.");
      this.mode.set("login");
      this.password.set("");
      this.confirmPassword.set("");
    }
  }
  async resend() {
    const email = this.confirmationEmail() || this.email().trim();
    if (!email)
      return;
    this.submitting.set(true);
    const result = await this.auth.resendConfirmation(email);
    this.submitting.set(false);
    if (result.ok) {
      this.notice.set("Correo reenviado. Revisa tu bandeja de entrada y la carpeta de spam.");
    } else {
      this.error.set(result.error);
    }
  }
  async forgotPassword() {
    this.error.set("");
    this.notice.set("");
    const email = this.email().trim();
    if (!email) {
      this.error.set("Escribe primero tu correo electr\xF3nico.");
      return;
    }
    this.submitting.set(true);
    const result = await this.auth.resetPassword(email);
    this.submitting.set(false);
    if (result.ok) {
      this.notice.set("Si existe una cuenta con ese correo, recibir\xE1s un enlace para cambiar la contrase\xF1a.");
    } else {
      this.error.set(result.error);
    }
  }
  static \u0275fac = function AccesoComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AccesoComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AccesoComponent, selectors: [["tl-acceso"]], decls: 40, vars: 4, consts: [[1, "acceso"], ["aria-label", "TrainLab", 1, "acceso__brand"], [1, "acceso__brandtop"], ["src", "assets/brand/trainlab-mark.svg", "alt", "", "width", "38", "height", "38"], [1, "acceso__wordmark"], ["aria-hidden", "true", 1, "acceso__pitch"], ["viewBox", "0 0 700 520", "fill", "none"], ["x", "1", "y", "1", "width", "698", "height", "518", "rx", "2", "stroke", "currentColor", "stroke-width", "2"], ["d", "M350 1v518M350 260m-92 0a92 92 0 1 0 184 0a92 92 0 1 0-184 0", "stroke", "currentColor", "stroke-width", "2"], ["x", "1", "y", "108", "width", "150", "height", "304", "stroke", "currentColor", "stroke-width", "2"], ["x", "549", "y", "108", "width", "150", "height", "304", "stroke", "currentColor", "stroke-width", "2"], ["x", "1", "y", "196", "width", "56", "height", "128", "stroke", "currentColor", "stroke-width", "2"], ["x", "643", "y", "196", "width", "56", "height", "128", "stroke", "currentColor", "stroke-width", "2"], [1, "acceso__copy"], [1, "acceso__eyebrow"], [1, "acceso__title"], [1, "acceso__lead"], [1, "acceso__features"], ["name", "pitch", 3, "size"], ["name", "calendar", 3, "size"], ["name", "users", 3, "size"], [1, "acceso__foot"], [1, "acceso__panel"], [1, "acceso__form-wrap"], [1, "eyebrow"], [1, "acceso__heading"], [1, "acceso__sub"], ["role", "alert", 1, "acceso__error"], ["novalidate", "", 1, "acceso__form", 3, "submit"], [1, "field"], ["for", "auth-new-password", 1, "field__label"], ["id", "auth-new-password", "type", "password", "autocomplete", "new-password", "placeholder", "M\xEDnimo 8 caracteres", "required", "", 1, "input", 3, "input", "value"], ["for", "auth-new-confirm", 1, "field__label"], ["id", "auth-new-confirm", "type", "password", "autocomplete", "new-password", "placeholder", "Otra vez tu contrase\xF1a", "required", "", 1, "input", 3, "input", "value"], ["type", "submit", 1, "btn", "btn--primary", "btn--lg", "btn--block", 3, "disabled"], ["role", "tablist", "aria-label", "Acceder o crear cuenta", 1, "acceso__tabs"], ["type", "button", "role", "tab", 1, "acceso__tab", 3, "click"], ["for", "auth-email", 1, "field__label"], ["id", "auth-email", "type", "email", "autocomplete", "email", "placeholder", "entrenador@ejemplo.com", "required", "", 1, "input", 3, "input", "value"], ["for", "auth-password", 1, "field__label"], ["id", "auth-password", "type", "password", "placeholder", "M\xEDnimo 8 caracteres", "required", "", 1, "input", 3, "input", "value"], ["type", "button", 1, "acceso__forgot", 3, "disabled"], [1, "acceso__note"], ["routerLink", "/legal/terminos"], ["routerLink", "/legal/privacidad"], ["routerLink", "/legal/menores"], ["routerLink", "/legal/cookies"], ["href", "pizarra-tactica-futbol/"], ["href", "sesiones-entrenamiento-futbol/"], ["href", "gestion-equipos-futbol/"], ["href", "clubes/"], ["role", "status", 1, "acceso__notice"], ["name", "check", 3, "size"], ["type", "button", 1, "btn", "btn--ghost", "btn--sm", 3, "disabled"], ["type", "button", 1, "btn", "btn--ghost", "btn--sm", 3, "click", "disabled"], ["for", "auth-confirm", 1, "field__label"], ["id", "auth-confirm", "type", "password", "autocomplete", "new-password", "placeholder", "Otra vez tu contrase\xF1a", "required", "", 1, "input", 3, "input", "value"], ["name", "chevron-right", 3, "size"], ["type", "button", 1, "acceso__forgot", 3, "click", "disabled"]], template: function AccesoComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "main", 0)(1, "section", 1)(2, "header", 2);
      \u0275\u0275element(3, "img", 3);
      \u0275\u0275elementStart(4, "span", 4);
      \u0275\u0275text(5, "TRAINLAB");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(6, "div", 5);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(7, "svg", 6);
      \u0275\u0275element(8, "rect", 7)(9, "path", 8)(10, "rect", 9)(11, "rect", 10)(12, "rect", 11)(13, "rect", 12);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(14, "div", 13)(15, "p", 14);
      \u0275\u0275text(16, "CUADERNO DE CAMPO PARA ENTRENADORES");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "h1", 15);
      \u0275\u0275text(18, " Tu f\xFAtbol, ");
      \u0275\u0275element(19, "br");
      \u0275\u0275elementStart(20, "span");
      \u0275\u0275text(21, "en orden.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(22, "p", 16);
      \u0275\u0275text(23, " Dise\xF1a ejercicios en la pizarra, planifica sesiones y controla el rendimiento de tu equipo desde un solo lugar. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "ul", 17)(25, "li");
      \u0275\u0275element(26, "tl-icon", 18);
      \u0275\u0275text(27, " Pizarra t\xE1ctica con animaci\xF3n");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "li");
      \u0275\u0275element(29, "tl-icon", 19);
      \u0275\u0275text(30, " Sesiones, microciclos y planificaci\xF3n");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "li");
      \u0275\u0275element(32, "tl-icon", 20);
      \u0275\u0275text(33, " Plantilla, partidos y rendimiento");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(34, "p", 21);
      \u0275\u0275text(35, "TrainLab \xB7 Entrenamiento y gesti\xF3n para equipos de f\xFAtbol");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(36, "section", 22)(37, "div", 23);
      \u0275\u0275conditionalCreate(38, AccesoComponent_Conditional_38_Template, 18, 4)(39, AccesoComponent_Conditional_39_Template, 53, 18);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(26);
      \u0275\u0275property("size", 18);
      \u0275\u0275advance(3);
      \u0275\u0275property("size", 18);
      \u0275\u0275advance(3);
      \u0275\u0275property("size", 18);
      \u0275\u0275advance(6);
      \u0275\u0275conditional(ctx.auth.recoveryMode() ? 38 : 39);
    }
  }, dependencies: [IconComponent, RouterLink], styles: [`
.acceso[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(420px, 0.95fr);
  min-height: 100dvh;
  background: var(--%NS%paper);
}
.acceso__brand[_ngcontent-%COMP%] {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--%NS%space-8);
  padding: var(--%NS%space-8) clamp(32px, 5vw, 72px);
  background: var(--%NS%ink);
  color: var(--%NS%paper);
  overflow: hidden;
}
.acceso__brand[_ngcontent-%COMP%]::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='840' height='840' viewBox='0 0 840 840'%3E%3Cg fill='none' stroke='%23ffffff' stroke-opacity='0.055' stroke-width='2'%3E%3Crect x='60' y='90' width='720' height='660'/%3E%3Cpath d='M420 90v660'/%3E%3Ccircle cx='420' cy='420' r='118'/%3E%3Crect x='60' y='250' width='156' height='340'/%3E%3Crect x='624' y='250' width='156' height='340'/%3E%3C/g%3E%3C/svg%3E");
  background-size: cover;
  background-position: center;
  pointer-events: none;
}
.acceso__brandtop[_ngcontent-%COMP%] {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
}
.acceso__wordmark[_ngcontent-%COMP%] {
  font-family: var(--%NS%font-display);
  font-size: 24px;
  font-weight: 800;
  letter-spacing: 0.1em;
}
.acceso__pitch[_ngcontent-%COMP%] {
  position: absolute;
  right: -18%;
  bottom: 10%;
  width: 78%;
  color: var(--%NS%volt);
  opacity: 0.16;
  transform: rotate(-8deg);
  pointer-events: none;
}
.acceso__pitch[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {
  width: 100%;
  height: auto;
}
.acceso__copy[_ngcontent-%COMP%] {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--%NS%space-5);
  max-width: 540px;
}
.acceso__eyebrow[_ngcontent-%COMP%] {
  font-size: var(--%NS%fs-2xs);
  font-weight: 700;
  letter-spacing: 0.18em;
  color: var(--%NS%volt);
}
.acceso__title[_ngcontent-%COMP%] {
  font-family: var(--%NS%font-display);
  font-size: clamp(54px, 7vw, 92px);
  font-weight: 800;
  line-height: 0.88;
  letter-spacing: -0.01em;
  text-transform: uppercase;
}
.acceso__title[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
  color: var(--%NS%volt);
}
.acceso__lead[_ngcontent-%COMP%] {
  max-width: 42ch;
  color: #c9d3cd;
  font-size: var(--%NS%fs-md);
  line-height: 1.55;
}
.acceso__features[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 20px;
  margin: 8px 0 0;
  padding: 0;
  list-style: none;
  color: #e3e9e4;
  font-size: var(--%NS%fs-sm);
  font-weight: 500;
}
.acceso__features[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.acceso__features[_ngcontent-%COMP%]   tl-icon[_ngcontent-%COMP%] {
  color: var(--%NS%volt);
}
.acceso__foot[_ngcontent-%COMP%] {
  position: relative;
  font-size: var(--%NS%fs-xs);
  color: #8fa198;
}
.acceso__panel[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--%NS%space-8) clamp(24px, 5vw, 64px);
}
.acceso__form-wrap[_ngcontent-%COMP%] {
  width: 100%;
  max-width: 440px;
}
.acceso__heading[_ngcontent-%COMP%] {
  margin-top: 8px;
  font-family: var(--%NS%font-display);
  font-size: 42px;
  font-weight: 800;
  line-height: 0.95;
}
.acceso__sub[_ngcontent-%COMP%] {
  margin-top: 12px;
  color: var(--%NS%text-2);
  font-size: var(--%NS%fs-sm);
  line-height: 1.55;
}
.acceso__tabs[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px;
  margin-top: var(--%NS%space-6);
  padding: 4px;
  border: 1px solid var(--%NS%line-strong);
  border-radius: var(--%NS%radius-sm);
  background: var(--%NS%surface);
}
.acceso__tab[_ngcontent-%COMP%] {
  min-height: 40px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--%NS%text-2);
  font-size: var(--%NS%fs-sm);
  font-weight: 700;
}
.acceso__tab--active[_ngcontent-%COMP%] {
  background: var(--%NS%ink);
  color: var(--%NS%paper);
}
.acceso__form[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%space-4);
  margin-top: var(--%NS%space-5);
}
.acceso__form[_ngcontent-%COMP%]   .btn--primary[_ngcontent-%COMP%] {
  margin-top: var(--%NS%space-2);
}
.acceso__error[_ngcontent-%COMP%] {
  margin-top: var(--%NS%space-4);
  padding: 10px 12px;
  border: 1px solid #efc8c2;
  border-radius: var(--%NS%radius-sm);
  background: var(--%NS%danger-tint);
  color: var(--%NS%danger);
  font-size: var(--%NS%fs-xs);
  font-weight: 600;
  line-height: 1.45;
}
.acceso__notice[_ngcontent-%COMP%] {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-top: var(--%NS%space-4);
  padding: 12px 14px;
  border: 1px solid var(--%NS%brand-line);
  border-radius: var(--%NS%radius-sm);
  background: var(--%NS%brand-tint);
  color: var(--%NS%brand);
  font-size: var(--%NS%fs-xs);
  font-weight: 600;
  line-height: 1.5;
}
.acceso__forgot[_ngcontent-%COMP%] {
  margin-top: var(--%NS%space-4);
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--%NS%brand);
  font-size: var(--%NS%fs-xs);
  font-weight: 700;
}
.acceso__forgot[_ngcontent-%COMP%]:hover {
  text-decoration: underline;
}
.acceso__note[_ngcontent-%COMP%] {
  margin-top: var(--%NS%space-5);
  color: var(--%NS%muted);
  font-size: var(--%NS%fs-2xs);
  line-height: 1.5;
  text-align: center;
}
.acceso__note[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {
  color: var(--%NS%brand);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 2px;
}
@media (max-width: 960px) {
  .acceso[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
  }
  .acceso__brand[_ngcontent-%COMP%] {
    gap: 14px;
    padding: 18px 16px 22px;
  }
  .acceso__brandtop[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {
    width: 32px;
    height: 32px;
  }
  .acceso__wordmark[_ngcontent-%COMP%] {
    font-size: 21px;
  }
  .acceso__copy[_ngcontent-%COMP%] {
    gap: 10px;
  }
  .acceso__eyebrow[_ngcontent-%COMP%] {
    font-size: 10px;
  }
  .acceso__pitch[_ngcontent-%COMP%] {
    width: 62%;
    right: -20%;
    bottom: -18%;
    opacity: 0.12;
  }
  .acceso__title[_ngcontent-%COMP%] {
    font-size: clamp(40px, 12vw, 52px);
  }
  .acceso__lead[_ngcontent-%COMP%] {
    font-size: 13px;
    line-height: 1.45;
  }
  .acceso__features[_ngcontent-%COMP%] {
    gap: 4px 14px;
    margin-top: 2px;
    font-size: 11px;
  }
  .acceso__features[_ngcontent-%COMP%]   tl-icon[_ngcontent-%COMP%] {
    width: 15px;
    height: 15px;
  }
  .acceso__foot[_ngcontent-%COMP%] {
    display: none;
  }
  .acceso__panel[_ngcontent-%COMP%] {
    align-items: flex-start;
    padding: 20px 16px 32px;
  }
  .acceso__heading[_ngcontent-%COMP%] {
    font-size: 34px;
  }
  .acceso__sub[_ngcontent-%COMP%] {
    margin-top: 8px;
  }
  .acceso__tabs[_ngcontent-%COMP%] {
    margin-top: 16px;
  }
  .acceso__form[_ngcontent-%COMP%] {
    gap: 12px;
    margin-top: 16px;
  }
}`] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccesoComponent, [{
    type: Component,
    args: [{ selector: "tl-acceso", standalone: true, imports: [IconComponent, RouterLink], changeDetection: ChangeDetectionStrategy.OnPush, template: `<main class="acceso">
  <section class="acceso__brand" aria-label="TrainLab">
    <header class="acceso__brandtop">
      <img src="assets/brand/trainlab-mark.svg" alt="" width="38" height="38" />
      <span class="acceso__wordmark">TRAINLAB</span>
    </header>

    <div class="acceso__pitch" aria-hidden="true">
      <svg viewBox="0 0 700 520" fill="none">
        <rect x="1" y="1" width="698" height="518" rx="2" stroke="currentColor" stroke-width="2" />
        <path
          d="M350 1v518M350 260m-92 0a92 92 0 1 0 184 0a92 92 0 1 0-184 0"
          stroke="currentColor"
          stroke-width="2"
        />
        <rect x="1" y="108" width="150" height="304" stroke="currentColor" stroke-width="2" />
        <rect x="549" y="108" width="150" height="304" stroke="currentColor" stroke-width="2" />
        <rect x="1" y="196" width="56" height="128" stroke="currentColor" stroke-width="2" />
        <rect x="643" y="196" width="56" height="128" stroke="currentColor" stroke-width="2" />
      </svg>
    </div>

    <div class="acceso__copy">
      <p class="acceso__eyebrow">CUADERNO DE CAMPO PARA ENTRENADORES</p>
      <h1 class="acceso__title">
        Tu f\xFAtbol,
        <br />
        <span>en orden.</span>
      </h1>
      <p class="acceso__lead">
        Dise\xF1a ejercicios en la pizarra, planifica sesiones y controla el rendimiento de tu equipo
        desde un solo lugar.
      </p>
      <ul class="acceso__features">
        <li><tl-icon name="pitch" [size]="18" /> Pizarra t\xE1ctica con animaci\xF3n</li>
        <li><tl-icon name="calendar" [size]="18" /> Sesiones, microciclos y planificaci\xF3n</li>
        <li><tl-icon name="users" [size]="18" /> Plantilla, partidos y rendimiento</li>
      </ul>
    </div>

    <p class="acceso__foot">TrainLab \xB7 Entrenamiento y gesti\xF3n para equipos de f\xFAtbol</p>
  </section>

  <section class="acceso__panel">
    <div class="acceso__form-wrap">
      @if (auth.recoveryMode()) {
        <p class="eyebrow">RECUPERAR ACCESO</p>
        <h2 class="acceso__heading">Elige una nueva contrase\xF1a</h2>
        <p class="acceso__sub">Escribe y confirma tu nueva contrase\xF1a de al menos 8 caracteres.</p>
        @if (error()) {
          <p class="acceso__error" role="alert">{{ error() }}</p>
        }
        <form class="acceso__form" (submit)="saveNewPassword($event)" novalidate>
          <div class="field">
            <label class="field__label" for="auth-new-password">Nueva contrase\xF1a</label>
            <input
              id="auth-new-password"
              class="input"
              type="password"
              autocomplete="new-password"
              placeholder="M\xEDnimo 8 caracteres"
              [value]="newPassword()"
              (input)="onNewPassword($event)"
              required
            />
          </div>
          <div class="field">
            <label class="field__label" for="auth-new-confirm">Repite la nueva contrase\xF1a</label>
            <input
              id="auth-new-confirm"
              class="input"
              type="password"
              autocomplete="new-password"
              placeholder="Otra vez tu contrase\xF1a"
              [value]="confirmNewPassword()"
              (input)="onConfirmNewPassword($event)"
              required
            />
          </div>
          <button
            type="submit"
            class="btn btn--primary btn--lg btn--block"
            [disabled]="submitting()"
          >
            Guardar nueva contrase\xF1a
          </button>
        </form>
      } @else {
        <p class="eyebrow">{{ mode() === 'login' ? 'BIENVENIDO DE NUEVO' : 'EMPIEZA HOY' }}</p>
        <h2 class="acceso__heading">
          {{ mode() === 'login' ? 'Entra en tu equipo' : 'Crea tu cuenta' }}
        </h2>
        <p class="acceso__sub">
          {{
            mode() === 'login'
              ? 'Accede con tu correo para continuar con tu equipo, tus ejercicios y tus sesiones.'
              : 'Usa tu correo electr\xF3nico para crear tu cuenta y empezar a organizar tu equipo.'
          }}
        </p>

        <div class="acceso__tabs" role="tablist" aria-label="Acceder o crear cuenta">
          <button
            type="button"
            role="tab"
            class="acceso__tab"
            [class.acceso__tab--active]="mode() === 'login'"
            [attr.aria-selected]="mode() === 'login'"
            (click)="setMode('login')"
          >
            Entrar
          </button>
          <button
            type="button"
            role="tab"
            class="acceso__tab"
            [class.acceso__tab--active]="mode() === 'register'"
            [attr.aria-selected]="mode() === 'register'"
            (click)="setMode('register')"
          >
            Crear cuenta
          </button>
        </div>

        @if (notice()) {
          <div class="acceso__notice" role="status">
            <tl-icon name="check" [size]="18" />
            <span>{{ notice() }}</span>
          </div>
          @if (confirmationEmail()) {
            <button
              type="button"
              class="btn btn--ghost btn--sm"
              (click)="resend()"
              [disabled]="submitting()"
            >
              Reenviar correo de confirmaci\xF3n
            </button>
          }
        }

        @if (error()) {
          <p class="acceso__error" role="alert">{{ error() }}</p>
        }

        <form class="acceso__form" (submit)="submit($event)" novalidate>
          <div class="field">
            <label class="field__label" for="auth-email">Correo electr\xF3nico</label>
            <input
              id="auth-email"
              class="input"
              type="email"
              autocomplete="email"
              placeholder="entrenador@ejemplo.com"
              [value]="email()"
              (input)="onEmail($event)"
              required
            />
          </div>
          <div class="field">
            <label class="field__label" for="auth-password">Contrase\xF1a</label>
            <input
              id="auth-password"
              class="input"
              type="password"
              [attr.autocomplete]="mode() === 'login' ? 'current-password' : 'new-password'"
              placeholder="M\xEDnimo 8 caracteres"
              [value]="password()"
              (input)="onPassword($event)"
              required
            />
          </div>
          @if (mode() === 'register') {
            <div class="field">
              <label class="field__label" for="auth-confirm">Repite la contrase\xF1a</label>
              <input
                id="auth-confirm"
                class="input"
                type="password"
                autocomplete="new-password"
                placeholder="Otra vez tu contrase\xF1a"
                [value]="confirmPassword()"
                (input)="onConfirm($event)"
                required
              />
            </div>
          }

          <button
            type="submit"
            class="btn btn--primary btn--lg btn--block"
            [disabled]="submitting()"
          >
            @if (submitting()) {
              Procesando\u2026
            } @else {
              {{ mode() === 'login' ? 'Entrar en TrainLab' : 'Crear mi cuenta' }}
              <tl-icon name="chevron-right" [size]="18" />
            }
          </button>
        </form>

        @if (mode() === 'login') {
          <button
            type="button"
            class="acceso__forgot"
            (click)="forgotPassword()"
            [disabled]="submitting()"
          >
            \xBFHas olvidado tu contrase\xF1a?
          </button>
        }

        <p class="acceso__note">
          Al continuar aceptas los
          <a routerLink="/legal/terminos">t\xE9rminos de uso</a> y la
          <a routerLink="/legal/privacidad">pol\xEDtica de privacidad</a> de TrainLab.
          <a routerLink="/legal/menores">Menores</a> \xB7
          <a routerLink="/legal/cookies">Cookies</a>
          <br />
          Recursos:
          <a href="pizarra-tactica-futbol/">pizarra t\xE1ctica</a> \xB7
          <a href="sesiones-entrenamiento-futbol/">sesiones</a> \xB7
          <a href="gestion-equipos-futbol/">gesti\xF3n de equipos</a> \xB7
          <a href="clubes/">clubes</a>
        </p>
      }
    </div>
  </section>
</main>
`, styles: [`/* projects/trainlab/src/app/features/acceso/acceso.component.scss */
.acceso {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(420px, 0.95fr);
  min-height: 100dvh;
  background: var(--paper);
}
.acceso__brand {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--space-8);
  padding: var(--space-8) clamp(32px, 5vw, 72px);
  background: var(--ink);
  color: var(--paper);
  overflow: hidden;
}
.acceso__brand::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='840' height='840' viewBox='0 0 840 840'%3E%3Cg fill='none' stroke='%23ffffff' stroke-opacity='0.055' stroke-width='2'%3E%3Crect x='60' y='90' width='720' height='660'/%3E%3Cpath d='M420 90v660'/%3E%3Ccircle cx='420' cy='420' r='118'/%3E%3Crect x='60' y='250' width='156' height='340'/%3E%3Crect x='624' y='250' width='156' height='340'/%3E%3C/g%3E%3C/svg%3E");
  background-size: cover;
  background-position: center;
  pointer-events: none;
}
.acceso__brandtop {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
}
.acceso__wordmark {
  font-family: var(--font-display);
  font-size: 24px;
  font-weight: 800;
  letter-spacing: 0.1em;
}
.acceso__pitch {
  position: absolute;
  right: -18%;
  bottom: 10%;
  width: 78%;
  color: var(--volt);
  opacity: 0.16;
  transform: rotate(-8deg);
  pointer-events: none;
}
.acceso__pitch svg {
  width: 100%;
  height: auto;
}
.acceso__copy {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
  max-width: 540px;
}
.acceso__eyebrow {
  font-size: var(--fs-2xs);
  font-weight: 700;
  letter-spacing: 0.18em;
  color: var(--volt);
}
.acceso__title {
  font-family: var(--font-display);
  font-size: clamp(54px, 7vw, 92px);
  font-weight: 800;
  line-height: 0.88;
  letter-spacing: -0.01em;
  text-transform: uppercase;
}
.acceso__title span {
  color: var(--volt);
}
.acceso__lead {
  max-width: 42ch;
  color: #c9d3cd;
  font-size: var(--fs-md);
  line-height: 1.55;
}
.acceso__features {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 20px;
  margin: 8px 0 0;
  padding: 0;
  list-style: none;
  color: #e3e9e4;
  font-size: var(--fs-sm);
  font-weight: 500;
}
.acceso__features li {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.acceso__features tl-icon {
  color: var(--volt);
}
.acceso__foot {
  position: relative;
  font-size: var(--fs-xs);
  color: #8fa198;
}
.acceso__panel {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-8) clamp(24px, 5vw, 64px);
}
.acceso__form-wrap {
  width: 100%;
  max-width: 440px;
}
.acceso__heading {
  margin-top: 8px;
  font-family: var(--font-display);
  font-size: 42px;
  font-weight: 800;
  line-height: 0.95;
}
.acceso__sub {
  margin-top: 12px;
  color: var(--text-2);
  font-size: var(--fs-sm);
  line-height: 1.55;
}
.acceso__tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px;
  margin-top: var(--space-6);
  padding: 4px;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-sm);
  background: var(--surface);
}
.acceso__tab {
  min-height: 40px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--text-2);
  font-size: var(--fs-sm);
  font-weight: 700;
}
.acceso__tab--active {
  background: var(--ink);
  color: var(--paper);
}
.acceso__form {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  margin-top: var(--space-5);
}
.acceso__form .btn--primary {
  margin-top: var(--space-2);
}
.acceso__error {
  margin-top: var(--space-4);
  padding: 10px 12px;
  border: 1px solid #efc8c2;
  border-radius: var(--radius-sm);
  background: var(--danger-tint);
  color: var(--danger);
  font-size: var(--fs-xs);
  font-weight: 600;
  line-height: 1.45;
}
.acceso__notice {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-top: var(--space-4);
  padding: 12px 14px;
  border: 1px solid var(--brand-line);
  border-radius: var(--radius-sm);
  background: var(--brand-tint);
  color: var(--brand);
  font-size: var(--fs-xs);
  font-weight: 600;
  line-height: 1.5;
}
.acceso__forgot {
  margin-top: var(--space-4);
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--brand);
  font-size: var(--fs-xs);
  font-weight: 700;
}
.acceso__forgot:hover {
  text-decoration: underline;
}
.acceso__note {
  margin-top: var(--space-5);
  color: var(--muted);
  font-size: var(--fs-2xs);
  line-height: 1.5;
  text-align: center;
}
.acceso__note a {
  color: var(--brand);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 2px;
}
@media (max-width: 960px) {
  .acceso {
    grid-template-columns: 1fr;
  }
  .acceso__brand {
    gap: 14px;
    padding: 18px 16px 22px;
  }
  .acceso__brandtop img {
    width: 32px;
    height: 32px;
  }
  .acceso__wordmark {
    font-size: 21px;
  }
  .acceso__copy {
    gap: 10px;
  }
  .acceso__eyebrow {
    font-size: 10px;
  }
  .acceso__pitch {
    width: 62%;
    right: -20%;
    bottom: -18%;
    opacity: 0.12;
  }
  .acceso__title {
    font-size: clamp(40px, 12vw, 52px);
  }
  .acceso__lead {
    font-size: 13px;
    line-height: 1.45;
  }
  .acceso__features {
    gap: 4px 14px;
    margin-top: 2px;
    font-size: 11px;
  }
  .acceso__features tl-icon {
    width: 15px;
    height: 15px;
  }
  .acceso__foot {
    display: none;
  }
  .acceso__panel {
    align-items: flex-start;
    padding: 20px 16px 32px;
  }
  .acceso__heading {
    font-size: 34px;
  }
  .acceso__sub {
    margin-top: 8px;
  }
  .acceso__tabs {
    margin-top: 16px;
  }
  .acceso__form {
    gap: 12px;
    margin-top: 16px;
  }
}
`] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AccesoComponent, { className: "AccesoComponent", filePath: "projects/trainlab/src/app/features/acceso/acceso.component.ts", lineNumber: 16 });
})();

// projects/trainlab/src/app/features/crear-equipo/crear-equipo.component.ts
function CrearEquipoComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 12);
    \u0275\u0275text(1, "Escribe un nombre para el equipo.");
    \u0275\u0275domElementEnd();
  }
}
function CrearEquipoComponent_For_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "option", 18);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const option_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275domProperty("value", option_r1)("selected", option_r1 === ctx_r1.category());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(option_r1);
  }
}
var CrearEquipoComponent = class _CrearEquipoComponent {
  auth = inject(AuthService);
  store = inject(WorkspaceStore);
  router = inject(Router);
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
    "",
    ...ngDevMode ? [{ debugName: "name" }] : (
      /* istanbul ignore next */
      []
    )
  );
  club = signal(
    "",
    ...ngDevMode ? [{ debugName: "club" }] : (
      /* istanbul ignore next */
      []
    )
  );
  category = signal(
    "Juvenil",
    ...ngDevMode ? [{ debugName: "category" }] : (
      /* istanbul ignore next */
      []
    )
  );
  season = signal(
    "2026/27",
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
  showNameError = () => this.submitted() && this.name().trim().length === 0;
  submit(event) {
    event.preventDefault();
    this.submitted.set(true);
    if (this.name().trim().length === 0)
      return;
    this.store.createTeam({
      name: this.name(),
      club: this.club(),
      category: this.category(),
      season: this.season()
    });
    void this.router.navigateByUrl("/inicio");
  }
  logout() {
    void this.auth.signOut();
  }
  static \u0275fac = function CrearEquipoComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CrearEquipoComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CrearEquipoComponent, selectors: [["tl-crear-equipo"]], decls: 40, vars: 10, consts: [[1, "crear"], [1, "crear__top"], ["src", "assets/brand/trainlab-mark.svg", "alt", "", "width", "34", "height", "34"], [1, "crear__word"], [1, "crear__card"], [1, "eyebrow"], [1, "crear__title"], [1, "crear__sub"], ["novalidate", "", 1, "crear__form", 3, "submit"], [1, "field"], ["for", "team-name", 1, "field__label"], ["id", "team-name", "autocomplete", "organization", "placeholder", "Juvenil A", 1, "input", 3, "input", "value"], ["id", "team-name-error", 1, "field__error"], [1, "crear__row"], ["for", "team-club", 1, "field__label"], ["id", "team-club", "placeholder", "Opcional", 1, "input", 3, "input", "value"], ["for", "team-category", 1, "field__label"], ["id", "team-category", 1, "select", 3, "change", "value"], [3, "value", "selected"], ["for", "team-season", 1, "field__label"], ["id", "team-season", "placeholder", "2026/27", 1, "input", 3, "input", "value"], ["type", "submit", 1, "btn", "btn--primary", "btn--lg", "btn--block"], ["type", "button", 1, "crear__logout", 3, "click"]], template: function CrearEquipoComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "main", 0)(1, "header", 1);
      \u0275\u0275domElement(2, "img", 2);
      \u0275\u0275domElementStart(3, "span", 3);
      \u0275\u0275text(4, "TRAINLAB");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(5, "section", 4)(6, "p", 5);
      \u0275\u0275text(7, "PRIMER PASO");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(8, "h1", 6);
      \u0275\u0275text(9, "Crea tu equipo");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(10, "p", 7);
      \u0275\u0275text(11, " Sesi\xF3n iniciada como ");
      \u0275\u0275domElementStart(12, "strong");
      \u0275\u0275text(13);
      \u0275\u0275domElementEnd();
      \u0275\u0275text(14, ". A\xF1ade los datos de tu equipo para empezar a trabajar. ");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(15, "form", 8);
      \u0275\u0275domListener("submit", function CrearEquipoComponent_Template_form_submit_15_listener($event) {
        return ctx.submit($event);
      });
      \u0275\u0275domElementStart(16, "div", 9)(17, "label", 10);
      \u0275\u0275text(18, "Nombre del equipo *");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(19, "input", 11);
      \u0275\u0275domListener("input", function CrearEquipoComponent_Template_input_input_19_listener($event) {
        return ctx.name.set($event.target.value);
      });
      \u0275\u0275domElementEnd();
      \u0275\u0275conditionalCreate(20, CrearEquipoComponent_Conditional_20_Template, 2, 0, "p", 12);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(21, "div", 13)(22, "div", 9)(23, "label", 14);
      \u0275\u0275text(24, "Club");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(25, "input", 15);
      \u0275\u0275domListener("input", function CrearEquipoComponent_Template_input_input_25_listener($event) {
        return ctx.club.set($event.target.value);
      });
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(26, "div", 9)(27, "label", 16);
      \u0275\u0275text(28, "Categor\xEDa");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(29, "select", 17);
      \u0275\u0275domListener("change", function CrearEquipoComponent_Template_select_change_29_listener($event) {
        return ctx.category.set($event.target.value);
      });
      \u0275\u0275repeaterCreate(30, CrearEquipoComponent_For_31_Template, 2, 3, "option", 18, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(32, "div", 9)(33, "label", 19);
      \u0275\u0275text(34, "Temporada");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(35, "input", 20);
      \u0275\u0275domListener("input", function CrearEquipoComponent_Template_input_input_35_listener($event) {
        return ctx.season.set($event.target.value);
      });
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(36, "button", 21);
      \u0275\u0275text(37, " Crear equipo y entrar ");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(38, "button", 22);
      \u0275\u0275domListener("click", function CrearEquipoComponent_Template_button_click_38_listener() {
        return ctx.logout();
      });
      \u0275\u0275text(39, "Cerrar sesi\xF3n");
      \u0275\u0275domElementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(13);
      \u0275\u0275textInterpolate(ctx.auth.user()?.email);
      \u0275\u0275advance(6);
      \u0275\u0275classProp("input--error", ctx.showNameError());
      \u0275\u0275domProperty("value", ctx.name());
      \u0275\u0275attribute("aria-invalid", ctx.showNameError())("aria-describedby", ctx.showNameError() ? "team-name-error" : null);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.showNameError() ? 20 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275domProperty("value", ctx.club());
      \u0275\u0275advance(4);
      \u0275\u0275domProperty("value", ctx.category());
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.categories);
      \u0275\u0275advance(5);
      \u0275\u0275domProperty("value", ctx.season());
    }
  }, styles: ["\n.crear[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-height: 100dvh;\n  background: var(--%NS%paper);\n}\n.crear__top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 18px 24px;\n}\n.crear__word[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 22px;\n  font-weight: 800;\n  letter-spacing: 0.1em;\n  color: var(--%NS%ink);\n}\n.crear__card[_ngcontent-%COMP%] {\n  width: min(560px, 100vw - 32px);\n  margin: 4vh auto 40px;\n  padding: clamp(20px, 4vw, 36px);\n  border: 1px solid var(--%NS%line);\n  border-radius: var(--%NS%radius-lg);\n  background: var(--%NS%surface);\n  box-shadow: var(--%NS%shadow-sm);\n}\n.crear__title[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  font-family: var(--%NS%font-display);\n  font-size: clamp(36px, 7vw, 46px);\n  font-weight: 800;\n  line-height: 0.95;\n}\n.crear__sub[_ngcontent-%COMP%] {\n  margin-top: 12px;\n  color: var(--%NS%text-2);\n  font-size: var(--%NS%fs-sm);\n  line-height: 1.55;\n}\n.crear__form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--%NS%space-4);\n  margin-top: var(--%NS%space-6);\n}\n.crear__row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: var(--%NS%space-3);\n}\n.crear__logout[_ngcontent-%COMP%] {\n  display: block;\n  margin: 20px auto 0;\n  padding: 0;\n  border: 0;\n  background: transparent;\n  color: var(--%NS%muted);\n  font-size: var(--%NS%fs-xs);\n  font-weight: 600;\n}\n.crear__logout[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%text);\n  text-decoration: underline;\n}\n@media (max-width: 480px) {\n  .crear__row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CrearEquipoComponent, [{
    type: Component,
    args: [{ selector: "tl-crear-equipo", standalone: true, template: `
    <main class="crear">
      <header class="crear__top">
        <img src="assets/brand/trainlab-mark.svg" alt="" width="34" height="34" />
        <span class="crear__word">TRAINLAB</span>
      </header>

      <section class="crear__card">
        <p class="eyebrow">PRIMER PASO</p>
        <h1 class="crear__title">Crea tu equipo</h1>
        <p class="crear__sub">
          Sesi\xF3n iniciada como <strong>{{ auth.user()?.email }}</strong
          >. A\xF1ade los datos de tu equipo para empezar a trabajar.
        </p>

        <form class="crear__form" (submit)="submit($event)" novalidate>
          <div class="field">
            <label class="field__label" for="team-name">Nombre del equipo *</label>
            <input
              id="team-name"
              class="input"
              [class.input--error]="showNameError()"
              autocomplete="organization"
              placeholder="Juvenil A"
              [value]="name()"
              (input)="name.set($any($event.target).value)"
              [attr.aria-invalid]="showNameError()"
              [attr.aria-describedby]="showNameError() ? 'team-name-error' : null"
            />
            @if (showNameError()) {
              <p class="field__error" id="team-name-error">Escribe un nombre para el equipo.</p>
            }
          </div>

          <div class="crear__row">
            <div class="field">
              <label class="field__label" for="team-club">Club</label>
              <input
                id="team-club"
                class="input"
                placeholder="Opcional"
                [value]="club()"
                (input)="club.set($any($event.target).value)"
              />
            </div>
            <div class="field">
              <label class="field__label" for="team-category">Categor\xEDa</label>
              <select
                id="team-category"
                class="select"
                [value]="category()"
                (change)="category.set($any($event.target).value)"
              >
                @for (option of categories; track option) {
                  <option [value]="option" [selected]="option === category()">{{ option }}</option>
                }
              </select>
            </div>
          </div>

          <div class="field">
            <label class="field__label" for="team-season">Temporada</label>
            <input
              id="team-season"
              class="input"
              placeholder="2026/27"
              [value]="season()"
              (input)="season.set($any($event.target).value)"
            />
          </div>

          <button type="submit" class="btn btn--primary btn--lg btn--block">
            Crear equipo y entrar
          </button>
        </form>

        <button type="button" class="crear__logout" (click)="logout()">Cerrar sesi\xF3n</button>
      </section>
    </main>
  `, changeDetection: ChangeDetectionStrategy.OnPush, styles: ["/* projects/trainlab/src/app/features/crear-equipo/crear-equipo.component.scss */\n.crear {\n  display: flex;\n  flex-direction: column;\n  min-height: 100dvh;\n  background: var(--paper);\n}\n.crear__top {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 18px 24px;\n}\n.crear__word {\n  font-family: var(--font-display);\n  font-size: 22px;\n  font-weight: 800;\n  letter-spacing: 0.1em;\n  color: var(--ink);\n}\n.crear__card {\n  width: min(560px, 100vw - 32px);\n  margin: 4vh auto 40px;\n  padding: clamp(20px, 4vw, 36px);\n  border: 1px solid var(--line);\n  border-radius: var(--radius-lg);\n  background: var(--surface);\n  box-shadow: var(--shadow-sm);\n}\n.crear__title {\n  margin-top: 8px;\n  font-family: var(--font-display);\n  font-size: clamp(36px, 7vw, 46px);\n  font-weight: 800;\n  line-height: 0.95;\n}\n.crear__sub {\n  margin-top: 12px;\n  color: var(--text-2);\n  font-size: var(--fs-sm);\n  line-height: 1.55;\n}\n.crear__form {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  margin-top: var(--space-6);\n}\n.crear__row {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: var(--space-3);\n}\n.crear__logout {\n  display: block;\n  margin: 20px auto 0;\n  padding: 0;\n  border: 0;\n  background: transparent;\n  color: var(--muted);\n  font-size: var(--fs-xs);\n  font-weight: 600;\n}\n.crear__logout:hover {\n  color: var(--text);\n  text-decoration: underline;\n}\n@media (max-width: 480px) {\n  .crear__row {\n    grid-template-columns: 1fr;\n  }\n}\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CrearEquipoComponent, { className: "CrearEquipoComponent", filePath: "projects/trainlab/src/app/features/crear-equipo/crear-equipo.component.ts", lineNumber: 92 });
})();

// projects/trainlab/src/app/shared/toast-host.ts
var _forTrack0 = ($index, $item) => $item.id;
function ToastHostComponent_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 2);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const toast_r1 = ctx.$implicit;
    \u0275\u0275classProp("toast--success", toast_r1.tone === "success")("toast--error", toast_r1.tone === "error");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", toast_r1.text, " ");
  }
}
var ToastHostComponent = class _ToastHostComponent {
  toasts = inject(ToastService);
  static \u0275fac = function ToastHostComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ToastHostComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ToastHostComponent, selectors: [["tl-toast-host"]], decls: 3, vars: 0, consts: [["aria-live", "polite", 1, "toasts"], [1, "toast", 3, "toast--success", "toast--error"], [1, "toast"]], template: function ToastHostComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 0);
      \u0275\u0275repeaterCreate(1, ToastHostComponent_For_2_Template, 2, 5, "div", 1, _forTrack0);
      \u0275\u0275domElementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.toasts.messages());
    }
  }, styles: ["\n.toasts[_ngcontent-%COMP%] {\n  position: fixed;\n  right: 24px;\n  bottom: 24px;\n  z-index: 80;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 8px;\n  pointer-events: none;\n}\n.toast[_ngcontent-%COMP%] {\n  padding: 12px 16px;\n  border-radius: var(--%NS%radius-sm);\n  background: var(--%NS%ink);\n  color: var(--%NS%paper);\n  font-size: var(--%NS%fs-sm);\n  font-weight: 600;\n  box-shadow: var(--%NS%shadow-md);\n}\n.toast--success[_ngcontent-%COMP%] {\n  background: var(--%NS%brand);\n}\n.toast--error[_ngcontent-%COMP%] {\n  background: var(--%NS%danger);\n}\n@media (max-width: 720px) {\n  .toasts[_ngcontent-%COMP%] {\n    top: calc(var(--%NS%mobile-header-h) + 8px);\n    right: 12px;\n    bottom: auto;\n    left: 12px;\n    align-items: stretch;\n  }\n  .toast[_ngcontent-%COMP%] {\n    text-align: center;\n  }\n}\n@media print {\n  [_nghost-%COMP%] {\n    display: none !important;\n  }\n}"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ToastHostComponent, [{
    type: Component,
    args: [{ selector: "tl-toast-host", standalone: true, template: `
    <div class="toasts" aria-live="polite">
      @for (toast of toasts.messages(); track toast.id) {
        <div
          class="toast"
          [class.toast--success]="toast.tone === 'success'"
          [class.toast--error]="toast.tone === 'error'"
        >
          {{ toast.text }}
        </div>
      }
    </div>
  `, changeDetection: ChangeDetectionStrategy.OnPush, styles: ["/* angular:styles/component:scss;2e590b89ad47febf;F:\\Proyectos\\EntrenoLab-Comercial\\projects\\trainlab\\src\\app\\shared\\toast-host.ts */\n.toasts {\n  position: fixed;\n  right: 24px;\n  bottom: 24px;\n  z-index: 80;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 8px;\n  pointer-events: none;\n}\n.toast {\n  padding: 12px 16px;\n  border-radius: var(--radius-sm);\n  background: var(--ink);\n  color: var(--paper);\n  font-size: var(--fs-sm);\n  font-weight: 600;\n  box-shadow: var(--shadow-md);\n}\n.toast--success {\n  background: var(--brand);\n}\n.toast--error {\n  background: var(--danger);\n}\n@media (max-width: 720px) {\n  .toasts {\n    top: calc(var(--mobile-header-h) + 8px);\n    right: 12px;\n    bottom: auto;\n    left: 12px;\n    align-items: stretch;\n  }\n  .toast {\n    text-align: center;\n  }\n}\n@media print {\n  :host {\n    display: none !important;\n  }\n}\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ToastHostComponent, { className: "ToastHostComponent", filePath: "projects/trainlab/src/app/shared/toast-host.ts", lineNumber: 73 });
})();

// projects/trainlab/src/app/app.ts
var _c0 = (a0) => ({ exact: a0 });
var _forTrack02 = ($index, $item) => $item.path;
var _forTrack1 = ($index, $item) => $item.label;
function App_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "router-outlet");
  }
}
function App_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275element(1, "img", 9);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Cargando TrainLab\u2026");
    \u0275\u0275elementEnd()();
  }
}
function App_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tl-acceso");
  }
}
function App_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tl-crear-equipo");
  }
}
function App_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "router-outlet");
  }
}
function App_Conditional_5_Conditional_8_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tl-icon", 32);
  }
  if (rf & 2) {
    \u0275\u0275property("size", 15);
  }
}
function App_Conditional_5_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 15)(1, "div", 30)(2, "span", 31);
    \u0275\u0275text(3, "Equipo activo");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, App_Conditional_5_Conditional_8_Conditional_4_Template, 1, 1, "tl-icon", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 33);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 34);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const team_r2 = ctx;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("aria-label", "Equipo activo: " + team_r2.name + ". Cambiar de equipo");
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r2.store.teams().length > 1 ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(team_r2.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", team_r2.club || team_r2.category, " \xB7 ", team_r2.season);
  }
}
function App_Conditional_5_For_10_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 36);
    \u0275\u0275element(1, "tl-icon", 37);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r4 = ctx.$implicit;
    \u0275\u0275property("routerLink", item_r4.path)("routerLinkActiveOptions", \u0275\u0275pureFunction1(5, _c0, item_r4.exact));
    \u0275\u0275advance();
    \u0275\u0275property("name", item_r4.icon)("size", 19);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r4.label);
  }
}
function App_Conditional_5_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "nav", 16)(1, "p", 35);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(3, App_Conditional_5_For_10_For_4_Template, 4, 7, "a", 36, _forTrack02);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const group_r5 = ctx.$implicit;
    \u0275\u0275attribute("aria-label", "Navegaci\xF3n " + group_r5.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(group_r5.label);
    \u0275\u0275advance();
    \u0275\u0275repeater(group_r5.items);
  }
}
function App_Conditional_5_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const team_r6 = ctx;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(team_r6.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", team_r6.club || team_r6.category, " \xB7 ", team_r6.season);
  }
}
function App_Conditional_5_For_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 27);
    \u0275\u0275element(1, "tl-icon", 37);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r7 = ctx.$implicit;
    \u0275\u0275property("routerLink", item_r7.path)("routerLinkActiveOptions", \u0275\u0275pureFunction1(5, _c0, item_r7.exact));
    \u0275\u0275advance();
    \u0275\u0275property("name", item_r7.icon)("size", 21);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r7.short);
  }
}
function App_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "a", 10);
    \u0275\u0275text(2, "Saltar al contenido");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "aside", 11)(4, "a", 12);
    \u0275\u0275element(5, "img", 13);
    \u0275\u0275elementStart(6, "span", 14);
    \u0275\u0275text(7, "TRAINLAB");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(8, App_Conditional_5_Conditional_8_Template, 9, 5, "a", 15);
    \u0275\u0275repeaterCreate(9, App_Conditional_5_For_10_Template, 5, 2, "nav", 16, _forTrack1);
    \u0275\u0275elementStart(11, "div", 17)(12, "a", 18);
    \u0275\u0275element(13, "tl-icon", 6);
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15, "Ajustes y cuenta");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 19);
    \u0275\u0275element(17, "tl-icon", 20);
    \u0275\u0275elementStart(18, "span");
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(20, "header", 21);
    \u0275\u0275element(21, "img", 22);
    \u0275\u0275elementStart(22, "div", 23);
    \u0275\u0275conditionalCreate(23, App_Conditional_5_Conditional_23_Template, 4, 3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "a", 24);
    \u0275\u0275element(25, "tl-icon", 6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "main", 25);
    \u0275\u0275element(27, "router-outlet");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "nav", 26);
    \u0275\u0275repeaterCreate(29, App_Conditional_5_For_30_Template, 4, 7, "a", 27, _forTrack02);
    \u0275\u0275elementStart(31, "button", 28);
    \u0275\u0275listener("click", function App_Conditional_5_Template_button_click_31_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.moreOpen.set(true));
    });
    \u0275\u0275element(32, "tl-icon", 29);
    \u0275\u0275elementStart(33, "span");
    \u0275\u0275text(34, "M\xE1s");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_1_0;
    let tmp_6_0;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275conditional((tmp_1_0 = ctx_r2.store.team()) ? 8 : -1, tmp_1_0);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.navGroups);
    \u0275\u0275advance(4);
    \u0275\u0275property("size", 17);
    \u0275\u0275advance(4);
    \u0275\u0275property("size", 15);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.auth.user()?.email);
    \u0275\u0275advance(4);
    \u0275\u0275conditional((tmp_6_0 = ctx_r2.store.team()) ? 23 : -1, tmp_6_0);
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 19);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r2.mobilePrimary);
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 21);
  }
}
function App_For_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 38);
    \u0275\u0275listener("click", function App_For_9_Template_a_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.moreOpen.set(false));
    });
    \u0275\u0275element(1, "tl-icon", 37);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r9 = ctx.$implicit;
    \u0275\u0275property("routerLink", item_r9.path);
    \u0275\u0275advance();
    \u0275\u0275property("name", item_r9.icon)("size", 19);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r9.label);
  }
}
var App = class _App {
  store = inject(WorkspaceStore);
  auth = inject(AuthService);
  router = inject(Router);
  destroyRef = inject(DestroyRef);
  moreOpen = signal(
    false,
    ...ngDevMode ? [{ debugName: "moreOpen" }] : (
      /* istanbul ignore next */
      []
    )
  );
  legalOpen = signal(
    false,
    ...ngDevMode ? [{ debugName: "legalOpen" }] : (
      /* istanbul ignore next */
      []
    )
  );
  navGroups = [
    {
      label: "Entrenar",
      items: [
        { path: "/inicio", label: "Inicio", short: "Inicio", icon: "home", exact: true },
        { path: "/sesiones", label: "Sesiones", short: "Sesiones", icon: "calendar", exact: false },
        {
          path: "/pizarra",
          label: "Pizarra t\xE1ctica",
          short: "Pizarra",
          icon: "pitch",
          exact: false
        },
        {
          path: "/biblioteca",
          label: "Biblioteca",
          short: "Biblioteca",
          icon: "library",
          exact: false
        }
      ]
    },
    {
      label: "Equipo",
      items: [
        { path: "/equipo", label: "Jugadores", short: "Equipo", icon: "users", exact: false },
        { path: "/partidos", label: "Partidos", short: "Partidos", icon: "target", exact: false },
        { path: "/economia", label: "Econom\xEDa", short: "Econom\xEDa", icon: "save", exact: false },
        { path: "/videos", label: "Videos", short: "Videos", icon: "play", exact: false }
      ]
    }
  ];
  mobilePrimary = [
    { path: "/inicio", label: "Inicio", short: "Inicio", icon: "home", exact: true },
    { path: "/sesiones", label: "Sesiones", short: "Sesiones", icon: "calendar", exact: false },
    { path: "/pizarra", label: "Pizarra t\xE1ctica", short: "Pizarra", icon: "pitch", exact: false },
    { path: "/equipo", label: "Jugadores", short: "Equipo", icon: "users", exact: false }
  ];
  mobileMore = [
    {
      path: "/biblioteca",
      label: "Biblioteca",
      short: "Biblioteca",
      icon: "library",
      exact: false
    },
    { path: "/partidos", label: "Partidos", short: "Partidos", icon: "target", exact: false },
    {
      path: "/economia",
      label: "Econom\xEDa y multas",
      short: "Econom\xEDa",
      icon: "save",
      exact: false
    },
    { path: "/videos", label: "Videos y clips", short: "Videos", icon: "play", exact: false }
  ];
  immersiveState = signal(
    false,
    ...ngDevMode ? [{ debugName: "immersiveState" }] : (
      /* istanbul ignore next */
      []
    )
  );
  immersive = this.immersiveState.asReadonly();
  constructor() {
    effect(() => {
      const user = this.auth.user();
      void this.store.setUser(user?.id ?? null);
    });
    this.immersiveState.set(this.router.url.startsWith("/pizarra"));
    this.legalOpen.set(this.router.url.startsWith("/legal"));
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd), takeUntilDestroyed(this.destroyRef)).subscribe((event) => {
      this.immersiveState.set(event.urlAfterRedirects.startsWith("/pizarra"));
      this.legalOpen.set(event.urlAfterRedirects.startsWith("/legal"));
      this.moreOpen.set(false);
    });
  }
  async signOut() {
    this.moreOpen.set(false);
    await this.auth.signOut();
    void this.router.navigateByUrl("/");
  }
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["tl-root"]], decls: 19, vars: 4, consts: [["role", "status", "aria-live", "polite", 1, "boot"], [1, "shell"], ["title", "M\xE1s secciones", "eyebrow", "TrainLab", 3, "closed", "open"], [1, "more-nav"], [1, "more-nav__item", 3, "routerLink"], ["routerLink", "/ajustes", 1, "more-nav__item", 3, "click"], ["name", "sliders", 3, "size"], ["type", "button", 1, "more-nav__item", "more-nav__item--danger", 3, "click"], ["name", "close", 3, "size"], ["src", "assets/brand/trainlab-mark.svg", "alt", "", "width", "44", "height", "44"], ["href", "#contenido", 1, "skip-link"], [1, "sidebar"], ["routerLink", "/inicio", "aria-label", "TrainLab, ir a inicio", 1, "brand"], ["src", "assets/brand/trainlab-mark.svg", "alt", "", "width", "34", "height", "34"], [1, "brand__word"], ["routerLink", "/ajustes", 1, "team-card"], [1, "side-nav"], [1, "sidebar-foot"], ["routerLink", "/ajustes", "routerLinkActive", "is-active", 1, "settings-link"], [1, "local-note"], ["name", "save_check", 3, "size"], [1, "mobile-head"], ["src", "assets/brand/trainlab-mark.svg", "alt", "", "width", "30", "height", "30"], [1, "mobile-head__text"], ["routerLink", "/ajustes", "aria-label", "Ajustes y cuenta", 1, "mobile-settings"], ["id", "contenido", "tabindex", "-1", 1, "content"], ["aria-label", "Navegaci\xF3n principal", 1, "mobile-nav"], ["routerLinkActive", "is-active", "ariaCurrentWhenActive", "page", 1, "mobile-link", 3, "routerLink", "routerLinkActiveOptions"], ["type", "button", 1, "mobile-link", "mobile-link--more", 3, "click"], ["name", "menu", 3, "size"], [1, "team-card__top"], [1, "team-card__eyebrow"], ["name", "chevron-down", 3, "size"], [1, "team-card__name"], [1, "team-card__meta"], [1, "side-nav__label"], ["routerLinkActive", "is-active", "ariaCurrentWhenActive", "page", 1, "side-link", 3, "routerLink", "routerLinkActiveOptions"], [3, "name", "size"], [1, "more-nav__item", 3, "click", "routerLink"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, App_Conditional_0_Template, 1, 0, "router-outlet")(1, App_Conditional_1_Template, 4, 0, "div", 0)(2, App_Conditional_2_Template, 1, 0, "tl-acceso")(3, App_Conditional_3_Template, 1, 0, "tl-crear-equipo")(4, App_Conditional_4_Template, 1, 0, "router-outlet")(5, App_Conditional_5_Template, 35, 7, "div", 1);
      \u0275\u0275elementStart(6, "tl-sheet", 2);
      \u0275\u0275listener("closed", function App_Template_tl_sheet_closed_6_listener() {
        return ctx.moreOpen.set(false);
      });
      \u0275\u0275elementStart(7, "div", 3);
      \u0275\u0275repeaterCreate(8, App_For_9_Template, 4, 4, "a", 4, _forTrack02);
      \u0275\u0275elementStart(10, "a", 5);
      \u0275\u0275listener("click", function App_Template_a_click_10_listener() {
        return ctx.moreOpen.set(false);
      });
      \u0275\u0275element(11, "tl-icon", 6);
      \u0275\u0275elementStart(12, "span");
      \u0275\u0275text(13, "Ajustes y cuenta");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(14, "button", 7);
      \u0275\u0275listener("click", function App_Template_button_click_14_listener() {
        return ctx.signOut();
      });
      \u0275\u0275element(15, "tl-icon", 8);
      \u0275\u0275elementStart(16, "span");
      \u0275\u0275text(17, "Cerrar sesi\xF3n");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275element(18, "tl-toast-host");
    }
    if (rf & 2) {
      \u0275\u0275conditional(ctx.legalOpen() ? 0 : !ctx.auth.ready() || !ctx.store.ready() ? 1 : !ctx.auth.user() || ctx.auth.recoveryMode() ? 2 : !ctx.store.team() ? 3 : ctx.immersive() ? 4 : 5);
      \u0275\u0275advance(6);
      \u0275\u0275property("open", ctx.moreOpen());
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.mobileMore);
      \u0275\u0275advance(3);
      \u0275\u0275property("size", 19);
      \u0275\u0275advance(4);
      \u0275\u0275property("size", 19);
    }
  }, dependencies: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    IconComponent,
    AccesoComponent,
    CrearEquipoComponent,
    SheetComponent,
    ToastHostComponent
  ], styles: [`
.boot[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  min-height: 100dvh;
  background: var(--%NS%ink);
  color: var(--%NS%paper);
  font-size: var(--%NS%fs-sm);
  font-weight: 600;
}
.shell[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: var(--%NS%sidebar-w) minmax(0, 1fr);
  min-height: 100dvh;
}
.skip-link[_ngcontent-%COMP%] {
  position: fixed;
  top: 10px;
  left: 10px;
  z-index: 100;
  padding: 10px 16px;
  border-radius: var(--%NS%radius-sm);
  background: var(--%NS%volt);
  color: var(--%NS%volt-ink);
  font-weight: 700;
  transform: translateY(-200%);
  transition: transform 0.16s ease;
}
.skip-link[_ngcontent-%COMP%]:focus {
  transform: none;
}
.sidebar[_ngcontent-%COMP%]   [_ngcontent-%COMP%]:focus-visible, 
.mobile-head[_ngcontent-%COMP%]   [_ngcontent-%COMP%]:focus-visible, 
.mobile-nav[_ngcontent-%COMP%]   [_ngcontent-%COMP%]:focus-visible {
  outline-color: var(--%NS%volt);
}
.content[_ngcontent-%COMP%]:focus {
  outline: none;
}
.sidebar[_ngcontent-%COMP%] {
  position: sticky;
  top: 0;
  display: flex;
  flex-direction: column;
  gap: var(--%NS%space-5);
  height: 100dvh;
  padding: var(--%NS%space-6) var(--%NS%space-4) var(--%NS%space-5);
  background-color: var(--%NS%ink);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='520' height='780' viewBox='0 0 520 780'%3E%3Cg fill='none' stroke='%23ffffff' stroke-opacity='0.045' stroke-width='2'%3E%3Crect x='-80' y='180' width='680' height='470'/%3E%3Cpath d='M260 180v470'/%3E%3Ccircle cx='260' cy='415' r='88'/%3E%3Crect x='-80' y='290' width='130' height='250'/%3E%3C/g%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: bottom center;
  color: var(--%NS%paper);
  overflow-y: auto;
}
.brand[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 0 var(--%NS%space-2);
}
.brand__word[_ngcontent-%COMP%] {
  font-family: var(--%NS%font-display);
  font-size: 23px;
  font-weight: 800;
  letter-spacing: 0.1em;
  color: var(--%NS%paper);
}
.team-card[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 14px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: var(--%NS%radius-md);
  background: rgba(255, 255, 255, 0.06);
}
.team-card__top[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.team-card__eyebrow[_ngcontent-%COMP%] {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #8fa198;
}
.team-card__tag[_ngcontent-%COMP%] {
  padding: 2px 8px;
  border-radius: var(--%NS%radius-pill);
  background: var(--%NS%volt);
  color: var(--%NS%volt-ink);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.team-card__name[_ngcontent-%COMP%] {
  font-family: var(--%NS%font-display);
  font-size: 25px;
  font-weight: 700;
  line-height: 1.05;
  color: var(--%NS%paper);
}
.team-card__meta[_ngcontent-%COMP%] {
  color: #9fb1a7;
  font-size: var(--%NS%fs-xs);
}
.side-nav[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.side-nav__label[_ngcontent-%COMP%] {
  padding: 0 10px;
  margin-bottom: 6px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #83968c;
}
.side-link[_ngcontent-%COMP%] {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 44px;
  padding: 0 12px;
  border-radius: var(--%NS%radius-sm);
  color: #d5dfd8;
  font-size: var(--%NS%fs-sm);
  font-weight: 600;
  transition: background-color 0.16s ease, color 0.16s ease;
}
.side-link[_ngcontent-%COMP%]:hover {
  background: rgba(255, 255, 255, 0.07);
  color: #fff;
}
.side-link.is-active[_ngcontent-%COMP%] {
  background: rgba(215, 255, 95, 0.12);
  color: var(--%NS%volt);
}
.side-link.is-active[_ngcontent-%COMP%]::before {
  content: "";
  position: absolute;
  left: 0;
  top: 11px;
  bottom: 11px;
  width: 3px;
  border-radius: 0 3px 3px 0;
  background: var(--%NS%volt);
}
.sidebar-foot[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: auto;
  padding: 0 var(--%NS%space-2);
}
.settings-link[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 9px;
  min-height: 38px;
  margin: 0 -6px;
  padding: 0 8px;
  border-radius: var(--%NS%radius-sm);
  color: #c3d0c8;
  font-size: var(--%NS%fs-xs);
  font-weight: 600;
}
.settings-link[_ngcontent-%COMP%]:hover, 
.settings-link.is-active[_ngcontent-%COMP%] {
  background: rgba(255, 255, 255, 0.07);
  color: var(--%NS%volt);
}
.local-note[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #7f9288;
  font-size: var(--%NS%fs-2xs);
}
.mobile-settings[_ngcontent-%COMP%] {
  display: none;
}
.mobile-head[_ngcontent-%COMP%], 
.mobile-nav[_ngcontent-%COMP%] {
  display: none;
}
.mobile-link--more[_ngcontent-%COMP%] {
  border: 0;
  background: transparent;
}
.more-nav[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: calc(var(--%NS%space-2) * -1);
}
.more-nav__item[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 48px;
  padding: 0 12px;
  border: 0;
  border-radius: var(--%NS%radius-sm);
  background: transparent;
  color: var(--%NS%text);
  font-size: var(--%NS%fs-sm);
  font-weight: 600;
  text-align: left;
}
.more-nav__item[_ngcontent-%COMP%]:hover {
  background: var(--%NS%surface-2);
}
.more-nav__item--danger[_ngcontent-%COMP%] {
  color: var(--%NS%danger);
}
.more-nav__item--%NS%danger[_ngcontent-%COMP%]:hover {
  background: var(--%NS%danger-tint);
}
.content[_ngcontent-%COMP%] {
  min-width: 0;
  padding: 34px 40px 56px;
}
@media (max-width: 959px) {
  .shell[_ngcontent-%COMP%] {
    display: block;
  }
  .sidebar[_ngcontent-%COMP%] {
    display: none;
  }
  .mobile-head[_ngcontent-%COMP%] {
    position: sticky;
    top: 0;
    z-index: 30;
    display: flex;
    align-items: center;
    gap: 10px;
    height: var(--%NS%mobile-header-h);
    padding: 0 var(--%NS%space-4);
    background: var(--%NS%ink);
    color: var(--%NS%paper);
  }
  .mobile-head__text[_ngcontent-%COMP%] {
    display: flex;
    flex-direction: column;
    min-width: 0;
    line-height: 1.2;
  }
  .mobile-head__text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {
    font-family: var(--%NS%font-display);
    font-size: 20px;
    font-weight: 700;
    letter-spacing: 0.01em;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .mobile-head__text[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
    color: #9fb1a7;
    font-size: var(--%NS%fs-2xs);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .mobile-head__tag[_ngcontent-%COMP%] {
    margin-left: auto;
    padding: 3px 8px;
    border-radius: var(--%NS%radius-pill);
    background: var(--%NS%volt);
    color: var(--%NS%volt-ink);
    font-size: 10px;
    font-weight: 800;
    text-transform: uppercase;
  }
  .mobile-settings[_ngcontent-%COMP%] {
    display: inline-grid;
    place-items: center;
    width: 38px;
    height: 38px;
    flex: none;
    border-radius: var(--%NS%radius-sm);
    color: #c3d0c8;
  }
  .mobile-settings[_ngcontent-%COMP%]:hover, 
   .mobile-settings[_ngcontent-%COMP%]:focus-visible {
    background: rgba(255, 255, 255, 0.08);
    color: var(--%NS%volt);
  }
  .content[_ngcontent-%COMP%] {
    padding: var(--%NS%space-5) var(--%NS%space-4) calc(var(--%NS%mobile-nav-h) + 28px + env(safe-area-inset-bottom, 0));
  }
  .mobile-nav[_ngcontent-%COMP%] {
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 40;
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    min-height: var(--%NS%mobile-nav-h);
    padding: 6px 4px env(safe-area-inset-bottom, 0);
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    background: var(--%NS%ink);
  }
  .mobile-link[_ngcontent-%COMP%] {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
    min-height: 52px;
    border-radius: var(--%NS%radius-sm);
    color: #9fb1a7;
    font-size: 10px;
    font-weight: 600;
  }
  .mobile-link.is-active[_ngcontent-%COMP%] {
    color: var(--%NS%volt);
  }
}
@media print {
  .sidebar[_ngcontent-%COMP%], 
   .mobile-head[_ngcontent-%COMP%], 
   .mobile-nav[_ngcontent-%COMP%], 
   .toasts[_ngcontent-%COMP%] {
    display: none !important;
  }
  .shell[_ngcontent-%COMP%] {
    display: block;
  }
  .content[_ngcontent-%COMP%] {
    padding: 0 !important;
  }
  body[_ngcontent-%COMP%] {
    background: #fff;
  }
}`] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "tl-root", standalone: true, imports: [
      RouterOutlet,
      RouterLink,
      RouterLinkActive,
      IconComponent,
      AccesoComponent,
      CrearEquipoComponent,
      SheetComponent,
      ToastHostComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `@if (legalOpen()) {
  <router-outlet />
} @else if (!auth.ready() || !store.ready()) {
  <div class="boot" role="status" aria-live="polite">
    <img src="assets/brand/trainlab-mark.svg" alt="" width="44" height="44" />
    <span>Cargando TrainLab\u2026</span>
  </div>
} @else if (!auth.user() || auth.recoveryMode()) {
  <tl-acceso />
} @else if (!store.team()) {
  <tl-crear-equipo />
} @else if (immersive()) {
  <router-outlet />
} @else {
  <div class="shell">
    <a class="skip-link" href="#contenido">Saltar al contenido</a>
    <aside class="sidebar">
      <a class="brand" routerLink="/inicio" aria-label="TrainLab, ir a inicio">
        <img src="assets/brand/trainlab-mark.svg" alt="" width="34" height="34" />
        <span class="brand__word">TRAINLAB</span>
      </a>

      @if (store.team(); as team) {
        <a
          class="team-card"
          routerLink="/ajustes"
          [attr.aria-label]="'Equipo activo: ' + team.name + '. Cambiar de equipo'"
        >
          <div class="team-card__top">
            <span class="team-card__eyebrow">Equipo activo</span>
            @if (store.teams().length > 1) {
              <tl-icon name="chevron-down" [size]="15" />
            }
          </div>
          <p class="team-card__name">{{ team.name }}</p>
          <p class="team-card__meta">{{ team.club || team.category }} \xB7 {{ team.season }}</p>
        </a>
      }

      @for (group of navGroups; track group.label) {
        <nav class="side-nav" [attr.aria-label]="'Navegaci\xF3n ' + group.label">
          <p class="side-nav__label">{{ group.label }}</p>
          @for (item of group.items; track item.path) {
            <a
              class="side-link"
              [routerLink]="item.path"
              routerLinkActive="is-active"
              [routerLinkActiveOptions]="{ exact: item.exact }"
              ariaCurrentWhenActive="page"
            >
              <tl-icon [name]="item.icon" [size]="19" />
              <span>{{ item.label }}</span>
            </a>
          }
        </nav>
      }

      <div class="sidebar-foot">
        <a class="settings-link" routerLink="/ajustes" routerLinkActive="is-active">
          <tl-icon name="sliders" [size]="17" />
          <span>Ajustes y cuenta</span>
        </a>
        <div class="local-note">
          <tl-icon name="save_check" [size]="15" />
          <span>{{ auth.user()?.email }}</span>
        </div>
      </div>
    </aside>

    <header class="mobile-head">
      <img src="assets/brand/trainlab-mark.svg" alt="" width="30" height="30" />
      <div class="mobile-head__text">
        @if (store.team(); as team) {
          <strong>{{ team.name }}</strong>
          <span>{{ team.club || team.category }} \xB7 {{ team.season }}</span>
        }
      </div>
      <a class="mobile-settings" routerLink="/ajustes" aria-label="Ajustes y cuenta">
        <tl-icon name="sliders" [size]="19" />
      </a>
    </header>

    <main id="contenido" class="content" tabindex="-1">
      <router-outlet />
    </main>

    <nav class="mobile-nav" aria-label="Navegaci\xF3n principal">
      @for (item of mobilePrimary; track item.path) {
        <a
          class="mobile-link"
          [routerLink]="item.path"
          routerLinkActive="is-active"
          [routerLinkActiveOptions]="{ exact: item.exact }"
          ariaCurrentWhenActive="page"
        >
          <tl-icon [name]="item.icon" [size]="21" />
          <span>{{ item.short }}</span>
        </a>
      }
      <button type="button" class="mobile-link mobile-link--more" (click)="moreOpen.set(true)">
        <tl-icon name="menu" [size]="21" />
        <span>M\xE1s</span>
      </button>
    </nav>
  </div>
}

<tl-sheet
  [open]="moreOpen()"
  title="M\xE1s secciones"
  eyebrow="TrainLab"
  (closed)="moreOpen.set(false)"
>
  <div class="more-nav">
    @for (item of mobileMore; track item.path) {
      <a class="more-nav__item" [routerLink]="item.path" (click)="moreOpen.set(false)">
        <tl-icon [name]="item.icon" [size]="19" />
        <span>{{ item.label }}</span>
      </a>
    }
    <a class="more-nav__item" routerLink="/ajustes" (click)="moreOpen.set(false)">
      <tl-icon name="sliders" [size]="19" />
      <span>Ajustes y cuenta</span>
    </a>
    <button type="button" class="more-nav__item more-nav__item--danger" (click)="signOut()">
      <tl-icon name="close" [size]="19" />
      <span>Cerrar sesi\xF3n</span>
    </button>
  </div>
</tl-sheet>

<tl-toast-host />
`, styles: [`/* projects/trainlab/src/app/app.scss */
.boot {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  min-height: 100dvh;
  background: var(--ink);
  color: var(--paper);
  font-size: var(--fs-sm);
  font-weight: 600;
}
.shell {
  display: grid;
  grid-template-columns: var(--sidebar-w) minmax(0, 1fr);
  min-height: 100dvh;
}
.skip-link {
  position: fixed;
  top: 10px;
  left: 10px;
  z-index: 100;
  padding: 10px 16px;
  border-radius: var(--radius-sm);
  background: var(--volt);
  color: var(--volt-ink);
  font-weight: 700;
  transform: translateY(-200%);
  transition: transform 0.16s ease;
}
.skip-link:focus {
  transform: none;
}
.sidebar :focus-visible,
.mobile-head :focus-visible,
.mobile-nav :focus-visible {
  outline-color: var(--volt);
}
.content:focus {
  outline: none;
}
.sidebar {
  position: sticky;
  top: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
  height: 100dvh;
  padding: var(--space-6) var(--space-4) var(--space-5);
  background-color: var(--ink);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='520' height='780' viewBox='0 0 520 780'%3E%3Cg fill='none' stroke='%23ffffff' stroke-opacity='0.045' stroke-width='2'%3E%3Crect x='-80' y='180' width='680' height='470'/%3E%3Cpath d='M260 180v470'/%3E%3Ccircle cx='260' cy='415' r='88'/%3E%3Crect x='-80' y='290' width='130' height='250'/%3E%3C/g%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: bottom center;
  color: var(--paper);
  overflow-y: auto;
}
.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 0 var(--space-2);
}
.brand__word {
  font-family: var(--font-display);
  font-size: 23px;
  font-weight: 800;
  letter-spacing: 0.1em;
  color: var(--paper);
}
.team-card {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 14px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: var(--radius-md);
  background: rgba(255, 255, 255, 0.06);
}
.team-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.team-card__eyebrow {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #8fa198;
}
.team-card__tag {
  padding: 2px 8px;
  border-radius: var(--radius-pill);
  background: var(--volt);
  color: var(--volt-ink);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.team-card__name {
  font-family: var(--font-display);
  font-size: 25px;
  font-weight: 700;
  line-height: 1.05;
  color: var(--paper);
}
.team-card__meta {
  color: #9fb1a7;
  font-size: var(--fs-xs);
}
.side-nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.side-nav__label {
  padding: 0 10px;
  margin-bottom: 6px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #83968c;
}
.side-link {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 44px;
  padding: 0 12px;
  border-radius: var(--radius-sm);
  color: #d5dfd8;
  font-size: var(--fs-sm);
  font-weight: 600;
  transition: background-color 0.16s ease, color 0.16s ease;
}
.side-link:hover {
  background: rgba(255, 255, 255, 0.07);
  color: #fff;
}
.side-link.is-active {
  background: rgba(215, 255, 95, 0.12);
  color: var(--volt);
}
.side-link.is-active::before {
  content: "";
  position: absolute;
  left: 0;
  top: 11px;
  bottom: 11px;
  width: 3px;
  border-radius: 0 3px 3px 0;
  background: var(--volt);
}
.sidebar-foot {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: auto;
  padding: 0 var(--space-2);
}
.settings-link {
  display: flex;
  align-items: center;
  gap: 9px;
  min-height: 38px;
  margin: 0 -6px;
  padding: 0 8px;
  border-radius: var(--radius-sm);
  color: #c3d0c8;
  font-size: var(--fs-xs);
  font-weight: 600;
}
.settings-link:hover,
.settings-link.is-active {
  background: rgba(255, 255, 255, 0.07);
  color: var(--volt);
}
.local-note {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #7f9288;
  font-size: var(--fs-2xs);
}
.mobile-settings {
  display: none;
}
.mobile-head,
.mobile-nav {
  display: none;
}
.mobile-link--more {
  border: 0;
  background: transparent;
}
.more-nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: calc(var(--space-2) * -1);
}
.more-nav__item {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 48px;
  padding: 0 12px;
  border: 0;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text);
  font-size: var(--fs-sm);
  font-weight: 600;
  text-align: left;
}
.more-nav__item:hover {
  background: var(--surface-2);
}
.more-nav__item--danger {
  color: var(--danger);
}
.more-nav__item--danger:hover {
  background: var(--danger-tint);
}
.content {
  min-width: 0;
  padding: 34px 40px 56px;
}
@media (max-width: 959px) {
  .shell {
    display: block;
  }
  .sidebar {
    display: none;
  }
  .mobile-head {
    position: sticky;
    top: 0;
    z-index: 30;
    display: flex;
    align-items: center;
    gap: 10px;
    height: var(--mobile-header-h);
    padding: 0 var(--space-4);
    background: var(--ink);
    color: var(--paper);
  }
  .mobile-head__text {
    display: flex;
    flex-direction: column;
    min-width: 0;
    line-height: 1.2;
  }
  .mobile-head__text strong {
    font-family: var(--font-display);
    font-size: 20px;
    font-weight: 700;
    letter-spacing: 0.01em;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .mobile-head__text span {
    color: #9fb1a7;
    font-size: var(--fs-2xs);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .mobile-head__tag {
    margin-left: auto;
    padding: 3px 8px;
    border-radius: var(--radius-pill);
    background: var(--volt);
    color: var(--volt-ink);
    font-size: 10px;
    font-weight: 800;
    text-transform: uppercase;
  }
  .mobile-settings {
    display: inline-grid;
    place-items: center;
    width: 38px;
    height: 38px;
    flex: none;
    border-radius: var(--radius-sm);
    color: #c3d0c8;
  }
  .mobile-settings:hover,
  .mobile-settings:focus-visible {
    background: rgba(255, 255, 255, 0.08);
    color: var(--volt);
  }
  .content {
    padding: var(--space-5) var(--space-4) calc(var(--mobile-nav-h) + 28px + env(safe-area-inset-bottom, 0));
  }
  .mobile-nav {
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 40;
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    min-height: var(--mobile-nav-h);
    padding: 6px 4px env(safe-area-inset-bottom, 0);
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    background: var(--ink);
  }
  .mobile-link {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
    min-height: 52px;
    border-radius: var(--radius-sm);
    color: #9fb1a7;
    font-size: 10px;
    font-weight: 600;
  }
  .mobile-link.is-active {
    color: var(--volt);
  }
}
@media print {
  .sidebar,
  .mobile-head,
  .mobile-nav,
  .toasts {
    display: none !important;
  }
  .shell {
    display: block;
  }
  .content {
    padding: 0 !important;
  }
  body {
    background: #fff;
  }
}
`] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "projects/trainlab/src/app/app.ts", lineNumber: 50 });
})();

// node_modules/@angular/service-worker/fesm2022/service-worker.mjs
/**
 * @license Angular v22.2.3
 * (c) 2010-2026 Google LLC. https://angular.dev/
 * License: MIT
 */
var ERR_SW_NOT_SUPPORTED = "Service workers are disabled or not supported by this browser";
var NgswCommChannel = class {
  serviceWorker;
  worker;
  registration;
  events;
  constructor(serviceWorker, injector) {
    this.serviceWorker = serviceWorker;
    if (!serviceWorker) {
      this.worker = this.events = this.registration = new Observable((subscriber) => subscriber.error(new RuntimeError(5601, (typeof ngDevMode === "undefined" || ngDevMode) && ERR_SW_NOT_SUPPORTED)));
    } else {
      let currentWorker = null;
      const workerSubject = new Subject();
      this.worker = new Observable((subscriber) => {
        if (currentWorker !== null) {
          subscriber.next(currentWorker);
        }
        return workerSubject.subscribe((v) => subscriber.next(v));
      });
      const updateController = () => {
        const {
          controller
        } = serviceWorker;
        if (controller === null) {
          return;
        }
        currentWorker = controller;
        workerSubject.next(currentWorker);
      };
      serviceWorker.addEventListener("controllerchange", updateController);
      updateController();
      this.registration = this.worker.pipe(switchMap(() => serviceWorker.getRegistration().then((registration) => {
        if (!registration) {
          throw new RuntimeError(5601, (typeof ngDevMode === "undefined" || ngDevMode) && ERR_SW_NOT_SUPPORTED);
        }
        return registration;
      })));
      const _events = new Subject();
      this.events = _events.asObservable();
      const messageListener = (event) => {
        const {
          data
        } = event;
        if (data?.type) {
          _events.next(data);
        }
      };
      serviceWorker.addEventListener("message", messageListener);
      const appRef = injector?.get(ApplicationRef, null, {
        optional: true
      });
      appRef?.onDestroy(() => {
        serviceWorker.removeEventListener("controllerchange", updateController);
        serviceWorker.removeEventListener("message", messageListener);
      });
    }
  }
  postMessage(action, payload) {
    return new Promise((resolve) => {
      this.worker.pipe(take(1)).subscribe((sw) => {
        sw.postMessage(__spreadValues({
          action
        }, payload));
        resolve();
      });
    });
  }
  postMessageWithOperation(type, payload, operationNonce) {
    const waitForOperationCompleted = this.waitForOperationCompleted(operationNonce);
    const postMessage = this.postMessage(type, payload);
    return Promise.all([postMessage, waitForOperationCompleted]).then(([, result]) => result);
  }
  generateNonce() {
    return Math.round(Math.random() * 1e7);
  }
  eventsOfType(type) {
    let filterFn;
    if (typeof type === "string") {
      filterFn = (event) => event.type === type;
    } else {
      filterFn = (event) => type.includes(event.type);
    }
    return this.events.pipe(filter(filterFn));
  }
  nextEventOfType(type) {
    return this.eventsOfType(type).pipe(take(1));
  }
  waitForOperationCompleted(nonce) {
    return new Promise((resolve, reject) => {
      this.eventsOfType("OPERATION_COMPLETED").pipe(filter((event) => event.nonce === nonce), take(1), map((event) => {
        if (event.result !== void 0) {
          return event.result;
        }
        throw new Error(event.error);
      })).subscribe({
        next: resolve,
        error: reject
      });
    });
  }
  get isEnabled() {
    return !!this.serviceWorker;
  }
};
var SwPush = class _SwPush {
  sw;
  messages;
  notificationClicks;
  notificationCloses;
  pushSubscriptionChanges;
  subscription;
  get isEnabled() {
    return this.sw.isEnabled;
  }
  pushManager = null;
  subscriptionChanges = new Subject();
  constructor(sw) {
    this.sw = sw;
    if (!sw.isEnabled) {
      this.messages = NEVER;
      this.notificationClicks = NEVER;
      this.notificationCloses = NEVER;
      this.pushSubscriptionChanges = NEVER;
      this.subscription = NEVER;
      return;
    }
    this.messages = this.sw.eventsOfType("PUSH").pipe(map((message) => message.data));
    this.notificationClicks = this.sw.eventsOfType("NOTIFICATION_CLICK").pipe(map((message) => message.data));
    this.notificationCloses = this.sw.eventsOfType("NOTIFICATION_CLOSE").pipe(map((message) => message.data));
    this.pushSubscriptionChanges = this.sw.eventsOfType("PUSH_SUBSCRIPTION_CHANGE").pipe(map((message) => message.data));
    this.pushManager = this.sw.registration.pipe(map((registration) => registration.pushManager));
    const workerDrivenSubscriptions = this.pushManager.pipe(switchMap((pm) => pm.getSubscription()));
    this.subscription = new Observable((subscriber) => {
      const workerDrivenSubscription = workerDrivenSubscriptions.subscribe(subscriber);
      const subscriptionChanges = this.subscriptionChanges.subscribe(subscriber);
      return () => {
        workerDrivenSubscription.unsubscribe();
        subscriptionChanges.unsubscribe();
      };
    });
  }
  requestSubscription(options) {
    if (!this.sw.isEnabled || this.pushManager === null) {
      return Promise.reject(new Error(ERR_SW_NOT_SUPPORTED));
    }
    const pushOptions = {
      userVisibleOnly: true
    };
    let key = this.decodeBase64(options.serverPublicKey.replace(/_/g, "/").replace(/-/g, "+"));
    let applicationServerKey = new Uint8Array(new ArrayBuffer(key.length));
    for (let i = 0; i < key.length; i++) {
      applicationServerKey[i] = key.charCodeAt(i);
    }
    pushOptions.applicationServerKey = applicationServerKey;
    return new Promise((resolve, reject) => {
      this.pushManager.pipe(switchMap((pm) => pm.subscribe(pushOptions)), take(1)).subscribe({
        next: (sub) => {
          this.subscriptionChanges.next(sub);
          resolve(sub);
        },
        error: reject
      });
    });
  }
  unsubscribe() {
    if (!this.sw.isEnabled) {
      return Promise.reject(new Error(ERR_SW_NOT_SUPPORTED));
    }
    const doUnsubscribe = (sub) => {
      if (sub === null) {
        throw new RuntimeError(5602, (typeof ngDevMode === "undefined" || ngDevMode) && "Not subscribed to push notifications.");
      }
      return sub.unsubscribe().then((success) => {
        if (!success) {
          throw new RuntimeError(5603, (typeof ngDevMode === "undefined" || ngDevMode) && "Unsubscribe failed!");
        }
        this.subscriptionChanges.next(null);
      });
    };
    return new Promise((resolve, reject) => {
      this.subscription.pipe(take(1), switchMap(doUnsubscribe)).subscribe({
        next: resolve,
        error: reject
      });
    });
  }
  decodeBase64(input) {
    return atob(input);
  }
  static \u0275fac = function SwPush_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SwPush)(\u0275\u0275inject(NgswCommChannel));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _SwPush,
    factory: _SwPush.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SwPush, [{
    type: Injectable
  }], () => [{
    type: NgswCommChannel
  }], null);
})();
var SwUpdate = class _SwUpdate {
  sw;
  versionUpdates;
  unrecoverable;
  get isEnabled() {
    return this.sw.isEnabled;
  }
  ongoingCheckForUpdate = null;
  constructor(sw) {
    this.sw = sw;
    if (!sw.isEnabled) {
      this.versionUpdates = NEVER;
      this.unrecoverable = NEVER;
      return;
    }
    this.versionUpdates = this.sw.eventsOfType(["VERSION_DETECTED", "VERSION_INSTALLATION_FAILED", "VERSION_READY", "NO_NEW_VERSION_DETECTED"]);
    this.unrecoverable = this.sw.eventsOfType("UNRECOVERABLE_STATE");
  }
  checkForUpdate() {
    if (!this.sw.isEnabled) {
      return Promise.reject(new Error(ERR_SW_NOT_SUPPORTED));
    }
    if (this.ongoingCheckForUpdate) {
      return this.ongoingCheckForUpdate;
    }
    const nonce = this.sw.generateNonce();
    this.ongoingCheckForUpdate = this.sw.postMessageWithOperation("CHECK_FOR_UPDATES", {
      nonce
    }, nonce).finally(() => {
      this.ongoingCheckForUpdate = null;
    });
    return this.ongoingCheckForUpdate;
  }
  activateUpdate() {
    if (!this.sw.isEnabled) {
      return Promise.reject(new RuntimeError(5601, (typeof ngDevMode === "undefined" || ngDevMode) && ERR_SW_NOT_SUPPORTED));
    }
    const nonce = this.sw.generateNonce();
    return this.sw.postMessageWithOperation("ACTIVATE_UPDATE", {
      nonce
    }, nonce);
  }
  static \u0275fac = function SwUpdate_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SwUpdate)(\u0275\u0275inject(NgswCommChannel));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _SwUpdate,
    factory: _SwUpdate.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SwUpdate, [{
    type: Injectable
  }], () => [{
    type: NgswCommChannel
  }], null);
})();
var SCRIPT = new InjectionToken(typeof ngDevMode !== "undefined" && ngDevMode ? "NGSW_REGISTER_SCRIPT" : "");
function ngswAppInitializer() {
  if (false) {
    return;
  }
  const options = inject(SwRegistrationOptions);
  if (!("serviceWorker" in navigator && options.enabled !== false)) {
    return;
  }
  const script = inject(SCRIPT);
  const ngZone = inject(NgZone);
  const appRef = inject(ApplicationRef);
  ngZone.runOutsideAngular(() => {
    const sw = navigator.serviceWorker;
    const onControllerChange = () => sw.controller?.postMessage({
      action: "INITIALIZE"
    });
    sw.addEventListener("controllerchange", onControllerChange);
    appRef.onDestroy(() => {
      sw.removeEventListener("controllerchange", onControllerChange);
    });
  });
  ngZone.runOutsideAngular(() => {
    let readyToRegister;
    const {
      registrationStrategy
    } = options;
    if (typeof registrationStrategy === "function") {
      readyToRegister = new Promise((resolve) => registrationStrategy().subscribe(() => resolve()));
    } else {
      const [strategy, ...args] = (registrationStrategy || "registerWhenStable:30000").split(":");
      switch (strategy) {
        case "registerImmediately":
          readyToRegister = Promise.resolve();
          break;
        case "registerWithDelay":
          readyToRegister = delayWithTimeout(+args[0] || 0);
          break;
        case "registerWhenStable":
          readyToRegister = Promise.race([appRef.whenStable(), delayWithTimeout(+args[0])]);
          break;
        default:
          throw new RuntimeError(5600, (typeof ngDevMode === "undefined" || ngDevMode) && `Unknown ServiceWorker registration strategy: ${options.registrationStrategy}`);
      }
    }
    readyToRegister.then(() => {
      if (appRef.destroyed) {
        return;
      }
      navigator.serviceWorker.register(script, {
        scope: options.scope,
        updateViaCache: options.updateViaCache,
        type: options.type
      }).catch((err) => console.error(formatRuntimeError(5604, (typeof ngDevMode === "undefined" || ngDevMode) && "Service worker registration failed with: " + err)));
    });
  });
}
function delayWithTimeout(timeout) {
  return new Promise((resolve) => setTimeout(resolve, timeout));
}
function ngswCommChannelFactory() {
  const opts = inject(SwRegistrationOptions);
  const injector = inject(Injector);
  const isBrowser = true;
  return new NgswCommChannel(isBrowser && opts.enabled !== false ? navigator.serviceWorker : void 0, injector);
}
var SwRegistrationOptions = class {
  enabled;
  updateViaCache;
  type;
  scope;
  registrationStrategy;
};
function provideServiceWorker(script, options = {}) {
  return makeEnvironmentProviders([SwPush, SwUpdate, {
    provide: SCRIPT,
    useValue: script
  }, {
    provide: SwRegistrationOptions,
    useValue: options
  }, {
    provide: NgswCommChannel,
    useFactory: ngswCommChannelFactory
  }, provideAppInitializer(ngswAppInitializer)]);
}
var ServiceWorkerModule = class _ServiceWorkerModule {
  static register(script, options = {}) {
    return {
      ngModule: _ServiceWorkerModule,
      providers: [provideServiceWorker(script, options)]
    };
  }
  static \u0275fac = function ServiceWorkerModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ServiceWorkerModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _ServiceWorkerModule
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    providers: [SwPush, SwUpdate]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ServiceWorkerModule, [{
    type: NgModule,
    args: [{
      providers: [SwPush, SwUpdate]
    }]
  }], null, null);
})();

// projects/trainlab/src/app/app.routes.ts
var routes = [
  { path: "", pathMatch: "full", redirectTo: "inicio" },
  {
    path: "legal/:doc",
    loadComponent: () => import("./chunk-AWZDFUA2.js").then((m) => m.LegalComponent)
  },
  {
    path: "inicio",
    loadComponent: () => import("./chunk-HJIBZRSJ.js").then((m) => m.InicioComponent)
  },
  {
    path: "sesiones",
    loadComponent: () => import("./chunk-WT6BFPRQ.js").then((m) => m.SesionesComponent)
  },
  {
    path: "sesiones/:id",
    loadComponent: () => import("./chunk-JY3432XM.js").then((m) => m.SesionEditorComponent)
  },
  {
    path: "biblioteca",
    loadComponent: () => import("./chunk-CGMLEZEZ.js").then((m) => m.BibliotecaComponent)
  },
  {
    path: "pizarra",
    loadComponent: () => import("./chunk-ZFYHEQY3.js").then((m) => m.PizarraComponent)
  },
  {
    path: "pizarra/:id",
    loadComponent: () => import("./chunk-ZFYHEQY3.js").then((m) => m.PizarraComponent)
  },
  {
    path: "equipo",
    loadComponent: () => import("./chunk-DLKSQ6UH.js").then((m) => m.EquipoComponent)
  },
  {
    path: "partidos",
    loadComponent: () => import("./chunk-BF6GRPQR.js").then((m) => m.PartidosComponent)
  },
  {
    path: "economia",
    loadComponent: () => import("./chunk-DTP6OOPH.js").then((m) => m.EconomiaComponent)
  },
  {
    path: "videos",
    loadComponent: () => import("./chunk-CLNPNYPL.js").then((m) => m.VideosComponent)
  },
  {
    path: "ajustes",
    loadComponent: () => import("./chunk-DPIZRHIS.js").then((m) => m.AjustesComponent)
  },
  { path: "**", redirectTo: "inicio" }
];

// projects/trainlab/src/app/app.config.ts
var appConfig = {
  providers: [
    provideRouter(routes, withComponentInputBinding()),
    provideServiceWorker("ngsw-worker.js", {
      enabled: !isDevMode(),
      registrationStrategy: "registerWhenStable:30000"
    }),
    provideAppInitializer(async () => {
      const auth = inject(AuthService);
      const store = inject(WorkspaceStore);
      await auth.init();
      await store.init(auth.user()?.id ?? null);
    })
  ]
};

// projects/trainlab/src/main.ts
void bootstrapApplication(App, appConfig);

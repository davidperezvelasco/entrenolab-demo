import {
  ChangeDetectionStrategy,
  Component,
  IconComponent,
  Injectable,
  Input,
  Output,
  ViewChild,
  effect,
  input,
  output,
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
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵqueryAdvance,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵviewQuerySignal
} from "./chunk-3NWPBVNG.js";

// projects/trainlab/src/app/shared/sheet.ts
var _c0 = ["dialog"];
var _c1 = ["*"];
function SheetComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.eyebrow());
  }
}
var SheetComponent = class _SheetComponent {
  open = input(
    false,
    ...ngDevMode ? [{ debugName: "open" }] : (
      /* istanbul ignore next */
      []
    )
  );
  title = input(
    "",
    ...ngDevMode ? [{ debugName: "title" }] : (
      /* istanbul ignore next */
      []
    )
  );
  eyebrow = input(
    "",
    ...ngDevMode ? [{ debugName: "eyebrow" }] : (
      /* istanbul ignore next */
      []
    )
  );
  wide = input(
    false,
    ...ngDevMode ? [{ debugName: "wide" }] : (
      /* istanbul ignore next */
      []
    )
  );
  closed = output();
  dialogRef = viewChild.required(
    "dialog",
    ...ngDevMode ? [{ debugName: "dialogRef" }] : (
      /* istanbul ignore next */
      []
    )
  );
  constructor() {
    effect(() => {
      const dialog = this.dialogRef().nativeElement;
      const open = this.open();
      if (open && !dialog.open) {
        dialog.showModal();
      } else if (!open && dialog.open) {
        dialog.close();
      }
    });
  }
  onClose() {
    this.closed.emit();
  }
  onBackdrop(event) {
    if (event.target === this.dialogRef().nativeElement) {
      this.dialogRef().nativeElement.close();
    }
  }
  static \u0275fac = function SheetComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SheetComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SheetComponent, selectors: [["tl-sheet"]], viewQuery: function SheetComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx.dialogRef, _c0, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance();
    }
  }, inputs: { open: [1, "open"], title: [1, "title"], eyebrow: [1, "eyebrow"], wide: [1, "wide"] }, outputs: { closed: "closed" }, ngContentSelectors: _c1, decls: 12, vars: 8, consts: [["dialog", ""], [1, "sheet", 3, "close", "click"], [1, "sheet__panel"], [1, "sheet__head"], [1, "eyebrow"], [1, "sheet__title"], ["type", "button", "aria-label", "Cerrar", 1, "btn", "btn--ghost", "btn--icon", 3, "click"], ["name", "close", 3, "size"], [1, "sheet__body"]], template: function SheetComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275projectionDef();
      \u0275\u0275elementStart(0, "dialog", 1, 0);
      \u0275\u0275listener("close", function SheetComponent_Template_dialog_close_0_listener() {
        return ctx.onClose();
      })("click", function SheetComponent_Template_dialog_click_0_listener($event) {
        return ctx.onBackdrop($event);
      });
      \u0275\u0275elementStart(2, "div", 2)(3, "header", 3)(4, "div");
      \u0275\u0275conditionalCreate(5, SheetComponent_Conditional_5_Template, 2, 1, "p", 4);
      \u0275\u0275elementStart(6, "h2", 5);
      \u0275\u0275text(7);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "button", 6);
      \u0275\u0275listener("click", function SheetComponent_Template_button_click_8_listener() {
        \u0275\u0275restoreView(_r1);
        const dialog_r3 = \u0275\u0275reference(1);
        return \u0275\u0275resetView(dialog_r3.close());
      });
      \u0275\u0275element(9, "tl-icon", 7);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(10, "div", 8);
      \u0275\u0275projection(11);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275classProp("sheet--wide", ctx.wide());
      \u0275\u0275attribute("aria-label", ctx.title());
      \u0275\u0275advance(2);
      \u0275\u0275classProp("sheet__panel--wide", ctx.wide());
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.eyebrow() ? 5 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.title());
      \u0275\u0275advance(2);
      \u0275\u0275property("size", 20);
    }
  }, dependencies: [IconComponent], styles: ["\n.sheet[_ngcontent-%COMP%] {\n  width: min(480px, 100vw - 32px);\n  max-width: none;\n  max-height: calc(100dvh - 32px);\n  padding: 0;\n  border: 0;\n  border-radius: var(--%NS%radius-lg);\n  background: transparent;\n  color: var(--%NS%text);\n  overflow: visible;\n}\n.sheet--wide[_ngcontent-%COMP%] {\n  width: min(720px, 100vw - 32px);\n}\n.sheet[_ngcontent-%COMP%]::backdrop {\n  background: rgba(8, 20, 15, 0.58);\n}\n.sheet__panel[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  width: 100%;\n  max-height: calc(100dvh - 32px);\n  border: 1px solid var(--%NS%line);\n  border-radius: var(--%NS%radius-lg);\n  background: var(--%NS%surface);\n  box-shadow: var(--%NS%shadow-md);\n  overflow: hidden;\n}\n.sheet__head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: var(--%NS%space-4);\n  padding: var(--%NS%space-5) var(--%NS%space-6) var(--%NS%space-4);\n  border-bottom: 1px solid var(--%NS%line);\n}\n.sheet__title[_ngcontent-%COMP%] {\n  margin-top: 4px;\n  font-family: var(--%NS%font-display);\n  font-size: 28px;\n  font-weight: 800;\n  line-height: 1;\n}\n.sheet__body[_ngcontent-%COMP%] {\n  padding: var(--%NS%space-5) var(--%NS%space-6) var(--%NS%space-6);\n  overflow-y: auto;\n  overscroll-behavior: contain;\n}\n@media (max-width: 640px) {\n  .sheet[_ngcontent-%COMP%], \n   .sheet--wide[_ngcontent-%COMP%] {\n    width: 100%;\n    max-width: 100%;\n    max-height: 92dvh;\n    margin: auto 0 0;\n    border-radius: 0;\n  }\n  .sheet__panel[_ngcontent-%COMP%] {\n    max-height: 92dvh;\n    border-radius: var(--%NS%radius-lg) var(--%NS%radius-lg) 0 0;\n    border-bottom: 0;\n    padding-bottom: env(safe-area-inset-bottom, 0);\n  }\n  .sheet__head[_ngcontent-%COMP%] {\n    padding: var(--%NS%space-4) var(--%NS%space-4) var(--%NS%space-3);\n  }\n  .sheet__body[_ngcontent-%COMP%] {\n    padding: var(--%NS%space-4) var(--%NS%space-4) var(--%NS%space-5);\n  }\n}"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SheetComponent, [{
    type: Component,
    args: [{ selector: "tl-sheet", standalone: true, imports: [IconComponent], template: `
    <dialog
      #dialog
      class="sheet"
      [class.sheet--wide]="wide()"
      [attr.aria-label]="title()"
      (close)="onClose()"
      (click)="onBackdrop($event)"
    >
      <div class="sheet__panel" [class.sheet__panel--wide]="wide()">
        <header class="sheet__head">
          <div>
            @if (eyebrow()) {
              <p class="eyebrow">{{ eyebrow() }}</p>
            }
            <h2 class="sheet__title">{{ title() }}</h2>
          </div>
          <button
            type="button"
            class="btn btn--ghost btn--icon"
            (click)="dialog.close()"
            aria-label="Cerrar"
          >
            <tl-icon name="close" [size]="20" />
          </button>
        </header>
        <div class="sheet__body">
          <ng-content />
        </div>
      </div>
    </dialog>
  `, changeDetection: ChangeDetectionStrategy.OnPush, styles: ["/* angular:styles/component:scss;db9431e107f21214;F:\\Proyectos\\EntrenoLab-Comercial\\projects\\trainlab\\src\\app\\shared\\sheet.ts */\n.sheet {\n  width: min(480px, 100vw - 32px);\n  max-width: none;\n  max-height: calc(100dvh - 32px);\n  padding: 0;\n  border: 0;\n  border-radius: var(--radius-lg);\n  background: transparent;\n  color: var(--text);\n  overflow: visible;\n}\n.sheet--wide {\n  width: min(720px, 100vw - 32px);\n}\n.sheet::backdrop {\n  background: rgba(8, 20, 15, 0.58);\n}\n.sheet__panel {\n  display: flex;\n  flex-direction: column;\n  width: 100%;\n  max-height: calc(100dvh - 32px);\n  border: 1px solid var(--line);\n  border-radius: var(--radius-lg);\n  background: var(--surface);\n  box-shadow: var(--shadow-md);\n  overflow: hidden;\n}\n.sheet__head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: var(--space-4);\n  padding: var(--space-5) var(--space-6) var(--space-4);\n  border-bottom: 1px solid var(--line);\n}\n.sheet__title {\n  margin-top: 4px;\n  font-family: var(--font-display);\n  font-size: 28px;\n  font-weight: 800;\n  line-height: 1;\n}\n.sheet__body {\n  padding: var(--space-5) var(--space-6) var(--space-6);\n  overflow-y: auto;\n  overscroll-behavior: contain;\n}\n@media (max-width: 640px) {\n  .sheet,\n  .sheet--wide {\n    width: 100%;\n    max-width: 100%;\n    max-height: 92dvh;\n    margin: auto 0 0;\n    border-radius: 0;\n  }\n  .sheet__panel {\n    max-height: 92dvh;\n    border-radius: var(--radius-lg) var(--radius-lg) 0 0;\n    border-bottom: 0;\n    padding-bottom: env(safe-area-inset-bottom, 0);\n  }\n  .sheet__head {\n    padding: var(--space-4) var(--space-4) var(--space-3);\n  }\n  .sheet__body {\n    padding: var(--space-4) var(--space-4) var(--space-5);\n  }\n}\n"] }]
  }], () => [], { open: [{ type: Input, args: [{ isSignal: true, alias: "open", required: false }] }], title: [{ type: Input, args: [{ isSignal: true, alias: "title", required: false }] }], eyebrow: [{ type: Input, args: [{ isSignal: true, alias: "eyebrow", required: false }] }], wide: [{ type: Input, args: [{ isSignal: true, alias: "wide", required: false }] }], closed: [{ type: Output, args: ["closed"] }], dialogRef: [{ type: ViewChild, args: ["dialog", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SheetComponent, { className: "SheetComponent", filePath: "projects/trainlab/src/app/shared/sheet.ts", lineNumber: 132 });
})();

// projects/trainlab/src/app/shared/toast.service.ts
var ToastService = class _ToastService {
  counter = 0;
  messages = signal(
    [],
    ...ngDevMode ? [{ debugName: "messages" }] : (
      /* istanbul ignore next */
      []
    )
  );
  show(text, tone = "neutral") {
    const id = ++this.counter;
    this.messages.update((list) => [...list.slice(-2), { id, text, tone }]);
    setTimeout(() => this.dismiss(id), 3200);
  }
  dismiss(id) {
    this.messages.update((list) => list.filter((m) => m.id !== id));
  }
  static \u0275fac = function ToastService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ToastService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ToastService, factory: _ToastService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ToastService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  SheetComponent,
  ToastService
};

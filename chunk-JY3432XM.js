import {
  cloneBlock,
  createBlock,
  formatDuration,
  formatSessionDate,
  reorderBlocks,
  totalMinutes
} from "./chunk-JUYOA4FZ.js";
import {
  takeUntilDestroyed
} from "./chunk-5T23VVXK.js";
import {
  BoardPreviewComponent
} from "./chunk-5YWBEQYX.js";
import {
  ActivatedRoute,
  RouterLink
} from "./chunk-4RX2FWVT.js";
import {
  SheetComponent,
  ToastService
} from "./chunk-2HH6LCVI.js";
import {
  WorkspaceStore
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
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵtextInterpolate4
} from "./chunk-3NWPBVNG.js";

// projects/trainlab/src/app/features/sesiones/sesion-editor.component.ts
var _c0 = (a0) => ["/pizarra", a0];
var _forTrack0 = ($index, $item) => $item.id;
function SesionEditorComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2);
    \u0275\u0275element(3, "tl-icon", 3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h2", 4);
    \u0275\u0275text(5, "Sesi\xF3n no encontrada");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 5);
    \u0275\u0275text(7, "Puede que se haya eliminado o que el enlace no sea v\xE1lido.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "a", 6);
    \u0275\u0275text(9, "Volver a sesiones");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 24);
  }
}
function SesionEditorComponent_Conditional_1_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 12);
    \u0275\u0275element(1, "tl-icon", 60);
    \u0275\u0275text(2, " No guardado ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 15);
  }
}
function SesionEditorComponent_Conditional_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 13);
    \u0275\u0275text(1, "Guardando\u2026");
    \u0275\u0275elementEnd();
  }
}
function SesionEditorComponent_Conditional_1_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 14);
    \u0275\u0275element(1, "tl-icon", 61);
    \u0275\u0275text(2, " Guardado");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("size", 15);
  }
}
function SesionEditorComponent_Conditional_1_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const team_r3 = ctx;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate3(" ", team_r3.club || team_r3.category, " \xB7 ", team_r3.name, " \xB7 ", team_r3.season, " ");
  }
}
function SesionEditorComponent_Conditional_1_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 31)(1, "strong");
    \u0275\u0275text(2, "Material:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.materialsSummary());
  }
}
function SesionEditorComponent_Conditional_1_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36)(1, "p");
    \u0275\u0275text(2, "A\xF1ade ejercicios de tu biblioteca o crea un bloque libre para empezar.");
    \u0275\u0275elementEnd()();
  }
}
function SesionEditorComponent_Conditional_1_Conditional_41_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 80);
    \u0275\u0275element(1, "tl-board-preview", 81);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ex_r5 = ctx;
    const block_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("block__thumb--link", ctx_r1.openableExercise(block_r6));
    \u0275\u0275property("routerLink", ctx_r1.openableExercise(block_r6) ? \u0275\u0275pureFunction1(5, _c0, ex_r5.id) : null);
    \u0275\u0275attribute("aria-label", ctx_r1.openableExercise(block_r6) ? "Abrir " + ex_r5.title + " en la pizarra" : null);
    \u0275\u0275advance();
    \u0275\u0275property("doc", ex_r5.board);
  }
}
function SesionEditorComponent_Conditional_1_Conditional_41_For_2_Conditional_23_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ex_r8 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" \xB7 ", ex_r8.material, " ");
  }
}
function SesionEditorComponent_Conditional_1_Conditional_41_For_2_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 78)(1, "span", 82);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275conditionalCreate(4, SesionEditorComponent_Conditional_1_Conditional_41_For_2_Conditional_23_Conditional_4_Template, 1, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ex_r8 = ctx;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ex_r8.category);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", ex_r8.playersMin, " jug. \xB7 ", ex_r8.durationMin, " min de referencia ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ex_r8.material ? 4 : -1);
  }
}
function SesionEditorComponent_Conditional_1_Conditional_41_For_2_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 78);
    \u0275\u0275text(1, "Bloque libre");
    \u0275\u0275elementEnd();
  }
}
function SesionEditorComponent_Conditional_1_Conditional_41_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 62)(1, "div", 63);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 64);
    \u0275\u0275conditionalCreate(4, SesionEditorComponent_Conditional_1_Conditional_41_For_2_Conditional_4_Template, 2, 7, "a", 65);
    \u0275\u0275elementStart(5, "div", 66)(6, "div", 67)(7, "input", 68);
    \u0275\u0275listener("input", function SesionEditorComponent_Conditional_1_Conditional_41_For_2_Template_input_input_7_listener($event) {
      const block_r6 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.updateBlockTitle(block_r6.id, $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "label", 69)(9, "span", 51);
    \u0275\u0275text(10, "Duraci\xF3n en minutos");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "input", 70);
    \u0275\u0275listener("change", function SesionEditorComponent_Conditional_1_Conditional_41_For_2_Template_input_change_11_listener($event) {
      const block_r6 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.updateBlockDuration(block_r6.id, $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13, "min");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 71)(15, "button", 72);
    \u0275\u0275listener("click", function SesionEditorComponent_Conditional_1_Conditional_41_For_2_Template_button_click_15_listener() {
      const \u0275$index_117_r7 = \u0275\u0275restoreView(_r4).$index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.moveBlock(\u0275$index_117_r7, -1));
    });
    \u0275\u0275element(16, "tl-icon", 73);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "button", 72);
    \u0275\u0275listener("click", function SesionEditorComponent_Conditional_1_Conditional_41_For_2_Template_button_click_17_listener() {
      const \u0275$index_117_r7 = \u0275\u0275restoreView(_r4).$index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.moveBlock(\u0275$index_117_r7, 1));
    });
    \u0275\u0275element(18, "tl-icon", 74);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "button", 75);
    \u0275\u0275listener("click", function SesionEditorComponent_Conditional_1_Conditional_41_For_2_Template_button_click_19_listener() {
      const \u0275$index_117_r7 = \u0275\u0275restoreView(_r4).$index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.duplicateBlock(\u0275$index_117_r7));
    });
    \u0275\u0275element(20, "tl-icon", 76);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "button", 77);
    \u0275\u0275listener("click", function SesionEditorComponent_Conditional_1_Conditional_41_For_2_Template_button_click_21_listener() {
      const block_r6 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.askDeleteBlock(block_r6));
    });
    \u0275\u0275element(22, "tl-icon", 59);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(23, SesionEditorComponent_Conditional_1_Conditional_41_For_2_Conditional_23_Template, 5, 4, "p", 78)(24, SesionEditorComponent_Conditional_1_Conditional_41_For_2_Conditional_24_Template, 2, 0, "p", 78);
    \u0275\u0275elementStart(25, "textarea", 79);
    \u0275\u0275listener("input", function SesionEditorComponent_Conditional_1_Conditional_41_For_2_Template_textarea_input_25_listener($event) {
      const block_r6 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.updateBlockNotes(block_r6.id, $event));
    });
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_15_0;
    let tmp_28_0;
    const block_r6 = ctx.$implicit;
    const \u0275$index_117_r7 = ctx.$index;
    const s_r9 = \u0275\u0275nextContext(2);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.blockNumber(\u0275$index_117_r7));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_15_0 = ctx_r1.exerciseFor(block_r6)) ? 4 : -1, tmp_15_0);
    \u0275\u0275advance(3);
    \u0275\u0275property("value", block_r6.title);
    \u0275\u0275advance(4);
    \u0275\u0275property("value", block_r6.durationMin);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", \u0275$index_117_r7 === 0);
    \u0275\u0275attribute("aria-label", "Subir " + block_r6.title);
    \u0275\u0275advance();
    \u0275\u0275property("size", 17);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", \u0275$index_117_r7 === s_r9.blocks.length - 1);
    \u0275\u0275attribute("aria-label", "Bajar " + block_r6.title);
    \u0275\u0275advance();
    \u0275\u0275property("size", 17);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", "Duplicar " + block_r6.title);
    \u0275\u0275advance();
    \u0275\u0275property("size", 16);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", "Eliminar " + block_r6.title);
    \u0275\u0275advance();
    \u0275\u0275property("size", 16);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_28_0 = ctx_r1.exerciseFor(block_r6)) ? 23 : 24, tmp_28_0);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", block_r6.notes);
  }
}
function SesionEditorComponent_Conditional_1_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37);
    \u0275\u0275repeaterCreate(1, SesionEditorComponent_Conditional_1_Conditional_41_For_2_Template, 26, 16, "article", 62, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r9 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(s_r9.blocks);
  }
}
function SesionEditorComponent_Conditional_1_Conditional_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 36);
    \u0275\u0275text(1, " A\xF1ade jugadores en ");
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3, "Equipo");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " para pasar lista en esta sesi\xF3n. ");
    \u0275\u0275elementEnd();
  }
}
function SesionEditorComponent_Conditional_1_Conditional_56_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 84)(1, "span", 85);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 86);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 87);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 88);
    \u0275\u0275listener("click", function SesionEditorComponent_Conditional_1_Conditional_56_For_2_Template_button_click_7_listener() {
      const player_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.toggleAttendance(player_r11.id, true));
    });
    \u0275\u0275element(8, "tl-icon", 89);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 90);
    \u0275\u0275listener("click", function SesionEditorComponent_Conditional_1_Conditional_56_For_2_Template_button_click_9_listener() {
      const player_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.toggleAttendance(player_r11.id, false));
    });
    \u0275\u0275element(10, "tl-icon", 60);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const player_r11 = ctx.$implicit;
    const status_r12 = \u0275\u0275nextContext(3).attendanceOf(player_r11.id);
    \u0275\u0275classProp("att-row--present", status_r12 === "present")("att-row--absent", status_r12 === "absent");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(player_r11.number ?? "\u2013");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(player_r11.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", status_r12 === "present" ? "Presente" : status_r12 === "absent" ? "Ausente" : "Sin marcar", " ");
    \u0275\u0275advance();
    \u0275\u0275classProp("is-active", status_r12 === "present");
    \u0275\u0275attribute("aria-pressed", status_r12 === "present")("aria-label", "Marcar presente a " + player_r11.name);
    \u0275\u0275advance();
    \u0275\u0275property("size", 15);
    \u0275\u0275advance();
    \u0275\u0275classProp("is-active", status_r12 === "absent");
    \u0275\u0275attribute("aria-pressed", status_r12 === "absent")("aria-label", "Marcar ausente a " + player_r11.name);
    \u0275\u0275advance();
    \u0275\u0275property("size", 15);
  }
}
function SesionEditorComponent_Conditional_1_Conditional_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43);
    \u0275\u0275repeaterCreate(1, SesionEditorComponent_Conditional_1_Conditional_56_For_2_Template, 11, 17, "div", 83, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.store.activePlayers());
  }
}
function SesionEditorComponent_Conditional_1_Conditional_68_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 53);
    \u0275\u0275text(1, " No hay ejercicios que coincidan. Puedes crear uno nuevo desde la pizarra. ");
    \u0275\u0275elementEnd();
  }
}
function SesionEditorComponent_Conditional_1_Conditional_69_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 92);
    \u0275\u0275listener("click", function SesionEditorComponent_Conditional_1_Conditional_69_For_2_Template_button_click_0_listener() {
      const ex_r14 = \u0275\u0275restoreView(_r13).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.addExercise(ex_r14));
    });
    \u0275\u0275elementStart(1, "span", 93);
    \u0275\u0275element(2, "tl-board-preview", 81);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 94)(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "small", 27);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(8, "tl-icon", 40);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ex_r14 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275property("doc", ex_r14.board);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ex_r14.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ex_r14.category, " \xB7 ", ex_r14.durationMin, " min");
    \u0275\u0275advance();
    \u0275\u0275property("size", 18);
  }
}
function SesionEditorComponent_Conditional_1_Conditional_69_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 54);
    \u0275\u0275repeaterCreate(1, SesionEditorComponent_Conditional_1_Conditional_69_For_2_Template, 9, 5, "button", 91, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.filteredExercises());
  }
}
function SesionEditorComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 8)(2, "a", 9);
    \u0275\u0275element(3, "tl-icon", 10);
    \u0275\u0275text(4, " Sesiones ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 11);
    \u0275\u0275conditionalCreate(6, SesionEditorComponent_Conditional_1_Conditional_6_Template, 3, 1, "span", 12)(7, SesionEditorComponent_Conditional_1_Conditional_7_Template, 2, 0, "span", 13)(8, SesionEditorComponent_Conditional_1_Conditional_8_Template, 3, 1, "span", 14);
    \u0275\u0275elementStart(9, "button", 15);
    \u0275\u0275listener("click", function SesionEditorComponent_Conditional_1_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.print());
    });
    \u0275\u0275element(10, "tl-icon", 16);
    \u0275\u0275text(11, " Imprimir / PDF ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "article", 17)(13, "header", 18)(14, "div", 19)(15, "p", 20);
    \u0275\u0275text(16, "Sesi\xF3n de entrenamiento");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "input", 21);
    \u0275\u0275listener("input", function SesionEditorComponent_Conditional_1_Template_input_input_17_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onTitleInput($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(18, SesionEditorComponent_Conditional_1_Conditional_18_Template, 2, 3, "p", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 23)(20, "label", 24)(21, "span");
    \u0275\u0275text(22, "Fecha");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "input", 25);
    \u0275\u0275listener("input", function SesionEditorComponent_Conditional_1_Template_input_input_23_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onDateInput($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 26)(25, "span");
    \u0275\u0275text(26, "Duraci\xF3n total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "strong", 27);
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(29, "div", 28)(30, "label", 29);
    \u0275\u0275text(31, "Objetivo de la sesi\xF3n");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "textarea", 30);
    \u0275\u0275listener("input", function SesionEditorComponent_Conditional_1_Template_textarea_input_32_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onObjectiveInput($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(33, SesionEditorComponent_Conditional_1_Conditional_33_Template, 4, 1, "p", 31);
    \u0275\u0275elementStart(34, "section", 32)(35, "div", 33)(36, "h2", 34);
    \u0275\u0275text(37, "Bloques");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "span", 35);
    \u0275\u0275text(39);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(40, SesionEditorComponent_Conditional_1_Conditional_40_Template, 3, 0, "div", 36)(41, SesionEditorComponent_Conditional_1_Conditional_41_Template, 3, 0, "div", 37);
    \u0275\u0275elementStart(42, "div", 38)(43, "button", 39);
    \u0275\u0275listener("click", function SesionEditorComponent_Conditional_1_Template_button_click_43_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openExercisePicker());
    });
    \u0275\u0275element(44, "tl-icon", 40);
    \u0275\u0275text(45, " A\xF1adir ejercicio ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "button", 41);
    \u0275\u0275listener("click", function SesionEditorComponent_Conditional_1_Template_button_click_46_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.addFreeBlock());
    });
    \u0275\u0275element(47, "tl-icon", 40);
    \u0275\u0275text(48, " Bloque libre ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(49, "section", 42)(50, "div", 33)(51, "h2", 34);
    \u0275\u0275text(52, "Asistencia");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "span", 35);
    \u0275\u0275text(54);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(55, SesionEditorComponent_Conditional_1_Conditional_55_Template, 5, 0, "p", 36)(56, SesionEditorComponent_Conditional_1_Conditional_56_Template, 3, 0, "div", 43);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "div", 44)(58, "label", 45);
    \u0275\u0275text(59, "Notas generales");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "textarea", 46);
    \u0275\u0275listener("input", function SesionEditorComponent_Conditional_1_Template_textarea_input_60_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onNotesInput($event));
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(61, "tl-sheet", 47);
    \u0275\u0275listener("closed", function SesionEditorComponent_Conditional_1_Template_tl_sheet_closed_61_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.pickerOpen.set(false));
    });
    \u0275\u0275elementStart(62, "div", 48)(63, "label", 49);
    \u0275\u0275element(64, "tl-icon", 50);
    \u0275\u0275elementStart(65, "span", 51);
    \u0275\u0275text(66, "Buscar ejercicios");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(67, "input", 52);
    \u0275\u0275listener("input", function SesionEditorComponent_Conditional_1_Template_input_input_67_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.pickerSearch.set($event.target.value));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(68, SesionEditorComponent_Conditional_1_Conditional_68_Template, 2, 0, "p", 53)(69, SesionEditorComponent_Conditional_1_Conditional_69_Template, 3, 0, "div", 54);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(70, "tl-sheet", 55);
    \u0275\u0275listener("closed", function SesionEditorComponent_Conditional_1_Template_tl_sheet_closed_70_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.blockToDelete.set(null));
    });
    \u0275\u0275elementStart(71, "div", 56)(72, "p");
    \u0275\u0275text(73, " Se quitar\xE1 ");
    \u0275\u0275elementStart(74, "strong");
    \u0275\u0275text(75);
    \u0275\u0275elementEnd();
    \u0275\u0275text(76, " de esta sesi\xF3n. El ejercicio seguir\xE1 en tu biblioteca. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(77, "div", 57)(78, "button", 39);
    \u0275\u0275listener("click", function SesionEditorComponent_Conditional_1_Template_button_click_78_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.blockToDelete.set(null));
    });
    \u0275\u0275text(79, " Cancelar ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(80, "button", 58);
    \u0275\u0275listener("click", function SesionEditorComponent_Conditional_1_Template_button_click_80_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.confirmDeleteBlock());
    });
    \u0275\u0275element(81, "tl-icon", 59);
    \u0275\u0275text(82, " Eliminar ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_6_0;
    const s_r9 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 18);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.store.saveState() === "error" ? 6 : ctx_r1.store.saveState() === "saving" ? 7 : 8);
    \u0275\u0275advance(4);
    \u0275\u0275property("size", 16);
    \u0275\u0275advance(7);
    \u0275\u0275property("value", s_r9.title);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_6_0 = ctx_r1.store.team()) ? 18 : -1, tmp_6_0);
    \u0275\u0275advance(5);
    \u0275\u0275property("value", s_r9.date);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.formattedTotal());
    \u0275\u0275advance(4);
    \u0275\u0275property("value", s_r9.objective);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.materialsSummary() ? 33 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate3(" ", s_r9.blocks.length, " ", s_r9.blocks.length === 1 ? "bloque" : "bloques", " \xB7 ", ctx_r1.formattedTotal(), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(s_r9.blocks.length === 0 ? 40 : 41);
    \u0275\u0275advance(4);
    \u0275\u0275property("size", 17);
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 17);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate4(" ", ctx_r1.presentCount(), "/", ctx_r1.store.activePlayers().length, " presentes \xB7 ", ctx_r1.absentCount(), " ", ctx_r1.absentCount() === 1 ? "ausente" : "ausentes", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.store.activePlayers().length === 0 ? 55 : 56);
    \u0275\u0275advance(5);
    \u0275\u0275property("value", s_r9.notes);
    \u0275\u0275advance();
    \u0275\u0275property("open", ctx_r1.pickerOpen())("wide", true);
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 18);
    \u0275\u0275advance(3);
    \u0275\u0275property("value", ctx_r1.pickerSearch());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.filteredExercises().length === 0 ? 68 : 69);
    \u0275\u0275advance(2);
    \u0275\u0275property("open", !!ctx_r1.blockToDelete());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.blockToDelete()?.title);
    \u0275\u0275advance(6);
    \u0275\u0275property("size", 17);
  }
}
var SesionEditorComponent = class _SesionEditorComponent {
  store = inject(WorkspaceStore);
  route = inject(ActivatedRoute);
  toast = inject(ToastService);
  session = signal(
    null,
    ...ngDevMode ? [{ debugName: "session" }] : (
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
  pickerOpen = signal(
    false,
    ...ngDevMode ? [{ debugName: "pickerOpen" }] : (
      /* istanbul ignore next */
      []
    )
  );
  pickerSearch = signal(
    "",
    ...ngDevMode ? [{ debugName: "pickerSearch" }] : (
      /* istanbul ignore next */
      []
    )
  );
  blockToDelete = signal(
    null,
    ...ngDevMode ? [{ debugName: "blockToDelete" }] : (
      /* istanbul ignore next */
      []
    )
  );
  totalDuration = computed(
    () => {
      const current = this.session();
      return current ? totalMinutes(current.blocks) : 0;
    },
    ...ngDevMode ? [{ debugName: "totalDuration" }] : (
      /* istanbul ignore next */
      []
    )
  );
  formattedTotal = computed(
    () => formatDuration(this.totalDuration()),
    ...ngDevMode ? [{ debugName: "formattedTotal" }] : (
      /* istanbul ignore next */
      []
    )
  );
  formattedDate = computed(
    () => {
      const current = this.session();
      return current ? formatSessionDate(current.date).full : "";
    },
    ...ngDevMode ? [{ debugName: "formattedDate" }] : (
      /* istanbul ignore next */
      []
    )
  );
  materialsSummary = computed(
    () => {
      const current = this.session();
      if (!current)
        return "";
      const items = /* @__PURE__ */ new Set();
      for (const block of current.blocks) {
        const raw = block.material ?? this.exerciseFor(block)?.material ?? "";
        for (const piece of raw.split(/[,·]/)) {
          const value = piece.trim();
          if (value)
            items.add(value);
        }
      }
      return [...items].join(" \xB7 ");
    },
    ...ngDevMode ? [{ debugName: "materialsSummary" }] : (
      /* istanbul ignore next */
      []
    )
  );
  presentCount = computed(
    () => {
      const attendance = this.session()?.attendance ?? {};
      return Object.values(attendance).filter((value) => value).length;
    },
    ...ngDevMode ? [{ debugName: "presentCount" }] : (
      /* istanbul ignore next */
      []
    )
  );
  absentCount = computed(
    () => {
      const attendance = this.session()?.attendance ?? {};
      return Object.values(attendance).filter((value) => value === false).length;
    },
    ...ngDevMode ? [{ debugName: "absentCount" }] : (
      /* istanbul ignore next */
      []
    )
  );
  filteredExercises = computed(
    () => {
      const q = this.pickerSearch().trim().toLowerCase();
      if (!q)
        return this.store.exercises();
      return this.store.exercises().filter((ex) => ex.title.toLowerCase().includes(q) || ex.category.toLowerCase().includes(q) || ex.tags.some((tag) => tag.toLowerCase().includes(q)));
    },
    ...ngDevMode ? [{ debugName: "filteredExercises" }] : (
      /* istanbul ignore next */
      []
    )
  );
  constructor() {
    this.route.paramMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      const id = params.get("id");
      const found = id ? this.store.sessions().find((s) => s.id === id) ?? null : null;
      if (!found) {
        this.notFound.set(true);
        this.session.set(null);
        return;
      }
      this.notFound.set(false);
      this.session.set(found);
    });
  }
  exerciseFor(block) {
    if (!block.exerciseId)
      return null;
    const live = this.store.exercises().find((ex) => ex.id === block.exerciseId);
    if (live)
      return live;
    if (!block.board)
      return null;
    return {
      id: block.exerciseId,
      teamId: this.store.team()?.id ?? "",
      title: block.title,
      category: block.category ?? "T\xE9cnica",
      objective: "",
      description: "",
      durationMin: block.durationMin,
      playersMin: block.playersMin ?? 0,
      material: block.material ?? "",
      tags: [],
      board: block.board,
      createdAt: "",
      updatedAt: ""
    };
  }
  openableExercise(block) {
    return !!block.exerciseId && this.store.exercises().some((ex) => ex.id === block.exerciseId);
  }
  blockNumber(index) {
    const value = index + 1;
    return value < 10 ? `0${value}` : String(value);
  }
  persist(next) {
    this.session.set(next);
    this.store.saveSession(next);
  }
  patch(patch) {
    const current = this.session();
    if (!current)
      return;
    this.persist(__spreadValues(__spreadValues({}, current), patch));
  }
  attendanceOf(playerId) {
    const attendance = this.session()?.attendance;
    if (!attendance || !(playerId in attendance))
      return "unset";
    return attendance[playerId] ? "present" : "absent";
  }
  toggleAttendance(playerId, present) {
    const current = this.session();
    if (!current)
      return;
    const attendance = __spreadValues({}, current.attendance ?? {});
    if (attendance[playerId] === present) {
      delete attendance[playerId];
    } else {
      attendance[playerId] = present;
    }
    this.patch({ attendance });
  }
  onTitleInput(event) {
    this.patch({ title: event.target.value });
  }
  onDateInput(event) {
    const value = event.target.value;
    if (value)
      this.patch({ date: value });
  }
  onObjectiveInput(event) {
    this.patch({ objective: event.target.value });
  }
  onNotesInput(event) {
    this.patch({ notes: event.target.value });
  }
  updateBlocks(transform) {
    const current = this.session();
    if (!current)
      return;
    this.persist(__spreadProps(__spreadValues({}, current), { blocks: transform(current.blocks) }));
  }
  updateBlockTitle(id, event) {
    const value = event.target.value;
    this.updateBlocks((blocks) => blocks.map((block) => block.id === id ? __spreadProps(__spreadValues({}, block), { title: value }) : block));
  }
  updateBlockNotes(id, event) {
    const value = event.target.value;
    this.updateBlocks((blocks) => blocks.map((block) => block.id === id ? __spreadProps(__spreadValues({}, block), { notes: value }) : block));
  }
  updateBlockDuration(id, event) {
    const raw = Number(event.target.value);
    const duration = Number.isFinite(raw) ? Math.max(1, Math.min(240, Math.round(raw))) : 10;
    this.updateBlocks((blocks) => blocks.map((block) => block.id === id ? __spreadProps(__spreadValues({}, block), { durationMin: duration }) : block));
  }
  moveBlock(index, direction) {
    this.updateBlocks((blocks) => reorderBlocks(blocks, index, direction));
  }
  duplicateBlock(index) {
    this.updateBlocks((blocks) => {
      if (index < 0 || index >= blocks.length)
        return blocks;
      const next = [...blocks];
      next.splice(index + 1, 0, cloneBlock(blocks[index]));
      return next;
    });
  }
  askDeleteBlock(block) {
    this.blockToDelete.set(block);
  }
  confirmDeleteBlock() {
    const target = this.blockToDelete();
    if (!target)
      return;
    this.updateBlocks((blocks) => blocks.filter((block) => block.id !== target.id));
    this.blockToDelete.set(null);
    this.toast.show("Bloque eliminado");
  }
  addFreeBlock() {
    this.updateBlocks((blocks) => [...blocks, createBlock()]);
  }
  openExercisePicker() {
    this.pickerSearch.set("");
    this.pickerOpen.set(true);
  }
  addExercise(exercise) {
    const block = createBlock({
      exerciseId: exercise.id,
      title: exercise.title,
      durationMin: exercise.durationMin,
      category: exercise.category,
      playersMin: exercise.playersMin,
      material: exercise.material,
      board: structuredClone(exercise.board)
    });
    this.updateBlocks((blocks) => [...blocks, block]);
    this.pickerOpen.set(false);
    this.toast.show("Ejercicio a\xF1adido a la sesi\xF3n", "success");
  }
  print() {
    if (typeof window !== "undefined")
      window.print();
  }
  static \u0275fac = function SesionEditorComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SesionEditorComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SesionEditorComponent, selectors: [["tl-sesion-editor"]], decls: 2, vars: 1, consts: [[1, "page"], [1, "empty"], [1, "empty__icon"], ["name", "calendar", 3, "size"], [1, "empty__title"], [1, "empty__text"], ["routerLink", "/sesiones", 1, "btn", "btn--primary"], [1, "page", "session-page"], [1, "session-top", "no-print"], ["routerLink", "/sesiones", 1, "back-link"], ["name", "chevron-left", 3, "size"], [1, "session-top__actions"], ["role", "alert", 1, "saved-note", "saved-note--error"], [1, "saved-note", "saved-note--saving"], [1, "saved-note"], ["type", "button", 1, "btn", "btn--outline", "btn--sm", 3, "click"], ["name", "download", 3, "size"], [1, "session-doc"], [1, "doc-head"], [1, "doc-head__main"], [1, "eyebrow"], ["aria-label", "T\xEDtulo de la sesi\xF3n", "placeholder", "T\xEDtulo de la sesi\xF3n", "maxlength", "80", 1, "doc-title", 3, "input", "value"], [1, "doc-sub"], [1, "doc-meta"], [1, "doc-field"], ["type", "date", 3, "input", "value"], [1, "doc-total"], [1, "tabular"], [1, "doc-objective", "field"], ["for", "session-objective", 1, "field__label"], ["id", "session-objective", "rows", "2", "placeholder", "\xBFQu\xE9 quieres conseguir hoy? (ej. presi\xF3n tras p\xE9rdida y salida r\xE1pida)", 1, "textarea", "doc-inline", 3, "input", "value"], [1, "doc-material"], ["aria-label", "Bloques de la sesi\xF3n", 1, "blocks"], [1, "blocks__head"], [1, "section-head__title"], [1, "blocks__count", "tabular"], [1, "blocks-empty"], [1, "blocks__list"], [1, "blocks__add", "no-print"], ["type", "button", 1, "btn", "btn--outline", 3, "click"], ["name", "plus", 3, "size"], ["type", "button", 1, "btn", "btn--ghost", 3, "click"], ["aria-label", "Asistencia a la sesi\xF3n", 1, "attendance-section"], [1, "att-grid"], [1, "doc-notes", "field"], ["for", "session-notes", 1, "field__label"], ["id", "session-notes", "rows", "3", "placeholder", "Material, llegada de jugadores, incidencias previstas\u2026", 1, "textarea", "doc-inline", 3, "input", "value"], ["title", "A\xF1adir ejercicio", "eyebrow", "Desde tu biblioteca", 3, "closed", "open", "wide"], [1, "picker"], [1, "picker__search"], ["name", "search", 3, "size"], [1, "sr-only"], ["type", "search", "placeholder", "Buscar por t\xEDtulo o categor\xEDa\u2026", 3, "input", "value"], [1, "picker__empty"], [1, "picker__grid"], ["title", "\xBFEliminar bloque?", "eyebrow", "Esta acci\xF3n no se puede deshacer", 3, "closed", "open"], [1, "confirm-body"], [1, "sheet-actions"], ["type", "button", 1, "btn", "btn--danger-solid", 3, "click"], ["name", "trash", 3, "size"], ["name", "close", 3, "size"], ["name", "save_check", 3, "size"], [1, "block"], ["aria-hidden", "true", 1, "block__number", "tabular"], [1, "block__main"], [1, "block__thumb", 3, "block__thumb--link", "routerLink"], [1, "block__content"], [1, "block__row"], ["aria-label", "T\xEDtulo del bloque", "maxlength", "90", 1, "block__title", 3, "input", "value"], [1, "block__dur"], ["type", "number", "min", "1", "max", "240", 1, "tabular", 3, "change", "value"], [1, "block__actions", "no-print"], ["type", "button", 1, "btn", "btn--ghost", "btn--icon", "btn--sm", 3, "click", "disabled"], ["name", "chevron-down", 1, "flip", 3, "size"], ["name", "chevron-down", 3, "size"], ["type", "button", 1, "btn", "btn--ghost", "btn--icon", "btn--sm", 3, "click"], ["name", "copy", 3, "size"], ["type", "button", 1, "btn", "btn--ghost", "btn--icon", "btn--sm", "block__delete", 3, "click"], [1, "block__meta"], ["rows", "2", "aria-label", "Notas del bloque", "placeholder", "Notas: organizaci\xF3n, variantes, material\u2026", 1, "textarea", "block__notes", 3, "input", "value"], [1, "block__thumb", 3, "routerLink"], [3, "doc"], [1, "badge"], [1, "att-row", 3, "att-row--present", "att-row--absent"], [1, "att-row"], [1, "att-row__num", "tabular"], [1, "att-row__name"], [1, "att-row__print"], ["type", "button", 1, "att-btn", "att-btn--present", "no-print", 3, "click"], ["name", "check", 3, "size"], ["type", "button", 1, "att-btn", "att-btn--absent", "no-print", 3, "click"], ["type", "button", 1, "picker-card"], ["type", "button", 1, "picker-card", 3, "click"], [1, "picker-card__thumb"], [1, "picker-card__body"]], template: function SesionEditorComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, SesionEditorComponent_Conditional_0_Template, 10, 1, "div", 0)(1, SesionEditorComponent_Conditional_1_Template, 83, 29);
    }
    if (rf & 2) {
      let tmp_0_0;
      \u0275\u0275conditional(ctx.notFound() ? 0 : (tmp_0_0 = ctx.session()) ? 1 : -1, tmp_0_0);
    }
  }, dependencies: [RouterLink, IconComponent, SheetComponent, BoardPreviewComponent], styles: ["\n.session-top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--%NS%space-3);\n  flex-wrap: wrap;\n}\n.back-link[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 36px;\n  color: var(--%NS%text-2);\n  font-size: var(--%NS%fs-sm);\n  font-weight: 600;\n}\n.back-link[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%text);\n}\n.session-top__actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--%NS%space-3);\n}\n.saved-note[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  color: var(--%NS%success);\n  font-size: var(--%NS%fs-xs);\n  font-weight: 600;\n}\n.saved-note--saving[_ngcontent-%COMP%] {\n  color: var(--%NS%muted);\n}\n.saved-note--error[_ngcontent-%COMP%] {\n  color: var(--%NS%danger);\n}\n.session-doc[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--%NS%space-6);\n  padding: var(--%NS%space-7);\n  border: 1px solid var(--%NS%line);\n  border-radius: var(--%NS%radius-lg);\n  background: var(--%NS%surface);\n  box-shadow: var(--%NS%shadow-xs);\n}\n.doc-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: var(--%NS%space-6);\n  padding-bottom: var(--%NS%space-5);\n  border-bottom: 1px solid var(--%NS%line);\n}\n.doc-head__main[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  min-width: 0;\n  flex: 1;\n}\n.doc-title[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 2px 0;\n  border: 0;\n  border-bottom: 1px dashed transparent;\n  background: transparent;\n  color: var(--%NS%text);\n  font-family: var(--%NS%font-display);\n  font-size: 44px;\n  font-weight: 800;\n  line-height: 0.96;\n  letter-spacing: -0.01em;\n}\n.doc-title[_ngcontent-%COMP%]:hover, \n.doc-title[_ngcontent-%COMP%]:focus {\n  border-bottom-color: var(--%NS%line-strong);\n  outline: none;\n}\n.doc-sub[_ngcontent-%COMP%] {\n  color: var(--%NS%text-2);\n  font-size: var(--%NS%fs-sm);\n}\n.doc-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--%NS%space-3);\n  flex: none;\n}\n.doc-field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.doc-field[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], \n.doc-total[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--%NS%muted);\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.12em;\n  text-transform: uppercase;\n}\n.doc-field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  min-height: 40px;\n  padding: 0 10px;\n  border: 1px solid var(--%NS%line-strong);\n  border-radius: var(--%NS%radius-sm);\n  background: var(--%NS%surface);\n  font-size: var(--%NS%fs-sm);\n}\n.doc-total[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  padding: 10px 14px;\n  border-radius: var(--%NS%radius-sm);\n  background: var(--%NS%ink);\n  color: var(--%NS%paper);\n}\n.doc-total[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #9fb1a7;\n}\n.doc-total[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 28px;\n  font-weight: 800;\n  line-height: 1;\n  color: var(--%NS%volt);\n}\n.doc-inline[_ngcontent-%COMP%] {\n  min-height: 0;\n  background: var(--%NS%paper);\n}\n.doc-material[_ngcontent-%COMP%] {\n  padding: 10px 14px;\n  border: 1px solid var(--%NS%line);\n  border-radius: var(--%NS%radius-sm);\n  background: var(--%NS%paper);\n  color: var(--%NS%text-2);\n  font-size: var(--%NS%fs-xs);\n  line-height: 1.5;\n}\n.doc-material[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--%NS%text);\n}\n.blocks[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--%NS%space-4);\n}\n.blocks__head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: var(--%NS%space-3);\n}\n.blocks__count[_ngcontent-%COMP%] {\n  color: var(--%NS%muted);\n  font-size: var(--%NS%fs-xs);\n  font-weight: 600;\n}\n.blocks__list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--%NS%space-3);\n}\n.block[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 44px minmax(0, 1fr);\n  gap: var(--%NS%space-3);\n  padding: var(--%NS%space-4);\n  border: 1px solid var(--%NS%line);\n  border-radius: var(--%NS%radius-md);\n  background: #fcfbf7;\n}\n.block__number[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 44px;\n  height: 44px;\n  border-radius: 12px;\n  background: var(--%NS%ink);\n  color: var(--%NS%volt);\n  font-family: var(--%NS%font-display);\n  font-size: 24px;\n  font-weight: 800;\n  line-height: 1;\n}\n.block__main[_ngcontent-%COMP%] {\n  display: flex;\n  gap: var(--%NS%space-3);\n  min-width: 0;\n}\n.block__thumb[_ngcontent-%COMP%] {\n  position: relative;\n  flex: none;\n  width: 112px;\n  height: 74px;\n  border-radius: var(--%NS%radius-sm);\n  background: #0d1a15;\n  overflow: hidden;\n}\n.block__thumb--%NS%link[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 0 0 2px var(--%NS%brand);\n}\n.block__content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  min-width: 0;\n  flex: 1;\n}\n.block__row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.block__title[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  padding: 2px 4px;\n  border: 1px solid transparent;\n  border-radius: 6px;\n  background: transparent;\n  font-family: var(--%NS%font-display);\n  font-size: 22px;\n  font-weight: 700;\n  line-height: 1.1;\n}\n.block__title[_ngcontent-%COMP%]:hover, \n.block__title[_ngcontent-%COMP%]:focus {\n  border-color: var(--%NS%line-strong);\n  background: var(--%NS%surface);\n  outline: none;\n}\n.block__dur[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  flex: none;\n  color: var(--%NS%muted);\n  font-size: var(--%NS%fs-xs);\n  font-weight: 600;\n}\n.block__dur[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 56px;\n  height: 34px;\n  padding: 0 4px;\n  border: 1px solid var(--%NS%line-strong);\n  border-radius: var(--%NS%radius-sm);\n  background: var(--%NS%surface);\n  color: var(--%NS%text);\n  font-size: var(--%NS%fs-sm);\n  font-weight: 700;\n  text-align: center;\n}\n.block__actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0;\n  flex: none;\n}\n.block__actions[_ngcontent-%COMP%]   .btn--icon[_ngcontent-%COMP%] {\n  width: 32px;\n  min-height: 32px;\n}\n.flip[_ngcontent-%COMP%] {\n  transform: rotate(180deg);\n}\n.block__delete[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%danger);\n  background: var(--%NS%danger-tint);\n}\n.block__meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 4px 8px;\n  color: var(--%NS%muted);\n  font-size: var(--%NS%fs-xs);\n}\n.block__notes[_ngcontent-%COMP%] {\n  min-height: 58px;\n  background: var(--%NS%paper);\n  font-size: var(--%NS%fs-sm);\n}\n.blocks-empty[_ngcontent-%COMP%] {\n  padding: var(--%NS%space-5);\n  border: 1px dashed var(--%NS%line-strong);\n  border-radius: var(--%NS%radius-md);\n  color: var(--%NS%text-2);\n  text-align: center;\n  background: var(--%NS%paper);\n}\n.blocks__add[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--%NS%space-2);\n}\n.doc-notes[_ngcontent-%COMP%] {\n  padding-top: var(--%NS%space-4);\n  border-top: 1px solid var(--%NS%line);\n}\n.attendance-section[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--%NS%space-3);\n  padding-top: var(--%NS%space-4);\n  border-top: 1px solid var(--%NS%line);\n}\n.att-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 6px 12px;\n}\n.att-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-height: 44px;\n  padding: 4px 6px 4px 8px;\n  border: 1px solid var(--%NS%line);\n  border-radius: var(--%NS%radius-sm);\n  background: var(--%NS%paper);\n}\n.att-row--present[_ngcontent-%COMP%] {\n  border-color: var(--%NS%brand-line);\n  background: var(--%NS%brand-tint);\n}\n.att-row--absent[_ngcontent-%COMP%] {\n  border-color: #efc8c2;\n  background: var(--%NS%danger-tint);\n}\n.att-row__num[_ngcontent-%COMP%] {\n  display: inline-grid;\n  place-items: center;\n  width: 26px;\n  height: 26px;\n  flex: none;\n  border-radius: 7px;\n  background: var(--%NS%surface);\n  color: var(--%NS%text-2);\n  font-size: var(--%NS%fs-xs);\n  font-weight: 700;\n}\n.att-row__name[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-size: var(--%NS%fs-xs);\n  font-weight: 600;\n}\n.att-row__print[_ngcontent-%COMP%] {\n  display: none;\n  color: var(--%NS%text-2);\n  font-size: var(--%NS%fs-xs);\n  font-weight: 600;\n}\n.att-btn[_ngcontent-%COMP%] {\n  display: inline-grid;\n  place-items: center;\n  width: 36px;\n  height: 36px;\n  flex: none;\n  border: 1px solid var(--%NS%line-strong);\n  border-radius: 8px;\n  background: var(--%NS%surface);\n  color: var(--%NS%muted);\n}\n.att-btn[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%ink);\n  color: var(--%NS%text);\n}\n.att-btn--present.is-active[_ngcontent-%COMP%] {\n  border-color: var(--%NS%brand);\n  background: var(--%NS%brand);\n  color: #fff;\n}\n.att-btn--absent.is-active[_ngcontent-%COMP%] {\n  border-color: var(--%NS%danger);\n  background: var(--%NS%danger);\n  color: #fff;\n}\n.picker[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--%NS%space-4);\n}\n.picker__search[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-height: 44px;\n  padding: 0 12px;\n  border: 1px solid var(--%NS%line-strong);\n  border-radius: var(--%NS%radius-sm);\n  background: var(--%NS%surface);\n  color: var(--%NS%muted);\n}\n.picker__search[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  border: 0;\n  outline: none;\n  background: transparent;\n  font-size: var(--%NS%fs-sm);\n}\n.picker__empty[_ngcontent-%COMP%] {\n  padding: var(--%NS%space-5);\n  color: var(--%NS%text-2);\n  text-align: center;\n}\n.picker__grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 10px;\n}\n.picker-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 8px;\n  border: 1px solid var(--%NS%line);\n  border-radius: var(--%NS%radius-sm);\n  background: var(--%NS%surface);\n  color: var(--%NS%text);\n  text-align: left;\n  transition: border-color 0.16s ease, background-color 0.16s ease;\n}\n.picker-card[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%brand);\n  background: var(--%NS%brand-tint);\n}\n.picker-card__thumb[_ngcontent-%COMP%] {\n  position: relative;\n  flex: none;\n  width: 64px;\n  height: 44px;\n  border-radius: 6px;\n  background: #0d1a15;\n  overflow: hidden;\n}\n.picker-card__body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n  flex: 1;\n}\n.picker-card__body[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: var(--%NS%fs-xs);\n  font-weight: 700;\n  line-height: 1.25;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.picker-card__body[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--%NS%muted);\n  font-size: 11px;\n}\n.picker-card[_ngcontent-%COMP%]   tl-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%brand);\n}\n.confirm-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--%NS%space-4);\n  color: var(--%NS%text-2);\n  line-height: 1.55;\n}\n.sheet-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--%NS%space-2);\n}\n@media (max-width: 820px) {\n  .session-doc[_ngcontent-%COMP%] {\n    padding: var(--%NS%space-4);\n    gap: var(--%NS%space-4);\n  }\n  .doc-head[_ngcontent-%COMP%] {\n    flex-direction: column;\n    gap: var(--%NS%space-4);\n  }\n  .doc-title[_ngcontent-%COMP%] {\n    font-size: 34px;\n  }\n  .doc-meta[_ngcontent-%COMP%] {\n    flex-direction: row;\n    align-items: flex-end;\n    width: 100%;\n  }\n  .doc-field[_ngcontent-%COMP%] {\n    flex: 1;\n  }\n  .block[_ngcontent-%COMP%] {\n    grid-template-columns: 36px minmax(0, 1fr);\n    padding: 12px;\n    gap: 10px;\n  }\n  .block__number[_ngcontent-%COMP%] {\n    width: 36px;\n    height: 36px;\n    font-size: 20px;\n    border-radius: 10px;\n  }\n  .block__main[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  .block__thumb[_ngcontent-%COMP%] {\n    width: 100%;\n    height: 110px;\n  }\n  .block__row[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n  }\n  .block__title[_ngcontent-%COMP%] {\n    flex-basis: 100%;\n    font-size: 20px;\n    order: 1;\n  }\n  .block__dur[_ngcontent-%COMP%] {\n    order: 2;\n  }\n  .block__actions[_ngcontent-%COMP%] {\n    order: 3;\n    margin-left: auto;\n  }\n  .block__actions[_ngcontent-%COMP%]   .btn--icon[_ngcontent-%COMP%] {\n    width: 44px;\n    min-height: 44px;\n  }\n  .att-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .att-btn[_ngcontent-%COMP%] {\n    width: 44px;\n    height: 44px;\n  }\n  .picker__grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .sheet-actions[_ngcontent-%COMP%] {\n    flex-direction: column-reverse;\n  }\n  .sheet-actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n@media print {\n  .no-print[_ngcontent-%COMP%] {\n    display: none !important;\n  }\n  .session-page[_ngcontent-%COMP%] {\n    max-width: none;\n    gap: 0;\n  }\n  .session-doc[_ngcontent-%COMP%] {\n    padding: 0;\n    border: 0;\n    box-shadow: none;\n  }\n  .doc-title[_ngcontent-%COMP%], \n   .block__title[_ngcontent-%COMP%] {\n    border: 0;\n    padding: 0;\n  }\n  .doc-inline[_ngcontent-%COMP%], \n   .block__notes[_ngcontent-%COMP%] {\n    border: 0;\n    background: transparent;\n    resize: none;\n    min-height: 0;\n    overflow: visible;\n    height: auto;\n    box-shadow: none;\n    padding-left: 0;\n  }\n  .block[_ngcontent-%COMP%] {\n    break-inside: avoid;\n    background: transparent;\n  }\n  .att-row[_ngcontent-%COMP%] {\n    border: 0;\n    background: transparent;\n    padding: 1px 0;\n    min-height: 0;\n  }\n  .att-row__print[_ngcontent-%COMP%] {\n    display: inline;\n  }\n  .block__thumb[_ngcontent-%COMP%] {\n    width: 140px;\n    height: 92px;\n  }\n}"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SesionEditorComponent, [{
    type: Component,
    args: [{ selector: "tl-sesion-editor", standalone: true, imports: [RouterLink, IconComponent, SheetComponent, BoardPreviewComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `@if (notFound()) {
  <div class="page">
    <div class="empty">
      <div class="empty__icon"><tl-icon name="calendar" [size]="24" /></div>
      <h2 class="empty__title">Sesi\xF3n no encontrada</h2>
      <p class="empty__text">Puede que se haya eliminado o que el enlace no sea v\xE1lido.</p>
      <a class="btn btn--primary" routerLink="/sesiones">Volver a sesiones</a>
    </div>
  </div>
} @else if (session(); as s) {
  <div class="page session-page">
    <div class="session-top no-print">
      <a class="back-link" routerLink="/sesiones">
        <tl-icon name="chevron-left" [size]="18" />
        Sesiones
      </a>
      <div class="session-top__actions">
        @if (store.saveState() === 'error') {
          <span class="saved-note saved-note--error" role="alert">
            <tl-icon name="close" [size]="15" /> No guardado
          </span>
        } @else if (store.saveState() === 'saving') {
          <span class="saved-note saved-note--saving">Guardando\u2026</span>
        } @else {
          <span class="saved-note"><tl-icon name="save_check" [size]="15" /> Guardado</span>
        }
        <button type="button" class="btn btn--outline btn--sm" (click)="print()">
          <tl-icon name="download" [size]="16" />
          Imprimir / PDF
        </button>
      </div>
    </div>

    <article class="session-doc">
      <header class="doc-head">
        <div class="doc-head__main">
          <p class="eyebrow">Sesi\xF3n de entrenamiento</p>
          <input
            class="doc-title"
            aria-label="T\xEDtulo de la sesi\xF3n"
            placeholder="T\xEDtulo de la sesi\xF3n"
            maxlength="80"
            [value]="s.title"
            (input)="onTitleInput($event)"
          />
          @if (store.team(); as team) {
            <p class="doc-sub">
              {{ team.club || team.category }} \xB7 {{ team.name }} \xB7 {{ team.season }}
            </p>
          }
        </div>
        <div class="doc-meta">
          <label class="doc-field">
            <span>Fecha</span>
            <input type="date" [value]="s.date" (input)="onDateInput($event)" />
          </label>
          <div class="doc-total">
            <span>Duraci\xF3n total</span>
            <strong class="tabular">{{ formattedTotal() }}</strong>
          </div>
        </div>
      </header>

      <div class="doc-objective field">
        <label class="field__label" for="session-objective">Objetivo de la sesi\xF3n</label>
        <textarea
          id="session-objective"
          class="textarea doc-inline"
          rows="2"
          placeholder="\xBFQu\xE9 quieres conseguir hoy? (ej. presi\xF3n tras p\xE9rdida y salida r\xE1pida)"
          [value]="s.objective"
          (input)="onObjectiveInput($event)"
        ></textarea>
      </div>

      @if (materialsSummary()) {
        <p class="doc-material"><strong>Material:</strong> {{ materialsSummary() }}</p>
      }

      <section class="blocks" aria-label="Bloques de la sesi\xF3n">
        <div class="blocks__head">
          <h2 class="section-head__title">Bloques</h2>
          <span class="blocks__count tabular">
            {{ s.blocks.length }} {{ s.blocks.length === 1 ? 'bloque' : 'bloques' }} \xB7
            {{ formattedTotal() }}
          </span>
        </div>

        @if (s.blocks.length === 0) {
          <div class="blocks-empty">
            <p>A\xF1ade ejercicios de tu biblioteca o crea un bloque libre para empezar.</p>
          </div>
        } @else {
          <div class="blocks__list">
            @for (block of s.blocks; track block.id; let i = $index) {
              <article class="block">
                <div class="block__number tabular" aria-hidden="true">{{ blockNumber(i) }}</div>
                <div class="block__main">
                  @if (exerciseFor(block); as ex) {
                    <a
                      class="block__thumb"
                      [class.block__thumb--link]="openableExercise(block)"
                      [routerLink]="openableExercise(block) ? ['/pizarra', ex.id] : null"
                      [attr.aria-label]="
                        openableExercise(block) ? 'Abrir ' + ex.title + ' en la pizarra' : null
                      "
                    >
                      <tl-board-preview [doc]="ex.board" />
                    </a>
                  }
                  <div class="block__content">
                    <div class="block__row">
                      <input
                        class="block__title"
                        aria-label="T\xEDtulo del bloque"
                        maxlength="90"
                        [value]="block.title"
                        (input)="updateBlockTitle(block.id, $event)"
                      />
                      <label class="block__dur">
                        <span class="sr-only">Duraci\xF3n en minutos</span>
                        <input
                          type="number"
                          min="1"
                          max="240"
                          class="tabular"
                          [value]="block.durationMin"
                          (change)="updateBlockDuration(block.id, $event)"
                        />
                        <span>min</span>
                      </label>
                      <div class="block__actions no-print">
                        <button
                          type="button"
                          class="btn btn--ghost btn--icon btn--sm"
                          [disabled]="i === 0"
                          (click)="moveBlock(i, -1)"
                          [attr.aria-label]="'Subir ' + block.title"
                        >
                          <tl-icon name="chevron-down" [size]="17" class="flip" />
                        </button>
                        <button
                          type="button"
                          class="btn btn--ghost btn--icon btn--sm"
                          [disabled]="i === s.blocks.length - 1"
                          (click)="moveBlock(i, 1)"
                          [attr.aria-label]="'Bajar ' + block.title"
                        >
                          <tl-icon name="chevron-down" [size]="17" />
                        </button>
                        <button
                          type="button"
                          class="btn btn--ghost btn--icon btn--sm"
                          (click)="duplicateBlock(i)"
                          [attr.aria-label]="'Duplicar ' + block.title"
                        >
                          <tl-icon name="copy" [size]="16" />
                        </button>
                        <button
                          type="button"
                          class="btn btn--ghost btn--icon btn--sm block__delete"
                          (click)="askDeleteBlock(block)"
                          [attr.aria-label]="'Eliminar ' + block.title"
                        >
                          <tl-icon name="trash" [size]="16" />
                        </button>
                      </div>
                    </div>

                    @if (exerciseFor(block); as ex) {
                      <p class="block__meta">
                        <span class="badge">{{ ex.category }}</span>
                        {{ ex.playersMin }} jug. \xB7 {{ ex.durationMin }} min de referencia
                        @if (ex.material) {
                          \xB7 {{ ex.material }}
                        }
                      </p>
                    } @else {
                      <p class="block__meta">Bloque libre</p>
                    }

                    <textarea
                      class="textarea block__notes"
                      rows="2"
                      aria-label="Notas del bloque"
                      placeholder="Notas: organizaci\xF3n, variantes, material\u2026"
                      [value]="block.notes"
                      (input)="updateBlockNotes(block.id, $event)"
                    ></textarea>
                  </div>
                </div>
              </article>
            }
          </div>
        }

        <div class="blocks__add no-print">
          <button type="button" class="btn btn--outline" (click)="openExercisePicker()">
            <tl-icon name="plus" [size]="17" />
            A\xF1adir ejercicio
          </button>
          <button type="button" class="btn btn--ghost" (click)="addFreeBlock()">
            <tl-icon name="plus" [size]="17" />
            Bloque libre
          </button>
        </div>
      </section>

      <section class="attendance-section" aria-label="Asistencia a la sesi\xF3n">
        <div class="blocks__head">
          <h2 class="section-head__title">Asistencia</h2>
          <span class="blocks__count tabular">
            {{ presentCount() }}/{{ store.activePlayers().length }} presentes \xB7 {{ absentCount() }}
            {{ absentCount() === 1 ? 'ausente' : 'ausentes' }}
          </span>
        </div>
        @if (store.activePlayers().length === 0) {
          <p class="blocks-empty">
            A\xF1ade jugadores en <strong>Equipo</strong> para pasar lista en esta sesi\xF3n.
          </p>
        } @else {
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
                <span class="att-row__print">
                  {{
                    status === 'present'
                      ? 'Presente'
                      : status === 'absent'
                        ? 'Ausente'
                        : 'Sin marcar'
                  }}
                </span>
                <button
                  type="button"
                  class="att-btn att-btn--present no-print"
                  [class.is-active]="status === 'present'"
                  [attr.aria-pressed]="status === 'present'"
                  [attr.aria-label]="'Marcar presente a ' + player.name"
                  (click)="toggleAttendance(player.id, true)"
                >
                  <tl-icon name="check" [size]="15" />
                </button>
                <button
                  type="button"
                  class="att-btn att-btn--absent no-print"
                  [class.is-active]="status === 'absent'"
                  [attr.aria-pressed]="status === 'absent'"
                  [attr.aria-label]="'Marcar ausente a ' + player.name"
                  (click)="toggleAttendance(player.id, false)"
                >
                  <tl-icon name="close" [size]="15" />
                </button>
              </div>
            }
          </div>
        }
      </section>

      <div class="doc-notes field">
        <label class="field__label" for="session-notes">Notas generales</label>
        <textarea
          id="session-notes"
          class="textarea doc-inline"
          rows="3"
          placeholder="Material, llegada de jugadores, incidencias previstas\u2026"
          [value]="s.notes"
          (input)="onNotesInput($event)"
        ></textarea>
      </div>
    </article>
  </div>

  <tl-sheet
    [open]="pickerOpen()"
    title="A\xF1adir ejercicio"
    eyebrow="Desde tu biblioteca"
    [wide]="true"
    (closed)="pickerOpen.set(false)"
  >
    <div class="picker">
      <label class="picker__search">
        <tl-icon name="search" [size]="18" />
        <span class="sr-only">Buscar ejercicios</span>
        <input
          type="search"
          placeholder="Buscar por t\xEDtulo o categor\xEDa\u2026"
          [value]="pickerSearch()"
          (input)="pickerSearch.set($any($event.target).value)"
        />
      </label>
      @if (filteredExercises().length === 0) {
        <p class="picker__empty">
          No hay ejercicios que coincidan. Puedes crear uno nuevo desde la pizarra.
        </p>
      } @else {
        <div class="picker__grid">
          @for (ex of filteredExercises(); track ex.id) {
            <button type="button" class="picker-card" (click)="addExercise(ex)">
              <span class="picker-card__thumb"><tl-board-preview [doc]="ex.board" /></span>
              <span class="picker-card__body">
                <strong>{{ ex.title }}</strong>
                <small class="tabular">{{ ex.category }} \xB7 {{ ex.durationMin }} min</small>
              </span>
              <tl-icon name="plus" [size]="18" />
            </button>
          }
        </div>
      }
    </div>
  </tl-sheet>

  <tl-sheet
    [open]="!!blockToDelete()"
    title="\xBFEliminar bloque?"
    eyebrow="Esta acci\xF3n no se puede deshacer"
    (closed)="blockToDelete.set(null)"
  >
    <div class="confirm-body">
      <p>
        Se quitar\xE1 <strong>{{ blockToDelete()?.title }}</strong> de esta sesi\xF3n. El ejercicio
        seguir\xE1 en tu biblioteca.
      </p>
      <div class="sheet-actions">
        <button type="button" class="btn btn--outline" (click)="blockToDelete.set(null)">
          Cancelar
        </button>
        <button type="button" class="btn btn--danger-solid" (click)="confirmDeleteBlock()">
          <tl-icon name="trash" [size]="17" />
          Eliminar
        </button>
      </div>
    </div>
  </tl-sheet>
}
`, styles: ["/* projects/trainlab/src/app/features/sesiones/sesion-editor.component.scss */\n.session-top {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-3);\n  flex-wrap: wrap;\n}\n.back-link {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 36px;\n  color: var(--text-2);\n  font-size: var(--fs-sm);\n  font-weight: 600;\n}\n.back-link:hover {\n  color: var(--text);\n}\n.session-top__actions {\n  display: flex;\n  align-items: center;\n  gap: var(--space-3);\n}\n.saved-note {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  color: var(--success);\n  font-size: var(--fs-xs);\n  font-weight: 600;\n}\n.saved-note--saving {\n  color: var(--muted);\n}\n.saved-note--error {\n  color: var(--danger);\n}\n.session-doc {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-6);\n  padding: var(--space-7);\n  border: 1px solid var(--line);\n  border-radius: var(--radius-lg);\n  background: var(--surface);\n  box-shadow: var(--shadow-xs);\n}\n.doc-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: var(--space-6);\n  padding-bottom: var(--space-5);\n  border-bottom: 1px solid var(--line);\n}\n.doc-head__main {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  min-width: 0;\n  flex: 1;\n}\n.doc-title {\n  width: 100%;\n  padding: 2px 0;\n  border: 0;\n  border-bottom: 1px dashed transparent;\n  background: transparent;\n  color: var(--text);\n  font-family: var(--font-display);\n  font-size: 44px;\n  font-weight: 800;\n  line-height: 0.96;\n  letter-spacing: -0.01em;\n}\n.doc-title:hover,\n.doc-title:focus {\n  border-bottom-color: var(--line-strong);\n  outline: none;\n}\n.doc-sub {\n  color: var(--text-2);\n  font-size: var(--fs-sm);\n}\n.doc-meta {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n  flex: none;\n}\n.doc-field {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.doc-field span,\n.doc-total span {\n  color: var(--muted);\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.12em;\n  text-transform: uppercase;\n}\n.doc-field input {\n  min-height: 40px;\n  padding: 0 10px;\n  border: 1px solid var(--line-strong);\n  border-radius: var(--radius-sm);\n  background: var(--surface);\n  font-size: var(--fs-sm);\n}\n.doc-total {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  padding: 10px 14px;\n  border-radius: var(--radius-sm);\n  background: var(--ink);\n  color: var(--paper);\n}\n.doc-total span {\n  color: #9fb1a7;\n}\n.doc-total strong {\n  font-family: var(--font-display);\n  font-size: 28px;\n  font-weight: 800;\n  line-height: 1;\n  color: var(--volt);\n}\n.doc-inline {\n  min-height: 0;\n  background: var(--paper);\n}\n.doc-material {\n  padding: 10px 14px;\n  border: 1px solid var(--line);\n  border-radius: var(--radius-sm);\n  background: var(--paper);\n  color: var(--text-2);\n  font-size: var(--fs-xs);\n  line-height: 1.5;\n}\n.doc-material strong {\n  color: var(--text);\n}\n.blocks {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.blocks__head {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: var(--space-3);\n}\n.blocks__count {\n  color: var(--muted);\n  font-size: var(--fs-xs);\n  font-weight: 600;\n}\n.blocks__list {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.block {\n  display: grid;\n  grid-template-columns: 44px minmax(0, 1fr);\n  gap: var(--space-3);\n  padding: var(--space-4);\n  border: 1px solid var(--line);\n  border-radius: var(--radius-md);\n  background: #fcfbf7;\n}\n.block__number {\n  display: grid;\n  place-items: center;\n  width: 44px;\n  height: 44px;\n  border-radius: 12px;\n  background: var(--ink);\n  color: var(--volt);\n  font-family: var(--font-display);\n  font-size: 24px;\n  font-weight: 800;\n  line-height: 1;\n}\n.block__main {\n  display: flex;\n  gap: var(--space-3);\n  min-width: 0;\n}\n.block__thumb {\n  position: relative;\n  flex: none;\n  width: 112px;\n  height: 74px;\n  border-radius: var(--radius-sm);\n  background: #0d1a15;\n  overflow: hidden;\n}\n.block__thumb--link:hover {\n  box-shadow: 0 0 0 2px var(--brand);\n}\n.block__content {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  min-width: 0;\n  flex: 1;\n}\n.block__row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.block__title {\n  flex: 1;\n  min-width: 0;\n  padding: 2px 4px;\n  border: 1px solid transparent;\n  border-radius: 6px;\n  background: transparent;\n  font-family: var(--font-display);\n  font-size: 22px;\n  font-weight: 700;\n  line-height: 1.1;\n}\n.block__title:hover,\n.block__title:focus {\n  border-color: var(--line-strong);\n  background: var(--surface);\n  outline: none;\n}\n.block__dur {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  flex: none;\n  color: var(--muted);\n  font-size: var(--fs-xs);\n  font-weight: 600;\n}\n.block__dur input {\n  width: 56px;\n  height: 34px;\n  padding: 0 4px;\n  border: 1px solid var(--line-strong);\n  border-radius: var(--radius-sm);\n  background: var(--surface);\n  color: var(--text);\n  font-size: var(--fs-sm);\n  font-weight: 700;\n  text-align: center;\n}\n.block__actions {\n  display: flex;\n  align-items: center;\n  gap: 0;\n  flex: none;\n}\n.block__actions .btn--icon {\n  width: 32px;\n  min-height: 32px;\n}\n.flip {\n  transform: rotate(180deg);\n}\n.block__delete:hover {\n  color: var(--danger);\n  background: var(--danger-tint);\n}\n.block__meta {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 4px 8px;\n  color: var(--muted);\n  font-size: var(--fs-xs);\n}\n.block__notes {\n  min-height: 58px;\n  background: var(--paper);\n  font-size: var(--fs-sm);\n}\n.blocks-empty {\n  padding: var(--space-5);\n  border: 1px dashed var(--line-strong);\n  border-radius: var(--radius-md);\n  color: var(--text-2);\n  text-align: center;\n  background: var(--paper);\n}\n.blocks__add {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n}\n.doc-notes {\n  padding-top: var(--space-4);\n  border-top: 1px solid var(--line);\n}\n.attendance-section {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n  padding-top: var(--space-4);\n  border-top: 1px solid var(--line);\n}\n.att-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 6px 12px;\n}\n.att-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-height: 44px;\n  padding: 4px 6px 4px 8px;\n  border: 1px solid var(--line);\n  border-radius: var(--radius-sm);\n  background: var(--paper);\n}\n.att-row--present {\n  border-color: var(--brand-line);\n  background: var(--brand-tint);\n}\n.att-row--absent {\n  border-color: #efc8c2;\n  background: var(--danger-tint);\n}\n.att-row__num {\n  display: inline-grid;\n  place-items: center;\n  width: 26px;\n  height: 26px;\n  flex: none;\n  border-radius: 7px;\n  background: var(--surface);\n  color: var(--text-2);\n  font-size: var(--fs-xs);\n  font-weight: 700;\n}\n.att-row__name {\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-size: var(--fs-xs);\n  font-weight: 600;\n}\n.att-row__print {\n  display: none;\n  color: var(--text-2);\n  font-size: var(--fs-xs);\n  font-weight: 600;\n}\n.att-btn {\n  display: inline-grid;\n  place-items: center;\n  width: 36px;\n  height: 36px;\n  flex: none;\n  border: 1px solid var(--line-strong);\n  border-radius: 8px;\n  background: var(--surface);\n  color: var(--muted);\n}\n.att-btn:hover {\n  border-color: var(--ink);\n  color: var(--text);\n}\n.att-btn--present.is-active {\n  border-color: var(--brand);\n  background: var(--brand);\n  color: #fff;\n}\n.att-btn--absent.is-active {\n  border-color: var(--danger);\n  background: var(--danger);\n  color: #fff;\n}\n.picker {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.picker__search {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-height: 44px;\n  padding: 0 12px;\n  border: 1px solid var(--line-strong);\n  border-radius: var(--radius-sm);\n  background: var(--surface);\n  color: var(--muted);\n}\n.picker__search input {\n  width: 100%;\n  border: 0;\n  outline: none;\n  background: transparent;\n  font-size: var(--fs-sm);\n}\n.picker__empty {\n  padding: var(--space-5);\n  color: var(--text-2);\n  text-align: center;\n}\n.picker__grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 10px;\n}\n.picker-card {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 8px;\n  border: 1px solid var(--line);\n  border-radius: var(--radius-sm);\n  background: var(--surface);\n  color: var(--text);\n  text-align: left;\n  transition: border-color 0.16s ease, background-color 0.16s ease;\n}\n.picker-card:hover {\n  border-color: var(--brand);\n  background: var(--brand-tint);\n}\n.picker-card__thumb {\n  position: relative;\n  flex: none;\n  width: 64px;\n  height: 44px;\n  border-radius: 6px;\n  background: #0d1a15;\n  overflow: hidden;\n}\n.picker-card__body {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n  flex: 1;\n}\n.picker-card__body strong {\n  font-size: var(--fs-xs);\n  font-weight: 700;\n  line-height: 1.25;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.picker-card__body small {\n  color: var(--muted);\n  font-size: 11px;\n}\n.picker-card tl-icon {\n  color: var(--brand);\n}\n.confirm-body {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  color: var(--text-2);\n  line-height: 1.55;\n}\n.sheet-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n@media (max-width: 820px) {\n  .session-doc {\n    padding: var(--space-4);\n    gap: var(--space-4);\n  }\n  .doc-head {\n    flex-direction: column;\n    gap: var(--space-4);\n  }\n  .doc-title {\n    font-size: 34px;\n  }\n  .doc-meta {\n    flex-direction: row;\n    align-items: flex-end;\n    width: 100%;\n  }\n  .doc-field {\n    flex: 1;\n  }\n  .block {\n    grid-template-columns: 36px minmax(0, 1fr);\n    padding: 12px;\n    gap: 10px;\n  }\n  .block__number {\n    width: 36px;\n    height: 36px;\n    font-size: 20px;\n    border-radius: 10px;\n  }\n  .block__main {\n    flex-direction: column;\n  }\n  .block__thumb {\n    width: 100%;\n    height: 110px;\n  }\n  .block__row {\n    flex-wrap: wrap;\n  }\n  .block__title {\n    flex-basis: 100%;\n    font-size: 20px;\n    order: 1;\n  }\n  .block__dur {\n    order: 2;\n  }\n  .block__actions {\n    order: 3;\n    margin-left: auto;\n  }\n  .block__actions .btn--icon {\n    width: 44px;\n    min-height: 44px;\n  }\n  .att-grid {\n    grid-template-columns: 1fr;\n  }\n  .att-btn {\n    width: 44px;\n    height: 44px;\n  }\n  .picker__grid {\n    grid-template-columns: 1fr;\n  }\n  .sheet-actions {\n    flex-direction: column-reverse;\n  }\n  .sheet-actions .btn {\n    width: 100%;\n  }\n}\n@media print {\n  .no-print {\n    display: none !important;\n  }\n  .session-page {\n    max-width: none;\n    gap: 0;\n  }\n  .session-doc {\n    padding: 0;\n    border: 0;\n    box-shadow: none;\n  }\n  .doc-title,\n  .block__title {\n    border: 0;\n    padding: 0;\n  }\n  .doc-inline,\n  .block__notes {\n    border: 0;\n    background: transparent;\n    resize: none;\n    min-height: 0;\n    overflow: visible;\n    height: auto;\n    box-shadow: none;\n    padding-left: 0;\n  }\n  .block {\n    break-inside: avoid;\n    background: transparent;\n  }\n  .att-row {\n    border: 0;\n    background: transparent;\n    padding: 1px 0;\n    min-height: 0;\n  }\n  .att-row__print {\n    display: inline;\n  }\n  .block__thumb {\n    width: 140px;\n    height: 92px;\n  }\n}\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SesionEditorComponent, { className: "SesionEditorComponent", filePath: "projects/trainlab/src/app/features/sesiones/sesion-editor.component.ts", lineNumber: 27 });
})();
export {
  SesionEditorComponent
};

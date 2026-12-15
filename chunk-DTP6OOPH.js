import {
  centsToInput,
  formatEuro,
  parseEuroToCents
} from "./chunk-N26PXBPI.js";
import {
  chargePaid,
  financeSummary
} from "./chunk-QDSNAWYY.js";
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
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-3NWPBVNG.js";

// projects/trainlab/src/app/features/economia/economia.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function EconomiaComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 10);
    \u0275\u0275text(1, " Las multas est\xE1n desactivadas en categor\xEDas base por protecci\xF3n de menores. Puedes seguir registrando gastos del equipo y consultar conceptos ya existentes. ");
    \u0275\u0275elementEnd();
  }
}
function EconomiaComponent_Conditional_53_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 75);
    \u0275\u0275listener("click", function EconomiaComponent_Conditional_53_Conditional_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openFine());
    });
    \u0275\u0275text(1, " Poner primera multa ");
    \u0275\u0275elementEnd();
  }
}
function EconomiaComponent_Conditional_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19)(1, "div", 70);
    \u0275\u0275element(2, "tl-icon", 71);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 72);
    \u0275\u0275text(4, "Sin multas registradas");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 73);
    \u0275\u0275text(6, " Crea tu cat\xE1logo de sanciones y pon multas a los jugadores. Registra pagos totales o parciales y controla lo que queda pendiente. ");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, EconomiaComponent_Conditional_53_Conditional_7_Template, 2, 0, "button", 74);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 22);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r1.finesAllowed() ? 7 : -1);
  }
}
function EconomiaComponent_Conditional_54_For_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const charge_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" \xB7 ", charge_r4.note, " ");
  }
}
function EconomiaComponent_Conditional_54_For_2_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const charge_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Pendiente ", ctx_r1.money(ctx_r1.pendingOf(charge_r4)));
  }
}
function EconomiaComponent_Conditional_54_For_2_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 84);
    \u0275\u0275listener("click", function EconomiaComponent_Conditional_54_For_2_Conditional_14_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const charge_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openPayment(charge_r4));
    });
    \u0275\u0275text(1, " Cobrar ");
    \u0275\u0275elementEnd();
  }
}
function EconomiaComponent_Conditional_54_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 76)(1, "div", 77)(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275conditionalCreate(6, EconomiaComponent_Conditional_54_For_2_Conditional_6_Template, 1, 1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 78)(10, "strong");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(12, EconomiaComponent_Conditional_54_For_2_Conditional_12_Template, 2, 1, "small");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 79);
    \u0275\u0275conditionalCreate(14, EconomiaComponent_Conditional_54_For_2_Conditional_14_Template, 2, 0, "button", 80);
    \u0275\u0275elementStart(15, "button", 81);
    \u0275\u0275listener("click", function EconomiaComponent_Conditional_54_For_2_Template_button_click_15_listener() {
      const charge_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openFine(charge_r4));
    });
    \u0275\u0275element(16, "tl-icon", 82);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "button", 83);
    \u0275\u0275listener("click", function EconomiaComponent_Conditional_54_For_2_Template_button_click_17_listener() {
      const charge_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.askDeleteCharge(charge_r4));
    });
    \u0275\u0275element(18, "tl-icon", 69);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const charge_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.playerName(charge_r4.playerId));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", charge_r4.reason, " \xB7 ", charge_r4.date, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(charge_r4.note ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275classMap("fine-status " + ctx_r1.statusClass(charge_r4));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.statusOf(charge_r4));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.money(charge_r4.amountCents));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.pendingOf(charge_r4) > 0 && ctx_r1.paidOf(charge_r4) > 0 ? 12 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!charge_r4.cancelled && ctx_r1.pendingOf(charge_r4) > 0 ? 14 : -1);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", "Editar multa de " + ctx_r1.playerName(charge_r4.playerId));
    \u0275\u0275advance();
    \u0275\u0275property("size", 16);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", "Eliminar multa de " + ctx_r1.playerName(charge_r4.playerId));
    \u0275\u0275advance();
    \u0275\u0275property("size", 16);
  }
}
function EconomiaComponent_Conditional_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275repeaterCreate(1, EconomiaComponent_Conditional_54_For_2_Template, 19, 14, "article", 76, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.store.fineCharges());
  }
}
function EconomiaComponent_Conditional_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 22);
    \u0275\u0275text(1, " A\xFAn no hay sanciones en el cat\xE1logo. Crea una para agilizar las multas. ");
    \u0275\u0275elementEnd();
  }
}
function EconomiaComponent_Conditional_61_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 85)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "strong", 15);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 81);
    \u0275\u0275listener("click", function EconomiaComponent_Conditional_61_For_2_Template_button_click_5_listener() {
      const rule_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openRule(rule_r7));
    });
    \u0275\u0275element(6, "tl-icon", 82);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 83);
    \u0275\u0275listener("click", function EconomiaComponent_Conditional_61_For_2_Template_button_click_7_listener() {
      const rule_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.askDeleteRule(rule_r7));
    });
    \u0275\u0275element(8, "tl-icon", 69);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const rule_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(rule_r7.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.money(rule_r7.amountCents));
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", "Editar sanci\xF3n " + rule_r7.name);
    \u0275\u0275advance();
    \u0275\u0275property("size", 15);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", "Eliminar sanci\xF3n " + rule_r7.name);
    \u0275\u0275advance();
    \u0275\u0275property("size", 15);
  }
}
function EconomiaComponent_Conditional_61_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23);
    \u0275\u0275repeaterCreate(1, EconomiaComponent_Conditional_61_For_2_Template, 9, 6, "div", 85, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.store.fineRules());
  }
}
function EconomiaComponent_Conditional_66_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 22);
    \u0275\u0275text(1, "Los pagos y gastos aparecer\xE1n aqu\xED.");
    \u0275\u0275elementEnd();
  }
}
function EconomiaComponent_Conditional_67_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 86)(1, "span", 87);
    \u0275\u0275element(2, "tl-icon", 88);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 89)(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "strong", 15);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const movement_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("movement-row__icon--out", movement_r8.kind === "out");
    \u0275\u0275advance();
    \u0275\u0275property("name", movement_r8.kind === "in" ? "check" : "save")("size", 15);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(movement_r8.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(movement_r8.date);
    \u0275\u0275advance();
    \u0275\u0275classProp("movement-row__amount--in", movement_r8.kind === "in")("movement-row__amount--out", movement_r8.kind === "out");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", movement_r8.kind === "in" ? "+" : "\u2212", " ", ctx_r1.money(movement_r8.amountCents), " ");
  }
}
function EconomiaComponent_Conditional_67_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275repeaterCreate(1, EconomiaComponent_Conditional_67_For_2_Template, 10, 12, "div", 86, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.movements());
  }
}
function EconomiaComponent_Conditional_72_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 22);
    \u0275\u0275text(1, " Sin gastos registrados. A\xF1ade material, arbitrajes, inscripciones o viajes. ");
    \u0275\u0275elementEnd();
  }
}
function EconomiaComponent_Conditional_73_For_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const expense_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" \xB7 ", expense_r10.note, " ");
  }
}
function EconomiaComponent_Conditional_73_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 76)(1, "div", 77)(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275conditionalCreate(6, EconomiaComponent_Conditional_73_For_2_Conditional_6_Template, 1, 1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 78)(8, "strong");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 79)(11, "button", 81);
    \u0275\u0275listener("click", function EconomiaComponent_Conditional_73_For_2_Template_button_click_11_listener() {
      const expense_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openExpense(expense_r10));
    });
    \u0275\u0275element(12, "tl-icon", 82);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 83);
    \u0275\u0275listener("click", function EconomiaComponent_Conditional_73_For_2_Template_button_click_13_listener() {
      const expense_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.askDeleteExpense(expense_r10));
    });
    \u0275\u0275element(14, "tl-icon", 69);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const expense_r10 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(expense_r10.concept);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", expense_r10.category, " \xB7 ", expense_r10.date, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(expense_r10.note ? 6 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.money(expense_r10.amountCents));
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", "Editar gasto " + expense_r10.concept);
    \u0275\u0275advance();
    \u0275\u0275property("size", 16);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", "Eliminar gasto " + expense_r10.concept);
    \u0275\u0275advance();
    \u0275\u0275property("size", 16);
  }
}
function EconomiaComponent_Conditional_73_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275repeaterCreate(1, EconomiaComponent_Conditional_73_For_2_Template, 15, 9, "article", 76, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.store.teamExpenses());
  }
}
function EconomiaComponent_Conditional_80_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 30);
    \u0275\u0275text(1, "Sin jugadores en plantilla");
    \u0275\u0275elementEnd();
  }
}
function EconomiaComponent_For_82_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const player_r11 = ctx.$implicit;
    \u0275\u0275property("value", player_r11.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", player_r11.number ? player_r11.number + " \xB7 " : "", "", player_r11.name, " ");
  }
}
function EconomiaComponent_For_90_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const rule_r12 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("value", rule_r12.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", rule_r12.name, " \xB7 ", ctx_r1.money(rule_r12.amountCents));
  }
}
function EconomiaComponent_Conditional_108_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 43);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.fineError());
  }
}
function EconomiaComponent_Conditional_125_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 43);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.ruleError());
  }
}
function EconomiaComponent_Conditional_132_For_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 59);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const method_r14 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("value", method_r14)("selected", method_r14 === ctx_r1.paymentMethod());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(method_r14);
  }
}
function EconomiaComponent_Conditional_132_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 43);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.paymentError());
  }
}
function EconomiaComponent_Conditional_132_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 26);
    \u0275\u0275listener("submit", function EconomiaComponent_Conditional_132_Template_form_submit_0_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.savePayment($event));
    });
    \u0275\u0275elementStart(1, "p", 90)(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275element(5, "br");
    \u0275\u0275text(6);
    \u0275\u0275elementStart(7, "strong");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 36)(10, "div", 27)(11, "label", 91);
    \u0275\u0275text(12, "Importe a cobrar (\u20AC) *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "input", 92);
    \u0275\u0275listener("input", function EconomiaComponent_Conditional_132_Template_input_input_13_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.paymentAmount.set($event.target.value));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 27)(15, "label", 93);
    \u0275\u0275text(16, "M\xE9todo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "select", 94);
    \u0275\u0275listener("change", function EconomiaComponent_Conditional_132_Template_select_change_17_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.paymentMethod.set($event.target.value));
    });
    \u0275\u0275repeaterCreate(18, EconomiaComponent_Conditional_132_For_19_Template, 2, 3, "option", 59, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 27)(21, "label", 95);
    \u0275\u0275text(22, "Fecha");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "input", 96);
    \u0275\u0275listener("input", function EconomiaComponent_Conditional_132_Template_input_input_23_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.paymentDate.set($event.target.value));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 27)(25, "label", 97);
    \u0275\u0275text(26, "Nota");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "input", 98);
    \u0275\u0275listener("input", function EconomiaComponent_Conditional_132_Template_input_input_27_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.paymentNote.set($event.target.value));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(28, EconomiaComponent_Conditional_132_Conditional_28_Template, 2, 1, "p", 43);
    \u0275\u0275elementStart(29, "div", 44)(30, "button", 7);
    \u0275\u0275listener("click", function EconomiaComponent_Conditional_132_Template_button_click_30_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.paymentOpen.set(false));
    });
    \u0275\u0275text(31, " Cancelar ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "button", 45);
    \u0275\u0275element(33, "tl-icon", 46);
    \u0275\u0275text(34, " Registrar pago ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const charge_r15 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.playerName(charge_r15.playerId));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \xB7 ", charge_r15.reason);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" Total ", ctx_r1.money(charge_r15.amountCents), " \xB7 Pendiente ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.money(ctx_r1.pendingOf(charge_r15)));
    \u0275\u0275advance(5);
    \u0275\u0275property("value", ctx_r1.paymentAmount());
    \u0275\u0275advance(4);
    \u0275\u0275property("value", ctx_r1.paymentMethod());
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.paymentMethods);
    \u0275\u0275advance(5);
    \u0275\u0275property("value", ctx_r1.paymentDate());
    \u0275\u0275advance(4);
    \u0275\u0275property("value", ctx_r1.paymentNote());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.paymentError() ? 28 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("size", 17);
  }
}
function EconomiaComponent_For_145_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 59);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const category_r16 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("value", category_r16)("selected", category_r16 === ctx_r1.expenseCategory());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", category_r16, " ");
  }
}
function EconomiaComponent_Conditional_158_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 43);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.expenseError());
  }
}
var EconomiaComponent = class _EconomiaComponent {
  store = inject(WorkspaceStore);
  toast = inject(ToastService);
  finance = computed(
    () => financeSummary(this.store.fineCharges(), this.store.finePayments(), this.store.teamExpenses()),
    ...ngDevMode ? [{ debugName: "finance" }] : (
      /* istanbul ignore next */
      []
    )
  );
  finesAllowed = computed(
    () => {
      const category = (this.store.team()?.category ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      return !["prebenjamin", "benjamin", "alevin", "infantil"].includes(category);
    },
    ...ngDevMode ? [{ debugName: "finesAllowed" }] : (
      /* istanbul ignore next */
      []
    )
  );
  movements = computed(
    () => {
      const charges = new Map(this.store.fineCharges().map((c) => [c.id, c]));
      const payments = this.store.finePayments().map((p) => {
        const charge = charges.get(p.chargeId);
        return {
          id: p.id,
          kind: "in",
          label: `Pago \xB7 ${charge?.reason ?? "Multa"}`,
          date: p.date,
          amountCents: p.amountCents
        };
      });
      const expenses = this.store.teamExpenses().map((e) => ({
        id: e.id,
        kind: "out",
        label: e.concept,
        date: e.date,
        amountCents: e.amountCents
      }));
      return [...payments, ...expenses].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 8);
    },
    ...ngDevMode ? [{ debugName: "movements" }] : (
      /* istanbul ignore next */
      []
    )
  );
  expenseCategories = ["Material", "Arbitraje", "Inscripci\xF3n", "Viaje", "Otros"];
  paymentMethods = ["Efectivo", "Bizum", "Transferencia", "Tarjeta"];
  fineOpen = signal(
    false,
    ...ngDevMode ? [{ debugName: "fineOpen" }] : (
      /* istanbul ignore next */
      []
    )
  );
  fineEditingId = signal(
    null,
    ...ngDevMode ? [{ debugName: "fineEditingId" }] : (
      /* istanbul ignore next */
      []
    )
  );
  finePlayerId = signal(
    "",
    ...ngDevMode ? [{ debugName: "finePlayerId" }] : (
      /* istanbul ignore next */
      []
    )
  );
  fineRuleId = signal(
    "",
    ...ngDevMode ? [{ debugName: "fineRuleId" }] : (
      /* istanbul ignore next */
      []
    )
  );
  fineReason = signal(
    "",
    ...ngDevMode ? [{ debugName: "fineReason" }] : (
      /* istanbul ignore next */
      []
    )
  );
  fineAmount = signal(
    "",
    ...ngDevMode ? [{ debugName: "fineAmount" }] : (
      /* istanbul ignore next */
      []
    )
  );
  fineDate = signal(
    todayIso(),
    ...ngDevMode ? [{ debugName: "fineDate" }] : (
      /* istanbul ignore next */
      []
    )
  );
  fineNote = signal(
    "",
    ...ngDevMode ? [{ debugName: "fineNote" }] : (
      /* istanbul ignore next */
      []
    )
  );
  fineSubmitted = signal(
    false,
    ...ngDevMode ? [{ debugName: "fineSubmitted" }] : (
      /* istanbul ignore next */
      []
    )
  );
  ruleOpen = signal(
    false,
    ...ngDevMode ? [{ debugName: "ruleOpen" }] : (
      /* istanbul ignore next */
      []
    )
  );
  ruleEditingId = signal(
    null,
    ...ngDevMode ? [{ debugName: "ruleEditingId" }] : (
      /* istanbul ignore next */
      []
    )
  );
  ruleName = signal(
    "",
    ...ngDevMode ? [{ debugName: "ruleName" }] : (
      /* istanbul ignore next */
      []
    )
  );
  ruleAmount = signal(
    "",
    ...ngDevMode ? [{ debugName: "ruleAmount" }] : (
      /* istanbul ignore next */
      []
    )
  );
  ruleSubmitted = signal(
    false,
    ...ngDevMode ? [{ debugName: "ruleSubmitted" }] : (
      /* istanbul ignore next */
      []
    )
  );
  paymentOpen = signal(
    false,
    ...ngDevMode ? [{ debugName: "paymentOpen" }] : (
      /* istanbul ignore next */
      []
    )
  );
  paymentCharge = signal(
    null,
    ...ngDevMode ? [{ debugName: "paymentCharge" }] : (
      /* istanbul ignore next */
      []
    )
  );
  paymentAmount = signal(
    "",
    ...ngDevMode ? [{ debugName: "paymentAmount" }] : (
      /* istanbul ignore next */
      []
    )
  );
  paymentDate = signal(
    todayIso(),
    ...ngDevMode ? [{ debugName: "paymentDate" }] : (
      /* istanbul ignore next */
      []
    )
  );
  paymentMethod = signal(
    "Efectivo",
    ...ngDevMode ? [{ debugName: "paymentMethod" }] : (
      /* istanbul ignore next */
      []
    )
  );
  paymentNote = signal(
    "",
    ...ngDevMode ? [{ debugName: "paymentNote" }] : (
      /* istanbul ignore next */
      []
    )
  );
  paymentSubmitted = signal(
    false,
    ...ngDevMode ? [{ debugName: "paymentSubmitted" }] : (
      /* istanbul ignore next */
      []
    )
  );
  expenseOpen = signal(
    false,
    ...ngDevMode ? [{ debugName: "expenseOpen" }] : (
      /* istanbul ignore next */
      []
    )
  );
  expenseEditingId = signal(
    null,
    ...ngDevMode ? [{ debugName: "expenseEditingId" }] : (
      /* istanbul ignore next */
      []
    )
  );
  expenseConcept = signal(
    "",
    ...ngDevMode ? [{ debugName: "expenseConcept" }] : (
      /* istanbul ignore next */
      []
    )
  );
  expenseCategory = signal(
    "Material",
    ...ngDevMode ? [{ debugName: "expenseCategory" }] : (
      /* istanbul ignore next */
      []
    )
  );
  expenseAmount = signal(
    "",
    ...ngDevMode ? [{ debugName: "expenseAmount" }] : (
      /* istanbul ignore next */
      []
    )
  );
  expenseDate = signal(
    todayIso(),
    ...ngDevMode ? [{ debugName: "expenseDate" }] : (
      /* istanbul ignore next */
      []
    )
  );
  expenseNote = signal(
    "",
    ...ngDevMode ? [{ debugName: "expenseNote" }] : (
      /* istanbul ignore next */
      []
    )
  );
  expenseSubmitted = signal(
    false,
    ...ngDevMode ? [{ debugName: "expenseSubmitted" }] : (
      /* istanbul ignore next */
      []
    )
  );
  deleteState = signal(
    null,
    ...ngDevMode ? [{ debugName: "deleteState" }] : (
      /* istanbul ignore next */
      []
    )
  );
  fineError = computed(
    () => {
      if (!this.fineSubmitted())
        return "";
      if (!this.finePlayerId())
        return "Selecciona un jugador.";
      if (this.fineReason().trim().length < 2)
        return "Escribe el motivo de la multa.";
      const cents = parseEuroToCents(this.fineAmount());
      if (cents === null || cents <= 0)
        return "Indica un importe mayor que 0.";
      return "";
    },
    ...ngDevMode ? [{ debugName: "fineError" }] : (
      /* istanbul ignore next */
      []
    )
  );
  ruleError = computed(
    () => {
      if (!this.ruleSubmitted())
        return "";
      if (this.ruleName().trim().length < 2)
        return "Escribe un nombre para la sanci\xF3n.";
      const cents = parseEuroToCents(this.ruleAmount());
      if (cents === null || cents <= 0)
        return "Indica un importe mayor que 0.";
      return "";
    },
    ...ngDevMode ? [{ debugName: "ruleError" }] : (
      /* istanbul ignore next */
      []
    )
  );
  paymentError = computed(
    () => {
      if (!this.paymentSubmitted())
        return "";
      const charge = this.paymentCharge();
      if (!charge)
        return "No hay multa seleccionada.";
      const cents = parseEuroToCents(this.paymentAmount());
      if (cents === null || cents <= 0)
        return "Indica un importe mayor que 0.";
      const pending = charge.amountCents - this.paidOf(charge);
      if (cents > pending)
        return `El importe no puede superar lo pendiente (${formatEuro(pending)}).`;
      return "";
    },
    ...ngDevMode ? [{ debugName: "paymentError" }] : (
      /* istanbul ignore next */
      []
    )
  );
  expenseError = computed(
    () => {
      if (!this.expenseSubmitted())
        return "";
      if (this.expenseConcept().trim().length < 2)
        return "Escribe un concepto para el gasto.";
      const cents = parseEuroToCents(this.expenseAmount());
      if (cents === null || cents <= 0)
        return "Indica un importe mayor que 0.";
      return "";
    },
    ...ngDevMode ? [{ debugName: "expenseError" }] : (
      /* istanbul ignore next */
      []
    )
  );
  money(cents) {
    return formatEuro(cents);
  }
  playerName(playerId) {
    return this.store.players().find((p) => p.id === playerId)?.name ?? "Jugador";
  }
  paidOf(charge) {
    return chargePaid(charge.id, this.store.finePayments());
  }
  pendingOf(charge) {
    return Math.max(0, charge.amountCents - this.paidOf(charge));
  }
  statusOf(charge) {
    if (charge.cancelled)
      return "Anulada";
    const paid = this.paidOf(charge);
    if (paid >= charge.amountCents)
      return "Pagada";
    if (paid > 0)
      return "Parcial";
    return "Pendiente";
  }
  statusClass(charge) {
    const status = this.statusOf(charge);
    return status === "Pagada" ? "fine-status--paid" : status === "Parcial" ? "fine-status--partial" : status === "Anulada" ? "fine-status--cancelled" : "fine-status--pending";
  }
  openFine(charge) {
    if (!charge && !this.finesAllowed()) {
      this.toast.show("Las multas no est\xE1n disponibles en categor\xEDas base", "error");
      return;
    }
    this.fineSubmitted.set(false);
    if (charge) {
      this.fineEditingId.set(charge.id);
      this.finePlayerId.set(charge.playerId);
      this.fineRuleId.set(charge.ruleId ?? "");
      this.fineReason.set(charge.reason);
      this.fineAmount.set(centsToInput(charge.amountCents));
      this.fineDate.set(charge.date);
      this.fineNote.set(charge.note ?? "");
    } else {
      this.fineEditingId.set(null);
      const firstPlayer = this.store.activePlayers()[0]?.id ?? "";
      this.finePlayerId.set(firstPlayer);
      this.fineRuleId.set("");
      this.fineReason.set("");
      this.fineAmount.set("");
      this.fineDate.set(todayIso());
      this.fineNote.set("");
    }
    this.fineOpen.set(true);
  }
  onFineRule(event) {
    const ruleId = event.target.value;
    this.fineRuleId.set(ruleId);
    const rule = this.store.fineRules().find((r) => r.id === ruleId);
    if (rule) {
      if (!this.fineReason().trim())
        this.fineReason.set(rule.name);
      this.fineAmount.set(centsToInput(rule.amountCents));
    }
  }
  saveFine(event) {
    event.preventDefault();
    this.fineSubmitted.set(true);
    if (this.fineError())
      return;
    const cents = parseEuroToCents(this.fineAmount()) ?? 0;
    const existing = this.fineEditingId() ? this.store.fineCharges().find((c) => c.id === this.fineEditingId()) : null;
    this.store.saveFineCharge({
      id: existing?.id,
      playerId: this.finePlayerId(),
      ruleId: this.fineRuleId() || null,
      reason: this.fineReason().trim(),
      amountCents: cents,
      date: this.fineDate(),
      note: this.fineNote().trim() || void 0,
      cancelled: existing?.cancelled
    });
    this.fineOpen.set(false);
    this.toast.show(existing ? "Multa actualizada" : "Multa a\xF1adida", "success");
  }
  openRule(rule) {
    if (!rule && !this.finesAllowed()) {
      this.toast.show("Las multas no est\xE1n disponibles en categor\xEDas base", "error");
      return;
    }
    this.ruleSubmitted.set(false);
    if (rule) {
      this.ruleEditingId.set(rule.id);
      this.ruleName.set(rule.name);
      this.ruleAmount.set(centsToInput(rule.amountCents));
    } else {
      this.ruleEditingId.set(null);
      this.ruleName.set("");
      this.ruleAmount.set("");
    }
    this.ruleOpen.set(true);
  }
  saveRule(event) {
    event.preventDefault();
    this.ruleSubmitted.set(true);
    if (this.ruleError())
      return;
    const existing = this.ruleEditingId() ? this.store.fineRules().find((r) => r.id === this.ruleEditingId()) : null;
    this.store.saveFineRule({
      id: existing?.id ?? "",
      teamId: this.store.team()?.id ?? "",
      name: this.ruleName().trim(),
      amountCents: parseEuroToCents(this.ruleAmount()) ?? 0,
      active: true,
      createdAt: existing?.createdAt ?? todayIso()
    });
    this.ruleOpen.set(false);
    this.toast.show(existing ? "Sanci\xF3n actualizada" : "Sanci\xF3n a\xF1adida", "success");
  }
  openPayment(charge) {
    this.paymentSubmitted.set(false);
    this.paymentCharge.set(charge);
    this.paymentAmount.set(centsToInput(this.pendingOf(charge)));
    this.paymentDate.set(todayIso());
    this.paymentMethod.set("Efectivo");
    this.paymentNote.set("");
    this.paymentOpen.set(true);
  }
  savePayment(event) {
    event.preventDefault();
    this.paymentSubmitted.set(true);
    if (this.paymentError())
      return;
    const charge = this.paymentCharge();
    if (!charge)
      return;
    this.store.saveFinePayment({
      id: "",
      teamId: this.store.team()?.id ?? "",
      chargeId: charge.id,
      amountCents: parseEuroToCents(this.paymentAmount()) ?? 0,
      date: this.paymentDate(),
      method: this.paymentMethod(),
      note: this.paymentNote().trim() || void 0,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    this.paymentOpen.set(false);
    this.toast.show("Pago registrado", "success");
  }
  openExpense(expense) {
    this.expenseSubmitted.set(false);
    if (expense) {
      this.expenseEditingId.set(expense.id);
      this.expenseConcept.set(expense.concept);
      this.expenseCategory.set(expense.category);
      this.expenseAmount.set(centsToInput(expense.amountCents));
      this.expenseDate.set(expense.date);
      this.expenseNote.set(expense.note ?? "");
    } else {
      this.expenseEditingId.set(null);
      this.expenseConcept.set("");
      this.expenseCategory.set("Material");
      this.expenseAmount.set("");
      this.expenseDate.set(todayIso());
      this.expenseNote.set("");
    }
    this.expenseOpen.set(true);
  }
  saveExpense(event) {
    event.preventDefault();
    this.expenseSubmitted.set(true);
    if (this.expenseError())
      return;
    const existing = this.expenseEditingId() ? this.store.teamExpenses().find((e) => e.id === this.expenseEditingId()) : null;
    this.store.saveTeamExpense({
      id: existing?.id ?? "",
      teamId: this.store.team()?.id ?? "",
      concept: this.expenseConcept().trim(),
      category: this.expenseCategory(),
      amountCents: parseEuroToCents(this.expenseAmount()) ?? 0,
      date: this.expenseDate(),
      note: this.expenseNote().trim() || void 0,
      createdAt: existing?.createdAt ?? todayIso()
    });
    this.expenseOpen.set(false);
    this.toast.show(existing ? "Gasto actualizado" : "Gasto a\xF1adido", "success");
  }
  askDeleteCharge(charge) {
    this.deleteState.set({
      type: "charge",
      id: charge.id,
      title: "\xBFEliminar multa?",
      message: `Se eliminar\xE1 la multa de ${this.playerName(charge.playerId)} y sus pagos asociados.`
    });
  }
  askDeleteRule(rule) {
    this.deleteState.set({
      type: "rule",
      id: rule.id,
      title: "\xBFEliminar sanci\xF3n?",
      message: `Se quitar\xE1 \xAB${rule.name}\xBB del cat\xE1logo. Las multas ya puestas se conservan.`
    });
  }
  askDeleteExpense(expense) {
    this.deleteState.set({
      type: "expense",
      id: expense.id,
      title: "\xBFEliminar gasto?",
      message: `Se eliminar\xE1 el gasto \xAB${expense.concept}\xBB.`
    });
  }
  confirmDelete() {
    const target = this.deleteState();
    if (!target)
      return;
    if (target.type === "charge")
      this.store.deleteFineCharge(target.id);
    else if (target.type === "rule")
      this.store.deleteFineRule(target.id);
    else
      this.store.deleteTeamExpense(target.id);
    this.deleteState.set(null);
    this.toast.show("Eliminado");
  }
  static \u0275fac = function EconomiaComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EconomiaComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EconomiaComponent, selectors: [["tl-economia"]], decls: 175, vars: 51, consts: [[1, "page"], [1, "page-head"], [1, "page-head__main"], [1, "eyebrow"], [1, "page-head__title"], [1, "page-sub"], [1, "page-head__actions"], ["type", "button", 1, "btn", "btn--outline", 3, "click"], ["name", "plus", 3, "size"], ["type", "button", 1, "btn", "btn--primary", 3, "click", "disabled"], ["role", "note", 1, "muted-card"], ["aria-label", "Resumen econ\xF3mico", 1, "finance-kpis"], [1, "kpi", "card"], [1, "tabular", "kpi--warning"], [1, "tabular", "kpi--success"], [1, "tabular"], [1, "section-head"], [1, "section-head__title"], ["type", "button", 1, "btn", "btn--ghost", "btn--sm", 3, "click", "disabled"], [1, "empty", "empty--compact"], [1, "fine-list", "card"], [1, "finance-columns"], [1, "muted-card"], [1, "rule-list"], [1, "movement-list", "card"], ["eyebrow", "Multas del equipo", 3, "closed", "open", "title"], ["novalidate", "", 1, "finance-form", 3, "submit"], [1, "field"], ["for", "fine-player", 1, "field__label"], ["id", "fine-player", 1, "select", 3, "change", "value"], ["value", ""], [3, "value"], ["for", "fine-rule", 1, "field__label"], ["id", "fine-rule", 1, "select", 3, "change", "value"], ["for", "fine-reason", 1, "field__label"], ["id", "fine-reason", "placeholder", "Retraso, tarjeta, material\u2026", 1, "input", 3, "input", "value"], [1, "finance-form__row"], ["for", "fine-amount", 1, "field__label"], ["id", "fine-amount", "inputmode", "decimal", "placeholder", "5,00", 1, "input", "tabular", 3, "input", "value"], ["for", "fine-date", 1, "field__label"], ["id", "fine-date", "type", "date", 1, "input", 3, "input", "value"], ["for", "fine-note", 1, "field__label"], ["id", "fine-note", "placeholder", "Opcional", 1, "input", 3, "input", "value"], ["role", "alert", 1, "field__error"], [1, "sheet-actions"], ["type", "submit", 1, "btn", "btn--primary"], ["name", "check", 3, "size"], ["eyebrow", "Cat\xE1logo de multas", 3, "closed", "open", "title"], ["for", "rule-name", 1, "field__label"], ["id", "rule-name", "placeholder", "Retraso a entrenamiento", 1, "input", 3, "input", "value"], ["for", "rule-amount", 1, "field__label"], ["id", "rule-amount", "inputmode", "decimal", "placeholder", "5,00", 1, "input", "tabular", 3, "input", "value"], ["title", "Registrar pago", "eyebrow", "Cobro de multa", 3, "closed", "open"], ["novalidate", "", 1, "finance-form"], ["eyebrow", "Gastos del equipo", 3, "closed", "open", "title"], ["for", "expense-concept", 1, "field__label"], ["id", "expense-concept", "placeholder", "Balones, arbitraje, inscripci\xF3n\u2026", 1, "input", 3, "input", "value"], ["for", "expense-category", 1, "field__label"], ["id", "expense-category", 1, "select", 3, "change", "value"], [3, "value", "selected"], ["for", "expense-amount", 1, "field__label"], ["id", "expense-amount", "inputmode", "decimal", "placeholder", "25,00", 1, "input", "tabular", 3, "input", "value"], ["for", "expense-date", 1, "field__label"], ["id", "expense-date", "type", "date", 1, "input", 3, "input", "value"], ["for", "expense-note", 1, "field__label"], ["id", "expense-note", "placeholder", "Opcional", 1, "input", 3, "input", "value"], ["eyebrow", "Esta acci\xF3n no se puede deshacer", 3, "closed", "open", "title"], [1, "confirm-body"], ["type", "button", 1, "btn", "btn--danger-solid", 3, "click"], ["name", "trash", 3, "size"], [1, "empty__icon"], ["name", "save", 3, "size"], [1, "empty__title"], [1, "empty__text"], ["type", "button", 1, "btn", "btn--primary"], ["type", "button", 1, "btn", "btn--primary", 3, "click"], [1, "fine-row"], [1, "fine-row__main"], [1, "fine-row__amount", "tabular"], [1, "fine-row__actions"], ["type", "button", 1, "btn", "btn--outline", "btn--sm"], ["type", "button", 1, "btn", "btn--ghost", "btn--icon", "btn--sm", 3, "click"], ["name", "edit", 3, "size"], ["type", "button", 1, "btn", "btn--ghost", "btn--icon", "btn--sm", "fine-row__delete", 3, "click"], ["type", "button", 1, "btn", "btn--outline", "btn--sm", 3, "click"], [1, "rule-chip", "card"], [1, "movement-row"], [1, "movement-row__icon"], [3, "name", "size"], [1, "movement-row__main"], [1, "payment-summary"], ["for", "payment-amount", 1, "field__label"], ["id", "payment-amount", "inputmode", "decimal", 1, "input", "tabular", 3, "input", "value"], ["for", "payment-method", 1, "field__label"], ["id", "payment-method", 1, "select", 3, "change", "value"], ["for", "payment-date", 1, "field__label"], ["id", "payment-date", "type", "date", 1, "input", 3, "input", "value"], ["for", "payment-note", 1, "field__label"], ["id", "payment-note", "placeholder", "Opcional", 1, "input", 3, "input", "value"]], template: function EconomiaComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "div", 2)(3, "p", 3);
      \u0275\u0275text(4, "Equipo");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "h1", 4);
      \u0275\u0275text(6, "Econom\xEDa");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p", 5);
      \u0275\u0275text(8, "Multas, cobros y gastos del equipo en un solo lugar.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div", 6)(10, "button", 7);
      \u0275\u0275listener("click", function EconomiaComponent_Template_button_click_10_listener() {
        return ctx.openExpense();
      });
      \u0275\u0275element(11, "tl-icon", 8);
      \u0275\u0275text(12, " A\xF1adir gasto ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "button", 9);
      \u0275\u0275listener("click", function EconomiaComponent_Template_button_click_13_listener() {
        return ctx.openFine();
      });
      \u0275\u0275element(14, "tl-icon", 8);
      \u0275\u0275text(15, " Nueva multa ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(16, EconomiaComponent_Conditional_16_Template, 2, 0, "p", 10);
      \u0275\u0275elementStart(17, "section", 11)(18, "div", 12)(19, "p", 3);
      \u0275\u0275text(20, "Pendiente de cobro");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "strong", 13);
      \u0275\u0275text(22);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "small");
      \u0275\u0275text(24);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(25, "div", 12)(26, "p", 3);
      \u0275\u0275text(27, "Cobrado");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "strong", 14);
      \u0275\u0275text(29);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "small");
      \u0275\u0275text(31, "Pagos registrados");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(32, "div", 12)(33, "p", 3);
      \u0275\u0275text(34, "Gastos");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(35, "strong", 15);
      \u0275\u0275text(36);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "small");
      \u0275\u0275text(38, "Material y otros");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(39, "div", 12)(40, "p", 3);
      \u0275\u0275text(41, "Saldo");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(42, "strong", 15);
      \u0275\u0275text(43);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(44, "small");
      \u0275\u0275text(45, "Cobrado menos gastos");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(46, "section")(47, "div", 16)(48, "h2", 17);
      \u0275\u0275text(49, "Multas");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(50, "button", 18);
      \u0275\u0275listener("click", function EconomiaComponent_Template_button_click_50_listener() {
        return ctx.openRule();
      });
      \u0275\u0275element(51, "tl-icon", 8);
      \u0275\u0275text(52, " Nueva sanci\xF3n ");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(53, EconomiaComponent_Conditional_53_Template, 8, 2, "div", 19)(54, EconomiaComponent_Conditional_54_Template, 3, 0, "div", 20);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(55, "div", 21)(56, "section")(57, "div", 16)(58, "h2", 17);
      \u0275\u0275text(59, "Sanciones");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(60, EconomiaComponent_Conditional_60_Template, 2, 0, "p", 22)(61, EconomiaComponent_Conditional_61_Template, 3, 0, "div", 23);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(62, "section")(63, "div", 16)(64, "h2", 17);
      \u0275\u0275text(65, "\xDAltimos movimientos");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(66, EconomiaComponent_Conditional_66_Template, 2, 0, "p", 22)(67, EconomiaComponent_Conditional_67_Template, 3, 0, "div", 24);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(68, "section")(69, "div", 16)(70, "h2", 17);
      \u0275\u0275text(71, "Gastos");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(72, EconomiaComponent_Conditional_72_Template, 2, 0, "p", 22)(73, EconomiaComponent_Conditional_73_Template, 3, 0, "div", 20);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(74, "tl-sheet", 25);
      \u0275\u0275listener("closed", function EconomiaComponent_Template_tl_sheet_closed_74_listener() {
        return ctx.fineOpen.set(false);
      });
      \u0275\u0275elementStart(75, "form", 26);
      \u0275\u0275listener("submit", function EconomiaComponent_Template_form_submit_75_listener($event) {
        return ctx.saveFine($event);
      });
      \u0275\u0275elementStart(76, "div", 27)(77, "label", 28);
      \u0275\u0275text(78, "Jugador *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(79, "select", 29);
      \u0275\u0275listener("change", function EconomiaComponent_Template_select_change_79_listener($event) {
        return ctx.finePlayerId.set($event.target.value);
      });
      \u0275\u0275conditionalCreate(80, EconomiaComponent_Conditional_80_Template, 2, 0, "option", 30);
      \u0275\u0275repeaterCreate(81, EconomiaComponent_For_82_Template, 2, 3, "option", 31, _forTrack0);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(83, "div", 27)(84, "label", 32);
      \u0275\u0275text(85, "Sanci\xF3n del cat\xE1logo");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(86, "select", 33);
      \u0275\u0275listener("change", function EconomiaComponent_Template_select_change_86_listener($event) {
        return ctx.onFineRule($event);
      });
      \u0275\u0275elementStart(87, "option", 30);
      \u0275\u0275text(88, "Sin plantilla");
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(89, EconomiaComponent_For_90_Template, 2, 3, "option", 31, _forTrack0);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(91, "div", 27)(92, "label", 34);
      \u0275\u0275text(93, "Motivo *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(94, "input", 35);
      \u0275\u0275listener("input", function EconomiaComponent_Template_input_input_94_listener($event) {
        return ctx.fineReason.set($event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(95, "div", 36)(96, "div", 27)(97, "label", 37);
      \u0275\u0275text(98, "Importe (\u20AC) *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(99, "input", 38);
      \u0275\u0275listener("input", function EconomiaComponent_Template_input_input_99_listener($event) {
        return ctx.fineAmount.set($event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(100, "div", 27)(101, "label", 39);
      \u0275\u0275text(102, "Fecha");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(103, "input", 40);
      \u0275\u0275listener("input", function EconomiaComponent_Template_input_input_103_listener($event) {
        return ctx.fineDate.set($event.target.value);
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(104, "div", 27)(105, "label", 41);
      \u0275\u0275text(106, "Nota");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(107, "input", 42);
      \u0275\u0275listener("input", function EconomiaComponent_Template_input_input_107_listener($event) {
        return ctx.fineNote.set($event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(108, EconomiaComponent_Conditional_108_Template, 2, 1, "p", 43);
      \u0275\u0275elementStart(109, "div", 44)(110, "button", 7);
      \u0275\u0275listener("click", function EconomiaComponent_Template_button_click_110_listener() {
        return ctx.fineOpen.set(false);
      });
      \u0275\u0275text(111, "Cancelar");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(112, "button", 45);
      \u0275\u0275element(113, "tl-icon", 46);
      \u0275\u0275text(114);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(115, "tl-sheet", 47);
      \u0275\u0275listener("closed", function EconomiaComponent_Template_tl_sheet_closed_115_listener() {
        return ctx.ruleOpen.set(false);
      });
      \u0275\u0275elementStart(116, "form", 26);
      \u0275\u0275listener("submit", function EconomiaComponent_Template_form_submit_116_listener($event) {
        return ctx.saveRule($event);
      });
      \u0275\u0275elementStart(117, "div", 27)(118, "label", 48);
      \u0275\u0275text(119, "Nombre *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(120, "input", 49);
      \u0275\u0275listener("input", function EconomiaComponent_Template_input_input_120_listener($event) {
        return ctx.ruleName.set($event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(121, "div", 27)(122, "label", 50);
      \u0275\u0275text(123, "Importe (\u20AC) *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(124, "input", 51);
      \u0275\u0275listener("input", function EconomiaComponent_Template_input_input_124_listener($event) {
        return ctx.ruleAmount.set($event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(125, EconomiaComponent_Conditional_125_Template, 2, 1, "p", 43);
      \u0275\u0275elementStart(126, "div", 44)(127, "button", 7);
      \u0275\u0275listener("click", function EconomiaComponent_Template_button_click_127_listener() {
        return ctx.ruleOpen.set(false);
      });
      \u0275\u0275text(128, "Cancelar");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(129, "button", 45);
      \u0275\u0275text(130);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(131, "tl-sheet", 52);
      \u0275\u0275listener("closed", function EconomiaComponent_Template_tl_sheet_closed_131_listener() {
        return ctx.paymentOpen.set(false);
      });
      \u0275\u0275conditionalCreate(132, EconomiaComponent_Conditional_132_Template, 35, 10, "form", 53);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(133, "tl-sheet", 54);
      \u0275\u0275listener("closed", function EconomiaComponent_Template_tl_sheet_closed_133_listener() {
        return ctx.expenseOpen.set(false);
      });
      \u0275\u0275elementStart(134, "form", 26);
      \u0275\u0275listener("submit", function EconomiaComponent_Template_form_submit_134_listener($event) {
        return ctx.saveExpense($event);
      });
      \u0275\u0275elementStart(135, "div", 27)(136, "label", 55);
      \u0275\u0275text(137, "Concepto *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(138, "input", 56);
      \u0275\u0275listener("input", function EconomiaComponent_Template_input_input_138_listener($event) {
        return ctx.expenseConcept.set($event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(139, "div", 36)(140, "div", 27)(141, "label", 57);
      \u0275\u0275text(142, "Categor\xEDa");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(143, "select", 58);
      \u0275\u0275listener("change", function EconomiaComponent_Template_select_change_143_listener($event) {
        return ctx.expenseCategory.set($event.target.value);
      });
      \u0275\u0275repeaterCreate(144, EconomiaComponent_For_145_Template, 2, 3, "option", 59, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(146, "div", 27)(147, "label", 60);
      \u0275\u0275text(148, "Importe (\u20AC) *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(149, "input", 61);
      \u0275\u0275listener("input", function EconomiaComponent_Template_input_input_149_listener($event) {
        return ctx.expenseAmount.set($event.target.value);
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(150, "div", 27)(151, "label", 62);
      \u0275\u0275text(152, "Fecha");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(153, "input", 63);
      \u0275\u0275listener("input", function EconomiaComponent_Template_input_input_153_listener($event) {
        return ctx.expenseDate.set($event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(154, "div", 27)(155, "label", 64);
      \u0275\u0275text(156, "Nota");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(157, "input", 65);
      \u0275\u0275listener("input", function EconomiaComponent_Template_input_input_157_listener($event) {
        return ctx.expenseNote.set($event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(158, EconomiaComponent_Conditional_158_Template, 2, 1, "p", 43);
      \u0275\u0275elementStart(159, "div", 44)(160, "button", 7);
      \u0275\u0275listener("click", function EconomiaComponent_Template_button_click_160_listener() {
        return ctx.expenseOpen.set(false);
      });
      \u0275\u0275text(161, " Cancelar ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(162, "button", 45);
      \u0275\u0275element(163, "tl-icon", 46);
      \u0275\u0275text(164);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(165, "tl-sheet", 66);
      \u0275\u0275listener("closed", function EconomiaComponent_Template_tl_sheet_closed_165_listener() {
        return ctx.deleteState.set(null);
      });
      \u0275\u0275elementStart(166, "div", 67)(167, "p");
      \u0275\u0275text(168);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(169, "div", 44)(170, "button", 7);
      \u0275\u0275listener("click", function EconomiaComponent_Template_button_click_170_listener() {
        return ctx.deleteState.set(null);
      });
      \u0275\u0275text(171, " Cancelar ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(172, "button", 68);
      \u0275\u0275listener("click", function EconomiaComponent_Template_button_click_172_listener() {
        return ctx.confirmDelete();
      });
      \u0275\u0275element(173, "tl-icon", 69);
      \u0275\u0275text(174, " Eliminar ");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      let tmp_37_0;
      \u0275\u0275advance(11);
      \u0275\u0275property("size", 17);
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", !ctx.finesAllowed());
      \u0275\u0275advance();
      \u0275\u0275property("size", 18);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(!ctx.finesAllowed() ? 16 : -1);
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(ctx.money(ctx.finance().pending));
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1("De ", ctx.money(ctx.finance().charged), " en multas");
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.money(ctx.finance().collected));
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(ctx.money(ctx.finance().expenses));
      \u0275\u0275advance(6);
      \u0275\u0275classProp("kpi--danger", ctx.finance().balance < 0);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(ctx.money(ctx.finance().balance));
      \u0275\u0275advance(7);
      \u0275\u0275property("disabled", !ctx.finesAllowed());
      \u0275\u0275advance();
      \u0275\u0275property("size", 15);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.store.fineCharges().length === 0 ? 53 : 54);
      \u0275\u0275advance(7);
      \u0275\u0275conditional(ctx.store.fineRules().length === 0 ? 60 : 61);
      \u0275\u0275advance(6);
      \u0275\u0275conditional(ctx.movements().length === 0 ? 66 : 67);
      \u0275\u0275advance(6);
      \u0275\u0275conditional(ctx.store.teamExpenses().length === 0 ? 72 : 73);
      \u0275\u0275advance(2);
      \u0275\u0275property("open", ctx.fineOpen())("title", ctx.fineEditingId() ? "Editar multa" : "Nueva multa");
      \u0275\u0275advance(5);
      \u0275\u0275property("value", ctx.finePlayerId());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.store.activePlayers().length === 0 ? 80 : -1);
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.store.activePlayers());
      \u0275\u0275advance(5);
      \u0275\u0275property("value", ctx.fineRuleId());
      \u0275\u0275advance(3);
      \u0275\u0275repeater(ctx.store.fineRules());
      \u0275\u0275advance(5);
      \u0275\u0275property("value", ctx.fineReason());
      \u0275\u0275advance(5);
      \u0275\u0275property("value", ctx.fineAmount());
      \u0275\u0275advance(4);
      \u0275\u0275property("value", ctx.fineDate());
      \u0275\u0275advance(4);
      \u0275\u0275property("value", ctx.fineNote());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.fineError() ? 108 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275property("size", 17);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.fineEditingId() ? "Guardar cambios" : "A\xF1adir multa", " ");
      \u0275\u0275advance();
      \u0275\u0275property("open", ctx.ruleOpen())("title", ctx.ruleEditingId() ? "Editar sanci\xF3n" : "Nueva sanci\xF3n");
      \u0275\u0275advance(5);
      \u0275\u0275property("value", ctx.ruleName());
      \u0275\u0275advance(4);
      \u0275\u0275property("value", ctx.ruleAmount());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.ruleError() ? 125 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1(" ", ctx.ruleEditingId() ? "Guardar sanci\xF3n" : "A\xF1adir sanci\xF3n", " ");
      \u0275\u0275advance();
      \u0275\u0275property("open", ctx.paymentOpen());
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_37_0 = ctx.paymentCharge()) ? 132 : -1, tmp_37_0);
      \u0275\u0275advance();
      \u0275\u0275property("open", ctx.expenseOpen())("title", ctx.expenseEditingId() ? "Editar gasto" : "Nuevo gasto");
      \u0275\u0275advance(5);
      \u0275\u0275property("value", ctx.expenseConcept());
      \u0275\u0275advance(5);
      \u0275\u0275property("value", ctx.expenseCategory());
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.expenseCategories);
      \u0275\u0275advance(5);
      \u0275\u0275property("value", ctx.expenseAmount());
      \u0275\u0275advance(4);
      \u0275\u0275property("value", ctx.expenseDate());
      \u0275\u0275advance(4);
      \u0275\u0275property("value", ctx.expenseNote());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.expenseError() ? 158 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275property("size", 17);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.expenseEditingId() ? "Guardar gasto" : "A\xF1adir gasto", " ");
      \u0275\u0275advance();
      \u0275\u0275property("open", !!ctx.deleteState())("title", ctx.deleteState()?.title ?? "");
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.deleteState()?.message);
      \u0275\u0275advance(5);
      \u0275\u0275property("size", 17);
    }
  }, dependencies: [IconComponent, SheetComponent], styles: ["\n.finance-kpis[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: var(--%NS%space-3);\n}\n.kpi[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  padding: var(--%NS%space-4);\n}\n.kpi[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 30px;\n  font-weight: 800;\n  line-height: 1;\n}\n.kpi[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--%NS%muted);\n  font-size: 11px;\n}\n.kpi--warning[_ngcontent-%COMP%] {\n  color: var(--%NS%signal);\n}\n.kpi--success[_ngcontent-%COMP%] {\n  color: var(--%NS%brand);\n}\n.kpi--danger[_ngcontent-%COMP%] {\n  color: var(--%NS%danger);\n}\n.empty--compact[_ngcontent-%COMP%] {\n  padding: 28px 20px;\n}\n.fine-list[_ngcontent-%COMP%], \n.movement-list[_ngcontent-%COMP%] {\n  overflow: hidden;\n}\n.fine-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--%NS%space-3);\n  padding: 12px 16px;\n  border-bottom: 1px solid var(--%NS%line);\n}\n.fine-row[_ngcontent-%COMP%]:last-child {\n  border-bottom: 0;\n}\n.fine-row__main[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n  flex: 1;\n}\n.fine-row__main[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: var(--%NS%fs-sm);\n  font-weight: 700;\n}\n.fine-row__main[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--%NS%muted);\n  font-size: var(--%NS%fs-xs);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.fine-row__amount[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 2px;\n  flex: none;\n}\n.fine-row__amount[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: var(--%NS%fs-sm);\n  font-weight: 700;\n}\n.fine-row__amount[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--%NS%muted);\n  font-size: 10px;\n}\n.fine-row__actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n  flex: none;\n}\n.fine-row__delete[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%danger);\n  background: var(--%NS%danger-tint);\n}\n.fine-status[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  min-height: 24px;\n  padding: 0 9px;\n  border-radius: var(--%NS%radius-pill);\n  font-size: 10px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.03em;\n  flex: none;\n}\n.fine-status--pending[_ngcontent-%COMP%] {\n  background: var(--%NS%signal-tint);\n  color: var(--%NS%signal);\n}\n.fine-status--partial[_ngcontent-%COMP%] {\n  background: var(--%NS%warn-tint);\n  color: var(--%NS%warn);\n}\n.fine-status--paid[_ngcontent-%COMP%] {\n  background: var(--%NS%brand-tint);\n  color: var(--%NS%brand);\n}\n.fine-status--cancelled[_ngcontent-%COMP%] {\n  background: var(--%NS%surface-2);\n  color: var(--%NS%muted);\n}\n.finance-columns[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: var(--%NS%space-4);\n}\n.rule-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.rule-chip[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  min-height: 46px;\n  padding: 0 6px 0 14px;\n}\n.rule-chip[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  flex: 1;\n  font-size: var(--%NS%fs-xs);\n  font-weight: 600;\n}\n.rule-chip[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: var(--%NS%fs-xs);\n  font-weight: 700;\n}\n.muted-card[_ngcontent-%COMP%] {\n  padding: 16px;\n  border: 1px dashed var(--%NS%line-strong);\n  border-radius: var(--%NS%radius-md);\n  background: rgba(255, 255, 255, 0.55);\n  color: var(--%NS%text-2);\n  font-size: var(--%NS%fs-xs);\n}\n.movement-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 10px 14px;\n  border-bottom: 1px solid var(--%NS%line);\n}\n.movement-row[_ngcontent-%COMP%]:last-child {\n  border-bottom: 0;\n}\n.movement-row__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 28px;\n  height: 28px;\n  flex: none;\n  border-radius: 8px;\n  background: var(--%NS%brand-tint);\n  color: var(--%NS%brand);\n}\n.movement-row__icon--out[_ngcontent-%COMP%] {\n  background: var(--%NS%surface-2);\n  color: var(--%NS%text-2);\n}\n.movement-row__main[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  min-width: 0;\n  flex: 1;\n}\n.movement-row__main[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: var(--%NS%fs-xs);\n  font-weight: 600;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.movement-row__main[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--%NS%muted);\n  font-size: 10px;\n}\n.movement-row__amount--in[_ngcontent-%COMP%] {\n  color: var(--%NS%brand);\n}\n.movement-row__amount--out[_ngcontent-%COMP%] {\n  color: var(--%NS%text-2);\n}\n.finance-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--%NS%space-4);\n}\n.finance-form__row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: var(--%NS%space-3);\n}\n.payment-summary[_ngcontent-%COMP%] {\n  padding: 12px 14px;\n  border: 1px solid var(--%NS%line);\n  border-radius: var(--%NS%radius-sm);\n  background: var(--%NS%paper);\n  color: var(--%NS%text-2);\n  font-size: var(--%NS%fs-xs);\n  line-height: 1.55;\n}\n.payment-summary[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--%NS%text);\n}\n.sheet-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--%NS%space-2);\n}\n.confirm-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--%NS%space-4);\n  color: var(--%NS%text-2);\n  line-height: 1.55;\n}\n@media (max-width: 820px) {\n  .finance-kpis[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .finance-columns[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .fine-row[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n    padding: 12px;\n  }\n  .fine-row__main[_ngcontent-%COMP%] {\n    flex-basis: calc(100% - 90px);\n  }\n  .fine-row__actions[_ngcontent-%COMP%] {\n    margin-left: auto;\n  }\n  .fine-row__actions[_ngcontent-%COMP%]   .btn--icon[_ngcontent-%COMP%] {\n    width: 40px;\n    min-height: 40px;\n  }\n  .rule-chip[_ngcontent-%COMP%]   .btn--icon[_ngcontent-%COMP%] {\n    width: 40px;\n    min-height: 40px;\n  }\n  .finance-form__row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .sheet-actions[_ngcontent-%COMP%] {\n    flex-direction: column-reverse;\n  }\n  .sheet-actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EconomiaComponent, [{
    type: Component,
    args: [{ selector: "tl-economia", standalone: true, imports: [IconComponent, SheetComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="page">
  <header class="page-head">
    <div class="page-head__main">
      <p class="eyebrow">Equipo</p>
      <h1 class="page-head__title">Econom\xEDa</h1>
      <p class="page-sub">Multas, cobros y gastos del equipo en un solo lugar.</p>
    </div>
    <div class="page-head__actions">
      <button type="button" class="btn btn--outline" (click)="openExpense()">
        <tl-icon name="plus" [size]="17" />
        A\xF1adir gasto
      </button>
      <button
        type="button"
        class="btn btn--primary"
        [disabled]="!finesAllowed()"
        (click)="openFine()"
      >
        <tl-icon name="plus" [size]="18" />
        Nueva multa
      </button>
    </div>
  </header>

  @if (!finesAllowed()) {
    <p class="muted-card" role="note">
      Las multas est\xE1n desactivadas en categor\xEDas base por protecci\xF3n de menores. Puedes seguir
      registrando gastos del equipo y consultar conceptos ya existentes.
    </p>
  }

  <section class="finance-kpis" aria-label="Resumen econ\xF3mico">
    <div class="kpi card">
      <p class="eyebrow">Pendiente de cobro</p>
      <strong class="tabular kpi--warning">{{ money(finance().pending) }}</strong>
      <small>De {{ money(finance().charged) }} en multas</small>
    </div>
    <div class="kpi card">
      <p class="eyebrow">Cobrado</p>
      <strong class="tabular kpi--success">{{ money(finance().collected) }}</strong>
      <small>Pagos registrados</small>
    </div>
    <div class="kpi card">
      <p class="eyebrow">Gastos</p>
      <strong class="tabular">{{ money(finance().expenses) }}</strong>
      <small>Material y otros</small>
    </div>
    <div class="kpi card">
      <p class="eyebrow">Saldo</p>
      <strong class="tabular" [class.kpi--danger]="finance().balance < 0">{{
        money(finance().balance)
      }}</strong>
      <small>Cobrado menos gastos</small>
    </div>
  </section>

  <section>
    <div class="section-head">
      <h2 class="section-head__title">Multas</h2>
      <button
        type="button"
        class="btn btn--ghost btn--sm"
        [disabled]="!finesAllowed()"
        (click)="openRule()"
      >
        <tl-icon name="plus" [size]="15" />
        Nueva sanci\xF3n
      </button>
    </div>

    @if (store.fineCharges().length === 0) {
      <div class="empty empty--compact">
        <div class="empty__icon"><tl-icon name="save" [size]="22" /></div>
        <h2 class="empty__title">Sin multas registradas</h2>
        <p class="empty__text">
          Crea tu cat\xE1logo de sanciones y pon multas a los jugadores. Registra pagos totales o
          parciales y controla lo que queda pendiente.
        </p>
        @if (finesAllowed()) {
          <button type="button" class="btn btn--primary" (click)="openFine()">
            Poner primera multa
          </button>
        }
      </div>
    } @else {
      <div class="fine-list card">
        @for (charge of store.fineCharges(); track charge.id) {
          <article class="fine-row">
            <div class="fine-row__main">
              <strong>{{ playerName(charge.playerId) }}</strong>
              <span
                >{{ charge.reason }} \xB7 {{ charge.date }}
                @if (charge.note) {
                  \xB7 {{ charge.note }}
                }
              </span>
            </div>
            <span [class]="'fine-status ' + statusClass(charge)">{{ statusOf(charge) }}</span>
            <div class="fine-row__amount tabular">
              <strong>{{ money(charge.amountCents) }}</strong>
              @if (pendingOf(charge) > 0 && paidOf(charge) > 0) {
                <small>Pendiente {{ money(pendingOf(charge)) }}</small>
              }
            </div>
            <div class="fine-row__actions">
              @if (!charge.cancelled && pendingOf(charge) > 0) {
                <button
                  type="button"
                  class="btn btn--outline btn--sm"
                  (click)="openPayment(charge)"
                >
                  Cobrar
                </button>
              }
              <button
                type="button"
                class="btn btn--ghost btn--icon btn--sm"
                (click)="openFine(charge)"
                [attr.aria-label]="'Editar multa de ' + playerName(charge.playerId)"
              >
                <tl-icon name="edit" [size]="16" />
              </button>
              <button
                type="button"
                class="btn btn--ghost btn--icon btn--sm fine-row__delete"
                (click)="askDeleteCharge(charge)"
                [attr.aria-label]="'Eliminar multa de ' + playerName(charge.playerId)"
              >
                <tl-icon name="trash" [size]="16" />
              </button>
            </div>
          </article>
        }
      </div>
    }
  </section>

  <div class="finance-columns">
    <section>
      <div class="section-head">
        <h2 class="section-head__title">Sanciones</h2>
      </div>
      @if (store.fineRules().length === 0) {
        <p class="muted-card">
          A\xFAn no hay sanciones en el cat\xE1logo. Crea una para agilizar las multas.
        </p>
      } @else {
        <div class="rule-list">
          @for (rule of store.fineRules(); track rule.id) {
            <div class="rule-chip card">
              <span>{{ rule.name }}</span>
              <strong class="tabular">{{ money(rule.amountCents) }}</strong>
              <button
                type="button"
                class="btn btn--ghost btn--icon btn--sm"
                (click)="openRule(rule)"
                [attr.aria-label]="'Editar sanci\xF3n ' + rule.name"
              >
                <tl-icon name="edit" [size]="15" />
              </button>
              <button
                type="button"
                class="btn btn--ghost btn--icon btn--sm fine-row__delete"
                (click)="askDeleteRule(rule)"
                [attr.aria-label]="'Eliminar sanci\xF3n ' + rule.name"
              >
                <tl-icon name="trash" [size]="15" />
              </button>
            </div>
          }
        </div>
      }
    </section>

    <section>
      <div class="section-head">
        <h2 class="section-head__title">\xDAltimos movimientos</h2>
      </div>
      @if (movements().length === 0) {
        <p class="muted-card">Los pagos y gastos aparecer\xE1n aqu\xED.</p>
      } @else {
        <div class="movement-list card">
          @for (movement of movements(); track movement.id) {
            <div class="movement-row">
              <span
                class="movement-row__icon"
                [class.movement-row__icon--out]="movement.kind === 'out'"
              >
                <tl-icon [name]="movement.kind === 'in' ? 'check' : 'save'" [size]="15" />
              </span>
              <div class="movement-row__main">
                <strong>{{ movement.label }}</strong>
                <span>{{ movement.date }}</span>
              </div>
              <strong
                class="tabular"
                [class.movement-row__amount--in]="movement.kind === 'in'"
                [class.movement-row__amount--out]="movement.kind === 'out'"
              >
                {{ movement.kind === 'in' ? '+' : '\u2212' }} {{ money(movement.amountCents) }}
              </strong>
            </div>
          }
        </div>
      }
    </section>
  </div>

  <section>
    <div class="section-head">
      <h2 class="section-head__title">Gastos</h2>
    </div>
    @if (store.teamExpenses().length === 0) {
      <p class="muted-card">
        Sin gastos registrados. A\xF1ade material, arbitrajes, inscripciones o viajes.
      </p>
    } @else {
      <div class="fine-list card">
        @for (expense of store.teamExpenses(); track expense.id) {
          <article class="fine-row">
            <div class="fine-row__main">
              <strong>{{ expense.concept }}</strong>
              <span
                >{{ expense.category }} \xB7 {{ expense.date }}
                @if (expense.note) {
                  \xB7 {{ expense.note }}
                }
              </span>
            </div>
            <div class="fine-row__amount tabular">
              <strong>{{ money(expense.amountCents) }}</strong>
            </div>
            <div class="fine-row__actions">
              <button
                type="button"
                class="btn btn--ghost btn--icon btn--sm"
                (click)="openExpense(expense)"
                [attr.aria-label]="'Editar gasto ' + expense.concept"
              >
                <tl-icon name="edit" [size]="16" />
              </button>
              <button
                type="button"
                class="btn btn--ghost btn--icon btn--sm fine-row__delete"
                (click)="askDeleteExpense(expense)"
                [attr.aria-label]="'Eliminar gasto ' + expense.concept"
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
  [open]="fineOpen()"
  [title]="fineEditingId() ? 'Editar multa' : 'Nueva multa'"
  eyebrow="Multas del equipo"
  (closed)="fineOpen.set(false)"
>
  <form class="finance-form" (submit)="saveFine($event)" novalidate>
    <div class="field">
      <label class="field__label" for="fine-player">Jugador *</label>
      <select
        id="fine-player"
        class="select"
        [value]="finePlayerId()"
        (change)="finePlayerId.set($any($event.target).value)"
      >
        @if (store.activePlayers().length === 0) {
          <option value="">Sin jugadores en plantilla</option>
        }
        @for (player of store.activePlayers(); track player.id) {
          <option [value]="player.id">
            {{ player.number ? player.number + ' \xB7 ' : '' }}{{ player.name }}
          </option>
        }
      </select>
    </div>
    <div class="field">
      <label class="field__label" for="fine-rule">Sanci\xF3n del cat\xE1logo</label>
      <select id="fine-rule" class="select" [value]="fineRuleId()" (change)="onFineRule($event)">
        <option value="">Sin plantilla</option>
        @for (rule of store.fineRules(); track rule.id) {
          <option [value]="rule.id">{{ rule.name }} \xB7 {{ money(rule.amountCents) }}</option>
        }
      </select>
    </div>
    <div class="field">
      <label class="field__label" for="fine-reason">Motivo *</label>
      <input
        id="fine-reason"
        class="input"
        placeholder="Retraso, tarjeta, material\u2026"
        [value]="fineReason()"
        (input)="fineReason.set($any($event.target).value)"
      />
    </div>
    <div class="finance-form__row">
      <div class="field">
        <label class="field__label" for="fine-amount">Importe (\u20AC) *</label>
        <input
          id="fine-amount"
          class="input tabular"
          inputmode="decimal"
          placeholder="5,00"
          [value]="fineAmount()"
          (input)="fineAmount.set($any($event.target).value)"
        />
      </div>
      <div class="field">
        <label class="field__label" for="fine-date">Fecha</label>
        <input
          id="fine-date"
          class="input"
          type="date"
          [value]="fineDate()"
          (input)="fineDate.set($any($event.target).value)"
        />
      </div>
    </div>
    <div class="field">
      <label class="field__label" for="fine-note">Nota</label>
      <input
        id="fine-note"
        class="input"
        placeholder="Opcional"
        [value]="fineNote()"
        (input)="fineNote.set($any($event.target).value)"
      />
    </div>
    @if (fineError()) {
      <p class="field__error" role="alert">{{ fineError() }}</p>
    }
    <div class="sheet-actions">
      <button type="button" class="btn btn--outline" (click)="fineOpen.set(false)">Cancelar</button>
      <button type="submit" class="btn btn--primary">
        <tl-icon name="check" [size]="17" />
        {{ fineEditingId() ? 'Guardar cambios' : 'A\xF1adir multa' }}
      </button>
    </div>
  </form>
</tl-sheet>

<tl-sheet
  [open]="ruleOpen()"
  [title]="ruleEditingId() ? 'Editar sanci\xF3n' : 'Nueva sanci\xF3n'"
  eyebrow="Cat\xE1logo de multas"
  (closed)="ruleOpen.set(false)"
>
  <form class="finance-form" (submit)="saveRule($event)" novalidate>
    <div class="field">
      <label class="field__label" for="rule-name">Nombre *</label>
      <input
        id="rule-name"
        class="input"
        placeholder="Retraso a entrenamiento"
        [value]="ruleName()"
        (input)="ruleName.set($any($event.target).value)"
      />
    </div>
    <div class="field">
      <label class="field__label" for="rule-amount">Importe (\u20AC) *</label>
      <input
        id="rule-amount"
        class="input tabular"
        inputmode="decimal"
        placeholder="5,00"
        [value]="ruleAmount()"
        (input)="ruleAmount.set($any($event.target).value)"
      />
    </div>
    @if (ruleError()) {
      <p class="field__error" role="alert">{{ ruleError() }}</p>
    }
    <div class="sheet-actions">
      <button type="button" class="btn btn--outline" (click)="ruleOpen.set(false)">Cancelar</button>
      <button type="submit" class="btn btn--primary">
        {{ ruleEditingId() ? 'Guardar sanci\xF3n' : 'A\xF1adir sanci\xF3n' }}
      </button>
    </div>
  </form>
</tl-sheet>

<tl-sheet
  [open]="paymentOpen()"
  title="Registrar pago"
  eyebrow="Cobro de multa"
  (closed)="paymentOpen.set(false)"
>
  @if (paymentCharge(); as charge) {
    <form class="finance-form" (submit)="savePayment($event)" novalidate>
      <p class="payment-summary">
        <strong>{{ playerName(charge.playerId) }}</strong> \xB7 {{ charge.reason }}<br />
        Total {{ money(charge.amountCents) }} \xB7 Pendiente
        <strong>{{ money(pendingOf(charge)) }}</strong>
      </p>
      <div class="finance-form__row">
        <div class="field">
          <label class="field__label" for="payment-amount">Importe a cobrar (\u20AC) *</label>
          <input
            id="payment-amount"
            class="input tabular"
            inputmode="decimal"
            [value]="paymentAmount()"
            (input)="paymentAmount.set($any($event.target).value)"
          />
        </div>
        <div class="field">
          <label class="field__label" for="payment-method">M\xE9todo</label>
          <select
            id="payment-method"
            class="select"
            [value]="paymentMethod()"
            (change)="paymentMethod.set($any($event.target).value)"
          >
            @for (method of paymentMethods; track method) {
              <option [value]="method" [selected]="method === paymentMethod()">{{ method }}</option>
            }
          </select>
        </div>
      </div>
      <div class="field">
        <label class="field__label" for="payment-date">Fecha</label>
        <input
          id="payment-date"
          class="input"
          type="date"
          [value]="paymentDate()"
          (input)="paymentDate.set($any($event.target).value)"
        />
      </div>
      <div class="field">
        <label class="field__label" for="payment-note">Nota</label>
        <input
          id="payment-note"
          class="input"
          placeholder="Opcional"
          [value]="paymentNote()"
          (input)="paymentNote.set($any($event.target).value)"
        />
      </div>
      @if (paymentError()) {
        <p class="field__error" role="alert">{{ paymentError() }}</p>
      }
      <div class="sheet-actions">
        <button type="button" class="btn btn--outline" (click)="paymentOpen.set(false)">
          Cancelar
        </button>
        <button type="submit" class="btn btn--primary">
          <tl-icon name="check" [size]="17" />
          Registrar pago
        </button>
      </div>
    </form>
  }
</tl-sheet>

<tl-sheet
  [open]="expenseOpen()"
  [title]="expenseEditingId() ? 'Editar gasto' : 'Nuevo gasto'"
  eyebrow="Gastos del equipo"
  (closed)="expenseOpen.set(false)"
>
  <form class="finance-form" (submit)="saveExpense($event)" novalidate>
    <div class="field">
      <label class="field__label" for="expense-concept">Concepto *</label>
      <input
        id="expense-concept"
        class="input"
        placeholder="Balones, arbitraje, inscripci\xF3n\u2026"
        [value]="expenseConcept()"
        (input)="expenseConcept.set($any($event.target).value)"
      />
    </div>
    <div class="finance-form__row">
      <div class="field">
        <label class="field__label" for="expense-category">Categor\xEDa</label>
        <select
          id="expense-category"
          class="select"
          [value]="expenseCategory()"
          (change)="expenseCategory.set($any($event.target).value)"
        >
          @for (category of expenseCategories; track category) {
            <option [value]="category" [selected]="category === expenseCategory()">
              {{ category }}
            </option>
          }
        </select>
      </div>
      <div class="field">
        <label class="field__label" for="expense-amount">Importe (\u20AC) *</label>
        <input
          id="expense-amount"
          class="input tabular"
          inputmode="decimal"
          placeholder="25,00"
          [value]="expenseAmount()"
          (input)="expenseAmount.set($any($event.target).value)"
        />
      </div>
    </div>
    <div class="field">
      <label class="field__label" for="expense-date">Fecha</label>
      <input
        id="expense-date"
        class="input"
        type="date"
        [value]="expenseDate()"
        (input)="expenseDate.set($any($event.target).value)"
      />
    </div>
    <div class="field">
      <label class="field__label" for="expense-note">Nota</label>
      <input
        id="expense-note"
        class="input"
        placeholder="Opcional"
        [value]="expenseNote()"
        (input)="expenseNote.set($any($event.target).value)"
      />
    </div>
    @if (expenseError()) {
      <p class="field__error" role="alert">{{ expenseError() }}</p>
    }
    <div class="sheet-actions">
      <button type="button" class="btn btn--outline" (click)="expenseOpen.set(false)">
        Cancelar
      </button>
      <button type="submit" class="btn btn--primary">
        <tl-icon name="check" [size]="17" />
        {{ expenseEditingId() ? 'Guardar gasto' : 'A\xF1adir gasto' }}
      </button>
    </div>
  </form>
</tl-sheet>

<tl-sheet
  [open]="!!deleteState()"
  [title]="deleteState()?.title ?? ''"
  eyebrow="Esta acci\xF3n no se puede deshacer"
  (closed)="deleteState.set(null)"
>
  <div class="confirm-body">
    <p>{{ deleteState()?.message }}</p>
    <div class="sheet-actions">
      <button type="button" class="btn btn--outline" (click)="deleteState.set(null)">
        Cancelar
      </button>
      <button type="button" class="btn btn--danger-solid" (click)="confirmDelete()">
        <tl-icon name="trash" [size]="17" />
        Eliminar
      </button>
    </div>
  </div>
</tl-sheet>
`, styles: ["/* projects/trainlab/src/app/features/economia/economia.component.scss */\n.finance-kpis {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.kpi {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  padding: var(--space-4);\n}\n.kpi strong {\n  font-family: var(--font-display);\n  font-size: 30px;\n  font-weight: 800;\n  line-height: 1;\n}\n.kpi small {\n  color: var(--muted);\n  font-size: 11px;\n}\n.kpi--warning {\n  color: var(--signal);\n}\n.kpi--success {\n  color: var(--brand);\n}\n.kpi--danger {\n  color: var(--danger);\n}\n.empty--compact {\n  padding: 28px 20px;\n}\n.fine-list,\n.movement-list {\n  overflow: hidden;\n}\n.fine-row {\n  display: flex;\n  align-items: center;\n  gap: var(--space-3);\n  padding: 12px 16px;\n  border-bottom: 1px solid var(--line);\n}\n.fine-row:last-child {\n  border-bottom: 0;\n}\n.fine-row__main {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n  flex: 1;\n}\n.fine-row__main strong {\n  font-size: var(--fs-sm);\n  font-weight: 700;\n}\n.fine-row__main span {\n  color: var(--muted);\n  font-size: var(--fs-xs);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.fine-row__amount {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 2px;\n  flex: none;\n}\n.fine-row__amount strong {\n  font-size: var(--fs-sm);\n  font-weight: 700;\n}\n.fine-row__amount small {\n  color: var(--muted);\n  font-size: 10px;\n}\n.fine-row__actions {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n  flex: none;\n}\n.fine-row__delete:hover {\n  color: var(--danger);\n  background: var(--danger-tint);\n}\n.fine-status {\n  display: inline-flex;\n  align-items: center;\n  min-height: 24px;\n  padding: 0 9px;\n  border-radius: var(--radius-pill);\n  font-size: 10px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.03em;\n  flex: none;\n}\n.fine-status--pending {\n  background: var(--signal-tint);\n  color: var(--signal);\n}\n.fine-status--partial {\n  background: var(--warn-tint);\n  color: var(--warn);\n}\n.fine-status--paid {\n  background: var(--brand-tint);\n  color: var(--brand);\n}\n.fine-status--cancelled {\n  background: var(--surface-2);\n  color: var(--muted);\n}\n.finance-columns {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: var(--space-4);\n}\n.rule-list {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.rule-chip {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  min-height: 46px;\n  padding: 0 6px 0 14px;\n}\n.rule-chip span {\n  flex: 1;\n  font-size: var(--fs-xs);\n  font-weight: 600;\n}\n.rule-chip strong {\n  font-size: var(--fs-xs);\n  font-weight: 700;\n}\n.muted-card {\n  padding: 16px;\n  border: 1px dashed var(--line-strong);\n  border-radius: var(--radius-md);\n  background: rgba(255, 255, 255, 0.55);\n  color: var(--text-2);\n  font-size: var(--fs-xs);\n}\n.movement-row {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 10px 14px;\n  border-bottom: 1px solid var(--line);\n}\n.movement-row:last-child {\n  border-bottom: 0;\n}\n.movement-row__icon {\n  display: grid;\n  place-items: center;\n  width: 28px;\n  height: 28px;\n  flex: none;\n  border-radius: 8px;\n  background: var(--brand-tint);\n  color: var(--brand);\n}\n.movement-row__icon--out {\n  background: var(--surface-2);\n  color: var(--text-2);\n}\n.movement-row__main {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  min-width: 0;\n  flex: 1;\n}\n.movement-row__main strong {\n  font-size: var(--fs-xs);\n  font-weight: 600;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.movement-row__main span {\n  color: var(--muted);\n  font-size: 10px;\n}\n.movement-row__amount--in {\n  color: var(--brand);\n}\n.movement-row__amount--out {\n  color: var(--text-2);\n}\n.finance-form {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.finance-form__row {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: var(--space-3);\n}\n.payment-summary {\n  padding: 12px 14px;\n  border: 1px solid var(--line);\n  border-radius: var(--radius-sm);\n  background: var(--paper);\n  color: var(--text-2);\n  font-size: var(--fs-xs);\n  line-height: 1.55;\n}\n.payment-summary strong {\n  color: var(--text);\n}\n.sheet-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n.confirm-body {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  color: var(--text-2);\n  line-height: 1.55;\n}\n@media (max-width: 820px) {\n  .finance-kpis {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .finance-columns {\n    grid-template-columns: 1fr;\n  }\n  .fine-row {\n    flex-wrap: wrap;\n    padding: 12px;\n  }\n  .fine-row__main {\n    flex-basis: calc(100% - 90px);\n  }\n  .fine-row__actions {\n    margin-left: auto;\n  }\n  .fine-row__actions .btn--icon {\n    width: 40px;\n    min-height: 40px;\n  }\n  .rule-chip .btn--icon {\n    width: 40px;\n    min-height: 40px;\n  }\n  .finance-form__row {\n    grid-template-columns: 1fr;\n  }\n  .sheet-actions {\n    flex-direction: column-reverse;\n  }\n  .sheet-actions .btn {\n    width: 100%;\n  }\n}\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EconomiaComponent, { className: "EconomiaComponent", filePath: "projects/trainlab/src/app/features/economia/economia.component.ts", lineNumber: 33 });
})();
export {
  EconomiaComponent
};

import {
  formatSessionDate
} from "./chunk-JUYOA4FZ.js";
import {
  SheetComponent,
  ToastService
} from "./chunk-2HH6LCVI.js";
import {
  WorkspaceStorage,
  WorkspaceStore,
  newId,
  todayIso
} from "./chunk-NYFR6DZG.js";
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  IconComponent,
  ViewChild,
  __spreadProps,
  __spreadValues,
  computed,
  inject,
  setClassMetadata,
  signal,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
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
  ɵɵqueryAdvance,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵviewQuerySignal
} from "./chunk-3NWPBVNG.js";

// projects/trainlab/src/app/features/videos/videos.component.ts
var _c0 = ["videoPlayer"];
var _forTrack0 = ($index, $item) => $item.id;
function VideosComponent_Conditional_1_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const clip_r3 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" \xB7 ", ctx_r1.matchName(clip_r3.matchId), " ");
  }
}
function VideosComponent_Conditional_1_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 41);
    \u0275\u0275text(1, "Cargando v\xEDdeo\u2026");
    \u0275\u0275elementEnd();
  }
}
function VideosComponent_Conditional_1_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42);
    \u0275\u0275element(1, "tl-icon", 63);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("size", 20);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.selectedError());
  }
}
function VideosComponent_Conditional_1_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "video", 64, 0);
    \u0275\u0275listener("timeupdate", function VideosComponent_Conditional_1_Conditional_21_Template_video_timeupdate_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onTimeUpdate());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("src", ctx_r1.videoUrl());
  }
}
function VideosComponent_Conditional_1_For_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 58);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const category_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("value", category_r5)("selected", category_r5 === ctx_r1.markerCategory());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", category_r5, " ");
  }
}
function VideosComponent_Conditional_1_Conditional_52_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 65)(1, "button", 66);
    \u0275\u0275listener("click", function VideosComponent_Conditional_1_Conditional_52_For_2_Template_button_click_1_listener() {
      const marker_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.seekTo(marker_r7));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 67);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 68);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 69);
    \u0275\u0275listener("click", function VideosComponent_Conditional_1_Conditional_52_For_2_Template_button_click_7_listener() {
      const marker_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.removeMarker(marker_r7.id));
    });
    \u0275\u0275element(8, "tl-icon", 30);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const marker_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.timeLabel(marker_r7.timeSec), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(marker_r7.category);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(marker_r7.label);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", "Eliminar marcador " + marker_r7.label);
    \u0275\u0275advance();
    \u0275\u0275property("size", 16);
  }
}
function VideosComponent_Conditional_1_Conditional_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 62);
    \u0275\u0275repeaterCreate(1, VideosComponent_Conditional_1_Conditional_52_For_2_Template, 9, 5, "div", 65, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.markers());
  }
}
function VideosComponent_Conditional_1_Conditional_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section")(1, "div", 53)(2, "h2", 54);
    \u0275\u0275text(3, "Notas");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "p", 70);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const clip_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(clip_r3.notes);
  }
}
function VideosComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2)(1, "button", 31);
    \u0275\u0275listener("click", function VideosComponent_Conditional_1_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeClip());
    });
    \u0275\u0275element(2, "tl-icon", 32);
    \u0275\u0275text(3, " Volver a videos ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "header", 33)(5, "div", 34)(6, "p", 35);
    \u0275\u0275text(7, "An\xE1lisis de v\xEDdeo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "h1", 36);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 37);
    \u0275\u0275text(11);
    \u0275\u0275conditionalCreate(12, VideosComponent_Conditional_1_Conditional_12_Template, 1, 1);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 38)(15, "button", 39);
    \u0275\u0275listener("click", function VideosComponent_Conditional_1_Template_button_click_15_listener() {
      const clip_r3 = \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.askDelete(clip_r3));
    });
    \u0275\u0275element(16, "tl-icon", 30);
    \u0275\u0275text(17, " Eliminar ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "div", 40);
    \u0275\u0275conditionalCreate(19, VideosComponent_Conditional_1_Conditional_19_Template, 2, 0, "p", 41)(20, VideosComponent_Conditional_1_Conditional_20_Template, 4, 2, "div", 42)(21, VideosComponent_Conditional_1_Conditional_21_Template, 2, 1, "video", 43);
    \u0275\u0275elementStart(22, "div", 44)(23, "span", 45);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "label", 46);
    \u0275\u0275text(26, " Velocidad ");
    \u0275\u0275elementStart(27, "select", 47);
    \u0275\u0275listener("change", function VideosComponent_Conditional_1_Template_select_change_27_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setRate($event));
    });
    \u0275\u0275elementStart(28, "option", 48);
    \u0275\u0275text(29, "0,25\xD7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "option", 49);
    \u0275\u0275text(31, "0,5\xD7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "option", 50);
    \u0275\u0275text(33, "1\xD7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "option", 51);
    \u0275\u0275text(35, "1,5\xD7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "option", 52);
    \u0275\u0275text(37, "2\xD7");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(38, "section")(39, "div", 53)(40, "h2", 54);
    \u0275\u0275text(41, "Marcar jugada");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "span", 55);
    \u0275\u0275text(43);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "div", 56)(45, "select", 57);
    \u0275\u0275listener("change", function VideosComponent_Conditional_1_Template_select_change_45_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.markerCategory.set($event.target.value));
    });
    \u0275\u0275repeaterCreate(46, VideosComponent_Conditional_1_For_47_Template, 2, 3, "option", 58, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "input", 59);
    \u0275\u0275listener("input", function VideosComponent_Conditional_1_Template_input_input_48_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.markerLabel.set($event.target.value));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "button", 60);
    \u0275\u0275listener("click", function VideosComponent_Conditional_1_Template_button_click_49_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.addMarker());
    });
    \u0275\u0275element(50, "tl-icon", 61);
    \u0275\u0275text(51);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(52, VideosComponent_Conditional_1_Conditional_52_Template, 3, 0, "div", 62);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(53, VideosComponent_Conditional_1_Conditional_53_Template, 6, 1, "section");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const clip_r3 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 18);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(clip_r3.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.date(clip_r3.date).full, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.matchName(clip_r3.matchId) ? 12 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" \xB7 ", ctx_r1.durationLabel(clip_r3.durationSec), " \xB7 ", ctx_r1.sizeLabel(clip_r3.sizeBytes), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("size", 16);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.loadingVideo() ? 19 : ctx_r1.selectedError() ? 20 : ctx_r1.videoUrl() ? 21 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.timeLabel(ctx_r1.currentTime()));
    \u0275\u0275advance(3);
    \u0275\u0275property("value", ctx_r1.playbackRate());
    \u0275\u0275advance(16);
    \u0275\u0275textInterpolate1("", ctx_r1.markers().length, " marcadores");
    \u0275\u0275advance(2);
    \u0275\u0275property("value", ctx_r1.markerCategory());
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.markerCategories);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", ctx_r1.markerLabel());
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 17);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Marcar en ", ctx_r1.timeLabel(ctx_r1.currentTime()), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.markers().length > 0 ? 52 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(clip_r3.notes ? 53 : -1);
  }
}
function VideosComponent_Conditional_2_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 71)(1, "div", 73);
    \u0275\u0275element(2, "tl-icon", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 74);
    \u0275\u0275text(4, "A\xFAn no hay v\xEDdeos");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 75);
    \u0275\u0275text(6, " Sube un clip de un partido o entrenamiento para revisar jugadas, marcar momentos clave y compartirlos con el equipo t\xE9cnico. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 60);
    \u0275\u0275listener("click", function VideosComponent_Conditional_2_Conditional_12_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openUpload());
    });
    \u0275\u0275element(8, "tl-icon", 9);
    \u0275\u0275text(9, " Subir primer v\xEDdeo ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275property("size", 24);
    \u0275\u0275advance(6);
    \u0275\u0275property("size", 18);
  }
}
function VideosComponent_Conditional_2_Conditional_13_For_2_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const clip_r11 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", clip_r11.markers?.length, " marcadores");
  }
}
function VideosComponent_Conditional_2_Conditional_13_For_2_For_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 67);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tag_r12 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(tag_r12);
  }
}
function VideosComponent_Conditional_2_Conditional_13_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 76)(1, "button", 77);
    \u0275\u0275listener("click", function VideosComponent_Conditional_2_Conditional_13_For_2_Template_button_click_1_listener() {
      const clip_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openClip(clip_r11));
    });
    \u0275\u0275element(2, "tl-icon", 78);
    \u0275\u0275elementStart(3, "span", 79);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 80)(6, "strong");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 81)(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(13, VideosComponent_Conditional_2_Conditional_13_For_2_Conditional_13_Template, 2, 1, "span");
    \u0275\u0275repeaterCreate(14, VideosComponent_Conditional_2_Conditional_13_For_2_For_15_Template, 2, 1, "span", 67, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "button", 82);
    \u0275\u0275listener("click", function VideosComponent_Conditional_2_Conditional_13_For_2_Template_button_click_16_listener() {
      const clip_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.askDelete(clip_r11));
    });
    \u0275\u0275element(17, "tl-icon", 30);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const clip_r11 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", "Abrir " + clip_r11.title);
    \u0275\u0275advance();
    \u0275\u0275property("size", 26);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.durationLabel(clip_r11.durationSec));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(clip_r11.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3(" ", ctx_r1.date(clip_r11.date).day, " ", ctx_r1.date(clip_r11.date).month, " \xB7 ", clip_r11.matchId ? ctx_r1.matchName(clip_r11.matchId) : "Entrenamiento", " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.sizeLabel(clip_r11.sizeBytes));
    \u0275\u0275advance();
    \u0275\u0275conditional((clip_r11.markers?.length ?? 0) > 0 ? 13 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(clip_r11.tags.slice(0, 2));
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", "Eliminar v\xEDdeo " + clip_r11.title);
    \u0275\u0275advance();
    \u0275\u0275property("size", 16);
  }
}
function VideosComponent_Conditional_2_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 72);
    \u0275\u0275repeaterCreate(1, VideosComponent_Conditional_2_Conditional_13_For_2_Template, 18, 11, "article", 76, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.store.videos());
  }
}
function VideosComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "header", 33)(1, "div", 34)(2, "p", 35);
    \u0275\u0275text(3, "An\xE1lisis");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h1", 36);
    \u0275\u0275text(5, "Videos");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 37);
    \u0275\u0275text(7, " Sube clips de partidos o entrenamientos, m\xE1rcalos por jugadas y anal\xEDzalos con tu cuerpo t\xE9cnico. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 38)(9, "button", 60);
    \u0275\u0275listener("click", function VideosComponent_Conditional_2_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openUpload());
    });
    \u0275\u0275element(10, "tl-icon", 61);
    \u0275\u0275text(11, " Subir v\xEDdeo ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(12, VideosComponent_Conditional_2_Conditional_12_Template, 10, 2, "div", 71)(13, VideosComponent_Conditional_2_Conditional_13_Template, 3, 0, "div", 72);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(10);
    \u0275\u0275property("size", 18);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.store.videos().length === 0 ? 12 : 13);
  }
}
function VideosComponent_For_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const match_r13 = ctx.$implicit;
    \u0275\u0275property("value", match_r13.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", match_r13.date, " \xB7 vs ", match_r13.rival);
  }
}
function VideosComponent_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.uploadError());
  }
}
var MAX_VIDEO_BYTES = 150 * 1024 * 1024;
var VideosComponent = class _VideosComponent {
  store = inject(WorkspaceStore);
  storage = inject(WorkspaceStorage);
  toast = inject(ToastService);
  destroyRef = inject(DestroyRef);
  selectedId = signal(
    null,
    ...ngDevMode ? [{ debugName: "selectedId" }] : (
      /* istanbul ignore next */
      []
    )
  );
  videoUrl = signal(
    null,
    ...ngDevMode ? [{ debugName: "videoUrl" }] : (
      /* istanbul ignore next */
      []
    )
  );
  loadingVideo = signal(
    false,
    ...ngDevMode ? [{ debugName: "loadingVideo" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedError = signal(
    "",
    ...ngDevMode ? [{ debugName: "selectedError" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selected = computed(
    () => this.store.videos().find((clip) => clip.id === this.selectedId()) ?? null,
    ...ngDevMode ? [{ debugName: "selected" }] : (
      /* istanbul ignore next */
      []
    )
  );
  markers = computed(
    () => this.selected()?.markers ?? [],
    ...ngDevMode ? [{ debugName: "markers" }] : (
      /* istanbul ignore next */
      []
    )
  );
  currentTime = signal(
    0,
    ...ngDevMode ? [{ debugName: "currentTime" }] : (
      /* istanbul ignore next */
      []
    )
  );
  playbackRate = signal(
    1,
    ...ngDevMode ? [{ debugName: "playbackRate" }] : (
      /* istanbul ignore next */
      []
    )
  );
  markerCategory = signal(
    "Jugada",
    ...ngDevMode ? [{ debugName: "markerCategory" }] : (
      /* istanbul ignore next */
      []
    )
  );
  markerLabel = signal(
    "",
    ...ngDevMode ? [{ debugName: "markerLabel" }] : (
      /* istanbul ignore next */
      []
    )
  );
  markerCategories = ["Gol", "Presi\xF3n", "Transici\xF3n", "ABP", "Jugada", "Error"];
  uploadOpen = signal(
    false,
    ...ngDevMode ? [{ debugName: "uploadOpen" }] : (
      /* istanbul ignore next */
      []
    )
  );
  uploadTitle = signal(
    "",
    ...ngDevMode ? [{ debugName: "uploadTitle" }] : (
      /* istanbul ignore next */
      []
    )
  );
  uploadDate = signal(
    todayIso(),
    ...ngDevMode ? [{ debugName: "uploadDate" }] : (
      /* istanbul ignore next */
      []
    )
  );
  uploadMatchId = signal(
    "",
    ...ngDevMode ? [{ debugName: "uploadMatchId" }] : (
      /* istanbul ignore next */
      []
    )
  );
  uploadTags = signal(
    "",
    ...ngDevMode ? [{ debugName: "uploadTags" }] : (
      /* istanbul ignore next */
      []
    )
  );
  uploadNotes = signal(
    "",
    ...ngDevMode ? [{ debugName: "uploadNotes" }] : (
      /* istanbul ignore next */
      []
    )
  );
  uploadFileName = signal(
    "",
    ...ngDevMode ? [{ debugName: "uploadFileName" }] : (
      /* istanbul ignore next */
      []
    )
  );
  uploadFile = signal(
    null,
    ...ngDevMode ? [{ debugName: "uploadFile" }] : (
      /* istanbul ignore next */
      []
    )
  );
  uploadError = signal(
    "",
    ...ngDevMode ? [{ debugName: "uploadError" }] : (
      /* istanbul ignore next */
      []
    )
  );
  uploading = signal(
    false,
    ...ngDevMode ? [{ debugName: "uploading" }] : (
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
  videoRef = viewChild(
    "videoPlayer",
    ...ngDevMode ? [{ debugName: "videoRef" }] : (
      /* istanbul ignore next */
      []
    )
  );
  objectUrl = null;
  constructor() {
    this.destroyRef.onDestroy(() => this.releaseUrl());
  }
  date(iso) {
    return formatSessionDate(iso);
  }
  matchName(matchId) {
    if (!matchId)
      return "";
    const match = this.store.matches().find((m) => m.id === matchId);
    return match ? `vs ${match.rival}` : "";
  }
  durationLabel(seconds) {
    if (!seconds || !Number.isFinite(seconds))
      return "\u2014";
    const mins = Math.floor(seconds / 60);
    const secs = Math.round(seconds % 60);
    return `${mins}:${String(secs).padStart(2, "0")}`;
  }
  timeLabel(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    const tenths = Math.floor(seconds % 1 * 10);
    return `${mins}:${String(secs).padStart(2, "0")}.${tenths}`;
  }
  sizeLabel(bytes) {
    if (bytes >= 1024 * 1024)
      return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  async openClip(clip) {
    this.releaseUrl();
    this.selectedId.set(clip.id);
    this.selectedError.set("");
    this.loadingVideo.set(true);
    this.currentTime.set(0);
    const blob = await this.storage.loadVideoBlob(clip.id);
    this.loadingVideo.set(false);
    if (!blob) {
      this.selectedError.set("No se ha encontrado el archivo de v\xEDdeo en este dispositivo.");
      return;
    }
    const url = URL.createObjectURL(blob);
    this.objectUrl = url;
    this.videoUrl.set(url);
  }
  closeClip() {
    this.releaseUrl();
    this.selectedId.set(null);
  }
  releaseUrl() {
    if (this.objectUrl) {
      URL.revokeObjectURL(this.objectUrl);
      this.objectUrl = null;
    }
    this.videoUrl.set(null);
  }
  onTimeUpdate() {
    const video = this.videoRef()?.nativeElement;
    if (video)
      this.currentTime.set(video.currentTime);
  }
  setRate(event) {
    const rate = Number(event.target.value);
    this.playbackRate.set(rate);
    const video = this.videoRef()?.nativeElement;
    if (video)
      video.playbackRate = rate;
  }
  addMarker() {
    const clip = this.selected();
    if (!clip)
      return;
    const video = this.videoRef()?.nativeElement;
    const timeSec = Math.round((video?.currentTime ?? 0) * 10) / 10;
    const marker = {
      id: newId("marcador"),
      timeSec,
      category: this.markerCategory(),
      label: this.markerLabel().trim() || this.markerCategory()
    };
    const updated = __spreadProps(__spreadValues({}, clip), {
      markers: [...clip.markers ?? [], marker].sort((a, b) => a.timeSec - b.timeSec)
    });
    this.store.saveVideoClip(updated);
    this.markerLabel.set("");
    this.toast.show(`Marcador a\xF1adido en ${this.timeLabel(timeSec)}`, "success");
  }
  seekTo(marker) {
    const video = this.videoRef()?.nativeElement;
    if (!video)
      return;
    video.pause();
    video.currentTime = marker.timeSec;
    this.currentTime.set(marker.timeSec);
  }
  removeMarker(markerId) {
    const clip = this.selected();
    if (!clip)
      return;
    this.store.saveVideoClip(__spreadProps(__spreadValues({}, clip), {
      markers: (clip.markers ?? []).filter((marker) => marker.id !== markerId)
    }));
  }
  openUpload() {
    this.uploadTitle.set("");
    this.uploadDate.set(todayIso());
    this.uploadMatchId.set("");
    this.uploadTags.set("");
    this.uploadNotes.set("");
    this.uploadFileName.set("");
    this.uploadFile.set(null);
    this.uploadError.set("");
    this.uploading.set(false);
    this.uploadOpen.set(true);
  }
  onFile(event) {
    const input = event.target;
    const file = input.files?.[0] ?? null;
    this.uploadError.set("");
    if (!file) {
      this.uploadFile.set(null);
      this.uploadFileName.set("");
      return;
    }
    if (!file.type.startsWith("video/")) {
      this.uploadError.set("Selecciona un archivo de v\xEDdeo (MP4, WebM o MOV).");
      input.value = "";
      return;
    }
    if (file.size > MAX_VIDEO_BYTES) {
      this.uploadError.set("El v\xEDdeo supera el l\xEDmite de 150 MB de este dispositivo.");
      input.value = "";
      return;
    }
    this.uploadFile.set(file);
    this.uploadFileName.set(file.name);
    if (!this.uploadTitle().trim()) {
      this.uploadTitle.set(file.name.replace(/\.[^.]+$/, ""));
    }
  }
  async saveUpload(event) {
    event.preventDefault();
    if (this.uploading())
      return;
    this.uploadError.set("");
    const file = this.uploadFile();
    const title = this.uploadTitle().trim();
    if (!title) {
      this.uploadError.set("Escribe un t\xEDtulo para el v\xEDdeo.");
      return;
    }
    if (!file) {
      this.uploadError.set("Selecciona un archivo de v\xEDdeo.");
      return;
    }
    const id = newId("video");
    this.uploading.set(true);
    try {
      const durationSec = await this.readDuration(file);
      await this.storage.saveVideoBlob(id, file);
      const clip = {
        id,
        teamId: this.store.team()?.id ?? "",
        title,
        date: this.uploadDate() || todayIso(),
        matchId: this.uploadMatchId() || null,
        tags: this.uploadTags().split(",").map((tag) => tag.trim()).filter((tag) => tag.length > 0).slice(0, 8),
        notes: this.uploadNotes().trim(),
        durationSec,
        mimeType: file.type,
        sizeBytes: file.size,
        markers: [],
        analysis: { status: "none" },
        createdAt: (/* @__PURE__ */ new Date()).toISOString()
      };
      this.store.saveVideoClip(clip);
      this.uploading.set(false);
      this.uploadOpen.set(false);
      this.toast.show("V\xEDdeo a\xF1adido", "success");
    } catch {
      this.uploading.set(false);
      this.uploadError.set("No se pudo guardar el v\xEDdeo en este dispositivo. Int\xE9ntalo de nuevo.");
      this.toast.show("No se pudo guardar el v\xEDdeo", "error");
    }
  }
  readDuration(file) {
    return new Promise((resolve) => {
      const url = URL.createObjectURL(file);
      const video = document.createElement("video");
      let settled = false;
      const finish = (seconds) => {
        if (settled)
          return;
        settled = true;
        video.remove();
        URL.revokeObjectURL(url);
        resolve(Number.isFinite(seconds) && seconds > 0 ? Math.round(seconds * 10) / 10 : 0);
      };
      video.preload = "metadata";
      video.onloadedmetadata = () => finish(video.duration);
      video.onerror = () => finish(0);
      setTimeout(() => finish(0), 4e3);
      video.src = url;
    });
  }
  askDelete(clip) {
    this.deleteTarget.set(clip);
  }
  async confirmDelete() {
    const target = this.deleteTarget();
    if (!target)
      return;
    if (this.selectedId() === target.id)
      this.closeClip();
    this.store.deleteVideoClip(target.id);
    await this.storage.deleteVideoBlob(target.id);
    this.deleteTarget.set(null);
    this.toast.show("V\xEDdeo eliminado");
  }
  static \u0275fac = function VideosComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _VideosComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VideosComponent, selectors: [["tl-videos"]], viewQuery: function VideosComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx.videoRef, _c0, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance();
    }
  }, decls: 57, vars: 15, consts: [["videoPlayer", ""], [1, "page"], [1, "video-detail"], ["title", "Subir v\xEDdeo", "eyebrow", "Clip de partido o entrenamiento", 3, "closed", "open"], ["novalidate", "", 1, "upload-form", 3, "submit"], [1, "field"], ["for", "video-file", 1, "field__label"], [1, "file-drop"], ["id", "video-file", "type", "file", "accept", "video/*", 3, "change"], ["name", "video", 3, "size"], ["for", "video-title", 1, "field__label"], ["id", "video-title", "placeholder", "Presi\xF3n alta \xB7 primera parte", 1, "input", 3, "input", "value"], [1, "upload-form__row"], ["for", "video-date", 1, "field__label"], ["id", "video-date", "type", "date", 1, "input", 3, "input", "value"], ["for", "video-match", 1, "field__label"], ["id", "video-match", 1, "select", 3, "change", "value"], ["value", ""], [3, "value"], ["for", "video-tags", 1, "field__label"], ["id", "video-tags", "placeholder", "Presi\xF3n, primera parte, c\xF3rners\u2026", 1, "input", 3, "input", "value"], ["for", "video-notes", 1, "field__label"], ["id", "video-notes", "rows", "2", "placeholder", "Contexto del clip, objetivo del an\xE1lisis\u2026", 1, "textarea", 3, "input", "value"], ["role", "alert", 1, "field__error"], [1, "sheet-actions"], ["type", "button", 1, "btn", "btn--outline", 3, "click"], ["type", "submit", 1, "btn", "btn--primary", 3, "disabled"], ["title", "\xBFEliminar v\xEDdeo?", "eyebrow", "Esta acci\xF3n no se puede deshacer", 3, "closed", "open"], [1, "confirm-body"], ["type", "button", 1, "btn", "btn--danger-solid", 3, "click"], ["name", "trash", 3, "size"], ["type", "button", 1, "back-link", 3, "click"], ["name", "chevron-left", 3, "size"], [1, "page-head"], [1, "page-head__main"], [1, "eyebrow"], [1, "page-head__title"], [1, "page-sub"], [1, "page-head__actions"], ["type", "button", 1, "btn", "btn--outline", "btn--sm", 3, "click"], [1, "player-card", "card"], [1, "player-message"], [1, "player-message", "player-message--error"], ["controls", "", "playsinline", "", "preload", "metadata", 1, "player-video", 3, "src"], [1, "player-tools"], [1, "player-time", "tabular"], [1, "player-speed"], [1, "select", 3, "change", "value"], ["value", "0.25"], ["value", "0.5"], ["value", "1"], ["value", "1.5"], ["value", "2"], [1, "section-head"], [1, "section-head__title"], [1, "blocks__count", "tabular"], [1, "marker-form", "card"], ["aria-label", "Tipo de jugada", 1, "select", 3, "change", "value"], [3, "value", "selected"], ["placeholder", "Etiqueta (opcional): presi\xF3n alta, gol de banda\u2026", 1, "input", 3, "input", "value"], ["type", "button", 1, "btn", "btn--primary", 3, "click"], ["name", "plus", 3, "size"], [1, "marker-list", "card"], ["name", "close", 3, "size"], ["controls", "", "playsinline", "", "preload", "metadata", 1, "player-video", 3, "timeupdate", "src"], [1, "marker-row"], ["type", "button", 1, "marker-row__seek", "tabular", 3, "click"], [1, "badge"], [1, "marker-row__label"], ["type", "button", 1, "btn", "btn--ghost", "btn--icon", "btn--sm", "marker-row__delete", 3, "click"], [1, "video-notes", "card"], [1, "empty"], [1, "video-grid"], [1, "empty__icon"], [1, "empty__title"], [1, "empty__text"], [1, "video-card", "card"], ["type", "button", 1, "video-card__thumb", 3, "click"], ["name", "play", 3, "size"], [1, "video-card__duration", "tabular"], [1, "video-card__body"], [1, "video-card__meta"], ["type", "button", 1, "btn", "btn--ghost", "btn--icon", "btn--sm", "video-card__delete", 3, "click"]], template: function VideosComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 1);
      \u0275\u0275conditionalCreate(1, VideosComponent_Conditional_1_Template, 54, 17, "div", 2)(2, VideosComponent_Conditional_2_Template, 14, 2);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "tl-sheet", 3);
      \u0275\u0275listener("closed", function VideosComponent_Template_tl_sheet_closed_3_listener() {
        return ctx.uploadOpen.set(false);
      });
      \u0275\u0275elementStart(4, "form", 4);
      \u0275\u0275listener("submit", function VideosComponent_Template_form_submit_4_listener($event) {
        return ctx.saveUpload($event);
      });
      \u0275\u0275elementStart(5, "div", 5)(6, "label", 6);
      \u0275\u0275text(7, "Archivo de v\xEDdeo *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "label", 7)(9, "input", 8);
      \u0275\u0275listener("change", function VideosComponent_Template_input_change_9_listener($event) {
        return ctx.onFile($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275element(10, "tl-icon", 9);
      \u0275\u0275elementStart(11, "span");
      \u0275\u0275text(12);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(13, "div", 5)(14, "label", 10);
      \u0275\u0275text(15, "T\xEDtulo *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "input", 11);
      \u0275\u0275listener("input", function VideosComponent_Template_input_input_16_listener($event) {
        return ctx.uploadTitle.set($event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(17, "div", 12)(18, "div", 5)(19, "label", 13);
      \u0275\u0275text(20, "Fecha");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "input", 14);
      \u0275\u0275listener("input", function VideosComponent_Template_input_input_21_listener($event) {
        return ctx.uploadDate.set($event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(22, "div", 5)(23, "label", 15);
      \u0275\u0275text(24, "Partido");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "select", 16);
      \u0275\u0275listener("change", function VideosComponent_Template_select_change_25_listener($event) {
        return ctx.uploadMatchId.set($event.target.value);
      });
      \u0275\u0275elementStart(26, "option", 17);
      \u0275\u0275text(27, "Sin partido asociado");
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(28, VideosComponent_For_29_Template, 2, 3, "option", 18, _forTrack0);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(30, "div", 5)(31, "label", 19);
      \u0275\u0275text(32, "Etiquetas");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(33, "input", 20);
      \u0275\u0275listener("input", function VideosComponent_Template_input_input_33_listener($event) {
        return ctx.uploadTags.set($event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(34, "div", 5)(35, "label", 21);
      \u0275\u0275text(36, "Notas");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "textarea", 22);
      \u0275\u0275listener("input", function VideosComponent_Template_textarea_input_37_listener($event) {
        return ctx.uploadNotes.set($event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(38, VideosComponent_Conditional_38_Template, 2, 1, "p", 23);
      \u0275\u0275elementStart(39, "div", 24)(40, "button", 25);
      \u0275\u0275listener("click", function VideosComponent_Template_button_click_40_listener() {
        return ctx.uploadOpen.set(false);
      });
      \u0275\u0275text(41, " Cancelar ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(42, "button", 26);
      \u0275\u0275text(43);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(44, "tl-sheet", 27);
      \u0275\u0275listener("closed", function VideosComponent_Template_tl_sheet_closed_44_listener() {
        return ctx.deleteTarget.set(null);
      });
      \u0275\u0275elementStart(45, "div", 28)(46, "p");
      \u0275\u0275text(47, " Se eliminar\xE1 ");
      \u0275\u0275elementStart(48, "strong");
      \u0275\u0275text(49);
      \u0275\u0275elementEnd();
      \u0275\u0275text(50, " y su archivo de este dispositivo. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(51, "div", 24)(52, "button", 25);
      \u0275\u0275listener("click", function VideosComponent_Template_button_click_52_listener() {
        return ctx.deleteTarget.set(null);
      });
      \u0275\u0275text(53, " Cancelar ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(54, "button", 29);
      \u0275\u0275listener("click", function VideosComponent_Template_button_click_54_listener() {
        return ctx.confirmDelete();
      });
      \u0275\u0275element(55, "tl-icon", 30);
      \u0275\u0275text(56, " Eliminar ");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      let tmp_0_0;
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_0_0 = ctx.selected()) ? 1 : 2, tmp_0_0);
      \u0275\u0275advance(2);
      \u0275\u0275property("open", ctx.uploadOpen());
      \u0275\u0275advance(7);
      \u0275\u0275property("size", 22);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.uploadFileName() || "Elegir v\xEDdeo (MP4, WebM, MOV \xB7 m\xE1x. 150 MB)");
      \u0275\u0275advance(4);
      \u0275\u0275property("value", ctx.uploadTitle());
      \u0275\u0275advance(5);
      \u0275\u0275property("value", ctx.uploadDate());
      \u0275\u0275advance(4);
      \u0275\u0275property("value", ctx.uploadMatchId());
      \u0275\u0275advance(3);
      \u0275\u0275repeater(ctx.store.matches());
      \u0275\u0275advance(5);
      \u0275\u0275property("value", ctx.uploadTags());
      \u0275\u0275advance(4);
      \u0275\u0275property("value", ctx.uploadNotes());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.uploadError() ? 38 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275property("disabled", ctx.uploading());
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.uploading() ? "Guardando v\xEDdeo\u2026" : "Subir v\xEDdeo", " ");
      \u0275\u0275advance();
      \u0275\u0275property("open", !!ctx.deleteTarget());
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.deleteTarget()?.title);
      \u0275\u0275advance(6);
      \u0275\u0275property("size", 17);
    }
  }, dependencies: [IconComponent, SheetComponent], styles: ["\n.back-link[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 36px;\n  margin-bottom: 12px;\n  color: var(--%NS%text-2);\n  font-size: var(--%NS%fs-sm);\n  font-weight: 600;\n}\n.back-link[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%text);\n}\n.video-detail[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 18px;\n}\n.player-card[_ngcontent-%COMP%] {\n  overflow: hidden;\n}\n.player-video[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  max-height: 64vh;\n  background: #000;\n}\n.player-message[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 240px;\n  padding: 24px;\n  color: var(--%NS%text-2);\n  font-size: var(--%NS%fs-sm);\n  text-align: center;\n}\n.player-message--error[_ngcontent-%COMP%] {\n  color: var(--%NS%danger);\n}\n.player-tools[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 10px 14px;\n  border-top: 1px solid var(--%NS%line);\n  background: var(--%NS%surface);\n}\n.player-time[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 22px;\n  font-weight: 700;\n  color: var(--%NS%brand);\n}\n.player-speed[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--%NS%muted);\n  font-size: var(--%NS%fs-xs);\n  font-weight: 600;\n}\n.player-speed[_ngcontent-%COMP%]   .select[_ngcontent-%COMP%] {\n  min-height: 36px;\n  width: 96px;\n  font-size: var(--%NS%fs-xs);\n}\n.marker-form[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 160px minmax(0, 1fr) auto;\n  align-items: center;\n  gap: 8px;\n  padding: 10px;\n}\n.marker-form[_ngcontent-%COMP%]   .select[_ngcontent-%COMP%], \n.marker-form[_ngcontent-%COMP%]   .input[_ngcontent-%COMP%] {\n  min-height: 42px;\n  font-size: var(--%NS%fs-sm);\n}\n.blocks__count[_ngcontent-%COMP%] {\n  color: var(--%NS%muted);\n  font-size: var(--%NS%fs-xs);\n  font-weight: 600;\n}\n.marker-list[_ngcontent-%COMP%] {\n  margin-top: 10px;\n  overflow: hidden;\n}\n.marker-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 8px 10px 8px 14px;\n  border-bottom: 1px solid var(--%NS%line);\n}\n.marker-row[_ngcontent-%COMP%]:last-child {\n  border-bottom: 0;\n}\n.marker-row__seek[_ngcontent-%COMP%] {\n  min-height: 34px;\n  padding: 0 10px;\n  border: 1px solid var(--%NS%brand-line);\n  border-radius: var(--%NS%radius-pill);\n  background: var(--%NS%brand-tint);\n  color: var(--%NS%brand);\n  font-size: var(--%NS%fs-xs);\n  font-weight: 700;\n}\n.marker-row__label[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-size: var(--%NS%fs-xs);\n  font-weight: 600;\n}\n.marker-row__delete[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%danger);\n  background: var(--%NS%danger-tint);\n}\n.video-notes[_ngcontent-%COMP%] {\n  padding: 14px 16px;\n  color: var(--%NS%text-2);\n  font-size: var(--%NS%fs-sm);\n  line-height: 1.55;\n  white-space: pre-wrap;\n}\n.video-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));\n  gap: var(--%NS%space-4);\n}\n.video-card[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n}\n.video-card__thumb[_ngcontent-%COMP%] {\n  position: relative;\n  display: grid;\n  place-items: center;\n  aspect-ratio: 16/9;\n  border: 0;\n  background:\n    radial-gradient(\n      circle at 50% 45%,\n      rgba(215, 255, 95, 0.18),\n      transparent 55%),\n    var(--%NS%ink);\n  color: var(--%NS%volt);\n}\n.video-card__thumb[_ngcontent-%COMP%]:hover {\n  background:\n    radial-gradient(\n      circle at 50% 45%,\n      rgba(215, 255, 95, 0.28),\n      transparent 55%),\n    var(--%NS%ink);\n}\n.video-card__duration[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 8px;\n  bottom: 8px;\n  padding: 2px 7px;\n  border-radius: 6px;\n  background: rgba(0, 0, 0, 0.65);\n  color: #fff;\n  font-size: 11px;\n  font-weight: 700;\n}\n.video-card__body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  padding: 12px 14px 14px;\n  padding-right: 40px;\n}\n.video-card__body[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 22px;\n  font-weight: 700;\n  line-height: 1.05;\n}\n.video-card__body[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  color: var(--%NS%muted);\n  font-size: var(--%NS%fs-xs);\n}\n.video-card__meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 4px 8px;\n  margin-top: 2px;\n  color: var(--%NS%muted);\n  font-size: 10px;\n}\n.video-card__delete[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 6px;\n  bottom: 10px;\n}\n.video-card__delete[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%danger);\n  background: var(--%NS%danger-tint);\n}\n.upload-form[_ngcontent-%COMP%], \n.confirm-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--%NS%space-4);\n  color: var(--%NS%text-2);\n  line-height: 1.55;\n}\n.upload-form__row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: var(--%NS%space-3);\n}\n.file-drop[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-height: 58px;\n  padding: 10px 14px;\n  border: 1px dashed var(--%NS%line-strong);\n  border-radius: var(--%NS%radius-sm);\n  background: var(--%NS%paper);\n  color: var(--%NS%text-2);\n  font-size: var(--%NS%fs-xs);\n  font-weight: 600;\n  cursor: pointer;\n}\n.file-drop[_ngcontent-%COMP%]:hover, \n.file-drop[_ngcontent-%COMP%]:focus-within {\n  border-color: var(--%NS%brand);\n  color: var(--%NS%brand);\n}\n.file-drop[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  opacity: 0;\n  pointer-events: none;\n}\n.sheet-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--%NS%space-2);\n}\n@media (max-width: 720px) {\n  .marker-form[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .marker-form[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .video-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .upload-form__row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .sheet-actions[_ngcontent-%COMP%] {\n    flex-direction: column-reverse;\n  }\n  .sheet-actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VideosComponent, [{
    type: Component,
    args: [{ selector: "tl-videos", standalone: true, imports: [IconComponent, SheetComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="page">
  @if (selected(); as clip) {
    <div class="video-detail">
      <button type="button" class="back-link" (click)="closeClip()">
        <tl-icon name="chevron-left" [size]="18" />
        Volver a videos
      </button>
      <header class="page-head">
        <div class="page-head__main">
          <p class="eyebrow">An\xE1lisis de v\xEDdeo</p>
          <h1 class="page-head__title">{{ clip.title }}</h1>
          <p class="page-sub">
            {{ date(clip.date).full }}
            @if (matchName(clip.matchId)) {
              \xB7 {{ matchName(clip.matchId) }}
            }
            \xB7 {{ durationLabel(clip.durationSec) }} \xB7 {{ sizeLabel(clip.sizeBytes) }}
          </p>
        </div>
        <div class="page-head__actions">
          <button type="button" class="btn btn--outline btn--sm" (click)="askDelete(clip)">
            <tl-icon name="trash" [size]="16" />
            Eliminar
          </button>
        </div>
      </header>

      <div class="player-card card">
        @if (loadingVideo()) {
          <p class="player-message">Cargando v\xEDdeo\u2026</p>
        } @else if (selectedError()) {
          <div class="player-message player-message--error">
            <tl-icon name="close" [size]="20" />
            <span>{{ selectedError() }}</span>
          </div>
        } @else if (videoUrl()) {
          <video
            #videoPlayer
            class="player-video"
            [src]="videoUrl()"
            controls
            playsinline
            preload="metadata"
            (timeupdate)="onTimeUpdate()"
          ></video>
        }
        <div class="player-tools">
          <span class="player-time tabular">{{ timeLabel(currentTime()) }}</span>
          <label class="player-speed">
            Velocidad
            <select class="select" [value]="playbackRate()" (change)="setRate($event)">
              <option value="0.25">0,25\xD7</option>
              <option value="0.5">0,5\xD7</option>
              <option value="1">1\xD7</option>
              <option value="1.5">1,5\xD7</option>
              <option value="2">2\xD7</option>
            </select>
          </label>
        </div>
      </div>

      <section>
        <div class="section-head">
          <h2 class="section-head__title">Marcar jugada</h2>
          <span class="blocks__count tabular">{{ markers().length }} marcadores</span>
        </div>
        <div class="marker-form card">
          <select
            class="select"
            aria-label="Tipo de jugada"
            [value]="markerCategory()"
            (change)="markerCategory.set($any($event.target).value)"
          >
            @for (category of markerCategories; track category) {
              <option [value]="category" [selected]="category === markerCategory()">
                {{ category }}
              </option>
            }
          </select>
          <input
            class="input"
            placeholder="Etiqueta (opcional): presi\xF3n alta, gol de banda\u2026"
            [value]="markerLabel()"
            (input)="markerLabel.set($any($event.target).value)"
          />
          <button type="button" class="btn btn--primary" (click)="addMarker()">
            <tl-icon name="plus" [size]="17" />
            Marcar en {{ timeLabel(currentTime()) }}
          </button>
        </div>
        @if (markers().length > 0) {
          <div class="marker-list card">
            @for (marker of markers(); track marker.id) {
              <div class="marker-row">
                <button type="button" class="marker-row__seek tabular" (click)="seekTo(marker)">
                  {{ timeLabel(marker.timeSec) }}
                </button>
                <span class="badge">{{ marker.category }}</span>
                <span class="marker-row__label">{{ marker.label }}</span>
                <button
                  type="button"
                  class="btn btn--ghost btn--icon btn--sm marker-row__delete"
                  (click)="removeMarker(marker.id)"
                  [attr.aria-label]="'Eliminar marcador ' + marker.label"
                >
                  <tl-icon name="trash" [size]="16" />
                </button>
              </div>
            }
          </div>
        }
      </section>

      @if (clip.notes) {
        <section>
          <div class="section-head"><h2 class="section-head__title">Notas</h2></div>
          <p class="video-notes card">{{ clip.notes }}</p>
        </section>
      }
    </div>
  } @else {
    <header class="page-head">
      <div class="page-head__main">
        <p class="eyebrow">An\xE1lisis</p>
        <h1 class="page-head__title">Videos</h1>
        <p class="page-sub">
          Sube clips de partidos o entrenamientos, m\xE1rcalos por jugadas y anal\xEDzalos con tu cuerpo
          t\xE9cnico.
        </p>
      </div>
      <div class="page-head__actions">
        <button type="button" class="btn btn--primary" (click)="openUpload()">
          <tl-icon name="plus" [size]="18" />
          Subir v\xEDdeo
        </button>
      </div>
    </header>

    @if (store.videos().length === 0) {
      <div class="empty">
        <div class="empty__icon"><tl-icon name="video" [size]="24" /></div>
        <h2 class="empty__title">A\xFAn no hay v\xEDdeos</h2>
        <p class="empty__text">
          Sube un clip de un partido o entrenamiento para revisar jugadas, marcar momentos clave y
          compartirlos con el equipo t\xE9cnico.
        </p>
        <button type="button" class="btn btn--primary" (click)="openUpload()">
          <tl-icon name="video" [size]="18" />
          Subir primer v\xEDdeo
        </button>
      </div>
    } @else {
      <div class="video-grid">
        @for (clip of store.videos(); track clip.id) {
          <article class="video-card card">
            <button
              type="button"
              class="video-card__thumb"
              (click)="openClip(clip)"
              [attr.aria-label]="'Abrir ' + clip.title"
            >
              <tl-icon name="play" [size]="26" />
              <span class="video-card__duration tabular">{{
                durationLabel(clip.durationSec)
              }}</span>
            </button>
            <div class="video-card__body">
              <strong>{{ clip.title }}</strong>
              <span>
                {{ date(clip.date).day }} {{ date(clip.date).month }} \xB7
                {{ clip.matchId ? matchName(clip.matchId) : 'Entrenamiento' }}
              </span>
              <div class="video-card__meta">
                <span>{{ sizeLabel(clip.sizeBytes) }}</span>
                @if ((clip.markers?.length ?? 0) > 0) {
                  <span>{{ clip.markers?.length }} marcadores</span>
                }
                @for (tag of clip.tags.slice(0, 2); track tag) {
                  <span class="badge">{{ tag }}</span>
                }
              </div>
            </div>
            <button
              type="button"
              class="btn btn--ghost btn--icon btn--sm video-card__delete"
              (click)="askDelete(clip)"
              [attr.aria-label]="'Eliminar v\xEDdeo ' + clip.title"
            >
              <tl-icon name="trash" [size]="16" />
            </button>
          </article>
        }
      </div>
    }
  }
</div>

<tl-sheet
  [open]="uploadOpen()"
  title="Subir v\xEDdeo"
  eyebrow="Clip de partido o entrenamiento"
  (closed)="uploadOpen.set(false)"
>
  <form class="upload-form" (submit)="saveUpload($event)" novalidate>
    <div class="field">
      <label class="field__label" for="video-file">Archivo de v\xEDdeo *</label>
      <label class="file-drop">
        <input id="video-file" type="file" accept="video/*" (change)="onFile($event)" />
        <tl-icon name="video" [size]="22" />
        <span>{{ uploadFileName() || 'Elegir v\xEDdeo (MP4, WebM, MOV \xB7 m\xE1x. 150 MB)' }}</span>
      </label>
    </div>
    <div class="field">
      <label class="field__label" for="video-title">T\xEDtulo *</label>
      <input
        id="video-title"
        class="input"
        placeholder="Presi\xF3n alta \xB7 primera parte"
        [value]="uploadTitle()"
        (input)="uploadTitle.set($any($event.target).value)"
      />
    </div>
    <div class="upload-form__row">
      <div class="field">
        <label class="field__label" for="video-date">Fecha</label>
        <input
          id="video-date"
          class="input"
          type="date"
          [value]="uploadDate()"
          (input)="uploadDate.set($any($event.target).value)"
        />
      </div>
      <div class="field">
        <label class="field__label" for="video-match">Partido</label>
        <select
          id="video-match"
          class="select"
          [value]="uploadMatchId()"
          (change)="uploadMatchId.set($any($event.target).value)"
        >
          <option value="">Sin partido asociado</option>
          @for (match of store.matches(); track match.id) {
            <option [value]="match.id">{{ match.date }} \xB7 vs {{ match.rival }}</option>
          }
        </select>
      </div>
    </div>
    <div class="field">
      <label class="field__label" for="video-tags">Etiquetas</label>
      <input
        id="video-tags"
        class="input"
        placeholder="Presi\xF3n, primera parte, c\xF3rners\u2026"
        [value]="uploadTags()"
        (input)="uploadTags.set($any($event.target).value)"
      />
    </div>
    <div class="field">
      <label class="field__label" for="video-notes">Notas</label>
      <textarea
        id="video-notes"
        class="textarea"
        rows="2"
        placeholder="Contexto del clip, objetivo del an\xE1lisis\u2026"
        [value]="uploadNotes()"
        (input)="uploadNotes.set($any($event.target).value)"
      ></textarea>
    </div>
    @if (uploadError()) {
      <p class="field__error" role="alert">{{ uploadError() }}</p>
    }
    <div class="sheet-actions">
      <button type="button" class="btn btn--outline" (click)="uploadOpen.set(false)">
        Cancelar
      </button>
      <button type="submit" class="btn btn--primary" [disabled]="uploading()">
        {{ uploading() ? 'Guardando v\xEDdeo\u2026' : 'Subir v\xEDdeo' }}
      </button>
    </div>
  </form>
</tl-sheet>

<tl-sheet
  [open]="!!deleteTarget()"
  title="\xBFEliminar v\xEDdeo?"
  eyebrow="Esta acci\xF3n no se puede deshacer"
  (closed)="deleteTarget.set(null)"
>
  <div class="confirm-body">
    <p>
      Se eliminar\xE1 <strong>{{ deleteTarget()?.title }}</strong> y su archivo de este dispositivo.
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
`, styles: ["/* projects/trainlab/src/app/features/videos/videos.component.scss */\n.back-link {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 36px;\n  margin-bottom: 12px;\n  color: var(--text-2);\n  font-size: var(--fs-sm);\n  font-weight: 600;\n}\n.back-link:hover {\n  color: var(--text);\n}\n.video-detail {\n  display: flex;\n  flex-direction: column;\n  gap: 18px;\n}\n.player-card {\n  overflow: hidden;\n}\n.player-video {\n  display: block;\n  width: 100%;\n  max-height: 64vh;\n  background: #000;\n}\n.player-message {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 240px;\n  padding: 24px;\n  color: var(--text-2);\n  font-size: var(--fs-sm);\n  text-align: center;\n}\n.player-message--error {\n  color: var(--danger);\n}\n.player-tools {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 10px 14px;\n  border-top: 1px solid var(--line);\n  background: var(--surface);\n}\n.player-time {\n  font-family: var(--font-display);\n  font-size: 22px;\n  font-weight: 700;\n  color: var(--brand);\n}\n.player-speed {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--muted);\n  font-size: var(--fs-xs);\n  font-weight: 600;\n}\n.player-speed .select {\n  min-height: 36px;\n  width: 96px;\n  font-size: var(--fs-xs);\n}\n.marker-form {\n  display: grid;\n  grid-template-columns: 160px minmax(0, 1fr) auto;\n  align-items: center;\n  gap: 8px;\n  padding: 10px;\n}\n.marker-form .select,\n.marker-form .input {\n  min-height: 42px;\n  font-size: var(--fs-sm);\n}\n.blocks__count {\n  color: var(--muted);\n  font-size: var(--fs-xs);\n  font-weight: 600;\n}\n.marker-list {\n  margin-top: 10px;\n  overflow: hidden;\n}\n.marker-row {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 8px 10px 8px 14px;\n  border-bottom: 1px solid var(--line);\n}\n.marker-row:last-child {\n  border-bottom: 0;\n}\n.marker-row__seek {\n  min-height: 34px;\n  padding: 0 10px;\n  border: 1px solid var(--brand-line);\n  border-radius: var(--radius-pill);\n  background: var(--brand-tint);\n  color: var(--brand);\n  font-size: var(--fs-xs);\n  font-weight: 700;\n}\n.marker-row__label {\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-size: var(--fs-xs);\n  font-weight: 600;\n}\n.marker-row__delete:hover {\n  color: var(--danger);\n  background: var(--danger-tint);\n}\n.video-notes {\n  padding: 14px 16px;\n  color: var(--text-2);\n  font-size: var(--fs-sm);\n  line-height: 1.55;\n  white-space: pre-wrap;\n}\n.video-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));\n  gap: var(--space-4);\n}\n.video-card {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n}\n.video-card__thumb {\n  position: relative;\n  display: grid;\n  place-items: center;\n  aspect-ratio: 16/9;\n  border: 0;\n  background:\n    radial-gradient(\n      circle at 50% 45%,\n      rgba(215, 255, 95, 0.18),\n      transparent 55%),\n    var(--ink);\n  color: var(--volt);\n}\n.video-card__thumb:hover {\n  background:\n    radial-gradient(\n      circle at 50% 45%,\n      rgba(215, 255, 95, 0.28),\n      transparent 55%),\n    var(--ink);\n}\n.video-card__duration {\n  position: absolute;\n  right: 8px;\n  bottom: 8px;\n  padding: 2px 7px;\n  border-radius: 6px;\n  background: rgba(0, 0, 0, 0.65);\n  color: #fff;\n  font-size: 11px;\n  font-weight: 700;\n}\n.video-card__body {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  padding: 12px 14px 14px;\n  padding-right: 40px;\n}\n.video-card__body strong {\n  font-family: var(--font-display);\n  font-size: 22px;\n  font-weight: 700;\n  line-height: 1.05;\n}\n.video-card__body > span {\n  color: var(--muted);\n  font-size: var(--fs-xs);\n}\n.video-card__meta {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 4px 8px;\n  margin-top: 2px;\n  color: var(--muted);\n  font-size: 10px;\n}\n.video-card__delete {\n  position: absolute;\n  right: 6px;\n  bottom: 10px;\n}\n.video-card__delete:hover {\n  color: var(--danger);\n  background: var(--danger-tint);\n}\n.upload-form,\n.confirm-body {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  color: var(--text-2);\n  line-height: 1.55;\n}\n.upload-form__row {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: var(--space-3);\n}\n.file-drop {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-height: 58px;\n  padding: 10px 14px;\n  border: 1px dashed var(--line-strong);\n  border-radius: var(--radius-sm);\n  background: var(--paper);\n  color: var(--text-2);\n  font-size: var(--fs-xs);\n  font-weight: 600;\n  cursor: pointer;\n}\n.file-drop:hover,\n.file-drop:focus-within {\n  border-color: var(--brand);\n  color: var(--brand);\n}\n.file-drop input {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  opacity: 0;\n  pointer-events: none;\n}\n.sheet-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n@media (max-width: 720px) {\n  .marker-form {\n    grid-template-columns: 1fr;\n  }\n  .marker-form .btn {\n    width: 100%;\n  }\n  .video-grid {\n    grid-template-columns: 1fr;\n  }\n  .upload-form__row {\n    grid-template-columns: 1fr;\n  }\n  .sheet-actions {\n    flex-direction: column-reverse;\n  }\n  .sheet-actions .btn {\n    width: 100%;\n  }\n}\n"] }]
  }], () => [], { videoRef: [{ type: ViewChild, args: ["videoPlayer", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VideosComponent, { className: "VideosComponent", filePath: "projects/trainlab/src/app/features/videos/videos.component.ts", lineNumber: 29 });
})();
export {
  VideosComponent
};

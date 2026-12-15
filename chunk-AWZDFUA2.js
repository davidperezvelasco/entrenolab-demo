import {
  RouterLink
} from "./chunk-4RX2FWVT.js";
import {
  ChangeDetectionStrategy,
  Component,
  IconComponent,
  Input,
  computed,
  input,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-3NWPBVNG.js";

// projects/trainlab/src/app/features/legal/legal.component.ts
var _forTrack0 = ($index, $item) => $item.heading;
function LegalComponent_For_19_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const paragraph_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(paragraph_r1);
  }
}
function LegalComponent_For_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section")(1, "h2");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(3, LegalComponent_For_19_For_4_Template, 2, 1, "p", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const section_r2 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(section_r2.heading);
    \u0275\u0275advance();
    \u0275\u0275repeater(section_r2.paragraphs);
  }
}
var DOCS = {
  privacidad: {
    title: "Pol\xEDtica de privacidad",
    intro: "Explicamos qu\xE9 datos trata TrainLab, para qu\xE9 se usan y c\xF3mo puedes ejercer tus derechos.",
    sections: [
      {
        heading: "Responsable",
        paragraphs: [
          "Titular: [completar nombre o raz\xF3n social, NIF y domicilio antes de abrir ventas p\xFAblicas]. Contacto de privacidad: [completar correo de contacto]."
        ]
      },
      {
        heading: "Datos que tratamos",
        paragraphs: [
          "Cuenta: correo electr\xF3nico y credenciales gestionadas mediante Supabase Auth. No almacenamos tu contrase\xF1a en claro.",
          "Contenido del equipo: nombre de equipos, plantilla (nombre, dorsal y posici\xF3n), ejercicios, sesiones, asistencia, partidos, multas, pagos y gastos que t\xFA introduces.",
          "V\xEDdeos: archivo local en tu dispositivo y metadatos asociados (t\xEDtulo, etiquetas, notas y marcadores).",
          "Datos t\xE9cnicos imprescindibles para la sesi\xF3n y el almacenamiento local. No usamos telemetr\xEDa, publicidad ni rastreadores de terceros."
        ]
      },
      {
        heading: "Finalidad y base jur\xEDdica",
        paragraphs: [
          "Prestar el servicio que solicitas (ejecuci\xF3n del contrato) y mantener la seguridad de la cuenta (inter\xE9s leg\xEDtimo). Si a\xF1ades datos de menores o personas de tu equipo, declara que cuentas con autorizaci\xF3n suficiente; los menores de 14 a\xF1os requieren consentimiento de sus representantes legales.",
          "No se recogen datos m\xE9dicos, contactos de menores ni datos de terceros ajenos al entrenamiento."
        ]
      },
      {
        heading: "Conservaci\xF3n y destinatarios",
        paragraphs: [
          "Los datos se conservan mientras tu cuenta est\xE9 activa. Puedes eliminar la cuenta y sus datos desde Ajustes; las copias autom\xE1ticas del servidor se borran con la cuenta.",
          "Proveedores t\xE9cnicos: Supabase (autenticaci\xF3n y base de datos) y el alojamiento est\xE1tico de la aplicaci\xF3n. No vendemos datos ni los cedemos a terceros para publicidad."
        ]
      },
      {
        heading: "Derechos",
        paragraphs: [
          "Puedes solicitar acceso, rectificaci\xF3n, supresi\xF3n, portabilidad, oposici\xF3n o limitaci\xF3n escribiendo al contacto de privacidad. Tambi\xE9n puedes reclamar ante la Agencia Espa\xF1ola de Protecci\xF3n de Datos."
        ]
      }
    ]
  },
  terminos: {
    title: "T\xE9rminos de uso",
    intro: "Condiciones para usar TrainLab durante el piloto y en la versi\xF3n comercial.",
    sections: [
      {
        heading: "Cuenta y uso",
        paragraphs: [
          "TrainLab es una herramienta de apoyo para preparar entrenamientos, organizar equipos y registrar informaci\xF3n deportiva. Debes ser mayor de edad o contar con autorizaci\xF3n para crear una cuenta.",
          "Eres responsable de la veracidad de los datos que introduces y de custodiar tus credenciales. No compartas tu cuenta con personas ajenas a tu equipo."
        ]
      },
      {
        heading: "Contenido y l\xEDmites",
        paragraphs: [
          "Conservas la titularidad de los ejercicios, sesiones y datos que creas. No subas material con derechos de terceros sin licencia ni datos sensibles innecesarios.",
          "El servicio puede evolucionar durante el piloto. No garantizamos disponibilidad ininterrumpida ni que cubra todas las necesidades federativas o de competici\xF3n."
        ]
      },
      {
        heading: "Pagos y cancelaci\xF3n",
        paragraphs: [
          "Las funciones de multas y gastos son un registro interno de tu equipo: TrainLab no custodia fondos ni procesa pagos reales en esta versi\xF3n. Cualquier cobro de la suscripci\xF3n se mostrar\xE1 con precio, impuestos, renovaci\xF3n y cancelaci\xF3n antes de contratar."
        ]
      },
      {
        heading: "Responsabilidad y ley aplicable",
        paragraphs: [
          "TrainLab no sustituye el criterio del entrenador ni las obligaciones del club. Se aplica la legislaci\xF3n espa\xF1ola. Antes de abrir ventas p\xFAblicas deben completarse los datos del titular en el aviso legal."
        ]
      }
    ]
  },
  cookies: {
    title: "Cookies y almacenamiento local",
    intro: "TrainLab no usa cookies publicitarias ni anal\xEDticas de terceros.",
    sections: [
      {
        heading: "Almacenamiento t\xE9cnico",
        paragraphs: [
          "Usamos almacenamiento local del navegador, IndexedDB y la sesi\xF3n de Supabase Auth para mantener tu inicio de sesi\xF3n, guardar tus datos sin conexi\xF3n y recordar tu equipo activo. La cach\xE9 de la PWA permite abrir la aplicaci\xF3n con conectividad deficiente."
        ]
      },
      {
        heading: "Sin seguimiento",
        paragraphs: [
          "No incorporamos p\xEDxeles publicitarios, cookies de redes sociales ni anal\xEDtica externa. Si en el futuro se a\xF1ade una medici\xF3n t\xE9cnica, se informar\xE1 y se solicitar\xE1 consentimiento cuando corresponda."
        ]
      }
    ]
  },
  menores: {
    title: "Menores y protecci\xF3n de datos",
    intro: "Reglas espec\xEDficas para entrenadores que trabajan con jugadores menores de edad.",
    sections: [
      {
        heading: "Cuentas de adultos",
        paragraphs: [
          "Las cuentas de TrainLab son de entrenadores adultos. Los jugadores menores no crean cuentas ni reciben invitaciones en esta versi\xF3n.",
          "No introduzcas informaci\xF3n m\xE9dica, diagn\xF3sticos, tel\xE9fonos o correos de menores, fotograf\xEDas obligatorias ni datos de contacto de sus familias."
        ]
      },
      {
        heading: "V\xEDdeos y multas",
        paragraphs: [
          "Los v\xEDdeos son privados por defecto y solo deben subirse con finalidad t\xE9cnica y autorizaci\xF3n del club o de los representantes legales cuando corresponda.",
          "Las multas no est\xE1n pensadas para categor\xEDas infantiles. En equipos adultos deben ser privadas, voluntarias, rectificables y estar sujetas a las reglas del club."
        ]
      }
    ]
  },
  aviso: {
    title: "Aviso legal",
    intro: "Informaci\xF3n general sobre la titularidad y el uso de TrainLab.",
    sections: [
      {
        heading: "Titular",
        paragraphs: [
          "Titular del sitio y de la aplicaci\xF3n: [completar nombre o raz\xF3n social, NIF y domicilio]. Correo de contacto: [completar correo de contacto].",
          "Este documento es una plantilla para el piloto. Antes de comercializar la app deben completarse los datos anteriores y revisarse por un profesional."
        ]
      },
      {
        heading: "Propiedad intelectual",
        paragraphs: [
          "La marca, el dise\xF1o y el c\xF3digo de TrainLab pertenecen a su titular. Los ejercicios y contenidos creados por el usuario son suyos. Las referencias a CDMPLab, MuniPay u otras herramientas se usan solo como inspiraci\xF3n funcional, sin copiar sus activos."
        ]
      }
    ]
  }
};
var LegalComponent = class _LegalComponent {
  doc = input(
    "aviso",
    ...ngDevMode ? [{ debugName: "doc" }] : (
      /* istanbul ignore next */
      []
    )
  );
  content = computed(
    () => DOCS[this.doc()] ?? DOCS["aviso"],
    ...ngDevMode ? [{ debugName: "content" }] : (
      /* istanbul ignore next */
      []
    )
  );
  title = computed(
    () => this.content().title,
    ...ngDevMode ? [{ debugName: "title" }] : (
      /* istanbul ignore next */
      []
    )
  );
  intro = computed(
    () => this.content().intro,
    ...ngDevMode ? [{ debugName: "intro" }] : (
      /* istanbul ignore next */
      []
    )
  );
  sections = computed(
    () => this.content().sections,
    ...ngDevMode ? [{ debugName: "sections" }] : (
      /* istanbul ignore next */
      []
    )
  );
  static \u0275fac = function LegalComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LegalComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LegalComponent, selectors: [["tl-legal"]], inputs: { doc: [1, "doc"] }, decls: 33, vars: 3, consts: [[1, "legal"], [1, "legal__top"], ["routerLink", "/", "aria-label", "Volver a TrainLab", 1, "legal__brand"], ["src", "assets/brand/trainlab-mark.svg", "alt", "", "width", "32", "height", "32"], ["routerLink", "/", 1, "btn", "btn--outline", "btn--sm"], ["name", "chevron-left", 3, "size"], [1, "legal__doc"], [1, "eyebrow"], [1, "legal__intro"], ["role", "note", 1, "legal__draft"], ["aria-label", "Documentos legales", 1, "legal__links"], ["routerLink", "/legal/privacidad"], ["routerLink", "/legal/terminos"], ["routerLink", "/legal/menores"], ["routerLink", "/legal/cookies"], ["routerLink", "/legal/aviso"], [1, "legal__updated"]], template: function LegalComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "main", 0)(1, "header", 1)(2, "a", 2);
      \u0275\u0275element(3, "img", 3);
      \u0275\u0275elementStart(4, "span");
      \u0275\u0275text(5, "TRAINLAB");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(6, "a", 4);
      \u0275\u0275element(7, "tl-icon", 5);
      \u0275\u0275text(8, " Volver ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "article", 6)(10, "p", 7);
      \u0275\u0275text(11, "Informaci\xF3n legal");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "h1");
      \u0275\u0275text(13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "p", 8);
      \u0275\u0275text(15);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "p", 9);
      \u0275\u0275text(17, " Versi\xF3n para piloto. Antes de abrir ventas p\xFAblicas deben completarse los datos del responsable y el correo de contacto, y revisarse estos textos. ");
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(18, LegalComponent_For_19_Template, 5, 1, "section", null, _forTrack0);
      \u0275\u0275elementStart(20, "nav", 10)(21, "a", 11);
      \u0275\u0275text(22, "Privacidad");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "a", 12);
      \u0275\u0275text(24, "T\xE9rminos");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "a", 13);
      \u0275\u0275text(26, "Menores");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "a", 14);
      \u0275\u0275text(28, "Cookies");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "a", 15);
      \u0275\u0275text(30, "Aviso legal");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(31, "p", 16);
      \u0275\u0275text(32, "Actualizado: 15 de diciembre de 2026");
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(7);
      \u0275\u0275property("size", 16);
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(ctx.title());
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.intro());
      \u0275\u0275advance(3);
      \u0275\u0275repeater(ctx.sections());
    }
  }, dependencies: [RouterLink, IconComponent], styles: ["\n.legal[_ngcontent-%COMP%] {\n  min-height: 100dvh;\n  padding: 24px clamp(16px, 5vw, 64px) 64px;\n  background: var(--%NS%bg);\n  color: var(--%NS%text);\n}\n.legal__top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  max-width: 900px;\n  margin: 0 auto 28px;\n}\n.legal__brand[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 10px;\n  color: var(--%NS%text);\n  font-family: var(--%NS%font-display);\n  font-size: 22px;\n  font-weight: 800;\n  letter-spacing: 0.04em;\n  text-decoration: none;\n}\n.legal__doc[_ngcontent-%COMP%] {\n  max-width: 900px;\n  margin: 0 auto;\n  padding: clamp(22px, 4vw, 48px);\n  border: 1px solid var(--%NS%line);\n  border-radius: var(--%NS%radius-lg);\n  background: var(--%NS%surface);\n  box-shadow: var(--%NS%shadow-sm);\n}\n.legal__doc[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 4px 0 12px;\n  font-family: var(--%NS%font-display);\n  font-size: clamp(34px, 6vw, 54px);\n  line-height: 0.95;\n}\n.legal__intro[_ngcontent-%COMP%] {\n  margin: 0 0 16px;\n  color: var(--%NS%muted);\n  font-size: 16px;\n}\n.legal__draft[_ngcontent-%COMP%] {\n  margin: 0 0 24px;\n  padding: 12px 14px;\n  border: 1px solid #e7c76a;\n  border-radius: var(--%NS%radius-md);\n  background: #fff9e8;\n  color: #5b4300;\n  font-size: 13px;\n  font-weight: 600;\n}\n.legal__doc[_ngcontent-%COMP%]   section[_ngcontent-%COMP%] {\n  padding: 18px 0;\n  border-top: 1px solid var(--%NS%line);\n}\n.legal__doc[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0 0 8px;\n  font-size: 19px;\n}\n.legal__doc[_ngcontent-%COMP%]   section[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 0 10px;\n  color: var(--%NS%text-soft);\n  font-size: 14px;\n  line-height: 1.65;\n}\n.legal__links[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px 18px;\n  margin-top: 24px;\n  padding-top: 18px;\n  border-top: 1px solid var(--%NS%line);\n}\n.legal__links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: var(--%NS%brand-700);\n  font-size: 13px;\n  font-weight: 700;\n}\n.legal__updated[_ngcontent-%COMP%] {\n  margin: 14px 0 0;\n  color: var(--%NS%muted);\n  font-size: 12px;\n}"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LegalComponent, [{
    type: Component,
    args: [{ selector: "tl-legal", standalone: true, imports: [RouterLink, IconComponent], template: `
    <main class="legal">
      <header class="legal__top">
        <a class="legal__brand" routerLink="/" aria-label="Volver a TrainLab">
          <img src="assets/brand/trainlab-mark.svg" alt="" width="32" height="32" />
          <span>TRAINLAB</span>
        </a>
        <a class="btn btn--outline btn--sm" routerLink="/">
          <tl-icon name="chevron-left" [size]="16" />
          Volver
        </a>
      </header>

      <article class="legal__doc">
        <p class="eyebrow">Informaci\xF3n legal</p>
        <h1>{{ title() }}</h1>
        <p class="legal__intro">{{ intro() }}</p>
        <p class="legal__draft" role="note">
          Versi\xF3n para piloto. Antes de abrir ventas p\xFAblicas deben completarse los datos del
          responsable y el correo de contacto, y revisarse estos textos.
        </p>

        @for (section of sections(); track section.heading) {
          <section>
            <h2>{{ section.heading }}</h2>
            @for (paragraph of section.paragraphs; track $index) {
              <p>{{ paragraph }}</p>
            }
          </section>
        }

        <nav class="legal__links" aria-label="Documentos legales">
          <a routerLink="/legal/privacidad">Privacidad</a>
          <a routerLink="/legal/terminos">T\xE9rminos</a>
          <a routerLink="/legal/menores">Menores</a>
          <a routerLink="/legal/cookies">Cookies</a>
          <a routerLink="/legal/aviso">Aviso legal</a>
        </nav>
        <p class="legal__updated">Actualizado: 15 de diciembre de 2026</p>
      </article>
    </main>
  `, changeDetection: ChangeDetectionStrategy.OnPush, styles: ["/* angular:styles/component:scss;b5abb6eb0d4438e9;F:\\Proyectos\\EntrenoLab-Comercial\\projects\\trainlab\\src\\app\\features\\legal\\legal.component.ts */\n.legal {\n  min-height: 100dvh;\n  padding: 24px clamp(16px, 5vw, 64px) 64px;\n  background: var(--bg);\n  color: var(--text);\n}\n.legal__top {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  max-width: 900px;\n  margin: 0 auto 28px;\n}\n.legal__brand {\n  display: inline-flex;\n  align-items: center;\n  gap: 10px;\n  color: var(--text);\n  font-family: var(--font-display);\n  font-size: 22px;\n  font-weight: 800;\n  letter-spacing: 0.04em;\n  text-decoration: none;\n}\n.legal__doc {\n  max-width: 900px;\n  margin: 0 auto;\n  padding: clamp(22px, 4vw, 48px);\n  border: 1px solid var(--line);\n  border-radius: var(--radius-lg);\n  background: var(--surface);\n  box-shadow: var(--shadow-sm);\n}\n.legal__doc h1 {\n  margin: 4px 0 12px;\n  font-family: var(--font-display);\n  font-size: clamp(34px, 6vw, 54px);\n  line-height: 0.95;\n}\n.legal__intro {\n  margin: 0 0 16px;\n  color: var(--muted);\n  font-size: 16px;\n}\n.legal__draft {\n  margin: 0 0 24px;\n  padding: 12px 14px;\n  border: 1px solid #e7c76a;\n  border-radius: var(--radius-md);\n  background: #fff9e8;\n  color: #5b4300;\n  font-size: 13px;\n  font-weight: 600;\n}\n.legal__doc section {\n  padding: 18px 0;\n  border-top: 1px solid var(--line);\n}\n.legal__doc h2 {\n  margin: 0 0 8px;\n  font-size: 19px;\n}\n.legal__doc section p {\n  margin: 0 0 10px;\n  color: var(--text-soft);\n  font-size: 14px;\n  line-height: 1.65;\n}\n.legal__links {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px 18px;\n  margin-top: 24px;\n  padding-top: 18px;\n  border-top: 1px solid var(--line);\n}\n.legal__links a {\n  color: var(--brand-700);\n  font-size: 13px;\n  font-weight: 700;\n}\n.legal__updated {\n  margin: 14px 0 0;\n  color: var(--muted);\n  font-size: 12px;\n}\n"] }]
  }], null, { doc: [{ type: Input, args: [{ isSignal: true, alias: "doc", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LegalComponent, { className: "LegalComponent", filePath: "projects/trainlab/src/app/features/legal/legal.component.ts", lineNumber: 293 });
})();
export {
  LegalComponent
};

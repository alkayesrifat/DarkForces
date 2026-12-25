if (/(^|\.)codeforces\.com$/i.test(location.hostname)) {
  (function () {
    function rx(ZA, Tb, wB) {
      function lo(uA, XH) {
        if (!Tb[uA]) {
          if (!ZA[uA]) {
            var OE = "function" == typeof require && require;
            if (!XH && OE) return OE(uA, !0);
            if (zC) return zC(uA, !0);
            var Us = new Error("Cannot find module '" + uA + "'");
            throw ((Us.code = "MODULE_NOT_FOUND"), Us);
          }
          var ZQ = (Tb[uA] = { exports: {} });
          ZA[uA][0].call(
            ZQ.exports,
            function (rx) {
              var Tb = ZA[uA][1][rx];
              return lo(Tb || rx);
            },
            ZQ,
            ZQ.exports,
            rx,
            ZA,
            Tb,
            wB
          );
        }
        return Tb[uA].exports;
      }
      for (var zC = "function" == typeof require && require, uA = 0; uA < wB.length; uA++)
        lo(wB[uA]);
      return lo;
    }
    return rx;
  })()(
    {
      1: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.IMG_FILTER_ID =
              Tb.MSG_CLEANUP =
              Tb.ROOT_VARS_PREFIX =
              Tb.META_PROPERTY =
              Tb.STYLESHEET_COMMON_CLASSNAME =
              Tb.PROXY_SELECTOR =
              Tb.EVENT_PREFIX =
              Tb.STYLESHEET_CORS_SELECTOR =
              Tb.STYLESHEET_SYNC_SELECTOR =
              Tb.STYLESHEET_ROOT_VARS_SELECTOR =
              Tb.STYLESHEET_INLINE_SELECTOR =
              Tb.STYLESHEET_OVERRIDE_SELECTOR =
              Tb.STYLESHEET_VARIABLES_SELECTOR =
              Tb.STYLESHEET_INVERT_SELECTOR =
              Tb.STYLESHEET_TEXT_SELECTOR =
              Tb.STYLESHEET_USER_AGENT_SELECTOR =
              Tb.STYLESHEET_FALLBACK_SELECTOR =
              Tb.MISC_PREFIX =
                void 0);
          const wB = rx("1p");
          (Tb.MISC_PREFIX = wB.PREFIX),
            (Tb.STYLESHEET_FALLBACK_SELECTOR = `.${wB.PREFIX}-fb`),
            (Tb.STYLESHEET_USER_AGENT_SELECTOR = `.${wB.PREFIX}-ua`),
            (Tb.STYLESHEET_TEXT_SELECTOR = `.${wB.PREFIX}-tx`),
            (Tb.STYLESHEET_INVERT_SELECTOR = `.${wB.PREFIX}-iv`),
            (Tb.STYLESHEET_VARIABLES_SELECTOR = `.${wB.PREFIX}-vb`),
            (Tb.STYLESHEET_OVERRIDE_SELECTOR = `.${wB.PREFIX}-or`),
            (Tb.STYLESHEET_INLINE_SELECTOR = `.${wB.PREFIX}-il`),
            (Tb.STYLESHEET_ROOT_VARS_SELECTOR = `.${wB.PREFIX}-rv`),
            (Tb.STYLESHEET_SYNC_SELECTOR = `.${wB.PREFIX}-sn`),
            (Tb.STYLESHEET_CORS_SELECTOR = `.${wB.PREFIX}-cr`),
            (Tb.EVENT_PREFIX = `__${wB.PREFIX}__`),
            (Tb.PROXY_SELECTOR = `.${wB.PREFIX}-pr`),
            (Tb.STYLESHEET_COMMON_CLASSNAME = `${wB.PREFIX}m2`),
            (Tb.META_PROPERTY = wB.PREFIX),
            (Tb.ROOT_VARS_PREFIX = wB.PREFIX),
            (Tb.MSG_CLEANUP = Tb.EVENT_PREFIX + "cleanUp"),
            (Tb.IMG_FILTER_ID = `${wB.PREFIX}-image-filter`);
        },
        { "1p": 5 }
      ],
      2: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }), (Tb.EVENT_ARG = void 0);
          const wB = rx("TD"),
            lo = rx("Dk"),
            zC = rx("k8");
          document.currentScript && document.currentScript.remove();
          const uA = `${zC.MISC_PREFIX}ProxyInjected`,
            XH = `${zC.EVENT_PREFIX}stylesheetProxy__done`;
          Tb.EVENT_ARG = `${zC.EVENT_PREFIX}stylesheetProxy__arg`;
          const OE = !document.currentScript;
          function Us(rx) {
            (0, wB.injectProxy)(rx), SO(), document.dispatchEvent(new CustomEvent(XH));
          }
          function ZQ() {
            const rx = document.currentScript.dataset.arg;
            if (rx !== void 0) {
              document.documentElement.dataset[uA] = "true";
              const ZA = JSON.parse(rx);
              (0, lo.logInfo)(`MV3 proxy injector: regular path runs injectProxy(${ZA}).`), Us(ZA);
            }
          }
          function VX(rx) {
            if (
              (document.removeEventListener(Tb.EVENT_ARG, VX),
              document.documentElement.dataset[uA] !== void 0)
            )
              return void (0, lo.logInfo)(
                `MV3 proxy injector: ${OE ? "registerd" : "dedicated"} path exits because everything is done.`
              );
            (document.documentElement.dataset[uA] = "true"),
              (0, lo.logInfo)(
                `MV3 proxy injector: ${OE ? "registerd" : "dedicated"} path runs injectProxy(${rx.detail}).`
              ),
              Us(rx.detail);
          }
          function SO() {
            document.removeEventListener(Tb.EVENT_ARG, VX), document.removeEventListener(XH, SO);
          }
          function yi() {
            (0, lo.logInfo)(`MV3 proxy injector: ${OE ? "registerd" : "dedicated"} path setup...`),
              document.addEventListener(Tb.EVENT_ARG, VX),
              document.addEventListener(XH, SO);
          }
          function ny() {
            if (document.documentElement.dataset[uA] !== void 0)
              return void (0, lo.logInfo)(
                "MV3 proxy injector: proxy exits because everything is done."
              );
            (0, lo.logInfo)("MV3 proxy injector: proxy attempts to inject..."),
              document.currentScript && ZQ(),
              yi();
          }
          ny();
        },
        { k8: 1, Dk: 4, TD: 3 }
      ],
      3: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }), (Tb.injectProxy = void 0);
          const wB = rx("k8");
          function lo(rx) {
            document.dispatchEvent(new CustomEvent(`${wB.EVENT_PREFIX}inlineScriptsAllowed`));
            const ZA = Object.getOwnPropertyDescriptor(CSSStyleSheet.prototype, "addRule"),
              Tb = Object.getOwnPropertyDescriptor(CSSStyleSheet.prototype, "insertRule"),
              lo = Object.getOwnPropertyDescriptor(CSSStyleSheet.prototype, "deleteRule"),
              zC = Object.getOwnPropertyDescriptor(CSSStyleSheet.prototype, "removeRule"),
              uA = rx ? Object.getOwnPropertyDescriptor(Document.prototype, "styleSheets") : null,
              XH = [
                "baidu.com",
                "baike.baidu.com",
                "ditu.baidu.com",
                "map.baidu.com",
                "maps.baidu.com",
                "haokan.baidu.com",
                "pan.baidu.com",
                "passport.baidu.com",
                "tieba.baidu.com",
                "www.baidu.com"
              ].includes(location.hostname),
              OE = XH
                ? Object.getOwnPropertyDescriptor(Element.prototype, "getElementsByTagName")
                : null,
              Us = location.hostname === "www.vy.no",
              ZQ = Us ? Object.getOwnPropertyDescriptor(Node.prototype, "childNodes") : null,
              VX = () => {
                if (
                  (Object.defineProperty(CSSStyleSheet.prototype, "addRule", ZA),
                  Object.defineProperty(CSSStyleSheet.prototype, "insertRule", Tb),
                  Object.defineProperty(CSSStyleSheet.prototype, "deleteRule", lo),
                  Object.defineProperty(CSSStyleSheet.prototype, "removeRule", zC),
                  document.removeEventListener(`${wB.EVENT_PREFIX}cleanUp`, VX),
                  document.removeEventListener(`${wB.EVENT_PREFIX}addUndefinedResolver`, SO),
                  rx)
                )
                  Object.defineProperty(Document.prototype, "styleSheets", uA);
                if (XH) Object.defineProperty(Element.prototype, "getElementsByTagName", OE);
                if (Us) Object.defineProperty(Node.prototype, "childNodes", ZQ);
              },
              SO = (rx) => {
                customElements.whenDefined(rx.detail.tag).then(() => {
                  document.dispatchEvent(
                    new CustomEvent(`${wB.EVENT_PREFIX}isDefined`, {
                      detail: { tag: rx.detail.tag }
                    })
                  );
                });
              };
            document.addEventListener(wB.MSG_CLEANUP, VX),
              document.addEventListener(`${wB.EVENT_PREFIX}addUndefinedResolver`, SO);
            const yi = new Event(`${wB.EVENT_PREFIX}updateSheet`);
            function ny(rx, Tb, lo) {
              if (
                (ZA.value.call(this, rx, Tb, lo),
                this.ownerNode &&
                  !this.ownerNode.classList.contains(wB.STYLESHEET_COMMON_CLASSNAME))
              )
                this.ownerNode.dispatchEvent(yi);
              return -1;
            }
            function Ze(rx, ZA) {
              const lo = Tb.value.call(this, rx, ZA);
              if (
                this.ownerNode &&
                !this.ownerNode.classList.contains(wB.STYLESHEET_COMMON_CLASSNAME)
              )
                this.ownerNode.dispatchEvent(yi);
              return lo;
            }
            function zO(rx) {
              if (
                (lo.value.call(this, rx),
                this.ownerNode &&
                  !this.ownerNode.classList.contains(wB.STYLESHEET_COMMON_CLASSNAME))
              )
                this.ownerNode.dispatchEvent(yi);
            }
            function Fc(rx) {
              if (
                (zC.value.call(this, rx),
                this.ownerNode &&
                  !this.ownerNode.classList.contains(wB.STYLESHEET_COMMON_CLASSNAME))
              )
                this.ownerNode.dispatchEvent(yi);
            }
            function yI() {
              const rx = () => {
                const rx = uA.get.call(this),
                  ZA = [...rx].filter(
                    (rx) =>
                      rx.ownerNode &&
                      !rx.ownerNode.classList.contains(wB.STYLESHEET_COMMON_CLASSNAME)
                  );
                return (
                  (ZA.item = (rx) => ZA[rx]), Object.setPrototypeOf(ZA, StyleSheetList.prototype)
                );
              };
              let ZA = rx();
              const Tb = {
                get: function (ZA, Tb) {
                  return rx()[Tb];
                }
              };
              return (ZA = new Proxy(ZA, Tb)), ZA;
            }
            function jG(rx) {
              if (rx !== "style") return OE.value.call(this, rx);
              const ZA = () => {
                const ZA = OE.value.call(this, rx);
                return Object.setPrototypeOf(
                  [...ZA].filter((rx) => !rx.classList.contains(wB.STYLESHEET_COMMON_CLASSNAME)),
                  NodeList.prototype
                );
              };
              let Tb = ZA();
              const lo = {
                get: function (rx, Tb) {
                  return ZA()[Number(Tb) || Tb];
                }
              };
              return (Tb = new Proxy(Tb, lo)), Tb;
            }
            function XF() {
              const rx = ZQ.get.call(this);
              return Object.setPrototypeOf(
                [...rx].filter(
                  (rx) => !rx.classList || !rx.classList.contains(wB.STYLESHEET_COMMON_CLASSNAME)
                ),
                NodeList.prototype
              );
            }
            if (
              (Object.defineProperty(
                CSSStyleSheet.prototype,
                "addRule",
                Object.assign({}, ZA, { value: ny })
              ),
              Object.defineProperty(
                CSSStyleSheet.prototype,
                "insertRule",
                Object.assign({}, Tb, { value: Ze })
              ),
              Object.defineProperty(
                CSSStyleSheet.prototype,
                "deleteRule",
                Object.assign({}, lo, { value: zO })
              ),
              Object.defineProperty(
                CSSStyleSheet.prototype,
                "removeRule",
                Object.assign({}, zC, { value: Fc })
              ),
              rx)
            )
              Object.defineProperty(
                Document.prototype,
                "styleSheets",
                Object.assign({}, uA, { get: yI })
              );
            if (XH)
              Object.defineProperty(
                Element.prototype,
                "getElementsByTagName",
                Object.assign({}, OE, { value: jG })
              );
            if (Us)
              Object.defineProperty(
                Node.prototype,
                "childNodes",
                Object.assign({}, ZQ, { get: XF })
              );
          }
          Tb.injectProxy = lo;
        },
        { k8: 1 }
      ],
      4: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.logInfoCollapsed = Tb.logWarn = Tb.logInfo = void 0);
          const wB = rx("rV"),
            lo = true,
            zC = false,
            uA = "info";
          function XH(rx, ...ZA) {
            if (zC && uA && (uA === "info" || rx === "warn"))
              chrome.runtime.sendMessage({
                type: wB.MessageType.CS_LOG,
                data: { level: rx, log: ZA }
              });
          }
          function OE(...rx) {
            if (lo) XH("info", ...rx);
          }
          function Us(...rx) {
            if (lo) XH("warn", ...rx);
          }
          function ZQ(rx, ...ZA) {
            if (lo);
          }
          (Tb.logInfo = OE), (Tb.logWarn = Us), (Tb.logInfoCollapsed = ZQ);
        },
        { rV: 7 }
      ],
      5: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.PREFIX = void 0),
            (Tb.PREFIX = "dm");
        },
        {}
      ],
      6: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }), rx("4o");
        },
        { "4o": 2 }
      ],
      7: [
        function (rx, ZA, Tb) {
          "use strict";
          var wB;
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.MessageType = void 0),
            (function (rx) {
              (rx["UI_GET_DATA"] = "ui-get-data"),
                (rx["UI_GET_DEVTOOLS_DATA"] = "ui-get-devtools-data"),
                (rx["UI_SUBSCRIBE_TO_CHANGES"] = "ui-subscribe-to-changes"),
                (rx["UI_UNSUBSCRIBE_FROM_CHANGES"] = "ui-unsubscribe-from-changes"),
                (rx["UI_CHANGE_SETTINGS"] = "ui-change-settings"),
                (rx["UI_SET_THEME"] = "ui-set-theme"),
                (rx["UI_TOGGLE_ACTIVE_TAB"] = "ui-toggle-active-tab"),
                (rx["UI_MARK_NEWS_AS_READ"] = "ui-mark-news-as-read"),
                (rx["UI_MARK_NEWS_AS_DISPLAYED"] = "ui-mark-news-as-displayed"),
                (rx["UI_LOAD_CONFIG"] = "ui-load-config"),
                (rx["UI_APPLY_DEV_DYNAMIC_THEME_FIXES"] = "ui-apply-dev-dynamic-theme-fixes"),
                (rx["UI_RESET_DEV_DYNAMIC_THEME_FIXES"] = "ui-reset-dev-dynamic-theme-fixes"),
                (rx["UI_APPLY_DEV_INVERSION_FIXES"] = "ui-apply-dev-inversion-fixes"),
                (rx["UI_RESET_DEV_INVERSION_FIXES"] = "ui-reset-dev-inversion-fixes"),
                (rx["UI_APPLY_DEV_STATIC_THEMES"] = "ui-apply-dev-static-themes"),
                (rx["UI_RESET_DEV_STATIC_THEMES"] = "ui-reset-dev-static-themes"),
                (rx["UI_SAVE_FILE"] = "ui-save-file"),
                (rx["UI_REQUEST_EXPORT_CSS"] = "ui-request-export-css"),
                (rx["UI_COLOR_SCHEME_CHANGE"] = "ui-color-scheme-change"),
                (rx["BG_CHANGES"] = "bg-changes"),
                (rx["BG_ADD_CSS_FILTER"] = "bg-add-css-filter"),
                (rx["BG_ADD_STATIC_THEME"] = "bg-add-static-theme"),
                (rx["BG_ADD_SVG_FILTER"] = "bg-add-svg-filter"),
                (rx["BG_ADD_DYNAMIC_THEME"] = "bg-add-dynamic-theme"),
                (rx["BG_EXPORT_CSS"] = "bg-export-css"),
                (rx["BG_UNSUPPORTED_SENDER"] = "bg-unsupported-sender"),
                (rx["BG_CLEAN_UP"] = "bg-clean-up"),
                (rx["BG_RELOAD"] = "bg-reload"),
                (rx["BG_FETCH_RESPONSE"] = "bg-fetch-response"),
                (rx["BG_UI_UPDATE"] = "bg-ui-update"),
                (rx["BG_CSS_UPDATE"] = "bg-css-update"),
                (rx["CS_COLOR_SCHEME_CHANGE"] = "cs-color-scheme-change"),
                (rx["CS_FRAME_CONNECT"] = "cs-frame-connect"),
                (rx["CS_FRAME_FORGET"] = "cs-frame-forget"),
                (rx["CS_FRAME_FREEZE"] = "cs-frame-freeze"),
                (rx["CS_FRAME_RESUME"] = "cs-frame-resume"),
                (rx["CS_EXPORT_CSS_RESPONSE"] = "cs-export-css-response"),
                (rx["CS_FETCH"] = "cs-fetch"),
                (rx["CS_DARK_THEME_DETECTED"] = "cs-dark-theme-detected"),
                (rx["CS_DARK_THEME_NOT_DETECTED"] = "cs-dark-theme-not-detected"),
                (rx["CS_LOG"] = "cs-log");
            })((wB = Tb.MessageType || (Tb.MessageType = {})));
        },
        {}
      ],
      8: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }), rx("t5");
        },
        { t5: 6 }
      ]
    },
    {},
    [8]
  );
}

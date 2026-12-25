if (/(^|\.)codeforces\.com$/i.test(location.hostname)) {
  chrome.storage.local.get({ enabled: true }, function (result) {
    if (result.enabled === false) return;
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
          { "1p": 3 }
        ],
        2: [
          function (rx, ZA, Tb) {
            "use strict";
            Object.defineProperty(Tb, "__esModule", { value: true });
            const wB = rx("TD");
            if (
              document.documentElement instanceof HTMLHtmlElement &&
              matchMedia("(prefers-color-scheme: dark)").matches &&
              !document.querySelector(wB.STYLESHEET_FALLBACK_SELECTOR)
            ) {
              const rx =
                  'html, body, body :not(iframe):not(div[style^="position:absolute;top:0;left:-"]) { background-color: #181a1b !important; border-color: #776e62 !important; color: #e8e6e3 !important; } html, body { opacity: 1 !important; transition: none !important; }',
                ZA = document.createElement("style");
              if (
                (ZA.classList.add(wB.STYLESHEET_COMMON_CLASSNAME),
                ZA.classList.add(wB.STYLESHEET_FALLBACK_SELECTOR.substring(1)),
                (ZA.media = "screen"),
                (ZA.textContent = rx),
                document.head)
              )
                document.head.append(ZA);
              else {
                const rx = document.documentElement;
                rx.append(ZA);
                const Tb = new MutationObserver(() => {
                  if (document.head)
                    if ((Tb.disconnect(), ZA.isConnected)) document.head.append(ZA);
                });
                Tb.observe(rx, { childList: true });
              }
            }
          },
          { TD: 1 }
        ],
        3: [
          function (rx, ZA, Tb) {
            "use strict";
            Object.defineProperty(Tb, "__esModule", { value: true }),
              (Tb.PREFIX = void 0),
              (Tb.PREFIX = "dm");
          },
          {}
        ],
        4: [
          function (rx, ZA, Tb) {
            "use strict";
            Object.defineProperty(Tb, "__esModule", { value: true }), rx("Dk");
          },
          { Dk: 2 }
        ]
      },
      {},
      [4]
    );
  });
}

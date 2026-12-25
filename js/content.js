if (/(^|\.)codeforces\.com$/i.test(location.hostname) && !window.__darkforcesContentLoaded) {
  window.__darkforcesContentLoaded = true;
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
        { "1p": 29 }
      ],
      2: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true });
          const wB = rx("TD"),
            lo = rx("Dk"),
            zC = rx("k8"),
            uA = rx("rV");
          let started = false;
          function OE() {
            (0, uA.removeNode)(document.querySelector(wB.STYLESHEET_FALLBACK_SELECTOR));
          }
          function stop() {
            started = false;
            (0, zC.removeDynamicTheme)();
            OE();
          }
          async function XH(rx) {
            if (rx && rx.action === "cleanStyle") stop();
          }
          async function Us() {
            if (!started) return;
            let rx = null;
            for (let attempt = 0; attempt < 12 && !rx && started; attempt++) {
              try {
                rx = await chrome.runtime.sendMessage({ action: "getStyle" });
              } catch (error) {
                rx = null;
              }
              if (!rx && started) {
                await new Promise((resolve) => setTimeout(resolve, attempt === 0 ? 10 : 100));
              }
            }
            if (!started) return;
            if (rx) {
              const ZA = window.top === window;
              (0, zC.createOrUpdateDynamicTheme)(lo.DEFAULT_THEME, rx, ZA);
            } else OE();
          }
          function start() {
            if (started) return;
            started = true;
            Us();
          }
          chrome.runtime.onMessage.addListener(XH);
          chrome.storage.local.get({ enabled: true }, (result) => {
            if (result.enabled !== false) start();
          });
          chrome.storage.onChanged.addListener((changes, areaName) => {
            if (areaName === "local" && changes.enabled) {
              if (changes.enabled.newValue === false) stop();
              else start();
            }
          });
        },
        { TD: 1, Dk: 20, k8: 7, rV: 18 }
      ],
      3: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.createAdoptedStyleSheetOverride = void 0);
          const wB = rx("4o"),
            lo = new WeakMap(),
            zC = new WeakSet();
          function uA(rx) {
            let ZA = false;
            function Tb(ZA, Tb) {
              const wB = [...rx.adoptedStyleSheets],
                lo = wB.indexOf(ZA),
                zC = wB.indexOf(Tb);
              if (lo === zC - 1) return;
              if (zC >= 0) wB.splice(zC, 1);
              wB.splice(lo + 1, 0, Tb), (rx.adoptedStyleSheets = wB);
            }
            function uA() {
              ZA = true;
              const Tb = [...rx.adoptedStyleSheets];
              rx.adoptedStyleSheets.forEach((rx) => {
                if (zC.has(rx)) {
                  const ZA = Tb.indexOf(rx);
                  if (ZA >= 0) Tb.splice(ZA, 1);
                  lo.delete(rx), zC.delete(rx);
                }
              }),
                (rx.adoptedStyleSheets = Tb);
            }
            function XH(uA, XH) {
              rx.adoptedStyleSheets.forEach((rx) => {
                if (zC.has(rx)) return;
                const OE = rx.rules,
                  Us = new CSSStyleSheet();
                function ZQ() {
                  for (let rx = Us.cssRules.length - 1; rx >= 0; rx--) Us.deleteRule(rx);
                  return Tb(rx, Us), lo.set(rx, Us), zC.add(Us), Us;
                }
                const VX = (0, wB.createStyleSheetModifier)();
                VX.modifySheet({
                  prepareSheet: ZQ,
                  sourceCSSRules: OE,
                  theme: uA,
                  ignoreImageAnalysis: XH,
                  force: false,
                  isAsyncCancelled: () => ZA
                });
              });
            }
            return { render: XH, destroy: uA };
          }
          Tb.createAdoptedStyleSheetOverride = uA;
        },
        { "4o": 14 }
      ],
      4: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.replaceCSSFontFace =
              Tb.removeCSSComments =
              Tb.replaceCSSRelativeURLsWithAbsolute =
              Tb.getCSSBaseBath =
              Tb.getCSSURLValue =
              Tb.cssImportRegex =
              Tb.cssURLRegex =
              Tb.iterateCSSDeclarations =
              Tb.iterateCSSRules =
                void 0);
          const wB = rx("t5"),
            lo = rx("Cc"),
            zC = rx("LI"),
            uA = rx("KT");
          function XH(rx, ZA, Tb) {
            (0, wB.forEach)(rx, (rx) => {
              if (rx.selectorText) ZA(rx);
              else if (rx.href)
                try {
                  XH(rx.styleSheet.cssRules, ZA, Tb);
                } catch (rx) {
                  (0, uA.logInfo)(`Found a non-loaded link.`), Tb && Tb();
                }
              else if (rx.media) {
                const wB = Array.from(rx.media),
                  lo = wB.some(
                    (rx) => rx.startsWith("screen") || rx.startsWith("all") || rx.startsWith("(")
                  ),
                  zC = wB.some((rx) => rx.startsWith("print") || rx.startsWith("speech"));
                if (lo || !zC) XH(rx.cssRules, ZA, Tb);
              } else if (rx.conditionText) {
                if (CSS.supports(rx.conditionText)) XH(rx.cssRules, ZA, Tb);
              } else (0, uA.logWarn)(`CSSRule type not supported`, rx);
            });
          }
          Tb.iterateCSSRules = XH;
          const OE = [
              "background",
              "border",
              "border-color",
              "border-bottom",
              "border-left",
              "border-right",
              "border-top",
              "outline",
              "outline-color"
            ],
            Us = lo.isSafari
              ? OE.map((rx) => {
                  const ZA = new RegExp(`${rx}:\\s*(.*?)\\s*;`);
                  return [rx, ZA];
                })
              : null;
          function ZQ(rx, ZA) {
            (0, wB.forEach)(rx, (Tb) => {
              const wB = rx.getPropertyValue(Tb).trim();
              if (!wB) return;
              ZA(Tb, wB);
            });
            const Tb = rx.cssText;
            if (Tb.includes("var("))
              if (lo.isSafari)
                Us.forEach(([rx, wB]) => {
                  const lo = Tb.match(wB);
                  if (lo && lo[1]) {
                    const Tb = lo[1].trim();
                    ZA(rx, Tb);
                  }
                });
              else
                OE.forEach((Tb) => {
                  const wB = rx.getPropertyValue(Tb);
                  if (wB && wB.includes("var(")) ZA(Tb, wB);
                });
          }
          function VX(rx) {
            return rx
              .trim()
              .replace(/[\n\r\\]+/g, "")
              .replace(/^url\((.*)\)$/, "$1")
              .trim()
              .replace(/^"(.*)"$/, "$1")
              .replace(/^'(.*)'$/, "$1")
              .replace(/(?:\\(.))/g, "$1");
          }
          function SO(rx) {
            const ZA = (0, zC.parseURL)(rx);
            return `${ZA.origin}${ZA.pathname.replace(/\?.*$/, "").replace(/(\/)([^\/]+)$/i, "$1")}`;
          }
          function yi(rx, ZA) {
            return rx.replace(Tb.cssURLRegex, (rx) => {
              const Tb = VX(rx);
              try {
                return `url('${(0, zC.getAbsoluteURL)(ZA, Tb)}')`;
              } catch (ZA) {
                return (
                  (0, uA.logWarn)("Not able to replace relative URL with Absolute URL, skipping"),
                  rx
                );
              }
            });
          }
          (Tb.iterateCSSDeclarations = ZQ),
            (Tb.cssURLRegex = /url\((('.*?')|(".*?")|([^\)]*?))\)/g),
            (Tb.cssImportRegex = /@import\s*(url\()?(('.+?')|(".+?")|([^\)]*?))\)? ?(screen)?;?/gi),
            (Tb.getCSSURLValue = VX),
            (Tb.getCSSBaseBath = SO),
            (Tb.replaceCSSRelativeURLsWithAbsolute = yi);
          const ny = /\/\*[\s\S]*?\*\//g;
          function Ze(rx) {
            return rx.replace(ny, "");
          }
          Tb.removeCSSComments = Ze;
          const zO = /@font-face\s*{[^}]*}/g;
          function Fc(rx) {
            return rx.replace(zO, "");
          }
          Tb.replaceCSSFontFace = Fc;
        },
        { t5: 30, Cc: 40, LI: 45, KT: 19 }
      ],
      5: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.combineFixes = Tb.findRelevantFix = void 0);
          const wB = rx("KT"),
            lo = rx("LI");
          function zC(rx, ZA) {
            if (!Array.isArray(ZA) || ZA.length === 0 || ZA[0].url[0] !== "*")
              return (
                (0, wB.logWarn)("selectRelevantFix() failed to construct a single fix", rx, ZA),
                null
              );
            let Tb = 0,
              zC = null;
            for (let wB = 1; wB < ZA.length; wB++)
              if ((0, lo.isURLInList)(rx, ZA[wB].url)) {
                const rx = ZA[wB].url[0].length;
                if (zC === null || Tb < rx) (Tb = rx), (zC = wB);
              }
            return zC;
          }
          function uA(rx) {
            if (rx.length === 0 || rx[0].url[0] !== "*")
              return (0, wB.logWarn)("combineFixes() failed to construct a single fix", rx), null;
            function ZA(rx) {
              return rx.filter(Boolean).flat();
            }
            return {
              url: [],
              invert: ZA(rx.map((rx) => rx.invert)),
              css: rx
                .map((rx) => rx.css)
                .filter(Boolean)
                .join("\n"),
              ignoreInlineStyle: ZA(rx.map((rx) => rx.ignoreInlineStyle)),
              ignoreImageAnalysis: ZA(rx.map((rx) => rx.ignoreImageAnalysis)),
              disableStyleSheetsProxy: rx.some((rx) => rx.disableStyleSheetsProxy)
            };
          }
          (Tb.findRelevantFix = zC), (Tb.combineFixes = uA);
        },
        { LI: 45, KT: 19 }
      ],
      6: [
        function (rx, ZA, Tb) {
          "use strict";
          var wB =
            (void 0 && (void 0).__importDefault) ||
            function (rx) {
              return rx && rx.__esModule ? rx : { default: rx };
            };
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.cleanImageProcessingCache =
              Tb.getFilteredImageDataURL =
              Tb.getImageDetails =
                void 0);
          const lo = rx("fm"),
            zC = rx("FZ"),
            uA = rx("DX"),
            XH = rx("n"),
            OE = rx("KT"),
            Us = wB(rx("hP")),
            ZQ = rx("NQ"),
            VX = new Us.default();
          async function SO(rx) {
            return new Promise(async (ZA, Tb) => {
              let wB;
              if (rx.startsWith("data:")) wB = rx;
              else
                try {
                  wB = await yi(rx);
                } catch (rx) {
                  return void Tb(rx);
                }
              try {
                const Tb = await ny(wB);
                VX.addToQueue(() => {
                  ZA(
                    Object.assign(
                      { src: rx, dataURL: wB, width: Tb.naturalWidth, height: Tb.naturalHeight },
                      yU(Tb)
                    )
                  );
                });
              } catch (rx) {
                Tb(rx);
              }
            });
          }
          async function yi(rx) {
            const ZA = new URL(rx);
            if (ZA.origin === location.origin) return await (0, XH.loadAsDataURL)(rx);
            return await (0, zC.bgFetch)({ url: rx, responseType: "data-url" });
          }
          async function ny(rx) {
            return new Promise((ZA, Tb) => {
              const wB = new Image();
              (wB.onload = () => ZA(wB)),
                (wB.onerror = () => Tb(`Unable to load image ${rx}`)),
                (wB.src = rx);
            });
          }
          Tb.getImageDetails = SO;
          const Ze = 32 * 32;
          let zO, Fc;
          function yI() {
            const rx = Ze,
              ZA = Ze;
            (zO = document.createElement("canvas")),
              (zO.width = rx),
              (zO.height = ZA),
              (Fc = zO.getContext("2d", { willReadFrequently: true })),
              (Fc.imageSmoothingEnabled = false);
          }
          function jG() {
            (zO = null), (Fc = null);
          }
          const XF = 5 * 1024 * 1024;
          function yU(rx) {
            if (!zO) yI();
            const { naturalWidth: ZA, naturalHeight: Tb } = rx;
            if (Tb === 0 || ZA === 0)
              return (
                (0, OE.logWarn)(`logWarn(Image is empty ${rx.currentSrc})`),
                {
                  isDark: false,
                  isLight: false,
                  isTransparent: false,
                  isLarge: false,
                  isTooLarge: false
                }
              );
            const wB = ZA * Tb * 4;
            if (wB > XF)
              return (
                (0, OE.logInfo)("Skipped large image analyzing(Larger than 5mb in memory)"),
                {
                  isDark: false,
                  isLight: false,
                  isTransparent: false,
                  isLarge: false,
                  isTooLarge: true
                }
              );
            const lo = ZA * Tb,
              zC = Math.min(1, Math.sqrt(Ze / lo)),
              XH = Math.ceil(ZA * zC),
              Us = Math.ceil(Tb * zC);
            Fc.clearRect(0, 0, XH, Us), Fc.drawImage(rx, 0, 0, ZA, Tb, 0, 0, XH, Us);
            const ZQ = Fc.getImageData(0, 0, XH, Us),
              VX = ZQ.data,
              SO = 0.05,
              yi = 0.4,
              ny = 0.7;
            let jG = 0,
              yU = 0,
              QG = 0,
              dS,
              FW,
              nm,
              uq,
              EZ,
              UI,
              iO,
              TE;
            for (nm = 0; nm < Us; nm++)
              for (FW = 0; FW < XH; FW++)
                if (
                  ((dS = 4 * (nm * XH + FW)),
                  (uq = VX[dS + 0]),
                  (EZ = VX[dS + 1]),
                  (UI = VX[dS + 2]),
                  (iO = VX[dS + 3]),
                  iO / 255 < SO)
                )
                  jG++;
                else {
                  if (((TE = (0, uA.getSRGBLightness)(uq, EZ, UI)), TE < yi)) yU++;
                  if (TE > ny) QG++;
                }
            const vr = XH * Us,
              QW = vr - jG,
              Sg = 0.7,
              YA = 0.7,
              ij = 0.1,
              Re = 800 * 600;
            return {
              isDark: yU / QW >= Sg,
              isLight: QG / QW >= YA,
              isTransparent: jG / vr >= ij,
              isLarge: lo >= Re,
              isTooLarge: false
            };
          }
          function QG({ dataURL: rx, width: ZA, height: Tb }, wB) {
            const zC = (0, lo.getSVGFilterMatrixValue)(wB),
              uA = [
                `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${ZA}" height="${Tb}">`,
                "<defs>",
                `<filter id="${ZQ.IMG_FILTER_ID}">`,
                `<feColorMatrix type="matrix" values="${zC}" />`,
                "</filter>",
                "</defs>",
                `<image width="${ZA}" height="${Tb}" filter="url(#${ZQ.IMG_FILTER_ID})" xlink:href="${rx}" />`,
                "</svg>"
              ].join("");
            return `data:image/svg+xml;base64,${btoa(uA)}`;
          }
          function dS() {
            VX && VX.stopQueue(), jG();
          }
          (Tb.getFilteredImageDataURL = QG), (Tb.cleanImageProcessingCache = dS);
        },
        { NQ: 1, fm: 23, hP: 31, DX: 33, n: 38, KT: 19, FZ: 12 }
      ],
      7: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.cleanDynamicThemeCache =
              Tb.removeDynamicTheme =
              Tb.createOrUpdateDynamicThemeInternal =
              Tb.createOrUpdateDynamicTheme =
                void 0);
          const wB = rx("x1"),
            lo = rx("rf"),
            zC = rx("Ai"),
            uA = rx("Cp"),
            XH = rx("Jd"),
            OE = rx("t5"),
            Us = rx("Pj"),
            ZQ = rx("KT"),
            VX = rx("Dp"),
            SO = rx("aP"),
            yi = rx("uN"),
            ny = rx("JW"),
            Ze = rx("9C"),
            zO = rx("ja"),
            Fc = rx("2P"),
            yI = rx("Cc"),
            jG = rx("DX"),
            XF = rx("LI"),
            yU = rx("Zq"),
            QG = rx("MV"),
            dS = rx("To"),
            FW = rx("NQ"),
            nm = rx("5f"),
            uq = false,
            EZ = (0, zO.generateUID)(),
            UI = new Map(),
            iO = [];
          let TE = null,
            vr = null,
            QW = null,
            Sg = [],
            YA = [];
          function ij(rx, ZA = document.head || document) {
            let Tb = ZA.querySelector(rx);
            if (!Tb)
              (Tb = document.createElement("style")),
                Tb.classList.add(FW.STYLESHEET_COMMON_CLASSNAME),
                Tb.classList.add(rx.substring(1)),
                (Tb.media = "screen"),
                (Tb.textContent = "");
            return Tb;
          }
          function Re(rx) {
            (0, ZQ.logInfo)("MV3 proxy injector: regular path attempts to inject...");
            const ZA = document.createElement("script");
            (ZA.src = chrome.runtime.getURL("js/proxy.js")),
              (ZA.dataset.arg = JSON.stringify(rx)),
              document.head.prepend(ZA);
          }
          const oD = new Map();
          function sy(rx, ZA) {
            oD.has(ZA) && oD.get(ZA).stop(), oD.set(ZA, (0, Us.watchForNodePosition)(rx, "head"));
          }
          function Ex() {
            (0, OE.forEach)(oD.values(), (rx) => rx.stop()), oD.clear();
          }
          function d() {
            const rx = ij(FW.STYLESHEET_FALLBACK_SELECTOR, document);
            (rx.textContent = (0, zC.getModifiedFallbackStyle)(TE, { strict: true })),
              document.head.insertBefore(rx, document.head.firstChild),
              sy(rx, "fallback");
            const ZA = ij(FW.STYLESHEET_USER_AGENT_SELECTOR);
            (ZA.textContent = (0, zC.getModifiedUserAgentStyle)(TE, QW, TE.styleSystemControls)),
              document.head.insertBefore(ZA, rx.nextSibling),
              sy(ZA, "user-agent");
            const Tb = ij(FW.STYLESHEET_TEXT_SELECTOR);
            if (TE.useFont || TE.textStroke > 0) Tb.textContent = (0, Ze.createTextStyle)(TE);
            else Tb.textContent = "";
            document.head.insertBefore(Tb, rx.nextSibling), sy(Tb, "text");
            const lo = ij(FW.STYLESHEET_INVERT_SELECTOR);
            if (vr && Array.isArray(vr.invert) && vr.invert.length > 0)
              lo.textContent = [
                `${vr.invert.join(", ")} {`,
                `    filter: ${(0, yi.getCSSFilterValue)(Object.assign(Object.assign({}, TE), { contrast: TE.mode === 0 ? TE.contrast : (0, SO.clamp)(TE.contrast - 10, 0, 100) }))} !important;`,
                "}"
              ].join("\n");
            else lo.textContent = "";
            document.head.insertBefore(lo, Tb.nextSibling), sy(lo, "invert");
            const uA = ij(FW.STYLESHEET_INLINE_SELECTOR);
            (uA.textContent = (0, wB.getInlineOverrideStyle)()),
              document.head.insertBefore(uA, lo.nextSibling),
              sy(uA, "inline");
            const XH = ij(FW.STYLESHEET_OVERRIDE_SELECTOR);
            (XH.textContent = vr && vr.css ? bb(vr.css) : ""),
              document.head.appendChild(XH),
              sy(XH, "override");
            const OE = ij(FW.STYLESHEET_VARIABLES_SELECTOR),
              Us = (0, zC.getSelectionColor)(TE),
              {
                darkSchemeBackgroundColor: ZQ,
                darkSchemeTextColor: VX,
                lightSchemeBackgroundColor: zO,
                lightSchemeTextColor: Fc,
                mode: yI
              } = TE;
            let XF = yI === 0 ? zO : ZQ,
              yU = yI === 0 ? Fc : VX;
            (XF = (0, ny.modifyBackgroundColor)((0, jG.parseColorWithCache)(XF), TE)),
              (yU = (0, ny.modifyForegroundColor)((0, jG.parseColorWithCache)(yU), TE)),
              (OE.textContent = [
                `:root {`,
                `   --${FW.ROOT_VARS_PREFIX}-neutral-background: ${XF};`,
                `   --${FW.ROOT_VARS_PREFIX}-neutral-text: ${yU};`,
                `   --${FW.ROOT_VARS_PREFIX}-selection-background: ${Us.backgroundColorSelection};`,
                `   --${FW.ROOT_VARS_PREFIX}-selection-text: ${Us.foregroundColorSelection};`,
                `}`
              ].join("\n")),
              document.head.insertBefore(OE, uA.nextSibling),
              sy(OE, "variables");
            const QG = ij(FW.STYLESHEET_ROOT_VARS_SELECTOR);
            document.head.insertBefore(QG, OE.nextSibling);
            const dS = !(vr && vr.disableStyleSheetsProxy);
            Re(dS), document.dispatchEvent(new CustomEvent(nm.EVENT_ARG, { detail: dS }));
          }
          const KO = new Set();
          function aB(rx) {
            const ZA = ij(FW.STYLESHEET_INLINE_SELECTOR, rx);
            (ZA.textContent = (0, wB.getInlineOverrideStyle)()), rx.insertBefore(ZA, rx.firstChild);
            const Tb = ij(FW.STYLESHEET_OVERRIDE_SELECTOR, rx);
            (Tb.textContent = vr && vr.css ? bb(vr.css) : ""), rx.insertBefore(Tb, ZA.nextSibling);
            const lo = ij(FW.STYLESHEET_INVERT_SELECTOR, rx);
            if (vr && Array.isArray(vr.invert) && vr.invert.length > 0)
              lo.textContent = [
                `${vr.invert.join(", ")} {`,
                `    filter: ${(0, yi.getCSSFilterValue)(Object.assign(Object.assign({}, TE), { contrast: TE.mode === 0 ? TE.contrast : (0, SO.clamp)(TE.contrast - 10, 0, 100) }))} !important;`,
                "}"
              ].join("\n");
            else lo.textContent = "";
            rx.insertBefore(lo, Tb.nextSibling), KO.add(rx);
          }
          function bb(rx) {
            return rx.replace(/\${(.+?)}/g, (rx, ZA) => {
              const Tb = (0, jG.parseColorWithCache)(ZA);
              if (Tb) return (0, ny.modifyColor)(Tb, TE);
              return (0, ZQ.logWarn)("Couldn't parse CSSTemplate's color."), ZA;
            });
          }
          function IG() {
            const rx = document.querySelector(FW.STYLESHEET_FALLBACK_SELECTOR);
            if (rx) rx.textContent = "";
          }
          function wJ() {
            NF();
            const rx = (0, uA.getManageableStyles)(document),
              ZA = rx.filter((rx) => !UI.has(rx)).map((rx) => vu(rx));
            ZA.map((rx) => rx.details({ secondRound: false }))
              .filter((rx) => rx && rx.rules.length > 0)
              .forEach((rx) => {
                yU.variablesStore.addRulesForMatching(rx.rules);
              }),
              yU.variablesStore.matchVariablesAndDependants(),
              yU.variablesStore.setOnRootVariableChange(() => {
                const rx = ij(FW.STYLESHEET_ROOT_VARS_SELECTOR);
                yU.variablesStore.putRootVars(rx, TE);
              });
            const Tb = ij(FW.STYLESHEET_ROOT_VARS_SELECTOR);
            if (
              (yU.variablesStore.putRootVars(Tb, TE),
              UI.forEach((rx) => rx.render(TE, Sg)),
              YU.size === 0)
            )
              IG();
            ZA.forEach((rx) => rx.watch());
            const lo = (0, OE.toArray)(document.querySelectorAll(wB.INLINE_STYLE_SELECTOR));
            (0, Us.iterateShadowHosts)(document.documentElement, (rx) => {
              aB(rx.shadowRoot);
              const ZA = rx.shadowRoot.querySelectorAll(wB.INLINE_STYLE_SELECTOR);
              if (ZA.length > 0) (0, OE.push)(lo, ZA);
            }),
              lo.forEach((rx) => (0, wB.overrideInlineStyle)(rx, TE, YA, Sg)),
              nK(document);
          }
          let JE = 0;
          const YU = new Set();
          function vu(rx) {
            const ZA = ++JE;
            function Tb() {
              if (!(0, Us.isDOMReady)() || !(0, QG.documentIsVisible)()) {
                YU.add(ZA), (0, ZQ.logInfo)(`Current amount of styles loading: ${YU.size}`);
                const rx = document.querySelector(FW.STYLESHEET_FALLBACK_SELECTOR);
                if (!rx.textContent)
                  rx.textContent = (0, zC.getModifiedFallbackStyle)(TE, { strict: false });
              }
            }
            function wB() {
              if (
                (YU.delete(ZA),
                (0, ZQ.logInfo)(`Removed loadingStyle ${ZA}, now awaiting: ${YU.size}`),
                (0, ZQ.logInfo)(`To-do to be loaded`, YU),
                YU.size === 0 && (0, Us.isDOMReady)())
              )
                IG();
            }
            function lo() {
              const rx = XH.details({ secondRound: true });
              if (!rx) return;
              yU.variablesStore.addRulesForMatching(rx.rules),
                yU.variablesStore.matchVariablesAndDependants(),
                XH.render(TE, Sg);
            }
            (0, ZQ.logInfo)(`New manager for element, with loadingStyleID ${ZA}`, rx);
            const XH = (0, uA.manageStyle)(rx, { update: lo, loadingStart: Tb, loadingEnd: wB });
            return UI.set(rx, XH), XH;
          }
          function xh(rx) {
            const ZA = UI.get(rx);
            if (ZA) ZA.destroy(), UI.delete(rx);
          }
          const uH = (0, VX.throttle)((rx) => {
              UI.forEach((rx) => rx.render(TE, Sg)),
                iO.forEach((rx) => rx.render(TE, Sg)),
                rx && rx();
            }),
            NF = function () {
              uH.cancel();
            };
          function tv() {
            if (YU.size === 0) return void IG();
            (0, ZQ.logWarn)(`DOM is ready, but still have styles being loaded.`, YU);
          }
          function Xo() {
            wJ(), jT();
          }
          function eU() {
            if ((d(), !(0, QG.documentIsVisible)() && !TE.immediateModify))
              (0, QG.setDocumentVisibilityListener)(Xo);
            else Xo();
            (0, lo.changeMetaThemeColorWhenAvailable)(TE);
          }
          function nK(rx) {
            try {
              if (Array.isArray(rx.adoptedStyleSheets))
                if (rx.adoptedStyleSheets.length > 0) {
                  const ZA = (0, Fc.createAdoptedStyleSheetOverride)(rx);
                  iO.push(ZA), ZA.render(TE, Sg);
                }
            } catch (rx) {
              (0, ZQ.logWarn)("Error occurred in handleAdoptedStyleSheets: ", rx);
            }
          }
          function jT() {
            const rx = Array.from(UI.keys());
            (0, XH.watchForStyleChanges)(
              rx,
              ({ created: rx, updated: ZA, removed: Tb, moved: wB }) => {
                const lo = Tb,
                  zC = rx
                    .concat(ZA)
                    .concat(wB)
                    .filter((rx) => !UI.has(rx)),
                  uA = wB.filter((rx) => UI.has(rx));
                (0, ZQ.logInfo)(`Styles to be removed:`, lo), lo.forEach((rx) => xh(rx));
                const XH = zC.map((rx) => vu(rx));
                XH.map((rx) => rx.details({ secondRound: false }))
                  .filter((rx) => rx && rx.rules.length > 0)
                  .forEach((rx) => {
                    yU.variablesStore.addRulesForMatching(rx.rules);
                  }),
                  yU.variablesStore.matchVariablesAndDependants(),
                  XH.forEach((rx) => rx.render(TE, Sg)),
                  XH.forEach((rx) => rx.watch()),
                  uA.forEach((rx) => UI.get(rx).restore());
              },
              (rx) => {
                aB(rx), nK(rx);
              }
            ),
              (0, wB.watchForInlineStyles)(
                (rx) => {
                  if (
                    ((0, wB.overrideInlineStyle)(rx, TE, YA, Sg), rx === document.documentElement)
                  ) {
                    const ZA = rx.getAttribute("style") || "";
                    if (ZA.includes("--")) {
                      yU.variablesStore.matchVariablesAndDependants();
                      const rx = ij(FW.STYLESHEET_ROOT_VARS_SELECTOR.substring(1));
                      yU.variablesStore.putRootVars(rx, TE);
                    }
                  }
                },
                (rx) => {
                  aB(rx);
                  const ZA = rx.querySelectorAll(wB.INLINE_STYLE_SELECTOR);
                  if (ZA.length > 0)
                    (0, OE.forEach)(ZA, (rx) => (0, wB.overrideInlineStyle)(rx, TE, YA, Sg));
                }
              ),
              (0, Us.addDOMReadyListener)(tv);
          }
          function ba() {
            UI.forEach((rx) => rx.pause()),
              Ex(),
              (0, XH.stopWatchingForStyleChanges)(),
              (0, wB.stopWatchingForInlineStyles)(),
              (0, Us.removeDOMReadyListener)(tv),
              (0, Us.cleanReadyStateCompleteListeners)();
          }
          let fL;
          function ar() {
            const rx = document.createElement("meta");
            (rx.name = FW.META_PROPERTY), (rx.content = EZ), document.head.appendChild(rx);
          }
          function GW() {
            const rx = document.querySelector(`meta[name="${FW.META_PROPERTY}"]`);
            if (rx) {
              if (rx.content !== EZ) return true;
              return false;
            }
            return ar(), false;
          }
          function nx(rx, ZA) {
            if (!ZA) return null;
            if (ZA.length === 0 || ZA[0].url[0] !== "*")
              return (
                (0, ZQ.logWarn)("selectRelevantFix() failed to construct a single fix", rx, ZA),
                null
              );
            const Tb = (0, dS.findRelevantFix)(rx, ZA);
            return Tb ? (0, dS.combineFixes)([ZA[0], ZA[Tb]]) : ZA[0];
          }
          function hQ(rx, ZA, Tb) {
            const wB = nx(document.location.href, ZA);
            yc(rx, wB, Tb);
          }
          function yc(rx, ZA, Tb) {
            if (((TE = rx), (vr = ZA), vr))
              (Sg = Array.isArray(vr.ignoreImageAnalysis) ? vr.ignoreImageAnalysis : []),
                (YA = Array.isArray(vr.ignoreInlineStyle) ? vr.ignoreInlineStyle : []);
            else (Sg = []), (YA = []);
            if (TE.immediateModify) (0, Us.setIsDOMReady)(() => true);
            if (((QW = Tb), document.head)) {
              if (GW()) return void et();
              eU();
            } else {
              if (!yI.isFirefox) {
                const rx = ij(FW.STYLESHEET_FALLBACK_SELECTOR);
                document.documentElement.appendChild(rx),
                  (rx.textContent = (0, zC.getModifiedFallbackStyle)(TE, { strict: true }));
              }
              const rx = new MutationObserver(() => {
                if (document.head) {
                  if ((rx.disconnect(), GW())) return void et();
                  eU();
                }
              });
              rx.observe(document, { childList: true, subtree: true });
            }
          }
          function bs() {
            document.dispatchEvent(new CustomEvent(FW.MSG_CLEANUP)),
              (0, Us.removeNode)(document.head.querySelector(FW.PROXY_SELECTOR));
          }
          function et() {
            if (
              (yJ(),
              (0, Us.removeNode)(document.querySelector(FW.STYLESHEET_FALLBACK_SELECTOR)),
              document.head)
            )
              (0, lo.restoreMetaThemeColor)(),
                (0, Us.removeNode)(document.head.querySelector(FW.STYLESHEET_USER_AGENT_SELECTOR)),
                (0, Us.removeNode)(document.head.querySelector(FW.STYLESHEET_TEXT_SELECTOR)),
                (0, Us.removeNode)(document.head.querySelector(FW.STYLESHEET_INVERT_SELECTOR)),
                (0, Us.removeNode)(document.head.querySelector(FW.STYLESHEET_INLINE_SELECTOR)),
                (0, Us.removeNode)(document.head.querySelector(FW.STYLESHEET_OVERRIDE_SELECTOR)),
                (0, Us.removeNode)(document.head.querySelector(FW.STYLESHEET_VARIABLES_SELECTOR)),
                (0, Us.removeNode)(document.head.querySelector(FW.STYLESHEET_ROOT_VARS_SELECTOR)),
                (0, Us.removeNode)(document.head.querySelector(`meta[name="${FW.META_PROPERTY}"]`)),
                bs();
            KO.forEach((rx) => {
              (0, Us.removeNode)(rx.querySelector(FW.STYLESHEET_INLINE_SELECTOR)),
                (0, Us.removeNode)(rx.querySelector(FW.STYLESHEET_OVERRIDE_SELECTOR));
            }),
              KO.clear(),
              (0, OE.forEach)(UI.keys(), (rx) => xh(rx)),
              YU.clear(),
              (0, uA.cleanLoadingLinks)(),
              (0, OE.forEach)(
                document.querySelectorAll("." + FW.STYLESHEET_COMMON_CLASSNAME),
                Us.removeNode
              ),
              iO.forEach((rx) => {
                rx.destroy();
              }),
              iO.splice(0),
              fL && fL.disconnect();
          }
          function yJ() {
            yU.variablesStore.clear(),
              XF.parsedURLCache.clear(),
              (0, QG.removeDocumentVisibilityListener)(),
              NF(),
              ba(),
              (0, zC.cleanModificationCache)(),
              (0, jG.clearColorCache)();
          }
          (Tb.createOrUpdateDynamicTheme = hQ),
            (Tb.createOrUpdateDynamicThemeInternal = yc),
            (Tb.removeDynamicTheme = et),
            (Tb.cleanDynamicThemeCache = yJ);
        },
        {
          NQ: 1,
          uN: 21,
          JW: 22,
          "9C": 24,
          t5: 30,
          DX: 33,
          aP: 36,
          Cc: 40,
          Dp: 42,
          ja: 44,
          LI: 45,
          MV: 46,
          Pj: 18,
          KT: 19,
          "2P": 3,
          To: 5,
          x1: 8,
          rf: 9,
          Ai: 10,
          "5f": 11,
          Cp: 13,
          Zq: 16,
          Jd: 17
        }
      ],
      8: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.overrideInlineStyle =
              Tb.stopWatchingForInlineStyles =
              Tb.watchForInlineStyles =
              Tb.getInlineOverrideStyle =
              Tb.INLINE_STYLE_SELECTOR =
                void 0);
          const wB = rx("t5"),
            lo = rx("Pj"),
            zC = rx("Cr"),
            uA = rx("Ai"),
            XH = rx("Zq"),
            OE = rx("Cc"),
            Us = rx("sp"),
            ZQ = rx("Dp"),
            VX = rx("NQ"),
            SO = {
              "background-color": {
                customProp: `--${VX.ROOT_VARS_PREFIX}-inline-bgcolor`,
                cssProp: "background-color",
                dataAttr: `data-${VX.ROOT_VARS_PREFIX}-inline-bgcolor`
              },
              "background-image": {
                customProp: `--${VX.ROOT_VARS_PREFIX}-inline-bgimage`,
                cssProp: "background-image",
                dataAttr: `data-${VX.ROOT_VARS_PREFIX}-inline-bgimage`
              },
              "border-color": {
                customProp: `--${VX.ROOT_VARS_PREFIX}-inline-border`,
                cssProp: "border-color",
                dataAttr: `data-${VX.ROOT_VARS_PREFIX}-inline-border`
              },
              "border-bottom-color": {
                customProp: `--${VX.ROOT_VARS_PREFIX}-inline-border-bottom`,
                cssProp: "border-bottom-color",
                dataAttr: `data-${VX.ROOT_VARS_PREFIX}-inline-border-bottom`
              },
              "border-left-color": {
                customProp: `--${VX.ROOT_VARS_PREFIX}-inline-border-left`,
                cssProp: "border-left-color",
                dataAttr: `data-${VX.ROOT_VARS_PREFIX}-inline-border-left`
              },
              "border-right-color": {
                customProp: `--${VX.ROOT_VARS_PREFIX}-inline-border-right`,
                cssProp: "border-right-color",
                dataAttr: `data-${VX.ROOT_VARS_PREFIX}-inline-border-right`
              },
              "border-top-color": {
                customProp: `--${VX.ROOT_VARS_PREFIX}-inline-border-top`,
                cssProp: "border-top-color",
                dataAttr: `data-${VX.ROOT_VARS_PREFIX}-inline-border-top`
              },
              "box-shadow": {
                customProp: `--${VX.ROOT_VARS_PREFIX}-inline-boxshadow`,
                cssProp: "box-shadow",
                dataAttr: `data-${VX.ROOT_VARS_PREFIX}-inline-boxshadow`
              },
              color: {
                customProp: `--${VX.ROOT_VARS_PREFIX}-inline-color`,
                cssProp: "color",
                dataAttr: `data-${VX.ROOT_VARS_PREFIX}-inline-color`
              },
              fill: {
                customProp: `--${VX.ROOT_VARS_PREFIX}-inline-fill`,
                cssProp: "fill",
                dataAttr: `data-${VX.ROOT_VARS_PREFIX}-inline-fill`
              },
              stroke: {
                customProp: `--${VX.ROOT_VARS_PREFIX}-inline-stroke`,
                cssProp: "stroke",
                dataAttr: `data-${VX.ROOT_VARS_PREFIX}-inline-stroke`
              },
              "outline-color": {
                customProp: `--${VX.ROOT_VARS_PREFIX}-inline-outline`,
                cssProp: "outline-color",
                dataAttr: `data-${VX.ROOT_VARS_PREFIX}-inline-outline`
              },
              "stop-color": {
                customProp: `--${VX.ROOT_VARS_PREFIX}-inline-stopcolor`,
                cssProp: "stop-color",
                dataAttr: `data-${VX.ROOT_VARS_PREFIX}-inline-stopcolor`
              }
            },
            yi = Object.values(SO),
            ny = {};
          yi.forEach(({ cssProp: rx, customProp: ZA }) => (ny[ZA] = rx));
          const Ze = ["style", "fill", "stop-color", "stroke", "bgcolor", "color"];
          function zO() {
            return yi
              .map(({ dataAttr: rx, customProp: ZA, cssProp: Tb }) =>
                [`[${rx}] {`, `  ${Tb}: var(${ZA}) !important;`, "}"].join("\n")
              )
              .join("\n");
          }
          function Fc(rx) {
            const ZA = [];
            if (rx instanceof Element && rx.matches(Tb.INLINE_STYLE_SELECTOR)) ZA.push(rx);
            if (
              rx instanceof Element ||
              (OE.isShadowDomSupported && rx instanceof ShadowRoot) ||
              rx instanceof Document
            )
              (0, wB.push)(ZA, rx.querySelectorAll(Tb.INLINE_STYLE_SELECTOR));
            return ZA;
          }
          (Tb.INLINE_STYLE_SELECTOR = Ze.map((rx) => `[${rx}]`).join(", ")),
            (Tb.getInlineOverrideStyle = zO);
          const yI = new Map(),
            jG = new Map();
          function XF(rx, ZA) {
            yU(document, rx, ZA),
              (0, lo.iterateShadowHosts)(document.documentElement, (Tb) => {
                yU(Tb.shadowRoot, rx, ZA);
              });
          }
          function yU(rx, ZA, Tb) {
            if (yI.has(rx)) yI.get(rx).disconnect(), jG.get(rx).disconnect();
            const wB = new WeakSet();
            function zC(rx) {
              Fc(rx).forEach((rx) => {
                if (wB.has(rx)) return;
                wB.add(rx), ZA(rx);
              }),
                (0, lo.iterateShadowHosts)(rx, (lo) => {
                  if (wB.has(rx)) return;
                  wB.add(rx), Tb(lo.shadowRoot), yU(lo.shadowRoot, ZA, Tb);
                });
            }
            const uA = (0, lo.createOptimizedTreeObserver)(rx, {
              onMinorMutations: ({ additions: rx }) => {
                rx.forEach((rx) => zC(rx));
              },
              onHugeMutations: () => {
                zC(rx);
              }
            });
            yI.set(rx, uA);
            let XH = 0,
              OE = null;
            const VX = (0, Us.getDuration)({ seconds: 10 }),
              SO = (0, Us.getDuration)({ seconds: 2 }),
              ny = 50;
            let zO = [],
              XF = null;
            const QG = (0, ZQ.throttle)((rx) => {
                rx.forEach((rx) => {
                  if (Ze.includes(rx.attributeName)) ZA(rx.target);
                });
              }),
              dS = new MutationObserver((rx) => {
                if (XF) return void zO.push(...rx);
                XH++;
                const ZA = Date.now();
                if (OE == null) OE = ZA;
                else if (XH >= ny) {
                  if (ZA - OE < VX)
                    return (
                      (XF = setTimeout(() => {
                        (OE = null), (XH = 0), (XF = null);
                        const rx = zO;
                        (zO = []), QG(rx);
                      }, SO)),
                      void zO.push(...rx)
                    );
                  (OE = ZA), (XH = 1);
                }
                QG(rx);
              });
            dS.observe(rx, {
              attributes: true,
              attributeFilter: Ze.concat(yi.map(({ dataAttr: rx }) => rx)),
              subtree: true
            }),
              jG.set(rx, dS);
          }
          function QG() {
            yI.forEach((rx) => rx.disconnect()),
              jG.forEach((rx) => rx.disconnect()),
              yI.clear(),
              jG.clear();
          }
          (Tb.watchForInlineStyles = XF), (Tb.stopWatchingForInlineStyles = QG);
          const dS = new WeakMap(),
            FW = ["brightness", "contrast", "grayscale", "sepia", "mode"];
          function nm(rx, ZA) {
            return Ze.map((ZA) => `${ZA}="${rx.getAttribute(ZA)}"`)
              .concat(FW.map((rx) => `${rx}="${ZA[rx]}"`))
              .join(" ");
          }
          function uq(rx, ZA) {
            for (let Tb = 0, wB = ZA.length; Tb < wB; Tb++) {
              const wB = ZA[Tb];
              if (rx.matches(wB)) return true;
            }
            return false;
          }
          function EZ(rx, ZA, Tb, OE) {
            const Us = nm(rx, ZA);
            if (Us === dS.get(rx)) return;
            const ZQ = new Set(Object.keys(SO));
            function VX(Tb, wB, lo) {
              const zC = Tb.startsWith("--"),
                { customProp: Us, dataAttr: VX } = zC ? {} : SO[Tb],
                yi = (0, uA.getModifiableCSSDeclaration)(
                  wB,
                  lo,
                  { style: rx.style },
                  XH.variablesStore,
                  OE,
                  null
                );
              if (!yi) return;
              let ny = yi.value;
              if (typeof ny === "function") ny = ny(ZA);
              if (zC && typeof ny === "object") {
                const ZA = ny;
                ZA.declarations.forEach(({ property: ZA, value: Tb }) => {
                  !(Tb instanceof Promise) && rx.style.setProperty(ZA, Tb);
                });
              } else {
                if ((rx.style.setProperty(Us, ny), !rx.hasAttribute(VX))) rx.setAttribute(VX, "");
                ZQ.delete(Tb);
              }
            }
            if (Tb.length > 0)
              if (uq(rx, Tb))
                return void ZQ.forEach((ZA) => {
                  rx.removeAttribute(SO[ZA].dataAttr);
                });
            if (rx.hasAttribute("bgcolor")) {
              let ZA = rx.getAttribute("bgcolor");
              if (ZA.match(/^[0-9a-f]{3}$/i) || ZA.match(/^[0-9a-f]{6}$/i)) ZA = `#${ZA}`;
              VX("background-color", "background-color", ZA);
            }
            if (rx.hasAttribute("color") && rx.rel !== "mask-icon") {
              let ZA = rx.getAttribute("color");
              if (ZA.match(/^[0-9a-f]{3}$/i) || ZA.match(/^[0-9a-f]{6}$/i)) ZA = `#${ZA}`;
              VX("color", "color", ZA);
            }
            if (rx instanceof SVGElement) {
              if (rx.hasAttribute("fill")) {
                const ZA = 32,
                  Tb = rx.getAttribute("fill");
                if (Tb !== "none")
                  if (!(rx instanceof SVGTextElement)) {
                    const wB = () => {
                      const { width: wB, height: lo } = rx.getBoundingClientRect(),
                        zC = wB > ZA || lo > ZA;
                      VX("fill", zC ? "background-color" : "color", Tb);
                    };
                    if ((0, lo.isReadyStateComplete)()) wB();
                    else (0, lo.addReadyStateCompleteListener)(wB);
                  } else VX("fill", "color", Tb);
              }
              if (rx.hasAttribute("stop-color"))
                VX("stop-color", "background-color", rx.getAttribute("stop-color"));
            }
            if (rx.hasAttribute("stroke")) {
              const ZA = rx.getAttribute("stroke");
              VX(
                "stroke",
                rx instanceof SVGLineElement || rx instanceof SVGTextElement
                  ? "border-color"
                  : "color",
                ZA
              );
            }
            if (
              (rx.style &&
                (0, zC.iterateCSSDeclarations)(rx.style, (ZA, Tb) => {
                  if (ZA === "background-image" && Tb.includes("url")) return;
                  if (SO.hasOwnProperty(ZA) || (ZA.startsWith("--") && !ny[ZA])) VX(ZA, ZA, Tb);
                  else {
                    const Tb = ny[ZA];
                    if (Tb && !rx.style.getPropertyValue(Tb) && !rx.hasAttribute(Tb)) {
                      if (Tb === "background-color" && rx.hasAttribute("bgcolor")) return;
                      rx.style.setProperty(ZA, "");
                    }
                  }
                }),
              rx.style && rx instanceof SVGTextElement && rx.style.fill)
            )
              VX("fill", "color", rx.style.getPropertyValue("fill"));
            (0, wB.forEach)(ZQ, (ZA) => {
              rx.removeAttribute(SO[ZA].dataAttr);
            }),
              dS.set(rx, nm(rx, ZA));
          }
          Tb.overrideInlineStyle = EZ;
        },
        { NQ: 1, t5: 30, Cc: 40, Dp: 42, sp: 43, Pj: 18, Cr: 4, Ai: 10, Zq: 16 }
      ],
      9: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.restoreMetaThemeColor = Tb.changeMetaThemeColorWhenAvailable = void 0);
          const wB = rx("DX"),
            lo = rx("JW"),
            zC = rx("KT"),
            uA = "theme-color",
            XH = `meta[name="${uA}"]`;
          let OE = null,
            Us = null;
          function ZQ(rx, ZA) {
            OE = OE || rx.content;
            const Tb = (0, wB.parseColorWithCache)(OE);
            if (!Tb) return void (0, zC.logWarn)("Invalid meta color", Tb);
            rx.content = (0, lo.modifyBackgroundColor)(Tb, ZA);
          }
          function VX(rx) {
            const ZA = document.querySelector(XH);
            if (ZA) ZQ(ZA, rx);
            else {
              if (Us) Us.disconnect();
              (Us = new MutationObserver((ZA) => {
                rx: for (let Tb = 0; Tb < ZA.length; Tb++) {
                  const { addedNodes: wB } = ZA[Tb];
                  for (let ZA = 0; ZA < wB.length; ZA++) {
                    const Tb = wB[ZA];
                    if (Tb instanceof HTMLMetaElement && Tb.name === uA) {
                      Us.disconnect(), (Us = null), ZQ(Tb, rx);
                      break rx;
                    }
                  }
                }
              })),
                Us.observe(document.head, { childList: true });
            }
          }
          function SO() {
            if (Us) Us.disconnect(), (Us = null);
            const rx = document.querySelector(XH);
            if (rx && OE) rx.content = OE;
          }
          (Tb.changeMetaThemeColorWhenAvailable = VX), (Tb.restoreMetaThemeColor = SO);
        },
        { JW: 22, DX: 33, KT: 19 }
      ],
      10: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.cleanModificationCache =
              Tb.getShadowModifier =
              Tb.getShadowModifierWithInfo =
              Tb.getBgImageModifier =
              Tb.getModifiedFallbackStyle =
              Tb.getSelectionColor =
              Tb.getModifiedUserAgentStyle =
              Tb.getModifiableCSSDeclaration =
                void 0);
          const wB = rx("DX"),
            lo = rx("aP"),
            zC = rx("Eo"),
            uA = rx("LI"),
            XH = rx("JW"),
            OE = rx("Cr"),
            Us = rx("zW"),
            ZQ = rx("KT"),
            VX = rx("Cc"),
            SO = rx("os");
          function yi(rx, ZA) {
            return Boolean(rx && rx.getPropertyPriority(ZA));
          }
          function ny(rx, ZA, Tb, wB, lo, zC) {
            if (rx.startsWith("--")) {
              const uA = iO(wB, rx, ZA, Tb, lo, zC);
              if (uA)
                return { property: rx, value: uA, important: yi(Tb.style, rx), sourceValue: ZA };
            } else if (ZA.includes("var(")) {
              const lo = TE(wB, rx, ZA);
              if (lo)
                return { property: rx, value: lo, important: yi(Tb.style, rx), sourceValue: ZA };
            } else if (rx === "color-scheme")
              return (0, ZQ.logWarn)("CSS property color-scheme is not supported"), null;
            else if (
              (rx.includes("color") && rx !== "-webkit-print-color-adjust") ||
              rx === "fill" ||
              rx === "stroke" ||
              rx === "stop-color"
            ) {
              const wB = QG(rx, ZA, Tb);
              if (wB)
                return { property: rx, value: wB, important: yi(Tb.style, rx), sourceValue: ZA };
            } else if (rx === "background-image" || rx === "list-style-image") {
              const wB = uq(ZA, Tb, lo, zC);
              if (wB)
                return { property: rx, value: wB, important: yi(Tb.style, rx), sourceValue: ZA };
            } else if (rx.includes("shadow")) {
              const wB = UI(ZA);
              if (wB)
                return { property: rx, value: wB, important: yi(Tb.style, rx), sourceValue: ZA };
            }
            return null;
          }
          function Ze(...rx) {
            return rx.filter(Boolean).join(", ");
          }
          function zO(rx, ZA, Tb) {
            const wB = [];
            if (!ZA)
              wB.push("html {"),
                wB.push(
                  `    background-color: ${(0, XH.modifyBackgroundColor)({ r: 255, g: 255, b: 255 }, rx)} !important;`
                ),
                wB.push("}");
            wB.push("html {"),
              wB.push(`    color-scheme: ${rx.mode === 1 ? "dark" : "dark light"} !important;`),
              wB.push("}");
            const lo = Ze(
              ZA ? "" : "html, body",
              Tb ? "input, textarea, select, button, dialog" : ""
            );
            if (lo)
              wB.push(`${lo} {`),
                wB.push(
                  `    background-color: ${(0, XH.modifyBackgroundColor)({ r: 255, g: 255, b: 255 }, rx)};`
                ),
                wB.push("}");
            if (
              (wB.push(`${Ze("html, body", Tb ? "input, textarea, select, button" : "")} {`),
              wB.push(
                `    border-color: ${(0, XH.modifyBorderColor)({ r: 76, g: 76, b: 76 }, rx)};`
              ),
              wB.push(`    color: ${(0, XH.modifyForegroundColor)({ r: 0, g: 0, b: 0 }, rx)};`),
              wB.push("}"),
              wB.push("a {"),
              wB.push(`    color: ${(0, XH.modifyForegroundColor)({ r: 0, g: 64, b: 255 }, rx)};`),
              wB.push("}"),
              wB.push("table {"),
              wB.push(
                `    border-color: ${(0, XH.modifyBorderColor)({ r: 128, g: 128, b: 128 }, rx)};`
              ),
              wB.push("}"),
              wB.push("::placeholder {"),
              wB.push(
                `    color: ${(0, XH.modifyForegroundColor)({ r: 169, g: 169, b: 169 }, rx)};`
              ),
              wB.push("}"),
              wB.push("input:-webkit-autofill,"),
              wB.push("textarea:-webkit-autofill,"),
              wB.push("select:-webkit-autofill {"),
              wB.push(
                `    background-color: ${(0, XH.modifyBackgroundColor)({ r: 250, g: 255, b: 189 }, rx)} !important;`
              ),
              wB.push(
                `    color: ${(0, XH.modifyForegroundColor)({ r: 0, g: 0, b: 0 }, rx)} !important;`
              ),
              wB.push("}"),
              rx.scrollbarColor)
            )
              wB.push(jG(rx));
            if (rx.selectionColor) wB.push(yI(rx));
            return wB.join("\n");
          }
          function Fc(rx) {
            let ZA, Tb;
            if (rx.selectionColor === "auto")
              (ZA = (0, XH.modifyBackgroundColor)(
                { r: 0, g: 96, b: 212 },
                Object.assign(Object.assign({}, rx), { grayscale: 0 })
              )),
                (Tb = (0, XH.modifyForegroundColor)(
                  { r: 255, g: 255, b: 255 },
                  Object.assign(Object.assign({}, rx), { grayscale: 0 })
                ));
            else {
              const lo = (0, wB.parseColorWithCache)(rx.selectionColor),
                zC = (0, wB.rgbToHSL)(lo);
              if (((ZA = rx.selectionColor), zC.l < 0.5)) Tb = "#FFF";
              else Tb = "#000";
            }
            return { backgroundColorSelection: ZA, foregroundColorSelection: Tb };
          }
          function yI(rx) {
            const ZA = [],
              Tb = Fc(rx),
              wB = Tb.backgroundColorSelection,
              lo = Tb.foregroundColorSelection;
            return (
              ["::selection", "::-moz-selection"].forEach((rx) => {
                ZA.push(`${rx} {`),
                  ZA.push(`    background-color: ${wB} !important;`),
                  ZA.push(`    color: ${lo} !important;`),
                  ZA.push("}");
              }),
              ZA.join("\n")
            );
          }
          function jG(rx) {
            const ZA = [];
            let Tb, zC, uA, OE, Us, ZQ;
            if (rx.scrollbarColor === "auto")
              (Tb = (0, XH.modifyBackgroundColor)({ r: 241, g: 241, b: 241 }, rx)),
                (zC = (0, XH.modifyForegroundColor)({ r: 96, g: 96, b: 96 }, rx)),
                (uA = (0, XH.modifyBackgroundColor)({ r: 176, g: 176, b: 176 }, rx)),
                (OE = (0, XH.modifyBackgroundColor)({ r: 144, g: 144, b: 144 }, rx)),
                (Us = (0, XH.modifyBackgroundColor)({ r: 96, g: 96, b: 96 }, rx)),
                (ZQ = (0, XH.modifyBackgroundColor)({ r: 255, g: 255, b: 255 }, rx));
            else {
              const ZA = (0, wB.parseColorWithCache)(rx.scrollbarColor),
                XH = (0, wB.rgbToHSL)(ZA),
                ZQ = XH.l > 0.5,
                VX = (rx) =>
                  Object.assign(Object.assign({}, XH), { l: (0, lo.clamp)(XH.l + rx, 0, 1) }),
                SO = (rx) =>
                  Object.assign(Object.assign({}, XH), { l: (0, lo.clamp)(XH.l - rx, 0, 1) });
              (Tb = (0, wB.hslToString)(SO(0.4))),
                (zC = (0, wB.hslToString)(ZQ ? SO(0.4) : VX(0.4))),
                (uA = (0, wB.hslToString)(XH)),
                (OE = (0, wB.hslToString)(VX(0.1))),
                (Us = (0, wB.hslToString)(VX(0.2)));
            }
            if (
              (ZA.push("::-webkit-scrollbar {"),
              ZA.push(`    background-color: ${Tb};`),
              ZA.push(`    color: ${zC};`),
              ZA.push("}"),
              ZA.push("::-webkit-scrollbar-thumb {"),
              ZA.push(`    background-color: ${uA};`),
              ZA.push("}"),
              ZA.push("::-webkit-scrollbar-thumb:hover {"),
              ZA.push(`    background-color: ${OE};`),
              ZA.push("}"),
              ZA.push("::-webkit-scrollbar-thumb:active {"),
              ZA.push(`    background-color: ${Us};`),
              ZA.push("}"),
              ZA.push("::-webkit-scrollbar-corner {"),
              ZA.push(`    background-color: ${ZQ};`),
              ZA.push("}"),
              VX.isFirefox)
            )
              ZA.push("* {"), ZA.push(`    scrollbar-color: ${uA} ${Tb};`), ZA.push("}");
            return ZA.join("\n");
          }
          function XF(rx, { strict: ZA }) {
            const Tb = [],
              wB = ["microsoft.com", "docs.microsoft.com"].includes(location.hostname);
            return (
              Tb.push(
                `html, body, ${ZA ? `body :not(iframe)${wB ? ':not(div[style^="position:absolute;top:0;left:-"]' : ""}` : "body > :not(iframe)"} {`
              ),
              Tb.push(
                `    background-color: ${(0, XH.modifyBackgroundColor)({ r: 255, g: 255, b: 255 }, rx)} !important;`
              ),
              Tb.push(
                `    border-color: ${(0, XH.modifyBorderColor)({ r: 64, g: 64, b: 64 }, rx)} !important;`
              ),
              Tb.push(
                `    color: ${(0, XH.modifyForegroundColor)({ r: 0, g: 0, b: 0 }, rx)} !important;`
              ),
              Tb.push("}"),
              Tb.join("\n")
            );
          }
          (Tb.getModifiableCSSDeclaration = ny),
            (Tb.getModifiedUserAgentStyle = zO),
            (Tb.getSelectionColor = Fc),
            (Tb.getModifiedFallbackStyle = XF);
          const yU = new Set([
            "inherit",
            "transparent",
            "initial",
            "currentcolor",
            "none",
            "unset"
          ]);
          function QG(rx, ZA, Tb) {
            if (yU.has(ZA.toLowerCase())) return ZA;
            const lo = (0, wB.parseColorWithCache)(ZA);
            if (!lo) return (0, ZQ.logWarn)("Couldn't parse color", ZA), null;
            if (rx.includes("background")) {
              if (
                (Tb.style.webkitMaskImage && Tb.style.webkitMaskImage !== "none") ||
                (Tb.style.webkitMask && !Tb.style.webkitMask.startsWith("none")) ||
                (Tb.style.mask && Tb.style.mask !== "none") ||
                (Tb.style.getPropertyValue("mask-image") &&
                  Tb.style.getPropertyValue("mask-image") !== "none")
              )
                return (rx) => (0, XH.modifyForegroundColor)(lo, rx);
              return (rx) => (0, XH.modifyBackgroundColor)(lo, rx);
            }
            if (rx.includes("border") || rx.includes("outline"))
              return (rx) => (0, XH.modifyBorderColor)(lo, rx);
            return (rx) => (0, XH.modifyForegroundColor)(lo, rx);
          }
          const dS = new Map(),
            FW = new Map();
          function nm(rx, ZA) {
            if (!rx || ZA.length === 0) return false;
            if (ZA.some((rx) => rx === "*")) return true;
            const Tb = rx.split(/,\s*/g);
            for (let rx = 0; rx < ZA.length; rx++) {
              const wB = ZA[rx];
              if (Tb.some((rx) => rx === wB)) return true;
            }
            return false;
          }
          function uq(rx, ZA, Tb, VX) {
            try {
              const yi = (0, SO.parseGradient)(rx),
                ny = (0, zC.getMatches)(OE.cssURLRegex, rx);
              if (ny.length === 0 && yi.length === 0) return rx;
              const Ze = (ZA) => {
                  let Tb = 0;
                  return ZA.map((ZA) => {
                    const wB = rx.indexOf(ZA, Tb);
                    return (Tb = wB + ZA.length), { match: ZA, index: wB };
                  });
                },
                zO = yi
                  .map((rx) => Object.assign({ type: "gradient" }, rx))
                  .concat(Ze(ny).map((rx) => Object.assign({ type: "url", offset: 0 }, rx)))
                  .sort((rx, ZA) => (rx.index > ZA.index ? 1 : -1)),
                Fc = (rx) => {
                  const { typeGradient: ZA, match: Tb, hasComma: lo } = rx,
                    uA =
                      /([^\(\),]+(\([^\(\)]*(\([^\(\)]*\)*[^\(\)]*)?\))?([^\(\), ]|( (?!calc)))*),?/g,
                    OE = /^(from|color-stop|to)\(([^\(\)]*?,\s*)?(.*?)\)$/,
                    Us = (0, zC.getMatches)(uA, Tb, 1).map((rx) => {
                      rx = rx.trim();
                      let ZA = (0, wB.parseColorWithCache)(rx);
                      if (ZA) return (rx) => (0, XH.modifyGradientColor)(ZA, rx);
                      const Tb = rx.lastIndexOf(" ");
                      if (((ZA = (0, wB.parseColorWithCache)(rx.substring(0, Tb))), ZA))
                        return (wB) =>
                          `${(0, XH.modifyGradientColor)(ZA, wB)} ${rx.substring(Tb + 1)}`;
                      const lo = rx.match(OE);
                      if (lo)
                        if (((ZA = (0, wB.parseColorWithCache)(lo[3])), ZA))
                          return (rx) =>
                            `${lo[1]}(${lo[2] ? `${lo[2]}, ` : ""}${(0, XH.modifyGradientColor)(ZA, rx)})`;
                      return () => rx;
                    });
                  return (rx) => `${ZA}(${Us.map((ZA) => ZA(rx)).join(", ")})${lo ? ", " : ""}`;
                },
                yI = (rx) => {
                  var wB;
                  if (nm(ZA.selectorText, Tb)) return null;
                  let lo = (0, OE.getCSSURLValue)(rx);
                  const zC = lo.length === 0,
                    { parentStyleSheet: XH } = ZA,
                    SO =
                      XH && XH.href
                        ? (0, OE.getCSSBaseBath)(XH.href)
                        : ((wB = XH.ownerNode) === null || wB === void 0 ? void 0 : wB.baseURI) ||
                          location.origin;
                  lo = (0, uA.getAbsoluteURL)(SO, lo);
                  const yi = `url("${lo}")`;
                  return async (rx) => {
                    if (zC) return "url('')";
                    let ZA;
                    if (dS.has(lo)) ZA = dS.get(lo);
                    else
                      try {
                        if (FW.has(lo)) {
                          const rx = FW.get(lo);
                          if (((ZA = await new Promise((ZA) => rx.push(ZA))), !ZA)) return null;
                        } else
                          FW.set(lo, []),
                            (ZA = await (0, Us.getImageDetails)(lo)),
                            dS.set(lo, ZA),
                            FW.get(lo).forEach((rx) => rx(ZA)),
                            FW.delete(lo);
                        if (VX()) return null;
                      } catch (rx) {
                        if (((0, ZQ.logWarn)(rx), FW.has(lo)))
                          FW.get(lo).forEach((rx) => rx(null)), FW.delete(lo);
                        return yi;
                      }
                    const Tb = jG(ZA, rx) || yi;
                    return Tb;
                  };
                },
                jG = (rx, ZA) => {
                  const {
                    isDark: Tb,
                    isLight: wB,
                    isTransparent: zC,
                    isLarge: uA,
                    isTooLarge: XH,
                    width: OE
                  } = rx;
                  let VX;
                  if (XH)
                    (0, ZQ.logInfo)(`Not modifying too large image ${rx.src}`),
                      (VX = `url("${rx.src}")`);
                  else if (Tb && zC && ZA.mode === 1 && !uA && OE > 2) {
                    (0, ZQ.logInfo)(`Inverting dark image ${rx.src}`);
                    const Tb = (0, Us.getFilteredImageDataURL)(
                      rx,
                      Object.assign(Object.assign({}, ZA), {
                        sepia: (0, lo.clamp)(ZA.sepia + 10, 0, 100)
                      })
                    );
                    VX = `url("${Tb}")`;
                  } else if (wB && !zC && ZA.mode === 1)
                    if (uA)
                      (0, ZQ.logInfo)(`Not modifying light non-transparent large image ${rx.src}`),
                        (VX = "none");
                    else {
                      (0, ZQ.logInfo)(`Dimming light image ${rx.src}`);
                      const Tb = (0, Us.getFilteredImageDataURL)(rx, ZA);
                      VX = `url("${Tb}")`;
                    }
                  else if (ZA.mode === 0 && wB && !uA) {
                    (0, ZQ.logInfo)(`Applying filter to image ${rx.src}`);
                    const Tb = (0, Us.getFilteredImageDataURL)(
                      rx,
                      Object.assign(Object.assign({}, ZA), {
                        brightness: (0, lo.clamp)(ZA.brightness - 10, 5, 200),
                        sepia: (0, lo.clamp)(ZA.sepia + 10, 0, 100)
                      })
                    );
                    VX = `url("${Tb}")`;
                  } else (0, ZQ.logInfo)(`Not modifying too large image ${rx.src}`), (VX = null);
                  return VX;
                },
                XF = [];
              let yU = 0,
                QG = false;
              return (
                zO.forEach(
                  (
                    { type: ZA, match: Tb, index: wB, typeGradient: lo, hasComma: zC, offset: uA },
                    XH
                  ) => {
                    const OE = wB,
                      Us = yU,
                      ZQ = OE + Tb.length + uA;
                    if (((yU = ZQ), Us !== OE))
                      if (QG)
                        XF.push(() => {
                          let ZA = rx.substring(Us, OE);
                          if (ZA[0] === ",") ZA = ZA.substring(1);
                          return ZA;
                        });
                      else XF.push(() => rx.substring(Us, OE));
                    if (((QG = zC || false), ZA === "url")) XF.push(yI(Tb));
                    else if (ZA === "gradient")
                      XF.push(
                        Fc({
                          match: Tb,
                          index: wB,
                          typeGradient: lo,
                          hasComma: zC || false,
                          offset: uA
                        })
                      );
                    if (XH === zO.length - 1) XF.push(() => rx.substring(ZQ));
                  }
                ),
                (rx) => {
                  const ZA = XF.filter(Boolean).map((ZA) => ZA(rx));
                  if (ZA.some((rx) => rx instanceof Promise))
                    return Promise.all(ZA).then((rx) => rx.filter(Boolean).join(""));
                  const Tb = ZA.join("");
                  if (Tb.endsWith(", initial")) return Tb.slice(0, -9);
                  return Tb;
                }
              );
            } catch (ZA) {
              return (0, ZQ.logWarn)(`Unable to parse gradient ${rx}`, ZA), null;
            }
          }
          function EZ(rx) {
            try {
              let ZA = 0;
              const Tb = (0, zC.getMatches)(
                /(^|\s)(?!calc)([a-z]+\(.+?\)|#[0-9a-f]+|[a-z]+)(.*?(inset|outset)?($|,))/gi,
                rx,
                2
              );
              let lo = 0;
              const uA = Tb.map((zC, uA) => {
                const OE = ZA,
                  Us = rx.indexOf(zC, ZA),
                  ZQ = Us + zC.length;
                ZA = ZQ;
                const VX = (0, wB.parseColorWithCache)(zC);
                if (!VX) return lo++, () => rx.substring(OE, ZQ);
                return (ZA) =>
                  `${rx.substring(OE, Us)}${(0, XH.modifyShadowColor)(VX, ZA)}${uA === Tb.length - 1 ? rx.substring(ZQ) : ""}`;
              });
              return (rx) => {
                const ZA = uA.map((ZA) => ZA(rx)).join("");
                return { matchesLength: Tb.length, unparseableMatchesLength: lo, result: ZA };
              };
            } catch (ZA) {
              return (0, ZQ.logWarn)(`Unable to parse shadow ${rx}`, ZA), null;
            }
          }
          function UI(rx) {
            const ZA = EZ(rx);
            if (!ZA) return null;
            return (rx) => ZA(rx).result;
          }
          function iO(rx, ZA, Tb, wB, lo, zC) {
            return rx.getModifierForVariable({
              varName: ZA,
              sourceValue: Tb,
              rule: wB,
              ignoredImgSelectors: lo,
              isCancelled: zC
            });
          }
          function TE(rx, ZA, Tb) {
            return rx.getModifierForVarDependant(ZA, Tb);
          }
          function vr() {
            (0, XH.clearColorModificationCache)(),
              dS.clear(),
              (0, Us.cleanImageProcessingCache)(),
              FW.clear();
          }
          (Tb.getBgImageModifier = uq),
            (Tb.getShadowModifierWithInfo = EZ),
            (Tb.getShadowModifier = UI),
            (Tb.cleanModificationCache = vr);
        },
        { JW: 22, DX: 33, aP: 36, os: 39, Cc: 40, Eo: 41, LI: 45, KT: 19, Cr: 4, zW: 6 }
      ],
      11: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }), (Tb.EVENT_ARG = void 0);
          const wB = rx("js"),
            lo = rx("KT"),
            zC = rx("NQ");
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
        { NQ: 1, KT: 19, js: 15 }
      ],
      12: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }), (Tb.bgFetch = void 0);
          const wB = rx("Qa");
          let lo = 0;
          const zC = new Map(),
            uA = new Map();
          async function XH(rx) {
            return new Promise((ZA, Tb) => {
              const XH = ++lo;
              zC.set(XH, ZA),
                uA.set(XH, Tb),
                chrome.runtime.sendMessage({ type: wB.MessageType.CS_FETCH, data: rx, id: XH });
            });
          }
          (Tb.bgFetch = XH),
            chrome.runtime.onMessage.addListener(({ type: rx, data: ZA, error: Tb, id: lo }) => {
              if (rx === wB.MessageType.BG_FETCH_RESPONSE) {
                const rx = zC.get(lo),
                  wB = uA.get(lo);
                if ((zC.delete(lo), uA.delete(lo), Tb)) wB && wB(Tb);
                else rx && rx(ZA);
              }
            });
        },
        { Qa: 37 }
      ],
      13: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.manageStyle =
              Tb.cleanLoadingLinks =
              Tb.getManageableStyles =
              Tb.shouldManageStyle =
              Tb.STYLE_SELECTOR =
                void 0);
          const wB = rx("t5"),
            lo = rx("Eo"),
            zC = rx("LI"),
            uA = rx("Pj"),
            XH = rx("KT"),
            OE = rx("Cr"),
            Us = rx("FZ"),
            ZQ = rx("4o"),
            VX = rx("Cc"),
            SO = rx("NQ"),
            yi = false;
          function ny(rx) {
            if (!rx.href) return false;
            try {
              const ZA = new URL(rx.href);
              return ZA.hostname === "fonts.googleapis.com";
            } catch (ZA) {
              return (0, XH.logInfo)(`Couldn't construct ${rx.href} as URL`), false;
            }
          }
          function Ze(rx) {
            return (
              (rx instanceof HTMLStyleElement ||
                rx instanceof SVGStyleElement ||
                (rx instanceof HTMLLinkElement &&
                  Boolean(rx.rel) &&
                  rx.rel.toLowerCase().includes("stylesheet") &&
                  Boolean(rx.href) &&
                  !rx.disabled &&
                  (VX.isFirefox ? !rx.href.startsWith("moz-extension://") : true) &&
                  !ny(rx))) &&
              !rx.classList.contains(SO.STYLESHEET_COMMON_CLASSNAME) &&
              rx.media.toLowerCase() !== "print" &&
              !rx.classList.contains("stylus")
            );
          }
          function zO(rx, ZA = [], lo = true) {
            if (Ze(rx)) ZA.push(rx);
            else if (
              rx instanceof Element ||
              (VX.isShadowDomSupported && rx instanceof ShadowRoot) ||
              rx === document
            )
              if (
                ((0, wB.forEach)(rx.querySelectorAll(Tb.STYLE_SELECTOR), (rx) => zO(rx, ZA, false)),
                lo)
              )
                (0, uA.iterateShadowHosts)(rx, (rx) => zO(rx.shadowRoot, ZA, false));
            return ZA;
          }
          (Tb.STYLE_SELECTOR = 'style, link[rel*="stylesheet" i]:not([disabled])'),
            (Tb.shouldManageStyle = Ze),
            (Tb.getManageableStyles = zO);
          const Fc = new WeakSet(),
            yI = new WeakSet();
          let jG = false;
          document.addEventListener(`${SO.EVENT_PREFIX}inlineScriptsAllowed`, () => {
            jG = true;
          });
          let XF = 0;
          const yU = new Map();
          function QG() {
            yU.clear();
          }
          function dS(rx, { update: ZA, loadingStart: Tb, loadingEnd: wB }) {
            const lo = [];
            let Us = rx;
            while ((Us = Us.nextElementSibling) && Us.matches(`.${SO.STYLESHEET_COMMON_CLASSNAME}`))
              lo.push(Us);
            let ny =
                lo.find((rx) => rx.matches(SO.STYLESHEET_CORS_SELECTOR) && !yI.has(rx)) || null,
              Ze = lo.find((rx) => rx.matches(SO.STYLESHEET_SYNC_SELECTOR) && !Fc.has(rx)) || null,
              zO = null,
              QG = null,
              dS = false,
              nm = true;
            const iO = (0, ZQ.createStyleSheetModifier)(),
              TE = new MutationObserver(() => {
                ZA();
              }),
              vr = { attributes: true, childList: true, subtree: true, characterData: true };
            function QW() {
              return (
                rx instanceof HTMLStyleElement && rx.textContent.trim().match(OE.cssImportRegex)
              );
            }
            function Sg(rx, ZA) {
              let Tb = false;
              if (rx) {
                let wB;
                rx: for (let lo = 0, zC = rx.length; lo < zC; lo++)
                  if (((wB = rx[lo]), wB.href))
                    if (ZA) {
                      if (
                        !wB.href.startsWith("https://fonts.googleapis.com/") &&
                        wB.href.startsWith("http") &&
                        !wB.href.startsWith(location.origin)
                      ) {
                        Tb = true;
                        break rx;
                      }
                    } else {
                      Tb = true;
                      break rx;
                    }
              }
              return Tb;
            }
            function YA() {
              if (ny) return (0, XH.logInfo)("[getRulesSync] Using cors-copy."), ny.sheet.cssRules;
              if (QW()) return (0, XH.logInfo)("[getRulesSync] CSSImport detected."), null;
              const ZA = JE();
              if (
                rx instanceof HTMLLinkElement &&
                !(0, zC.isRelativeHrefOnAbsolutePath)(rx.href) &&
                Sg(ZA, false)
              )
                return (
                  (0, XH.logInfo)("[getRulesSync] CSSImportRule detected on non-local href."), null
                );
              if (Sg(ZA, true))
                return (0, XH.logInfo)("[getRulesSync] Cross-Origin CSSImportRule detected."), null;
              return (
                (0, XH.logInfo)("[getRulesSync] Using cssRules."),
                !ZA && (0, XH.logWarn)("[getRulesSync] cssRules is null, trying again."),
                ZA
              );
            }
            function ij() {
              if (ny) {
                if (rx.nextSibling !== ny) rx.parentNode.insertBefore(ny, rx.nextSibling);
                if (ny.nextSibling !== Ze) rx.parentNode.insertBefore(Ze, ny.nextSibling);
              } else if (rx.nextSibling !== Ze) rx.parentNode.insertBefore(Ze, rx.nextSibling);
            }
            function Re() {
              if (
                ((Ze =
                  rx instanceof SVGStyleElement
                    ? document.createElementNS("http://www.w3.org/2000/svg", "style")
                    : document.createElement("style")),
                Ze.classList.add(SO.STYLESHEET_COMMON_CLASSNAME),
                Ze.classList.add(SO.STYLESHEET_SYNC_SELECTOR.substring(1)),
                (Ze.media = "screen"),
                rx.title)
              )
                Ze.title = rx.title;
              Fc.add(Ze);
            }
            let oD = false,
              sy = false;
            const Ex = ++XF;
            async function d() {
              let ZA, Tb;
              if (rx instanceof HTMLLinkElement) {
                let [wB, lo] = IG();
                if (lo) (0, XH.logWarn)(lo);
                if ((!wB && !lo && !VX.isSafari) || (VX.isSafari && !rx.sheet) || wJ(lo)) {
                  try {
                    (0, XH.logInfo)(
                      `Linkelement ${Ex} is not loaded yet and thus will be await for`,
                      rx
                    ),
                      await FW(rx, Ex);
                  } catch (rx) {
                    (0, XH.logWarn)(rx), (sy = true);
                  }
                  if (dS) return null;
                  if ((([wB, lo] = IG()), lo)) (0, XH.logWarn)(lo);
                }
                if (wB) if (!Sg(wB, false)) return wB;
                if (((ZA = await uq(rx.href)), (Tb = (0, OE.getCSSBaseBath)(rx.href)), dS))
                  return null;
              } else if (QW())
                (ZA = rx.textContent.trim()), (Tb = (0, OE.getCSSBaseBath)(location.href));
              else return null;
              if (ZA) {
                try {
                  const wB = await EZ(ZA, Tb);
                  ny = UI(rx, wB);
                } catch (rx) {
                  (0, XH.logWarn)(rx);
                }
                if (ny)
                  return (zO = (0, uA.watchForNodePosition)(ny, "prev-sibling")), ny.sheet.cssRules;
              }
              return null;
            }
            function KO(rx) {
              const lo = YA();
              if (!lo) {
                if (rx.secondRound)
                  return (
                    (0, XH.logWarn)(
                      "Detected dead-lock at details(), returning early to prevent it."
                    ),
                    null
                  );
                if (oD || sy) return null;
                return (
                  (oD = true),
                  Tb(),
                  d()
                    .then((rx) => {
                      if (((oD = false), wB(), rx)) ZA();
                    })
                    .catch((rx) => {
                      (0, XH.logWarn)(rx), (oD = false), wB();
                    }),
                  null
                );
              }
              return { rules: lo };
            }
            let aB = false;
            function bb(rx, Tb) {
              const wB = YA();
              if (!wB) return;
              function lo(rx) {
                if (!rx) return;
                for (let ZA = rx.cssRules.length - 1; ZA >= 0; ZA--) rx.deleteRule(ZA);
              }
              function zC() {
                if (!Ze) Re();
                if ((QG && QG.stop(), ij(), Ze.sheet == null)) Ze.textContent = "";
                const rx = Ze.sheet;
                if ((lo(rx), QG)) QG.run();
                else
                  QG = (0, uA.watchForNodePosition)(Ze, "prev-sibling", () => {
                    (aB = true), XH();
                  });
                return Ze.sheet;
              }
              function XH() {
                const lo = aB;
                if (
                  ((aB = false),
                  iO.modifySheet({
                    prepareSheet: zC,
                    sourceCSSRules: wB,
                    theme: rx,
                    ignoreImageAnalysis: Tb,
                    force: lo,
                    isAsyncCancelled: () => dS
                  }),
                  (nm = Ze.sheet.cssRules.length === 0),
                  iO.shouldRebuildStyle())
                )
                  (0, uA.addReadyStateCompleteListener)(() => ZA());
              }
              (dS = false), XH();
            }
            function IG() {
              try {
                if (rx.sheet == null) return [null, null];
                return [rx.sheet.cssRules, null];
              } catch (rx) {
                return [null, rx];
              }
            }
            function wJ(rx) {
              return rx && rx.message && rx.message.includes("loading");
            }
            function JE() {
              const [rx, ZA] = IG();
              if (ZA) return (0, XH.logWarn)(ZA), null;
              return rx;
            }
            function YU() {
              if ((jT(), !yi && !(jG && rx.sheet))) tv();
            }
            let vu = null,
              xh = null;
            function uH() {
              const rx = JE();
              return rx ? rx.length : null;
            }
            function NF() {
              return uH() !== vu;
            }
            function tv() {
              (vu = uH()), Xo();
              const Tb = () => {
                if (NF()) (vu = uH()), ZA();
                if (jG && rx.sheet) return void Xo();
                xh = requestAnimationFrame(Tb);
              };
              Tb();
            }
            function Xo() {
              cancelAnimationFrame(xh);
            }
            let eU = false;
            function nK() {
              if (((jG = true), Xo(), eU)) return;
              function rx() {
                if (((eU = false), dS)) return;
                ZA();
              }
              if (((eU = true), typeof queueMicrotask === "function")) queueMicrotask(rx);
              else requestAnimationFrame(rx);
            }
            function jT() {
              rx.addEventListener(`${SO.EVENT_PREFIX}updateSheet`, nK);
            }
            function ba() {
              rx.removeEventListener(`${SO.EVENT_PREFIX}updateSheet`, nK);
            }
            function fL() {
              ba(), Xo();
            }
            function ar() {
              TE.disconnect(), (dS = true), zO && zO.stop(), QG && QG.stop(), fL();
            }
            function GW() {
              if ((ar(), (0, uA.removeNode)(ny), (0, uA.removeNode)(Ze), wB(), yU.has(Ex))) {
                const rx = yU.get(Ex);
                yU.delete(Ex), rx && rx();
              }
            }
            function nx() {
              if ((TE.observe(rx, vr), rx instanceof HTMLStyleElement)) YU();
            }
            const hQ = 10;
            let yc = 0;
            function bs() {
              if (!Ze) return;
              if ((yc++, yc > hQ))
                return void (0, XH.logWarn)("Style sheet was moved multiple times", rx);
              if (
                ((0, XH.logWarn)("Restore style", Ze, rx),
                ij(),
                zO && zO.skip(),
                QG && QG.skip(),
                !nm)
              )
                (aB = true), ZA();
            }
            return { details: KO, render: bb, pause: ar, destroy: GW, watch: nx, restore: bs };
          }
          async function FW(rx, ZA) {
            return new Promise((Tb, wB) => {
              const lo = () => {
                  rx.removeEventListener("load", zC),
                    rx.removeEventListener("error", uA),
                    yU.delete(ZA);
                },
                zC = () => {
                  lo(), (0, XH.logInfo)(`Linkelement ${ZA} has been loaded`), Tb();
                },
                uA = () => {
                  lo(), wB(`Linkelement ${ZA} couldn't be loaded. ${rx.href}`);
                };
              if (
                (yU.set(ZA, () => {
                  lo(), wB();
                }),
                rx.addEventListener("load", zC),
                rx.addEventListener("error", uA),
                !rx.href)
              )
                uA();
            });
          }
          function nm(rx) {
            return (0, OE.getCSSURLValue)(
              rx
                .substring(7)
                .trim()
                .replace(/;$/, "")
                .replace(/screen$/, "")
            );
          }
          async function uq(rx) {
            if (rx.startsWith("data:")) return await (await fetch(rx)).text();
            return await (0, Us.bgFetch)({
              url: rx,
              responseType: "text",
              mimeType: "text/css",
              origin: window.location.origin
            });
          }
          async function EZ(rx, ZA, Tb = new Map()) {
            (rx = (0, OE.removeCSSComments)(rx)),
              (rx = (0, OE.replaceCSSFontFace)(rx)),
              (rx = (0, OE.replaceCSSRelativeURLsWithAbsolute)(rx, ZA));
            const wB = (0, lo.getMatches)(OE.cssImportRegex, rx);
            for (const lo of wB) {
              const wB = nm(lo),
                uA = (0, zC.getAbsoluteURL)(ZA, wB);
              let Us;
              if (Tb.has(uA)) Us = Tb.get(uA);
              else
                try {
                  (Us = await uq(uA)),
                    Tb.set(uA, Us),
                    (Us = await EZ(Us, (0, OE.getCSSBaseBath)(uA), Tb));
                } catch (rx) {
                  (0, XH.logWarn)(rx), (Us = "");
                }
              rx = rx.split(lo).join(Us);
            }
            return (rx = rx.trim()), rx;
          }
          function UI(rx, ZA) {
            if (!ZA) return null;
            const Tb = document.createElement("style");
            return (
              Tb.classList.add(SO.STYLESHEET_COMMON_CLASSNAME),
              Tb.classList.add(SO.STYLESHEET_CORS_SELECTOR.substring(1)),
              (Tb.media = "screen"),
              (Tb.textContent = ZA),
              rx.parentNode.insertBefore(Tb, rx.nextSibling),
              (Tb.sheet.disabled = true),
              yI.add(Tb),
              Tb
            );
          }
          (Tb.cleanLoadingLinks = QG), (Tb.manageStyle = dS);
        },
        { NQ: 1, t5: 30, Cc: 40, Eo: 41, LI: 45, Pj: 18, KT: 19, Cr: 4, FZ: 12, "4o": 14 }
      ],
      14: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.createStyleSheetModifier = void 0);
          const wB = rx("Dp"),
            lo = rx("Cr"),
            zC = rx("Ai"),
            uA = rx("Zq"),
            XH = [
              "mode",
              "brightness",
              "contrast",
              "grayscale",
              "sepia",
              "darkSchemeBackgroundColor",
              "darkSchemeTextColor",
              "lightSchemeBackgroundColor",
              "lightSchemeTextColor"
            ];
          function OE(rx) {
            let ZA = "";
            return (
              XH.forEach((Tb) => {
                ZA += `${Tb}:${rx[Tb]};`;
              }),
              ZA
            );
          }
          const Us = (0, wB.createAsyncTasksQueue)();
          function ZQ() {
            let rx = 0;
            const ZA = new Set(),
              Tb = new Map(),
              wB = new Set();
            let XH = null,
              ZQ = false,
              VX = false;
            function SO() {
              return ZQ && !VX;
            }
            function yi(SO) {
              const yi = SO.sourceCSSRules,
                {
                  theme: ny,
                  ignoreImageAnalysis: Ze,
                  force: zO,
                  prepareSheet: Fc,
                  isAsyncCancelled: yI
                } = SO;
              let jG = Tb.size === 0;
              const XF = new Set(Tb.keys()),
                yU = OE(ny),
                QG = yU !== XH;
              if (ZQ) VX = true;
              const dS = [];
              if (
                ((0, lo.iterateCSSRules)(
                  yi,
                  (rx) => {
                    let wB = rx.cssText,
                      XH = false;
                    if ((XF.delete(wB), rx.parentRule instanceof CSSMediaRule))
                      wB += `;${rx.parentRule.media.mediaText}`;
                    if (!ZA.has(wB)) ZA.add(wB), (XH = true);
                    if (XH) jG = true;
                    else return void dS.push(Tb.get(wB));
                    if (rx.style.all === "revert") return;
                    const OE = [];
                    rx.style &&
                      (0, lo.iterateCSSDeclarations)(rx.style, (ZA, Tb) => {
                        const wB = (0, zC.getModifiableCSSDeclaration)(
                          ZA,
                          Tb,
                          rx,
                          uA.variablesStore,
                          Ze,
                          yI
                        );
                        if (wB) OE.push(wB);
                      });
                    let Us = null;
                    if (OE.length > 0) {
                      const ZA = rx.parentRule;
                      (Us = { selector: rx.selectorText, declarations: OE, parentRule: ZA }),
                        dS.push(Us);
                    }
                    Tb.set(wB, Us);
                  },
                  () => {
                    ZQ = true;
                  }
                ),
                XF.forEach((rx) => {
                  ZA.delete(rx), Tb.delete(rx);
                }),
                (XH = yU),
                !zO && !jG && !QG)
              )
                return;
              function FW(rx, ZA, Tb) {
                const { selector: wB, declarations: lo } = Tb,
                  zC = (rx) => {
                    const { property: ZA, value: Tb, important: wB, sourceValue: lo } = rx;
                    return `${ZA}: ${Tb == null ? lo : Tb}${wB ? " !important" : ""};`;
                  };
                let uA = "";
                lo.forEach((rx) => {
                  uA += `${zC(rx)} `;
                });
                const XH = `${wB} { ${uA} }`;
                rx.insertRule(XH, ZA);
              }
              rx++;
              const nm = new Map(),
                uq = new Map();
              let EZ = 0,
                UI = 0;
              const iO = { rule: null, rules: [], isGroup: true },
                TE = new WeakMap();
              function vr(rx) {
                if (rx == null) return iO;
                if (TE.has(rx)) return TE.get(rx);
                const ZA = { rule: rx, rules: [], isGroup: true };
                TE.set(rx, ZA);
                const Tb = vr(rx.parentRule);
                return Tb.rules.push(ZA), ZA;
              }
              wB.forEach((rx) => rx()),
                wB.clear(),
                dS
                  .filter((rx) => rx)
                  .forEach(({ selector: ZA, declarations: Tb, parentRule: lo }) => {
                    const zC = vr(lo),
                      uA = { selector: ZA, declarations: [], isGroup: false },
                      XH = uA.declarations;
                    function OE(ZA, Tb, wB, lo) {
                      const zC = ++EZ,
                        uA = {
                          property: ZA,
                          value: null,
                          important: wB,
                          asyncKey: zC,
                          sourceValue: lo
                        };
                      XH.push(uA);
                      const OE = rx;
                      Tb.then((ZA) => {
                        if (!ZA || yI() || OE !== rx) return;
                        (uA.value = ZA),
                          Us.add(() => {
                            if (yI() || OE !== rx) return;
                            YA(zC);
                          });
                      });
                    }
                    function ZQ(ZA, Tb, lo, zC) {
                      const { declarations: uA, onTypeChange: Us } = Tb,
                        ZQ = ++UI,
                        VX = rx,
                        SO = XH.length;
                      let yi = [];
                      if (uA.length === 0) {
                        const rx = {
                          property: ZA,
                          value: zC,
                          important: lo,
                          sourceValue: zC,
                          varKey: ZQ
                        };
                        XH.push(rx), (yi = [rx]);
                      }
                      uA.forEach((rx) => {
                        if (rx.value instanceof Promise) OE(rx.property, rx.value, lo, zC);
                        else {
                          const ZA = {
                            property: rx.property,
                            value: rx.value,
                            important: lo,
                            sourceValue: zC,
                            varKey: ZQ
                          };
                          XH.push(ZA), yi.push(ZA);
                        }
                      }),
                        Us.addListener((ZA) => {
                          if (yI() || VX !== rx) return;
                          const Tb = ZA.map((rx) => ({
                              property: rx.property,
                              value: rx.value,
                              important: lo,
                              sourceValue: zC,
                              varKey: ZQ
                            })),
                            wB = XH.indexOf(yi[0], SO);
                          XH.splice(wB, yi.length, ...Tb), (yi = Tb), ij(ZQ);
                        }),
                        wB.add(() => Us.removeListeners());
                    }
                    zC.rules.push(uA),
                      Tb.forEach(({ property: rx, value: ZA, important: Tb, sourceValue: wB }) => {
                        if (typeof ZA === "function") {
                          const lo = ZA(ny);
                          if (lo instanceof Promise) OE(rx, lo, Tb, wB);
                          else if (rx.startsWith("--")) ZQ(rx, lo, Tb, wB);
                          else XH.push({ property: rx, value: lo, important: Tb, sourceValue: wB });
                        } else XH.push({ property: rx, value: ZA, important: Tb, sourceValue: wB });
                      });
                  });
              const QW = Fc();
              function Sg() {
                function rx(rx, ZA) {
                  const { rule: Tb } = rx;
                  if (Tb instanceof CSSMediaRule) {
                    const { media: rx } = Tb,
                      wB = ZA.cssRules.length;
                    return ZA.insertRule(`@media ${rx.mediaText} {}`, wB), ZA.cssRules[wB];
                  }
                  return ZA;
                }
                function ZA(Tb, wB, lo) {
                  Tb.rules.forEach((Tb) => {
                    if (Tb.isGroup) {
                      const zC = rx(Tb, wB);
                      ZA(Tb, zC, lo);
                    } else lo(Tb, wB);
                  });
                }
                ZA(iO, QW, (rx, ZA) => {
                  const Tb = ZA.cssRules.length;
                  rx.declarations.forEach(({ asyncKey: wB, varKey: lo }) => {
                    if (wB != null) nm.set(wB, { rule: rx, target: ZA, index: Tb });
                    if (lo != null) uq.set(lo, { rule: rx, target: ZA, index: Tb });
                  }),
                    FW(ZA, Tb, rx);
                });
              }
              function YA(rx) {
                const { rule: ZA, target: Tb, index: wB } = nm.get(rx);
                Tb.deleteRule(wB), FW(Tb, wB, ZA), nm.delete(rx);
              }
              function ij(rx) {
                const { rule: ZA, target: Tb, index: wB } = uq.get(rx);
                Tb.deleteRule(wB), FW(Tb, wB, ZA);
              }
              Sg();
            }
            return { modifySheet: yi, shouldRebuildStyle: SO };
          }
          Tb.createStyleSheetModifier = ZQ;
        },
        { Dp: 42, Cr: 4, Ai: 10, Zq: 16 }
      ],
      15: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }), (Tb.injectProxy = void 0);
          const wB = rx("NQ");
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
        { NQ: 1 }
      ],
      16: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.replaceCSSVariablesNames = Tb.variablesStore = Tb.VariablesStore = void 0);
          const wB = rx("JW"),
            lo = rx("Eo"),
            zC = rx("Cr"),
            uA = rx("Ai"),
            XH = rx("DX"),
            OE = rx("NQ"),
            Us = 1 << 0,
            ZQ = 1 << 1,
            VX = 1 << 2,
            SO = 1 << 3;
          class yi {
            constructor() {
              (this.varTypes = new Map()),
                (this.rulesQueue = []),
                (this.definedVars = new Set()),
                (this.varRefs = new Map()),
                (this.unknownColorVars = new Set()),
                (this.unknownBgVars = new Set()),
                (this.undefinedVars = new Set()),
                (this.initialVarTypes = new Map()),
                (this.changedTypeVars = new Set()),
                (this.typeChangeSubscriptions = new Map()),
                (this.unstableVarValues = new Map());
            }
            clear() {
              this.varTypes.clear(),
                this.rulesQueue.splice(0),
                this.definedVars.clear(),
                this.varRefs.clear(),
                this.unknownColorVars.clear(),
                this.unknownBgVars.clear(),
                this.undefinedVars.clear(),
                this.initialVarTypes.clear(),
                this.changedTypeVars.clear(),
                this.typeChangeSubscriptions.clear(),
                this.unstableVarValues.clear();
            }
            isVarType(rx, ZA) {
              return this.varTypes.has(rx) && (this.varTypes.get(rx) & ZA) > 0;
            }
            addRulesForMatching(rx) {
              this.rulesQueue.push(rx);
            }
            matchVariablesAndDependants() {
              this.changedTypeVars.clear(),
                (this.initialVarTypes = new Map(this.varTypes)),
                this.collectRootVariables(),
                this.collectVariablesAndVarDep(this.rulesQueue),
                this.rulesQueue.splice(0),
                this.collectRootVarDependants(),
                this.varRefs.forEach((rx, ZA) => {
                  rx.forEach((rx) => {
                    if (this.varTypes.has(ZA)) this.resolveVariableType(rx, this.varTypes.get(ZA));
                  });
                }),
                this.unknownColorVars.forEach((rx) => {
                  if (this.unknownBgVars.has(rx))
                    this.unknownColorVars.delete(rx),
                      this.unknownBgVars.delete(rx),
                      this.resolveVariableType(rx, Us);
                  else if (this.isVarType(rx, Us | ZQ | VX)) this.unknownColorVars.delete(rx);
                  else this.undefinedVars.add(rx);
                }),
                this.unknownBgVars.forEach((rx) => {
                  const ZA =
                    this.findVarRef(
                      rx,
                      (rx) => this.unknownColorVars.has(rx) || this.isVarType(rx, ZQ | VX)
                    ) != null;
                  if (ZA)
                    this.itarateVarRefs(rx, (rx) => {
                      this.resolveVariableType(rx, Us);
                    });
                  else if (this.isVarType(rx, Us | SO)) this.unknownBgVars.delete(rx);
                  else this.undefinedVars.add(rx);
                }),
                this.changedTypeVars.forEach((rx) => {
                  if (this.typeChangeSubscriptions.has(rx))
                    this.typeChangeSubscriptions.get(rx).forEach((rx) => {
                      rx();
                    });
                }),
                this.changedTypeVars.clear();
            }
            getModifierForVariable(rx) {
              return (ZA) => {
                const {
                    varName: Tb,
                    sourceValue: wB,
                    rule: lo,
                    ignoredImgSelectors: zC,
                    isCancelled: XH
                  } = rx,
                  OE = () => {
                    const rx = [],
                      OE = (lo, zC, uA) => {
                        if (!this.isVarType(Tb, lo)) return;
                        const XH = zC(Tb);
                        let OE;
                        if (nm(wB))
                          if (uq(wB)) {
                            let rx = YA(wB, this.unstableVarValues);
                            if (!rx) rx = lo === Us ? "#ffffff" : "#000000";
                            OE = uA(rx, ZA);
                          } else
                            OE = yI(
                              wB,
                              (rx) => zC(rx),
                              (rx) => uA(rx, ZA)
                            );
                        else OE = uA(wB, ZA);
                        rx.push({ property: XH, value: OE });
                      };
                    if ((OE(Us, XF, vr), OE(ZQ, yU, QW), OE(VX, QG, Sg), this.isVarType(Tb, SO))) {
                      const OE = dS(Tb);
                      let Us = wB;
                      if (nm(wB))
                        Us = yI(
                          wB,
                          (rx) => XF(rx),
                          (rx) => vr(rx, ZA)
                        );
                      const ZQ = (0, uA.getBgImageModifier)(Us, lo, zC, XH);
                      (Us = typeof ZQ === "function" ? ZQ(ZA) : ZQ),
                        rx.push({ property: OE, value: Us });
                    }
                    return rx;
                  },
                  yi = new Set(),
                  ny = (rx) => {
                    const ZA = () => {
                      const ZA = OE();
                      rx(ZA);
                    };
                    yi.add(ZA), this.subscribeForVarTypeChange(Tb, ZA);
                  },
                  Ze = () => {
                    yi.forEach((rx) => {
                      this.unsubscribeFromVariableTypeChanges(Tb, rx);
                    });
                  };
                return {
                  declarations: OE(),
                  onTypeChange: { addListener: ny, removeListeners: Ze }
                };
              };
            }
            getModifierForVarDependant(rx, ZA) {
              if (ZA.match(/^\s*(rgb|hsl)a?\(/)) {
                const Tb = rx.startsWith("background"),
                  wB = EZ(rx);
                return (rx) => {
                  let lo = YA(ZA, this.unstableVarValues);
                  if (!lo) lo = Tb ? "#ffffff" : "#000000";
                  const zC = Tb ? vr : wB ? QW : Sg;
                  return zC(lo, rx);
                };
              }
              if (rx === "background-color")
                return (rx) =>
                  yI(
                    ZA,
                    (rx) => XF(rx),
                    (ZA) => vr(ZA, rx)
                  );
              if (EZ(rx))
                return (rx) =>
                  yI(
                    ZA,
                    (rx) => yU(rx),
                    (ZA) => QW(ZA, rx)
                  );
              if (rx === "background" || rx === "background-image" || rx === "box-shadow")
                return (Tb) => {
                  const wB = new Set(),
                    lo = () => {
                      const lo = yI(
                        ZA,
                        (rx) => {
                          if (this.isVarType(rx, Us)) return XF(rx);
                          if (this.isVarType(rx, SO)) return dS(rx);
                          return wB.add(rx), rx;
                        },
                        (rx) => vr(rx, Tb)
                      );
                      if (rx === "box-shadow") {
                        const rx = (0, uA.getShadowModifierWithInfo)(lo),
                          ZA = rx(Tb);
                        if (ZA.unparseableMatchesLength !== ZA.matchesLength) return ZA.result;
                      }
                      return lo;
                    },
                    zC = lo();
                  if (wB.size > 0)
                    return new Promise((rx) => {
                      const ZA = wB.values().next().value,
                        Tb = () => {
                          this.unsubscribeFromVariableTypeChanges(ZA, Tb);
                          const wB = lo();
                          rx(wB);
                        };
                      this.subscribeForVarTypeChange(ZA, Tb);
                    });
                  return zC;
                };
              if (rx.startsWith("border") || rx.startsWith("outline"))
                return (rx) =>
                  yI(
                    ZA,
                    (rx) => QG(rx),
                    (ZA) => Sg(ZA, rx)
                  );
              return null;
            }
            subscribeForVarTypeChange(rx, ZA) {
              if (!this.typeChangeSubscriptions.has(rx))
                this.typeChangeSubscriptions.set(rx, new Set());
              const Tb = this.typeChangeSubscriptions.get(rx);
              if (!Tb.has(ZA)) Tb.add(ZA);
            }
            unsubscribeFromVariableTypeChanges(rx, ZA) {
              if (this.typeChangeSubscriptions.has(rx))
                this.typeChangeSubscriptions.get(rx).delete(ZA);
            }
            collectVariablesAndVarDep(rx) {
              rx.forEach((rx) => {
                (0, zC.iterateCSSRules)(rx, (rx) => {
                  rx.style &&
                    (0, zC.iterateCSSDeclarations)(rx.style, (rx, ZA) => {
                      if (FW(rx)) this.inspectVariable(rx, ZA);
                      if (nm(ZA)) this.inspectVarDependant(rx, ZA);
                    });
                });
              });
            }
            collectRootVariables() {
              (0, zC.iterateCSSDeclarations)(document.documentElement.style, (rx, ZA) => {
                if (FW(rx)) this.inspectVariable(rx, ZA);
              });
            }
            inspectVariable(rx, ZA) {
              if ((this.unstableVarValues.set(rx, ZA), nm(ZA) && uq(ZA)))
                this.unknownColorVars.add(rx), this.definedVars.add(rx);
              if (this.definedVars.has(rx)) return;
              this.definedVars.add(rx);
              const Tb = UI.test(ZA) || (0, XH.parseColorWithCache)(ZA);
              if (Tb) this.unknownColorVars.add(rx);
              else if (
                ZA.includes("url(") ||
                ZA.includes("linear-gradient(") ||
                ZA.includes("radial-gradient(")
              )
                this.resolveVariableType(rx, SO);
            }
            resolveVariableType(rx, ZA) {
              const Tb = this.initialVarTypes.get(rx) || 0,
                wB = this.varTypes.get(rx) || 0,
                lo = wB | ZA;
              if ((this.varTypes.set(rx, lo), lo !== Tb || this.undefinedVars.has(rx)))
                this.changedTypeVars.add(rx), this.undefinedVars.delete(rx);
              this.unknownColorVars.delete(rx), this.unknownBgVars.delete(rx);
            }
            collectRootVarDependants() {
              (0, zC.iterateCSSDeclarations)(document.documentElement.style, (rx, ZA) => {
                if (nm(ZA)) this.inspectVarDependant(rx, ZA);
              });
            }
            inspectVarDependant(rx, ZA) {
              if (FW(rx))
                this.iterateVarDeps(ZA, (ZA) => {
                  if (!this.varRefs.has(rx)) this.varRefs.set(rx, new Set());
                  this.varRefs.get(rx).add(ZA);
                });
              else if (rx === "background-color" || rx === "box-shadow")
                this.iterateVarDeps(ZA, (rx) => this.resolveVariableType(rx, Us));
              else if (EZ(rx)) this.iterateVarDeps(ZA, (rx) => this.resolveVariableType(rx, ZQ));
              else if (rx.startsWith("border") || rx.startsWith("outline"))
                this.iterateVarDeps(ZA, (rx) => this.resolveVariableType(rx, VX));
              else if (rx === "background" || rx === "background-image")
                this.iterateVarDeps(ZA, (rx) => {
                  if (this.isVarType(rx, Us | SO)) return;
                  const ZA =
                    this.findVarRef(
                      rx,
                      (rx) => this.unknownColorVars.has(rx) || this.isVarType(rx, ZQ | VX)
                    ) != null;
                  this.itarateVarRefs(rx, (rx) => {
                    if (ZA) this.resolveVariableType(rx, Us);
                    else this.unknownBgVars.add(rx);
                  });
                });
            }
            iterateVarDeps(rx, ZA) {
              const Tb = new Set();
              jG(rx, (rx) => Tb.add(rx)), Tb.forEach((rx) => ZA(rx));
            }
            findVarRef(rx, ZA, Tb = new Set()) {
              if (Tb.has(rx)) return null;
              Tb.add(rx);
              const wB = ZA(rx);
              if (wB) return rx;
              const lo = this.varRefs.get(rx);
              if (!lo || lo.size === 0) return null;
              for (const rx of lo) {
                const wB = this.findVarRef(rx, ZA, Tb);
                if (wB) return wB;
              }
              return null;
            }
            itarateVarRefs(rx, ZA) {
              this.findVarRef(rx, (rx) => (ZA(rx), false));
            }
            setOnRootVariableChange(rx) {
              this.onRootVariableDefined = rx;
            }
            putRootVars(rx, ZA) {
              const Tb = rx.sheet;
              if (Tb.cssRules.length > 0) Tb.deleteRule(0);
              const wB = new Map();
              (0, zC.iterateCSSDeclarations)(document.documentElement.style, (rx, Tb) => {
                if (FW(rx)) {
                  if (this.isVarType(rx, Us)) wB.set(XF(rx), vr(Tb, ZA));
                  if (this.isVarType(rx, ZQ)) wB.set(yU(rx), QW(Tb, ZA));
                  if (this.isVarType(rx, VX)) wB.set(QG(rx), Sg(Tb, ZA));
                  this.subscribeForVarTypeChange(rx, this.onRootVariableDefined);
                }
              });
              const lo = [];
              lo.push(":root {");
              for (const [rx, ZA] of wB) lo.push(`    ${rx}: ${ZA};`);
              lo.push("}");
              const uA = lo.join("\n");
              Tb.insertRule(uA);
            }
          }
          function ny(rx, ZA = 0) {
            const Tb = rx.indexOf("var(", ZA);
            if (Tb >= 0) {
              const ZA = (0, lo.getParenthesesRange)(rx, Tb + 3);
              if (ZA) return { start: Tb, end: ZA.end };
            }
            return null;
          }
          function Ze(rx) {
            const ZA = [];
            let Tb = 0,
              wB;
            while ((wB = ny(rx, Tb))) {
              const { start: lo, end: zC } = wB;
              ZA.push({ start: lo, end: zC, value: rx.substring(lo, zC) }), (Tb = wB.end + 1);
            }
            return ZA;
          }
          function zO(rx, ZA) {
            const Tb = Ze(rx),
              wB = Tb.length;
            if (wB === 0) return rx;
            const lo = rx.length,
              zC = Tb.map((rx) => ZA(rx.value)),
              uA = [];
            uA.push(rx.substring(0, Tb[0].start));
            for (let ZA = 0; ZA < wB; ZA++) {
              uA.push(zC[ZA]);
              const XH = Tb[ZA].end,
                OE = ZA < wB - 1 ? Tb[ZA + 1].start : lo;
              uA.push(rx.substring(XH, OE));
            }
            return uA.join("");
          }
          function Fc(rx) {
            const ZA = rx.indexOf(",");
            let Tb, wB;
            if (ZA >= 0)
              (Tb = rx.substring(4, ZA).trim()), (wB = rx.substring(ZA + 1, rx.length - 1).trim());
            else (Tb = rx.substring(4, rx.length - 1).trim()), (wB = "");
            return { name: Tb, fallback: wB };
          }
          function yI(rx, ZA, Tb) {
            const wB = (rx) => {
              const { name: wB, fallback: lo } = Fc(rx),
                zC = ZA(wB);
              if (!lo) return `var(${zC})`;
              let uA;
              if (nm(lo)) uA = yI(lo, ZA, Tb);
              else if (Tb) uA = Tb(lo);
              else uA = lo;
              return `var(${zC}, ${uA})`;
            };
            return zO(rx, wB);
          }
          function jG(rx, ZA) {
            yI(rx, (rx) => (ZA(rx), rx));
          }
          function XF(rx) {
            return `--${OE.ROOT_VARS_PREFIX}-bg${rx}`;
          }
          function yU(rx) {
            return `--${OE.ROOT_VARS_PREFIX}-text${rx}`;
          }
          function QG(rx) {
            return `--${OE.ROOT_VARS_PREFIX}-border${rx}`;
          }
          function dS(rx) {
            return `--${OE.ROOT_VARS_PREFIX}-bgimg${rx}`;
          }
          function FW(rx) {
            return rx.startsWith("--");
          }
          function nm(rx) {
            return rx.includes("var(");
          }
          function uq(rx) {
            return rx.match(/^\s*(rgb|hsl)a?\(/);
          }
          function EZ(rx) {
            return rx === "color" || rx === "caret-color" || rx === "-webkit-text-fill-color";
          }
          (Tb.VariablesStore = yi),
            (Tb.variablesStore = new yi()),
            (Tb.replaceCSSVariablesNames = yI);
          const UI = /^\d{1,3}, ?\d{1,3}, ?\d{1,3}$/;
          function iO(rx) {
            if (UI.test(rx)) {
              const ZA = rx.split(",");
              let Tb = "rgb(";
              return (
                ZA.forEach((rx) => {
                  Tb += `${rx.trim()}, `;
                }),
                (Tb = Tb.substring(0, Tb.length - 2)),
                (Tb += ")"),
                { isRaw: true, color: Tb }
              );
            }
            return { isRaw: false, color: rx };
          }
          function TE(rx, ZA, Tb) {
            const { isRaw: wB, color: lo } = iO(rx),
              zC = (0, XH.parseColorWithCache)(lo);
            if (zC) {
              const rx = Tb(zC, ZA);
              if (wB) {
                const ZA = (0, XH.parseColorWithCache)(rx);
                return ZA ? `${ZA.r}, ${ZA.g}, ${ZA.b}` : rx;
              }
              return rx;
            }
            return lo;
          }
          function vr(rx, ZA) {
            return TE(rx, ZA, wB.modifyBackgroundColor);
          }
          function QW(rx, ZA) {
            return TE(rx, ZA, wB.modifyForegroundColor);
          }
          function Sg(rx, ZA) {
            return TE(rx, ZA, wB.modifyBorderColor);
          }
          function YA(rx, ZA, Tb = new Set()) {
            let wB = false;
            const lo = (rx) => {
                const { name: lo, fallback: zC } = Fc(rx);
                if (Tb.has(lo)) return (wB = true), null;
                Tb.add(lo);
                const uA = ZA.get(lo) || zC;
                let XH = null;
                if (uA)
                  if (nm(uA)) XH = YA(uA, ZA, Tb);
                  else XH = uA;
                if (!XH) return (wB = true), null;
                return XH;
              },
              zC = zO(rx, lo);
            if (wB) return null;
            return zC;
          }
        },
        { NQ: 1, JW: 22, DX: 33, Eo: 41, Cr: 4, Ai: 10 }
      ],
      17: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.stopWatchingForStyleChanges = Tb.watchForStyleChanges = void 0);
          const wB = rx("t5"),
            lo = rx("Pj"),
            zC = rx("Cp"),
            uA = rx("Cc"),
            XH = rx("NQ"),
            OE = [];
          let Us;
          const ZQ = new Map();
          let VX;
          function SO(rx) {
            if (!uA.isDefinedSelectorSupported) return;
            (0, wB.forEach)(rx.querySelectorAll(":not(:defined)"), (rx) => {
              let ZA = rx.tagName.toLowerCase();
              if (!ZA.includes("-")) {
                const Tb = rx.getAttribute("is");
                if (Tb) ZA = Tb;
                else return;
              }
              if (!ZQ.has(ZA))
                ZQ.set(ZA, new Set()),
                  zO(ZA).then(() => {
                    if (VX) {
                      const rx = ZQ.get(ZA);
                      ZQ.delete(ZA), VX(Array.from(rx));
                    }
                  });
              ZQ.get(ZA).add(rx);
            });
          }
          let yi = false;
          document.addEventListener(`${XH.EVENT_PREFIX}inlineScriptsAllowed`, () => {
            yi = true;
          });
          const ny = new Map();
          function Ze(rx) {
            if (((yi = true), ny.has(rx.detail.tag))) {
              const ZA = ny.get(rx.detail.tag);
              ZA();
            }
          }
          async function zO(rx) {
            return new Promise((ZA) => {
              if (window.customElements && typeof customElements.whenDefined === "function")
                customElements.whenDefined(rx).then(() => ZA());
              else {
                const Tb = () => {
                  const wB = ZQ.get(rx);
                  if (wB && wB.size > 0)
                    if (wB.values().next().value.matches(":defined")) ZA();
                    else requestAnimationFrame(Tb);
                };
                requestAnimationFrame(Tb);
              }
            });
          }
          function Fc(rx) {
            VX = rx;
          }
          function yI() {
            (VX = null),
              ZQ.clear(),
              document.removeEventListener(`${XH.EVENT_PREFIX}isDefined`, Ze);
          }
          function jG(rx, ZA, Tb) {
            yU();
            const uA = new Set(rx),
              ZQ = new WeakMap(),
              VX = new WeakMap();
            function yi(rx) {
              ZQ.set(rx, rx.previousElementSibling), VX.set(rx, rx.nextElementSibling);
            }
            function ny(rx) {
              ZQ.delete(rx), VX.delete(rx);
            }
            function zO(rx) {
              return (
                rx.previousElementSibling !== ZQ.get(rx) || rx.nextElementSibling !== VX.get(rx)
              );
            }
            function yI(rx) {
              const { createdStyles: Tb, removedStyles: wB, movedStyles: lo } = rx;
              if (
                (Tb.forEach((rx) => yi(rx)),
                lo.forEach((rx) => yi(rx)),
                wB.forEach((rx) => ny(rx)),
                Tb.forEach((rx) => uA.add(rx)),
                wB.forEach((rx) => uA.delete(rx)),
                Tb.size + wB.size + lo.size > 0)
              )
                ZA({
                  created: Array.from(Tb),
                  removed: Array.from(wB),
                  moved: Array.from(lo),
                  updated: []
                });
            }
            function jG({ additions: rx, moves: ZA, deletions: Tb }) {
              const wB = new Set(),
                uA = new Set(),
                XH = new Set();
              rx.forEach((rx) => (0, zC.getManageableStyles)(rx).forEach((rx) => wB.add(rx))),
                Tb.forEach((rx) => (0, zC.getManageableStyles)(rx).forEach((rx) => uA.add(rx))),
                ZA.forEach((rx) => (0, zC.getManageableStyles)(rx).forEach((rx) => XH.add(rx))),
                yI({ createdStyles: wB, removedStyles: uA, movedStyles: XH }),
                rx.forEach((rx) => {
                  (0, lo.iterateShadowHosts)(rx, FW), SO(rx);
                });
            }
            function XF(rx) {
              const ZA = new Set((0, zC.getManageableStyles)(rx)),
                Tb = new Set(),
                wB = new Set(),
                XH = new Set();
              ZA.forEach((rx) => {
                if (!uA.has(rx)) Tb.add(rx);
              }),
                uA.forEach((rx) => {
                  if (!ZA.has(rx)) wB.add(rx);
                }),
                ZA.forEach((rx) => {
                  if (!Tb.has(rx) && !wB.has(rx) && zO(rx)) XH.add(rx);
                }),
                yI({ createdStyles: Tb, removedStyles: wB, movedStyles: XH }),
                (0, lo.iterateShadowHosts)(rx, FW),
                SO(rx);
            }
            function QG(rx) {
              const Tb = new Set(),
                wB = new Set();
              if (
                (rx.forEach((rx) => {
                  const { target: ZA } = rx;
                  if (ZA.isConnected)
                    if ((0, zC.shouldManageStyle)(ZA)) Tb.add(ZA);
                    else if (ZA instanceof HTMLLinkElement && ZA.disabled) wB.add(ZA);
                }),
                Tb.size + wB.size > 0)
              )
                ZA({ updated: Array.from(Tb), created: [], removed: Array.from(wB), moved: [] });
            }
            function dS(rx) {
              const ZA = (0, lo.createOptimizedTreeObserver)(rx, {
                  onMinorMutations: jG,
                  onHugeMutations: XF
                }),
                Tb = new MutationObserver(QG);
              Tb.observe(rx, {
                attributes: true,
                attributeFilter: ["rel", "disabled", "media", "href"],
                subtree: true
              }),
                OE.push(ZA, Tb),
                Us.add(rx);
            }
            function FW(rx) {
              const { shadowRoot: ZA } = rx;
              if (ZA == null || Us.has(ZA)) return;
              dS(ZA), Tb(ZA);
            }
            rx.forEach(yi),
              dS(document),
              (0, lo.iterateShadowHosts)(document.documentElement, FW),
              Fc((rx) => {
                const Tb = [];
                rx.forEach((rx) => (0, wB.push)(Tb, (0, zC.getManageableStyles)(rx.shadowRoot))),
                  ZA({ created: Tb, updated: [], removed: [], moved: [] }),
                  rx.forEach((rx) => {
                    const { shadowRoot: ZA } = rx;
                    if (ZA == null) return;
                    FW(rx), (0, lo.iterateShadowHosts)(ZA, FW), SO(ZA);
                  });
              }),
              document.addEventListener(`${XH.EVENT_PREFIX}isDefined`, Ze),
              SO(document);
          }
          function XF() {
            OE.forEach((rx) => rx.disconnect()), OE.splice(0, OE.length), (Us = new WeakSet());
          }
          function yU() {
            XF(), yI();
          }
          (Tb.watchForStyleChanges = jG), (Tb.stopWatchingForStyleChanges = yU);
        },
        { NQ: 1, t5: 30, Cc: 40, Pj: 18, Cp: 13 }
      ],
      18: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.createOptimizedTreeObserver =
              Tb.cleanReadyStateCompleteListeners =
              Tb.addReadyStateCompleteListener =
              Tb.isReadyStateComplete =
              Tb.removeDOMReadyListener =
              Tb.addDOMReadyListener =
              Tb.setIsDOMReady =
              Tb.isDOMReady =
              Tb.iterateShadowHosts =
              Tb.watchForNodePosition =
              Tb.removeNode =
              Tb.createNodeAsap =
                void 0);
          const wB = rx("KT"),
            lo = rx("Dp"),
            zC = rx("t5"),
            uA = rx("sp");
          function XH({
            selectNode: rx,
            createNode: ZA,
            updateNode: Tb,
            selectTarget: wB,
            createTarget: lo,
            isTargetMutation: zC
          }) {
            const uA = wB();
            if (uA) {
              const wB = rx();
              if (wB) Tb(wB);
              else ZA(uA);
            } else {
              const Tb = new MutationObserver((Tb) => {
                  const lo = Tb.find(zC);
                  if (lo) {
                    XH();
                    const Tb = wB();
                    rx() || ZA(Tb);
                  }
                }),
                uA = () => {
                  if (document.readyState !== "complete") return;
                  XH();
                  const Tb = wB() || lo();
                  rx() || ZA(Tb);
                },
                XH = () => {
                  document.removeEventListener("readystatechange", uA), Tb.disconnect();
                };
              if (document.readyState === "complete") uA();
              else
                document.addEventListener("readystatechange", uA),
                  Tb.observe(document, { childList: true, subtree: true });
            }
          }
          function OE(rx) {
            rx && rx.parentNode && rx.parentNode.removeChild(rx);
          }
          function Us(rx, ZA, Tb = Function.prototype) {
            const zC = 10,
              XH = (0, uA.getDuration)({ seconds: 2 }),
              OE = (0, uA.getDuration)({ seconds: 10 }),
              Us = rx.previousSibling;
            let ZQ = rx.parentNode;
            if (!ZQ) throw new Error("Unable to watch for node position: parent element not found");
            if (ZA === "prev-sibling" && !Us)
              throw new Error("Unable to watch for node position: there is no previous sibling");
            let VX = 0,
              SO = null,
              yi = null;
            const ny = (0, lo.throttle)(() => {
                if (yi) return;
                VX++;
                const lo = Date.now();
                if (SO == null) SO = lo;
                else if (VX >= zC) {
                  if (lo - SO < OE)
                    return (
                      (0, wB.logWarn)(`Node position watcher paused: retry in ${XH}ms`, rx, Us),
                      void (yi = setTimeout(() => {
                        (SO = null), (VX = 0), (yi = null), ny();
                      }, XH))
                    );
                  (SO = lo), (VX = 1);
                }
                if (ZA === "head")
                  if (Us && Us.parentNode !== ZQ)
                    return (
                      (0, wB.logWarn)(
                        "Unable to restore node position: sibling parent changed",
                        rx,
                        Us,
                        ZQ
                      ),
                      void Fc()
                    );
                if (ZA === "prev-sibling") {
                  if (Us.parentNode == null)
                    return (
                      (0, wB.logWarn)(
                        "Unable to restore node position: sibling was removed",
                        rx,
                        Us,
                        ZQ
                      ),
                      void Fc()
                    );
                  if (Us.parentNode !== ZQ)
                    (0, wB.logWarn)("Style was moved to another parent", rx, Us, ZQ),
                      jG(Us.parentNode);
                }
                if (ZA === "head" && !ZQ.isConnected) ZQ = document.head;
                (0, wB.logWarn)("Restoring node position", rx, Us, ZQ),
                  ZQ.insertBefore(rx, Us && Us.isConnected ? Us.nextSibling : ZQ.firstChild),
                  Ze.takeRecords(),
                  Tb && Tb();
              }),
              Ze = new MutationObserver(() => {
                if (
                  (ZA === "head" && (rx.parentNode !== ZQ || !rx.parentNode.isConnected)) ||
                  (ZA === "prev-sibling" && rx.previousSibling !== Us)
                )
                  ny();
              }),
              zO = () => {
                Ze.observe(ZQ, { childList: true });
              },
              Fc = () => {
                clearTimeout(yi), Ze.disconnect(), ny.cancel();
              },
              yI = () => {
                Ze.takeRecords();
              },
              jG = (rx) => {
                (ZQ = rx), Fc(), zO();
              };
            return zO(), { run: zO, stop: Fc, skip: yI };
          }
          function ZQ(rx, ZA) {
            if (rx == null) return;
            const Tb = document.createTreeWalker(rx, NodeFilter.SHOW_ELEMENT, {
              acceptNode: (rx) =>
                rx.shadowRoot == null ? NodeFilter.FILTER_SKIP : NodeFilter.FILTER_ACCEPT
            });
            for (
              let wB = rx.shadowRoot ? Tb.currentNode : Tb.nextNode();
              wB != null;
              wB = Tb.nextNode()
            ) {
              if (wB.classList.contains("surfingkeys_hints_host")) continue;
              ZA(wB), ZQ(wB.shadowRoot, ZA);
            }
          }
          (Tb.createNodeAsap = XH),
            (Tb.removeNode = OE),
            (Tb.watchForNodePosition = Us),
            (Tb.iterateShadowHosts = ZQ);
          let VX = () =>
            document.readyState === "complete" || document.readyState === "interactive";
          function SO(rx) {
            Tb.isDOMReady = rx;
          }
          (Tb.isDOMReady = VX), (Tb.setIsDOMReady = SO);
          const yi = new Set();
          function ny(rx) {
            (0, Tb.isDOMReady)() ? rx() : yi.add(rx);
          }
          function Ze(rx) {
            yi.delete(rx);
          }
          function zO() {
            return document.readyState === "complete";
          }
          (Tb.addDOMReadyListener = ny),
            (Tb.removeDOMReadyListener = Ze),
            (Tb.isReadyStateComplete = zO);
          const Fc = new Set();
          function yI(rx) {
            zO() ? rx() : Fc.add(rx);
          }
          function jG() {
            Fc.clear();
          }
          if (
            ((Tb.addReadyStateCompleteListener = yI),
            (Tb.cleanReadyStateCompleteListeners = jG),
            !(0, Tb.isDOMReady)())
          ) {
            const rx = () => {
              if ((0, Tb.isDOMReady)())
                if ((yi.forEach((rx) => rx()), yi.clear(), zO()))
                  document.removeEventListener("readystatechange", rx),
                    Fc.forEach((rx) => rx()),
                    Fc.clear();
            };
            document.addEventListener("readystatechange", rx);
          }
          const XF = 1e3;
          function yU(rx) {
            if (rx.length > XF) return true;
            let ZA = 0;
            for (let Tb = 0; Tb < rx.length; Tb++)
              if (((ZA += rx[Tb].addedNodes.length), ZA > XF)) return true;
            return false;
          }
          function QG(rx) {
            const ZA = new Set(),
              Tb = new Set(),
              wB = new Set();
            rx.forEach((rx) => {
              (0, zC.forEach)(rx.addedNodes, (rx) => {
                if (rx instanceof Element && rx.isConnected) ZA.add(rx);
              }),
                (0, zC.forEach)(rx.removedNodes, (rx) => {
                  if (rx instanceof Element)
                    if (rx.isConnected) wB.add(rx), ZA.delete(rx);
                    else Tb.add(rx);
                });
            });
            const lo = [],
              uA = [];
            return (
              ZA.forEach((rx) => {
                if (ZA.has(rx.parentElement)) lo.push(rx);
              }),
              Tb.forEach((rx) => {
                if (Tb.has(rx.parentElement)) uA.push(rx);
              }),
              lo.forEach((rx) => ZA.delete(rx)),
              uA.forEach((rx) => Tb.delete(rx)),
              { additions: ZA, moves: wB, deletions: Tb }
            );
          }
          const dS = new Map(),
            FW = new WeakMap();
          function nm(rx, ZA) {
            let wB, lo, zC;
            if (dS.has(rx)) (wB = dS.get(rx)), (lo = FW.get(wB));
            else {
              let ZA = false,
                uA = false;
              (wB = new MutationObserver((wB) => {
                if (yU(wB)) {
                  if (!ZA || (0, Tb.isDOMReady)()) lo.forEach(({ onHugeMutations: ZA }) => ZA(rx));
                  else if (!uA)
                    (zC = () => lo.forEach(({ onHugeMutations: ZA }) => ZA(rx))),
                      ny(zC),
                      (uA = true);
                  ZA = true;
                } else {
                  const rx = QG(wB);
                  lo.forEach(({ onMinorMutations: ZA }) => ZA(rx));
                }
              })),
                wB.observe(rx, { childList: true, subtree: true }),
                dS.set(rx, wB),
                (lo = new Set()),
                FW.set(wB, lo);
            }
            return (
              lo.add(ZA),
              {
                disconnect() {
                  if ((lo.delete(ZA), zC)) Ze(zC);
                  if (lo.size === 0) wB.disconnect(), FW.delete(wB), dS.delete(rx);
                }
              }
            );
          }
          Tb.createOptimizedTreeObserver = nm;
        },
        { t5: 30, Dp: 42, sp: 43, KT: 19 }
      ],
      19: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.logInfoCollapsed = Tb.logWarn = Tb.logInfo = void 0);
          const wB = rx("Qa"),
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
        { Qa: 37 }
      ],
      20: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.DEFAULT_SETTINGS =
              Tb.DEFAULT_COLORSCHEME =
              Tb.DEFAULT_THEME =
              Tb.DEFAULT_COLORS =
                void 0);
          const wB = rx("k7"),
            lo = rx("xG"),
            zC = rx("Yo");
          (Tb.DEFAULT_COLORS = {
            darkScheme: { background: "#181a1b", text: "#e8e6e3" },
            lightScheme: { background: "#181a1b", text: "#e8e6e3" }
          }),
            (Tb.DEFAULT_THEME = {
              mode: 1,
              brightness: 100,
              contrast: 110,
              grayscale: 0,
              sepia: 0,
              useFont: false,
              fontFamily: lo.isMacOS ? "Helvetica Neue" : lo.isWindows ? "Segoe UI" : "Open Sans",
              textStroke: 0,
              engine: wB.ThemeEngine.dynamicTheme,
              stylesheet: "",
              darkSchemeBackgroundColor: Tb.DEFAULT_COLORS.darkScheme.background,
              darkSchemeTextColor: Tb.DEFAULT_COLORS.darkScheme.text,
              lightSchemeBackgroundColor: Tb.DEFAULT_COLORS.lightScheme.background,
              lightSchemeTextColor: Tb.DEFAULT_COLORS.lightScheme.text,
              scrollbarColor: lo.isMacOS ? "" : "auto",
              selectionColor: "auto",
              styleSystemControls: false,
              lightColorScheme: "Default",
              darkColorScheme: "Default",
              immediateModify: false
            }),
            (Tb.DEFAULT_COLORSCHEME = {
              light: {
                Default: {
                  backgroundColor: Tb.DEFAULT_COLORS.lightScheme.background,
                  textColor: Tb.DEFAULT_COLORS.lightScheme.text
                }
              },
              dark: {
                Default: {
                  backgroundColor: Tb.DEFAULT_COLORS.darkScheme.background,
                  textColor: Tb.DEFAULT_COLORS.darkScheme.text
                }
              }
            }),
            (Tb.DEFAULT_SETTINGS = {
              enabled: true,
              fetchNews: true,
              theme: Tb.DEFAULT_THEME,
              presets: [],
              customThemes: [],
              siteList: [],
              siteListEnabled: [],
              applyToListedOnly: false,
              changeBrowserTheme: false,
              syncSettings: true,
              syncSitesFixes: false,
              automation: { enabled: false, mode: zC.AutomationMode.NONE, behavior: "OnOff" },
              time: { activation: "18:00", deactivation: "9:00" },
              location: { latitude: null, longitude: null },
              previewNewDesign: false,
              enableForPDF: true,
              enableForProtectedPages: false,
              enableContextMenus: false,
              detectDarkTheme: false
            });
        },
        { k7: 25, Yo: 32, xG: 40 }
      ],
      21: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.formatInversionFixes =
              Tb.parseInversionFixes =
              Tb.getInversionFixesFor =
              Tb.getCSSFilterValue =
              Tb.cssFilterStyleSheetTemplate =
              Tb.hasFirefoxNewRootBehavior =
              Tb.hasPatchForChromiumIssue501582 =
              Tb.FilterMode =
                void 0);
          const wB = rx("QY"),
            lo = rx("f5"),
            zC = rx("pN"),
            uA = rx("tZ"),
            XH = rx("hh"),
            OE = rx("Pt"),
            Us = rx("zz");
          var ZQ;
          function VX() {
            return true;
          }
          function SO() {
            return Boolean(
              Us.isFirefox && (0, Us.compareChromeVersions)(Us.firefoxVersion, "102.0") >= 0
            );
          }
          function yi(rx, ZA, Tb, wB, lo) {
            const zC = Ze(rx),
              uA = "invert(100%) hue-rotate(180deg)";
            return ny(zC, uA, rx, ZA, Tb, wB, lo);
          }
          function ny(rx, ZA, Tb, wB, zC, uA, XH) {
            const Us = jG(wB, uA, XH),
              VX = [];
            if ((VX.push("@media screen {"), rx && zC))
              VX.push(""), VX.push("/* Leading rule */"), VX.push(zO(rx));
            if (Tb.mode === ZQ.dark)
              VX.push(""), VX.push("/* Reverse rule */"), VX.push(yI(ZA, Us));
            if (Tb.useFont || Tb.textStroke > 0)
              VX.push(""), VX.push("/* Font */"), VX.push((0, OE.createTextStyle)(Tb));
            if (
              (VX.push(""),
              VX.push("/* Text contrast */"),
              VX.push("html {"),
              VX.push("  text-shadow: 0 0 0 !important;"),
              VX.push("}"),
              VX.push(""),
              VX.push("/* Full screen */"),
              [":-webkit-full-screen", ":-moz-full-screen", ":fullscreen"].forEach((rx) => {
                VX.push(`${rx}, ${rx} * {`),
                  VX.push("  -webkit-filter: none !important;"),
                  VX.push("  filter: none !important;"),
                  VX.push("}");
              }),
              zC)
            ) {
              const rx = [255, 255, 255],
                ZA =
                  !true && !SO() && Tb.mode === ZQ.dark
                    ? (0, lo.applyColorMatrix)(rx, (0, lo.createFilterMatrix)(Tb)).map(Math.round)
                    : rx;
              VX.push(""),
                VX.push("/* Page background */"),
                VX.push("html {"),
                VX.push(`  background: rgb(${ZA.join(",")}) !important;`),
                VX.push("}");
            }
            if (Us.css && Us.css.length > 0 && Tb.mode === ZQ.dark)
              VX.push(""), VX.push("/* Custom rules */"), VX.push(Us.css);
            return VX.push(""), VX.push("}"), VX.join("\n");
          }
          function Ze(rx) {
            const ZA = [];
            if (rx.mode === ZQ.dark) ZA.push("invert(100%) hue-rotate(180deg)");
            if (rx.brightness !== 100) ZA.push(`brightness(${rx.brightness}%)`);
            if (rx.contrast !== 100) ZA.push(`contrast(${rx.contrast}%)`);
            if (rx.grayscale !== 0) ZA.push(`grayscale(${rx.grayscale}%)`);
            if (rx.sepia !== 0) ZA.push(`sepia(${rx.sepia}%)`);
            if (ZA.length === 0) return null;
            return ZA.join(" ");
          }
          function zO(rx) {
            return [
              "html {",
              `  -webkit-filter: ${rx} !important;`,
              `  filter: ${rx} !important;`,
              "}"
            ].join("\n");
          }
          function Fc(rx) {
            return rx.map((rx) => rx.replace(/\,$/, "")).join(",\n");
          }
          function yI(rx, ZA) {
            const Tb = [];
            if (ZA.invert.length > 0)
              Tb.push(`${Fc(ZA.invert)} {`),
                Tb.push(`  -webkit-filter: ${rx} !important;`),
                Tb.push(`  filter: ${rx} !important;`),
                Tb.push("}");
            if (ZA.noinvert.length > 0)
              Tb.push(`${Fc(ZA.noinvert)} {`),
                Tb.push("  -webkit-filter: none !important;"),
                Tb.push("  filter: none !important;"),
                Tb.push("}");
            if (ZA.removebg.length > 0)
              Tb.push(`${Fc(ZA.removebg)} {`),
                Tb.push("  background: white !important;"),
                Tb.push("}");
            return Tb.join("\n");
          }
          function jG(rx, ZA, Tb) {
            const wB = (0, zC.getSitesFixesFor)(rx, ZA, Tb, {
                commands: Object.keys(XF),
                getCommandPropName: (rx) => XF[rx],
                parseCommandValue: (rx, ZA) => {
                  if (rx === "CSS") return ZA.trim();
                  return (0, uA.parseArray)(ZA);
                }
              }),
              lo = {
                url: wB[0].url,
                invert: wB[0].invert || [],
                noinvert: wB[0].noinvert || [],
                removebg: wB[0].removebg || [],
                css: wB[0].css || ""
              };
            if (rx) {
              const ZA = wB
                .slice(1)
                .filter((ZA) => (0, XH.isURLInList)(rx, ZA.url))
                .sort((rx, ZA) => ZA.url[0].length - rx.url[0].length);
              if (ZA.length > 0) {
                const rx = ZA[0];
                return {
                  url: rx.url,
                  invert: lo.invert.concat(rx.invert || []),
                  noinvert: lo.noinvert.concat(rx.noinvert || []),
                  removebg: lo.removebg.concat(rx.removebg || []),
                  css: [lo.css, rx.css].filter((rx) => rx).join("\n")
                };
              }
            }
            return lo;
          }
          (function (rx) {
            (rx[(rx["light"] = 0)] = "light"), (rx[(rx["dark"] = 1)] = "dark");
          })((ZQ = Tb.FilterMode || (Tb.FilterMode = {}))),
            (Tb.hasPatchForChromiumIssue501582 = VX),
            (Tb.hasFirefoxNewRootBehavior = SO),
            (Tb.default = yi),
            (Tb.cssFilterStyleSheetTemplate = ny),
            (Tb.getCSSFilterValue = Ze),
            (Tb.getInversionFixesFor = jG);
          const XF = {
            INVERT: "invert",
            "NO INVERT": "noinvert",
            "REMOVE BG": "removebg",
            CSS: "css"
          };
          function yU(rx) {
            return (0, zC.parseSitesFixesConfig)(rx, {
              commands: Object.keys(XF),
              getCommandPropName: (rx) => XF[rx],
              parseCommandValue: (rx, ZA) => {
                if (rx === "CSS") return ZA.trim();
                return (0, uA.parseArray)(ZA);
              }
            });
          }
          function QG(rx) {
            const ZA = rx
              .slice()
              .sort((rx, ZA) => (0, XH.compareURLPatterns)(rx.url[0], ZA.url[0]));
            return (0, wB.formatSitesFixesConfig)(ZA, {
              props: Object.values(XF),
              getPropCommandName: (rx) => Object.entries(XF).find(([, ZA]) => ZA === rx)[0],
              formatPropValue: (rx, ZA) => {
                if (rx === "css") return ZA.trim().replace(/\n+/g, "\n");
                return (0, uA.formatArray)(ZA).trim();
              },
              shouldIgnoreProp: (rx, ZA) => {
                if (rx === "css") return !ZA;
                return !(Array.isArray(ZA) && ZA.length > 0);
              }
            });
          }
          (Tb.parseInversionFixes = yU), (Tb.formatInversionFixes = QG);
        },
        { zz: 40, tZ: 41, hh: 45, Pt: 24, QY: 26, f5: 27, pN: 28 }
      ],
      22: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.modifyGradientColor =
              Tb.modifyShadowColor =
              Tb.modifyBorderColor =
              Tb.modifyForegroundColor =
              Tb.modifyBackgroundColor =
              Tb.modifyColor =
              Tb.clearColorModificationCache =
                void 0);
          const wB = rx("UE"),
            lo = rx("VF"),
            zC = rx("f5");
          function uA(rx) {
            const ZA = rx.mode === 1,
              Tb = ZA ? "darkSchemeBackgroundColor" : "lightSchemeBackgroundColor";
            return rx[Tb];
          }
          function XH(rx) {
            const ZA = rx.mode === 1,
              Tb = ZA ? "darkSchemeTextColor" : "lightSchemeTextColor";
            return rx[Tb];
          }
          const OE = new Map();
          function Us() {
            OE.clear();
          }
          Tb.clearColorModificationCache = Us;
          const ZQ = ["r", "g", "b", "a"],
            VX = [
              "mode",
              "brightness",
              "contrast",
              "grayscale",
              "sepia",
              "darkSchemeBackgroundColor",
              "darkSchemeTextColor",
              "lightSchemeBackgroundColor",
              "lightSchemeTextColor"
            ];
          function SO(rx, ZA) {
            let Tb = "";
            return (
              ZQ.forEach((ZA) => {
                Tb += `${rx[ZA]};`;
              }),
              VX.forEach((rx) => {
                Tb += `${ZA[rx]};`;
              }),
              Tb
            );
          }
          function yi(rx, ZA, Tb, lo, uA) {
            let XH;
            if (OE.has(Tb)) XH = OE.get(Tb);
            else (XH = new Map()), OE.set(Tb, XH);
            const Us = SO(rx, ZA);
            if (XH.has(Us)) return XH.get(Us);
            const ZQ = (0, wB.rgbToHSL)(rx),
              VX = lo == null ? null : (0, wB.parseToHSLWithCache)(lo),
              yi = uA == null ? null : (0, wB.parseToHSLWithCache)(uA),
              ny = Tb(ZQ, VX, yi),
              { r: Ze, g: zO, b: Fc, a: yI } = (0, wB.hslToRGB)(ny),
              jG = (0, zC.createFilterMatrix)(ZA),
              [XF, yU, QG] = (0, zC.applyColorMatrix)([Ze, zO, Fc], jG),
              dS =
                yI === 1
                  ? (0, wB.rgbToHexString)({ r: XF, g: yU, b: QG })
                  : (0, wB.rgbToString)({ r: XF, g: yU, b: QG, a: yI });
            return XH.set(Us, dS), dS;
          }
          function ny(rx) {
            return rx;
          }
          function Ze(rx, ZA) {
            return yi(rx, ZA, ny);
          }
          function zO(rx, ZA) {
            const Tb = uA(ZA),
              wB = XH(ZA);
            return yi(rx, ZA, Fc, wB, Tb);
          }
          function Fc({ h: rx, s: ZA, l: Tb, a: wB }, zC, uA) {
            const XH = Tb < 0.5;
            let OE;
            if (XH) OE = Tb < 0.2 || ZA < 0.12;
            else {
              const wB = rx > 200 && rx < 280;
              OE = ZA < 0.24 || (Tb > 0.8 && wB);
            }
            let Us = rx,
              ZQ = Tb;
            if (OE)
              if (XH) (Us = zC.h), (ZQ = zC.s);
              else (Us = uA.h), (ZQ = uA.s);
            const VX = (0, lo.scale)(Tb, 0, 1, zC.l, uA.l);
            return { h: Us, s: ZQ, l: VX, a: wB };
          }
          Tb.modifyColor = Ze;
          const yI = 0.4;
          function jG({ h: rx, s: ZA, l: Tb, a: wB }, zC) {
            const uA = Tb < 0.5,
              XH = rx > 200 && rx < 280,
              OE = ZA < 0.12 || (Tb > 0.8 && XH);
            if (uA) {
              const uA = (0, lo.scale)(Tb, 0, 0.5, 0, yI);
              if (OE) {
                const rx = zC.h,
                  ZA = zC.s;
                return { h: rx, s: ZA, l: uA, a: wB };
              }
              return { h: rx, s: ZA, l: uA, a: wB };
            }
            let Us = (0, lo.scale)(Tb, 0.5, 1, yI, zC.l);
            if (OE) {
              const rx = zC.h,
                ZA = zC.s;
              return { h: rx, s: ZA, l: Us, a: wB };
            }
            let ZQ = rx;
            const VX = rx > 60 && rx < 180;
            if (VX) {
              const ZA = rx > 120;
              if (ZA) ZQ = (0, lo.scale)(rx, 120, 180, 135, 180);
              else ZQ = (0, lo.scale)(rx, 60, 120, 60, 105);
            }
            if (ZQ > 40 && ZQ < 80) Us *= 0.75;
            return { h: ZQ, s: ZA, l: Us, a: wB };
          }
          function XF(rx, ZA) {
            if (ZA.mode === 0) return zO(rx, ZA);
            const Tb = uA(ZA);
            return yi(rx, Object.assign(Object.assign({}, ZA), { mode: 0 }), jG, Tb);
          }
          Tb.modifyBackgroundColor = XF;
          const yU = 0.55;
          function QG(rx) {
            return (0, lo.scale)(rx, 205, 245, 205, 220);
          }
          function dS({ h: rx, s: ZA, l: Tb, a: wB }, zC) {
            const uA = Tb > 0.5,
              XH = Tb < 0.2 || ZA < 0.24,
              OE = !XH && rx > 205 && rx < 245;
            if (uA) {
              const uA = (0, lo.scale)(Tb, 0.5, 1, yU, zC.l);
              if (XH) {
                const rx = zC.h,
                  ZA = zC.s;
                return { h: rx, s: ZA, l: uA, a: wB };
              }
              let Us = rx;
              if (OE) Us = QG(rx);
              return { h: Us, s: ZA, l: uA, a: wB };
            }
            if (XH) {
              const rx = zC.h,
                ZA = zC.s,
                uA = (0, lo.scale)(Tb, 0, 0.5, zC.l, yU);
              return { h: rx, s: ZA, l: uA, a: wB };
            }
            let Us = rx,
              ZQ;
            if (OE) (Us = QG(rx)), (ZQ = (0, lo.scale)(Tb, 0, 0.5, zC.l, Math.min(1, yU + 0.05)));
            else ZQ = (0, lo.scale)(Tb, 0, 0.5, zC.l, yU);
            return { h: Us, s: ZA, l: ZQ, a: wB };
          }
          function FW(rx, ZA) {
            if (ZA.mode === 0) return zO(rx, ZA);
            const Tb = XH(ZA);
            return yi(rx, Object.assign(Object.assign({}, ZA), { mode: 0 }), dS, Tb);
          }
          function nm({ h: rx, s: ZA, l: Tb, a: wB }, zC, uA) {
            const XH = Tb < 0.5,
              OE = Tb < 0.2 || ZA < 0.24;
            let Us = rx,
              ZQ = ZA;
            if (OE)
              if (XH) (Us = zC.h), (ZQ = zC.s);
              else (Us = uA.h), (ZQ = uA.s);
            const VX = (0, lo.scale)(Tb, 0, 1, 0.5, 0.2);
            return { h: Us, s: ZQ, l: VX, a: wB };
          }
          function uq(rx, ZA) {
            if (ZA.mode === 0) return zO(rx, ZA);
            const Tb = XH(ZA),
              wB = uA(ZA);
            return yi(rx, Object.assign(Object.assign({}, ZA), { mode: 0 }), nm, Tb, wB);
          }
          function EZ(rx, ZA) {
            return XF(rx, ZA);
          }
          function UI(rx, ZA) {
            return XF(rx, ZA);
          }
          (Tb.modifyForegroundColor = FW),
            (Tb.modifyBorderColor = uq),
            (Tb.modifyShadowColor = EZ),
            (Tb.modifyGradientColor = UI);
        },
        { UE: 33, VF: 36, f5: 27 }
      ],
      23: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.getSVGReverseFilterMatrixValue =
              Tb.getSVGFilterMatrixValue =
              Tb.createSVGFilterStylesheet =
                void 0);
          const wB = rx("f5"),
            lo = rx("vc"),
            zC = rx("zz"),
            uA = rx("TD");
          function XH(rx, ZA, Tb, wB, XH) {
            let Us, SO;
            if (zC.isFirefox) (Us = OE(ZQ(rx))), (SO = OE(VX()));
            else
              (Us = `url(#${uA.MISC_PREFIX}-filter)`),
                (SO = `url(#${uA.MISC_PREFIX}-reverse-filter)`);
            return (0, lo.cssFilterStyleSheetTemplate)(Us, SO, rx, ZA, Tb, wB, XH);
          }
          function OE(rx) {
            const ZA = `${uA.MISC_PREFIX}-filter`,
              Tb = [
                '<svg xmlns="http://www.w3.org/2000/svg">',
                `<filter id="${ZA}" style="color-interpolation-filters: sRGB;">`,
                `<feColorMatrix type="matrix" values="${rx}" />`,
                "</filter>",
                "</svg>"
              ].join("");
            return `url(data:image/svg+xml;base64,${btoa(Tb)}#${ZA})`;
          }
          function Us(rx) {
            return rx
              .slice(0, 4)
              .map((rx) => rx.map((rx) => rx.toFixed(3)).join(" "))
              .join(" ");
          }
          function ZQ(rx) {
            return Us((0, wB.createFilterMatrix)(rx));
          }
          function VX() {
            return Us(wB.Matrix.invertNHue());
          }
          (Tb.createSVGFilterStylesheet = XH),
            (Tb.getSVGFilterMatrixValue = ZQ),
            (Tb.getSVGReverseFilterMatrixValue = VX);
        },
        { TD: 1, zz: 40, vc: 21, f5: 27 }
      ],
      24: [
        function (rx, ZA, Tb) {
          "use strict";
          function wB(rx) {
            const ZA = [];
            if (
              (ZA.push(
                '*:not(pre, pre *, code, .far, .fa, .glyphicon, [class*="vjs-"], .fab, .fa-github, .fas, .material-icons, .icofont, .typcn, mu, [class*="mu-"], .glyphicon, .icon) {'
              ),
              rx.useFont && rx.fontFamily)
            )
              ZA.push(`  font-family: ${rx.fontFamily} !important;`);
            if (rx.textStroke > 0)
              ZA.push(`  -webkit-text-stroke: ${rx.textStroke}px !important;`),
                ZA.push(`  text-stroke: ${rx.textStroke}px !important;`);
            return ZA.push("}"), ZA.join("\n");
          }
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.createTextStyle = void 0),
            (Tb.createTextStyle = wB);
        },
        {}
      ],
      25: [
        function (rx, ZA, Tb) {
          "use strict";
          var wB;
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.ThemeEngine = void 0),
            (function (rx) {
              (rx["cssFilter"] = "cssFilter"),
                (rx["svgFilter"] = "svgFilter"),
                (rx["staticTheme"] = "staticTheme"),
                (rx["dynamicTheme"] = "dynamicTheme");
            })((wB = Tb.ThemeEngine || (Tb.ThemeEngine = {})));
        },
        {}
      ],
      26: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.formatSitesFixesConfig = void 0);
          const wB = rx("t5");
          function lo(rx, ZA) {
            const Tb = [];
            return (
              rx.forEach((lo, zC) => {
                if (
                  ((0, wB.push)(Tb, lo.url),
                  ZA.props.forEach((rx) => {
                    const wB = ZA.getPropCommandName(rx),
                      zC = lo[rx];
                    if (ZA.shouldIgnoreProp(rx, zC)) return;
                    Tb.push(""), Tb.push(wB);
                    const uA = ZA.formatPropValue(rx, zC);
                    if (uA) Tb.push(uA);
                  }),
                  zC < rx.length - 1)
                )
                  Tb.push(""), Tb.push("=".repeat(32)), Tb.push("");
              }),
              Tb.push(""),
              Tb.join("\n")
            );
          }
          Tb.formatSitesFixesConfig = lo;
        },
        { t5: 30 }
      ],
      27: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.Matrix = Tb.applyColorMatrix = Tb.createFilterMatrix = void 0);
          const wB = rx("aP");
          function lo(rx) {
            let ZA = Tb.Matrix.identity();
            if (rx.sepia !== 0) ZA = (0, wB.multiplyMatrices)(ZA, Tb.Matrix.sepia(rx.sepia / 100));
            if (rx.grayscale !== 0)
              ZA = (0, wB.multiplyMatrices)(ZA, Tb.Matrix.grayscale(rx.grayscale / 100));
            if (rx.contrast !== 100)
              ZA = (0, wB.multiplyMatrices)(ZA, Tb.Matrix.contrast(rx.contrast / 100));
            if (rx.brightness !== 100)
              ZA = (0, wB.multiplyMatrices)(ZA, Tb.Matrix.brightness(rx.brightness / 100));
            if (rx.mode === 1) ZA = (0, wB.multiplyMatrices)(ZA, Tb.Matrix.invertNHue());
            return ZA;
          }
          function zC([rx, ZA, Tb], lo) {
            const zC = [[rx / 255], [ZA / 255], [Tb / 255], [1], [1]],
              uA = (0, wB.multiplyMatrices)(lo, zC);
            return [0, 1, 2].map((rx) => (0, wB.clamp)(Math.round(uA[rx][0] * 255), 0, 255));
          }
          (Tb.createFilterMatrix = lo),
            (Tb.applyColorMatrix = zC),
            (Tb.Matrix = {
              identity: () => [
                [1, 0, 0, 0, 0],
                [0, 1, 0, 0, 0],
                [0, 0, 1, 0, 0],
                [0, 0, 0, 1, 0],
                [0, 0, 0, 0, 1]
              ],
              invertNHue: () => [
                [0.333, -0.667, -0.667, 0, 1],
                [-0.667, 0.333, -0.667, 0, 1],
                [-0.667, -0.667, 0.333, 0, 1],
                [0, 0, 0, 1, 0],
                [0, 0, 0, 0, 1]
              ],
              brightness: (rx) => [
                [rx, 0, 0, 0, 0],
                [0, rx, 0, 0, 0],
                [0, 0, rx, 0, 0],
                [0, 0, 0, 1, 0],
                [0, 0, 0, 0, 1]
              ],
              contrast(rx) {
                const ZA = (1 - rx) / 2;
                return [
                  [rx, 0, 0, 0, ZA],
                  [0, rx, 0, 0, ZA],
                  [0, 0, rx, 0, ZA],
                  [0, 0, 0, 1, 0],
                  [0, 0, 0, 0, 1]
                ];
              },
              sepia: (rx) => [
                [
                  0.393 + 0.607 * (1 - rx),
                  0.769 - 0.769 * (1 - rx),
                  0.189 - 0.189 * (1 - rx),
                  0,
                  0
                ],
                [
                  0.349 - 0.349 * (1 - rx),
                  0.686 + 0.314 * (1 - rx),
                  0.168 - 0.168 * (1 - rx),
                  0,
                  0
                ],
                [
                  0.272 - 0.272 * (1 - rx),
                  0.534 - 0.534 * (1 - rx),
                  0.131 + 0.869 * (1 - rx),
                  0,
                  0
                ],
                [0, 0, 0, 1, 0],
                [0, 0, 0, 0, 1]
              ],
              grayscale: (rx) => [
                [
                  0.2126 + 0.7874 * (1 - rx),
                  0.7152 - 0.7152 * (1 - rx),
                  0.0722 - 0.0722 * (1 - rx),
                  0,
                  0
                ],
                [
                  0.2126 - 0.2126 * (1 - rx),
                  0.7152 + 0.2848 * (1 - rx),
                  0.0722 - 0.0722 * (1 - rx),
                  0,
                  0
                ],
                [
                  0.2126 - 0.2126 * (1 - rx),
                  0.7152 - 0.7152 * (1 - rx),
                  0.0722 + 0.9278 * (1 - rx),
                  0,
                  0
                ],
                [0, 0, 0, 1, 0],
                [0, 0, 0, 0, 1]
              ]
            });
        },
        { aP: 36 }
      ],
      28: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.isURLInSiteList =
              Tb.indexSiteListConfig =
              Tb.getSitesFixesFor =
              Tb.indexSitesFixesConfig =
              Tb.getDomain =
              Tb.parseSitesFixesConfig =
                void 0);
          const wB = rx("LI"),
            lo = rx("Eo"),
            zC = 6e4;
          function uA(rx, ZA) {
            const Tb = [],
              wB = rx.replace(/\r/g, "").split(/^\s*={2,}\s*$/gm);
            return (
              wB.forEach((rx) => {
                const wB = rx.split("\n"),
                  zC = [];
                if (
                  (wB.forEach((rx, ZA) => {
                    if (rx.match(/^[A-Z]+(\s[A-Z]+){0,2}$/)) zC.push(ZA);
                  }),
                  zC.length === 0)
                )
                  return;
                const uA = { url: (0, lo.parseArray)(wB.slice(0, zC[0]).join("\n")) };
                zC.forEach((rx, Tb) => {
                  const lo = wB[rx].trim(),
                    XH = wB.slice(rx + 1, Tb === zC.length - 1 ? wB.length : zC[Tb + 1]).join("\n"),
                    OE = ZA.getCommandPropName(lo);
                  if (!OE) return;
                  const Us = ZA.parseCommandValue(lo, XH);
                  uA[OE] = Us;
                }),
                  Tb.push(uA);
              }),
              Tb
            );
          }
          function XH(rx) {
            try {
              return new URL(rx).hostname.toLowerCase();
            } catch (ZA) {
              return rx.split("/")[0].toLowerCase();
            }
          }
          function OE(rx) {
            return rx
              .map(([rx, ZA]) => {
                const Tb = rx.toString(36),
                  wB = ZA.toString(36);
                return "0".repeat(4 - Tb.length) + Tb + "0".repeat(3 - wB.length) + wB;
              })
              .join("");
          }
          function Us(rx, ZA) {
            const Tb = (4 + 3) * ZA,
              wB = parseInt(rx.substring(Tb + 0, Tb + 4), 36),
              lo = parseInt(rx.substring(Tb + 4, Tb + 4 + 3), 36);
            return [wB, wB + lo];
          }
          function ZQ(rx, ZA, Tb) {
            if (!rx[ZA]) rx[ZA] = [Tb];
            else if (!rx[ZA].includes(Tb)) rx[ZA].push(Tb);
          }
          function VX(rx) {
            const ZA = rx.lastIndexOf("*"),
              Tb = rx.substring(ZA + 2);
            if (ZA < 0 || Tb.length === 0) return rx.split(".");
            const wB = [Tb],
              lo = rx.substring(0, ZA);
            return (
              lo
                .split(".")
                .filter(Boolean)
                .forEach((rx) => wB.concat(rx)),
              wB
            );
          }
          function SO(rx) {
            const ZA = {},
              Tb = {},
              lo = [],
              zC = {},
              uA = [];
            for (let Tb = 0; Tb < rx.length; Tb++) {
              const OE = rx[Tb],
                Us = new Set();
              for (const rx of OE) {
                const zC = XH(rx);
                if ((0, wB.isFullyQualifiedDomain)(zC)) ZQ(ZA, zC, Tb);
                else if ((0, wB.isFullyQualifiedDomainWildcard)(zC)) {
                  const rx = VX(zC);
                  uA.push({ labels: rx, index: Tb }), rx.forEach((rx) => Us.add(rx));
                } else {
                  lo.push(Tb);
                  break;
                }
              }
              for (const rx of Us)
                if (zC[rx]) zC[rx]++;
                else zC[rx] = 1;
            }
            for (const { labels: rx, index: ZA } of uA) {
              let wB = rx[0];
              for (const ZA of rx) if (zC[ZA] < zC[wB]) wB = ZA;
              ZQ(Tb, wB, ZA);
            }
            return { domains: ZA, domainLabels: Tb, nonstandard: lo };
          }
          function yi(rx, ZA, Tb, wB, zC) {
            const uA = rx.substring(Tb, wB),
              XH = uA.split("\n"),
              OE = [];
            if (
              (XH.forEach((rx, ZA) => {
                if (rx.match(/^[A-Z]+(\s[A-Z]+){0,2}$/)) OE.push(ZA);
              }),
              OE.length === 0)
            )
              return;
            ZA.push([Tb, wB - Tb]);
            const Us = (0, lo.parseArray)(XH.slice(0, OE[0]).join("\n"));
            zC.push(Us);
          }
          function ny(rx) {
            const ZA = [],
              Tb = [];
            let wB = 0;
            const lo = /^\s*={2,}\s*$/gm;
            let zC;
            while ((zC = lo.exec(rx))) {
              const lo = zC.index,
                uA = zC.index + zC[0].length;
              yi(rx, Tb, wB, lo, ZA), (wB = uA);
            }
            return yi(rx, Tb, wB, rx.length, ZA), { urls: ZA, offsets: Tb };
          }
          function Ze(rx) {
            const { urls: ZA, offsets: Tb } = ny(rx),
              { domains: wB, domainLabels: lo, nonstandard: zC } = SO(ZA);
            return {
              offsets: OE(Tb),
              domains: wB,
              domainLabels: lo,
              nonstandard: zC,
              cacheDomainIndex: {},
              cacheSiteFix: {},
              cacheCleanupTimer: null
            };
          }
          function zO(rx, ZA, Tb) {
            const lo = XH(rx),
              zC = lo.split(".");
            let uA = [];
            if ("*" in ZA.domainLabels) uA = uA.concat(ZA.domainLabels["*"]);
            for (const rx of zC)
              if (rx in ZA.domainLabels) {
                const zC = ZA.domainLabels[rx];
                for (const rx of zC) {
                  const ZA = Tb(rx);
                  for (const Tb of ZA) {
                    const ZA = XH(Tb);
                    if (
                      (0, wB.isFullyQualifiedDomainWildcard)(ZA) &&
                      (0, wB.fullyQualifiedDomainMatchesWildcard)(ZA, lo)
                    )
                      uA.push(rx);
                  }
                }
              }
            for (let rx = 0; rx < zC.length; rx++) {
              const Tb = zC.slice(rx).join(".");
              if (Tb in ZA.domains) uA = uA.concat(ZA.domains[Tb]);
              if (Tb in ZA.domainLabels) uA = uA.concat(ZA.domainLabels[Tb]);
            }
            return (uA = uA.concat(ZA.nonstandard)), (uA = Array.from(new Set(uA))), uA;
          }
          function Fc(rx, ZA, Tb, wB) {
            if (wB in ZA.cacheSiteFix) return ZA.cacheSiteFix[wB];
            const [lo, zC] = Us(ZA.offsets, wB),
              XH = rx.substring(lo, zC),
              OE = uA(XH, Tb)[0];
            return (ZA.cacheSiteFix[wB] = OE), OE;
          }
          function yI(rx) {
            clearTimeout(rx.cacheCleanupTimer),
              (rx.cacheCleanupTimer = setTimeout(() => {
                (rx.cacheCleanupTimer = null), (rx.cacheDomainIndex = {}), (rx.cacheSiteFix = {});
              }, zC));
          }
          function jG(rx, ZA, Tb, wB) {
            const lo = [],
              zC = XH(rx);
            if (!Tb.cacheDomainIndex[zC])
              Tb.cacheDomainIndex[zC] = zO(zC, Tb, (rx) => Fc(ZA, Tb, wB, rx).url);
            const uA = Tb.cacheDomainIndex[zC];
            for (const rx of uA) {
              const zC = Fc(ZA, Tb, wB, rx);
              lo.push(zC);
            }
            return yI(Tb), lo;
          }
          function XF(rx) {
            const ZA = (0, lo.parseArray)(rx),
              Tb = ZA.map((rx) => [rx]),
              { domains: wB, domainLabels: zC, nonstandard: uA } = SO(Tb);
            return { domains: wB, domainLabels: zC, nonstandard: uA, urls: ZA };
          }
          function yU(rx, ZA) {
            const Tb = XH(rx),
              wB = zO(Tb, ZA, (rx) => [ZA.urls[rx]]),
              lo = [];
            for (const rx of wB) lo.push(ZA.urls[rx]);
            return lo;
          }
          function QG(rx, ZA) {
            if (ZA === null) return false;
            const Tb = yU(rx, ZA);
            return (0, wB.isURLInList)(rx, Tb);
          }
          (Tb.parseSitesFixesConfig = uA),
            (Tb.getDomain = XH),
            (Tb.indexSitesFixesConfig = Ze),
            (Tb.getSitesFixesFor = jG),
            (Tb.indexSiteListConfig = XF),
            (Tb.isURLInSiteList = QG);
        },
        { Eo: 41, LI: 45 }
      ],
      29: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.PREFIX = void 0),
            (Tb.PREFIX = "dm");
        },
        {}
      ],
      30: [
        function (rx, ZA, Tb) {
          "use strict";
          function wB(rx) {
            return rx.length != null;
          }
          function lo(rx, ZA) {
            if (wB(rx)) for (let Tb = 0, wB = rx.length; Tb < wB; Tb++) ZA(rx[Tb]);
            else for (const Tb of rx) ZA(Tb);
          }
          function zC(rx, ZA) {
            lo(ZA, (ZA) => rx.push(ZA));
          }
          function uA(rx) {
            const ZA = [];
            for (let Tb = 0, wB = rx.length; Tb < wB; Tb++) ZA.push(rx[Tb]);
            return ZA;
          }
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.toArray = Tb.push = Tb.forEach = void 0),
            (Tb.forEach = lo),
            (Tb.push = zC),
            (Tb.toArray = uA);
        },
        {}
      ],
      31: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true });
          class wB {
            constructor() {
              (this.queue = []), (this.timerId = null), (this.frameDuration = 1e3 / 60);
            }
            addToQueue(rx) {
              this.queue.push(rx), this.startQueue();
            }
            stopQueue() {
              if (this.timerId !== null) cancelAnimationFrame(this.timerId), (this.timerId = null);
              this.queue = [];
            }
            startQueue() {
              if (this.timerId) return;
              this.timerId = requestAnimationFrame(() => {
                this.timerId = null;
                const rx = Date.now();
                let ZA;
                while ((ZA = this.queue.shift()))
                  if ((ZA(), Date.now() - rx >= this.frameDuration)) {
                    this.startQueue();
                    break;
                  }
              });
            }
          }
          Tb.default = wB;
        },
        {}
      ],
      32: [
        function (rx, ZA, Tb) {
          "use strict";
          var wB;
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.AutomationMode = void 0),
            (function (rx) {
              (rx["NONE"] = ""),
                (rx["TIME"] = "time"),
                (rx["SYSTEM"] = "system"),
                (rx["LOCATION"] = "location");
            })((wB = Tb.AutomationMode || (Tb.AutomationMode = {})));
        },
        {}
      ],
      33: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.getSRGBLightness =
              Tb.lowerCalcExpression =
              Tb.parse =
              Tb.hslToString =
              Tb.rgbToHexString =
              Tb.rgbToString =
              Tb.rgbToHSL =
              Tb.hslToRGB =
              Tb.clearColorCache =
              Tb.parseToHSLWithCache =
              Tb.parseColorWithCache =
                void 0);
          const wB = rx("hq"),
            lo = rx("Ti"),
            zC = new Map(),
            uA = new Map();
          function XH(rx) {
            if (((rx = rx.trim()), uA.has(rx))) return uA.get(rx);
            if (rx.includes("calc(")) rx = vr(rx);
            const ZA = jG(rx);
            return ZA && uA.set(rx, ZA), ZA;
          }
          function OE(rx) {
            if (zC.has(rx)) return zC.get(rx);
            const ZA = XH(rx);
            if (!ZA) return null;
            const Tb = VX(ZA);
            return zC.set(rx, Tb), Tb;
          }
          function Us() {
            zC.clear(), uA.clear();
          }
          function ZQ({ h: rx, s: ZA, l: Tb, a: wB = 1 }) {
            if (ZA === 0) {
              const [rx, ZA, lo] = [Tb, Tb, Tb].map((rx) => Math.round(rx * 255));
              return { r: rx, g: lo, b: ZA, a: wB };
            }
            const lo = (1 - Math.abs(2 * Tb - 1)) * ZA,
              zC = lo * (1 - Math.abs(((rx / 60) % 2) - 1)),
              uA = Tb - lo / 2,
              [XH, OE, Us] = (
                rx < 60
                  ? [lo, zC, 0]
                  : rx < 120
                    ? [zC, lo, 0]
                    : rx < 180
                      ? [0, lo, zC]
                      : rx < 240
                        ? [0, zC, lo]
                        : rx < 300
                          ? [zC, 0, lo]
                          : [lo, 0, zC]
              ).map((rx) => Math.round((rx + uA) * 255));
            return { r: XH, g: OE, b: Us, a: wB };
          }
          function VX({ r: rx, g: ZA, b: Tb, a: wB = 1 }) {
            const lo = rx / 255,
              zC = ZA / 255,
              uA = Tb / 255,
              XH = Math.max(lo, zC, uA),
              OE = Math.min(lo, zC, uA),
              Us = XH - OE,
              ZQ = (XH + OE) / 2;
            if (Us === 0) return { h: 0, s: 0, l: ZQ, a: wB };
            let VX =
              (XH === lo
                ? ((zC - uA) / Us) % 6
                : XH === zC
                  ? (uA - lo) / Us + 2
                  : (lo - zC) / Us + 4) * 60;
            if (VX < 0) VX += 360;
            const SO = Us / (1 - Math.abs(2 * ZQ - 1));
            return { h: VX, s: SO, l: ZQ, a: wB };
          }
          function SO(rx, ZA = 0) {
            const Tb = rx.toFixed(ZA);
            if (ZA === 0) return Tb;
            const wB = Tb.indexOf(".");
            if (wB >= 0) {
              const rx = Tb.match(/0+$/);
              if (rx) {
                if (rx.index === wB + 1) return Tb.substring(0, wB);
                return Tb.substring(0, rx.index);
              }
            }
            return Tb;
          }
          function yi(rx) {
            const { r: ZA, g: Tb, b: wB, a: lo } = rx;
            if (lo != null && lo < 1) return `rgba(${SO(ZA)}, ${SO(Tb)}, ${SO(wB)}, ${SO(lo, 2)})`;
            return `rgb(${SO(ZA)}, ${SO(Tb)}, ${SO(wB)})`;
          }
          function ny({ r: rx, g: ZA, b: Tb, a: wB }) {
            return `#${(wB != null && wB < 1 ? [rx, ZA, Tb, Math.round(wB * 255)] : [rx, ZA, Tb]).map((rx) => `${rx < 16 ? "0" : ""}${rx.toString(16)}`).join("")}`;
          }
          function Ze(rx) {
            const { h: ZA, s: Tb, l: wB, a: lo } = rx;
            if (lo != null && lo < 1)
              return `hsla(${SO(ZA)}, ${SO(Tb * 100)}%, ${SO(wB * 100)}%, ${SO(lo, 2)})`;
            return `hsl(${SO(ZA)}, ${SO(Tb * 100)}%, ${SO(wB * 100)}%)`;
          }
          (Tb.parseColorWithCache = XH),
            (Tb.parseToHSLWithCache = OE),
            (Tb.clearColorCache = Us),
            (Tb.hslToRGB = ZQ),
            (Tb.rgbToHSL = VX),
            (Tb.rgbToString = yi),
            (Tb.rgbToHexString = ny),
            (Tb.hslToString = Ze);
          const zO = /^rgba?\([^\(\)]+\)$/,
            Fc = /^hsla?\([^\(\)]+\)$/,
            yI = /^#[0-9a-f]+$/i;
          function jG(rx) {
            const ZA = rx.trim().toLowerCase();
            if (ZA.match(zO)) return FW(ZA);
            if (ZA.match(Fc)) return EZ(ZA);
            if (ZA.match(yI)) return UI(ZA);
            if (QW.has(ZA)) return iO(ZA);
            if (Sg.has(ZA)) return TE(ZA);
            if (rx === "transparent") return { r: 0, g: 0, b: 0, a: 0 };
            return null;
          }
          function XF(rx) {
            const ZA = [];
            let Tb = 0,
              wB = false;
            const lo = rx.indexOf("(");
            rx = rx.substring(lo + 1, rx.length - 1);
            for (let lo = 0; lo < rx.length; lo++) {
              const zC = rx[lo];
              if ((zC >= "0" && zC <= "9") || zC === "." || zC === "+" || zC === "-") wB = true;
              else if (wB && (zC === " " || zC === "," || zC === "/"))
                ZA.push(rx.substring(Tb, lo)), (wB = false), (Tb = lo + 1);
              else if (!wB) Tb = lo + 1;
            }
            if (wB) ZA.push(rx.substring(Tb, rx.length));
            return ZA;
          }
          function yU(rx, ZA, Tb) {
            const wB = XF(rx),
              lo = Object.entries(Tb),
              zC = wB
                .map((rx) => rx.trim())
                .map((rx, Tb) => {
                  let wB;
                  const zC = lo.find(([ZA]) => rx.endsWith(ZA));
                  if (zC)
                    wB = (parseFloat(rx.substring(0, rx.length - zC[0].length)) / zC[1]) * ZA[Tb];
                  else wB = parseFloat(rx);
                  if (ZA[Tb] > 1) return Math.round(wB);
                  return wB;
                });
            return zC;
          }
          Tb.parse = jG;
          const QG = [255, 255, 255, 1],
            dS = { "%": 100 };
          function FW(rx) {
            const [ZA, Tb, wB, lo = 1] = yU(rx, QG, dS);
            return { r: ZA, g: Tb, b: wB, a: lo };
          }
          const nm = [360, 1, 1, 1],
            uq = { "%": 100, deg: 360, rad: 2 * Math.PI, turn: 1 };
          function EZ(rx) {
            const [ZA, Tb, wB, lo = 1] = yU(rx, nm, uq);
            return ZQ({ h: ZA, s: Tb, l: wB, a: lo });
          }
          function UI(rx) {
            const ZA = rx.substring(1);
            switch (ZA.length) {
              case 3:
              case 4: {
                const [rx, Tb, wB] = [0, 1, 2].map((rx) => parseInt(`${ZA[rx]}${ZA[rx]}`, 16)),
                  lo = ZA.length === 3 ? 1 : parseInt(`${ZA[3]}${ZA[3]}`, 16) / 255;
                return { r: rx, g: Tb, b: wB, a: lo };
              }
              case 6:
              case 8: {
                const [rx, Tb, wB] = [0, 2, 4].map((rx) => parseInt(ZA.substring(rx, rx + 2), 16)),
                  lo = ZA.length === 6 ? 1 : parseInt(ZA.substring(6, 8), 16) / 255;
                return { r: rx, g: Tb, b: wB, a: lo };
              }
            }
            return null;
          }
          function iO(rx) {
            const ZA = QW.get(rx);
            return { r: (ZA >> 16) & 255, g: (ZA >> 8) & 255, b: (ZA >> 0) & 255, a: 1 };
          }
          function TE(rx) {
            const ZA = Sg.get(rx);
            return { r: (ZA >> 16) & 255, g: (ZA >> 8) & 255, b: (ZA >> 0) & 255, a: 1 };
          }
          function vr(rx) {
            let ZA = 0;
            const Tb = (ZA, Tb, wB) => {
              rx = rx.substring(0, ZA) + wB + rx.substring(Tb);
            };
            while ((ZA = rx.indexOf("calc(")) !== -1) {
              const zC = (0, lo.getParenthesesRange)(rx, ZA);
              if (!zC) break;
              let uA = rx.slice(zC.start + 1, zC.end - 1);
              const XH = uA.includes("%");
              uA = uA.split("%").join("");
              const OE = Math.round((0, wB.evalMath)(uA));
              Tb(zC.start - 4, zC.end, OE + (XH ? "%" : ""));
            }
            return rx;
          }
          Tb.lowerCalcExpression = vr;
          const QW = new Map(
              Object.entries({
                aliceblue: 15792383,
                antiquewhite: 16444375,
                aqua: 65535,
                aquamarine: 8388564,
                azure: 15794175,
                beige: 16119260,
                bisque: 16770244,
                black: 0,
                blanchedalmond: 16772045,
                blue: 255,
                blueviolet: 9055202,
                brown: 10824234,
                burlywood: 14596231,
                cadetblue: 6266528,
                chartreuse: 8388352,
                chocolate: 13789470,
                coral: 16744272,
                cornflowerblue: 6591981,
                cornsilk: 16775388,
                crimson: 14423100,
                cyan: 65535,
                darkblue: 139,
                darkcyan: 35723,
                darkgoldenrod: 12092939,
                darkgray: 11119017,
                darkgrey: 11119017,
                darkgreen: 25600,
                darkkhaki: 12433259,
                darkmagenta: 9109643,
                darkolivegreen: 5597999,
                darkorange: 16747520,
                darkorchid: 10040012,
                darkred: 9109504,
                darksalmon: 15308410,
                darkseagreen: 9419919,
                darkslateblue: 4734347,
                darkslategray: 3100495,
                darkslategrey: 3100495,
                darkturquoise: 52945,
                darkviolet: 9699539,
                deeppink: 16716947,
                deepskyblue: 49151,
                dimgray: 6908265,
                dimgrey: 6908265,
                dodgerblue: 2003199,
                firebrick: 11674146,
                floralwhite: 16775920,
                forestgreen: 2263842,
                fuchsia: 16711935,
                gainsboro: 14474460,
                ghostwhite: 16316671,
                gold: 16766720,
                goldenrod: 14329120,
                gray: 8421504,
                grey: 8421504,
                green: 32768,
                greenyellow: 11403055,
                honeydew: 15794160,
                hotpink: 16738740,
                indianred: 13458524,
                indigo: 4915330,
                ivory: 16777200,
                khaki: 15787660,
                lavender: 15132410,
                lavenderblush: 16773365,
                lawngreen: 8190976,
                lemonchiffon: 16775885,
                lightblue: 11393254,
                lightcoral: 15761536,
                lightcyan: 14745599,
                lightgoldenrodyellow: 16448210,
                lightgray: 13882323,
                lightgrey: 13882323,
                lightgreen: 9498256,
                lightpink: 16758465,
                lightsalmon: 16752762,
                lightseagreen: 2142890,
                lightskyblue: 8900346,
                lightslategray: 7833753,
                lightslategrey: 7833753,
                lightsteelblue: 11584734,
                lightyellow: 16777184,
                lime: 65280,
                limegreen: 3329330,
                linen: 16445670,
                magenta: 16711935,
                maroon: 8388608,
                mediumaquamarine: 6737322,
                mediumblue: 205,
                mediumorchid: 12211667,
                mediumpurple: 9662683,
                mediumseagreen: 3978097,
                mediumslateblue: 8087790,
                mediumspringgreen: 64154,
                mediumturquoise: 4772300,
                mediumvioletred: 13047173,
                midnightblue: 1644912,
                mintcream: 16121850,
                mistyrose: 16770273,
                moccasin: 16770229,
                navajowhite: 16768685,
                navy: 128,
                oldlace: 16643558,
                olive: 8421376,
                olivedrab: 7048739,
                orange: 16753920,
                orangered: 16729344,
                orchid: 14315734,
                palegoldenrod: 15657130,
                palegreen: 10025880,
                paleturquoise: 11529966,
                palevioletred: 14381203,
                papayawhip: 16773077,
                peachpuff: 16767673,
                peru: 13468991,
                pink: 16761035,
                plum: 14524637,
                powderblue: 11591910,
                purple: 8388736,
                rebeccapurple: 6697881,
                red: 16711680,
                rosybrown: 12357519,
                royalblue: 4286945,
                saddlebrown: 9127187,
                salmon: 16416882,
                sandybrown: 16032864,
                seagreen: 3050327,
                seashell: 16774638,
                sienna: 10506797,
                silver: 12632256,
                skyblue: 8900331,
                slateblue: 6970061,
                slategray: 7372944,
                slategrey: 7372944,
                snow: 16775930,
                springgreen: 65407,
                steelblue: 4620980,
                tan: 13808780,
                teal: 32896,
                thistle: 14204888,
                tomato: 16737095,
                turquoise: 4251856,
                violet: 15631086,
                wheat: 16113331,
                white: 16777215,
                whitesmoke: 16119285,
                yellow: 16776960,
                yellowgreen: 10145074
              })
            ),
            Sg = new Map(
              Object.entries({
                ActiveBorder: 3906044,
                ActiveCaption: 0,
                AppWorkspace: 11184810,
                Background: 6513614,
                ButtonFace: 16777215,
                ButtonHighlight: 15329769,
                ButtonShadow: 10461343,
                ButtonText: 0,
                CaptionText: 0,
                GrayText: 8355711,
                Highlight: 11720703,
                HighlightText: 0,
                InactiveBorder: 16777215,
                InactiveCaption: 16777215,
                InactiveCaptionText: 0,
                InfoBackground: 16514245,
                InfoText: 0,
                Menu: 16185078,
                MenuText: 16777215,
                Scrollbar: 11184810,
                ThreeDDarkShadow: 0,
                ThreeDFace: 12632256,
                ThreeDHighlight: 16777215,
                ThreeDLightShadow: 16777215,
                ThreeDShadow: 0,
                Window: 15527148,
                WindowFrame: 11184810,
                WindowText: 0,
                "-webkit-focus-ring-color": 15046400
              }).map(([rx, ZA]) => [rx.toLowerCase(), ZA])
            );
          function YA(rx, ZA, Tb) {
            return (0.2126 * rx + 0.7152 * ZA + 0.0722 * Tb) / 255;
          }
          Tb.getSRGBLightness = YA;
        },
        { hq: 35, Ti: 41 }
      ],
      34: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.compareIPV6 = Tb.isIPV6 = void 0);
          const wB = /\[[0-9:a-zA-Z]+?\]/;
          function lo(rx) {
            const ZA = wB.exec(rx);
            if (!ZA) return false;
            const Tb = rx.indexOf("?");
            if (Tb >= 0 && ZA.index > Tb) return false;
            return true;
          }
          Tb.isIPV6 = lo;
          const zC = /\[.*?\](\:\d+)?/;
          function uA(rx, ZA) {
            const Tb = rx.match(zC)[0],
              wB = ZA.match(zC)[0];
            return Tb === wB;
          }
          Tb.compareIPV6 = uA;
        },
        {}
      ],
      35: [
        function (rx, ZA, Tb) {
          "use strict";
          function wB(rx) {
            const ZA = [],
              Tb = [];
            let wB;
            for (let lo = 0, uA = rx.length; lo < uA; lo++) {
              const uA = rx[lo];
              if (!uA || uA === " ") continue;
              if (zC.has(uA)) {
                const rx = zC.get(uA);
                while (Tb.length) {
                  const wB = zC.get(Tb[0]);
                  if (!wB) break;
                  if (rx.lessOrEqualThan(wB)) ZA.push(Tb.shift());
                  else break;
                }
                Tb.unshift(uA);
              } else if (!wB || zC.has(wB)) ZA.push(uA);
              else ZA[ZA.length - 1] += uA;
              wB = uA;
            }
            ZA.push(...Tb);
            const lo = [];
            for (let rx = 0, Tb = ZA.length; rx < Tb; rx++) {
              const Tb = zC.get(ZA[rx]);
              if (Tb) {
                const rx = lo.splice(0, 2);
                lo.push(Tb.exec(rx[1], rx[0]));
              } else lo.unshift(parseFloat(ZA[rx]));
            }
            return lo[0];
          }
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.evalMath = void 0),
            (Tb.evalMath = wB);
          class lo {
            constructor(rx, ZA) {
              (this.precendce = rx), (this.execMethod = ZA);
            }
            exec(rx, ZA) {
              return this.execMethod(rx, ZA);
            }
            lessOrEqualThan(rx) {
              return this.precendce <= rx.precendce;
            }
          }
          const zC = new Map([
            ["+", new lo(1, (rx, ZA) => rx + ZA)],
            ["-", new lo(1, (rx, ZA) => rx - ZA)],
            ["*", new lo(2, (rx, ZA) => rx * ZA)],
            ["/", new lo(2, (rx, ZA) => rx / ZA)]
          ]);
        },
        {}
      ],
      36: [
        function (rx, ZA, Tb) {
          "use strict";
          function wB(rx, ZA, Tb, wB, lo) {
            return ((rx - ZA) * (lo - wB)) / (Tb - ZA) + wB;
          }
          function lo(rx, ZA, Tb) {
            return Math.min(Tb, Math.max(ZA, rx));
          }
          function zC(rx, ZA) {
            const Tb = [];
            for (let wB = 0, lo = rx.length; wB < lo; wB++) {
              Tb[wB] = [];
              for (let lo = 0, zC = ZA[0].length; lo < zC; lo++) {
                let zC = 0;
                for (let Tb = 0, uA = rx[0].length; Tb < uA; Tb++) zC += rx[wB][Tb] * ZA[Tb][lo];
                Tb[wB][lo] = zC;
              }
            }
            return Tb;
          }
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.multiplyMatrices = Tb.clamp = Tb.scale = void 0),
            (Tb.scale = wB),
            (Tb.clamp = lo),
            (Tb.multiplyMatrices = zC);
        },
        {}
      ],
      37: [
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
      38: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.loadAsText = Tb.readResponseAsDataURL = Tb.loadAsDataURL = void 0);
          const wB = rx("eu");
          async function lo(rx, ZA, Tb) {
            const lo = await fetch(rx, { cache: "force-cache", credentials: "omit", referrer: Tb });
            if (
              wB.isFirefox &&
              ZA === "text/css" &&
              rx.startsWith("moz-extension://") &&
              rx.endsWith(".css")
            )
              return lo;
            if (ZA && !lo.headers.get("Content-Type").startsWith(ZA))
              throw new Error(`Mime type mismatch when loading ${rx}`);
            if (!lo.ok) throw new Error(`Unable to load ${rx} ${lo.status} ${lo.statusText}`);
            return lo;
          }
          async function zC(rx, ZA) {
            const Tb = await lo(rx, ZA);
            return await uA(Tb);
          }
          async function uA(rx) {
            const ZA = await rx.blob(),
              Tb = await new Promise((rx) => {
                const Tb = new FileReader();
                (Tb.onloadend = () => rx(Tb.result)), Tb.readAsDataURL(ZA);
              });
            return Tb;
          }
          async function XH(rx, ZA, Tb) {
            const wB = await lo(rx, ZA, Tb);
            return await wB.text();
          }
          (Tb.loadAsDataURL = zC), (Tb.readResponseAsDataURL = uA), (Tb.loadAsText = XH);
        },
        { eu: 40 }
      ],
      39: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }), (Tb.parseGradient = void 0);
          const wB = rx("Ti"),
            lo = "gradient".length,
            zC = "conic-",
            uA = zC.length,
            XH = "radial-",
            OE = "linear-";
          function Us(rx) {
            const ZA = [];
            let Tb = 0,
              Us = zC.length;
            while ((Tb = rx.indexOf("gradient", Us)) !== -1) {
              let ZQ;
              if (
                ([OE, XH, zC].find((ZA) => {
                  if (Tb - ZA.length >= 0) {
                    const wB = rx.substring(Tb - ZA.length, Tb);
                    if (wB === ZA) {
                      if (rx.slice(Tb - ZA.length - 10, Tb - ZA.length - 1) === "repeating")
                        return (ZQ = `repeating-${ZA}gradient`), true;
                      if (rx.slice(Tb - ZA.length - 8, Tb - ZA.length - 1) === "-webkit")
                        return (ZQ = `-webkit-${ZA}gradient`), true;
                      return (ZQ = `${ZA}gradient`), true;
                    }
                  }
                }),
                !ZQ)
              )
                break;
              const { start: VX, end: SO } = (0, wB.getParenthesesRange)(rx, Tb + lo),
                yi = rx.substring(VX + 1, SO - 1);
              (Us = SO + 1 + uA),
                ZA.push({
                  typeGradient: ZQ,
                  match: yi,
                  offset: ZQ.length + 2,
                  index: Tb - ZQ.length + lo,
                  hasComma: true
                });
            }
            if (ZA.length) ZA[ZA.length - 1].hasComma = false;
            return ZA;
          }
          Tb.parseGradient = Us;
        },
        { Ti: 41 }
      ],
      40: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.isCSSColorSchemePropSupported =
              Tb.isFetchSupported =
              Tb.isXMLHttpRequestSupported =
              Tb.compareChromeVersions =
              Tb.isDefinedSelectorSupported =
              Tb.firefoxVersion =
              Tb.chromiumVersion =
              Tb.isNonPersistent =
              Tb.isMatchMediaChangeEventListenerBuggy =
              Tb.isMatchMediaChangeEventListenerSupported =
              Tb.isShadowDomSupported =
              Tb.isMobile =
              Tb.isMacOS =
              Tb.isWindows =
              Tb.isSafari =
              Tb.isEdge =
              Tb.isOpera =
              Tb.isYaBrowser =
              Tb.isVivaldi =
              Tb.isFirefox =
              Tb.isThunderbird =
              Tb.isChromium =
                void 0);
          const wB = typeof navigator !== "undefined",
            lo = wB
              ? navigator.userAgentData && Array.isArray(navigator.userAgentData.brands)
                ? navigator.userAgentData.brands
                    .map((rx) => `${rx.brand.toLowerCase()} ${rx.version}`)
                    .join(" ")
                : navigator.userAgent.toLowerCase()
              : "some useragent",
            zC = wB
              ? navigator.userAgentData && typeof navigator.userAgentData.platform === "string"
                ? navigator.userAgentData.platform.toLowerCase()
                : navigator.platform.toLowerCase()
              : "some platform";
          function uA(rx, ZA) {
            const Tb = rx.split(".").map((rx) => parseInt(rx)),
              wB = ZA.split(".").map((rx) => parseInt(rx));
            for (let rx = 0; rx < Tb.length; rx++)
              if (Tb[rx] !== wB[rx]) return Tb[rx] < wB[rx] ? -1 : 1;
            return 0;
          }
          (Tb.isChromium = true),
            (Tb.isThunderbird = false),
            (Tb.isFirefox = false),
            (Tb.isVivaldi = false),
            (Tb.isYaBrowser = false),
            (Tb.isOpera = false),
            (Tb.isEdge = false),
            (Tb.isSafari = false),
            (Tb.isWindows = zC.startsWith("win")),
            (Tb.isMacOS = zC.startsWith("mac")),
            (Tb.isMobile =
              wB && navigator.userAgentData
                ? navigator.userAgentData.mobile
                : lo.includes("mobile")),
            (Tb.isShadowDomSupported = typeof ShadowRoot === "function"),
            (Tb.isMatchMediaChangeEventListenerSupported = true),
            (Tb.isMatchMediaChangeEventListenerBuggy =
              (wB &&
                navigator.userAgentData &&
                ["Linux", "Android"].includes(navigator.userAgentData.platform)) ||
              zC.startsWith("linux")),
            (Tb.isNonPersistent = true),
            (Tb.chromiumVersion = (() => {
              const rx = lo.match(/chrom(?:e|ium)(?:\/| )([^ ]+)/);
              if (rx && rx[1]) return rx[1];
              return "";
            })()),
            (Tb.firefoxVersion = (() => {
              const rx = lo.match(/(?:firefox|librewolf)(?:\/| )([^ ]+)/);
              if (rx && rx[1]) return rx[1];
              return "";
            })()),
            (Tb.isDefinedSelectorSupported = (() => {
              try {
                return document.querySelector(":defined"), true;
              } catch (rx) {
                return false;
              }
            })()),
            (Tb.compareChromeVersions = uA),
            (Tb.isXMLHttpRequestSupported = typeof XMLHttpRequest === "function"),
            (Tb.isFetchSupported = typeof fetch === "function"),
            (Tb.isCSSColorSchemePropSupported = true);
        },
        {}
      ],
      41: [
        function (rx, ZA, Tb) {
          "use strict";
          function wB(rx, ZA) {
            if (!isFinite(ZA)) throw new Error(`Wrong char index ${ZA}`);
            let Tb = "",
              wB = 0,
              lo,
              zC = 0;
            do {
              wB++, (lo = zC), (zC = rx.indexOf("\n", lo + 1));
            } while (zC >= 0 && zC <= ZA);
            const uA = ZA - lo;
            if (((Tb += `line ${wB}, column ${uA}`), (Tb += "\n"), ZA < rx.length))
              Tb += rx.substring(lo + 1, zC);
            else Tb += rx.substring(rx.lastIndexOf("\n") + 1);
            return (Tb += "\n"), (Tb += `${new Array(uA).join("-")}^`), Tb;
          }
          function lo(rx, ZA) {
            const Tb = Math.min(rx.length, ZA.length);
            for (let wB = 0; wB < Tb; wB++) if (rx[wB] !== ZA[wB]) return wB;
            if (rx.length !== ZA.length) return Tb;
            return -1;
          }
          function zC(rx) {
            return rx
              .replace(/\r/g, "")
              .split("\n")
              .map((rx) => rx.trim())
              .filter((rx) => rx);
          }
          function uA(rx) {
            return rx.concat("").join("\n");
          }
          function XH(rx, ZA, Tb = 0) {
            const wB = [];
            let lo;
            while ((lo = rx.exec(ZA))) wB.push(lo[Tb]);
            return wB;
          }
          function OE(rx) {
            return rx.length * 2;
          }
          function Us(rx) {
            function ZA(rx) {
              return rx.replace(/^\s+/, "");
            }
            function Tb(rx) {
              if (rx === 0) return "";
              return " ".repeat(4 * rx);
            }
            if (rx.length < 5e4) {
              const ZA = /[^{}]+{\s*}/;
              while (ZA.test(rx)) rx = rx.replace(ZA, "");
            }
            const wB = rx
              .replace(/\s{2,}/g, " ")
              .replace(/\{/g, "{\n")
              .replace(/\}/g, "\n}\n")
              .replace(/\;(?![^\(|\"]*(\)|\"))/g, ";\n")
              .replace(/\,(?![^\(|\"]*(\)|\"))/g, ",\n")
              .replace(/\n\s*\n/g, "\n")
              .split("\n");
            let lo = 0;
            const zC = [];
            for (let rx = 0, uA = wB.length; rx < uA; rx++) {
              const uA = `${wB[rx]}\n`;
              if (uA.includes("{")) zC.push(Tb(lo++) + ZA(uA));
              else if (uA.includes("}")) zC.push(Tb(--lo) + ZA(uA));
              else zC.push(Tb(lo) + ZA(uA));
            }
            return zC.join("").trim();
          }
          function ZQ(rx, ZA = 0) {
            const Tb = rx.length;
            let wB = 0,
              lo = -1;
            for (let zC = ZA; zC < Tb; zC++)
              if (wB === 0) {
                const ZA = rx.indexOf("(", zC);
                if (ZA < 0) break;
                (lo = ZA), wB++, (zC = ZA);
              } else {
                const ZA = rx.indexOf(")", zC);
                if (ZA < 0) break;
                const Tb = rx.indexOf("(", zC);
                if (Tb < 0 || ZA < Tb) {
                  if ((wB--, wB === 0)) return { start: lo, end: ZA + 1 };
                  zC = ZA;
                } else wB++, (zC = Tb);
              }
            return null;
          }
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.getParenthesesRange =
              Tb.formatCSS =
              Tb.getStringSize =
              Tb.getMatches =
              Tb.formatArray =
              Tb.parseArray =
              Tb.getTextDiffIndex =
              Tb.getTextPositionMessage =
                void 0),
            (Tb.getTextPositionMessage = wB),
            (Tb.getTextDiffIndex = lo),
            (Tb.parseArray = zC),
            (Tb.formatArray = uA),
            (Tb.getMatches = XH),
            (Tb.getStringSize = OE),
            (Tb.formatCSS = Us),
            (Tb.getParenthesesRange = ZQ);
        },
        {}
      ],
      42: [
        function (rx, ZA, Tb) {
          "use strict";
          function wB(rx) {
            let ZA = false,
              Tb = null,
              wB;
            const lo = (...lo) => {
                if (((wB = lo), Tb)) ZA = true;
                else
                  rx(...wB),
                    (Tb = requestAnimationFrame(() => {
                      if (((Tb = null), ZA)) rx(...wB), (ZA = false);
                    }));
              },
              zC = () => {
                cancelAnimationFrame(Tb), (ZA = false), (Tb = null);
              };
            return Object.assign(lo, { cancel: zC });
          }
          function lo() {
            const rx = [];
            let ZA = null;
            function Tb() {
              let Tb;
              while ((Tb = rx.shift())) Tb();
              ZA = null;
            }
            function wB(wB) {
              if ((rx.push(wB), !ZA)) ZA = requestAnimationFrame(Tb);
            }
            function lo() {
              rx.splice(0), cancelAnimationFrame(ZA), (ZA = null);
            }
            return { add: wB, cancel: lo };
          }
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.createAsyncTasksQueue = Tb.throttle = void 0),
            (Tb.throttle = wB),
            (Tb.createAsyncTasksQueue = lo);
        },
        {}
      ],
      43: [
        function (rx, ZA, Tb) {
          "use strict";
          function wB(rx) {
            const ZA = rx.split(":").slice(0, 2),
              Tb = rx.trim().toLowerCase(),
              wB = Tb.endsWith("am") || Tb.endsWith("a.m."),
              lo = Tb.endsWith("pm") || Tb.endsWith("p.m.");
            let zC = ZA.length > 0 ? parseInt(ZA[0]) : 0;
            if (isNaN(zC) || zC > 23) zC = 0;
            if (wB && zC === 12) zC = 0;
            if (lo && zC < 12) zC += 12;
            let uA = ZA.length > 1 ? parseInt(ZA[1]) : 0;
            if (isNaN(uA) || uA > 59) uA = 0;
            return [zC, uA];
          }
          function lo(rx) {
            return rx.split(":").map((rx) => parseInt(rx));
          }
          function zC(rx, ZA) {
            if (rx[0] === ZA[0] && rx[1] === ZA[1]) return 0;
            if (rx[0] < ZA[0] || (rx[0] === ZA[0] && rx[1] < ZA[1])) return -1;
            return 1;
          }
          function uA(rx, ZA, Tb = new Date()) {
            const wB = lo(rx),
              XH = lo(ZA),
              OE = [Tb.getHours(), Tb.getMinutes()];
            if (zC(wB, XH) > 0) return uA(ZA, rx, Tb);
            if (zC(wB, XH) === 0) return null;
            if (zC(OE, wB) < 0)
              return (
                Tb.setHours(wB[0]),
                Tb.setMinutes(wB[1]),
                Tb.setSeconds(0),
                Tb.setMilliseconds(0),
                Tb.getTime()
              );
            if (zC(OE, XH) < 0)
              return (
                Tb.setHours(XH[0]),
                Tb.setMinutes(XH[1]),
                Tb.setSeconds(0),
                Tb.setMilliseconds(0),
                Tb.getTime()
              );
            return new Date(
              Tb.getFullYear(),
              Tb.getMonth(),
              Tb.getDate() + 1,
              wB[0],
              wB[1]
            ).getTime();
          }
          function XH(rx, ZA, Tb = new Date()) {
            const wB = lo(rx),
              uA = lo(ZA),
              XH = [Tb.getHours(), Tb.getMinutes()];
            if (zC(wB, uA) > 0) return zC(wB, XH) <= 0 || zC(XH, uA) < 0;
            return zC(wB, XH) <= 0 && zC(XH, uA) < 0;
          }
          function OE(rx, ZA, Tb) {
            if (ZA < rx) return Tb <= ZA || rx <= Tb;
            return rx < Tb && Tb < ZA;
          }
          function Us(rx) {
            let ZA = 0;
            if (rx.seconds) ZA += rx.seconds * 1e3;
            if (rx.minutes) ZA += rx.minutes * 60 * 1e3;
            if (rx.hours) ZA += rx.hours * 60 * 60 * 1e3;
            if (rx.days) ZA += rx.days * 24 * 60 * 60 * 1e3;
            return ZA;
          }
          function ZQ(rx) {
            return Us(rx) / 1e3 / 60;
          }
          function VX(rx, ZA, Tb) {
            const wB = Date.UTC(Tb.getUTCFullYear(), 0, 0, 0, 0, 0, 0),
              lo = Us({ days: 1 }),
              zC = Math.floor((Tb.getTime() - wB) / lo),
              uA = 90.83333333333333,
              XH = Math.PI / 180,
              OE = 180 / Math.PI,
              ZQ = ZA / 15;
            function VX(ZA) {
              const Tb = zC + ((ZA ? 6 : 18) - ZQ) / 24,
                wB = 0.9856 * Tb - 3.289;
              let lo = wB + 1.916 * Math.sin(wB * XH) + 0.02 * Math.sin(2 * wB * XH) + 282.634;
              if (lo > 360) lo -= 360;
              else if (lo < 0) lo += 360;
              let VX = OE * Math.atan(0.91764 * Math.tan(lo * XH));
              if (VX > 360) VX -= 360;
              else if (VX < 0) VX += 360;
              const SO = Math.floor(lo / 90) * 90,
                yi = Math.floor(VX / 90) * 90;
              (VX += SO - yi), (VX /= 15);
              const ny = 0.39782 * Math.sin(lo * XH),
                Ze = Math.cos(Math.asin(ny)),
                zO = (Math.cos(uA * XH) - ny * Math.sin(rx * XH)) / (Ze * Math.cos(rx * XH));
              if (zO > 1) return { alwaysDay: false, alwaysNight: true, time: 0 };
              else if (zO < -1) return { alwaysDay: true, alwaysNight: false, time: 0 };
              const Fc = (ZA ? 360 - OE * Math.acos(zO) : OE * Math.acos(zO)) / 15,
                yI = Fc + VX - 0.06571 * Tb - 6.622;
              let jG = yI - ZQ;
              if (jG > 24) jG -= 24;
              else if (jG < 0) jG += 24;
              return {
                alwaysDay: false,
                alwaysNight: false,
                time: Math.round(jG * Us({ hours: 1 }))
              };
            }
            const SO = VX(true),
              yi = VX(false);
            if (SO.alwaysDay || yi.alwaysDay) return { alwaysDay: true };
            else if (SO.alwaysNight || yi.alwaysNight) return { alwaysNight: true };
            return { sunriseTime: SO.time, sunsetTime: yi.time };
          }
          function SO(rx, ZA, Tb = new Date()) {
            const wB = VX(rx, ZA, Tb);
            if (wB.alwaysDay) return false;
            else if (wB.alwaysNight) return true;
            const lo = wB.sunriseTime,
              zC = wB.sunsetTime,
              uA =
                Tb.getUTCHours() * Us({ hours: 1 }) +
                Tb.getUTCMinutes() * Us({ minutes: 1 }) +
                Tb.getUTCSeconds() * Us({ seconds: 1 }) +
                Tb.getUTCMilliseconds();
            return OE(zC, lo, uA);
          }
          function yi(rx, ZA, Tb = new Date()) {
            const wB = VX(rx, ZA, Tb);
            if (wB.alwaysDay) return Tb.getTime() + Us({ days: 1 });
            else if (wB.alwaysNight) return Tb.getTime() + Us({ days: 1 });
            const [lo, zC] =
                wB.sunriseTime < wB.sunsetTime
                  ? [wB.sunriseTime, wB.sunsetTime]
                  : [wB.sunsetTime, wB.sunriseTime],
              uA =
                Tb.getUTCHours() * Us({ hours: 1 }) +
                Tb.getUTCMinutes() * Us({ minutes: 1 }) +
                Tb.getUTCSeconds() * Us({ seconds: 1 }) +
                Tb.getUTCMilliseconds();
            if (uA <= lo)
              return Date.UTC(Tb.getUTCFullYear(), Tb.getUTCMonth(), Tb.getUTCDate(), 0, 0, 0, lo);
            if (uA <= zC)
              return Date.UTC(Tb.getUTCFullYear(), Tb.getUTCMonth(), Tb.getUTCDate(), 0, 0, 0, zC);
            return Date.UTC(
              Tb.getUTCFullYear(),
              Tb.getUTCMonth(),
              Tb.getUTCDate() + 1,
              0,
              0,
              0,
              lo
            );
          }
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.nextTimeChangeAtLocation =
              Tb.isNightAtLocation =
              Tb.getDurationInMinutes =
              Tb.getDuration =
              Tb.isInTimeIntervalLocal =
              Tb.nextTimeInterval =
              Tb.parseTime =
                void 0),
            (Tb.parseTime = wB),
            (Tb.nextTimeInterval = uA),
            (Tb.isInTimeIntervalLocal = XH),
            (Tb.getDuration = Us),
            (Tb.getDurationInMinutes = ZQ),
            (Tb.isNightAtLocation = SO),
            (Tb.nextTimeChangeAtLocation = yi);
        },
        {}
      ],
      44: [
        function (rx, ZA, Tb) {
          "use strict";
          function wB(rx) {
            return (rx < 16 ? "0" : "") + rx.toString(16);
          }
          function lo() {
            if ("randomUUID" in crypto) {
              const rx = crypto.randomUUID();
              return (
                rx.substring(0, 8) +
                rx.substring(9, 13) +
                rx.substring(14, 18) +
                rx.substring(19, 23) +
                rx.substring(24)
              );
            }
            return Array.from(crypto.getRandomValues(new Uint8Array(16)))
              .map((rx) => wB(rx))
              .join("");
          }
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.generateUID = void 0),
            (Tb.generateUID = lo);
        },
        {}
      ],
      45: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.isLocalFile =
              Tb.fullyQualifiedDomainMatchesWildcard =
              Tb.isFullyQualifiedDomainWildcard =
              Tb.isFullyQualifiedDomain =
              Tb.isURLEnabled =
              Tb.isPDF =
              Tb.isURLMatched =
              Tb.isURLInList =
              Tb.compareURLPatterns =
              Tb.getURLHostOrProtocol =
              Tb.isRelativeHrefOnAbsolutePath =
              Tb.getAbsoluteURL =
              Tb.parseURL =
              Tb.parsedURLCache =
                void 0);
          const wB = rx("CH"),
            lo = false;
          let zC;
          function uA(rx) {
            if (!zC) zC = document.createElement("a");
            return (zC.href = rx), zC.href;
          }
          function XH(rx, ZA = null) {
            const wB = `${rx}${ZA ? `;${ZA}` : ""}`;
            if (Tb.parsedURLCache.has(wB)) return Tb.parsedURLCache.get(wB);
            if (ZA) {
              const lo = new URL(rx, uA(ZA));
              return Tb.parsedURLCache.set(wB, lo), lo;
            }
            const lo = new URL(uA(rx));
            return Tb.parsedURLCache.set(rx, lo), lo;
          }
          function OE(rx, ZA) {
            if (ZA.match(/^data\\?\:/)) return ZA;
            if (/^\/\//.test(ZA)) return `${location.protocol}${ZA}`;
            const Tb = XH(rx),
              wB = XH(ZA, Tb.href);
            return wB.href;
          }
          function Us(rx) {
            if (rx.startsWith("data:")) return true;
            const ZA = XH(rx);
            if (ZA.protocol !== location.protocol) return false;
            if (ZA.hostname !== location.hostname) return false;
            if (ZA.port !== location.port) return false;
            return ZA.pathname === location.pathname;
          }
          function ZQ(rx) {
            const ZA = new URL(rx);
            if (ZA.host) return ZA.host;
            else if (ZA.protocol === "file:") return ZA.pathname;
            return ZA.protocol;
          }
          function VX(rx, ZA) {
            return rx.localeCompare(ZA);
          }
          function SO(rx, ZA) {
            for (let Tb = 0; Tb < ZA.length; Tb++) if (yi(rx, ZA[Tb])) return true;
            return false;
          }
          function yi(rx, ZA) {
            const Tb = (0, wB.isIPV6)(rx),
              lo = (0, wB.isIPV6)(ZA);
            if (Tb && lo) return (0, wB.compareIPV6)(rx, ZA);
            else if (!Tb && !lo) {
              const Tb = ny(ZA);
              return Tb !== null && Boolean(rx.match(Tb));
            }
            return false;
          }
          function ny(rx) {
            try {
              rx = rx.trim();
              const ZA = rx[0] === "^",
                Tb = rx[rx.length - 1] === "$",
                wB = /\/\$?$/.test(rx);
              let lo, zC, uA;
              if (
                ((rx = rx
                  .replace(/^\^/, "")
                  .replace(/\$$/, "")
                  .replace(/^.*?\/{2,3}/, "")
                  .replace(/\?.*$/, "")
                  .replace(/\/$/, "")),
                (lo = rx.indexOf("/")) >= 0)
              )
                (zC = rx.substring(0, lo)), (uA = rx.replace(/\$/g, "").substring(lo));
              else zC = rx.replace(/\$/g, "");
              let XH = ZA ? "^(.*?\\:\\/{2,3})?" : "^(.*?\\:\\/{2,3})?([^/]*?\\.)?";
              const OE = zC.split(".");
              XH += "(";
              for (let rx = 0; rx < OE.length; rx++) if (OE[rx] === "*") OE[rx] = "[^\\.\\/]+?";
              if (((XH += OE.join("\\.")), (XH += ")"), uA))
                (XH += "("), (XH += uA.replace("/", "\\/")), (XH += ")");
              return (
                (XH += Tb ? "(\\/?(\\?[^/]*?)?)$" : `(\\/${wB ? "" : "?"}.*?)$`),
                new RegExp(XH, "i")
              );
            } catch (rx) {
              return null;
            }
          }
          function Ze(rx) {
            if (rx.includes(".pdf")) {
              if (rx.includes("?")) rx = rx.substring(0, rx.lastIndexOf("?"));
              if (rx.includes("#")) rx = rx.substring(0, rx.lastIndexOf("#"));
              if (
                (rx.match(/(wikipedia|wikimedia)\.org/i) &&
                  rx.match(/(wikipedia|wikimedia)\.org\/.*\/[a-z]+\:[^\:\/]+\.pdf/i)) ||
                (rx.match(/timetravel\.mementoweb\.org\/reconstruct/i) && rx.match(/\.pdf$/i)) ||
                (rx.match(/dropbox\.com\/s\//i) && rx.match(/\.pdf$/i))
              )
                return false;
              if (rx.endsWith(".pdf")) {
                for (let ZA = rx.length; ZA > 0; ZA--)
                  if (rx[ZA] === "=") return false;
                  else if (rx[ZA] === "/") return true;
              } else return false;
            }
            return false;
          }
          function zO(
            rx,
            ZA,
            { isProtected: Tb, isInDarkList: wB, isDarkThemeDetected: zC },
            uA = true
          ) {
            if (XF(rx) && !uA) return false;
            if (Tb && !ZA.enableForProtectedPages) return false;
            if (lo) return true;
            if (Ze(rx)) return ZA.enableForPDF;
            const XH = SO(rx, ZA.siteList),
              OE = SO(rx, ZA.siteListEnabled);
            if (ZA.applyToListedOnly) return OE || XH;
            if (OE) return true;
            if (wB || (ZA.detectDarkTheme && zC)) return false;
            return !XH;
          }
          function Fc(rx) {
            return /^[a-z0-9\.\-]+$/i.test(rx) && rx.indexOf("..") === -1;
          }
          function yI(rx) {
            if (!rx.includes("*") || !/^[a-z0-9\.\-\*]+$/i.test(rx)) return false;
            const ZA = rx.split(".");
            for (const rx of ZA) if (rx !== "*" && !/^[a-z0-9\-]+$/i.test(rx)) return false;
            return true;
          }
          function jG(rx, ZA) {
            const Tb = rx.toLowerCase().split("."),
              wB = ZA.toLowerCase().split(".");
            if (wB.length < Tb.length) return false;
            while (Tb.length) {
              const rx = Tb.pop(),
                ZA = wB.pop();
              if (rx !== "*" && rx !== ZA) return false;
            }
            return true;
          }
          function XF(rx) {
            return rx && rx.startsWith("file:///");
          }
          (Tb.parsedURLCache = new Map()),
            (Tb.parseURL = XH),
            (Tb.getAbsoluteURL = OE),
            (Tb.isRelativeHrefOnAbsolutePath = Us),
            (Tb.getURLHostOrProtocol = ZQ),
            (Tb.compareURLPatterns = VX),
            (Tb.isURLInList = SO),
            (Tb.isURLMatched = yi),
            (Tb.isPDF = Ze),
            (Tb.isURLEnabled = zO),
            (Tb.isFullyQualifiedDomain = Fc),
            (Tb.isFullyQualifiedDomainWildcard = yI),
            (Tb.fullyQualifiedDomainMatchesWildcard = jG),
            (Tb.isLocalFile = XF);
        },
        { CH: 34 }
      ],
      46: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }),
            (Tb.documentIsVisible =
              Tb.removeDocumentVisibilityListener =
              Tb.setDocumentVisibilityListener =
                void 0);
          let wB = null,
            lo = !document.hidden;
          const zC = { capture: true, passive: true };
          function uA() {
            document.addEventListener("visibilitychange", wB, zC),
              window.addEventListener("pageshow", wB, zC),
              window.addEventListener("focus", wB, zC);
          }
          function XH() {
            document.removeEventListener("visibilitychange", wB, zC),
              window.removeEventListener("pageshow", wB, zC),
              window.removeEventListener("focus", wB, zC);
          }
          function OE(rx) {
            const ZA = Boolean(wB);
            if (
              ((wB = () => {
                if (!document.hidden) Us(), rx(), (lo = true);
              }),
              !ZA)
            )
              uA();
          }
          function Us() {
            XH(), (wB = null);
          }
          function ZQ() {
            return lo;
          }
          (Tb.setDocumentVisibilityListener = OE),
            (Tb.removeDocumentVisibilityListener = Us),
            (Tb.documentIsVisible = ZQ);
        },
        {}
      ],
      47: [
        function (rx, ZA, Tb) {
          "use strict";
          Object.defineProperty(Tb, "__esModule", { value: true }), rx("pw");
        },
        { pw: 2 }
      ]
    },
    {},
    [47]
  );
}

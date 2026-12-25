(function () {
  if (!/(^|\.)codeforces\.com$/i.test(location.hostname)) return;

  var SNOW_BG = "#171B1F";
  var LOGO_URL = chrome.runtime.getURL("icons/logo.png");
  var TELEGRAM_LOGO_URL = chrome.runtime.getURL("icons/Telegram_logo.svg");
  var REPLACEMENTS = [
    { selector: 'img[src*="ny-codeforces-logo-with-telegram"]', url: LOGO_URL },
    { selector: 'img[src*="telegram-100x100.png"]', url: TELEGRAM_LOGO_URL }
  ];
  var SELECTOR = REPLACEMENTS.map(function (item) {
    return item.selector;
  }).join(",");

  var enabled = false;
  var started = false;
  var documentObserver = null;
  var bodyObserver = null;
  var observedBody = null;
  var originalLogos = new WeakMap();

  function applyBodyBackground() {
    if (!enabled || !document.body) return;
    if (bodyObserver) bodyObserver.disconnect();
    document.body.style.setProperty("background", SNOW_BG, "important");
    if (bodyObserver && observedBody === document.body) {
      bodyObserver.observe(document.body, {
        attributes: true,
        attributeFilter: ["style", "class"]
      });
    }
  }

  function bindBodyObserver() {
    if (!enabled || !document.body) return;
    if (observedBody !== document.body) {
      if (bodyObserver) bodyObserver.disconnect();
      observedBody = document.body;
      if (!bodyObserver) {
        bodyObserver = new MutationObserver(function () {
          applyBodyBackground();
        });
      }
      bodyObserver.observe(observedBody, {
        attributes: true,
        attributeFilter: ["style", "class"]
      });
    }
    applyBodyBackground();
  }

  function ensureSnowFix() {
    if (!enabled) return;
    document.documentElement.removeAttribute("data-darkforces-disabled");
    if (document.body) {
      bindBodyObserver();
    }
  }

  function removeSnowFix() {
    document.documentElement.setAttribute("data-darkforces-disabled", "true");
    if (bodyObserver) {
      bodyObserver.disconnect();
    }
    observedBody = null;
    if (document.body) {
      document.body.style.removeProperty("background");
    }
  }

  function getReplacementUrl(img) {
    for (var i = 0; i < REPLACEMENTS.length; i++) {
      if (img.matches && img.matches(REPLACEMENTS[i].selector)) {
        return REPLACEMENTS[i].url;
      }
    }
    return null;
  }

  function replaceLogo(img) {
    if (!enabled || !img || img.dataset.darkforcesLogo === "true") return;
    var replacementUrl = getReplacementUrl(img);
    if (!replacementUrl) return;
    if (!originalLogos.has(img)) {
      originalLogos.set(img, {
        src: img.getAttribute("src"),
        srcset: img.getAttribute("srcset"),
        filter: img.style.getPropertyValue("filter"),
        filterPriority: img.style.getPropertyPriority("filter")
      });
    }
    img.dataset.darkforcesLogo = "true";
    img.style.setProperty("filter", "none", "important");
    if (img.getAttribute("src") !== replacementUrl) {
      img.setAttribute("src", replacementUrl);
    }
    if (img.hasAttribute("srcset")) {
      img.removeAttribute("srcset");
    }
  }

  function restoreAllLogos() {
    document.querySelectorAll('[data-darkforces-logo="true"]').forEach(function (img) {
      var original = originalLogos.get(img);
      if (original) {
        if (original.src !== null) img.setAttribute("src", original.src);
        else img.removeAttribute("src");
        if (original.srcset !== null) img.setAttribute("srcset", original.srcset);
        else img.removeAttribute("srcset");
        if (original.filter)
          img.style.setProperty("filter", original.filter, original.filterPriority);
        else img.style.removeProperty("filter");
      }
      delete img.dataset.darkforcesLogo;
      originalLogos.delete(img);
    });
  }

  function scan(node) {
    if (!enabled || !node) return;
    if (node.nodeType === Node.ELEMENT_NODE) {
      if (node.matches && node.matches(SELECTOR)) {
        replaceLogo(node);
      }
      if (node.querySelectorAll) {
        node.querySelectorAll(SELECTOR).forEach(replaceLogo);
      }
    }
  }

  function start() {
    if (!enabled || started) return;
    started = true;

    ensureSnowFix();
    scan(document.documentElement);

    documentObserver = new MutationObserver(function (mutations) {
      if (!enabled) return;

      if (document.body && document.body !== observedBody) {
        bindBodyObserver();
      }
      if (!document.documentElement.hasAttribute("data-darkforces-disabled")) {
        ensureSnowFix();
      }

      for (var i = 0; i < mutations.length; i++) {
        var mutation = mutations[i];
        if (mutation.type === "attributes") {
          if (mutation.target.matches && mutation.target.matches(SELECTOR)) {
            replaceLogo(mutation.target);
          }
        } else {
          mutation.addedNodes.forEach(scan);
        }
      }
    });

    documentObserver.observe(document.documentElement || document, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["src", "srcset"]
    });

    if (document.readyState === "loading") {
      document.addEventListener(
        "DOMContentLoaded",
        function () {
          if (enabled) ensureSnowFix();
        },
        { once: true }
      );
    }
    window.addEventListener(
      "load",
      function () {
        if (enabled) ensureSnowFix();
      },
      { once: true }
    );
  }

  function stop() {
    started = false;
    if (documentObserver) {
      documentObserver.disconnect();
      documentObserver = null;
    }
    removeSnowFix();
    restoreAllLogos();
  }

  function setEnabled(next) {
    if (next) {
      enabled = true;
      start();
    } else {
      enabled = false;
      stop();
    }
  }

  setEnabled(true);
  chrome.storage.local.get({ enabled: true }, function (result) {
    if (result.enabled === false) {
      setEnabled(false);
    }
  });

  chrome.storage.onChanged.addListener(function (changes, areaName) {
    if (areaName === "local" && changes.enabled) {
      setEnabled(changes.enabled.newValue !== false);
    }
  });

  chrome.runtime.onMessage.addListener(function (message) {
    if (message && message.action === "cleanStyle") {
      setEnabled(false);
    }
  });
})();

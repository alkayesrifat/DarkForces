(function () {
  const mainBtn = document.getElementById("mainBtn");
  const openBtn = document.getElementById("openBtn");
  const siteStatus = document.getElementById("siteStatus");

  function isCodeforcesUrl(url) {
    if (!url) return false;
    try {
      const hostname = new URL(url).hostname.toLowerCase();
      return hostname === "codeforces.com" || hostname.endsWith(".codeforces.com");
    } catch (error) {
      return false;
    }
  }

  async function getActiveTab() {
    const tabs = await chrome.tabs.query({ currentWindow: true, active: true });
    return tabs.length ? tabs[0] : null;
  }

  async function refresh() {
    const enabled = await chrome.runtime.sendMessage({ action: "isEnabled" });
    const tab = await getActiveTab();
    const onCodeforces = isCodeforcesUrl(tab && tab.url);

    document.body.classList.toggle("enabled", !!enabled);
    mainBtn.textContent = enabled ? "Disable" : "Enable";

    if (onCodeforces) {
      siteStatus.textContent = enabled ? "Active on Codeforces" : "Disabled";
      siteStatus.classList.add("on-codeforces");
      openBtn.hidden = true;
    } else {
      siteStatus.textContent = "Not on Codeforces";
      siteStatus.classList.remove("on-codeforces");
      openBtn.hidden = false;
    }
  }

  mainBtn.addEventListener("click", async function () {
    await chrome.runtime.sendMessage({ action: "toggle" });
    await refresh();
  });

  openBtn.addEventListener("click", function () {
    chrome.tabs.create({ url: "https://codeforces.com/" });
  });

  refresh();
})();

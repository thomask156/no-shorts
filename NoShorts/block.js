(() => {
  "use strict";

  // Channel tabs use /@handle/shorts or /channel/id/shorts.
  const shorts = /^\/(?:shorts(?:\/|$)|feed\/shorts\/?$|(?:@[^/]+|(?:channel|c|user)\/[^/]+)\/shorts\/?$)/i;
  function checkPath() {
    if (shorts.test(location.pathname)) location.replace("/");
  }

  checkPath();
  // Some YouTube controls have a label but no destination URL.
  const controls = [
    "ytd-guide-entry-renderer", "ytd-mini-guide-entry-renderer", "#guide #endpoint",
    "yt-tab-shape", "tp-yt-paper-tab", "[role=tab]", "yt-chip-cloud-chip-renderer",
    "yt-chip-view-model", "ytm-pivot-bar-item-renderer"
  ].join(",");
  const headings = "h2, [role=heading], yt-section-header-view-model, ytd-shelf-renderer #title";
  const shelves = "ytd-rich-section-renderer, ytd-shelf-renderer, yt-shelf-view-model, yt-horizontal-list-renderer, yt-grid-shelf-view-model, ytd-rich-shelf-renderer";
  const marked = new Set();
  let pending = false;
  function update() {
    pending = false;
    const hidden = new Set();
    for (const item of document.querySelectorAll(controls + "," + headings)) {
      if (![item.getAttribute("aria-label"), item.getAttribute("title"), item.textContent]
          .some(label => label?.trim().toLowerCase() === "shorts")) continue;
      if (item.matches(controls)) hidden.add(item.closest(controls) || item);
      else if (!item.closest("ytd-video-renderer,yt-lockup-view-model,ytd-rich-item-renderer")) {
        hidden.add(item.closest(shelves) || item.closest("yt-section-header-view-model") || item);
      }
    }
    for (const item of marked) {
      if (!hidden.has(item)) {
        item.removeAttribute("data-no-shorts-hidden");
        marked.delete(item);
      }
    }
    for (const item of hidden) {
      item.setAttribute("data-no-shorts-hidden", "");
      marked.add(item);
    }
  }
  new MutationObserver(() => {
    if (!pending) {
      pending = true;
      setTimeout(update, 150);
    }
  }).observe(document, {childList: true, subtree: true, characterData: true});
  update();
  // YouTube often changes the URL without loading a new document.
  window.navigation?.addEventListener("currententrychange", checkPath);
  for (const event of ["yt-navigate-finish", "yt-page-data-updated", "popstate", "pageshow"]) {
    window.addEventListener(event, checkPath, true);
  }
})();

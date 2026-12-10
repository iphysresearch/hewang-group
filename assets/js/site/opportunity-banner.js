(() => {
  "use strict";
  const banner = document.getElementById("opportunity-banner");
  if (!banner) return;
  const header = banner.closest(".opportunity-header");
  const key = banner.dataset.dismissKey;

  const updateHeight = () => {
    if (header) {
      header.style.setProperty("--opportunity-height", `${banner.hidden ? 0 : banner.offsetHeight}px`);
    }
  };

  // A dismissal lasts for this browser session, across both sites on this origin.
  try {
    banner.hidden = window.sessionStorage.getItem(key) === "dismissed";
  } catch (_) {
    // The close button still works when browser storage is unavailable.
  }
  updateHeight();

  banner.querySelector("button").addEventListener("click", () => {
    banner.hidden = true;
    try {
      window.sessionStorage.setItem(key, "dismissed");
    } catch (_) {}
    updateHeight();
    // Move keyboard focus out of the hidden announcement into the navigation.
    const navigation = Array.from(document.querySelectorAll("#navbar-main a.navbar-brand, .site-brand"))
      .find((link) => link.getClientRects().length > 0);
    if (navigation) navigation.focus({preventScroll: true});
    window.dispatchEvent(new Event("resize"));
  });

  if (header) {
    if ("ResizeObserver" in window) new ResizeObserver(updateHeight).observe(banner);
    window.addEventListener("resize", updateHeight);
  }
})();

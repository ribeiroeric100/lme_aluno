(function () {
  const OPEN_CLASS = "aluno-sidebar-open";
  const MOBILE_MAX_WIDTH = 900;

  function isMobile() {
    return window.matchMedia && window.matchMedia(`(max-width: ${MOBILE_MAX_WIDTH}px)`).matches;
  }

  function getShellAside() {
    return document.querySelector(".flex.h-screen.overflow-hidden > aside") || document.querySelector("aside");
  }

  function ensureOverlay() {
    let overlay = document.querySelector(".aluno-sidebar-overlay");
    if (overlay) return overlay;

    overlay = document.createElement("div");
    overlay.className = "aluno-sidebar-overlay";
    overlay.setAttribute("aria-hidden", "true");
    document.body.appendChild(overlay);
    return overlay;
  }

  function openSidebar() {
    ensureOverlay();
    document.body.classList.add(OPEN_CLASS);
  }

  function closeSidebar() {
    document.body.classList.remove(OPEN_CLASS);
  }

  function toggleSidebar() {
    ensureOverlay();
    document.body.classList.toggle(OPEN_CLASS);
  }

  function wireToggles() {
    document.querySelectorAll(".aluno-sidebar-toggle").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleSidebar();
      });
    });
  }

  function wireOverlay() {
    const overlay = ensureOverlay();
    overlay.addEventListener("click", () => closeSidebar());
  }

  function wireEscape() {
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeSidebar();
    });
  }

  function wireNavClose() {
    const aside = getShellAside();
    if (!aside) return;

    aside.addEventListener("click", (e) => {
      if (!isMobile()) return;
      const target = e.target;
      if (!(target instanceof Element)) return;
      const link = target.closest("a");
      if (link) closeSidebar();
    });
  }

  function normalizeOnResize() {
    window.addEventListener("resize", () => {
      if (!isMobile()) closeSidebar();
    });
  }

  // Init
  wireToggles();
  wireOverlay();
  wireEscape();
  wireNavClose();
  normalizeOnResize();
})();

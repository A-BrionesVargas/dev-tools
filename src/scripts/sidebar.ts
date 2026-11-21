const sidebar = document.querySelector<HTMLElement>("#sidebar");
const buttons = document.querySelectorAll<HTMLButtonElement>(
  "[data-sidebar-toggle]",
);
const backdrop = document.querySelector<HTMLElement>("[data-sidebar-backdrop]");
const pageContent = document.querySelector<HTMLElement>(".page-content");
const mobileViewport = window.matchMedia("(max-width: 767px)");
let desktopCollapsed = false;

if (!sidebar || !backdrop || !pageContent)
  throw new Error("Sidebar elements not found");

const updateSidebar = (): void => {
  const mobile = mobileViewport.matches;
  const expanded = mobile
    ? document.body.classList.contains("sidebar-open")
    : !desktopCollapsed;
  document.body.classList.toggle(
    "sidebar-collapsed",
    !mobile && desktopCollapsed,
  );
  sidebar.inert = mobile && !expanded;
  pageContent.inert = mobile && expanded;
  if (mobile && expanded) {
    sidebar.setAttribute("role", "dialog");
    sidebar.setAttribute("aria-modal", "true");
  } else {
    sidebar.removeAttribute("role");
    sidebar.removeAttribute("aria-modal");
  }
  buttons.forEach((button) => {
    const label = mobile
      ? expanded
        ? "Cerrar menú"
        : "Abrir menú"
      : expanded
        ? "Minimizar menú"
        : "Expandir menú";
    button.setAttribute("aria-expanded", String(expanded));
    button.setAttribute("aria-label", label);
    button.title = label;
  });
};

export const openSidebar = (): void => {
  if (mobileViewport.matches) document.body.classList.add("sidebar-open");
  else desktopCollapsed = false;
  updateSidebar();
  if (mobileViewport.matches)
    sidebar.querySelector<HTMLButtonElement>("[data-sidebar-toggle]")?.focus();
};

const closeMobileSidebar = (restoreFocus = false): void => {
  document.body.classList.remove("sidebar-open");
  updateSidebar();
  if (restoreFocus)
    document
      .querySelector<HTMLButtonElement>(".page-header [data-sidebar-toggle]")
      ?.focus();
};

buttons.forEach((button) =>
  button.addEventListener("click", () => {
    if (mobileViewport.matches) {
      if (document.body.classList.contains("sidebar-open"))
        closeMobileSidebar(true);
      else openSidebar();
      return;
    }
    desktopCollapsed = !desktopCollapsed;
    updateSidebar();
  }),
);
backdrop.addEventListener("click", () => closeMobileSidebar(true));
document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    mobileViewport.matches &&
    document.body.classList.contains("sidebar-open")
  )
    closeMobileSidebar(true);
  if (
    event.key === "Tab" &&
    mobileViewport.matches &&
    document.body.classList.contains("sidebar-open")
  ) {
    const focusable = Array.from(
      sidebar.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((element) => element.getClientRects().length > 0);
    const first = focusable[0];
    const last = focusable.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }
});
sidebar.querySelectorAll<HTMLAnchorElement>("nav a").forEach((link) =>
  link.addEventListener("click", () => {
    if (mobileViewport.matches) closeMobileSidebar();
  }),
);
mobileViewport.addEventListener("change", () => closeMobileSidebar());
updateSidebar();

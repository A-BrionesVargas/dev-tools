const sidebar = document.querySelector<HTMLElement>("#sidebar");
const buttons = document.querySelectorAll<HTMLButtonElement>(
  "[data-sidebar-toggle]",
);
const backdrop = document.querySelector<HTMLElement>("[data-sidebar-backdrop]");
const mobileViewport = window.matchMedia("(max-width: 767px)");
let desktopCollapsed = false;

if (!sidebar || !backdrop) throw new Error("Sidebar elements not found");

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
    if (mobileViewport.matches) document.body.classList.toggle("sidebar-open");
    else desktopCollapsed = !desktopCollapsed;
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
});
sidebar.querySelectorAll<HTMLAnchorElement>("nav a").forEach((link) =>
  link.addEventListener("click", () => {
    if (mobileViewport.matches) closeMobileSidebar();
  }),
);
mobileViewport.addEventListener("change", () => closeMobileSidebar());
updateSidebar();

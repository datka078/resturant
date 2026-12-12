document.addEventListener("DOMContentLoaded", () => {
  const burger = document.querySelector(".burger-bar");
  const panel = document.querySelector(".mobile-panel");
  const closeButton = document.querySelector(".close-menu");

  if (!burger || !panel || !closeButton) return;

  function openMenu() {
    panel.classList.add("is-open");
    document.body.classList.add("menu-open");
  }

  function closeMenu() {
    panel.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  }

  burger.addEventListener("click", openMenu);
  closeButton.addEventListener("click", closeMenu);

  panel.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
});
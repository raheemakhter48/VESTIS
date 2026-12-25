export default function connect(listen) {
  const slider = document.getElementById("compare-slider");
  const beforeOverlay = document.getElementById("before-overlay");
  const sliderHandle = document.getElementById("slider-handle");

  if (slider && beforeOverlay && sliderHandle) {
    listen(slider, "input", (e) => {
      const value = e.target.value;
      beforeOverlay.style.width = value + "%";
      sliderHandle.style.left = value + "%";
    });
  }

  const menuToggleBtn = document.getElementById("menu-toggle-btn");
  const menuCloseBtn = document.getElementById("menu-close-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");

  if (menuToggleBtn && menuCloseBtn && mobileDrawer) {
    listen(menuToggleBtn, "click", () => {
      mobileDrawer.classList.remove("hidden");
      mobileDrawer.classList.add("flex");
    });
    listen(menuCloseBtn, "click", () => {
      mobileDrawer.classList.add("hidden");
      mobileDrawer.classList.remove("flex");
    });
  }
}

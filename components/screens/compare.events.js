export default function connect(listen) {
  const viewButtons = document.querySelectorAll(".view-btn");
  const grid = document.getElementById("comparison-grid");
  const cards = document.querySelectorAll(".compare-card");

  viewButtons.forEach((btn) => {
    listen(btn, "click", () => {
      const count = parseInt(btn.getAttribute("data-view-count"), 10);

      viewButtons.forEach((b) => {
        b.classList.remove("bg-primary", "text-on-primary");
        b.classList.add("text-on-surface-variant");
      });
      btn.classList.add("bg-primary", "text-on-primary");
      btn.classList.remove("text-on-surface-variant");

      grid.classList.remove(
        "md:grid-cols-2",
        "md:grid-cols-3",
        "lg:grid-cols-4",
      );
      if (count === 2) {
        grid.classList.add("md:grid-cols-2");
      } else if (count === 3) {
        grid.classList.add("md:grid-cols-3");
      } else {
        grid.classList.add("md:grid-cols-2", "lg:grid-cols-4");
      }

      cards.forEach((card, index) => {
        if (index < count) {
          card.classList.remove("hidden");
          card.classList.add("flex");
        } else {
          card.classList.add("hidden");
          card.classList.remove("flex");
        }
      });
    });
  });

  const syncZoomToggle = document.getElementById("sync-zoom-toggle");
  const syncZoomPill = document.getElementById("sync-zoom-pill");
  const syncZoomKnob = document.getElementById("sync-zoom-knob");
  const syncZoomIcon = document.getElementById("sync-zoom-icon");
  const zoomTargets = document.querySelectorAll(".zoom-target");
  let isZoomed = false;

  listen(syncZoomToggle, "click", () => {
    isZoomed = !isZoomed;
    syncZoomToggle.setAttribute("aria-pressed", String(isZoomed));

    if (isZoomed) {
      syncZoomPill.classList.remove("bg-surface-container-highest");
      syncZoomPill.classList.add("bg-primary");
      syncZoomKnob.classList.remove("bg-on-surface-variant");
      syncZoomKnob.classList.add("bg-on-primary", "translate-x-4");
      syncZoomIcon.classList.remove("text-on-surface-variant");
      syncZoomIcon.classList.add("text-secondary");
      zoomTargets.forEach((img) => img.classList.add("scale-125"));
    } else {
      syncZoomPill.classList.add("bg-surface-container-highest");
      syncZoomPill.classList.remove("bg-primary");
      syncZoomKnob.classList.add("bg-on-surface-variant");
      syncZoomKnob.classList.remove("bg-on-primary", "translate-x-4");
      syncZoomIcon.classList.add("text-on-surface-variant");
      syncZoomIcon.classList.remove("text-secondary");
      zoomTargets.forEach((img) => img.classList.remove("scale-125"));
    }
  });

  document.querySelectorAll(".fav-btn").forEach((btn) => {
    listen(btn, "click", () => {
      const icon = btn.querySelector(".material-symbols-outlined");
      const isFilled = icon.style.fontVariationSettings.includes("1");
      icon.style.fontVariationSettings = isFilled ? "'FILL' 0" : "'FILL' 1";
    });
  });
}

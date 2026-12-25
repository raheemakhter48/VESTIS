export default function connect(listen) {
  (function () {
    const viewport = document.getElementById("tryon-viewport");
    const zoomContainer = document.getElementById("zoom-container");
    const zoomInBtn = document.getElementById("zoom-in-btn");
    const zoomOutBtn = document.getElementById("zoom-out-btn");
    const zoomLabel = document.getElementById("zoom-level-label");
    let zoomLevel = 1;

    function applyZoom() {
      zoomContainer.style.transform = `scale(${zoomLevel})`;
      zoomLabel.textContent = `${Math.round(zoomLevel * 100)}%`;
    }

    listen(zoomInBtn, "click", () => {
      zoomLevel = Math.min(1.6, +(zoomLevel + 0.15).toFixed(2));
      applyZoom();
    });

    listen(zoomOutBtn, "click", () => {
      zoomLevel = Math.max(1, +(zoomLevel - 0.15).toFixed(2));
      applyZoom();
    });

    // Fullscreen Toggle
    const fullscreenBtn = document.getElementById("fullscreen-btn");
    listen(fullscreenBtn, "click", () => {
      if (!document.fullscreenElement) {
        viewport.requestFullscreen?.();
      } else {
        document.exitFullscreen?.();
      }
    });

    // Outfit Strip Selection
    const drawerToggle = document.getElementById("discovery-drawer-toggle");
    const drawer = document.getElementById("discovery-drawer");
    const drawerChevron = document.getElementById("drawer-chevron");

    listen(drawerToggle, "click", () => {
      const isHidden = drawer.classList.contains("hidden");
      drawer.classList.toggle("hidden");
      drawerChevron.style.transform = isHidden
        ? "rotate(180deg)"
        : "rotate(0deg)";
    });

    // Save Look Toggle
  })();
}

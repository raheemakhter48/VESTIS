export default function connect(listen) {
  // Category Pill Selection
  const pills = document.querySelectorAll(".category-pill");
  pills.forEach((pill) => {
    listen(pill, "click", () => {
      pills.forEach((p) => {
        p.classList.remove(
          "border-primary",
          "bg-primary",
          "text-on-primary",
          "flex",
          "items-center",
          "gap-1.5",
        );
        p.classList.add(
          "border-outline-variant",
          "bg-surface-container-lowest",
          "text-on-surface-variant",
        );
        const dot = p.querySelector("span");
        if (dot) dot.remove();
      });
      pill.classList.remove(
        "border-outline-variant",
        "bg-surface-container-lowest",
        "text-on-surface-variant",
      );
      pill.classList.add(
        "border-primary",
        "bg-primary",
        "text-on-primary",
        "flex",
        "items-center",
        "gap-1.5",
      );
      const dot = document.createElement("span");
      dot.className = "w-1.5 h-1.5 rounded-full bg-secondary-fixed";
      pill.prepend(dot);
    });
  });

  // Collapsible Filters & Sort Drawer
  const filterBtn = document.getElementById("filter-toggle-btn");
  const filterDrawer = document.getElementById("filter-drawer");
  const filterChevron = document.getElementById("filter-chevron");
  listen(filterBtn, "click", () => {
    const isHidden = filterDrawer.classList.contains("hidden");
    filterDrawer.classList.toggle("hidden");
    filterBtn.setAttribute("aria-expanded", isHidden ? "true" : "false");
    filterChevron.style.transform = isHidden
      ? "rotate(180deg)"
      : "rotate(0deg)";
  });

  // Favorite Toggle
  document.querySelectorAll(".fav-btn").forEach((btn) => {
    listen(btn, "click", () => {
      const icon = btn.querySelector(".material-symbols-outlined");
      const isFilled = icon.style.fontVariationSettings.includes("'FILL' 1");
      icon.style.fontVariationSettings = isFilled
        ? "'FILL' 0, 'wght' 300"
        : "'FILL' 1, 'wght' 300";
      btn.classList.toggle("text-secondary", !isFilled);
    });
  });

  // Quick Try-On Feedback
  document.querySelectorAll(".try-on-btn").forEach((btn) => {
    listen(btn, "click", () => {
      const originalText = btn.textContent;
      btn.textContent = "Opening Studio...";
      btn.classList.add("bg-secondary", "text-on-secondary");
      btn.classList.remove("bg-primary", "text-on-primary");
      setTimeout(() => {
        btn.textContent = originalText;
        btn.classList.remove("bg-secondary", "text-on-secondary");
        btn.classList.add("bg-primary", "text-on-primary");
      }, 1200);
    });
  });
}

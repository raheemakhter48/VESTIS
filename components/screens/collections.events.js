export default function connect(listen) {
  document.querySelectorAll(".category-pill").forEach((pill) => {
    listen(pill, "click", () => {
      document.querySelectorAll(".category-pill").forEach((p) => {
        p.classList.remove("bg-primary", "text-on-primary", "border-primary");
        p.classList.add(
          "bg-surface-container-lowest",
          "text-on-surface",
          "border-outline-variant",
        );
      });
      pill.classList.remove(
        "bg-surface-container-lowest",
        "text-on-surface",
        "border-outline-variant",
      );
      pill.classList.add("bg-primary", "text-on-primary", "border-primary");
    });
  });

  document.querySelectorAll(".swatch-btn").forEach((btn) => {
    listen(btn, "click", () => {
      document
        .querySelectorAll(".swatch-btn")
        .forEach((b) =>
          b.classList.remove("ring-1", "ring-primary", "ring-offset-2"),
        );
      btn.classList.add("ring-1", "ring-primary", "ring-offset-2");
    });
  });

  document.querySelectorAll(".fav-btn").forEach((btn) => {
    listen(btn, "click", () => {
      const icon = btn.querySelector(".material-symbols-outlined");
      const isFilled = icon.style.fontVariationSettings.includes("'FILL' 1");
      if (isFilled) {
        icon.style.fontVariationSettings = "'FILL' 0, 'wght' 300";
        icon.classList.remove("text-error");
      } else {
        icon.style.fontVariationSettings = "'FILL' 1, 'wght' 400";
        icon.classList.add("text-error");
      }
    });
  });
}

export default function connect(listen) {
  (function () {
    const filterGroups = document.querySelectorAll("[data-filter-group]");
    const budgetSlider = document.getElementById("budget-slider");
    const budgetValue = document.getElementById("budget-value");
    const resetBtn = document.getElementById("reset-filters");

    filterGroups.forEach((group) => {
      const chips = group.querySelectorAll(".filter-chip");
      chips.forEach((chip) => {
        listen(chip, "click", () => {
          chips.forEach((c) => {
            c.classList.remove(
              "active",
              "border-primary",
              "bg-surface",
              "text-primary",
            );
            c.classList.add(
              "border-outline-variant",
              "bg-surface-container-lowest",
              "text-on-surface-variant",
            );
          });
          chip.classList.add(
            "active",
            "border-primary",
            "bg-surface",
            "text-primary",
          );
          chip.classList.remove(
            "border-outline-variant",
            "bg-surface-container-lowest",
            "text-on-surface-variant",
          );
        });
      });
    });

    if (budgetSlider && budgetValue) {
      listen(budgetSlider, "input", (e) => {
        budgetValue.textContent = `Up to $${Number(e.target.value).toLocaleString()}`;
      });
    }

    if (resetBtn) {
      listen(resetBtn, "click", () => {
        filterGroups.forEach((group) => {
          const chips = group.querySelectorAll(".filter-chip");
          chips.forEach((c, idx) => {
            if (idx === 0) {
              c.classList.add(
                "active",
                "border-primary",
                "bg-surface",
                "text-primary",
              );
              c.classList.remove(
                "border-outline-variant",
                "bg-surface-container-lowest",
                "text-on-surface-variant",
              );
            } else {
              c.classList.remove(
                "active",
                "border-primary",
                "bg-surface",
                "text-primary",
              );
              c.classList.add(
                "border-outline-variant",
                "bg-surface-container-lowest",
                "text-on-surface-variant",
              );
            }
          });
        });
        if (budgetSlider && budgetValue) {
          budgetSlider.value = 850;
          budgetValue.textContent = "Up to $850";
        }
      });
    }
  })();
}

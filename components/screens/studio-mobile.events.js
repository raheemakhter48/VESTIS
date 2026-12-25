export default function connect(listen) {
  const sheetToggle = document.getElementById("sheet-toggle");
  const sheetExtra = document.getElementById("sheet-extra");
  const sheetChevron = document.getElementById("sheet-chevron");

  listen(sheetToggle, "click", () => {
    const isHidden = sheetExtra.classList.contains("hidden");
    sheetExtra.classList.toggle("hidden");
    sheetToggle.setAttribute("aria-expanded", isHidden ? "true" : "false");
    sheetChevron.textContent = isHidden ? "expand_less" : "expand_more";
  });

  // Try On Button Micro-interaction
}

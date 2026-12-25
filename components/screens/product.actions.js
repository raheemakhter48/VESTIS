export function selectThumbnail(btn, index) {
  const buttons = document.querySelectorAll(".thumbnail-btn");
  buttons.forEach((b) => {
    b.classList.remove("border-primary");
    b.classList.add("border-outline-variant");
  });
  btn.classList.remove("border-outline-variant");
  btn.classList.add("border-primary");

  const mainImg = document.getElementById("main-product-image");
  const thumbImg = btn.querySelector("img");
  mainImg.style.opacity = "0.6";
  setTimeout(() => {
    mainImg.src = thumbImg.src;
    mainImg.style.opacity = "1";
  }, 150);
}
export function selectColor(btn, colorName) {
  const swatches = document.querySelectorAll(".color-swatch");
  swatches.forEach((s) => {
    s.classList.remove(
      "border-2",
      "border-primary",
      "ring-2",
      "ring-surface",
      "ring-offset-1",
    );
    s.classList.add("border", "border-outline-variant");
  });
  btn.classList.remove("border", "border-outline-variant");
  btn.classList.add(
    "border-2",
    "border-primary",
    "ring-2",
    "ring-surface",
    "ring-offset-1",
  );
  document.getElementById("selected-color-name").textContent = colorName;
}

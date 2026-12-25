export function setLookMode(mode) {
  const afterImg = document.getElementById("look-after");
  const beforeImg = document.getElementById("look-before");
  const btnAfter = document.getElementById("btn-after");
  const btnBefore = document.getElementById("btn-before");

  if (mode === "before") {
    afterImg.classList.remove("opacity-100");
    afterImg.classList.add("opacity-0");
    beforeImg.classList.remove("opacity-0");
    beforeImg.classList.add("opacity-100");

    btnBefore.classList.add("bg-primary", "text-on-primary");
    btnBefore.classList.remove("text-on-surface-variant");
    btnAfter.classList.remove("bg-primary", "text-on-primary");
    btnAfter.classList.add("text-on-surface-variant");
  } else {
    beforeImg.classList.remove("opacity-100");
    beforeImg.classList.add("opacity-0");
    afterImg.classList.remove("opacity-0");
    afterImg.classList.add("opacity-100");

    btnAfter.classList.add("bg-primary", "text-on-primary");
    btnAfter.classList.remove("text-on-surface-variant");
    btnBefore.classList.remove("bg-primary", "text-on-primary");
    btnBefore.classList.add("text-on-surface-variant");
  }
}
export function toggleSave() {
  const isSaved =
    document.getElementById("icon-save").textContent.trim() !== "bookmark";
  const icon = document.getElementById("icon-save");
  const text = document.getElementById("text-save");
  const btn = document.getElementById("btn-save");

  if (isSaved) {
    icon.textContent = "bookmark";
    icon.style.fontVariationSettings = "'FILL' 1";
    text.textContent = "Saved";
    btn.classList.add("border-primary", "bg-surface-container-low");
  } else {
    icon.textContent = "bookmark_border";
    icon.style.fontVariationSettings = "'FILL' 0";
    text.textContent = "Save to Wardrobe";
    btn.classList.remove("border-primary", "bg-surface-container-low");
  }
}

export default function connect(listen) {
  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  if (mobileMenuBtn && mobileMenu) {
    listen(mobileMenuBtn, "click", () => {
      mobileMenu.classList.toggle("hidden");
    });
  }

  // Interactive Before & After Virtual Try-On Toggle
  const btnAfter = document.getElementById("btn-after");
  const btnBefore = document.getElementById("btn-before");
  const imgAfter = document.getElementById("img-after");
  const imgBefore = document.getElementById("img-before");
  const stateLabel = document.getElementById("state-label");

  if (btnAfter && btnBefore && imgAfter && imgBefore && stateLabel) {
    listen(btnAfter, "click", () => {
      imgAfter.classList.replace("opacity-0", "opacity-100");
      imgBefore.classList.replace("opacity-100", "opacity-0");
      btnAfter.classList.add("bg-primary", "text-on-primary");
      btnAfter.classList.remove("text-on-surface-variant");
      btnBefore.classList.remove("bg-primary", "text-on-primary");
      btnBefore.classList.add("text-on-surface-variant");
      stateLabel.textContent = "AI Drape Active — Silk Organza & Zardozi";
    });

    listen(btnBefore, "click", () => {
      imgBefore.classList.replace("opacity-0", "opacity-100");
      imgAfter.classList.replace("opacity-100", "opacity-0");
      btnBefore.classList.add("bg-primary", "text-on-primary");
      btnBefore.classList.remove("text-on-surface-variant");
      btnAfter.classList.remove("bg-primary", "text-on-primary");
      btnAfter.classList.add("text-on-surface-variant");
      stateLabel.textContent = "Original Studio Portrait";
    });
  }
}

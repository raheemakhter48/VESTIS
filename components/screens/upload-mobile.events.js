export default function connect(listen) {
  const privacyToggle = document.getElementById("privacy-toggle");
  const privacyKnob = document.getElementById("privacy-knob");
  const continueBtn = document.getElementById("continue-btn");

  listen(privacyToggle, "click", () => {
    const isChecked = privacyToggle.getAttribute("aria-checked") === "true";
    const nextState = !isChecked;
    privacyToggle.setAttribute("aria-checked", String(nextState));

    if (nextState) {
      privacyToggle.classList.remove("bg-surface-container-highest");
      privacyToggle.classList.add("bg-primary");
      privacyKnob.classList.remove("translate-x-0.5");
      privacyKnob.classList.add("translate-x-5");
      continueBtn.disabled = false;
      continueBtn.classList.remove("opacity-40", "cursor-not-allowed");
    } else {
      privacyToggle.classList.remove("bg-primary");
      privacyToggle.classList.add("bg-surface-container-highest");
      privacyKnob.classList.remove("translate-x-5");
      privacyKnob.classList.add("translate-x-0.5");
      continueBtn.disabled = true;
      continueBtn.classList.add("opacity-40", "cursor-not-allowed");
    }
  });
}

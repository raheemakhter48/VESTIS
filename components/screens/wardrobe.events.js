export default function connect(listen) {
  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  if (mobileMenuBtn && mobileMenu) {
    listen(mobileMenuBtn, "click", () => {
      mobileMenu.classList.toggle("hidden");
    });
  }

  // Filter tabs logic
  const tabButtons = document.querySelectorAll(".tab-btn");
  const cards = document.querySelectorAll(".wardrobe-card");

  tabButtons.forEach((btn) => {
    listen(btn, "click", () => {
      const targetTab = btn.getAttribute("data-tab");

      tabButtons.forEach((b) => {
        b.setAttribute("aria-selected", "false");
        b.classList.remove("border-primary", "text-primary");
        b.classList.add("border-transparent", "text-on-surface-variant");
      });

      btn.setAttribute("aria-selected", "true");
      btn.classList.remove("border-transparent", "text-on-surface-variant");
      btn.classList.add("border-primary", "text-primary");

      cards.forEach((card) => {
        const categories = card.getAttribute("data-category") || "";
        if (targetTab === "saved-looks" || categories.includes(targetTab)) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // Toast feedback for Download & Share
  const toast = document.getElementById("toast");
  const toastText = document.getElementById("toast-text");
  let toastTimeout;

  function showToast(message) {
    if (!toast || !toastText) return;
    toastText.textContent = message;
    toast.classList.remove("hidden");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.add("hidden");
    }, 2600);
  }

  document.querySelectorAll(".action-toast").forEach((btn) => {
    listen(btn, "click", () => {
      const msg = btn.getAttribute("data-message") || "Done";
      showToast(msg);
    });
  });

  // Subtle Delete Preview action
  document.querySelectorAll(".delete-btn").forEach((btn) => {
    listen(btn, "click", () => {
      const card = btn.closest(".wardrobe-card");
      if (card) {
        card.style.opacity = "0";
        card.style.transition = "opacity 250ms ease-out";
        setTimeout(() => {
          card.remove();
          showToast("Preview removed from wardrobe");
        }, 250);
      }
    });
  });
}

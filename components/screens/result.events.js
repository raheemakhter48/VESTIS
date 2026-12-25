export default function connect(listen) {
  (function () {
    const container = document.getElementById("compare-container");
    const beforeWrapper = document.getElementById("before-wrapper");
    const beforeImage = document.getElementById("before-image");
    const sliderHandle = document.getElementById("slider-handle");
    const modeButtons = document.querySelectorAll(".compare-mode-btn");
    const saveBtn = document.getElementById("save-wardrobe-btn");

    function syncBeforeImageWidth() {
      if (container && beforeImage) {
        beforeImage.style.width = container.offsetWidth + "px";
      }
    }

    listen(window, "resize", syncBeforeImageWidth);
    syncBeforeImageWidth();

    function setSplitPosition(percent) {
      const clamped = Math.max(0, Math.min(100, percent));
      beforeWrapper.style.width = clamped + "%";
      sliderHandle.style.left = clamped + "%";
    }

    let isDragging = false;

    function updateFromClientX(clientX) {
      const rect = container.getBoundingClientRect();
      const percent = ((clientX - rect.left) / rect.width) * 100;
      setSplitPosition(percent);
    }

    listen(sliderHandle, "mousedown", () => {
      isDragging = true;
    });
    listen(window, "mouseup", () => {
      isDragging = false;
    });
    listen(window, "mousemove", (e) => {
      if (isDragging) updateFromClientX(e.clientX);
    });

    listen(
      sliderHandle,
      "touchstart",
      () => {
        isDragging = true;
      },
      { passive: true },
    );
    listen(window, "touchend", () => {
      isDragging = false;
    });
    listen(
      window,
      "touchmove",
      (e) => {
        if (isDragging && e.touches[0]) updateFromClientX(e.touches[0].clientX);
      },
      { passive: true },
    );

    modeButtons.forEach((btn) => {
      listen(btn, "click", () => {
        const mode = btn.getAttribute("data-mode");
        modeButtons.forEach((b) => {
          b.classList.remove("bg-primary", "text-on-primary");
          b.classList.add("text-on-surface-variant");
        });
        btn.classList.add("bg-primary", "text-on-primary");
        btn.classList.remove("text-on-surface-variant");

        if (mode === "before") {
          setSplitPosition(100);
        } else if (mode === "after") {
          setSplitPosition(0);
        } else {
          setSplitPosition(50);
        }
      });
    });

    if (saveBtn) {
      listen(saveBtn, "click", () => {
        const label = saveBtn.querySelector("span:last-child");
        const icon = saveBtn.querySelector(".material-symbols-outlined");
        if (label.textContent === "Save to Wardrobe") {
          label.textContent = "Saved to Wardrobe";
          icon.style.fontVariationSettings =
            "'FILL' 1, 'wght' 300, 'GRAD' 0, 'opsz' 24";
        } else {
          label.textContent = "Save to Wardrobe";
          icon.style.fontVariationSettings =
            "'FILL' 0, 'wght' 300, 'GRAD' 0, 'opsz' 24";
        }
      });
    }
  })();
}

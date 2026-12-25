export default function connect(listen) {
  const dropZone = document.getElementById("drop-zone");
  const fileInput = document.getElementById("file-input");
  const emptyState = document.getElementById("upload-empty-state");
  const previewState = document.getElementById("upload-preview-state");
  const previewImage = document.getElementById("preview-image");
  const replaceBtn = document.getElementById("replace-btn");
  const cameraBtn = document.getElementById("camera-btn");
  const consentCheckbox = document.getElementById("privacy-consent");
  const continueCta = document.getElementById("continue-cta");

  function showPreview(src) {
    if (src) {
      previewImage.src = src;
    }
    emptyState.classList.add("hidden");
    previewState.classList.remove("hidden");
    previewState.classList.add("flex");
  }

  function resetUpload() {
    fileInput.value = "";
    previewState.classList.add("hidden");
    previewState.classList.remove("flex");
    emptyState.classList.remove("hidden");
  }

  listen(fileInput, "change", (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => showPreview(ev.target.result);
      reader.readAsDataURL(file);
    }
  });

  listen(dropZone, "dragover", (e) => {
    e.preventDefault();
    dropZone.classList.add("bg-surface-container-low");
  });

  listen(dropZone, "dragleave", () => {
    dropZone.classList.remove("bg-surface-container-low");
  });

  listen(dropZone, "drop", (e) => {
    e.preventDefault();
    dropZone.classList.remove("bg-surface-container-low");
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (ev) => showPreview(ev.target.result);
      reader.readAsDataURL(file);
    }
  });

  listen(replaceBtn, "click", (e) => {
    e.stopPropagation();
    resetUpload();
  });

  listen(cameraBtn, "click", (e) => {
    e.stopPropagation();
    showPreview();
  });

  listen(consentCheckbox, "change", () => {
    continueCta.disabled = !consentCheckbox.checked;
  });
}

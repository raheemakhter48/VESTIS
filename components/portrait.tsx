"use client";
import { useEffect, useState } from "react";
import { api } from "./shared";

type State = { enabled: boolean; url?: string };
const local = new Map<string, string>();
const expiry = new Map<string, number>();
const endpoint = (brand: string) => "stores/" + brand + "/portrait";
export function localPortrait(brand: string) {
  return (expiry.get(brand) || 0) > Date.now() ? local.get(brand) || "" : "";
}
function remember(brand: string, url: string) {
  local.set(brand, url);
  expiry.set(brand, Date.now() + 1800000);
  window.setTimeout(() => {
    if (local.get(brand) === url) local.delete(brand);
  }, 1800000);
}
export function Portrait({ brand }: { brand?: string }) {
  const [url, set] = useState("");
  const [error, report] = useState("");
  useEffect(() => {
    if (!brand) return;
    let active = true;
    async function load() {
      if (Date.now() >= (expiry.get(brand!) || Infinity)) local.delete(brand!);
      const saved = local.get(brand!);
      if (saved) {
        if (active) set(saved);
        return;
      }
      const state = await api<State>(endpoint(brand!)).catch(() => null);
      if (active) set(state?.url || "");
    }
    load();
    const remove = setTimeout(
      () => {
        if (active) set("");
      },
      Math.max(0, (expiry.get(brand) || Date.now() + 1800000) - Date.now()),
    );
    const cleared = (e: Event) => {
      if ((e as CustomEvent).detail === brand) set("");
    };
    window.addEventListener("portrait-cleared", cleared);
    const timer = setInterval(load, 90000);
    return () => {
      window.removeEventListener("portrait-cleared", cleared);
      active = false;
      clearInterval(timer);
      clearTimeout(remove);
    };
  }, [brand]);
  if (!brand || !url) return null;
  return (
    <div className="absolute top-3 left-3 z-20 bg-white text-black rounded-lg p-1 shadow-sm">
      <img
        src={url}
        referrerPolicy="no-referrer"
        alt="Your original photo"
        className="w-20 h-28 object-contain"
      />
      <button
        type="button"
        className="text-xs min-h-10 w-full underline"
        onClick={async () => {
          try {
            expiry.delete(brand);
            if (!local.delete(brand))
              await api(endpoint(brand), { delete: true });
            set("");
          } catch {
            report("Retry removal");
          }
        }}
      >
        {error || "Remove photo"}
      </button>
    </div>
  );
}

export function bindPortrait(
  brand: string,
  signal: AbortSignal,
  proceed: () => void,
) {
  const el = <T extends HTMLElement = HTMLElement>(id: string) =>
    document.getElementById(id) as T | null;
  const consent = el<HTMLInputElement>("privacy-consent");
  const toggle = el("privacy-toggle");
  const next =
    el<HTMLButtonElement>("continue-cta") ||
    el<HTMLButtonElement>("continue-btn")!;
  const input = el<HTMLInputElement>("file-input");
  const zone = el("drop-zone");
  const message = el("photo-message")!;
  const preview =
    el<HTMLImageElement>("preview-image") ||
    el<HTMLImageElement>("mobile-preview")!;
  let file = "",
    cloud = false,
    ready = false,
    busy = false,
    serial = 0;
  const allowed = () =>
    consent ? consent.checked : toggle?.getAttribute("aria-checked") === "true";
  function update() {
    next.disabled = busy || !ready || !file || !allowed();
    next.classList.toggle("opacity-40", next.disabled);
  }
  function reset() {
    serial++;
    file = "";
    preview.removeAttribute("src");
    preview.hidden = true;
    if (input) input.value = "";
    el("upload-empty-state")?.classList.remove("hidden");
    el("upload-preview-state")?.classList.add("hidden");
    el("upload-preview-state")?.classList.remove("flex");
    update();
  }
  async function select(image?: File) {
    if (!image || busy) return;
    reset();
    const ticket = serial;
    try {
      if (
        !["image/jpeg", "image/png", "image/webp"].includes(image.type) ||
        image.size > 8388608
      )
        throw Error();
      const bitmap = await createImageBitmap(image);
      try {
        if (bitmap.width * bitmap.height > 16000000) throw Error();
        if (signal.aborted || ticket !== serial) return;
        const canvas = document.createElement("canvas");
        const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
        canvas.width = Math.max(1, Math.round(bitmap.width * scale));
        canvas.height = Math.max(1, Math.round(bitmap.height * scale));
        canvas
          .getContext("2d")!
          .drawImage(bitmap, 0, 0, canvas.width, canvas.height);
        file = canvas.toDataURL("image/jpeg", 0.88);
      } finally {
        bitmap.close();
      }
      preview.src = file;
      preview.hidden = false;
      el("upload-empty-state")?.classList.add("hidden");
      el("upload-preview-state")?.classList.remove("hidden");
      el("upload-preview-state")?.classList.add("flex");
      message.textContent = "Photo ready. Review consent to continue.";
      update();
    } catch {
      if (!signal.aborted && ticket === serial)
        message.textContent =
          "Choose a valid JPEG, PNG or WebP up to 8 MB and 16 MP.";
    }
  }
  reset();
  if (consent) {
    consent.checked = false;
    consent.disabled = true;
  }
  toggle?.setAttribute("disabled", "");
  consent?.addEventListener("change", update, { signal });
  toggle?.addEventListener(
    "click",
    () => {
      const on = !allowed();
      toggle.setAttribute("aria-checked", String(on));
      toggle.classList.toggle("bg-primary", on);
      toggle.classList.toggle("bg-surface-container-highest", !on);
      el("privacy-knob")?.classList.toggle("translate-x-5", on);
      update();
    },
    { signal },
  );
  input?.addEventListener("change", () => select(input.files?.[0]), { signal });
  zone?.addEventListener("dragover", (e) => e.preventDefault(), { signal });
  zone?.addEventListener(
    "drop",
    (e) => {
      e.preventDefault();
      select(e.dataTransfer?.files[0]);
    },
    { signal },
  );
  el("replace-btn")?.addEventListener(
    "click",
    () => {
      reset();
      input?.click();
    },
    { signal },
  );
  for (const id of ["camera-btn", "take-photo-btn", "choose-library-btn"]) {
    el(id)?.addEventListener(
      "click",
      () => {
        const picker = document.createElement("input");
        picker.type = "file";
        picker.accept = "image/png,image/jpeg,image/webp";
        if (id !== "choose-library-btn") picker.setAttribute("capture", "user");
        picker.onchange = () => {
          if (!signal.aborted) select(picker.files?.[0]);
        };
        picker.click();
      },
      { signal },
    );
  }
  api<State>(endpoint(brand))
    .then((state) => {
      if (signal.aborted) return;
      cloud = state.enabled;
      ready = true;
      if (consent) consent.disabled = false;
      toggle?.removeAttribute("disabled");
      el("photo-policy")!.textContent = cloud
        ? "I agree to upload this photo to private storage for a 30-minute preview. I can remove it in the studio."
        : "I agree to preview this photo in this browser for up to 30 minutes.";
      update();
    })
    .catch(() => {
      if (!signal.aborted)
        message.textContent =
          "Unable to check photo settings. Reload to retry.";
    });
  next.addEventListener(
    "click",
    async (e) => {
      e.preventDefault();
      if (next.disabled || !allowed()) return;
      busy = true;
      update();
      try {
        if (cloud) {
          await api(endpoint(brand), {
            image: file.split(",")[1],
            consent: true,
          });
          local.delete(brand);
          expiry.set(brand, Date.now() + 1800000);
        } else remember(brand, file);
        if (!signal.aborted) proceed();
      } catch {
        busy = false;
        message.textContent = "Photo could not be saved. Please retry.";
        update();
      }
    },
    { signal },
  );
}

export async function clearPortrait(brand: string) {
  local.delete(brand);
  expiry.delete(brand);
  const state = await api<State>(endpoint(brand));
  if (state.enabled) await api(endpoint(brand), { delete: true });
  window.dispatchEvent(new CustomEvent("portrait-cleared", { detail: brand }));
}

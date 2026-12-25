"use client";
import { StoreContext } from "./catalog";

import { useContext, useEffect } from "react";
import { useRouter } from "next/navigation";

const targets: Record<string, string> = {
  VESTIS: "/",
  Discover: "/",
  Collections: "/collections",
  "Virtual Try-On": "/studio",
  "Try-On": "/studio",
  "My Wardrobe": "/wardrobe",
  Wardrobe: "/wardrobe",
  "Start Virtual Try-On": "/upload",
  "Change Photo": "/upload",
  "Manage Photo": "/upload",
  "New Try-On": "/upload",
  "Explore Collections": "/collections",
  "View All Houses": "/collections",
  "View All": "/collections",
  "Explore All Formalwear": "/collections",
  "Continue to Virtual Try-On": "/studio",
  "Quick Try-On": "/studio",
  "Try On": "/studio",
  "Try Another Outfit": "/collections",
  "Compare Looks": "/compare",
  "Compare Look": "/compare",
  Compare: "/compare",
  "Save to Wardrobe": "/wardrobe",
  Studio: "/studio",
  Cancel: "/studio",
  "View Original Product": "/product",
  "AI Fashion Stylist": "/stylist",
};

type Listen = (
  target: EventTarget,
  type: string,
  callback: EventListener,
  options?: AddEventListenerOptions | boolean,
) => void;
export function useScreen(
  connect: (listen: Listen) => void,
  name: string,
  enabled = true,
) {
  const router = useRouter();
  const { brand } = useContext(StoreContext);
  useEffect(() => {
    if (!enabled) return;
    const screen = name.replace("-mobile", "");
    const doc = document;
    const controller = new AbortController();
    const listen: Listen = (target, type, callback, options) =>
      target.addEventListener(type, callback, {
        ...(typeof options === "boolean" ? { capture: options } : options),
        signal: controller.signal,
      });
    connect(listen);
    let previewUrl = "";
    const visit = (destination: string) => router.push(destination);

    doc.querySelectorAll<HTMLElement>("a,button").forEach((control) => {
      const copy = control.cloneNode(true) as HTMLElement;
      copy
        .querySelectorAll(".material-symbols-outlined")
        .forEach((icon) => icon.remove());
      const label = copy.textContent?.replace(/\s+/g, " ").trim() || "";
      const icon = control
        .querySelector(".material-symbols-outlined")
        ?.textContent?.trim();
      let destination = Object.hasOwn(targets, label) ? targets[label] : "";
      if (
        brand &&
        ["/studio", "/wardrobe", "/compare", "/collections"].includes(
          destination,
        )
      )
        destination += "/" + brand;
      if (control.id === "try-on-btn") destination = "/generation";
      if (
        label === "Virtual Try-On" &&
        screen === "product" &&
        control.closest("main")
      )
        destination = "/studio";
      if (!label && icon === "arrow_back")
        destination = screen === "result" ? "/studio" : "/";
      if (!label && icon === "bookmark" && control.closest("header"))
        destination = "/wardrobe";
      if (
        control.getAttribute("href")?.startsWith("/") ||
        label === "View Original Product" ||
        control.id === "btn-save"
      )
        return;
      if (destination) {
        if (control.tagName === "A") control.setAttribute("href", destination);
        listen(control, "click", (event) => {
          event.preventDefault();
          visit(destination);
        });
      } else if (icon === "menu" && !doc.getElementById("mobile-menu")) {
        const menu = doc.querySelector("header .hidden");
        if (menu && !doc.querySelector('[id*="drawer"]')) {
          control.onclick = () => {
            const active = menu.classList.toggle("expanded-navigation");
            control.setAttribute("aria-expanded", String(active));
          };
        }
      }
    });
    if (screen === "collections" || screen === "home" || screen === "stylist") {
      doc.querySelectorAll<HTMLElement>("article").forEach((card) => {
        card.style.cursor = "pointer";
        listen(card, "click", (event) => {
          if (!(event.target as Element).closest("button,a,input"))
            visit("/product");
        });
      });
    }
    if (screen === "upload") {
      for (const id of ["take-photo-btn", "choose-library-btn", "camera-btn"]) {
        const button = doc.getElementById(id);
        if (!button) continue;
        listen(
          button,
          "click",
          (event) => {
            event.stopImmediatePropagation();
            const picker = doc.createElement("input");
            picker.type = "file";
            picker.accept = "image/png,image/jpeg,image/webp";
            if (id !== "choose-library-btn")
              picker.setAttribute("capture", "user");
            picker.onchange = () => {
              const file = picker.files?.[0];
              if (!file || !/^image\/(png|jpeg|webp)$/.test(file.type)) return;
              const input = doc.querySelector<HTMLInputElement>("#file-input");
              if (input) {
                input.files = picker.files;
                input.dispatchEvent(new Event("change"));
              } else {
                const preview = doc.querySelector<HTMLImageElement>("main img");
                if (preview && doc.defaultView) {
                  if (previewUrl) URL.revokeObjectURL(previewUrl);
                  previewUrl = URL.createObjectURL(file);
                  preview.src = previewUrl;
                }
              }
            };
            picker.click();
          },
          true,
        );
      }
    }

    return () => {
      controller.abort();
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [router, connect, name, enabled, brand]);
}

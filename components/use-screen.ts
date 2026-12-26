"use client";
import { bindPortrait } from "./portrait";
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
  connect: ((listen: Listen) => void) | null,
  name: string,
  enabled = true,
) {
  const router = useRouter();
  const { brand, handle } = useContext(StoreContext);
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
    connect?.(listen);

    const scoped = (url: string) => {
      if (
        !brand ||
        !/^\/(home|studio|upload|product|wardrobe|collections|compare|stylist|generation|result)?$/.test(
          url,
        )
      )
        return url;
      const path = url === "/" ? "/home" : url;
      const params = new URLSearchParams();
      if (
        handle &&
        ["/studio", "/product", "/upload", "/compare"].includes(path)
      ) {
        params.set("product", handle);
        const variant = new URLSearchParams(location.search).get("variant");
        if (variant) params.set("variant", variant);
      }
      return path + "/" + brand + (params.size ? "?" + params : "");
    };
    const visit = (destination: string) => router.push(scoped(destination));

    doc.querySelectorAll<HTMLElement>("a,button").forEach((control) => {
      if (["continue-btn", "continue-cta"].includes(control.id)) return;
      if (control.hasAttribute("data-photo-target")) {
        listen(control, "click", (event) => {
          event.preventDefault();
          visit(control.dataset.photoTarget || "/upload");
        });
        return;
      }
      const copy = control.cloneNode(true) as HTMLElement;
      copy
        .querySelectorAll(".material-symbols-outlined")
        .forEach((icon) => icon.remove());
      const label = copy.textContent?.replace(/\s+/g, " ").trim() || "";
      const icon = control
        .querySelector(".material-symbols-outlined")
        ?.textContent?.trim();
      let destination = Object.hasOwn(targets, label) ? targets[label] : "";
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
      const href = control.getAttribute("href");
      if (href?.startsWith("/")) {
        const target = scoped(href);
        if (target !== href) {
          control.setAttribute("href", target);
          listen(control, "click", (event) => {
            event.preventDefault();
            visit(target);
          });
        }
        return;
      }
      destination = scoped(destination);
      if (label === "View Original Product" || control.id === "btn-save")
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
    if (screen === "upload" && brand)
      bindPortrait(brand, controller.signal, () => visit("/studio"));
    return () => {
      controller.abort();
    };
  }, [router, connect, name, enabled, brand, handle]);
}

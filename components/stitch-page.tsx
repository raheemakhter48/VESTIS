"use client";
import { BrandScope } from "./vestis-logo";
import StoreInfo from "./store-info";
import dynamic from "next/dynamic";
import Storefront from "./storefront";
import { api } from "./shared";
import { useEffect, useState, useSyncExternalStore } from "react";
import { StoreContext } from "./catalog";

const screens = {
  home: dynamic(() => import("./screens/home")),
  upload: dynamic(() => import("./screens/upload")),
  collections: dynamic(() => import("./screens/collections")),
  studio: dynamic(() => import("./screens/studio")),
  product: dynamic(() => import("./screens/product")),
  generation: dynamic(() => import("./screens/generation")),
  result: dynamic(() => import("./screens/result")),
  compare: dynamic(() => import("./screens/compare")),
  wardrobe: dynamic(() => import("./screens/wardrobe")),
  stylist: dynamic(() => import("./screens/stylist")),
};
const mobile: Partial<typeof screens> = {
  home: dynamic(() => import("./screens/home-mobile")),
  upload: dynamic(() => import("./screens/upload-mobile")),
  collections: dynamic(() => import("./screens/collections-mobile")),
  studio: dynamic(() => import("./screens/studio-mobile")),
  result: dynamic(() => import("./screens/result-mobile")),
};
function subscribe(callback: () => void) {
  const media = window.matchMedia("(max-width: 767px)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}
export default function StitchPage({
  screen,
  brand,
  handle,
}: {
  screen: keyof typeof screens;
  brand?: string;
  handle?: string;
}) {
  const small = useSyncExternalStore(
    subscribe,
    () => window.matchMedia("(max-width: 767px)").matches,
    () => false,
  );
  const [active, setActive] = useState(brand);
  const [revision, update] = useState(0);
  const [error, report] = useState("");
  useEffect(() => {
    let live = true;
    const resolve = async () => {
      try {
        const slug =
          brand || (await api<{ slug: string | null }>("storefront")).slug;
        if (!live) return;
        setActive(slug || undefined);
        report(
          slug ? "" : "Open the link from your store to browse its catalog.",
        );
      } catch {
        if (live)
          report("Catalog unavailable. Check that the updated API is running.");
      }
    };
    const changed = (e: StorageEvent) => {
      if (e.key === "catalogUpdated") {
        resolve();
        update((n) => n + 1);
      }
    };
    resolve();
    window.addEventListener("storage", changed);
    window.addEventListener("focus", resolve);
    return () => {
      live = false;
      window.removeEventListener("storage", changed);
      window.removeEventListener("focus", resolve);
    };
  }, [brand]);
  if (!active || error)
    return (
      <main className="design p-8">
        {error || "Loading collection..."}{" "}
        {error && (
          <button className="underline" onClick={() => location.reload()}>
            Retry
          </button>
        )}
      </main>
    );
  if (["generation", "result"].includes(screen))
    return (
      <main className="design p-8">
        AI generation is offline.{" "}
        <a href={"/studio/" + active} className="underline">
          View products
        </a>
      </main>
    );
  if (
    ["collections", "product", "stylist", "wardrobe", "compare"].includes(
      screen,
    )
  )
    return (
      <Storefront
        key={active + screen + revision + handle}
        slug={active}
        handle={handle}
        studio={screen === "product"}
        embedded={false}
        mode={screen}
      />
    );
  const Screen = (small && mobile[screen]) || screens[screen];
  return (
    <StoreContext.Provider value={{ brand: active, handle }}>
      <BrandScope.Provider value={active}>
        <Screen key={active + revision} />
        <StoreInfo brand={active} />
      </BrandScope.Provider>
    </StoreContext.Provider>
  );
}

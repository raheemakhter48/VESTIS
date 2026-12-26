"use client";
import Link from "next/link";
import { Portrait } from "../portrait";
import { Picture } from "../storefront";
import { useCatalog, ProductStrip, Variants } from "../catalog";
import { useScreen } from "../use-screen";
import connect from "./studio.events";
import { VestisLogo } from "../vestis-logo";
export default function Studio() {
  const catalog = useCatalog();
  useScreen(
    connect,
    "studio",
    catalog.ready && (!catalog.brand || !!catalog.current),
  );
  if (!catalog.ready)
    return <main className="design p-8">Loading collection...</main>;
  if (catalog.brand && !catalog.current)
    return (
      <main className="design p-8">
        No available styles.{" "}
        <a className="underline" href={"/collections/" + catalog.brand}>
          View collection
        </a>
      </main>
    );
  return (
    <div className="design studio bg-surface text-on-surface antialiased min-h-screen flex flex-col">
      <header className="bg-surface dark:bg-inverse-surface docked full-width top-0 border-b border-outline-variant dark:border-outline sticky z-40">
        <nav className="flex justify-between items-center w-full max-w-7xl mx-auto px-8 py-4">
          <Link
            className="font-headline-md text-headline-md text-on-surface dark:text-inverse-on-surface tracking-tight"
            href={"/home/" + catalog.brand}
          >
            <VestisLogo size="md" />
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link
              className="text-on-surface-variant dark:text-inverse-on-surface font-label-md text-label-md hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href={"/home/" + catalog.brand}
            >
              Discover
            </Link>
            <Link
              className="text-primary dark:text-inverse-primary border-b border-primary dark:border-inverse-primary pb-1 font-label-md text-label-md hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href={catalog.brand ? "/studio/" + catalog.brand : "/studio"}
            >
              Virtual Try-On
            </Link>
            <Link
              className="text-on-surface-variant dark:text-inverse-on-surface font-label-md text-label-md hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href={
                catalog.brand ? "/collections/" + catalog.brand : "/collections"
              }
            >
              Collections
            </Link>
            <Link
              className="text-on-surface-variant dark:text-inverse-on-surface font-label-md text-label-md hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href={"/wardrobe/" + catalog.brand}
            >
              My Wardrobe
            </Link>
            <a
              className="text-on-surface-variant dark:text-inverse-on-surface font-label-md text-label-md hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href="#"
            >
              Profile
            </a>
          </div>
          <button
            aria-label="Open menu"
            className="md:hidden text-on-surface p-1"
            id="mobile-menu-btn"
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
        </nav>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-6 md:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <section className="lg:col-span-7 flex flex-col gap-4">
            <div
              className="relative w-full aspect-[3/4] md:aspect-[4/5] bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden select-none"
              id="tryon-viewport"
            >
              <div
                className="relative w-full h-full transition-transform duration-300 ease-out origin-center"
                id="zoom-container"
              >
                <Portrait brand={catalog.brand} />
                <Picture
                  p={catalog.current!}
                  src={
                    catalog.current?.options?.[catalog.variant]?.image ||
                    catalog.current?.image
                  }
                />
              </div>

              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 bg-surface-container-lowest/95 backdrop-blur-sm border border-outline-variant rounded-full px-3 py-1.5">
                <button
                  aria-label="Zoom Out"
                  className="p-1.5 text-on-surface-variant hover:text-primary transition-colors"
                  id="zoom-out-btn"
                  title="Zoom Out"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    zoom_out
                  </span>
                </button>
                <span
                  className="font-label-sm text-label-sm text-on-surface-variant px-1 min-w-[40px] text-center"
                  id="zoom-level-label"
                >
                  100%
                </span>
                <button
                  aria-label="Zoom In"
                  className="p-1.5 text-on-surface-variant hover:text-primary transition-colors"
                  id="zoom-in-btn"
                  title="Zoom In"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    zoom_in
                  </span>
                </button>
                <span className="w-px h-4 bg-outline-variant mx-1"></span>
                <button
                  aria-label="Fullscreen Preview"
                  className="p-1.5 text-on-surface-variant hover:text-primary transition-colors"
                  id="fullscreen-btn"
                  title="Fullscreen Preview"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    fullscreen
                  </span>
                </button>
                <span className="w-px h-4 bg-outline-variant mx-1"></span>
                <button
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-on-surface hover:bg-surface-container-low transition-colors font-label-md text-label-md"
                  id="change-photo-btn"
                  data-photo-target={catalog.productLink.replace(
                    "/product/",
                    "/upload/",
                  )}
                  type="button"
                >
                  <span className="material-symbols-outlined text-[16px]">
                    photo_camera
                  </span>
                  <span>Change Photo</span>
                </button>
              </div>
            </div>
          </section>

          <aside className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-lg p-6 md:p-8 flex flex-col gap-6">
            <div className="flex flex-col gap-2 border-b border-outline-variant pb-5">
              <div className="flex items-center justify-between">
                <span
                  className="font-label-md text-label-md text-secondary"
                  id="garment-retailer"
                >
                  {catalog.current?.brand ?? "VESTIS"}
                </span>
                <span className="inline-flex items-center gap-1.5 font-label-sm text-label-sm text-on-surface-variant">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                  {catalog.brand ? "Preview" : "AI Fit Ready"}
                </span>
              </div>
              <h1
                className="font-headline-md text-headline-md text-on-surface"
                id="garment-title"
              >
                {catalog.current?.name}
              </h1>
              <p
                className="font-body-lg text-body-lg text-on-surface mt-1"
                id="garment-price"
              >
                {catalog.price}
              </p>
            </div>

            <div className="flex flex-col gap-3 border-b border-outline-variant pb-5">
              <div className="flex justify-between items-center">
                <span className="font-label-md text-label-md text-on-surface-variant">
                  Category
                </span>
                <span
                  className="font-body-md text-body-md text-on-surface"
                  id="garment-fabric"
                >
                  {catalog.current?.category}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-label-md text-label-md text-on-surface-variant">
                  Color
                </span>
                <div className="flex items-center gap-2">
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-outline-variant bg-surface"
                    id="garment-color-swatch"
                    style={{
                      backgroundColor:
                        catalog.current?.options?.[
                          catalog.variant
                        ]?.color?.replace(/ /g, "") || catalog.current?.color,
                    }}
                  ></span>
                  <span
                    className="font-body-md text-body-md text-on-surface"
                    id="garment-color"
                  >
                    {catalog.current?.options?.[catalog.variant]?.color ||
                      catalog.current?.color}
                  </span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-label-md text-label-md text-on-surface-variant">
                  Collections
                </span>
                <span className="font-body-md text-body-md text-on-surface">
                  {catalog.current?.collections?.join(" / ") ||
                    catalog.current?.category}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <div className="flex justify-between items-center">
                <span className="font-label-md text-label-md text-on-surface-variant">
                  Select Fit
                </span>
                <span className="font-body-sm text-body-sm text-secondary">
                  {catalog.current ? catalog.variant : "Recommended: M"}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                <Variants catalog={catalog} />
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-2">
              <button
                className="w-full bg-primary text-on-primary py-3.5 px-6 rounded-lg font-label-md text-label-md hover:bg-primary-container transition-colors duration-300 flex items-center justify-center gap-2"
                id="try-on-btn"
                disabled={!!catalog.brand}
                title={catalog.brand ? "AI generation is offline" : undefined}
                type="button"
              >
                <span className="material-symbols-outlined text-[18px]">
                  auto_awesome
                </span>
                <span>{catalog.brand ? "AI offline" : "Try On"}</span>
              </button>
              <div className="grid grid-cols-2 gap-3">
                <button
                  className="py-3 px-4 border border-outline-variant rounded-lg font-label-md text-label-md text-on-surface hover:border-primary transition-colors flex items-center justify-center gap-2"
                  id="save-look-btn"
                  aria-pressed={catalog.isSaved}
                  onClick={catalog.toggle}
                  type="button"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    bookmark
                  </span>
                  <span>{catalog.isSaved ? "Saved" : "Save Look"}</span>
                </button>
                <button
                  className="py-3 px-4 border border-outline-variant rounded-lg font-label-md text-label-md text-on-surface hover:border-primary transition-colors flex items-center justify-center gap-2"
                  id="compare-looks-btn"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    compare
                  </span>
                  <span>Compare Looks</span>
                </button>
              </div>
              <a
                className="mt-1 inline-flex items-center justify-center gap-1.5 py-2 font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
                href={catalog.current ? catalog.productLink : "/product"}
              >
                <span>View Original Product</span>
                <span className="material-symbols-outlined text-[16px]">
                  arrow_outward
                </span>
              </a>
            </div>
          </aside>
        </div>

        <section className="mt-10 pt-8 border-t border-outline-variant">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                Change Outfit
              </h2>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                {catalog.current?.category}
              </span>
            </div>
            <button
              className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-outline-variant rounded-lg font-label-md text-label-md text-on-surface hover:border-primary transition-colors"
              id="discovery-drawer-toggle"
              type="button"
            >
              <span className="material-symbols-outlined text-[16px]">
                tune
              </span>
              <span>Product Discovery</span>
              <span
                className="material-symbols-outlined text-[16px] transition-transform duration-300"
                id="drawer-chevron"
              >
                expand_more
              </span>
            </button>
          </div>

          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
            <ProductStrip catalog={catalog} />
          </div>

          <div
            className="hidden mt-6 bg-surface-container-lowest border border-outline-variant rounded-lg p-6"
            id="discovery-drawer"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Discover More Silhouettes
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  Browse products by category.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link href={"/collections/" + catalog.brand}>
                  View collections
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-surface dark:bg-inverse-surface docked full-width bottom border-t border-outline-variant dark:border-outline mt-12">
        <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-7xl mx-auto px-8 py-8 gap-4">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface">
              <VestisLogo size="sm" />
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant dark:text-inverse-on-surface">
              © 2025 VESTIS. All rights reserved.
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a
              className="text-on-surface-variant dark:text-inverse-on-surface font-label-sm text-label-sm uppercase hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href="#"
            >
              About
            </a>
            <a
              className="text-on-surface-variant dark:text-inverse-on-surface font-label-sm text-label-sm uppercase hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href="#"
            >
              Privacy
            </a>
            <a
              className="text-on-surface-variant dark:text-inverse-on-surface font-label-sm text-label-sm uppercase hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href="#"
            >
              Terms
            </a>
            <a
              className="text-on-surface-variant dark:text-inverse-on-surface font-label-sm text-label-sm uppercase hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href="#"
            >
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

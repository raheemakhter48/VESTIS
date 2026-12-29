"use client";
import { AiLook } from "../ai-look";
import Link from "next/link";
import { Portrait } from "../portrait";
import { Picture } from "../storefront";
import { useCatalog, ProductStrip, Variants } from "../catalog";
import { useScreen } from "../use-screen";
import connect from "./studio-mobile.events";
import { VestisLogo } from "../vestis-logo";
export default function StudioMobile() {
  const catalog = useCatalog();
  useScreen(
    connect,
    "studio-mobile",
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
    <div className="design studio-mobile bg-surface text-on-surface antialiased selection:bg-secondary-fixed selection:text-on-secondary-fixed flex justify-center min-h-screen">
      <div className="w-full max-w-full bg-surface min-h-screen flex flex-col relative overflow-hidden">
        <header className="w-full bg-surface/95 backdrop-blur-sm px-4 py-3 flex items-center justify-between z-30 sticky top-0">
          <div className="flex items-center gap-2">
            <span className="font-headline-sm text-headline-sm text-on-surface font-bold tracking-tight">
              <VestisLogo size="sm" />
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-label-sm text-label-sm uppercase text-secondary tracking-widest bg-surface-container-low px-2.5 py-1 rounded-lg">
              Atelier Fit
            </span>
          </div>
        </header>

        <main className="flex-1 flex flex-col relative pb-[148px]">
          <section
            className="relative w-full h-[460px] bg-surface-container-lowest overflow-hidden select-none"
            id="comparison-container"
          >
            <Portrait brand={catalog.brand} />
            <Picture
              p={catalog.current!}
              src={
                catalog.current?.options?.[catalog.variant]?.image ||
                catalog.current?.image
              }
            />

            <div className="absolute bottom-4 right-4 flex items-center gap-2 z-20">
              <button
                aria-label="Change Photo"
                data-photo-target={catalog.productLink.replace(
                  "/product/",
                  "/upload/",
                )}
                className="h-9 px-3 rounded-lg bg-surface-container-lowest/95 backdrop-blur-sm border border-outline-variant/60 text-on-surface flex items-center gap-1.5 hover:border-primary transition-colors duration-300"
                type="button"
              >
                <span
                  className="material-symbols-outlined text-[16px]"
                  data-icon="photo_camera"
                >
                  photo_camera
                </span>
                <span className="font-label-sm text-label-sm uppercase">
                  Change Photo
                </span>
              </button>
              <button
                aria-label="Fullscreen"
                className="w-9 h-9 rounded-lg bg-surface-container-lowest/95 backdrop-blur-sm border border-outline-variant/60 text-on-surface flex items-center justify-center hover:border-primary transition-colors duration-300"
                type="button"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  data-icon="fullscreen"
                >
                  fullscreen
                </span>
              </button>
            </div>
          </section>

          <section className="w-full bg-surface pt-4 pb-3 px-4">
            <div className="flex items-center justify-between mb-2.5">
              <span className="font-label-md text-label-md uppercase text-on-surface-variant">
                Select Garment
              </span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                {catalog.total} Looks
              </span>
            </div>
            <div
              className="flex gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-1"
              id="outfit-carousel"
            >
              <ProductStrip catalog={catalog} />
            </div>
          </section>

          <section className="w-full px-4 mt-1">
            <div
              className="bg-surface-container-lowest border border-outline-variant/60 rounded-xl p-4 transition-all duration-300"
              id="product-sheet"
            >
              <button
                aria-expanded="false"
                className="w-full flex flex-col items-center pb-3 focus:outline-none"
                id="sheet-toggle"
                type="button"
              >
                <span className="w-9 h-1 rounded-full bg-outline-variant/80 mb-2"></span>
                <div className="w-full flex items-baseline justify-between">
                  <div className="text-left">
                    <span
                      className="font-label-sm text-label-sm uppercase text-secondary block"
                      id="detail-brand"
                    >
                      {catalog.current?.brand ?? "VESTIS"}
                    </span>
                    <h2
                      className="font-headline-sm text-headline-sm text-on-surface mt-0.5"
                      id="detail-title"
                    >
                      {catalog.current?.name}
                    </h2>
                  </div>
                  <span
                    className="font-body-lg text-body-lg font-medium text-on-surface"
                    id="detail-price"
                  >
                    {catalog.price}
                  </span>
                </div>
              </button>

              <div className="pt-2 border-t border-outline-variant/40 flex items-center justify-between text-on-surface-variant">
                <span className="font-body-sm text-body-sm" id="detail-fabric">
                  {catalog.current?.category}
                </span>
                <span className="font-label-sm text-label-sm uppercase text-on-surface flex items-center gap-1">
                  Details
                  <span
                    className="material-symbols-outlined text-[14px]"
                    data-icon="expand_more"
                    id="sheet-chevron"
                  >
                    expand_more
                  </span>
                </span>
              </div>

              <div
                className="hidden pt-3 mt-3 border-t border-outline-variant/40 space-y-2"
                id="sheet-extra"
              >
                {catalog.current && <Variants catalog={catalog} />}
                <p>{catalog.current?.description}</p>
                <Link href={catalog.productLink}>View original product</Link>
              </div>
            </div>
          </section>
        </main>

        <div className="fixed bottom-0 w-full max-w-full z-40 bg-surface/95 backdrop-blur-md shadow-[0_-8px_24px_rgba(17,17,17,0.04)]">
          <div className="px-4 pt-3 pb-2 grid grid-cols-2 gap-2"><AiLook product={catalog.current!} brand={catalog.brand!} variant={catalog.variant} />
            <button
              className="w-full h-12 bg-primary text-on-primary rounded-lg font-label-md text-label-md uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-primary-container transition-colors duration-300"
              id="save-look-btn"
              aria-pressed={catalog.isSaved}
              onClick={catalog.toggle}

              type="button"
            >
              <span
                className="material-symbols-outlined text-[18px]"
                data-icon="checkroom"
              >
                checkroom
              </span>
              <span id="try-on-label">
                {catalog.isSaved ? "Saved" : "Save Look"}
              </span>
            </button>
          </div>

          <nav
            aria-label="Primary Navigation"
            className="w-full px-3 pt-1 pb-3 flex items-center justify-between"
          >
            <a
              className="flex flex-col items-center gap-0.5 px-2 py-1 text-on-surface-variant dark:text-inverse-on-surface font-label-md text-label-md hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href="#"
            >
              <span
                className="material-symbols-outlined text-[20px]"
                data-icon="explore"
              >
                explore
              </span>
              <span className="text-[10px] tracking-normal">Discover</span>
            </a>
            <a
              className="flex flex-col items-center gap-0.5 px-2 py-1 text-primary dark:text-inverse-primary border-b border-primary dark:border-inverse-primary pb-1 font-label-md text-label-md"
              href="#"
            >
              <span
                className="material-symbols-outlined text-[20px]"
                data-icon="styler"
                data-weight="fill"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                styler
              </span>
              <span className="text-[10px] tracking-normal">
                Virtual Try-On
              </span>
            </a>
            <a
              className="flex flex-col items-center gap-0.5 px-2 py-1 text-on-surface-variant dark:text-inverse-on-surface font-label-md text-label-md hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href={
                catalog.brand ? "/collections/" + catalog.brand : "/collections"
              }
            >
              <span
                className="material-symbols-outlined text-[20px]"
                data-icon="grid_view"
              >
                grid_view
              </span>
              <span className="text-[10px] tracking-normal">Collections</span>
            </a>
            <a
              className="flex flex-col items-center gap-0.5 px-2 py-1 text-on-surface-variant dark:text-inverse-on-surface font-label-md text-label-md hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href="#"
            >
              <span
                className="material-symbols-outlined text-[20px]"
                data-icon="checkroom"
              >
                checkroom
              </span>
              <span className="text-[10px] tracking-normal">My Wardrobe</span>
            </a>
            <a
              className="flex flex-col items-center gap-0.5 px-2 py-1 text-on-surface-variant dark:text-inverse-on-surface font-label-md text-label-md hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href="#"
            >
              <span
                className="material-symbols-outlined text-[20px]"
                data-icon="person"
              >
                person
              </span>
              <span className="text-[10px] tracking-normal">Profile</span>
            </a>
          </nav>
        </div>
      </div>
    </div>
  );
}

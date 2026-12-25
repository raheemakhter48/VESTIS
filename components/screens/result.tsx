"use client";
import Link from "next/link";
import { useScreen } from "../use-screen";
import connect from "./result.events";
import { VestisLogo } from "../vestis-logo";
export default function Result() {
  useScreen(connect, "result");
  return (
    <div className="design result bg-surface text-on-surface antialiased min-h-screen flex flex-col">
      <header className="bg-surface dark:bg-inverse-surface sticky top-0 z-40 w-full border-b border-outline-variant dark:border-outline">
        <div className="flex justify-between items-center w-full max-w-7xl mx-auto px-8 py-4">
          <Link
            className="font-headline-md text-headline-md text-on-surface dark:text-inverse-on-surface tracking-tight"
            href="/"
          >
            <VestisLogo size="md" />
          </Link>
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-8"
          >
            <Link
              className="text-on-surface-variant dark:text-inverse-on-surface font-label-md text-label-md hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href="/"
            >
              Discover
            </Link>
            <Link
              aria-current="page"
              className="text-primary dark:text-inverse-primary border-b border-primary dark:border-inverse-primary pb-1 font-label-md text-label-md hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href="/studio"
            >
              Virtual Try-On
            </Link>
            <Link
              className="text-on-surface-variant dark:text-inverse-on-surface font-label-md text-label-md hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href="/collections"
            >
              Collections
            </Link>
            <Link
              className="text-on-surface-variant dark:text-inverse-on-surface font-label-md text-label-md hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href="/wardrobe"
            >
              My Wardrobe
            </Link>
            <a
              className="text-on-surface-variant dark:text-inverse-on-surface font-label-md text-label-md hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href="#"
            >
              Profile
            </a>
          </nav>
          <button
            aria-label="Open menu"
            className="md:hidden text-on-surface p-1"
            type="button"
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-8 lg:py-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-outline-variant">
          <div className="flex items-center gap-3">
            <Link
              className="inline-flex items-center gap-1.5 text-on-surface-variant hover:text-primary transition-colors duration-300 font-label-md text-label-md"
              href="/studio"
            >
              <span className="material-symbols-outlined text-[18px]">
                arrow_back
              </span>
              <span>Studio</span>
            </Link>
            <span className="text-outline-variant">/</span>
            <span className="font-label-md text-label-md text-on-surface">
              Generated Look
            </span>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-surface-container-lowest border border-outline-variant rounded-lg">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              AI-generated visualization for styling preview; actual physical
              fit may vary.
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <section
            aria-label="Virtual Try-On Preview"
            className="lg:col-span-7 flex flex-col gap-4"
          >
            <div
              className="relative bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden aspect-[3/4] w-full select-none"
              id="compare-container"
            >
              <img
                className="absolute inset-0 w-full h-full object-cover object-top"
                id="after-image"
                src="/stitch/192d4bf7c93c3c8a31c980f6.jpg"
                alt="Full-body editorial fashion portrait of a woman standing in a serene, sunlit minimalist atelier with warm ivory plaster walls. She is wearing an architectural tailored silk-cashmere draped trench coat in deep charcoal and warm taupe over minimal ivory trousers. Soft natural daylight highlights the fluid drape and fine texture of the fabric, matching a luxury editorial minimalism aesthetic."
              />

              <div
                className="absolute inset-0 overflow-hidden"
                id="before-wrapper"
                style={{ width: "50%" }}
              >
                <img
                  className="absolute inset-0 w-full h-full object-cover object-top max-w-none"
                  id="before-image"
                  src="/stitch/75fbb56c5ee85a7cab09905e.jpg"
                  alt="Full-body studio reference photograph of the same woman standing in the identical relaxed posture against a clean warm ivory minimalist backdrop. She is wearing simple fitted neutral base layers, a plain cream knit top and tailored trousers, under soft diffused daylight. The framing, lighting, and editorial minimalism match the virtual try-on studio."
                />
              </div>

              <div
                className="absolute top-0 bottom-0 w-px bg-surface-container-lowest cursor-ew-resize z-20"
                id="slider-handle"
                style={{ left: "50%" }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-surface-container-lowest border border-outline-variant flex items-center justify-center text-on-surface">
                  <span className="material-symbols-outlined text-[18px]">
                    compare_arrows
                  </span>
                </div>
              </div>

              <div className="absolute top-4 left-4 z-10 px-2.5 py-1 bg-surface-container-lowest/90 backdrop-blur-sm border border-outline-variant rounded font-label-sm text-label-sm text-on-surface">
                Original
              </div>
              <div className="absolute top-4 right-4 z-10 px-2.5 py-1 bg-primary/90 backdrop-blur-sm rounded font-label-sm text-label-sm text-on-primary">
                Generated Look
              </div>

              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 p-1 bg-surface-container-lowest/95 backdrop-blur-sm border border-outline-variant rounded-lg">
                <button
                  className="compare-mode-btn px-3 py-1.5 rounded font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
                  data-mode="before"
                  type="button"
                >
                  Before
                </button>
                <button
                  className="compare-mode-btn px-3 py-1.5 rounded font-label-md text-label-md bg-primary text-on-primary transition-colors"
                  data-mode="split"
                  type="button"
                >
                  Split
                </button>
                <button
                  className="compare-mode-btn px-3 py-1.5 rounded font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
                  data-mode="after"
                  type="button"
                >
                  After
                </button>
              </div>
            </div>
          </section>

          <aside className="lg:col-span-5 flex flex-col gap-8">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 md:p-8 flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-label-md text-label-md text-secondary">
                    VESTIS
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    In Stock
                  </span>
                </div>
                <h1 className="font-headline-md text-headline-md text-on-surface">
                  Silk-Cashmere Draped Trench Coat
                </h1>
                <p className="font-headline-sm text-headline-sm text-on-surface mt-1">
                  $1,280
                </p>
              </div>

              <div className="border-t border-outline-variant pt-5 flex flex-col gap-3">
                <div className="flex justify-between items-baseline py-1 border-b border-outline-variant/60">
                  <span className="font-label-md text-label-md text-on-surface-variant">
                    Fabric
                  </span>
                  <span className="font-body-md text-body-md text-on-surface text-right">
                    85% Mulberry Silk, 15% Cashmere
                  </span>
                </div>
                <div className="flex justify-between items-baseline py-1 border-b border-outline-variant/60">
                  <span className="font-label-md text-label-md text-on-surface-variant">
                    Colorway
                  </span>
                  <span className="font-body-md text-body-md text-on-surface text-right">
                    Warm Charcoal / Taupe
                  </span>
                </div>
                <div className="flex justify-between items-baseline py-1">
                  <span className="font-label-md text-label-md text-on-surface-variant">
                    Previewed Size
                  </span>
                  <span className="font-body-md text-body-md text-on-surface text-right">
                    M (Tailored Drape)
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-2">
                <button
                  className="w-full py-3.5 px-6 bg-primary text-on-primary rounded-lg font-label-md text-label-md flex items-center justify-center gap-2 hover:bg-primary-container transition-colors duration-300"
                  id="save-wardrobe-btn"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    bookmark
                  </span>
                  <span>Save to Wardrobe</span>
                </button>
                <a
                  className="w-full py-3.5 px-6 bg-transparent border border-outline-variant text-on-surface rounded-lg font-label-md text-label-md flex items-center justify-center gap-2 hover:border-primary transition-colors duration-300"
                  href="#"
                >
                  <span>Visit Retailer</span>
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_outward
                  </span>
                </a>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-outline-variant">
                <button
                  className="py-2.5 px-2 bg-surface-container-low hover:bg-surface-container text-on-surface rounded-lg font-body-sm text-body-sm flex flex-col items-center justify-center gap-1 transition-colors duration-300"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    download
                  </span>
                  <span>Download Preview</span>
                </button>
                <button
                  className="py-2.5 px-2 bg-surface-container-low hover:bg-surface-container text-on-surface rounded-lg font-body-sm text-body-sm flex flex-col items-center justify-center gap-1 transition-colors duration-300"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    styler
                  </span>
                  <span>Try Another Outfit</span>
                </button>
                <button
                  className="py-2.5 px-2 bg-surface-container-low hover:bg-surface-container text-on-surface rounded-lg font-body-sm text-body-sm flex flex-col items-center justify-center gap-1 transition-colors duration-300"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    view_column
                  </span>
                  <span>Compare Look</span>
                </button>
              </div>
            </div>

            <div className="flex justify-center">
              <button
                className="inline-flex items-center gap-1.5 text-on-surface-variant hover:text-on-surface transition-colors duration-300 font-body-sm text-body-sm underline underline-offset-4 decoration-outline-variant"
                type="button"
              >
                <span className="material-symbols-outlined text-[16px]">
                  flag
                </span>
                <span>Report Inaccurate Result</span>
              </button>
            </div>
          </aside>
        </div>
      </main>

      <footer className="bg-surface dark:bg-inverse-surface w-full border-t border-outline-variant dark:border-outline mt-16">
        <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-7xl mx-auto px-8 py-8 gap-4">
          <div className="flex items-center gap-4">
            <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface">
              <VestisLogo size="sm" />
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant dark:text-inverse-on-surface">
              © 2025 VESTIS. All rights reserved.
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a
              className="font-label-sm text-label-sm text-on-surface-variant dark:text-inverse-on-surface hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href="#"
            >
              About
            </a>
            <a
              className="font-label-sm text-label-sm text-on-surface-variant dark:text-inverse-on-surface hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href="#"
            >
              Privacy
            </a>
            <a
              className="font-label-sm text-label-sm text-on-surface-variant dark:text-inverse-on-surface hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href="#"
            >
              Terms
            </a>
            <a
              className="font-label-sm text-label-sm text-on-surface-variant dark:text-inverse-on-surface hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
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

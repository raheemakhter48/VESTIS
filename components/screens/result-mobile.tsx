"use client";
import Link from "next/link";
import { setLookMode, toggleSave } from "./result-mobile.actions";
import { useScreen } from "../use-screen";
import connect from "./result-mobile.events";
export default function ResultMobile() {
  useScreen(connect, "result-mobile");
  return (
    <div className="design result-mobile bg-surface text-on-surface antialiased flex justify-center min-h-screen">
      <div className="w-full max-w-full min-h-screen bg-surface flex flex-col relative overflow-hidden">
        <header className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-4 pt-4 pb-2 pointer-events-none">
          <button
            aria-label="Back to Studio"
            className="pointer-events-auto w-10 h-10 rounded-full bg-surface-container-lowest/90 backdrop-blur-md border border-outline-variant flex items-center justify-center text-on-surface hover:border-primary transition-colors duration-300"
            type="button"
          >
            <span className="material-symbols-outlined text-[20px]">
              arrow_back
            </span>
          </button>

          <div className="pointer-events-auto flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-md border border-outline-variant">
            <span
              className="material-symbols-outlined text-[14px] text-secondary"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              auto_awesome
            </span>
            <span className="font-label-sm text-label-sm text-on-surface uppercase tracking-widest">
              AI-generated visualization
            </span>
          </div>
          <button
            aria-label="Share Look"
            className="pointer-events-auto w-10 h-10 rounded-full bg-surface-container-lowest/90 backdrop-blur-md border border-outline-variant flex items-center justify-center text-on-surface hover:border-primary transition-colors duration-300"
            type="button"
          >
            <span className="material-symbols-outlined text-[20px]">
              ios_share
            </span>
          </button>
        </header>

        <main className="relative flex-1 w-full bg-surface flex flex-col">
          <div className="relative w-full flex-1 min-h-[480px] overflow-hidden bg-surface-container-low">
            <img
              className="absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-500 opacity-100"
              id="look-after"
              src="/stitch/df76c7624ce032f7c0b8443b.jpg"
              alt="A full-length editorial fashion photograph of a poised South Asian model wearing an ivory raw silk tailored kurta and matching wide-leg trousers from VESTIS. The model stands in a sunlit, minimalist architectural studio with warm ivory walls (#FAF9F6), soft natural shadows, and subtle champagne gold accents. High-fashion luxury aesthetic, crisp fabric drape, photorealistic lighting, serene and refined mood."
            />

            <img
              className="absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-500 opacity-0"
              id="look-before"
              src="/stitch/77964122ce0ca0b5f8e55869.jpg"
              alt="A full-length studio reference photograph of the same South Asian model in neutral minimalist loungewear—a fitted charcoal cotton tee and tailored black trousers—standing in a relaxed natural pose against a warm ivory (#FAF9F6) architectural backdrop. Soft diffused daylight, clean editorial minimalism, high-key studio lighting, matching the luxury fashion lookbook aesthetic."
            />

            <div className="absolute bottom-4 left-4 z-10 flex items-center p-1 rounded-full bg-surface-container-lowest/95 backdrop-blur-md border border-outline-variant">
              <button
                className="px-3.5 py-1.5 rounded-full font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant transition-colors duration-300"
                id="btn-before"
                onClick={(event) => setLookMode("before")}
                type="button"
              >
                Before
              </button>
              <button
                className="px-3.5 py-1.5 rounded-full font-label-sm text-label-sm uppercase tracking-wider bg-primary text-on-primary transition-colors duration-300"
                id="btn-after"
                onClick={(event) => setLookMode("after")}
                type="button"
              >
                After
              </button>
            </div>

            <button
              aria-label="Fit Details"
              className="absolute bottom-4 right-4 z-10 w-9 h-9 rounded-full bg-surface-container-lowest/95 backdrop-blur-md border border-outline-variant flex items-center justify-center text-on-surface hover:border-primary transition-colors duration-300"
              type="button"
            >
              <span className="material-symbols-outlined text-[18px]">
                straighten
              </span>
            </button>
          </div>

          <section className="relative z-20 bg-surface-container-lowest rounded-t-xl border-t border-outline-variant px-4 pt-2.5 pb-4">
            <div className="w-9 h-1 bg-outline-variant rounded-full mx-auto mb-3"></div>

            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <p className="font-label-md text-label-md text-secondary uppercase tracking-widest mb-0.5">
                  VESTIS
                </p>
                <h1 className="font-headline-sm text-headline-sm text-on-surface">
                  Ivory Raw Silk Kurta Set
                </h1>
              </div>
              <div className="text-right shrink-0 pt-1">
                <span className="font-body-lg text-body-lg text-on-surface font-medium">
                  $240
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                className="flex-1 h-11 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface flex items-center justify-center gap-1.5 hover:border-primary transition-colors duration-300"
                id="btn-save"
                onClick={(event) => toggleSave()}
                type="button"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  id="icon-save"
                >
                  bookmark_border
                </span>
                <span
                  className="font-label-md text-label-md uppercase"
                  id="text-save"
                >
                  Save to Wardrobe
                </span>
              </button>

              <button
                className="h-11 px-3.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface flex items-center justify-center gap-1.5 hover:border-primary transition-colors duration-300"
                type="button"
              >
                <span className="material-symbols-outlined text-[18px]">
                  compare_arrows
                </span>
                <span className="font-label-md text-label-md uppercase">
                  Compare
                </span>
              </button>
            </div>

            <a
              className="mt-2.5 w-full h-11 rounded-lg bg-primary text-on-primary flex items-center justify-center gap-2 hover:bg-primary-container transition-colors duration-300"
              href="#retailer"
            >
              <span className="font-label-md text-label-md uppercase tracking-widest">
                Visit Retailer
              </span>
              <span className="material-symbols-outlined text-[16px]">
                arrow_outward
              </span>
            </a>
          </section>
        </main>

        <nav
          aria-label="Primary Navigation"
          className="bg-surface-container-low px-2 py-2 flex items-center justify-around"
        >
          <Link
            className="flex flex-col items-center gap-1 py-1 px-2 text-on-surface-variant hover:text-primary transition-colors duration-300"
            href="/"
          >
            <span className="material-symbols-outlined text-[20px]">
              explore
            </span>
            <span className="font-label-sm text-label-sm">Discover</span>
          </Link>
          <a
            className="flex flex-col items-center gap-1 py-1 px-2 text-primary"
            href="#try-on"
          >
            <span
              className="material-symbols-outlined text-[20px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              checkroom
            </span>
            <span className="font-label-sm text-label-sm">Virtual Try-On</span>
          </a>
          <Link
            className="flex flex-col items-center gap-1 py-1 px-2 text-on-surface-variant hover:text-primary transition-colors duration-300"
            href="/collections"
          >
            <span className="material-symbols-outlined text-[20px]">
              grid_view
            </span>
            <span className="font-label-sm text-label-sm">Collections</span>
          </Link>
          <Link
            className="flex flex-col items-center gap-1 py-1 px-2 text-on-surface-variant hover:text-primary transition-colors duration-300"
            href="/wardrobe"
          >
            <span className="material-symbols-outlined text-[20px]">
              bookmark
            </span>
            <span className="font-label-sm text-label-sm">My Wardrobe</span>
          </Link>
          <a
            className="flex flex-col items-center gap-1 py-1 px-2 text-on-surface-variant hover:text-primary transition-colors duration-300"
            href="#profile"
          >
            <span className="material-symbols-outlined text-[20px]">
              person
            </span>
            <span className="font-label-sm text-label-sm">Profile</span>
          </a>
        </nav>
      </div>
    </div>
  );
}

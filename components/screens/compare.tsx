"use client";
import Link from "next/link";
import { useScreen } from "../use-screen";
import connect from "./compare.events";
import { VestisLogo } from "../vestis-logo";
export default function Compare() {
  useScreen(connect, "compare");
  return (
    <div className="design compare bg-surface text-on-surface antialiased min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 w-full bg-surface dark:bg-inverse-surface border-b border-outline-variant dark:border-outline">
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
      <main className="flex-1 w-full max-w-7xl mx-auto px-8 py-10 md:py-14">
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-outline-variant">
          <div>
            <p className="font-label-sm text-label-sm uppercase text-secondary mb-2">
              Editorial Lookbook Studio
            </p>
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Compare Looks
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant mt-2 max-w-xl">
              Side-by-side virtual try-on comparison rendered on your personal
              silhouette.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-3">
              <span className="font-label-md text-label-md uppercase text-on-surface-variant">
                Outfits
              </span>
              <div
                aria-label="Select number of outfits to compare"
                className="inline-flex border border-outline-variant rounded-lg bg-surface-container-lowest p-0.5"
                role="group"
              >
                <button
                  className="view-btn px-3 py-1.5 rounded font-label-md text-label-md text-on-surface-variant hover:text-on-surface transition-colors duration-300"
                  data-view-count="2"
                  type="button"
                >
                  2
                </button>
                <button
                  className="view-btn px-3 py-1.5 rounded font-label-md text-label-md bg-primary text-on-primary transition-colors duration-300"
                  data-view-count="3"
                  type="button"
                >
                  3
                </button>
                <button
                  className="view-btn px-3 py-1.5 rounded font-label-md text-label-md text-on-surface-variant hover:text-on-surface transition-colors duration-300"
                  data-view-count="4"
                  type="button"
                >
                  4
                </button>
              </div>
            </div>
            <div className="h-6 w-px bg-outline-variant hidden sm:block"></div>
            <button
              aria-pressed="false"
              className="inline-flex items-center gap-3 px-4 py-2 border border-outline-variant rounded-lg bg-surface-container-lowest hover:border-on-surface transition-colors duration-300"
              id="sync-zoom-toggle"
              type="button"
            >
              <span
                className="material-symbols-outlined text-[18px] text-on-surface-variant"
                id="sync-zoom-icon"
              >
                zoom_in
              </span>
              <span className="font-label-md text-label-md uppercase text-on-surface">
                Synchronized Zoom
              </span>
              <span
                className="w-8 h-4 rounded-full bg-surface-container-highest relative transition-colors duration-300"
                id="sync-zoom-pill"
              >
                <span
                  className="absolute top-0.5 left-0.5 w-3 h-3 rounded-full bg-on-surface-variant transition-transform duration-300"
                  id="sync-zoom-knob"
                ></span>
              </span>
            </button>
          </div>
        </section>
        <section
          className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10"
          id="comparison-grid"
        >
          <article className="compare-card bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-container-low">
              <img
                className="zoom-target w-full h-full object-cover transition-transform duration-500 ease-out origin-center"
                src="/stitch/3ec93056f97de259468243e7.jpg"
                alt="Full-body editorial fashion portrait of a South Asian woman standing in a softly lit warm ivory studio, wearing an ivory and champagne gold Pakistani embroidered organza pishwas with delicate zardozi and resham floral motifs, sheer dupatta draped over one shoulder. Minimalist luxury fashion photography, natural skin tones, soft diffused studio lighting, crisp fabric texture."
              />
              <button
                aria-label="Favorite Noor-e-Zari Organza Pishwas"
                className="fav-btn absolute top-4 right-4 w-9 h-9 rounded-full bg-surface-container-lowest/90 border border-outline-variant flex items-center justify-center text-on-surface hover:border-on-surface transition-colors duration-300"
                type="button"
              >
                <span className="material-symbols-outlined text-[18px]">
                  favorite
                </span>
              </button>
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              <div>
                <p className="font-label-sm text-label-sm uppercase text-secondary">
                  VESTIS
                </p>
                <h2 className="font-headline-sm text-headline-sm text-on-surface mt-1">
                  Noor-e-Zari Organza Pishwas
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                  PKR 48,500
                </p>
              </div>
              <div className="pt-4 border-t border-outline-variant flex items-center justify-between">
                <a
                  className="inline-flex items-center gap-1.5 font-label-md text-label-md uppercase text-on-surface hover:text-secondary transition-colors duration-300"
                  href="#"
                >
                  <span>Visit Retailer</span>
                  <span className="material-symbols-outlined text-[16px]">
                    arrow_outward
                  </span>
                </a>
              </div>
            </div>
          </article>
          <article className="compare-card bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-container-low">
              <img
                className="zoom-target w-full h-full object-cover transition-transform duration-500 ease-out origin-center"
                src="/stitch/882ce967f6d6b0ba0448a3df.jpg"
                alt="Full-body editorial fashion portrait of the same South Asian woman in a minimalist warm ivory studio, wearing a deep obsidian black raw silk Pakistani embroidered kurta and farshi gharara with intricate antique gold tilla and marori embroidery along the neckline and hem. High-fashion lookbook lighting, refined drapery, crisp architectural composition."
              />
              <button
                aria-label="Favorite Shab-e-Mehfil Raw Silk Ensemble"
                className="fav-btn absolute top-4 right-4 w-9 h-9 rounded-full bg-surface-container-lowest/90 border border-outline-variant flex items-center justify-center text-on-surface hover:border-on-surface transition-colors duration-300"
                type="button"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  favorite
                </span>
              </button>
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              <div>
                <p className="font-label-sm text-label-sm uppercase text-secondary">
                  Elan Atelier
                </p>
                <h2 className="font-headline-sm text-headline-sm text-on-surface mt-1">
                  Shab-e-Mehfil Raw Silk Ensemble
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                  PKR 64,000
                </p>
              </div>
              <div className="pt-4 border-t border-outline-variant flex items-center justify-between">
                <a
                  className="inline-flex items-center gap-1.5 font-label-md text-label-md uppercase text-on-surface hover:text-secondary transition-colors duration-300"
                  href="#"
                >
                  <span>Visit Retailer</span>
                  <span className="material-symbols-outlined text-[16px]">
                    arrow_outward
                  </span>
                </a>
              </div>
            </div>
          </article>
          <article className="compare-card bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-container-low">
              <img
                className="zoom-target w-full h-full object-cover transition-transform duration-500 ease-out origin-center"
                src="/stitch/04cb88eeecf68ad843a61d47.jpg"
                alt="Full-body editorial fashion portrait of the same South Asian woman in a warm ivory minimalist studio, wearing a sage-beige chanderi silk Pakistani embroidered long shirt with tonal pearl, sequin, and threadwork motifs paired with wide-leg trousers and an embroidered organza dupatta. Soft natural daylight, luxury fashion house aesthetic."
              />
              <button
                aria-label="Favorite Gulbahar Chanderi Kurta Set"
                className="fav-btn absolute top-4 right-4 w-9 h-9 rounded-full bg-surface-container-lowest/90 border border-outline-variant flex items-center justify-center text-on-surface hover:border-on-surface transition-colors duration-300"
                type="button"
              >
                <span className="material-symbols-outlined text-[18px]">
                  favorite
                </span>
              </button>
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              <div>
                <p className="font-label-sm text-label-sm uppercase text-secondary">
                  Sana Safinaz
                </p>
                <h2 className="font-headline-sm text-headline-sm text-on-surface mt-1">
                  Gulbahar Chanderi Kurta Set
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                  PKR 39,900
                </p>
              </div>
              <div className="pt-4 border-t border-outline-variant flex items-center justify-between">
                <a
                  className="inline-flex items-center gap-1.5 font-label-md text-label-md uppercase text-on-surface hover:text-secondary transition-colors duration-300"
                  href="#"
                >
                  <span>Visit Retailer</span>
                  <span className="material-symbols-outlined text-[16px]">
                    arrow_outward
                  </span>
                </a>
              </div>
            </div>
          </article>
          <article className="compare-card hidden bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex-col">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-container-low">
              <img
                className="zoom-target w-full h-full object-cover transition-transform duration-500 ease-out origin-center"
                src="/stitch/d78eb9f144a08d6c9a22159d.jpg"
                alt="Full-body editorial fashion portrait of the same South Asian woman in a warm ivory studio, wearing a muted rosewood velvet and tissue Pakistani embroidered angrakha with fine dabka and gota patti borders. Quiet luxury editorial lighting, warm neutral backdrop, crisp embroidery detail."
              />
              <button
                aria-label="Favorite Meher Tissue Angrakha"
                className="fav-btn absolute top-4 right-4 w-9 h-9 rounded-full bg-surface-container-lowest/90 border border-outline-variant flex items-center justify-center text-on-surface hover:border-on-surface transition-colors duration-300"
                type="button"
              >
                <span className="material-symbols-outlined text-[18px]">
                  favorite
                </span>
              </button>
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              <div>
                <p className="font-label-sm text-label-sm uppercase text-secondary">
                  Zara Shahjahan
                </p>
                <h2 className="font-headline-sm text-headline-sm text-on-surface mt-1">
                  Meher Tissue Angrakha
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                  PKR 55,000
                </p>
              </div>
              <div className="pt-4 border-t border-outline-variant flex items-center justify-between">
                <a
                  className="inline-flex items-center gap-1.5 font-label-md text-label-md uppercase text-on-surface hover:text-secondary transition-colors duration-300"
                  href="#"
                >
                  <span>Visit Retailer</span>
                  <span className="material-symbols-outlined text-[16px]">
                    arrow_outward
                  </span>
                </a>
              </div>
            </div>
          </article>
        </section>
      </main>
      <footer className="w-full bg-surface dark:bg-inverse-surface border-t border-outline-variant dark:border-outline mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-7xl mx-auto px-8 py-8 gap-4">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface">
              <VestisLogo size="sm" />
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              © 2025 VESTIS. All rights reserved.
            </span>
          </div>
          <nav
            aria-label="Footer Navigation"
            className="flex items-center gap-6"
          >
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
          </nav>
        </div>
      </footer>
    </div>
  );
}

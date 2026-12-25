"use client";
import Link from "next/link";
import { Hero, FrontCards, useFront } from "../live-catalog";
import { useScreen } from "../use-screen";
import connect from "./home-mobile.events";
import { VestisLogo } from "../vestis-logo";
export default function HomeMobile() {
  const front = useFront();
  useScreen(connect, "home-mobile");
  return (
    <div className="design home-mobile bg-surface text-on-surface antialiased selection:bg-secondary-container selection:text-on-secondary-fixed">
      <div className="max-w-full mx-auto min-h-screen bg-surface relative pb-24">
        <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm px-4 py-3.5 flex items-center justify-between">
          <Link
            className="font-headline-md text-headline-md text-on-surface tracking-tight font-medium"
            href={"/home/" + front.brand}
          >
            <VestisLogo size="md" />
          </Link>
          <button
            aria-label="Open menu"
            className="p-1.5 text-on-surface hover:text-secondary transition-colors duration-300"
            id="menu-toggle-btn"
            type="button"
          >
            <span className="material-symbols-outlined text-[24px]">menu</span>
          </button>
        </header>

        <nav
          className="hidden fixed inset-0 z-50 bg-surface flex-col justify-between px-6 py-8"
          id="mobile-drawer"
        >
          <div>
            <div className="flex items-center justify-between mb-10">
              <span className="font-headline-md text-headline-md text-on-surface tracking-tight">
                <VestisLogo size="md" />
              </span>
              <button
                aria-label="Close menu"
                className="p-1.5 text-on-surface"
                id="menu-close-btn"
                type="button"
              >
                <span className="material-symbols-outlined text-[24px]">
                  close
                </span>
              </button>
            </div>
            <ul className="space-y-6">
              <li>
                <Link
                  className="font-headline-lg-mobile text-headline-lg-mobile text-primary block"
                  href={"/home/" + front.brand}
                >
                  Discover
                </Link>
              </li>
              <li>
                <Link
                  className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface-variant hover:text-primary transition-colors block"
                  href={"/studio/" + front.brand}
                >
                  Virtual Try-On
                </Link>
              </li>
              <li>
                <Link
                  className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface-variant hover:text-primary transition-colors block"
                  href={"/collections/" + front.brand}
                >
                  Collections
                </Link>
              </li>
              <li>
                <Link
                  className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface-variant hover:text-primary transition-colors block"
                  href={"/wardrobe/" + front.brand}
                >
                  My Wardrobe
                </Link>
              </li>
              <li>
                <a
                  className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface-variant hover:text-primary transition-colors block"
                  href="#"
                >
                  Profile
                </a>
              </li>
            </ul>
          </div>
          <div className="pt-6 border-t border-outline-variant">
            <p className="font-label-sm text-label-sm uppercase text-on-surface-variant mb-2">
              Atelier Concierge
            </p>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Precision AI tailoring for South Asian couture &amp; modern
              silhouettes.
            </p>
          </div>
        </nav>
        <main className="px-4 space-y-10">
          <section className="pt-4 space-y-5">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-surface-container-low border border-outline-variant rounded-lg">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
              <span className="font-label-sm text-label-sm uppercase text-secondary">
                Atelier AI • Spring/Summer
              </span>
            </div>
            <h1 className="font-display-lg-mobile text-display-lg-mobile text-on-surface">
              Your Style. Your Fit. Your Reflection.
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Browse the collection and choose your next look.
            </p>
            <div className="flex flex-col gap-3 pt-1">
              <button
                className="w-full py-3.5 px-6 bg-primary text-on-primary font-label-md text-label-md uppercase rounded-lg tracking-widest hover:bg-primary-container transition-colors duration-300 flex items-center justify-center gap-2"
                type="button"
              >
                <span>Start Virtual Try-On</span>
                <span className="material-symbols-outlined text-[16px]">
                  arrow_forward
                </span>
              </button>
              <button
                className="w-full py-3.5 px-6 bg-transparent border border-outline-variant text-on-surface font-label-md text-label-md uppercase rounded-lg tracking-widest hover:border-primary transition-colors duration-300"
                type="button"
              >
                Explore Collections
              </button>
            </div>
          </section>

          <Hero front={front} />

          <section className="space-y-4">
            <div className="flex items-end justify-between">
              <div>
                <p className="font-label-sm text-label-sm uppercase text-secondary mb-1">
                  Curated Edits
                </p>
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  Featured Collections
                </h2>
              </div>
              <Link
                className="font-label-sm text-label-sm uppercase text-on-surface-variant hover:text-primary transition-colors"
                href={"/collections/" + front.brand}
              >
                View All
              </Link>
            </div>
            <div className="flex gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 px-4">
              <FrontCards front={front} groups />
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-end justify-between">
              <div>
                <p className="font-label-sm text-label-sm uppercase text-secondary mb-1">
                  From the catalog
                </p>
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  Featured Products
                </h2>
              </div>
              <a
                className="font-label-sm text-label-sm uppercase text-on-surface-variant hover:text-primary transition-colors"
                href={"/collections/" + front.brand}
              >
                Filter
              </a>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <FrontCards front={front} />
            </div>
          </section>

          <footer className="pt-8 pb-6 border-t border-outline-variant space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-headline-sm text-headline-sm text-on-surface">
                <VestisLogo size="sm" />
              </span>
              <div className="flex gap-4">
                <a
                  className="font-label-sm text-label-sm uppercase text-on-surface-variant hover:text-primary transition-colors"
                  href="#"
                >
                  About
                </a>
                <a
                  className="font-label-sm text-label-sm uppercase text-on-surface-variant hover:text-primary transition-colors"
                  href="#"
                >
                  Privacy
                </a>
                <a
                  className="font-label-sm text-label-sm uppercase text-on-surface-variant hover:text-primary transition-colors"
                  href="#"
                >
                  Terms
                </a>
                <a
                  className="font-label-sm text-label-sm uppercase text-on-surface-variant hover:text-primary transition-colors"
                  href="#"
                >
                  Contact
                </a>
              </div>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              © 2025 VESTIS. All rights reserved.
            </p>
          </footer>
        </main>

        <nav
          aria-label="Primary Navigation"
          className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-full z-40 bg-surface-container-lowest/95 backdrop-blur-md px-4 py-2.5 flex items-center justify-around shadow-[0_-4px_20px_rgba(17,17,17,0.03)]"
        >
          <a className="flex flex-col items-center gap-1 text-primary" href="#">
            <span
              className="material-symbols-outlined text-[22px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              explore
            </span>
            <span className="font-label-sm text-label-sm uppercase">
              Discover
            </span>
          </a>
          <Link
            className="flex flex-col items-center gap-1 text-on-surface-variant hover:text-primary transition-colors"
            href={"/studio/" + front.brand}
          >
            <span className="material-symbols-outlined text-[22px]">
              checkroom
            </span>
            <span className="font-label-sm text-label-sm uppercase">
              Try-On
            </span>
          </Link>
          <Link
            className="flex flex-col items-center gap-1 text-on-surface-variant hover:text-primary transition-colors"
            href={"/wardrobe/" + front.brand}
          >
            <span className="material-symbols-outlined text-[22px]">
              bookmark
            </span>
            <span className="font-label-sm text-label-sm uppercase">
              Wardrobe
            </span>
          </Link>
          <a
            className="flex flex-col items-center gap-1 text-on-surface-variant hover:text-primary transition-colors"
            href="#"
          >
            <span className="material-symbols-outlined text-[22px]">
              person
            </span>
            <span className="font-label-sm text-label-sm uppercase">
              Profile
            </span>
          </a>
        </nav>
      </div>
    </div>
  );
}

"use client";
import Link from "next/link";
import { Hero, FrontCards, useFront } from "../live-catalog";
import { useScreen } from "../use-screen";
import connect from "./home.events";
import { VestisLogo } from "../vestis-logo";
export default function Home() {
  const front = useFront();
  useScreen(connect, "home");
  return (
    <div className="design home bg-surface text-on-surface antialiased selection:bg-secondary-container selection:text-on-secondary-fixed">
      <header className="sticky top-0 z-50 w-full bg-surface dark:bg-inverse-surface border-b border-outline-variant dark:border-outline">
        <div className="flex justify-between items-center w-full max-w-7xl mx-auto px-8 py-4">
          <Link
            className="font-headline-md text-headline-md text-on-surface dark:text-inverse-on-surface tracking-tight"
            href={"/home/" + front.brand}
          >
            <VestisLogo size="md" />
          </Link>
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-8"
          >
            <Link
              className="text-primary dark:text-inverse-primary border-b border-primary dark:border-inverse-primary pb-1 font-label-md text-label-md uppercase tracking-widest hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href={"/home/" + front.brand}
            >
              Discover
            </Link>
            <Link
              className="text-on-surface-variant dark:text-inverse-on-surface font-label-md text-label-md uppercase tracking-widest hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href={"/studio/" + front.brand}
            >
              Virtual Try-On
            </Link>
            <Link
              className="text-on-surface-variant dark:text-inverse-on-surface font-label-md text-label-md uppercase tracking-widest hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href={"/collections/" + front.brand}
            >
              Collections
            </Link>
            <Link
              className="text-on-surface-variant dark:text-inverse-on-surface font-label-md text-label-md uppercase tracking-widest hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href={"/wardrobe/" + front.brand}
            >
              My Wardrobe
            </Link>
            <a
              className="text-on-surface-variant dark:text-inverse-on-surface font-label-md text-label-md uppercase tracking-widest hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href="#profile"
            >
              Profile
            </a>
          </nav>
          <button
            aria-label="Toggle Menu"
            className="md:hidden text-on-surface p-1"
            id="mobile-menu-btn"
            type="button"
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>

        <div
          className="hidden md:hidden bg-surface border-t border-outline-variant px-8 py-6 space-y-4"
          id="mobile-menu"
        >
          <Link
            className="block text-primary font-label-md text-label-md uppercase tracking-widest"
            href={"/home/" + front.brand}
          >
            Discover
          </Link>
          <Link
            className="block text-on-surface-variant font-label-md text-label-md uppercase tracking-widest"
            href={"/studio/" + front.brand}
          >
            Virtual Try-On
          </Link>
          <Link
            className="block text-on-surface-variant font-label-md text-label-md uppercase tracking-widest"
            href={"/collections/" + front.brand}
          >
            Collections
          </Link>
          <Link
            className="block text-on-surface-variant font-label-md text-label-md uppercase tracking-widest"
            href={"/wardrobe/" + front.brand}
          >
            My Wardrobe
          </Link>
          <a
            className="block text-on-surface-variant font-label-md text-label-md uppercase tracking-widest"
            href="#profile"
          >
            Profile
          </a>
        </div>
      </header>
      <main>
        <section className="max-w-7xl mx-auto px-4 md:px-8 pt-10 pb-16 md:pt-16 md:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-6 animate-editorial">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container-lowest border border-outline-variant rounded-lg">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                <span className="font-label-sm text-label-sm uppercase text-secondary tracking-widest">
                  Atelier AI Studio
                </span>
              </div>
              <h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-on-surface">
                Your Style. Your Fit. Your Reflection.
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md">
                Discover how your favorite outfits could look on you with
                AI-powered virtual try-on.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Link
                  className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-8 py-3.5 rounded-lg font-label-md text-label-md uppercase tracking-widest hover:bg-primary-container transition-colors duration-300"
                  href="/upload"
                >
                  <span>Start Virtual Try-On</span>
                  <span className="material-symbols-outlined text-[16px]">
                    arrow_forward
                  </span>
                </Link>
                <Link
                  className="inline-flex items-center justify-center bg-transparent border border-outline-variant text-on-surface px-8 py-3.5 rounded-lg font-label-md text-label-md uppercase tracking-widest hover:border-primary transition-colors duration-300"
                  href={"/collections/" + front.brand}
                >
                  Explore Collections
                </Link>
              </div>
              <div className="pt-6 border-t border-outline-variant flex gap-8">
                {front.data && (
                  <>
                    <span>
                      {front.data.total.toLocaleString("en-US")} products
                    </span>
                    <span>{front.data.categories?.length} categories</span>
                  </>
                )}
              </div>
            </div>

            <div
              className="lg:col-span-7 animate-editorial"
              id="virtual-try-on"
            >
              <Hero front={front} />
            </div>
          </div>
        </section>

        <section
          className="border-t border-outline-variant bg-surface-container-low py-16 md:py-24"
          id="collections"
        >
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                <span className="font-label-sm text-label-sm uppercase text-secondary tracking-widest">
                  Browse by category
                </span>
                <h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface mt-2">
                  Featured Collections
                </h2>
              </div>
              <Link
                className="font-label-md text-label-md uppercase text-on-surface border-b border-primary pb-1 self-start md:self-auto hover:text-secondary hover:border-secondary transition-colors duration-300"
                href={"/collections/" + front.brand}
              >
                View all categories
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <FrontCards front={front} groups />
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="font-label-sm text-label-sm uppercase text-secondary tracking-widest">
                From the catalog
              </span>
              <h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface mt-2">
                Featured Products
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <FrontCards front={front} />
          </div>
        </section>

        <section className="border-t border-b border-outline-variant bg-surface-container-lowest py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="mb-12">
              <span className="font-label-sm text-label-sm uppercase text-secondary tracking-widest">
                The Process
              </span>
              <h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface mt-2">
                How Virtual Try-On Works
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-outline-variant border border-outline-variant rounded-lg">
              <div className="p-8 space-y-4">
                <span className="font-label-md text-label-md text-secondary">
                  01 / PORTRAIT
                </span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Upload Your Portrait
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Capture or upload a single full-length photo in natural
                  lighting. Our model maps your posture and proportions with
                  millimeter precision.
                </p>
              </div>
              <div className="p-8 space-y-4">
                <span className="font-label-md text-label-md text-secondary">
                  02 / SELECTION
                </span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Select Your Garment
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Browse curated Pakistani couture, luxury pret, and unstitched
                  collections. Choose your preferred size and drape style.
                </p>
              </div>
              <div className="p-8 space-y-4">
                <span className="font-label-md text-label-md text-secondary">
                  03 / REFLECTION
                </span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Instant AI Drape
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Preview realistic fabric physics, embroidery alignment, and
                  dupatta fall in seconds—before you place your order.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 md:px-8">
          <div className="bg-surface-container-low border border-outline-variant rounded-lg p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-secondary">
                <span className="material-symbols-outlined text-[20px]">
                  verified_user
                </span>
                <span className="font-label-sm text-label-sm uppercase tracking-widest">
                  Privacy &amp; Security Commitment
                </span>
              </div>
              <h2 className="font-headline-md text-headline-md text-on-surface">
                Your likeness belongs exclusively to you.
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Every portrait uploaded to VESTIS is encrypted in transit and at
                rest. We never use your personal photos to train public models,
                never share your data with third parties, and allow one-click
                permanent deletion at any time.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-4 lg:items-end justify-center">
              <div className="flex items-center gap-3 bg-surface-container-lowest border border-outline-variant px-5 py-3 rounded-lg w-full sm:w-auto lg:w-72">
                <span className="material-symbols-outlined text-secondary">
                  lock
                </span>
                <span className="font-body-sm text-body-sm text-on-surface">
                  End-to-End AES-256 Encryption
                </span>
              </div>
              <div className="flex items-center gap-3 bg-surface-container-lowest border border-outline-variant px-5 py-3 rounded-lg w-full sm:w-auto lg:w-72">
                <span className="material-symbols-outlined text-secondary">
                  delete_forever
                </span>
                <span className="font-body-sm text-body-sm text-on-surface">
                  Zero-Retention Auto Purge
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full bg-surface dark:bg-inverse-surface border-t border-outline-variant dark:border-outline">
        <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-7xl mx-auto px-8 py-8 gap-4">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface">
              <VestisLogo size="sm" />
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant dark:text-inverse-on-surface">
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

"use client";
import Link from "next/link";
import { useScreen } from "../use-screen";
import connect from "./stylist.events";
import { VestisLogo } from "../vestis-logo";
export default function Stylist() {
  useScreen(connect, "stylist");
  return (
    <div className="design stylist bg-surface text-on-surface antialiased selection:bg-secondary-container selection:text-on-secondary-fixed">
      <header className="bg-surface dark:bg-inverse-surface sticky top-0 z-40 w-full border-b border-outline-variant dark:border-outline">
        <nav className="flex justify-between items-center w-full max-w-7xl mx-auto px-8 py-4">
          <Link
            className="font-headline-md text-headline-md text-on-surface dark:text-inverse-on-surface tracking-tight"
            href="/"
          >
            <VestisLogo size="md" />
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link
              className="text-primary dark:text-inverse-primary border-b border-primary dark:border-inverse-primary pb-1 font-label-md text-label-md hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href="/"
            >
              Discover
            </Link>
            <Link
              className="text-on-surface-variant dark:text-inverse-on-surface font-label-md text-label-md hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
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
          </div>
          <button
            aria-label="Open menu"
            className="md:hidden text-on-surface p-1"
            type="button"
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
        </nav>
      </header>
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <section className="mb-12 md:mb-16 border-b border-outline-variant pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8">
              <p className="font-label-sm text-label-sm uppercase text-secondary tracking-widest mb-3">
                Atelier Intelligence
              </p>
              <h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-on-surface">
                AI Fashion Stylist
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="font-body-md text-body-md text-on-surface-variant">
                Tailored silhouettes and heritage textiles curated to your
                occasion, palette, and proportions. Select your preferences
                below to refine your private lookbook.
              </p>
            </div>
          </div>
        </section>

        <section
          aria-label="Styling Preferences"
          className="mb-16 bg-surface-container-lowest border border-outline-variant rounded-lg p-6 md:p-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-outline-variant">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-secondary text-lg">
                auto_awesome
              </span>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                Styling Parameters
              </h2>
            </div>
            <button
              className="font-label-md text-label-md uppercase text-on-surface-variant hover:text-primary transition-colors duration-300 self-start sm:self-auto"
              id="reset-filters"
              type="button"
            >
              Reset All
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
            <div>
              <label className="block font-label-md text-label-md uppercase text-on-surface-variant mb-3">
                Occasion
              </label>
              <div
                className="flex flex-wrap gap-2"
                data-filter-group="occasion"
              >
                <button
                  className="filter-chip active px-3.5 py-2 rounded-lg border border-primary bg-surface text-primary font-body-sm text-body-sm transition-colors duration-200"
                  type="button"
                >
                  Wedding
                </button>
                <button
                  className="filter-chip px-3.5 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:border-primary font-body-sm text-body-sm transition-colors duration-200"
                  type="button"
                >
                  Festive
                </button>
                <button
                  className="filter-chip px-3.5 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:border-primary font-body-sm text-body-sm transition-colors duration-200"
                  type="button"
                >
                  Casual
                </button>
                <button
                  className="filter-chip px-3.5 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:border-primary font-body-sm text-body-sm transition-colors duration-200"
                  type="button"
                >
                  Formal
                </button>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-3">
                <label
                  className="font-label-md text-label-md uppercase text-on-surface-variant"
                  htmlFor="budget-slider"
                >
                  Budget Range
                </label>
                <span
                  className="font-body-sm text-body-sm text-on-surface font-medium"
                  id="budget-value"
                >
                  Up to $850
                </span>
              </div>
              <div className="pt-2 pb-1">
                <input
                  className="w-full"
                  id="budget-slider"
                  max="2000"
                  min="150"
                  step="50"
                  type="range"
                  defaultValue="850"
                />
              </div>
              <div className="flex justify-between font-body-sm text-body-sm text-on-surface-variant mt-1">
                <span>$150</span>
                <span>$2,000+</span>
              </div>
            </div>

            <div>
              <label className="block font-label-md text-label-md uppercase text-on-surface-variant mb-3">
                Preferred Colors
              </label>
              <div className="flex flex-wrap gap-2" data-filter-group="color">
                <button
                  className="filter-chip active flex items-center gap-2 px-3 py-2 rounded-lg border border-primary bg-surface text-primary font-body-sm text-body-sm transition-colors duration-200"
                  type="button"
                >
                  <span className="w-3 h-3 rounded-full bg-surface border border-outline-variant"></span>
                  <span>Ivory</span>
                </button>
                <button
                  className="filter-chip flex items-center gap-2 px-3 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:border-primary font-body-sm text-body-sm transition-colors duration-200"
                  type="button"
                >
                  <span className="w-3 h-3 rounded-full bg-secondary"></span>
                  <span>Champagne</span>
                </button>
                <button
                  className="filter-chip flex items-center gap-2 px-3 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:border-primary font-body-sm text-body-sm transition-colors duration-200"
                  type="button"
                >
                  <span className="w-3 h-3 rounded-full bg-on-secondary-fixed-variant"></span>
                  <span>Emerald</span>
                </button>
                <button
                  className="filter-chip flex items-center gap-2 px-3 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:border-primary font-body-sm text-body-sm transition-colors duration-200"
                  type="button"
                >
                  <span className="w-3 h-3 rounded-full bg-primary"></span>
                  <span>Obsidian</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block font-label-md text-label-md uppercase text-on-surface-variant mb-3">
                Clothing Style
              </label>
              <div className="flex flex-wrap gap-2" data-filter-group="style">
                <button
                  className="filter-chip active px-3.5 py-2 rounded-lg border border-primary bg-surface text-primary font-body-sm text-body-sm transition-colors duration-200"
                  type="button"
                >
                  Architectural
                </button>
                <button
                  className="filter-chip px-3.5 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:border-primary font-body-sm text-body-sm transition-colors duration-200"
                  type="button"
                >
                  Heritage
                </button>
                <button
                  className="filter-chip px-3.5 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:border-primary font-body-sm text-body-sm transition-colors duration-200"
                  type="button"
                >
                  Minimalist
                </button>
              </div>
            </div>

            <div>
              <label className="block font-label-md text-label-md uppercase text-on-surface-variant mb-3">
                Season
              </label>
              <div className="flex flex-wrap gap-2" data-filter-group="season">
                <button
                  className="filter-chip active px-3.5 py-2 rounded-lg border border-primary bg-surface text-primary font-body-sm text-body-sm transition-colors duration-200"
                  type="button"
                >
                  Spring / Summer
                </button>
                <button
                  className="filter-chip px-3.5 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:border-primary font-body-sm text-body-sm transition-colors duration-200"
                  type="button"
                >
                  Autumn / Winter
                </button>
                <button
                  className="filter-chip px-3.5 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:border-primary font-body-sm text-body-sm transition-colors duration-200"
                  type="button"
                >
                  Resort
                </button>
              </div>
            </div>

            <div>
              <label className="block font-label-md text-label-md uppercase text-on-surface-variant mb-3">
                Fabric Preferences
              </label>
              <div className="flex flex-wrap gap-2" data-filter-group="fabric">
                <button
                  className="filter-chip px-3.5 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:border-primary font-body-sm text-body-sm transition-colors duration-200"
                  type="button"
                >
                  Lawn
                </button>
                <button
                  className="filter-chip active px-3.5 py-2 rounded-lg border border-primary bg-surface text-primary font-body-sm text-body-sm transition-colors duration-200"
                  type="button"
                >
                  Organza
                </button>
                <button
                  className="filter-chip px-3.5 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:border-primary font-body-sm text-body-sm transition-colors duration-200"
                  type="button"
                >
                  Raw Silk
                </button>
                <button
                  className="filter-chip px-3.5 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:border-primary font-body-sm text-body-sm transition-colors duration-200"
                  type="button"
                >
                  Chiffon
                </button>
              </div>
            </div>
          </div>
        </section>

        <section aria-label="Curated For You">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-label-sm text-label-sm uppercase text-secondary tracking-widest mb-2">
                Authorized Retailers
              </p>
              <h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface">
                Curated For You
              </h2>
            </div>
            <p
              className="font-body-sm text-body-sm text-on-surface-variant"
              id="results-count"
            >
              Showing 6 tailored pieces from VESTIS &amp; partner
              ateliers
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <article className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col justify-between group">
              <div>
                <div className="aspect-[3/4] w-full overflow-hidden bg-surface-container-low">
                  <img
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    src="/stitch/41b57c88bf44d6b6191cc865.jpg"
                    alt="High-fashion editorial portrait of a South Asian model wearing an ivory hand-embroidered organza formal ensemble with delicate champagne zari detailing, standing in a sunlit minimalist gallery with warm ivory walls and soft architectural shadows, luxury fashion lookbook photography."
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-label-sm text-label-sm uppercase text-secondary">
                      VESTIS
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Organza · Ivory
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">
                    Zari Embroidered Organza Gown
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-4">
                    Three-piece hand-finished bridal ensemble with sheer organza
                    dupatta and silk slip.
                  </p>
                  <p className="font-body-lg text-body-lg text-on-surface font-medium">
                    $640
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-2 border-t border-outline-variant/60">
                <button
                  className="w-full bg-primary text-surface hover:bg-primary-container font-label-md text-label-md uppercase py-3.5 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors duration-300"
                  type="button"
                >
                  <span className="material-symbols-outlined text-base">
                    checkroom
                  </span>
                  <span>Virtual Try-On</span>
                </button>
              </div>
            </article>

            <article className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col justify-between group">
              <div>
                <div className="aspect-[3/4] w-full overflow-hidden bg-surface-container-low">
                  <img
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    src="/stitch/69d44e83c777b1153e9c3fff.jpg"
                    alt="Editorial fashion portrait of a model in an architectural raw silk champagne-toned tunic and wide-leg trousers, posed against a warm limestone backdrop with soft natural daylight, understated luxury minimalism and crisp fabric drape."
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-label-sm text-label-sm uppercase text-secondary">
                      VESTIS
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Raw Silk · Champagne
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">
                    Atelier Raw Silk Co-ord
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-4">
                    Structured mandarin collar kurta paired with fluid pleated
                    palazzos.
                  </p>
                  <p className="font-body-lg text-body-lg text-on-surface font-medium">
                    $420
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-2 border-t border-outline-variant/60">
                <button
                  className="w-full bg-primary text-surface hover:bg-primary-container font-label-md text-label-md uppercase py-3.5 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors duration-300"
                  type="button"
                >
                  <span className="material-symbols-outlined text-base">
                    checkroom
                  </span>
                  <span>Virtual Try-On</span>
                </button>
              </div>
            </article>

            <article className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col justify-between group">
              <div>
                <div className="aspect-[3/4] w-full overflow-hidden bg-surface-container-low">
                  <img
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    src="/stitch/ed860ad362334aa0cc0d27f2.jpg"
                    alt="Luxury editorial portrait of a model wearing an obsidian black draped chiffon evening saree with subtle metallic threadwork, photographed in a serene minimalist studio with warm ivory background and soft directional lighting."
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-label-sm text-label-sm uppercase text-secondary">
                      VESTIS
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Chiffon · Obsidian
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">
                    Noir Draped Chiffon Saree
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-4">
                    Pre-stitched pure crinkle chiffon silhouette with tonal
                    hand-beaded border.
                  </p>
                  <p className="font-body-lg text-body-lg text-on-surface font-medium">
                    $780
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-2 border-t border-outline-variant/60">
                <button
                  className="w-full bg-primary text-surface hover:bg-primary-container font-label-md text-label-md uppercase py-3.5 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors duration-300"
                  type="button"
                >
                  <span className="material-symbols-outlined text-base">
                    checkroom
                  </span>
                  <span>Virtual Try-On</span>
                </button>
              </div>
            </article>

            <article className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col justify-between group">
              <div>
                <div className="aspect-[3/4] w-full overflow-hidden bg-surface-container-low">
                  <img
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    src="/stitch/162f3df7545dd80427a2b983.jpg"
                    alt="High-fashion lookbook portrait of a model in a deep emerald green tailored lawn tunic with delicate ivory Chikankari embroidery, standing in a sunlit courtyard with warm travertine stone and soft shadows, editorial minimalism."
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-label-sm text-label-sm uppercase text-secondary">
                      VESTIS
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Lawn · Emerald
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">
                    Emerald Chikankari Lawn Set
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-4">
                    Breathable Swiss voile lawn with intricate shadow-work
                    embroidery for summer.
                  </p>
                  <p className="font-body-lg text-body-lg text-on-surface font-medium">
                    $210
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-2 border-t border-outline-variant/60">
                <button
                  className="w-full bg-primary text-surface hover:bg-primary-container font-label-md text-label-md uppercase py-3.5 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors duration-300"
                  type="button"
                >
                  <span className="material-symbols-outlined text-base">
                    checkroom
                  </span>
                  <span>Virtual Try-On</span>
                </button>
              </div>
            </article>

            <article className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col justify-between group">
              <div>
                <div className="aspect-[3/4] w-full overflow-hidden bg-surface-container-low">
                  <img
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    src="/stitch/a9e4391018d9e19ee1b36981.jpg"
                    alt="Editorial fashion portrait of a model wearing an ivory and champagne tissue organza peshwas with subtle gold-thread floral motifs, photographed in a quiet luxury atelier with warm ivory walls and soft diffused daylight."
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-label-sm text-label-sm uppercase text-secondary">
                      VESTIS
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Organza · Ivory
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">
                    Heritage Tissue Peshwas
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-4">
                    Floor-length flared silhouette with hand-worked neckline and
                    scalloped hem.
                  </p>
                  <p className="font-body-lg text-body-lg text-on-surface font-medium">
                    $840
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-2 border-t border-outline-variant/60">
                <button
                  className="w-full bg-primary text-surface hover:bg-primary-container font-label-md text-label-md uppercase py-3.5 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors duration-300"
                  type="button"
                >
                  <span className="material-symbols-outlined text-base">
                    checkroom
                  </span>
                  <span>Virtual Try-On</span>
                </button>
              </div>
            </article>

            <article className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col justify-between group">
              <div>
                <div className="aspect-[3/4] w-full overflow-hidden bg-surface-container-low">
                  <img
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    src="/stitch/0fab778bdd383a97dddc2efc.jpg"
                    alt="Minimalist luxury portrait of a model wearing a tailored obsidian raw silk waistcoat over an ivory silk shirt, posed in an architectural gallery with warm neutral tones and crisp editorial lighting."
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-label-sm text-label-sm uppercase text-secondary">
                      VESTIS
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Raw Silk · Obsidian
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">
                    Tailored Raw Silk Ensemble
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-4">
                    Architectural double-breasted layer crafted from pure
                    handloom raw silk.
                  </p>
                  <p className="font-body-lg text-body-lg text-on-surface font-medium">
                    $530
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-2 border-t border-outline-variant/60">
                <button
                  className="w-full bg-primary text-surface hover:bg-primary-container font-label-md text-label-md uppercase py-3.5 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors duration-300"
                  type="button"
                >
                  <span className="material-symbols-outlined text-base">
                    checkroom
                  </span>
                  <span>Virtual Try-On</span>
                </button>
              </div>
            </article>
          </div>
        </section>
      </main>

      <footer className="bg-surface dark:bg-inverse-surface w-full border-t border-outline-variant dark:border-outline mt-16">
        <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-7xl mx-auto px-8 py-8 gap-4">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
            <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface">
              <VestisLogo size="sm" />
            </span>
            <p className="font-body-sm text-body-sm text-on-surface-variant dark:text-inverse-on-surface">
              © 2025 VESTIS. All rights reserved.
            </p>
          </div>
          <div className="flex items-center gap-6">
            <a
              className="font-label-sm text-label-sm uppercase text-on-surface-variant dark:text-inverse-on-surface hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href="#"
            >
              About
            </a>
            <a
              className="font-label-sm text-label-sm uppercase text-on-surface-variant dark:text-inverse-on-surface hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href="#"
            >
              Privacy
            </a>
            <a
              className="font-label-sm text-label-sm uppercase text-on-surface-variant dark:text-inverse-on-surface hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href="#"
            >
              Terms
            </a>
            <a
              className="font-label-sm text-label-sm uppercase text-on-surface-variant dark:text-inverse-on-surface hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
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

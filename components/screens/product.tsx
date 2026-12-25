"use client";
import Link from "next/link";
import { selectThumbnail, selectColor } from "./product.actions";
import { useScreen } from "../use-screen";
import connect from "./product.events";
import { VestisLogo } from "../vestis-logo";
export default function Product() {
  useScreen(connect, "product");
  return (
    <div className="design product bg-surface text-on-surface antialiased selection:bg-secondary-container selection:text-on-secondary-fixed">
      <header className="sticky top-0 z-50 w-full bg-surface dark:bg-inverse-surface border-b border-outline-variant dark:border-outline">
        <nav className="flex justify-between items-center w-full max-w-7xl mx-auto px-4 md:px-8 py-4">
          <Link
            className="font-headline-md text-headline-md text-on-surface dark:text-inverse-on-surface tracking-tight"
            href="/"
          >
            <VestisLogo size="md" />
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link
              className="text-on-surface-variant dark:text-inverse-on-surface font-label-md text-label-md hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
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
      <main className="w-full max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <div className="flex items-center gap-2 mb-8 text-on-surface-variant font-label-sm text-label-sm uppercase">
          <Link
            className="hover:text-primary transition-colors duration-300"
            href="/"
          >
            Discover
          </Link>
          <span>/</span>
          <a
            className="hover:text-primary transition-colors duration-300"
            href="#"
          >
            Formalwear
          </a>
          <span>/</span>
          <span className="text-on-surface">VESTIS</span>
        </div>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="relative w-full aspect-[3/4] bg-surface-container-lowest border border-outline-variant overflow-hidden">
              <img
                className="w-full h-full object-cover transition-opacity duration-500"
                id="main-product-image"
                src="/stitch/8c141ea052d8bcdbe40a756a.jpg"
                alt="Full-length editorial portrait of a luxury Pakistani embroidered formal suit in warm champagne ivory organza and raw silk, featuring intricate hand-worked gold zardozi and resham floral motifs along the neckline and hemline. Photographed in a serene, minimalist atelier with soft diffused natural daylight against a warm ivory backdrop, evoking quiet high-fashion luxury."
              />
              <span className="absolute top-4 left-4 bg-surface-container-lowest/90 backdrop-blur-sm border border-outline-variant px-3 py-1 font-label-sm text-label-sm uppercase text-on-surface">
                AI Drape Ready
              </span>
            </div>

            <div className="grid grid-cols-4 gap-3 md:gap-4">
              <button
                className="thumbnail-btn aspect-[3/4] bg-surface-container-lowest border border-primary overflow-hidden transition-all duration-300"
                onClick={(event) => selectThumbnail(event.currentTarget, 0)}
                type="button"
              >
                <img
                  className="w-full h-full object-cover"
                  src="/stitch/29660bc77e5dfa5dd45bd52a.jpg"
                  alt="Front full-length view of a luxury Pakistani embroidered formal suit in champagne ivory organza with delicate gold zardozi embroidery, styled in a minimalist warm ivory studio with soft editorial lighting."
                />
              </button>
              <button
                className="thumbnail-btn aspect-[3/4] bg-surface-container-lowest border border-outline-variant hover:border-on-surface-variant overflow-hidden transition-all duration-300"
                onClick={(event) => selectThumbnail(event.currentTarget, 1)}
                type="button"
              >
                <img
                  className="w-full h-full object-cover"
                  src="/stitch/087f84d1de0fcb45ba738882.jpg"
                  alt="Close-up editorial detail of intricate Pakistani hand-embroidery on sheer pure organza and raw silk, showcasing metallic gold dabka, naqshi, and tonal ivory resham threadwork under soft natural studio light."
                />
              </button>
              <button
                className="thumbnail-btn aspect-[3/4] bg-surface-container-lowest border border-outline-variant hover:border-on-surface-variant overflow-hidden transition-all duration-300"
                onClick={(event) => selectThumbnail(event.currentTarget, 2)}
                type="button"
              >
                <img
                  className="w-full h-full object-cover"
                  src="/stitch/4047d6401fca5e1af4a1b5d6.jpg"
                  alt="Back silhouette view of a luxury Pakistani formal kameez and flowing organza dupatta with scalloped embroidered borders, photographed against a warm ivory minimalist architectural backdrop."
                />
              </button>
              <button
                className="thumbnail-btn aspect-[3/4] bg-surface-container-lowest border border-outline-variant hover:border-on-surface-variant overflow-hidden transition-all duration-300"
                onClick={(event) => selectThumbnail(event.currentTarget, 3)}
                type="button"
              >
                <img
                  className="w-full h-full object-cover"
                  src="/stitch/aaa364e70948cd586f88eb5b.jpg"
                  alt="Editorial flat-lay and draped detail of a sheer embroidered organza dupatta paired with raw silk trousers in warm ivory and champagne gold, illuminated by soft diffused daylight."
                />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col gap-6">
            <div className="border-b border-outline-variant pb-6">
              <p className="font-label-md text-label-md uppercase text-secondary mb-2">
                VESTIS
              </p>
              <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface mb-3">
                Zari Embroidered Organza Ensemble
              </h1>
              <p className="font-headline-sm text-headline-sm text-on-surface">
                PKR 48,500
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-label-md text-label-md uppercase text-on-surface">
                  Color
                </span>
                <span
                  className="font-body-sm text-body-sm text-on-surface-variant"
                  id="selected-color-name"
                >
                  Champagne Ivory
                </span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  aria-label="Champagne Ivory"
                  className="color-swatch w-8 h-8 rounded-full bg-secondary-fixed border-2 border-primary ring-2 ring-surface ring-offset-1 transition-all duration-200"
                  onClick={(event) =>
                    selectColor(event.currentTarget, "Champagne Ivory")
                  }
                  type="button"
                ></button>
                <button
                  aria-label="Obsidian Noir"
                  className="color-swatch w-8 h-8 rounded-full bg-primary-container border border-outline-variant hover:border-primary transition-all duration-200"
                  onClick={(event) =>
                    selectColor(event.currentTarget, "Obsidian Noir")
                  }
                  type="button"
                ></button>
                <button
                  aria-label="Antique Bronze"
                  className="color-swatch w-8 h-8 rounded-full bg-secondary border border-outline-variant hover:border-primary transition-all duration-200"
                  onClick={(event) =>
                    selectColor(event.currentTarget, "Antique Bronze")
                  }
                  type="button"
                ></button>
              </div>
            </div>

            <div className="bg-surface-container-low border border-outline-variant rounded-lg p-4">
              <span className="block font-label-sm text-label-sm uppercase text-on-surface-variant mb-1">
                Fabric &amp; Craft
              </span>
              <p className="font-body-md text-body-md text-on-surface">
                Pure Organza &amp; Raw Silk
              </p>
            </div>

            <p className="font-body-md text-body-md text-on-surface-variant">
              An architectural three-piece formal silhouette crafted in sheer
              pure organza and lustrous raw silk. Hand-embellished with tonal
              resham, antique zardozi, and delicate scalloped borders for
              effortless evening poise.
            </p>

            <div className="flex flex-col gap-3 pt-2">
              <button
                className="w-full bg-primary text-on-primary font-label-md text-label-md uppercase py-4 px-8 rounded-lg hover:bg-primary-container transition-colors duration-300 flex items-center justify-center gap-2"
                type="button"
              >
                <span className="material-symbols-outlined text-[18px]">
                  checkroom
                </span>
                <span>Virtual Try-On</span>
              </button>
              <a
                className="w-full bg-transparent text-on-surface border border-outline-variant font-label-md text-label-md uppercase py-4 px-8 rounded-lg hover:border-primary transition-colors duration-300 flex items-center justify-center gap-2"
                href="#"
              >
                <span>View on Retailer Website</span>
                <span className="material-symbols-outlined text-[16px]">
                  open_in_new
                </span>
              </a>
            </div>

            <div className="border-t border-outline-variant pt-4 mt-2 divide-y divide-outline-variant">
              <div className="py-3 flex justify-between items-center">
                <span className="font-label-md text-label-md uppercase text-on-surface">
                  Ensemble Includes
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  Kameez, Raw Silk Trouser, Organza Dupatta
                </span>
              </div>
              <div className="py-3 flex justify-between items-center">
                <span className="font-label-md text-label-md uppercase text-on-surface">
                  Care
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  Dry Clean Only
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-20 pt-12 border-t border-outline-variant">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <p className="font-label-md text-label-md uppercase text-secondary mb-2">
                Curated Pairings
              </p>
              <h2 className="font-headline-md text-headline-md text-on-surface">
                Similar Outfits
              </h2>
            </div>
            <Link
              className="font-label-md text-label-md uppercase text-on-surface hover:text-secondary transition-colors duration-300"
              href="/collections"
            >
              Explore All Formalwear
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <article className="bg-surface-container-lowest border border-outline-variant flex flex-col">
              <div className="aspect-[3/4] w-full overflow-hidden bg-surface-container-low">
                <img
                  className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500"
                  src="/stitch/626816728e3a2a2ad8625c36.jpg"
                  alt="Editorial portrait of a Pakistani formal emerald and antique gold embroidered silk kurta set, photographed in soft studio daylight against a warm ivory minimalist backdrop."
                />
              </div>
              <div className="p-4 flex flex-col flex-1 justify-between gap-4">
                <div>
                  <p className="font-label-sm text-label-sm uppercase text-on-surface-variant mb-1">
                    VESTIS
                  </p>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface mb-1">
                    Noor Chiffon Peshwas
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    PKR 54,000
                  </p>
                </div>
                <button
                  className="w-full border border-outline-variant text-on-surface font-label-md text-label-md uppercase py-2.5 px-4 rounded-lg hover:border-primary hover:bg-surface-container-low transition-colors duration-300"
                  type="button"
                >
                  Quick Try-On
                </button>
              </div>
            </article>

            <article className="bg-surface-container-lowest border border-outline-variant flex flex-col">
              <div className="aspect-[3/4] w-full overflow-hidden bg-surface-container-low">
                <img
                  className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500"
                  src="/stitch/f6d6d741baec403df1b94f74.jpg"
                  alt="Editorial portrait of a minimalist ivory raw silk Pakistani formal suit with delicate pearl and tilla neckline embroidery, styled in a bright warm ivory atelier."
                />
              </div>
              <div className="p-4 flex flex-col flex-1 justify-between gap-4">
                <div>
                  <p className="font-label-sm text-label-sm uppercase text-on-surface-variant mb-1">
                    VESTIS
                  </p>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface mb-1">
                    Mehr Raw Silk Set
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    PKR 42,000
                  </p>
                </div>
                <button
                  className="w-full border border-outline-variant text-on-surface font-label-md text-label-md uppercase py-2.5 px-4 rounded-lg hover:border-primary hover:bg-surface-container-low transition-colors duration-300"
                  type="button"
                >
                  Quick Try-On
                </button>
              </div>
            </article>

            <article className="bg-surface-container-lowest border border-outline-variant flex flex-col">
              <div className="aspect-[3/4] w-full overflow-hidden bg-surface-container-low">
                <img
                  className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500"
                  src="/stitch/71460a45e70b92f427658702.jpg"
                  alt="Editorial portrait of a luxury Pakistani formal ensemble in muted champagne tissue with hand-worked gota and resham borders, photographed in soft natural daylight."
                />
              </div>
              <div className="p-4 flex flex-col flex-1 justify-between gap-4">
                <div>
                  <p className="font-label-sm text-label-sm uppercase text-on-surface-variant mb-1">
                    VESTIS
                  </p>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface mb-1">
                    Ayla Tissue Tunic
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    PKR 46,500
                  </p>
                </div>
                <button
                  className="w-full border border-outline-variant text-on-surface font-label-md text-label-md uppercase py-2.5 px-4 rounded-lg hover:border-primary hover:bg-surface-container-low transition-colors duration-300"
                  type="button"
                >
                  Quick Try-On
                </button>
              </div>
            </article>

            <article className="bg-surface-container-lowest border border-outline-variant flex flex-col">
              <div className="aspect-[3/4] w-full overflow-hidden bg-surface-container-low">
                <img
                  className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500"
                  src="/stitch/4babfabe5ae6963db989cbbd.jpg"
                  alt="Editorial portrait of a black and antique gold embroidered Pakistani organza formal suit with sheer scalloped dupatta, photographed against a warm ivory studio backdrop."
                />
              </div>
              <div className="p-4 flex flex-col flex-1 justify-between gap-4">
                <div>
                  <p className="font-label-sm text-label-sm uppercase text-on-surface-variant mb-1">
                    VESTIS
                  </p>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface mb-1">
                    Shabnam Organza Suit
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    PKR 51,000
                  </p>
                </div>
                <button
                  className="w-full border border-outline-variant text-on-surface font-label-md text-label-md uppercase py-2.5 px-4 rounded-lg hover:border-primary hover:bg-surface-container-low transition-colors duration-300"
                  type="button"
                >
                  Quick Try-On
                </button>
              </div>
            </article>
          </div>
        </section>
      </main>

      <footer className="w-full bg-surface dark:bg-inverse-surface border-t border-outline-variant dark:border-outline mt-16">
        <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-7xl mx-auto px-8 py-8 gap-4">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface">
              <VestisLogo size="sm" />
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              © 2025 VESTIS. All rights reserved.
            </span>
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

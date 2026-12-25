"use client";
import Link from "next/link";
import { useScreen } from "../use-screen";
import connect from "./collections.events";
import { VestisLogo } from "../vestis-logo";
export default function Collections() {
  useScreen(connect, "collections");
  return (
    <div className="design collections bg-surface text-on-surface font-body-md text-body-md antialiased selection:bg-secondary-container selection:text-on-secondary-fixed">
      <header className="sticky top-0 z-40 w-full bg-surface dark:bg-inverse-surface border-b border-outline-variant dark:border-outline">
        <div className="flex justify-between items-center w-full max-w-7xl mx-auto px-8 py-4">
          <Link
            className="font-headline-md text-headline-md text-on-surface dark:text-inverse-on-surface tracking-tight font-bold"
            href="/"
          >
            <VestisLogo size="md" />
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link
              className="text-primary dark:text-inverse-primary border-b border-primary dark:border-inverse-primary pb-1 font-label-md text-label-md uppercase tracking-widest hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href="/"
            >
              Discover
            </Link>
            <Link
              className="text-on-surface-variant dark:text-inverse-on-surface font-label-md text-label-md uppercase tracking-widest hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href="/studio"
            >
              Virtual Try-On
            </Link>
            <Link
              className="text-on-surface-variant dark:text-inverse-on-surface font-label-md text-label-md uppercase tracking-widest hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href="/collections"
            >
              Collections
            </Link>
            <Link
              className="text-on-surface-variant dark:text-inverse-on-surface font-label-md text-label-md uppercase tracking-widest hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href="/wardrobe"
            >
              My Wardrobe
            </Link>
            <a
              className="text-on-surface-variant dark:text-inverse-on-surface font-label-md text-label-md uppercase tracking-widest hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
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
            <span className="material-symbols-outlined" data-icon="menu">
              menu
            </span>
          </button>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-8 pt-10 pb-20">
        <section className="mb-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-outline-variant">
            <div className="max-w-2xl">
              <p className="font-label-sm text-label-sm uppercase text-secondary mb-2">
                Atelier Curated · Spring / Summer &amp; Festive
              </p>
              <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Discover Collections
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant mt-2">
                Explore handpicked Pakistani prêt-à-porter, unstitched lawn, and
                couture silhouettes—ready for instant AI drape simulation.
              </p>
            </div>

            <div className="w-full lg:w-96">
              <div className="relative flex items-center bg-surface-container-lowest border border-outline-variant rounded-lg focus-within:border-secondary transition-colors duration-300">
                <span
                  className="material-symbols-outlined text-on-surface-variant pl-3.5 text-[20px]"
                  data-icon="search"
                >
                  search
                </span>
                <input
                  className="w-full bg-transparent border-0 focus:ring-0 py-2.5 px-3 font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant"
                  id="editorial-search"
                  placeholder="Search designers, fabrics, or silhouettes..."
                  type="text"
                />
              </div>
            </div>
          </div>

          <div
            className="flex items-center gap-2.5 overflow-x-auto no-scrollbar py-5"
            id="category-pills"
          >
            <button
              className="category-pill shrink-0 px-4 py-2 rounded-lg border border-primary bg-primary text-on-primary font-label-md text-label-md uppercase transition-colors duration-300"
              data-category="Ready-to-wear"
              type="button"
            >
              Ready-to-wear
            </button>
            <button
              className="category-pill shrink-0 px-4 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface hover:border-primary font-label-md text-label-md uppercase transition-colors duration-300"
              data-category="Unstitched"
              type="button"
            >
              Unstitched
            </button>
            <button
              className="category-pill shrink-0 px-4 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface hover:border-primary font-label-md text-label-md uppercase transition-colors duration-300"
              data-category="Luxury pret"
              type="button"
            >
              Luxury pret
            </button>
            <button
              className="category-pill shrink-0 px-4 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface hover:border-primary font-label-md text-label-md uppercase transition-colors duration-300"
              data-category="Lawn"
              type="button"
            >
              Lawn
            </button>
            <button
              className="category-pill shrink-0 px-4 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface hover:border-primary font-label-md text-label-md uppercase transition-colors duration-300"
              data-category="Formal wear"
              type="button"
            >
              Formal wear
            </button>
            <button
              className="category-pill shrink-0 px-4 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface hover:border-primary font-label-md text-label-md uppercase transition-colors duration-300"
              data-category="Bridal"
              type="button"
            >
              Bridal
            </button>
            <button
              className="category-pill shrink-0 px-4 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface hover:border-primary font-label-md text-label-md uppercase transition-colors duration-300"
              data-category="Casual wear"
              type="button"
            >
              Casual wear
            </button>
            <button
              className="category-pill shrink-0 px-4 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface hover:border-primary font-label-md text-label-md uppercase transition-colors duration-300"
              data-category="Menswear"
              type="button"
            >
              Menswear
            </button>
          </div>
        </section>

        <section className="flex flex-wrap items-center justify-between gap-4 py-4 px-5 mb-10 bg-surface-container-lowest border border-outline-variant rounded-lg">
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-3">
              <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                Color
              </span>
              <div className="flex items-center gap-2" id="color-swatches">
                <button
                  className="swatch-btn w-5 h-5 rounded-full bg-surface border border-outline-variant ring-1 ring-primary ring-offset-2"
                  data-color="Ivory"
                  title="Ivory"
                  type="button"
                ></button>
                <button
                  className="swatch-btn w-5 h-5 rounded-full bg-primary border border-outline-variant"
                  data-color="Obsidian"
                  title="Obsidian"
                  type="button"
                ></button>
                <button
                  className="swatch-btn w-5 h-5 rounded-full bg-secondary-fixed-dim border border-outline-variant"
                  data-color="Champagne"
                  title="Champagne"
                  type="button"
                ></button>
                <button
                  className="swatch-btn w-5 h-5 rounded-full bg-secondary border border-outline-variant"
                  data-color="Sand"
                  title="Sand"
                  type="button"
                ></button>
                <button
                  className="swatch-btn w-5 h-5 rounded-full bg-error border border-outline-variant"
                  data-color="Crimson"
                  title="Crimson"
                  type="button"
                ></button>
              </div>
            </div>
            <div className="hidden sm:block h-5 w-px bg-outline-variant"></div>

            <div className="flex items-center gap-2.5">
              <label
                className="font-label-sm text-label-sm uppercase text-on-surface-variant"
                htmlFor="price-filter"
              >
                Price
              </label>
              <select
                className="bg-transparent border-0 focus:ring-0 py-1 pl-1 pr-7 font-body-sm text-body-sm text-on-surface cursor-pointer"
                id="price-filter"
              >
                <option defaultValue="all">All Prices (PKR / USD)</option>
                <option defaultValue="under-15k">Under PKR 15,000 ($55)</option>
                <option defaultValue="15k-40k">
                  PKR 15,000 – 40,000 ($55 – $145)
                </option>
                <option defaultValue="40k-plus">PKR 40,000+ ($145+)</option>
              </select>
            </div>
            <div className="hidden sm:block h-5 w-px bg-outline-variant"></div>

            <div className="flex items-center gap-2.5">
              <label
                className="font-label-sm text-label-sm uppercase text-on-surface-variant"
                htmlFor="collection-filter"
              >
                Collection
              </label>
              <select
                className="bg-transparent border-0 focus:ring-0 py-1 pl-1 pr-7 font-body-sm text-body-sm text-on-surface cursor-pointer"
                id="collection-filter"
              >
                <option defaultValue="all">All Collections</option>
                <option defaultValue="eid-25">Eid Edit ’25</option>
                <option defaultValue="summer-lawn">Summer Lawn</option>
                <option defaultValue="bridal-couture">Bridal Couture</option>
                <option defaultValue="heritage-pret">Heritage Pret</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2.5 ml-auto">
            <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">
              Sort
            </span>
            <select
              className="bg-surface-container-low border border-outline-variant rounded-lg focus:ring-0 focus:border-secondary py-1.5 pl-3 pr-8 font-body-sm text-body-sm text-on-surface cursor-pointer"
              id="sort-filter"
            >
              <option defaultValue="featured">Editorial Featured</option>
              <option defaultValue="newest">Newest Arrivals</option>
              <option defaultValue="price-asc">Price: Low to High</option>
              <option defaultValue="price-desc">Price: High to Low</option>
            </select>
          </div>
        </section>

        <section
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          id="product-grid"
        >
          <article className="group bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col">
            <div className="relative aspect-[3/4] overflow-hidden bg-surface-container-low">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                src="/stitch/e1af6ac1a4afe2abc07e660e.jpg"
                alt="Editorial full-length portrait of a Pakistani woman wearing an ivory chikankari embroidered lawn shalwar kameez with a sheer organza dupatta draped gracefully over one shoulder. Soft natural daylight in a minimalist warm-toned architectural courtyard with travertine walls, echoing a serene luxury atelier aesthetic in ivory, champagne gold, and soft charcoal."
              />
              <button
                aria-label="Save to favorites"
                className="fav-btn absolute top-3 right-3 w-9 h-9 rounded-full bg-surface-container-lowest/90 border border-outline-variant flex items-center justify-center text-on-surface hover:border-primary transition-colors duration-300"
                type="button"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  data-icon="favorite"
                >
                  favorite
                </span>
              </button>
              <div className="absolute inset-x-3 bottom-3 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300">
                <button
                  className="w-full py-2.5 px-4 bg-primary text-on-primary rounded-lg font-label-md text-label-md uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-primary-container transition-colors"
                  type="button"
                >
                  <span
                    className="material-symbols-outlined text-[16px]"
                    data-icon="checkroom"
                  >
                    checkroom
                  </span>
                  Quick Try-On
                </button>
              </div>
            </div>
            <div className="p-4 flex flex-col flex-1 justify-between">
              <div>
                <p className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                  VESTIS
                </p>
                <h2 className="font-headline-sm text-headline-sm text-on-surface mt-1">
                  Zoya Chikankari Lawn
                </h2>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-3">
                PKR 14,500 · $52
              </p>
            </div>
          </article>

          <article className="group bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col">
            <div className="relative aspect-[3/4] overflow-hidden bg-surface-container-low">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                src="/stitch/16f116a5b0e3c53a5801b4d8.jpg"
                alt="High-fashion studio portrait of a Pakistani model in a champagne gold raw silk luxury pret ensemble with delicate zardozi neckline embroidery and wide-leg culottes. Warm diffused gallery lighting against a clean ivory backdrop, showcasing refined fabric drape, heritage craftsmanship, and understated editorial minimalism."
              />
              <button
                aria-label="Save to favorites"
                className="fav-btn absolute top-3 right-3 w-9 h-9 rounded-full bg-surface-container-lowest/90 border border-outline-variant flex items-center justify-center text-on-surface hover:border-primary transition-colors duration-300"
                type="button"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  data-icon="favorite"
                >
                  favorite
                </span>
              </button>
              <div className="absolute inset-x-3 bottom-3 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300">
                <button
                  className="w-full py-2.5 px-4 bg-primary text-on-primary rounded-lg font-label-md text-label-md uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-primary-container transition-colors"
                  type="button"
                >
                  <span
                    className="material-symbols-outlined text-[16px]"
                    data-icon="checkroom"
                  >
                    checkroom
                  </span>
                  Quick Try-On
                </button>
              </div>
            </div>
            <div className="p-4 flex flex-col flex-1 justify-between">
              <div>
                <p className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                  Sana Safinaz
                </p>
                <h2 className="font-headline-sm text-headline-sm text-on-surface mt-1">
                  Noor Raw Silk Pret
                </h2>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-3">
                PKR 32,000 · $115
              </p>
            </div>
          </article>

          <article className="group bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col">
            <div className="relative aspect-[3/4] overflow-hidden bg-surface-container-low">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                src="/stitch/1d2b867124fe7f52615e2416.jpg"
                alt="Editorial portrait of a Pakistani woman wearing a deep obsidian black velvet formal pishwas with antique gold tilla border and a gossamer tissue dupatta. Soft directional lighting inside a minimalist sandstone interior, highlighting rich texture, architectural silhouette, and timeless luxury fashion."
              />
              <button
                aria-label="Save to favorites"
                className="fav-btn absolute top-3 right-3 w-9 h-9 rounded-full bg-surface-container-lowest/90 border border-outline-variant flex items-center justify-center text-on-surface hover:border-primary transition-colors duration-300"
                type="button"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  data-icon="favorite"
                >
                  favorite
                </span>
              </button>
              <div className="absolute inset-x-3 bottom-3 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300">
                <button
                  className="w-full py-2.5 px-4 bg-primary text-on-primary rounded-lg font-label-md text-label-md uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-primary-container transition-colors"
                  type="button"
                >
                  <span
                    className="material-symbols-outlined text-[16px]"
                    data-icon="checkroom"
                  >
                    checkroom
                  </span>
                  Quick Try-On
                </button>
              </div>
            </div>
            <div className="p-4 flex flex-col flex-1 justify-between">
              <div>
                <p className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                  Elan Couture
                </p>
                <h2 className="font-headline-sm text-headline-sm text-on-surface mt-1">
                  Meher Velvet Pishwas
                </h2>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-3">
                PKR 68,500 · $246
              </p>
            </div>
          </article>

          <article className="group bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col">
            <div className="relative aspect-[3/4] overflow-hidden bg-surface-container-low">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                src="/stitch/fb89da9173cc638c53e79c20.jpg"
                alt="Clean editorial fashion photograph of a Pakistani woman in a sage-and-ivory printed three-piece unstitched lawn suit styled with a flowing chiffon dupatta. Bright natural morning light against a warm off-white plaster wall, evoking effortless summer elegance and crisp tailoring."
              />
              <button
                aria-label="Save to favorites"
                className="fav-btn absolute top-3 right-3 w-9 h-9 rounded-full bg-surface-container-lowest/90 border border-outline-variant flex items-center justify-center text-on-surface hover:border-primary transition-colors duration-300"
                type="button"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  data-icon="favorite"
                >
                  favorite
                </span>
              </button>
              <div className="absolute inset-x-3 bottom-3 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300">
                <button
                  className="w-full py-2.5 px-4 bg-primary text-on-primary rounded-lg font-label-md text-label-md uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-primary-container transition-colors"
                  type="button"
                >
                  <span
                    className="material-symbols-outlined text-[16px]"
                    data-icon="checkroom"
                  >
                    checkroom
                  </span>
                  Quick Try-On
                </button>
              </div>
            </div>
            <div className="p-4 flex flex-col flex-1 justify-between">
              <div>
                <p className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                  Khaadi Atelier
                </p>
                <h2 className="font-headline-sm text-headline-sm text-on-surface mt-1">
                  Gulbahar Unstitched 3PC
                </h2>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-3">
                PKR 9,800 · $35
              </p>
            </div>
          </article>

          <article className="group bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col">
            <div className="relative aspect-[3/4] overflow-hidden bg-surface-container-low">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                src="/stitch/4e3042adafd8e49fb3722526.jpg"
                alt="Luxury bridal editorial portrait of a Pakistani bride wearing a crimson and antique gold hand-embellished lehenga choli with a sheer net dupatta. Softly lit heritage archway with warm ivory stone tones, capturing intricate dabka embroidery and regal poise."
              />
              <button
                aria-label="Save to favorites"
                className="fav-btn absolute top-3 right-3 w-9 h-9 rounded-full bg-surface-container-lowest/90 border border-outline-variant flex items-center justify-center text-on-surface hover:border-primary transition-colors duration-300"
                type="button"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  data-icon="favorite"
                >
                  favorite
                </span>
              </button>
              <div className="absolute inset-x-3 bottom-3 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300">
                <button
                  className="w-full py-2.5 px-4 bg-primary text-on-primary rounded-lg font-label-md text-label-md uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-primary-container transition-colors"
                  type="button"
                >
                  <span
                    className="material-symbols-outlined text-[16px]"
                    data-icon="checkroom"
                  >
                    checkroom
                  </span>
                  Quick Try-On
                </button>
              </div>
            </div>
            <div className="p-4 flex flex-col flex-1 justify-between">
              <div>
                <p className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                  Hussain Rehar
                </p>
                <h2 className="font-headline-sm text-headline-sm text-on-surface mt-1">
                  Rani Mahal Bridal
                </h2>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-3">
                PKR 185,000 · $665
              </p>
            </div>
          </article>

          <article className="group bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col">
            <div className="relative aspect-[3/4] overflow-hidden bg-surface-container-low">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                src="/stitch/f7a8e8870814de601062e214.jpg"
                alt="Minimalist studio portrait of a Pakistani man wearing a tailored charcoal-sand cotton karandi sherwani kurta with subtle tonal placket embroidery and crisp white shalwar. Clean architectural daylighting on a warm ivory background, embodying quiet menswear luxury."
              />
              <button
                aria-label="Save to favorites"
                className="fav-btn absolute top-3 right-3 w-9 h-9 rounded-full bg-surface-container-lowest/90 border border-outline-variant flex items-center justify-center text-on-surface hover:border-primary transition-colors duration-300"
                type="button"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  data-icon="favorite"
                >
                  favorite
                </span>
              </button>
              <div className="absolute inset-x-3 bottom-3 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300">
                <button
                  className="w-full py-2.5 px-4 bg-primary text-on-primary rounded-lg font-label-md text-label-md uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-primary-container transition-colors"
                  type="button"
                >
                  <span
                    className="material-symbols-outlined text-[16px]"
                    data-icon="checkroom"
                  >
                    checkroom
                  </span>
                  Quick Try-On
                </button>
              </div>
            </div>
            <div className="p-4 flex flex-col flex-1 justify-between">
              <div>
                <p className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                  J. Junaid Jamshed
                </p>
                <h2 className="font-headline-sm text-headline-sm text-on-surface mt-1">
                  Sultan Karandi Kurta
                </h2>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-3">
                PKR 12,400 · $45
              </p>
            </div>
          </article>

          <article className="group bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col">
            <div className="relative aspect-[3/4] overflow-hidden bg-surface-container-low">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                src="/stitch/4a5385a0ca2e35d72b1d8659.jpg"
                alt="Editorial fashion photograph of a Pakistani woman in a soft champagne organza formal shirt with pearl-and-sequin resham work, paired with a flowing silk dupatta. Serene high-key studio lighting on warm ivory travertine, highlighting delicate handwork and modern drape."
              />
              <button
                aria-label="Save to favorites"
                className="fav-btn absolute top-3 right-3 w-9 h-9 rounded-full bg-surface-container-lowest/90 border border-outline-variant flex items-center justify-center text-on-surface hover:border-primary transition-colors duration-300"
                type="button"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  data-icon="favorite"
                >
                  favorite
                </span>
              </button>
              <div className="absolute inset-x-3 bottom-3 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300">
                <button
                  className="w-full py-2.5 px-4 bg-primary text-on-primary rounded-lg font-label-md text-label-md uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-primary-container transition-colors"
                  type="button"
                >
                  <span
                    className="material-symbols-outlined text-[16px]"
                    data-icon="checkroom"
                  >
                    checkroom
                  </span>
                  Quick Try-On
                </button>
              </div>
            </div>
            <div className="p-4 flex flex-col flex-1 justify-between">
              <div>
                <p className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                  Maria B.
                </p>
                <h2 className="font-headline-sm text-headline-sm text-on-surface mt-1">
                  Ayla Organza Formal
                </h2>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-3">
                PKR 44,000 · $158
              </p>
            </div>
          </article>

          <article className="group bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col">
            <div className="relative aspect-[3/4] overflow-hidden bg-surface-container-low">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                src="/stitch/a4eed9cec269e5120ff51328.jpg"
                alt="Contemporary Pakistani casual wear portrait of a woman wearing an ecru cotton-net straight shirt with subtle geometric threadwork and tailored cigarette pants. Minimalist sunlit gallery setting with warm ivory tones, crisp lines, and relaxed editorial sophistication."
              />
              <button
                aria-label="Save to favorites"
                className="fav-btn absolute top-3 right-3 w-9 h-9 rounded-full bg-surface-container-lowest/90 border border-outline-variant flex items-center justify-center text-on-surface hover:border-primary transition-colors duration-300"
                type="button"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  data-icon="favorite"
                >
                  favorite
                </span>
              </button>
              <div className="absolute inset-x-3 bottom-3 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300">
                <button
                  className="w-full py-2.5 px-4 bg-primary text-on-primary rounded-lg font-label-md text-label-md uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-primary-container transition-colors"
                  type="button"
                >
                  <span
                    className="material-symbols-outlined text-[16px]"
                    data-icon="checkroom"
                  >
                    checkroom
                  </span>
                  Quick Try-On
                </button>
              </div>
            </div>
            <div className="p-4 flex flex-col flex-1 justify-between">
              <div>
                <p className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                  Agha Noor
                </p>
                <h2 className="font-headline-sm text-headline-sm text-on-surface mt-1">
                  Safa Cotton-Net Pret
                </h2>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-3">
                PKR 16,200 · $58
              </p>
            </div>
          </article>
        </section>
      </main>

      <footer className="w-full bg-surface dark:bg-inverse-surface border-t border-outline-variant dark:border-outline">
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

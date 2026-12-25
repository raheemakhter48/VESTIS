"use client";
import Link from "next/link";
import { useScreen } from "../use-screen";
import connect from "./collections-mobile.events";
import { VestisLogo } from "../vestis-logo";
export default function CollectionsMobile() {
  useScreen(connect, "collections-mobile");
  return (
    <div className="design collections-mobile bg-surface text-on-surface antialiased min-h-screen flex justify-center">
      <div className="w-full max-w-full min-h-screen bg-surface flex flex-col relative pb-20">
        <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-sm px-4 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-headline-md text-headline-md text-on-surface tracking-tight font-bold">
              <VestisLogo size="md" />
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              aria-label="Saved looks"
              className="w-9 h-9 flex items-center justify-center rounded-lg text-on-surface hover:text-secondary transition-colors duration-300"
            >
              <span className="material-symbols-outlined text-[20px]">
                bookmark
              </span>
            </button>
            <button
              aria-label="Shopping bag"
              className="w-9 h-9 flex items-center justify-center rounded-lg text-on-surface hover:text-secondary transition-colors duration-300 relative"
            >
              <span className="material-symbols-outlined text-[20px]">
                shopping_bag
              </span>
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-secondary"></span>
            </button>
          </div>
        </header>

        <main className="flex-1 px-4 pt-2 pb-6 space-y-5">
          <section className="space-y-1">
            <p className="font-label-sm text-label-sm text-secondary uppercase">
              Curated Atelier
            </p>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
              Discover Collections
            </h1>
          </section>

          <section>
            <div className="relative flex items-center bg-surface-container-lowest border border-outline-variant rounded-lg focus-within:border-secondary transition-colors duration-300">
              <span className="material-symbols-outlined text-on-surface-variant text-[18px] pl-3.5">
                search
              </span>
              <input
                className="w-full bg-transparent border-none focus:ring-0 font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/70 py-2.5 px-3"
                placeholder="Search silhouettes, fabrics, or designers..."
                type="search"
              />
            </div>
          </section>

          <section aria-label="Product categories">
            <div
              className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
              id="category-pills"
            >
              <button
                className="category-pill shrink-0 px-3.5 py-2 rounded-lg border border-primary bg-primary text-on-primary font-label-md text-label-md transition-colors duration-300 flex items-center gap-1.5"
                data-category="Ready-to-wear"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed"></span>
                Ready-to-wear
              </button>
              <button
                className="category-pill shrink-0 px-3.5 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant font-label-md text-label-md hover:border-primary transition-colors duration-300"
                data-category="Unstitched"
              >
                Unstitched
              </button>
              <button
                className="category-pill shrink-0 px-3.5 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant font-label-md text-label-md hover:border-primary transition-colors duration-300"
                data-category="Luxury pret"
              >
                Luxury pret
              </button>
              <button
                className="category-pill shrink-0 px-3.5 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant font-label-md text-label-md hover:border-primary transition-colors duration-300"
                data-category="Lawn"
              >
                Lawn
              </button>
              <button
                className="category-pill shrink-0 px-3.5 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant font-label-md text-label-md hover:border-primary transition-colors duration-300"
                data-category="Formal wear"
              >
                Formal wear
              </button>
              <button
                className="category-pill shrink-0 px-3.5 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant font-label-md text-label-md hover:border-primary transition-colors duration-300"
                data-category="Bridal"
              >
                Bridal
              </button>
            </div>
          </section>

          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                248 pieces
              </span>
              <button
                aria-expanded="false"
                className="flex items-center gap-2 px-3.5 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-label-md text-label-md hover:border-primary transition-colors duration-300"
                id="filter-toggle-btn"
                type="button"
              >
                <span className="material-symbols-outlined text-[16px]">
                  tune
                </span>
                <span>Filters &amp; Sort</span>
                <span
                  className="material-symbols-outlined text-[16px] transition-transform duration-300"
                  id="filter-chevron"
                >
                  expand_more
                </span>
              </button>
            </div>

            <div
              className="hidden bg-surface-container-lowest border border-outline-variant rounded-lg p-4 space-y-4"
              id="filter-drawer"
            >
              <div className="space-y-2">
                <p className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                  Sort By
                </p>
                <div className="flex flex-wrap gap-2">
                  <button className="px-3 py-1.5 rounded-lg border border-primary bg-surface text-on-surface font-body-sm text-body-sm">
                    Editorial Picks
                  </button>
                  <button className="px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant font-body-sm text-body-sm">
                    Newest
                  </button>
                  <button className="px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant font-body-sm text-body-sm">
                    Price: Low to High
                  </button>
                </div>
              </div>
              <div className="h-px bg-outline-variant/50"></div>
              <div className="space-y-2">
                <p className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                  Fabric
                </p>
                <div className="flex flex-wrap gap-2">
                  <button className="px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant font-body-sm text-body-sm">
                    Raw Silk
                  </button>
                  <button className="px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant font-body-sm text-body-sm">
                    Organza
                  </button>
                  <button className="px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant font-body-sm text-body-sm">
                    Swiss Lawn
                  </button>
                  <button className="px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant font-body-sm text-body-sm">
                    Chiffon
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section aria-label="Product grid" className="grid grid-cols-2 gap-3">
            <article className="bg-surface-container-lowest border border-outline-variant/70 rounded-lg overflow-hidden flex flex-col">
              <div className="relative aspect-[3/4] bg-surface-container-low overflow-hidden">
                <img
                  className="w-full h-full object-cover object-top"
                  src="/stitch/25ca8c7a98fe05c4973f4918.jpg"
                  alt="Editorial full-length portrait of a Pakistani fashion model wearing an ivory raw silk ready-to-wear kurta with delicate champagne gold zardozi embroidery along the neckline and sleeves, paired with wide-leg trousers. Soft diffused studio lighting against a warm ivory minimalist backdrop, evoking luxury heritage couture and quiet architectural elegance."
                />
                <button
                  aria-label="Favorite"
                  className="fav-btn absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-surface/85 backdrop-blur-sm flex items-center justify-center text-on-surface hover:text-secondary transition-colors duration-300"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    favorite
                  </span>
                </button>
              </div>
              <div className="p-3 flex-1 flex flex-col justify-between space-y-2.5">
                <div className="space-y-0.5">
                  <p className="font-label-sm text-label-sm text-secondary uppercase">
                    VESTIS
                  </p>
                  <h2 className="font-headline-sm text-body-md font-medium text-on-surface leading-snug line-clamp-1">
                    Zari Ivory Silk Kurta
                  </h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    PKR 24,500
                  </p>
                </div>
                <button className="try-on-btn w-full py-2 px-3 rounded-lg bg-primary text-on-primary font-label-md text-label-md uppercase hover:bg-primary-container transition-colors duration-300">
                  Quick Try-On
                </button>
              </div>
            </article>

            <article className="bg-surface-container-lowest border border-outline-variant/70 rounded-lg overflow-hidden flex flex-col">
              <div className="relative aspect-[3/4] bg-surface-container-low overflow-hidden">
                <img
                  className="w-full h-full object-cover object-top"
                  src="/stitch/d9e4da03b246b1c171e48688.jpg"
                  alt="High-fashion editorial portrait of a Pakistani model in a sage green luxury pret organza ensemble with intricate silver tilla work and a sheer flowing dupatta. Shot in a minimalist sunlit atelier with warm ivory walls, soft shadows, and refined editorial minimalism."
                />
                <button
                  aria-label="Favorite"
                  className="fav-btn absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-surface/85 backdrop-blur-sm flex items-center justify-center text-on-surface hover:text-secondary transition-colors duration-300"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    favorite
                  </span>
                </button>
              </div>
              <div className="p-3 flex-1 flex flex-col justify-between space-y-2.5">
                <div className="space-y-0.5">
                  <p className="font-label-sm text-label-sm text-secondary uppercase">
                    VESTIS
                  </p>
                  <h2 className="font-headline-sm text-body-md font-medium text-on-surface leading-snug line-clamp-1">
                    Meher Organza Set
                  </h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    PKR 32,000
                  </p>
                </div>
                <button className="try-on-btn w-full py-2 px-3 rounded-lg bg-primary text-on-primary font-label-md text-label-md uppercase hover:bg-primary-container transition-colors duration-300">
                  Quick Try-On
                </button>
              </div>
            </article>

            <article className="bg-surface-container-lowest border border-outline-variant/70 rounded-lg overflow-hidden flex flex-col">
              <div className="relative aspect-[3/4] bg-surface-container-low overflow-hidden">
                <img
                  className="w-full h-full object-cover object-top"
                  src="/stitch/dcec504ecf53cc6c4f7c09f0.jpg"
                  alt="Editorial fashion photograph of a Pakistani model wearing a tailored charcoal black formal wear peshwas with subtle antique gold marori embroidery. Clean architectural studio setting with warm ivory tones, soft natural key light, and timeless luxury aesthetic."
                />
                <button
                  aria-label="Favorite"
                  className="fav-btn absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-surface/85 backdrop-blur-sm flex items-center justify-center text-on-surface hover:text-secondary transition-colors duration-300"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    favorite
                  </span>
                </button>
              </div>
              <div className="p-3 flex-1 flex flex-col justify-between space-y-2.5">
                <div className="space-y-0.5">
                  <p className="font-label-sm text-label-sm text-secondary uppercase">
                    VESTIS
                  </p>
                  <h2 className="font-headline-sm text-body-md font-medium text-on-surface leading-snug line-clamp-1">
                    Shabnam Formal Peshwas
                  </h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    PKR 48,900
                  </p>
                </div>
                <button className="try-on-btn w-full py-2 px-3 rounded-lg bg-primary text-on-primary font-label-md text-label-md uppercase hover:bg-primary-container transition-colors duration-300">
                  Quick Try-On
                </button>
              </div>
            </article>

            <article className="bg-surface-container-lowest border border-outline-variant/70 rounded-lg overflow-hidden flex flex-col">
              <div className="relative aspect-[3/4] bg-surface-container-low overflow-hidden">
                <img
                  className="w-full h-full object-cover object-top"
                  src="/stitch/a68e8d8d7e89007cb94eb91f.jpg"
                  alt="Minimalist editorial portrait of a Pakistani model wearing a three-piece unstitched Swiss lawn suit in warm sand and muted terracotta botanical prints with a delicate chiffon dupatta. Soft daylight, warm ivory studio background, clean luxury fashion lookbook style."
                />
                <button
                  aria-label="Favorite"
                  className="fav-btn absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-surface/85 backdrop-blur-sm flex items-center justify-center text-on-surface hover:text-secondary transition-colors duration-300"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    favorite
                  </span>
                </button>
              </div>
              <div className="p-3 flex-1 flex flex-col justify-between space-y-2.5">
                <div className="space-y-0.5">
                  <p className="font-label-sm text-label-sm text-secondary uppercase">
                    VESTIS
                  </p>
                  <h2 className="font-headline-sm text-body-md font-medium text-on-surface leading-snug line-clamp-1">
                    Noor Swiss Lawn 3-Pc
                  </h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    PKR 12,800
                  </p>
                </div>
                <button className="try-on-btn w-full py-2 px-3 rounded-lg bg-primary text-on-primary font-label-md text-label-md uppercase hover:bg-primary-container transition-colors duration-300">
                  Quick Try-On
                </button>
              </div>
            </article>

            <article className="bg-surface-container-lowest border border-outline-variant/70 rounded-lg overflow-hidden flex flex-col">
              <div className="relative aspect-[3/4] bg-surface-container-low overflow-hidden">
                <img
                  className="w-full h-full object-cover object-top"
                  src="/stitch/a076009efe2d29be74162124.jpg"
                  alt="Luxury Pakistani bridal couture portrait featuring a model in a deep crimson and champagne gold hand-embellished lehenga choli with a gossamer net dupatta. Editorial studio lighting, warm ivory background, restrained luxury and high-fashion poise."
                />
                <button
                  aria-label="Favorite"
                  className="fav-btn absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-surface/85 backdrop-blur-sm flex items-center justify-center text-on-surface hover:text-secondary transition-colors duration-300"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    favorite
                  </span>
                </button>
              </div>
              <div className="p-3 flex-1 flex flex-col justify-between space-y-2.5">
                <div className="space-y-0.5">
                  <p className="font-label-sm text-label-sm text-secondary uppercase">
                    VESTIS
                  </p>
                  <h2 className="font-headline-sm text-body-md font-medium text-on-surface leading-snug line-clamp-1">
                    Rani Crimson Bridal
                  </h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    PKR 165,000
                  </p>
                </div>
                <button className="try-on-btn w-full py-2 px-3 rounded-lg bg-primary text-on-primary font-label-md text-label-md uppercase hover:bg-primary-container transition-colors duration-300">
                  Quick Try-On
                </button>
              </div>
            </article>

            <article className="bg-surface-container-lowest border border-outline-variant/70 rounded-lg overflow-hidden flex flex-col">
              <div className="relative aspect-[3/4] bg-surface-container-low overflow-hidden">
                <img
                  className="w-full h-full object-cover object-top"
                  src="/stitch/6ad5e3ea90e7b30c43215620.jpg"
                  alt="Editorial fashion photograph of a Pakistani model in a pearl white chikankari ready-to-wear tunic with delicate lace inserts and straight cigarette pants. Soft high-key studio lighting on warm ivory backdrop, minimalist luxury aesthetic."
                />
                <button
                  aria-label="Favorite"
                  className="fav-btn absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-surface/85 backdrop-blur-sm flex items-center justify-center text-on-surface hover:text-secondary transition-colors duration-300"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    favorite
                  </span>
                </button>
              </div>
              <div className="p-3 flex-1 flex flex-col justify-between space-y-2.5">
                <div className="space-y-0.5">
                  <p className="font-label-sm text-label-sm text-secondary uppercase">
                    VESTIS
                  </p>
                  <h2 className="font-headline-sm text-body-md font-medium text-on-surface leading-snug line-clamp-1">
                    Sadaf Chikankari Tunic
                  </h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    PKR 16,200
                  </p>
                </div>
                <button className="try-on-btn w-full py-2 px-3 rounded-lg bg-primary text-on-primary font-label-md text-label-md uppercase hover:bg-primary-container transition-colors duration-300">
                  Quick Try-On
                </button>
              </div>
            </article>
          </section>
        </main>

        <nav
          aria-label="Primary navigation"
          className="fixed bottom-0 w-full max-w-full z-30 bg-surface-container-lowest/95 backdrop-blur-md shadow-[0_-4px_20px_rgba(17,17,17,0.03)] px-2 py-2.5 flex items-center justify-around"
        >
          <a
            className="flex flex-col items-center gap-0.5 text-primary"
            href="#"
          >
            <span
              className="material-symbols-outlined text-[20px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              explore
            </span>
            <span className="font-label-sm text-label-sm">Discover</span>
          </a>
          <Link
            className="flex flex-col items-center gap-0.5 text-on-surface-variant hover:text-primary transition-colors duration-300"
            href="/studio"
          >
            <span className="material-symbols-outlined text-[20px]">
              checkroom
            </span>
            <span className="font-label-sm text-label-sm">Virtual Try-On</span>
          </Link>
          <Link
            className="flex flex-col items-center gap-0.5 text-on-surface-variant hover:text-primary transition-colors duration-300"
            href="/collections"
          >
            <span className="material-symbols-outlined text-[20px]">
              grid_view
            </span>
            <span className="font-label-sm text-label-sm">Collections</span>
          </Link>
          <Link
            className="flex flex-col items-center gap-0.5 text-on-surface-variant hover:text-primary transition-colors duration-300"
            href="/wardrobe"
          >
            <span className="material-symbols-outlined text-[20px]">style</span>
            <span className="font-label-sm text-label-sm">My Wardrobe</span>
          </Link>
          <a
            className="flex flex-col items-center gap-0.5 text-on-surface-variant hover:text-primary transition-colors duration-300"
            href="#"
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

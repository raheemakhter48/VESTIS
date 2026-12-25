"use client";
import Link from "next/link";
import { useScreen } from "../use-screen";
import connect from "./wardrobe.events";
import { VestisLogo } from "../vestis-logo";
export default function Wardrobe() {
  useScreen(connect, "wardrobe");
  return (
    <div className="design wardrobe bg-background text-on-surface antialiased min-h-screen flex flex-col selection:bg-secondary-container selection:text-on-secondary-fixed">
      <header className="bg-surface dark:bg-inverse-surface sticky top-0 z-40 w-full">
        <nav className="flex justify-between items-center w-full max-w-7xl mx-auto px-4 md:px-8 py-4">
          <Link
            className="font-headline-md text-headline-md text-on-surface dark:text-inverse-on-surface tracking-tight font-bold"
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
              className="text-primary dark:text-inverse-primary border-b border-primary dark:border-inverse-primary pb-1 font-label-md text-label-md transition-colors duration-300"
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
            aria-label="Open navigation"
            className="md:hidden text-on-surface p-1"
            id="mobile-menu-btn"
            type="button"
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
        </nav>

        <div
          className="hidden md:hidden bg-surface-container-lowest border-b border-outline-variant px-6 py-4 space-y-3"
          id="mobile-menu"
        >
          <Link
            className="block text-on-surface-variant font-label-md text-label-md py-1"
            href="/"
          >
            Discover
          </Link>
          <Link
            className="block text-on-surface-variant font-label-md text-label-md py-1"
            href="/studio"
          >
            Virtual Try-On
          </Link>
          <Link
            className="block text-on-surface-variant font-label-md text-label-md py-1"
            href="/collections"
          >
            Collections
          </Link>
          <Link
            className="block text-primary font-label-md text-label-md py-1 border-l-2 border-primary pl-3"
            href="/wardrobe"
          >
            My Wardrobe
          </Link>
          <a
            className="block text-on-surface-variant font-label-md text-label-md py-1"
            href="#"
          >
            Profile
          </a>
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 pt-10 pb-20">
        <section className="mb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-outline-variant">
            <div className="max-w-2xl">
              <p className="font-label-sm text-label-sm text-secondary uppercase tracking-widest mb-3">
                Personal Atelier Archive
              </p>
              <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-3">
                My Digital Wardrobe
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Curate your saved Pakistani couture try-on portraits, favorite
                artisanal garments, and bespoke outfit combinations in one
                private gallery.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-outline-variant rounded-lg font-label-md text-label-md text-on-surface hover:border-primary transition-colors duration-300"
                type="button"
              >
                <span className="material-symbols-outlined text-[18px]">
                  photo_camera
                </span>
                <span>Manage Photo</span>
              </button>
              <Link
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-on-primary rounded-lg font-label-md text-label-md hover:bg-primary-container transition-colors duration-300"
                href="/upload"
              >
                <span className="material-symbols-outlined text-[18px]">
                  add
                </span>
                <span>New Try-On</span>
              </Link>
            </div>
          </div>

          <div
            aria-label="Wardrobe categories"
            className="flex items-center gap-6 md:gap-8 overflow-x-auto no-scrollbar pt-5 border-b border-outline-variant"
            role="tablist"
          >
            <button
              aria-selected="true"
              className="tab-btn whitespace-nowrap pb-3.5 border-b-2 border-primary text-primary font-label-md text-label-md transition-colors duration-300"
              data-tab="saved-looks"
              role="tab"
              type="button"
            >
              Saved Looks
            </button>
            <button
              aria-selected="false"
              className="tab-btn whitespace-nowrap pb-3.5 border-b-2 border-transparent text-on-surface-variant hover:text-primary font-label-md text-label-md transition-colors duration-300"
              data-tab="favorite-products"
              role="tab"
              type="button"
            >
              Favorite Products
            </button>
            <button
              aria-selected="false"
              className="tab-btn whitespace-nowrap pb-3.5 border-b-2 border-transparent text-on-surface-variant hover:text-primary font-label-md text-label-md transition-colors duration-300"
              data-tab="recently-generated"
              role="tab"
              type="button"
            >
              Recently Generated
            </button>
            <button
              aria-selected="false"
              className="tab-btn whitespace-nowrap pb-3.5 border-b-2 border-transparent text-on-surface-variant hover:text-primary font-label-md text-label-md transition-colors duration-300"
              data-tab="previous-results"
              role="tab"
              type="button"
            >
              Previous Try-On Results
            </button>
            <button
              aria-selected="false"
              className="tab-btn whitespace-nowrap pb-3.5 border-b-2 border-transparent text-on-surface-variant hover:text-primary font-label-md text-label-md transition-colors duration-300"
              data-tab="outfit-collections"
              role="tab"
              type="button"
            >
              Outfit Collections
            </button>
          </div>
        </section>

        <section
          className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6"
          id="wardrobe-grid"
        >
          <article
            className="wardrobe-card break-inside-avoid bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden group transition-colors duration-300 hover:border-secondary"
            data-category="saved-looks recently-generated"
          >
            <div className="relative aspect-[3/4] bg-surface-container-low overflow-hidden">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                src="/stitch/ae7669067b481eae53da1eb6.jpg"
                alt="Editorial full-length portrait of a South Asian woman in a luxury ivory and champagne gold embroidered Pakistani Anarkali suit with delicate organza dupatta, standing in a sunlit minimalist atelier with warm ivory walls and soft natural shadows, high-fashion lookbook photography, serene poise."
              />
              <div className="absolute top-3 left-3 bg-surface/90 backdrop-blur-sm px-2.5 py-1 rounded border border-outline-variant">
                <span className="font-label-sm text-label-sm text-secondary uppercase">
                  AI Try-On
                </span>
              </div>
              <button
                aria-label="Delete Preview"
                className="delete-btn absolute top-3 right-3 bg-surface/90 backdrop-blur-sm p-1.5 rounded border border-outline-variant text-on-surface-variant hover:text-error hover:border-error transition-colors duration-300"
                title="Delete Preview"
                type="button"
              >
                <span className="material-symbols-outlined text-[16px] block">
                  close
                </span>
              </button>
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  Zari Ivory Anarkali
                </h2>
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase pt-1">
                  Size M
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">
                Atelier Hussain Rehar • Raw Silk &amp; Organza
              </p>
              <div className="flex items-center justify-between pt-3 border-t border-outline-variant">
                <div className="flex items-center gap-3">
                  <button
                    className="action-toast inline-flex items-center gap-1 font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
                    data-message="Portrait downloaded to device"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      download
                    </span>
                    <span>Download</span>
                  </button>
                  <button
                    className="action-toast inline-flex items-center gap-1 font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
                    data-message="Look link copied to clipboard"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      share
                    </span>
                    <span>Share</span>
                  </button>
                </div>
                <a
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-primary text-on-primary rounded font-label-sm text-label-sm uppercase hover:bg-primary-container transition-colors"
                  href="#"
                >
                  <span>Try On</span>
                </a>
              </div>
            </div>
          </article>

          <article
            className="wardrobe-card break-inside-avoid bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden group transition-colors duration-300 hover:border-secondary"
            data-category="favorite-products outfit-collections"
          >
            <div className="relative aspect-[4/5] bg-surface-container-low overflow-hidden">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                src="/stitch/6b6ad268f09f9b7946df8d90.jpg"
                alt="Minimalist fashion editorial photograph of a deep charcoal and antique gold Pakistani velvet shawl draped over a tailored kurta, warm ivory studio backdrop, soft diffused natural light, luxury heritage craftsmanship aesthetic, crisp fabric texture."
              />
              <div className="absolute top-3 left-3 bg-surface/90 backdrop-blur-sm px-2.5 py-1 rounded border border-outline-variant">
                <span className="font-label-sm text-label-sm text-on-surface uppercase">
                  Saved Garment
                </span>
              </div>
              <button
                aria-label="Delete Preview"
                className="delete-btn absolute top-3 right-3 bg-surface/90 backdrop-blur-sm p-1.5 rounded border border-outline-variant text-on-surface-variant hover:text-error hover:border-error transition-colors duration-300"
                title="Delete Preview"
                type="button"
              >
                <span className="material-symbols-outlined text-[16px] block">
                  close
                </span>
              </button>
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  Noor Velvet Shawl Set
                </h2>
                <span className="font-label-sm text-label-sm text-secondary uppercase pt-1">
                  PKR 48,500
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">
                Sana Safinaz Couture • Winter Heritage
              </p>
              <div className="flex items-center justify-between pt-3 border-t border-outline-variant">
                <div className="flex items-center gap-3">
                  <button
                    className="action-toast inline-flex items-center gap-1 font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
                    data-message="Garment card saved"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      download
                    </span>
                    <span>Download</span>
                  </button>
                  <button
                    className="action-toast inline-flex items-center gap-1 font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
                    data-message="Product link copied"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      share
                    </span>
                    <span>Share</span>
                  </button>
                </div>
                <a
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-primary text-on-primary rounded font-label-sm text-label-sm uppercase hover:bg-primary-container transition-colors"
                  href="#"
                >
                  <span>Try On</span>
                </a>
              </div>
            </div>
          </article>

          <article
            className="wardrobe-card break-inside-avoid bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden group transition-colors duration-300 hover:border-secondary"
            data-category="saved-looks previous-results"
          >
            <div className="relative aspect-[3/4] bg-surface-container-low overflow-hidden">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                src="/stitch/fbcd8723b0baa1d013adfdb8.jpg"
                alt="High-fashion editorial portrait of a Pakistani woman wearing a blush champagne tissuegharara and intricately hand-embellished short kurti, standing in a serene warm ivory architectural gallery with soft sunlight, luxury bridal couture lookbook style."
              />
              <div className="absolute top-3 left-3 bg-surface/90 backdrop-blur-sm px-2.5 py-1 rounded border border-outline-variant">
                <span className="font-label-sm text-label-sm text-secondary uppercase">
                  AI Try-On
                </span>
              </div>
              <button
                aria-label="Delete Preview"
                className="delete-btn absolute top-3 right-3 bg-surface/90 backdrop-blur-sm p-1.5 rounded border border-outline-variant text-on-surface-variant hover:text-error hover:border-error transition-colors duration-300"
                title="Delete Preview"
                type="button"
              >
                <span className="material-symbols-outlined text-[16px] block">
                  close
                </span>
              </button>
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  Gulnar Tissue Gharara
                </h2>
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase pt-1">
                  Size S
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">
                Elan Bridal • Hand-worked Zardozi
              </p>
              <div className="flex items-center justify-between pt-3 border-t border-outline-variant">
                <div className="flex items-center gap-3">
                  <button
                    className="action-toast inline-flex items-center gap-1 font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
                    data-message="Portrait downloaded to device"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      download
                    </span>
                    <span>Download</span>
                  </button>
                  <button
                    className="action-toast inline-flex items-center gap-1 font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
                    data-message="Look link copied to clipboard"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      share
                    </span>
                    <span>Share</span>
                  </button>
                </div>
                <a
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-primary text-on-primary rounded font-label-sm text-label-sm uppercase hover:bg-primary-container transition-colors"
                  href="#"
                >
                  <span>Try On</span>
                </a>
              </div>
            </div>
          </article>

          <article
            className="wardrobe-card break-inside-avoid bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden group transition-colors duration-300 hover:border-secondary"
            data-category="recently-generated previous-results"
          >
            <div className="relative aspect-[4/5] bg-surface-container-low overflow-hidden">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                src="/stitch/5a001335fd4c6e3ef327da49.jpg"
                alt="Minimalist editorial studio portrait of a South Asian model wearing a crisp off-white chikankari cotton kurta with subtle tonal embroidery and wide-leg trousers, warm ivory background, soft natural window lighting, quiet luxury aesthetic."
              />
              <div className="absolute top-3 left-3 bg-surface/90 backdrop-blur-sm px-2.5 py-1 rounded border border-outline-variant">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                  2h Ago
                </span>
              </div>
              <button
                aria-label="Delete Preview"
                className="delete-btn absolute top-3 right-3 bg-surface/90 backdrop-blur-sm p-1.5 rounded border border-outline-variant text-on-surface-variant hover:text-error hover:border-error transition-colors duration-300"
                title="Delete Preview"
                type="button"
              >
                <span className="material-symbols-outlined text-[16px] block">
                  close
                </span>
              </button>
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  Sadaf Chikankari Kurta
                </h2>
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase pt-1">
                  Size M
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">
                Khaadi Khas • Handloom Cotton
              </p>
              <div className="flex items-center justify-between pt-3 border-t border-outline-variant">
                <div className="flex items-center gap-3">
                  <button
                    className="action-toast inline-flex items-center gap-1 font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
                    data-message="Portrait downloaded to device"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      download
                    </span>
                    <span>Download</span>
                  </button>
                  <button
                    className="action-toast inline-flex items-center gap-1 font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
                    data-message="Look link copied to clipboard"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      share
                    </span>
                    <span>Share</span>
                  </button>
                </div>
                <a
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-primary text-on-primary rounded font-label-sm text-label-sm uppercase hover:bg-primary-container transition-colors"
                  href="#"
                >
                  <span>Try On</span>
                </a>
              </div>
            </div>
          </article>

          <article
            className="wardrobe-card break-inside-avoid bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden group transition-colors duration-300 hover:border-secondary"
            data-category="saved-looks outfit-collections"
          >
            <div className="relative aspect-[3/4] bg-surface-container-low overflow-hidden">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                src="/stitch/bd9408a8b22192886f4420c8.jpg"
                alt="Editorial fashion photograph of a Pakistani woman in an emerald and antique gold silk peshwas with sheer organza dupatta, warm ivory gallery setting, architectural shadows, refined luxury evening wear lookbook."
              />
              <div className="absolute top-3 left-3 bg-surface/90 backdrop-blur-sm px-2.5 py-1 rounded border border-outline-variant">
                <span className="font-label-sm text-label-sm text-secondary uppercase">
                  Festive Edit
                </span>
              </div>
              <button
                aria-label="Delete Preview"
                className="delete-btn absolute top-3 right-3 bg-surface/90 backdrop-blur-sm p-1.5 rounded border border-outline-variant text-on-surface-variant hover:text-error hover:border-error transition-colors duration-300"
                title="Delete Preview"
                type="button"
              >
                <span className="material-symbols-outlined text-[16px] block">
                  close
                </span>
              </button>
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  Mahira Silk Peshwas
                </h2>
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase pt-1">
                  Size M
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">
                Faraz Manan • Pure Katan Silk
              </p>
              <div className="flex items-center justify-between pt-3 border-t border-outline-variant">
                <div className="flex items-center gap-3">
                  <button
                    className="action-toast inline-flex items-center gap-1 font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
                    data-message="Portrait downloaded to device"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      download
                    </span>
                    <span>Download</span>
                  </button>
                  <button
                    className="action-toast inline-flex items-center gap-1 font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
                    data-message="Look link copied to clipboard"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      share
                    </span>
                    <span>Share</span>
                  </button>
                </div>
                <a
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-primary text-on-primary rounded font-label-sm text-label-sm uppercase hover:bg-primary-container transition-colors"
                  href="#"
                >
                  <span>Try On</span>
                </a>
              </div>
            </div>
          </article>

          <article
            className="wardrobe-card break-inside-avoid bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden group transition-colors duration-300 hover:border-secondary"
            data-category="favorite-products"
          >
            <div className="relative aspect-[4/5] bg-surface-container-low overflow-hidden">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                src="/stitch/155f92cb77d6e98250241b7f.jpg"
                alt="Clean editorial product photograph of a champagne gold Pakistani jamawar waistcoat and tailored ivory silk ensemble on a minimalist mannequin against a warm ivory studio wall, soft natural lighting, luxury menswear and womenswear atelier."
              />
              <div className="absolute top-3 left-3 bg-surface/90 backdrop-blur-sm px-2.5 py-1 rounded border border-outline-variant">
                <span className="font-label-sm text-label-sm text-on-surface uppercase">
                  Saved Garment
                </span>
              </div>
              <button
                aria-label="Delete Preview"
                className="delete-btn absolute top-3 right-3 bg-surface/90 backdrop-blur-sm p-1.5 rounded border border-outline-variant text-on-surface-variant hover:text-error hover:border-error transition-colors duration-300"
                title="Delete Preview"
                type="button"
              >
                <span className="material-symbols-outlined text-[16px] block">
                  close
                </span>
              </button>
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  Jamawar Heritage Ensemble
                </h2>
                <span className="font-label-sm text-label-sm text-secondary uppercase pt-1">
                  PKR 62,000
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">
                Rizwan Beyg • Woven Brocade
              </p>
              <div className="flex items-center justify-between pt-3 border-t border-outline-variant">
                <div className="flex items-center gap-3">
                  <button
                    className="action-toast inline-flex items-center gap-1 font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
                    data-message="Garment card saved"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      download
                    </span>
                    <span>Download</span>
                  </button>
                  <button
                    className="action-toast inline-flex items-center gap-1 font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
                    data-message="Product link copied"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      share
                    </span>
                    <span>Share</span>
                  </button>
                </div>
                <a
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-primary text-on-primary rounded font-label-sm text-label-sm uppercase hover:bg-primary-container transition-colors"
                  href="#"
                >
                  <span>Try On</span>
                </a>
              </div>
            </div>
          </article>
        </section>
      </main>

      <div
        className="fixed bottom-6 right-6 z-50 hidden bg-primary-container text-on-primary px-5 py-3 rounded-lg border border-outline-variant font-body-sm text-body-sm transition-opacity duration-300"
        id="toast"
      >
        <span id="toast-text">Action completed</span>
      </div>

      <footer className="bg-surface dark:bg-inverse-surface border-t border-outline-variant dark:border-outline w-full mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-7xl mx-auto px-8 py-8 gap-4">
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6">
            <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface">
              <VestisLogo size="sm" />
            </span>
            <p className="font-body-sm text-body-sm text-on-surface-variant dark:text-inverse-on-surface">
              © 2025 VESTIS. All rights reserved.
            </p>
          </div>
          <div className="flex items-center gap-6">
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
          </div>
        </div>
      </footer>
    </div>
  );
}

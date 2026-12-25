"use client";
import Link from "next/link";
import { toggleErrorState, retryGeneration } from "./generation.actions";
import { useScreen } from "../use-screen";
import connect from "./generation.events";
import { VestisLogo } from "../vestis-logo";
export default function Generation() {
  useScreen(connect, "generation");
  return (
    <div className="design generation bg-surface text-on-surface min-h-screen flex flex-col antialiased selection:bg-secondary-container selection:text-on-secondary-fixed">
      <header className="bg-surface dark:bg-inverse-surface border-b border-outline-variant dark:border-outline sticky top-0 z-30 w-full">
        <nav className="flex justify-between items-center w-full max-w-7xl mx-auto px-8 py-4">
          <Link
            className="font-headline-md text-headline-md text-on-surface dark:text-inverse-on-surface tracking-tight"
            href="/"
          >
            <VestisLogo size="md" />
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link
              className="text-on-surface-variant dark:text-inverse-on-surface font-label-md text-label-md uppercase tracking-widest hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
              href="/"
            >
              Discover
            </Link>
            <Link
              className="text-primary dark:text-inverse-primary border-b border-primary dark:border-inverse-primary pb-1 font-label-md text-label-md uppercase tracking-widest hover:text-primary dark:hover:text-inverse-primary transition-colors duration-300"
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
          </div>
          <button
            aria-label="Open menu"
            className="md:hidden text-on-surface"
            type="button"
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
        </nav>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <div className="mb-8 md:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-outline-variant pb-6">
          <div>
            <p className="font-label-md text-label-md uppercase text-secondary tracking-widest mb-2">
              Atelier AI Synthesis
            </p>
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Tailoring Your Silhouette
            </h1>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
            Our bespoke vision model is mapping fabric drape, natural lighting,
            and intricate embroidery onto your portrait.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <section className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-lg p-4 md:p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative">
              <div className="relative overflow-hidden rounded border border-outline-variant bg-surface-container-low">
                <div className="aspect-[3/4] w-full relative overflow-hidden">
                  <img
                    className="w-full h-full object-cover"
                    src="/stitch/4c4be34a969cd5b2a79d7b73.jpg"
                    alt="Full-body editorial studio portrait of a South Asian woman standing in a relaxed, natural pose wearing minimalist cream linen loungewear against a soft warm ivory backdrop. High-key diffused studio lighting, crisp architectural shadows, luxury fashion lookbook aesthetic, warm ivory and muted charcoal palette."
                  />
                  <div className="shimmer-overlay absolute inset-0 pointer-events-none"></div>
                </div>
                <div className="px-4 py-3 bg-surface-container-lowest border-t border-outline-variant flex items-center justify-between">
                  <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                    Your Portrait
                  </span>
                  <span className="font-body-sm text-body-sm text-secondary flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">
                      check_circle
                    </span>
                    Aligned
                  </span>
                </div>
              </div>

              <div className="hidden sm:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-surface-container-lowest border border-secondary-fixed-dim items-center justify-center">
                <span className="material-symbols-outlined text-secondary text-[18px] pulse-indicator">
                  auto_awesome
                </span>
              </div>

              <div className="relative overflow-hidden rounded border border-outline-variant bg-surface-container-low">
                <div className="aspect-[3/4] w-full relative overflow-hidden">
                  <img
                    className="w-full h-full object-cover"
                    src="/stitch/7e7506f3c5c858a4d690f03f.jpg"
                    alt="Editorial flat-lay and mannequin detail of an exquisite Pakistani embroidered ivory raw silk kurta set featuring delicate champagne gold zardozi, resham, and tilla needlework along the neckline and dupatta border. Soft warm ivory studio background, luxury heritage fashion photography, crisp textile detail."
                  />
                  <div
                    className="shimmer-overlay absolute inset-0 pointer-events-none"
                    style={{ animationDelay: "0.6s" }}
                  ></div>
                </div>
                <div className="px-4 py-3 bg-surface-container-lowest border-t border-outline-variant flex items-center justify-between">
                  <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                    Zardozi Raw Silk Kurta
                  </span>
                  <span className="font-body-sm text-body-sm text-secondary">
                    Ivory &amp; Gold
                  </span>
                </div>
              </div>
            </div>
          </section>

          <aside className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-lg p-6 md:p-8 flex flex-col justify-between gap-8">
            <div>
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-outline-variant">
                <span className="font-label-md text-label-md uppercase text-on-surface">
                  Generation Status
                </span>
                <span className="inline-flex items-center gap-2 font-label-sm text-label-sm uppercase text-secondary">
                  <span className="w-2 h-2 rounded-full bg-secondary pulse-indicator"></span>
                  In Progress
                </span>
              </div>

              <ol className="space-y-4" id="status-steps">
                <li className="flex items-start gap-3 py-2">
                  <span className="material-symbols-outlined text-secondary text-[20px] mt-0.5">
                    check_circle
                  </span>
                  <div>
                    <p className="font-body-md text-body-md text-on-surface">
                      Preparing your photo
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Pose &amp; proportions calibrated
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3 py-2 border-t border-outline-variant pt-4">
                  <span className="material-symbols-outlined text-secondary text-[20px] mt-0.5">
                    check_circle
                  </span>
                  <div>
                    <p className="font-body-md text-body-md text-on-surface">
                      Analyzing the selected garment
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Embroidery weave &amp; silk drape mapped
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3 p-3 -mx-3 rounded bg-surface-container-low border border-secondary-fixed-dim">
                  <span className="material-symbols-outlined text-secondary text-[20px] mt-0.5 pulse-indicator">
                    auto_awesome
                  </span>
                  <div>
                    <p className="font-body-md text-body-md font-medium text-on-surface">
                      Creating your personalized look
                    </p>
                    <p className="font-body-sm text-body-sm text-secondary">
                      Synthesizing natural folds &amp; lighting
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3 py-2 border-t border-outline-variant pt-4 opacity-55">
                  <span className="material-symbols-outlined text-on-surface-variant text-[20px] mt-0.5">
                    radio_button_unchecked
                  </span>
                  <div>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Finalizing your preview
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      High-resolution editorial finish
                    </p>
                  </div>
                </li>
              </ol>

              <div
                className="hidden mt-6 p-4 rounded border border-error bg-error-container/30"
                id="error-recovery-box"
              >
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-error text-[20px] mt-0.5">
                    error_outline
                  </span>
                  <div className="flex-1">
                    <p className="font-body-md text-body-md font-medium text-on-error-container">
                      Synthesis interrupted
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                      We encountered a brief connection issue while rendering
                      your garment drape. Your portrait and selection are saved.
                    </p>
                    <div className="mt-4 flex items-center gap-3">
                      <button
                        className="px-5 py-2.5 bg-primary text-on-primary font-label-md text-label-md uppercase rounded-lg hover:bg-primary-container transition-colors duration-300"
                        onClick={(event) => retryGeneration()}
                        type="button"
                      >
                        Retry Generation
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-outline-variant flex items-center justify-between gap-4">
              <button
                className="px-5 py-2.5 bg-transparent border border-outline-variant text-on-surface font-label-md text-label-md uppercase rounded-lg hover:border-primary transition-colors duration-300"
                type="button"
              >
                Cancel
              </button>
              <button
                className="font-body-sm text-body-sm text-on-surface-variant hover:text-secondary underline underline-offset-4 transition-colors duration-300"
                onClick={(event) => toggleErrorState()}
                type="button"
              >
                Simulate error state
              </button>
            </div>
          </aside>
        </div>
      </main>

      <footer className="bg-surface dark:bg-inverse-surface border-t border-outline-variant dark:border-outline w-full mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-7xl mx-auto px-8 py-8 gap-4">
          <p className="font-body-sm text-body-sm text-on-surface-variant dark:text-inverse-on-surface">
            © 2025 VESTIS. All rights reserved.
          </p>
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

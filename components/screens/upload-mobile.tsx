"use client";
import Link from "next/link";
import { useScreen } from "../use-screen";
import { VestisLogo } from "../vestis-logo";
export default function UploadMobile() {
  useScreen(null, "upload-mobile");
  return (
    <div className="design upload-mobile bg-surface text-on-surface antialiased min-h-screen flex flex-col items-center">
      <div className="w-full max-w-full min-h-screen bg-surface flex flex-col relative pb-40">
        <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-sm px-4 py-4 flex items-center justify-between">
          <button
            aria-label="Go back"
            className="w-9 h-9 flex items-center justify-center rounded-lg text-on-surface hover:bg-surface-container-low transition-colors duration-300"
            type="button"
          >
            <span className="material-symbols-outlined text-[20px]">
              arrow_back
            </span>
          </button>
          <span className="font-headline-md text-headline-md text-on-surface tracking-tight">
            <VestisLogo size="md" />
          </span>
          <span className="font-label-md text-label-md text-on-surface-variant">
            02 / 03
          </span>
        </header>
        <main className="flex-1 px-4 pt-2 space-y-6">
          <section className="space-y-2">
            <p className="font-label-sm text-label-sm text-secondary uppercase tracking-widest">
              Virtual Try-On Studio
            </p>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
              Capture Your Silhouette
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Choose a full-length photo to view alongside your selected style.
            </p>
          </section>
          <section className="space-y-3">
            <button
              className="w-full bg-primary text-on-primary rounded-lg py-4 px-6 flex items-center justify-center gap-3 hover:bg-primary-container transition-colors duration-300"
              id="take-photo-btn"
              type="button"
            >
              <span className="material-symbols-outlined text-[20px]">
                photo_camera
              </span>
              <span className="font-label-md text-label-md uppercase tracking-widest">
                Take a Photo
              </span>
            </button>
            <button
              className="w-full bg-surface-container-lowest border border-outline-variant text-on-surface rounded-lg py-3.5 px-6 flex items-center justify-center gap-3 hover:border-on-surface transition-colors duration-300"
              id="choose-library-btn"
              type="button"
            >
              <span className="material-symbols-outlined text-[20px]">
                photo_library
              </span>
              <span className="font-label-md text-label-md uppercase tracking-widest">
                Choose from Library
              </span>
            </button>
          </section>
          <section className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden">
            <div className="relative aspect-[4/5] w-full bg-surface-container-low overflow-hidden">
              <img
                className="w-full h-full object-cover object-top"
                src="/stitch/523f0fac229780976ff9c1c9.jpg"
                alt="A full-body editorial fashion studio photograph of a woman standing in a relaxed, natural front-facing pose with arms slightly away from her sides, wearing minimalist fitted neutral loungewear. The setting is a clean, high-key warm ivory photography studio with soft diffused natural daylight. The aesthetic embodies quiet luxury, architectural minimalism, and heritage fashion poise, using a restrained palette of warm ivory, soft taupe, and obsidian black."
              />
              <div className="absolute top-3 left-3 bg-surface/90 backdrop-blur-sm border border-outline-variant rounded-lg px-2.5 py-1 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                <span className="font-label-sm text-label-sm text-on-surface uppercase tracking-widest">
                  Ideal Pose
                </span>
              </div>
            </div>
            <div className="p-4 space-y-3">
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                Full-Body Positioning Guide
              </h2>
              <ul className="space-y-2.5">
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-secondary text-[18px] mt-0.5">
                    accessibility_new
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Stand 6–8 ft from the camera with your full silhouette
                    visible from head to toe.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-secondary text-[18px] mt-0.5">
                    light_mode
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Choose even, natural daylight against an uncluttered
                    background.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-secondary text-[18px] mt-0.5">
                    check_circle
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Wear fitted clothing so AI can map your exact proportions.
                  </span>
                </li>
              </ul>
            </div>
          </section>
          <section className="space-y-2">
            <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">
              Quality Validation
            </p>
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-surface-container-low border border-outline-variant rounded-lg p-2.5 flex flex-col items-center text-center gap-1">
                <span className="material-symbols-outlined text-secondary text-[18px]">
                  hd
                </span>
                <span className="font-label-sm text-label-sm text-on-surface">
                  HD Ready
                </span>
              </div>
              <div className="bg-surface-container-low border border-outline-variant rounded-lg p-2.5 flex flex-col items-center text-center gap-1">
                <span className="material-symbols-outlined text-secondary text-[18px]">
                  wb_sunny
                </span>
                <span className="font-label-sm text-label-sm text-on-surface">
                  Even Light
                </span>
              </div>
              <div className="bg-surface-container-low border border-outline-variant rounded-lg p-2.5 flex flex-col items-center text-center gap-1">
                <span className="material-symbols-outlined text-secondary text-[18px]">
                  crop_free
                </span>
                <span className="font-label-sm text-label-sm text-on-surface">
                  Full Frame
                </span>
              </div>
            </div>
          </section>
          <section className="bg-surface-container-lowest border border-outline-variant rounded-lg p-4 flex items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="font-label-lg text-label-lg text-on-surface">
                Photo preview consent
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                <span id="photo-message" role="status" className="block"></span>
                <span id="photo-policy">Checking photo settings...</span>
              </p>
            </div>
            <button
              aria-checked="false"
              aria-label="Toggle privacy consent"
              className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full bg-surface-container-highest transition-colors duration-300 focus:outline-none"
              id="privacy-toggle"
              role="switch"
              type="button"
            >
              <span
                className="pointer-events-none inline-block h-5 w-5 translate-y-0.5 rounded-full bg-on-primary transition-transform duration-300"
                id="privacy-knob"
              ></span>
            </button>
          </section>
          <img
            hidden
            id="mobile-preview"
            alt="Your selected photo"
            className="max-h-56 mx-auto object-contain"
          />
        </main>
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-full z-40">
          <div className="px-4 pb-3 pt-2 bg-gradient-to-t from-surface via-surface to-transparent">
            <button
              className="w-full bg-primary text-on-primary rounded-lg py-4 px-6 flex items-center justify-center gap-2 hover:bg-primary-container transition-colors duration-300"
              disabled
              id="continue-btn"
              type="button"
            >
              <span className="font-label-md text-label-md uppercase tracking-widest">
                Continue to Virtual Try-On
              </span>
              <span className="material-symbols-outlined text-[18px]">
                arrow_forward
              </span>
            </button>
          </div>
          <nav
            aria-label="Primary navigation"
            className="bg-surface-container-lowest shadow-[0_-4px_20px_rgba(26,28,26,0.04)] px-2 py-2.5 flex items-center justify-around"
          >
            <Link
              className="flex flex-col items-center gap-1 text-on-surface-variant hover:text-primary transition-colors duration-300 px-2 py-1"
              href="/"
            >
              <span className="material-symbols-outlined text-[20px]">
                explore
              </span>
              <span className="font-label-sm text-label-sm">Discover</span>
            </Link>
            <a
              aria-current="page"
              className="flex flex-col items-center gap-1 text-primary px-2 py-1"
              href="#"
            >
              <span
                className="material-symbols-outlined text-[20px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                checkroom
              </span>
              <span className="font-label-sm text-label-sm">
                Virtual Try-On
              </span>
            </a>
            <Link
              className="flex flex-col items-center gap-1 text-on-surface-variant hover:text-primary transition-colors duration-300 px-2 py-1"
              href="/collections"
            >
              <span className="material-symbols-outlined text-[20px]">
                grid_view
              </span>
              <span className="font-label-sm text-label-sm">Collections</span>
            </Link>
            <Link
              className="flex flex-col items-center gap-1 text-on-surface-variant hover:text-primary transition-colors duration-300 px-2 py-1"
              href="/wardrobe"
            >
              <span className="material-symbols-outlined text-[20px]">
                style
              </span>
              <span className="font-label-sm text-label-sm">My Wardrobe</span>
            </Link>
            <a
              className="flex flex-col items-center gap-1 text-on-surface-variant hover:text-primary transition-colors duration-300 px-2 py-1"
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
    </div>
  );
}

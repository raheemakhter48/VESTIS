"use client";
import Link from "next/link";
import { useScreen } from "../use-screen";
import connect from "./upload.events";
import { VestisLogo } from "../vestis-logo";
export default function Upload() {
  useScreen(connect, "upload");
  return (
    <div className="design upload bg-surface text-on-surface antialiased min-h-screen flex flex-col selection:bg-secondary-container selection:text-on-secondary-container">
      <header className="bg-surface dark:bg-inverse-surface docked full-width top-0 sticky z-40">
        <nav className="flex justify-between items-center w-full max-w-7xl mx-auto px-8 py-4">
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
          </div>
          <div className="md:hidden flex items-center">
            <span className="font-label-md text-label-md text-primary">
              Step 01 / 02
            </span>
          </div>
        </nav>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-14">
        <div className="max-w-2xl mb-10 md:mb-14">
          <p className="font-label-md text-label-md text-secondary uppercase tracking-widest mb-3">
            Atelier Fitting Room
          </p>
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface mb-4">
            Prepare Your Portrait
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Upload a full-length photograph to calibrate your digital
            silhouette. Our AI tailors each garment’s drape, fabric tension, and
            proportions to your exact posture.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <section className="lg:col-span-7 flex flex-col gap-6">
            <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-lg p-6 md:p-8">
              <div
                className="relative border border-dashed border-secondary-fixed-dim bg-surface/60 hover:bg-surface-container-low/50 transition-colors duration-300 rounded-lg min-h-[420px] md:min-h-[480px] flex flex-col items-center justify-center p-6 text-center cursor-pointer overflow-hidden"
                id="drop-zone"
              >
                <div
                  className="flex flex-col items-center max-w-sm"
                  id="upload-empty-state"
                >
                  <div className="w-14 h-14 rounded-full bg-surface-container-low border border-outline-variant/50 flex items-center justify-center mb-5 text-secondary">
                    <span className="material-symbols-outlined text-[28px]">
                      add_a_photo
                    </span>
                  </div>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface mb-2">
                    Drag &amp; drop your portrait
                  </h2>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-6">
                    Supports high-resolution JPG, PNG, or HEIC up to 20MB.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <label
                      className="bg-primary text-on-primary font-label-md text-label-md uppercase px-6 py-3 rounded-lg cursor-pointer hover:bg-primary-container transition-colors duration-300"
                      htmlFor="file-input"
                    >
                      Browse Files
                    </label>
                    <button
                      className="bg-transparent border border-outline-variant text-on-surface font-label-md text-label-md uppercase px-5 py-3 rounded-lg hover:border-primary transition-colors duration-300 inline-flex items-center gap-2"
                      id="camera-btn"
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        photo_camera
                      </span>
                      Take a Photo
                    </button>
                  </div>
                  <input
                    accept="image/*"
                    className="hidden"
                    id="file-input"
                    type="file"
                  />
                </div>

                <div
                  className="hidden w-full h-full flex-col items-center"
                  id="upload-preview-state"
                >
                  <div className="relative w-full max-w-sm aspect-[3/4] rounded-lg overflow-hidden border border-outline-variant/60 bg-surface-container-low mb-5">
                    <img
                      alt="Uploaded full-body portrait preview"
                      className="w-full h-full object-cover"
                      id="preview-image"
                      src="/stitch/82500ebbc4707c73c9f98bc5.jpg"
                    />
                  </div>
                  <button
                    className="bg-transparent border border-outline-variant text-on-surface font-label-md text-label-md uppercase px-5 py-2.5 rounded-lg hover:border-primary transition-colors duration-300 inline-flex items-center gap-2"
                    id="replace-btn"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      refresh
                    </span>
                    Replace Photo
                  </button>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-outline-variant/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">
                  Quality Check
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-low border border-outline-variant/60 font-body-sm text-body-sm text-on-surface">
                    <span className="material-symbols-outlined text-[16px] text-secondary">
                      wb_sunny
                    </span>
                    Good Lighting
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-low border border-outline-variant/60 font-body-sm text-body-sm text-on-surface">
                    <span className="material-symbols-outlined text-[16px] text-secondary">
                      accessibility_new
                    </span>
                    Full-Body Visible
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-low border border-outline-variant/60 font-body-sm text-body-sm text-on-surface">
                    <span className="material-symbols-outlined text-[16px] text-secondary">
                      straighten
                    </span>
                    Clear Pose
                  </span>
                </div>
              </div>
            </div>
          </section>

          <aside className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-lg p-6 md:p-8 flex flex-col gap-6">
              <div>
                <p className="font-label-sm text-label-sm text-secondary uppercase tracking-widest mb-1.5">
                  Reference Standard
                </p>
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  Full-Body Photo Positioning Guide
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center bg-surface-container-low/60 border border-outline-variant/50 rounded-lg p-4">
                <div className="sm:col-span-5 aspect-[3/4] rounded-lg overflow-hidden border border-outline-variant/60 bg-surface-container">
                  <img
                    className="w-full h-full object-cover"
                    src="/stitch/baa9261568ac6a324587762f.jpg"
                    alt="A full-length studio fashion photograph of a model standing upright facing the camera with arms relaxed at sides, wearing fitted minimal beige loungewear against a clean warm ivory background, soft diffused daylight, editorial minimalism."
                  />
                </div>
                <div className="sm:col-span-7 flex flex-col gap-3">
                  <div className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-[18px] text-secondary mt-0.5">
                      check_circle
                    </span>
                    <div>
                      <p className="font-body-md text-body-md font-medium text-on-surface">
                        Head-to-toe framing
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Stand 6–8 feet from the lens with arms slightly away
                        from your torso.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-[18px] text-secondary mt-0.5">
                      check_circle
                    </span>
                    <div>
                      <p className="font-body-md text-body-md font-medium text-on-surface">
                        Even, natural lighting
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Face a soft window or diffused light source; avoid harsh
                        backlighting.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-[18px] text-secondary mt-0.5">
                      check_circle
                    </span>
                    <div>
                      <p className="font-body-md text-body-md font-medium text-on-surface">
                        Fitted attire
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Wear form-fitting clothing so garment drapes map
                        accurately.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-lg bg-surface border border-outline-variant/60">
                <span className="material-symbols-outlined text-[20px] text-secondary shrink-0 mt-0.5">
                  auto_awesome
                </span>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Your photo is uploaded once and reused throughout your
                  session. You can update or remove it at any time from your
                  studio controls.
                </p>
              </div>

              <label className="flex items-start gap-3 cursor-pointer select-none pt-1">
                <input
                  className="mt-0.5 w-4 h-4 rounded border-on-surface-variant text-primary focus:ring-0 focus:ring-offset-0"
                  id="privacy-consent"
                  type="checkbox"
                />
                <span className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  I consent to VESTIS processing my photograph solely for
                  virtual try-on rendering in accordance with the{" "}
                  <a
                    className="text-on-surface underline underline-offset-4 hover:text-secondary transition-colors"
                    href="#"
                  >
                    Privacy Policy
                  </a>
                  .
                </span>
              </label>

              <button
                className="w-full bg-primary text-on-primary font-label-md text-label-md uppercase py-4 px-6 rounded-lg transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-primary-container flex items-center justify-center gap-2"
                disabled
                id="continue-cta"
                type="button"
              >
                <span>Continue to Virtual Try-On</span>
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </button>
            </div>
          </aside>
        </div>
      </main>

      <footer className="bg-surface dark:bg-inverse-surface docked full-width bottom border-t border-outline-variant dark:border-outline mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-7xl mx-auto px-8 py-8 gap-4">
          <div className="flex items-center gap-4">
            <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface">
              <VestisLogo size="sm" />
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant dark:text-inverse-on-surface">
              © 2025 VESTIS. All rights reserved.
            </span>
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

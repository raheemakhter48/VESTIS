"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { clearPortrait } from "./portrait";

const info = {
  Profile:
    "Saved styles belong to this store and browser. Anyone using this browser profile may see them.",
  About:
    "Explore the store catalog, compare saved items and open products in the merchant’s store. Photos and clothing appear side by side. AI fitting is unavailable.",
  Privacy:
    "Saved product IDs stay in this browser. The service records product views, saves and store clicks. Photo previews are local unless you explicitly consent to a private upload. Uploaded previews expire after 30 minutes and are queued for deletion. Signed links last up to two minutes.",
  Terms:
    "Use only photographs you have permission to use. A side-by-side preview cannot predict fit. Confirm sizes, stock, prices and return conditions with the merchant before purchase.",
  Contact:
    "For order, shipping and product questions, contact the store where you purchased your item.",
};
type Panel = keyof typeof info;
export default function StoreInfo({ brand }: { brand: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [panel, show] = useState<Panel>("Profile");
  const [message, set] = useState("");
  const email = process.env.NEXT_PUBLIC_SUPPORT_EMAIL;
  useEffect(() => {
    const open = (e: MouseEvent) => {
      const control = (e.target as Element)?.closest("a,button");
      if (!control || control.closest("dialog")) return;
      const copy = control.cloneNode(true) as Element;
      copy
        .querySelectorAll(".material-symbols-outlined")
        .forEach((x) => x.remove());
      const label = copy.textContent?.trim() || "";
      if (!Object.hasOwn(info, label)) return;
      e.preventDefault();
      e.stopPropagation();
      show(label as Panel);
      set("");
      ref.current?.showModal();
    };
    document.addEventListener("click", open, true);
    return () => document.removeEventListener("click", open, true);
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby="panel-title"
      className="design m-auto rounded-lg p-6 w-[min(92vw,460px)] backdrop:bg-black/40"
    >
      <h2 className="font-headline-lg text-2xl" id="panel-title">
        {panel}
      </h2>
      <p className="my-4">{info[panel]}</p>
      {panel === "Profile" && (
        <div className="grid gap-3">
          <Link href={"/wardrobe/" + brand} className="underline">
            My wardrobe
          </Link>
          <button
            className="text-left underline"
            onClick={() => {
              try {
                localStorage.removeItem("looks-" + brand);
                set("Saved styles cleared.");
              } catch {
                set("Unable to clear browser storage.");
              }
            }}
          >
            Clear saved styles
          </button>
          <button
            className="text-left underline"
            onClick={async () => {
              try {
                await clearPortrait(brand);
                set("Preview cleared.");
              } catch {
                set("Could not delete the preview. Retry.");
              }
            }}
          >
            Remove photo
          </button>
          <p role="status">{message}</p>
        </div>
      )}
      {email && (panel === "Contact" || panel === "Privacy") && (
        <a className="block underline" href={"mailto:" + email}>
          {email}
        </a>
      )}
      <button
        className="mt-4 px-4 py-2 border rounded"
        onClick={() => ref.current?.close()}
      >
        Close
      </button>
    </dialog>
  );
}

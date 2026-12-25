"use client";
import { useContext, useEffect, useState } from "react";
import Link from "next/link";
import { StoreContext } from "./catalog";
import { api, type Product } from "./shared";
import { Picture, Price } from "./storefront";

export type Listing = {
  items: Product[];
  featured?: Product[];
  total: number;
  categories?: string[];
  collections?: string[];
};
export function useFront() {
  const { brand } = useContext(StoreContext);
  const [data, set] = useState<Listing>();
  const [error, report] = useState("");
  useEffect(() => {
    let live = true;
    if (brand)
      api<Listing>("stores/" + brand + "/browse?front=true")
        .then((d) => {
          if (live) set(d);
        })
        .catch((e) => {
          if (live) report(e.message);
        });
    return () => {
      live = false;
    };
  }, [brand]);
  const products = data?.items.filter((i) => i.image && i.sizes.length) ?? [];
  const rows = products.length ? products : data?.items || [];
  return {
    brand,
    data,
    rows,
    message: error || (data ? "No products available." : "Loading collection…"),
  };
}
type Front = ReturnType<typeof useFront>;
export function Hero({ front }: { front: Front }) {
  const [index, setIndex] = useState(0);
  const { rows, brand } = front;
  const p = rows[index] || rows[0];
  if (!p)
    return (
      <div className="p-6" role="status">
        {front.message}
      </div>
    );
  return (
    <div className="border border-outline-variant rounded-lg bg-surface-container-lowest p-3 md:p-5">
      <div className="flex items-center justify-between gap-4 mb-4">
        <div className="min-w-0">
          <p className="font-label-sm text-label-sm uppercase text-secondary">
            {p.category}
          </p>
          <h2 className="font-headline-sm text-headline-sm">{p.name}</h2>
        </div>
        {rows.length > 1 && (
          <div className="flex shrink-0">
            <button
              className="p-3"
              aria-label="Previous style"
              onClick={() => setIndex((index + rows.length - 1) % rows.length)}
            >
              ←
            </button>
            <button
              className="p-3"
              aria-label="Next style"
              onClick={() => setIndex((index + 1) % rows.length)}
            >
              →
            </button>
          </div>
        )}
      </div>
      <Link
        href={"/product/" + brand + "?product=" + p.handle}
        className="block aspect-[4/5] max-h-[60dvh] mx-auto"
      >
        <Picture p={p} src={p.image} />
      </Link>
      <div className="flex items-center justify-between gap-4 mt-4">
        <Price p={p} size={p.sizes[0]} />
        <Link
          href={"/studio/" + brand + "?product=" + p.handle}
          className="ml-auto font-label-md text-label-md uppercase underline"
        >
          View in studio
        </Link>
      </div>
    </div>
  );
}
export function FrontCards({
  front,
  groups = false,
}: {
  front: Front;
  groups?: boolean;
}) {
  const rows = groups ? front.data?.featured || [] : front.rows.slice(0, 4);
  return (
    <>
      {rows.map((p) => (
        <Link
          key={p.id}
          href={
            groups
              ? "/collections/" +
                front.brand +
                "?category=" +
                encodeURIComponent(p.category)
              : "/product/" + front.brand + "?product=" + p.handle
          }
          className={
            "group block overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest " +
            (groups ? "snap-start shrink-0 w-44 md:w-full" : "")
          }
        >
          <div className="aspect-[3/4] bg-surface-container-low">
            <Picture p={p} src={p.image} />
          </div>
          <div className="p-3 md:p-5">
            {!groups && (
              <p className="font-label-sm text-label-sm uppercase text-secondary">
                {p.category}
              </p>
            )}
            <h3 className="font-headline-sm text-base md:text-headline-sm">
              {groups ? p.category : p.name}
            </h3>
            {!groups && <Price p={p} size={p.sizes[0]} />}
          </div>
        </Link>
      ))}
    </>
  );
}

"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { api, type Product } from "./shared";

export const StoreContext = createContext<{ brand?: string; handle?: string }>(
  {},
);
export function useCatalog() {
  const { brand, handle } = useContext(StoreContext);
  const [ready, loaded] = useState(!brand);
  const [items, setItems] = useState<Product[]>([]);
  const [current, setCurrent] = useState<Product>();
  const [variant, setVariant] = useState("");
  const [offset, move] = useState(0),
    [total, count] = useState(0);
  const [saved, setSaved] = useState<number[]>([]);
  const key = "looks-" + brand;
  useEffect(() => {
    try {
      setSaved(JSON.parse(localStorage.getItem(key) || "[]"));
    } catch {}
  }, [key]);
  function toggle() {
    if (!current) return;
    const ids = saved.includes(current.id)
      ? saved.filter((i) => i !== current.id)
      : [current.id, ...saved].slice(0, 100);
    if (ids.includes(current.id))
      api("events/" + current.id + "/save", {}).catch(() => {});
    setSaved(ids);
    try {
      localStorage.setItem(key, JSON.stringify(ids));
    } catch {}
  }
  function choose(row: Product) {
    setCurrent(row);
    const preferred = new URLSearchParams(window.location.search).get(
      "variant",
    );
    setVariant(
      preferred && row.sizes.includes(preferred) ? preferred : row.sizes[0],
    );
    api("events/" + row.id + "/view", {}).catch(() => {});
  }
  useEffect(() => {
    if (!brand) return;
    let active = true;
    api<{ items: Product[]; total: number }>(
      "stores/" +
        brand +
        "/browse?facets=false&page=" +
        offset +
        "&handle=" +
        encodeURIComponent(handle || ""),
    )
      .then(({ items: rows, total }) => {
        if (active) count(total);
        if (!active) return;
        const styles = rows.filter((p) => p.enabled && p.sizes.length);
        setItems(styles);
        const first = styles.find((p) => !handle || p.handle === handle);
        if (first && !offset) choose(first);
      })
      .catch(() => {
        if (active) setItems([]);
      })
      .finally(() => {
        if (active) loaded(true);
      });
    return () => {
      active = false;
    };
  }, [brand, handle, offset]);
  const price = current?.options?.[variant]?.price;
  const productLink = current
    ? "/product/" +
      brand +
      "?product=" +
      encodeURIComponent(current.handle) +
      "&variant=" +
      encodeURIComponent(variant)
    : "/product";
  return {
    current,
    offset,
    move,
    total,
    toggle,
    isSaved: !!current && saved.includes(current.id),
    items,
    variant,
    setVariant,
    choose,
    brand,
    ready,
    productLink,
    price: price ? current?.currency + " " + price : current?.category,
  };
}
type Props = { catalog: ReturnType<typeof useCatalog> };
export function Variants({ catalog: c }: Props) {
  return (
    <>
      {c.current?.sizes.map((size) => (
        <button
          key={size}
          type="button"
          aria-pressed={size === c.variant}
          onClick={() => c.setVariant(size)}
          className={
            "py-2 px-3 border rounded-lg font-label-md text-label-md " +
            (size === c.variant
              ? "border-primary bg-surface-container-low text-primary"
              : "border-outline-variant text-on-surface-variant")
          }
        >
          {size}
        </button>
      ))}
    </>
  );
}
export function ProductStrip({ catalog: c }: Props) {
  return (
    <>
      {c.offset > 0 && (
        <button className="shrink-0" onClick={() => c.move(c.offset - 1)}>
          Previous
        </button>
      )}
      {c.items.map((p) => (
        <button
          key={p.id}
          type="button"
          aria-pressed={p.id === c.current?.id}
          onClick={() => c.choose(p)}
          className={
            "group shrink-0 w-[84px] md:w-40 text-left bg-surface-container-lowest border rounded-lg overflow-hidden transition-all " +
            (p.id === c.current?.id
              ? "border-primary"
              : "border-outline-variant")
          }
        >
          <div className="aspect-[3/4] w-full overflow-hidden bg-surface-container-low">
            {p.image ? (
              <img
                className="size-full object-cover"
                loading="lazy"
                alt={p.name}
                src={p.image}
              />
            ) : (
              <span>Photo unavailable</span>
            )}
          </div>
          <div className="p-1 md:p-3">
            <p className="font-label-sm text-label-sm text-secondary truncate">
              {p.brand}
            </p>
            <p className="font-body-sm text-body-sm text-on-surface truncate">
              {p.name}
            </p>
          </div>
        </button>
      ))}
      {(c.offset + 1) * 48 < c.total && (
        <button className="shrink-0" onClick={() => c.move(c.offset + 1)}>
          Next
        </button>
      )}
    </>
  );
}

"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { api, type Product } from "./shared";

import { VestisLogo } from "./vestis-logo";

export function Price({ p, size }: { p: Product; size: string }) {
  const option = p.options?.[size];
  if (!option?.price) return null;
  return (
    <span className="font-body-md text-body-md">
      {p.currency} {option.price}{" "}
      {Number(option.compare) > Number(option.price) && (
        <del className="ml-2 text-on-surface-variant">{option.compare}</del>
      )}
    </span>
  );
}

export function Picture({ p, src }: { p: Product; src?: string }) {
  const [broken, setBroken] = useState("");
  return src && broken !== src ? (
    <img
      className="size-full object-contain"
      src={src}
      loading="lazy"
      referrerPolicy="no-referrer"
      alt={p.name}
      onError={() => setBroken(src)}
    />
  ) : (
    <div className="grid size-full place-items-center text-sm text-on-surface-variant">
      Photo unavailable
    </div>
  );
}

export default function Storefront({
  slug,
  handle,
  studio,
  embedded,
  mode = "",
}: {
  slug: string;
  handle?: string;
  studio: boolean;
  embedded: boolean;
  mode?: string;
}) {
  const [items, setItems] = useState<Product[]>([]),
    [message, setMessage] = useState("Loading collection…"),
    [store, setStore] = useState(slug);
  const [total, count] = useState(0);
  const [categories, setCategories] = useState<string[]>([]);
  const [groups, setGroups] = useState<string[]>([]);
  const [category, setCategory] = useState(""),
    [collection, setCollection] = useState(""),
    [query, setQuery] = useState("");
  const [selected, setSelected] = useState(""),
    [index, setIndex] = useState(0);
  const [page, setPage] = useState(0);
  useEffect(() => setPage(0), [category, collection, query]);
  const saved = mode === "wardrobe" || mode === "compare";
  useEffect(() => {
    setCategory(new URLSearchParams(location.search).get("category") || "");
  }, [slug]);
  const root = "/collections/" + store;
  useEffect(() => {
    let active = true;
    async function load() {
      try {
        let brand = slug;
        if (embedded && slug.endsWith(".myshopify.com"))
          brand = (
            await api<{ slug: string }>(
              "shopify/resolve?shop=" + encodeURIComponent(slug),
            )
          ).slug;
        const params = new URLSearchParams({
          page: String(page),
          category,
          collection,
          q: query,
        });
        if (handle) params.set("handle", handle);
        if (saved) {
          const ids = JSON.parse(
            localStorage.getItem("looks-" + brand) || "[]",
          );
          params.set("saved", ids.join(",") || "none");
        }
        const data = await api<{
          items: Product[];
          total: number;
          categories?: string[];
          collections?: string[];
        }>("stores/" + brand + "/browse?" + params);
        let rows = data.items;
        if (
          active &&
          embedded &&
          handle &&
          slug.endsWith(".myshopify.com") &&
          !rows.some((item) => item.handle === handle)
        ) {
          rows = await api<Product[]>(
            "stores/" + brand + "/preview/" + encodeURIComponent(handle),
            {},
          );
        }
        if (!active) return;
        count(data.total);
        setCategories(data.categories || []);
        setGroups(data.collections || []);
        setStore(brand);
        setItems(rows.filter((p) => p.enabled));
        const paramsFromUrl = new URLSearchParams(window.location.search);
        const activeProduct = rows.find((i) => i.handle === handle);
        const variantId = paramsFromUrl.get("variantId");
        const preferred = variantId
          ? activeProduct?.sizes.find((size) =>
              activeProduct.links[size]?.endsWith("?variant=" + variantId),
            )
          : paramsFromUrl.get("variant");
        setSelected("");
        if (preferred && activeProduct?.sizes.includes(preferred)) {
          setSelected(preferred);
          setIndex(
            Math.max(
              0,
              activeProduct.images?.indexOf(
                activeProduct.options?.[preferred]?.image || "",
              ) ?? 0,
            ),
          );
        }
        setMessage(
          embedded && handle && !activeProduct
            ? "This product is unavailable."
            : saved
              ? "No looks saved yet."
              : "No products are available yet.",
        );
      } catch {
        if (active) setMessage("Collection unavailable.");
      }
    }
    const timer = setTimeout(load, query ? 220 : 0);
    return () => {
      clearTimeout(timer);
      active = false;
    };
  }, [slug, embedded, page, category, collection, query, handle, saved]);
  const p = items.find((row) => !handle || row.handle === handle);
  const [pair, setPair] = useState<number[]>([]);
  useEffect(() => {
    setPair([]);
    compare(false);
  }, [query, category, collection, page, slug]);
  const [comparing, compare] = useState(false);
  const visible = comparing ? items.filter((p) => pair.includes(p.id)) : items;
  const variant = selected || p?.sizes[0] || "";
  const option = p?.options?.[variant];
  const images = p?.images || [];
  return (
    <div className="design bg-surface text-on-surface min-h-screen">
      {!embedded && (
        <header className="border-b border-outline-variant">
          <nav className="mx-auto max-w-7xl flex flex-wrap gap-3 items-center justify-between px-4 md:px-8 py-4">
            <Link
              className="inline-flex items-center text-on-surface"
              href={root}
            >
              <VestisLogo store={store} size="md" />
            </Link>
            <Link className="font-label-md text-label-md uppercase" href={root}>
              Collections
            </Link>
            <Link href={"/studio/" + store}>Studio</Link>
            <Link href={"/wardrobe/" + store}>Wardrobe</Link>
          </nav>
        </header>
      )}
      <main className="mx-auto max-w-7xl px-4 md:px-8 py-6 md:py-10">
        {!items.length && !query && !category && !collection ? (
          <p role="status">
            {message}{" "}
            {message === "Collection unavailable." && (
              <button className="underline" onClick={() => location.reload()}>
                Retry
              </button>
            )}
          </p>
        ) : studio ? (
          !p ? (
            <p>This product is unavailable.</p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 md:gap-12">
              <section className="min-w-0">
                <div className="aspect-[4/5] max-h-[65dvh] mx-auto bg-surface-container-low border border-outline-variant rounded-lg overflow-hidden">
                  <Picture p={p} src={images[index] || p.image} />
                </div>
                {images.length > 1 && (
                  <div className="flex gap-2 mt-3 overflow-auto">
                    {images.map((url, n) => (
                      <button
                        key={url}
                        aria-label={"Photo " + (n + 1)}
                        aria-pressed={n === index}
                        onClick={() => setIndex(n)}
                        className="w-16 aspect-[3/4] shrink-0 border border-outline-variant aria-pressed:border-primary"
                      >
                        <Picture p={p} src={url} />
                      </button>
                    ))}
                  </div>
                )}
              </section>
              <section className="min-w-0 space-y-5">
                <span className="font-label-md text-label-md uppercase text-secondary">
                  {p.category}
                </span>
                <h1 className="font-headline-md text-headline-md break-words">
                  {p.name}
                </h1>
                <Price p={p} size={variant} />
                {p.description && (
                  <p className="font-body-md text-body-md whitespace-pre-line break-words">
                    {p.description}
                  </p>
                )}
                {p.collections?.length ? (
                  <div className="font-label-md text-label-md">
                    {p.collections.join(" · ")}
                  </div>
                ) : null}
                <div className="flex flex-wrap gap-2">
                  {p.sizes.map((size) => (
                    <button
                      key={size}
                      aria-pressed={variant === size}
                      onClick={() => {
                        setSelected(size);
                        setIndex(
                          Math.max(
                            0,
                            images.indexOf(p.options?.[size]?.image || ""),
                          ),
                        );
                      }}
                      className="min-h-11 border border-outline-variant rounded-lg px-4 aria-pressed:border-primary aria-pressed:bg-surface-container-low"
                    >
                      {size}
                    </button>
                  ))}
                </div>
                <p className="font-body-sm text-body-sm">
                  {!variant
                    ? "Out of stock"
                    : option?.stock == null
                      ? "Available"
                      : option.stock > 0
                        ? option.stock + " in stock"
                        : "Available to order"}
                </p>
                {variant && (
                  <Link
                    className="block w-full text-center py-4 bg-primary text-on-primary rounded-lg font-label-md text-label-md uppercase"
                    href={
                      "/studio/" +
                      store +
                      "?product=" +
                      encodeURIComponent(p.handle) +
                      "&variant=" +
                      encodeURIComponent(variant)
                    }
                  >
                    Virtual Try-On
                  </Link>
                )}
                {p.links[variant] && (
                  <a
                    href={p.links[variant]}
                    target="_blank"
                    rel="noopener"
                    onClick={() =>
                      api("events/" + p.id + "/shop", {}).catch(() => {})
                    }
                    className="block w-full text-center py-4 border rounded-lg font-label-md text-label-md uppercase"
                  >
                    View original product ↗
                  </a>
                )}
              </section>
            </div>
          )
        ) : (
          <>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg">
              {mode === "wardrobe"
                ? "My Digital Wardrobe"
                : mode === "compare"
                  ? "Compare Looks"
                  : "Discover Collections"}
            </h1>
            {mode === "wardrobe" && (
              <Link href={"/compare/" + store} className="underline">
                Compare saved styles
              </Link>
            )}
            {mode === "compare" && (
              <div className="my-3">
                <button
                  className="border rounded px-4 py-2 disabled:opacity-50"
                  disabled={pair.length !== 2}
                  onClick={() => compare(!comparing)}
                >
                  {comparing
                    ? "Back to saved styles"
                    : "Compare selected (" + pair.length + "/2)"}
                </button>
              </div>
            )}
            <div hidden={comparing}>
              <div className="flex gap-2 overflow-auto my-6">
                {["", ...categories].map((c) => (
                  <button
                    key={c}
                    className="shrink-0 px-4 min-h-11 border rounded-lg border-outline-variant aria-pressed:bg-primary aria-pressed:text-on-primary"
                    aria-pressed={c === category}
                    onClick={() => setCategory(c)}
                  >
                    {c || "All"}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 mb-6">
                <input
                  className="border p-3 rounded-lg min-w-0 flex-1"
                  placeholder="Search products"
                  aria-label="Search products"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                {groups.length > 0 && (
                  <select
                    className="border px-3 min-h-11 max-w-full rounded-lg"
                    aria-label="Collections"
                    value={collection}
                    onChange={(e) => setCollection(e.target.value)}
                  >
                    <option value="">All collections</option>
                    {groups.map((g) => (
                      <option key={g}>{g}</option>
                    ))}
                  </select>
                )}
              </div>
              {total > 48 && (
                <div className="flex justify-between items-center mb-4">
                  <button
                    className="p-3 border disabled:opacity-40"
                    disabled={!page}
                    onClick={() => setPage(page - 1)}
                  >
                    Previous
                  </button>
                  <span>
                    {page + 1} / {Math.ceil(total / 48)}
                  </span>
                  <button
                    className="p-3 border disabled:opacity-40"
                    disabled={(page + 1) * 48 >= total}
                    onClick={() => setPage(page + 1)}
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
            {!visible.length && (
              <p role="status">
                {items.length === 0 && !query && !collection && !category
                  ? message
                  : "No matching products."}{" "}
                <Link className="underline" href={"/home/" + store}>
                  Browse store
                </Link>
              </p>
            )}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
              {visible.map((i) => (
                <div key={i.id} className="min-w-0">
                  {mode === "compare" && !comparing && (
                    <label className="flex gap-2 min-h-11 items-center">
                      <input
                        type="checkbox"
                        aria-label={"Compare " + i.name}
                        checked={pair.includes(i.id)}
                        disabled={pair.length >= 2 && !pair.includes(i.id)}
                        onChange={(e) =>
                          setPair(
                            e.target.checked
                              ? [...pair, i.id]
                              : pair.filter((id) => id !== i.id),
                          )
                        }
                      />
                      Compare
                    </label>
                  )}
                  <Link
                    prefetch={false}
                    href={
                      "/product/" +
                      store +
                      "?product=" +
                      encodeURIComponent(i.handle)
                    }
                    className="block min-w-0 border border-outline-variant bg-surface-container-lowest rounded-lg overflow-hidden"
                  >
                    <div className="aspect-[3/4] bg-surface-container-low">
                      <Picture p={i} src={i.image} />
                    </div>
                    <div className="p-3">
                      <span className="font-label-sm text-label-sm text-secondary">
                        {i.category}
                      </span>
                      <h2 className="font-headline-sm text-lg md:text-headline-sm break-words">
                        {i.name}
                      </h2>
                      {i.sizes.length ? (
                        <Price p={i} size={i.sizes[0]} />
                      ) : (
                        "Out of stock"
                      )}
                    </div>
                  </Link>
                  {comparing && (
                    <p className="break-words">
                      {i.category} / {i.sizes.join(", ") || "Unavailable"}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

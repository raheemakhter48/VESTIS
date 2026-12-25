"use client";
import { useEffect, useState, useRef } from "react";
import { motion, MotionConfig } from "motion/react";
import {
  Heart,
  Search,
  Check,
  Upload,
  RotateCcw,
  LockKeyhole,
  ArrowUpRight,
  SlidersHorizontal,
  Trash2,
  Scan,
  Move,
  Shirt,
} from "lucide-react";
import { api, Button, Header, type Product } from "./shared";
import Garment from "./garment";
export default function Studio({
  brand,
  embedded,
  handle,
}: {
  brand: string;
  embedded: boolean;
  handle?: string;
}) {
  const [items, setItems] = useState<Product[]>([]),
    [p, select] = useState<Product>(),
    [size, setSize] = useState(""),
    [query, search] = useState(""),
    [category, filter] = useState("All"),
    [saved, save] = useState<number[]>([]),
    [only, setOnly] = useState(false),
    [message, report] = useState("Loading collection…");
  const [photo, setPhoto] = useState(""),
    [error, warn] = useState(""),
    [original, compare] = useState(false),
    [scale, zoom] = useState(100),
    [pos, move] = useState({ x: 0, y: 0 });
  const dialog = useRef<HTMLDialogElement>(null),
    file = useRef<HTMLInputElement>(null),
    drag = useRef<number[]>([]),
    version = useRef(0);
  const key = "favorites-" + brand;
  function track(item: Product, event: string) {
    api("events/" + item.id + "/" + event, {}).catch(() => {});
  }
  function choose(item: Product) {
    select(item);
    setSize(item.sizes[0]);
    compare(false);
    track(item, "view");
  }
  useEffect(() => {
    let active = true;
    try {
      const ids = JSON.parse(localStorage.getItem(key) || "[]");
      if (Array.isArray(ids)) save(ids);
    } catch {}
    api<Product[]>("stores/" + brand + "/products")
      .then((data) => {
        if (!active) return;
        setItems(data);
        const first = data.find(
          (row) => row.route && (!handle || row.handle === handle),
        );
        if (first) choose(first);
        else
          report(
            handle
              ? "This style is unavailable."
              : "No eligible products in this collection yet.",
          );
      })
      .catch((e) => report(e.message));
    return () => {
      active = false;
    };
  }, [brand, handle, key]);
  useEffect(
    () => () => {
      if (photo) URL.revokeObjectURL(photo);
    },
    [photo],
  );
  function toggle(item: Product) {
    const ids = saved.includes(item.id)
      ? saved.filter((i) => i !== item.id)
      : [...saved, item.id];
    if (ids.length > saved.length) track(item, "save");
    save(ids);
    try {
      localStorage.setItem(key, JSON.stringify(ids));
    } catch {}
  }
  function reset() {
    move({ x: 0, y: 0 });
    zoom(100);
    compare(false);
  }
  function remove() {
    version.current++;
    setPhoto("");
    reset();
  }
  async function load(f?: File) {
    if (!f) return;
    const serial = ++version.current;
    if (
      !["image/jpeg", "image/png", "image/webp"].includes(f.type) ||
      f.size > 8388608
    ) {
      warn("Choose JPEG, PNG or WebP up to 8 MB.");
      return;
    }
    const img = new Image(),
      src = URL.createObjectURL(f);
    img.src = src;
    try {
      await img.decode();
      if (serial !== version.current || Math.min(img.width, img.height) < 320)
        throw Error();
      setPhoto(src);
      reset();
      dialog.current?.close();
    } catch {
      URL.revokeObjectURL(src);
      warn("Choose a readable photo at least 320 pixels wide and tall.");
    }
  }
  const rows = items.filter(
    (i) =>
      (!only || saved.includes(i.id)) &&
      (category === "All" || category === i.category) &&
      (i.name + " " + i.category)
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const clamp = (n: number) => Math.max(-42, Math.min(42, n));
  return (
    <MotionConfig reducedMotion="user">
      {!embedded && (
        <Header>
          <nav className="flex gap-7">
            <button
              className={!only ? "active" : ""}
              onClick={() => setOnly(false)}
            >
              <Shirt />
              Fitting studio
            </button>
            <button
              className={only ? "active" : ""}
              onClick={() => setOnly(true)}
            >
              <Heart />
              Saved ({saved.length})
            </button>
          </nav>
        </Header>
      )}
      <main className="wrap py-8">
        <div className="mb-7 flex items-center justify-between gap-3">
          <div>
            <div className="eyebrow">
              {brand === "demo" ? "VESTIS collection" : p?.brand}
            </div>
            <h1>{only ? "Saved styles" : "Fitting studio"}</h1>
          </div>
          <span className="tag">
            <Scan size={15} />
            Manual preview
          </span>
        </div>
        {!p ? (
          <div className="panel p-10">{message}</div>
        ) : (
          <div className="studio">
            <section className="panel flex flex-col p-3">
              <div className="stage">
                {photo && (
                  <img
                    src={photo}
                    alt="Selected photo"
                    className="absolute size-full object-contain"
                  />
                )}
                {!original && (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="garment"
                    style={{
                      left: 50 + pos.x + "%",
                      top: 50 + pos.y + "%",
                      height: scale * 0.9 + "%",
                    }}
                    tabIndex={0}
                    aria-label="Move garment with arrow keys"
                    onKeyDown={(e) => {
                      if (e.key.startsWith("Arrow")) {
                        e.preventDefault();
                        move({
                          x: clamp(
                            pos.x +
                              Number(e.key === "ArrowRight") -
                              Number(e.key === "ArrowLeft"),
                          ),
                          y: clamp(
                            pos.y +
                              Number(e.key === "ArrowDown") -
                              Number(e.key === "ArrowUp"),
                          ),
                        });
                      }
                    }}
                    onPointerDown={(e) => {
                      e.currentTarget.setPointerCapture(e.pointerId);
                      drag.current = [e.clientX, e.clientY, pos.x, pos.y];
                    }}
                    onPointerMove={(e) => {
                      if (!e.currentTarget.hasPointerCapture(e.pointerId))
                        return;
                      const [x, y, a, b] = drag.current,
                        r =
                          e.currentTarget.parentElement!.getBoundingClientRect();
                      move({
                        x: clamp(a + (100 * (e.clientX - x)) / r.width),
                        y: clamp(b + (100 * (e.clientY - y)) / r.height),
                      });
                    }}
                  >
                    <Garment p={p} />
                  </motion.div>
                )}
                <Button
                  variant="outline"
                  size="icon"
                  className="absolute top-4 right-4 rounded-full border-0"
                  aria-label="Reset position"
                  onClick={reset}
                >
                  <RotateCcw />
                </Button>
                <span className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-white/85 px-3 py-2 text-xs">
                  <Move size={13} />
                  Drag to position
                </span>
              </div>
              <div className="flex items-center gap-4 px-2 py-5 text-sm">
                <SlidersHorizontal size={16} />
                Scale
                <input
                  aria-label="Garment scale"
                  type="range"
                  className="min-w-0 flex-1"
                  min="30"
                  max="150"
                  value={scale}
                  onChange={(e) => zoom(+e.target.value)}
                />
                <span className="w-11 text-right tabular-nums">{scale}%</span>
              </div>
              <div className="flex gap-2">
                <Button
                  className="flex-1"
                  onClick={() => {
                    warn("");
                    dialog.current?.showModal();
                  }}
                >
                  <Upload />
                  {photo ? "Replace" : "Upload photo"}
                </Button>
                {photo && (
                  <>
                    <Button
                      variant="outline"
                      onClick={() => compare(!original)}
                    >
                      {original ? "Overlay" : "Original"}
                    </Button>
                    <Button
                      variant="outline"
                      aria-label="Remove photo"
                      onClick={remove}
                    >
                      <Trash2 />
                    </Button>
                  </>
                )}
              </div>
              <p className="flex items-center justify-center gap-2 pt-3 text-xs">
                <LockKeyhole size={13} />
                Your photo stays on this device.
              </p>
            </section>
            <section className="min-w-0">
              <div className="flex items-center justify-between">
                <h2>Collection</h2>
                <p>{rows.length} styles</p>
              </div>
              <div className="mt-4 flex gap-2">
                <label className="search">
                  <Search size={18} />
                  <input
                    aria-label="Search styles"
                    placeholder="Search styles"
                    value={query}
                    onChange={(e) => search(e.target.value)}
                  />
                </label>
                <select
                  className="max-w-[43%]"
                  aria-label="Category"
                  value={category}
                  onChange={(e) => filter(e.target.value)}
                >
                  {["All", ...new Set(items.map((i) => i.category))].map(
                    (c) => (
                      <option key={c} value={c}>
                        {c === "All" ? "All categories" : c}
                      </option>
                    ),
                  )}
                </select>
              </div>
              <div className="cards">
                {rows.map((item) => (
                  <div key={item.id} className="relative min-w-0">
                    <button
                      className={"card " + (p.id === item.id ? "chosen" : "")}
                      disabled={!item.route}
                      onClick={() => choose(item)}
                      aria-pressed={p.id === item.id}
                    >
                      <div
                        className="art"
                        style={{ backgroundColor: item.color + "16" }}
                      >
                        {item.image ? (
                          <img
                            alt=""
                            loading="lazy"
                            className="size-full object-contain"
                            src={item.image}
                          />
                        ) : (
                          <Garment p={item} />
                        )}
                      </div>
                      <div className="truncate px-3 pt-2 font-semibold">
                        {item.name}
                      </div>
                      <p className="truncate px-3 pb-3 text-xs">
                        {item.category}
                        {!item.route ? " · Offline" : ""}
                      </p>
                      {p.id === item.id && (
                        <Check
                          className="absolute bottom-4 right-3 rounded-full bg-[#916f42] p-1 text-white"
                          size={20}
                        />
                      )}
                    </button>
                    <button
                      className="absolute top-2 right-2 grid size-8 place-items-center rounded-full bg-white/90"
                      aria-label={"Save " + item.name}
                      aria-pressed={saved.includes(item.id)}
                      onClick={() => toggle(item)}
                    >
                      <Heart
                        size={16}
                        fill={saved.includes(item.id) ? "currentColor" : "none"}
                      />
                    </button>
                  </div>
                ))}
              </div>
              {!rows.length && (
                <p className="pb-6">
                  No styles here yet. Try another filter or save a style.
                </p>
              )}
              <div className="panel p-5">
                <div className="flex items-center justify-between gap-2">
                  <h2>
                    {p.name} · {p.category}
                  </h2>
                  {p.links[size] && (
                    <Button asChild>
                      <a
                        href={p.links[size]}
                        target="_blank"
                        rel="noopener"
                        onClick={() => track(p, "shop")}
                      >
                        Shop
                        <ArrowUpRight />
                      </a>
                    </Button>
                  )}
                </div>
                <div className="my-3 flex flex-wrap items-center gap-2">
                  Variant{" "}
                  {p.sizes.map((s) => (
                    <Button
                      key={s}
                      size="sm"
                      variant={s === size ? "default" : "outline"}
                      aria-pressed={size === s}
                      onClick={() => setSize(s)}
                    >
                      {s}
                    </Button>
                  ))}
                </div>
                <p className="text-xs">
                  Illustration only. Variant selection does not predict physical
                  fit.
                </p>
              </div>
            </section>
          </div>
        )}
      </main>
      <dialog ref={dialog} onClose={() => version.current++}>
        <h2>Add your photo</h2>
        <p className="my-4">
          Use a front-facing photo you have permission to use. JPEG, PNG or WebP
          up to 8 MB. Nothing is uploaded to the server.
        </p>
        <input
          hidden
          ref={file}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={(e) => {
            load(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
        <p role="alert">{error}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Button onClick={() => file.current?.click()}>
            I agree · Choose photo
          </Button>
          <Button variant="outline" onClick={() => dialog.current?.close()}>
            Cancel
          </Button>
        </div>
      </dialog>
    </MotionConfig>
  );
}

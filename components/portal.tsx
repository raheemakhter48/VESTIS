"use client";
import { useEffect, useState, useRef } from "react";
import {
  ArrowUpRight,
  Boxes,
  ChartColumn,
  Coins,
  Plug,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  Search,
  ShoppingBag,
  Heart,
  Eye,
} from "lucide-react";
import { api, Brand, Button, Header, type Product } from "./shared";
type Store = { slug: string; name: string; active: number; total: number };
type Data = {
  shopify?: { state: string; synced?: number };
  slug: string;
  name: string;
  domain: string;
  products: Product[];
  total: number;
  matched: number;
  events: { kind: string; total: number; product: number }[];
  ledger: { amount: number; ref: string; created: string }[];
};
const sections = ["Overview", "Products", "Integrations", "Billing"];
const icons = [ChartColumn, Boxes, Plug, Coins];
export default function Portal({ route }: { route: string }) {
  const [error, report] = useState(""),
    [busy, setBusy] = useState(false),
    [data, set] = useState<Data>(),
    [stores, list] = useState<Store[]>(),
    [tab, open] = useState(0),
    [filter, search] = useState(""),
    [edit, change] = useState<Product>();
  const [page, setPage] = useState(0);
  const sequence = useRef(0);
  const dialog = useRef<HTMLDialogElement>(null),
    key = useRef(""),
    file = useRef<HTMLInputElement>(null);
  const admin = route === "admin",
    register = route === "register";
  async function refresh(notify = true) {
    const ticket = ++sequence.current;
    if (notify)
      try {
        localStorage.setItem("catalogUpdated", String(Date.now()));
      } catch {}
    const next = await api<Data>(
      "dashboard?page=" + page + "&q=" + encodeURIComponent(filter),
    );
    if (ticket !== sequence.current) return;
    set(next);
    if (page > 0 && !next.products.length) setPage(0);
  }
  async function run(fn: () => Promise<void>) {
    setBusy(true);
    report("");
    try {
      await fn();
    } catch (e) {
      const msg = (e as Error).message;
      if (msg === "Sign in required") location.replace("/login");
      else report(msg);
    } finally {
      setBusy(false);
    }
  }
  useEffect(() => {
    if (route === "dashboard") {
      if (location.hash === "#import" && !sequence.current) open(2);
      const timer = setTimeout(
        () => run(() => refresh(false)),
        filter ? 180 : 0,
      );
      return () => clearTimeout(timer);
    }
  }, [route, page, filter]);
  useEffect(() => {
    if (!data?.shopify || !["queued", "syncing"].includes(data.shopify.state))
      return;
    const timer = setTimeout(() => run(refresh), 4000);
    return () => clearTimeout(timer);
  }, [data]);
  async function loadAdmin() {
    list(await api<Store[]>("admin", undefined, key.current));
  }
  if (route !== "dashboard")
    return (
      <>
        <Header />
        <main className="mx-auto mt-[8vh] max-w-lg px-4">
          <div className="panel p-8">
            <div className="eyebrow">
              {admin ? "Platform operations" : "Merchant workspace"}
            </div>
            <h1>
              {admin
                ? "Administration"
                : register
                  ? "Create a brand"
                  : "Welcome back"}
            </h1>
            {!stores ? (
              <form
                className="stack mt-7"
                onSubmit={(e) => {
                  e.preventDefault();
                  const fields = Object.fromEntries(
                    new FormData(e.currentTarget),
                  );
                  run(async () => {
                    if (admin) {
                      key.current = String(fields.key);
                      await loadAdmin();
                    } else {
                      await api("auth/" + route, fields);
                      location.assign(
                        fields.email === "merchant@drape.test"
                          ? "/dashboard#import"
                          : "/dashboard",
                      );
                    }
                  });
                }}
              >
                {admin ? (
                  <label>
                    Operator key
                    <input name="key" type="password" required />
                  </label>
                ) : (
                  <>
                    {register && (
                      <>
                        <label>
                          Brand name
                          <input name="name" maxLength={70} required />
                        </label>
                        <label>
                          Studio slug
                          <input
                            name="slug"
                            pattern="[a-z][a-z0-9\-]{2,39}"
                            required
                            placeholder="your-brand"
                          />
                        </label>
                      </>
                    )}
                    <label>
                      Email
                      <input
                        type="email"
                        name="email"
                        required
                        autoComplete="email"
                      />
                    </label>
                    <label>
                      Password
                      <input
                        name="password"
                        type="password"
                        minLength={10}
                        required
                        autoComplete={
                          register ? "new-password" : "current-password"
                        }
                        placeholder="At least 10 characters"
                      />
                    </label>
                  </>
                )}
                <Button disabled={busy}>
                  {admin
                    ? "View stores"
                    : register
                      ? "Create account"
                      : "Sign in"}
                </Button>
                {!admin && (
                  <a
                    className="text-center underline"
                    href={register ? "/login" : "/register"}
                  >
                    {register
                      ? "Already registered? Sign in"
                      : "Create a brand account"}
                  </a>
                )}
              </form>
            ) : (
              stores.map((s) => (
                <div key={s.slug} className="line">
                  <div>
                    {s.name}
                    <p>{s.total} styles</p>
                  </div>
                  {s.slug !== "demo" && (
                    <Button
                      variant="outline"
                      disabled={busy}
                      onClick={() =>
                        run(async () => {
                          await api(
                            "admin/" + s.slug + "/toggle",
                            {},
                            key.current,
                          );
                          await loadAdmin();
                        })
                      }
                    >
                      {s.active ? "Suspend" : "Activate"}
                    </Button>
                  )}
                </div>
              ))
            )}
            <p role="alert">{error}</p>
          </div>
        </main>
      </>
    );
  if (!data)
    return <main className="wrap py-10">{error || "Opening workspace…"}</main>;
  const count = (kind: string, id?: number) =>
    data.events.reduce(
      (n, e) =>
        n +
        (e.kind === kind && (id === undefined || e.product === id)
          ? e.total
          : 0),
      0,
    );
  const credits = data.ledger.reduce((n, row) => n + row.amount, 0);
  const rows = data.products.filter((p) =>
    p.name.toLowerCase().includes(filter.toLowerCase()),
  );
  const stats = [data.total, count("view"), count("save"), count("shop")];
  function editor(p?: Product) {
    report("");
    change(p);
    dialog.current?.showModal();
  }
  return (
    <div className="workspace">
      <aside>
        <Brand />
        <div className="eyebrow mt-12 mb-4">Workspace</div>
        <div className="tabs">
          {sections.map((s, i) => {
            const Icon = icons[i];
            return (
              <button
                key={s}
                aria-pressed={tab === i}
                onClick={() => {
                  open(i);
                  report("");
                }}
              >
                <Icon size={18} />
                {s}
              </button>
            );
          })}
        </div>
        <button
          className="flex items-center gap-2 text-sm"
          onClick={() =>
            run(async () => {
              await api("auth/logout", null);
              location.assign("/login");
            })
          }
        >
          <LogOut size={17} />
          Sign out
        </button>
      </aside>
      <main className="min-w-0 p-5 lg:p-10">
        <div className="line mb-7">
          <div>
            <div className="eyebrow">{data.name}</div>
            <h1>{sections[tab]}</h1>
          </div>
          <Button asChild variant="outline">
            <a href={"/collections/" + data.slug}>View storefront</a>
          </Button>
          <Button asChild variant="outline">
            <a href={"/studio/" + data.slug}>
              Open studio
              <ArrowUpRight />
            </a>
          </Button>
        </div>
        {error && <p role="alert">{error}</p>}
        {tab === 0 && (
          <div className="mb-6 grid grid-cols-2 gap-3 xl:grid-cols-4">
            {[Boxes, Eye, Heart, ShoppingBag].map((Icon, i) => (
              <div className="panel p-5" key={i}>
                <div className="flex items-center justify-between gap-2 text-stone-600">
                  {["Products", "Style views", "Saves", "Shop clicks"][i]}
                  <Icon size={18} />
                </div>
                <div className="mt-4 text-3xl font-medium">{stats[i]}</div>
              </div>
            ))}
          </div>
        )}
        {tab < 2 && (
          <section className="panel p-5">
            <div className="line">
              <h2>Product catalog</h2>
              <Button onClick={() => editor()}>
                <Plus />
                Add product
              </Button>
            </div>
            <label className="search my-4">
              <Search size={16} />
              <input
                value={filter}
                onChange={(e) => {
                  setPage(0);
                  search(e.target.value);
                }}
                placeholder="Find a product"
              />
            </label>
            <div className="overflow-x-auto">
              <table>
                <thead>
                  <tr>
                    {[
                      "Style",
                      "Status",
                      "Views",
                      "Saves",
                      "Shop clicks",
                      "Actions",
                    ].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <div className="flex items-center gap-3">
                          {p.image ? (
                            <img
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              className="size-10 rounded object-contain"
                              src={p.image}
                              alt=""
                            />
                          ) : (
                            <span
                              className="size-7 rounded-full"
                              style={{ background: p.color }}
                            />
                          )}
                          <div>
                            {p.name}
                            <p className="text-xs">
                              {p.category} · {p.sizes.length} variants
                            </p>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="tag">
                          {p.enabled ? "Active" : "Offline"}
                        </span>
                      </td>
                      {["view", "save", "shop"].map((k) => (
                        <td key={k}>{count(k, p.id)}</td>
                      ))}
                      <td>
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={"Edit " + p.name}
                          onClick={() => editor(p)}
                        >
                          <Pencil />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={"Delete " + p.name}
                          onClick={() => {
                            if (confirm("Delete " + p.name + "?"))
                              run(async () => {
                                await api("products/" + p.id + "/delete", {});
                                await refresh();
                              });
                          }}
                        >
                          <Trash2 />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {data.matched > 50 && (
              <div className="line">
                <Button
                  variant="outline"
                  disabled={!page}
                  onClick={() => setPage(page - 1)}
                >
                  Previous
                </Button>
                <span>
                  {page + 1} / {Math.ceil(data.matched / 50)}
                </span>
                <Button
                  variant="outline"
                  disabled={(page + 1) * 50 >= data.matched}
                  onClick={() => setPage(page + 1)}
                >
                  Next
                </Button>
              </div>
            )}
            {!rows.length && (
              <div className="py-10 text-center">
                <p className="mb-4">
                  {filter
                    ? "No matching products"
                    : "Add a style or import your Shopify catalog."}
                </p>
                <Button variant="outline" onClick={() => open(2)}>
                  Import CSV
                </Button>
              </div>
            )}
          </section>
        )}
        {tab === 2 && (
          <div className="grid gap-5 xl:grid-cols-2">
            <form
              className="panel stack p-6"
              onSubmit={(e) => {
                e.preventDefault();
                const body = Object.fromEntries(new FormData(e.currentTarget));
                run(async () => {
                  await api("settings", body);
                  await refresh();
                  report("Domain updated.");
                });
              }}
            >
              <h2>Shopify</h2>
              <label>
                Store domain
                <input
                  name="domain"
                  defaultValue={data.domain}
                  placeholder="brand.myshopify.com"
                />
              </label>
              <Button disabled={busy}>Save domain</Button>
              {data.domain && (
                <Button asChild variant="outline">
                  <a
                    href={
                      "/v1/shopify/install?shop=" +
                      encodeURIComponent(data.domain)
                    }
                  >
                    {data.shopify ? "Reconnect Shopify" : "Connect Shopify"}
                  </a>
                </Button>
              )}
              {data.shopify && (
                <p role="status">Shopify sync: {data.shopify.state}</p>
              )}
              <Button
                type="button"
                disabled={busy}
                variant="outline"
                onClick={() => {
                  if (
                    confirm(
                      "Reconcile synced styles and replace matching handles?",
                    )
                  )
                    run(async () => {
                      await api("integrations/shopify/sync", {});
                      await refresh();
                      report(data.shopify ? "Sync queued." : "Sync complete.");
                    });
                }}
              >
                Sync authorized store
              </Button>
            </form>
            <div className="panel stack p-6">
              <h2>Import products</h2>
              <p>
                Supports Shopify CSV (Handle, Title) and Myntra styles.csv (id,
                productDisplayName). Use HTTPS image links and separate
                collections with |. Matching handles replace existing variants.
              </p>
              <a href="/sample.csv" download className="underline">
                Download sample CSV
              </a>
              <input type="file" accept=".csv" ref={file} />
              <Button
                disabled={busy}
                onClick={() =>
                  run(async () => {
                    const csv = await file.current?.files?.[0]?.text();
                    if (!csv) throw Error("Select a CSV file.");
                    const result = await api<{
                      imported: number;
                      missingImages?: number;
                    }>("import", {
                      csv,
                    });
                    report(
                      result.imported +
                        " products imported." +
                        (result.missingImages
                          ? " Missing photos: " + result.missingImages + "."
                          : ""),
                    );
                    await refresh();

                    open(1);
                  })
                }
              >
                {busy ? "Importing..." : "Import products"}
              </Button>
            </div>
            <div className="panel stack p-6 xl:col-span-2">
              <h2>Product widget</h2>
              <p>Use your public HTTPS origin before publishing.</p>
              <code className="break-all">
                {'<script src="' +
                  location.origin +
                  '/widget.js" data-store="' +
                  data.slug +
                  '" data-product="{{ product.handle }}" defer></script>'}
              </code>
            </div>
          </div>
        )}
        {tab === 3 && (
          <section className="panel stack p-6">
            <h2>{credits} test credits</h2>
            <p>Sandbox only. No payment is collected.</p>
            <Button
              disabled={busy}
              className="self-start"
              onClick={() =>
                run(async () => {
                  await api("billing/top-up", { ref: crypto.randomUUID() });
                  await refresh();
                })
              }
            >
              Add 100 test credits
            </Button>
            {data.ledger.map((r) => (
              <div className="line" key={r.ref}>
                {r.created} UTC <b>+{r.amount}</b>
              </div>
            ))}
          </section>
        )}
        <dialog ref={dialog} onClose={() => report("")}>
          <form
            className="stack"
            key={edit?.id ?? "new"}
            onSubmit={(e) => {
              e.preventDefault();
              const f = e.currentTarget,
                d = Object.fromEntries(new FormData(f));
              run(async () => {
                const options = String(d.variants)
                  .trim()
                  .split(/\r?\n/)
                  .map((s) => s.trim().split("="));
                const variants = Object.fromEntries(
                  options.map(([k, v]) => [k, v || ""]),
                );
                if (
                  Object.keys(variants).length !== options.length ||
                  options.some((r) => r.length > 2)
                )
                  throw Error("Check variant names and IDs.");
                await api("products", { ...d, enabled: !!d.enabled, variants });
                await refresh();
                dialog.current?.close();
                f.reset();
              });
            }}
          >
            <h2>{edit ? "Edit product" : "Add product"}</h2>
            <label>
              Style name
              <input name="name" required defaultValue={edit?.name} />
            </label>
            <label>
              Handle
              <input
                name="handle"
                required
                readOnly={!!edit}
                pattern="[a-z0-9\-]+"
                defaultValue={edit?.handle}
              />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label>
                Category
                <input
                  name="category"
                  required
                  defaultValue={edit?.category || "Kurta"}
                  list="kinds"
                />
                <datalist id="kinds">
                  <option>Kurta</option>
                  <option>Shirt</option>
                  <option>Dress</option>
                </datalist>
              </label>
              <label>
                Color
                <input
                  name="color"
                  type="color"
                  defaultValue={edit?.color || "#843c49"}
                />
              </label>
            </div>
            <label>
              Variants · one per line, optional =Shopify ID
              <textarea
                name="variants"
                rows={3}
                defaultValue={
                  edit
                    ? Object.entries(edit.variants)
                        .map(([k, v]) => k + (v ? "=" + v : ""))
                        .join("\n")
                    : "S\nM\nL"
                }
                required
              />
            </label>
            <label>
              <input
                type="checkbox"
                name="enabled"
                defaultChecked={!edit || !!edit.enabled}
              />{" "}
              Enable supported styles
            </label>
            <p role="alert">{error}</p>
            <div className="flex gap-2">
              <Button disabled={busy}>Save product</Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => dialog.current?.close()}
              >
                Cancel
              </Button>
            </div>
          </form>
        </dialog>
      </main>
    </div>
  );
}

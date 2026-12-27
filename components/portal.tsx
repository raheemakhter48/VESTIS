"use client";
import { useEffect, useState, useRef } from "react";
import {
  ArrowUpRight,
  Boxes,
  ChartColumn,
  Coins,
  Plug,
  LogOut,
  ShoppingBag,
  Heart,
  Eye,
} from "lucide-react";
import { api, Brand, Button, Header, type Product } from "./shared";
import type { Data, Store } from "../features/merchant/types";
import { ProductEditor } from "../features/merchant/product-editor";
import { Integrations } from "../features/merchant/integrations";
import { Billing } from "../features/merchant/billing";
import { CatalogTable } from "../features/merchant/catalog-table";
const sections = ["Overview", "Products", "Integrations", "Billing"];
const icons = [ChartColumn, Boxes, Plug, Coins];
export default function Portal({
  route,
  internal,
}: {
  route: string;
  internal: boolean;
}) {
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
      if (msg === "Sign in required" && internal) location.replace("/login");
      else if (msg === "Sign in required")
        report("Open VESTIS from your Shopify admin to continue.");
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
                    <p>
                      {s.total} styles / {s.clicks} store clicks
                    </p>
                    <p>
                      {s.plans
                        ?.map((plan) => plan.name + " (" + plan.status + ")")
                        .join(", ")}
                    </p>
                    {s.sync && (
                      <p>
                        Sync {s.sync}{" "}
                        {s.attempts ? " - retries " + s.attempts : ""}{" "}
                        {s.synced
                          ? " - " + new Date(s.synced * 1000).toLocaleString()
                          : ""}
                      </p>
                    )}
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
              location.assign(internal ? "/login" : "/");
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
            <a
              href={"/home/" + data.slug}
              target="_blank"
              rel="noopener noreferrer"
            >
              View storefront
            </a>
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
          <CatalogTable
            data={data}
            editor={editor}
            filter={filter}
            search={search}
            setPage={setPage}
            rows={rows}
            count={count}
            run={run}
            refresh={refresh}
            page={page}
            open={open}
          />
        )}
        {tab === 2 && (
          <Integrations
            data={data}
            busy={busy}
            run={run}
            refresh={refresh}
            report={report}
            open={open}
            file={file}
          />
        )}
        {tab === 3 && (
          <Billing
            data={data}
            busy={busy}
            run={run}
            refresh={refresh}
            credits={credits}
          />
        )}
        <ProductEditor
          dialog={dialog}
          edit={edit}
          report={report}
          run={run}
          refresh={refresh}
          error={error}
          busy={busy}
        />
      </main>
    </div>
  );
}

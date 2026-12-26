"use client";
import { Button, api, type Product } from "../../components/shared";
import type { Data, Actions } from "./types";
import { Plus, Search, Trash2, Pencil } from "lucide-react";
export function CatalogTable({
  data,
  editor,
  filter,
  search,
  setPage,
  rows,
  count,
  run,
  refresh,
  page,
  open,
}: Pick<Actions, "run" | "refresh"> & {
  data: Data;
  editor: (product?: Product) => void;
  filter: string;
  search: (term: string) => void;
  setPage: (page: number) => void;
  rows: Product[];
  count: (kind: string, id?: number) => number;
  page: number;
  open: (tab: number) => void;
}) {
  return (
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
              : "Add a style or sync your Shopify catalog."}
          </p>
          {data.internal && (
            <Button variant="outline" onClick={() => open(2)}>
              Import CSV
            </Button>
          )}
        </div>
      )}
    </section>
  );
}

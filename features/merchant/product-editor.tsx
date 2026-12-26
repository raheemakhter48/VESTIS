"use client";
import { Button, api, type Product } from "../../components/shared";
import type { Actions } from "./types";

export function ProductEditor({
  dialog,
  edit,
  report,
  run,
  refresh,
  error,
  busy,
}: Actions & {
  dialog: React.RefObject<HTMLDialogElement | null>;
  edit?: Product;
  error: string;
}) {
  return (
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
  );
}

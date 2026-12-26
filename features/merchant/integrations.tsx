"use client";
import { Button, api } from "../../components/shared";
import type { Data, Actions } from "./types";

export function Integrations({
  data,
  busy,
  run,
  refresh,
  report,
  open,
  file,
}: Actions & {
  data: Data;
  open: (index: number) => void;
  file: React.RefObject<HTMLInputElement | null>;
}) {
  return (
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
                "/v1/shopify/install?shop=" + encodeURIComponent(data.domain)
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
              confirm("Reconcile synced styles and replace matching handles?")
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
      {data.internal && (
        <div className="panel stack p-6">
          <h2>Import products</h2>
          <p>
            Supports Shopify CSV (Handle, Title) and Myntra styles.csv (id,
            productDisplayName). Use HTTPS image links and separate collections
            with |. Matching handles replace existing variants.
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
      )}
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
  );
}

import { LayoutDashboard, ArrowUpRight } from "lucide-react";
import { VestisLogo } from "./vestis-logo";
export { Button } from "./ui/button";
export { VestisLogo } from "./vestis-logo";
export type Product = {
  id: number;
  name: string;
  brand: string;
  category: string;
  handle: string;
  color: string;
  enabled: number;
  route: string | null;
  image?: string;
  images?: string[];
  description?: string;
  currency?: string;
  collections?: string[];
  options?: Record<
    string,
    {
      price?: string;
      color?: string;
      compare?: string;
      stock?: number;
      available: boolean;
      image?: string;
    }
  >;
  sizes: string[];
  links: Record<string, string>;
  variants: Record<string, string>;
};
export async function api<T = unknown>(
  path: string,
  body?: unknown,
  key?: string,
): Promise<T> {
  const res = await fetch("/v1/" + path, {
    method: body !== undefined ? "POST" : "GET",
    headers: {
      "Content-Type": "application/json",
      ...(key ? { "X-Admin": key } : {}),
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  const data = await res.json().catch(() => null);
  if (!res.ok)
    throw Error(
      typeof data?.detail === "string"
        ? data.detail
        : res.status === 413
          ? "CSV exceeds the upload limit. Restart the updated API or use a smaller file."
          : Array.isArray(data?.detail)
            ? data.detail.map((e: { msg: string }) => e.msg).join("; ")
            : "Request failed (HTTP " +
              res.status +
              "). Check the API and try again.",
    );
  return data;
}
export function Brand() {
  return (
    <a href="/" className="inline-flex items-center text-[#121211]">
      <VestisLogo size="md" />
    </a>
  );
}
export function Header({ children }: { children?: React.ReactNode }) {
  return (
    <header>
      <div className="wrap flex flex-wrap items-center justify-between gap-4">
        <Brand />
        {children}
        <a
          className="flex items-center gap-2 text-sm font-medium"
          href="/dashboard"
        >
          <LayoutDashboard size={16} />
          Merchant portal
          <ArrowUpRight size={15} />
        </a>
      </div>
    </header>
  );
}

import type { Product } from "../../components/shared";
export type Store = {
  clicks: number;
  plans: { name: string; status: string }[];
  sync?: string;
  attempts?: number;
  synced?: number;
  slug: string;
  name: string;
  active: number;
  total: number;
};
export type Data = {
  billing?: {
    plans:
      | {
          name: string;
          status: string;
          test: boolean;
          currentPeriodEnd: string | null;
        }[]
      | null;
    url: string | null;
  } | null;
  internal: boolean;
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

export type Actions = {
  busy: boolean;
  run: (action: () => Promise<void>) => Promise<void>;
  refresh: () => Promise<void>;
  report: (message: string) => void;
};

"use client";
import { Button, api } from "../../components/shared";
import type { Data, Actions } from "./types";

export function Billing({
  data,
  busy,
  run,
  refresh,
  credits,
}: Pick<Actions, "busy" | "run" | "refresh"> & {
  data: Data;
  credits: number;
}) {
  if (!data.internal)
    return (
      <section className="panel stack p-6">
        <h2>Shopify billing</h2>
        {data.billing?.plans?.length ? (
          data.billing.plans.map((plan, i) => (
            <div key={i}>
              <b>{plan.name}</b> {plan.status} {plan.test && "(test)"}
              {plan.currentPeriodEnd && (
                <p>
                  Current period ends{" "}
                  {new Date(plan.currentPeriodEnd).toLocaleDateString()}
                </p>
              )}
            </div>
          ))
        ) : (
          <p>
            {data.billing?.plans
              ? "No active subscription."
              : "Subscription status unavailable."}
          </p>
        )}
        {data.billing?.url && (
          <a
            className="underline"
            href={data.billing.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Manage plan in Shopify
          </a>
        )}
        <Button disabled={busy} onClick={() => run(refresh)}>
          Refresh status
        </Button>
      </section>
    );
  return (
    <section className="panel stack p-6">
      <h2>{credits} credits</h2>
      {data.internal && (
        <>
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
        </>
      )}
      {data.ledger.map((r) => (
        <div className="line" key={r.ref}>
          {r.created} UTC <b>+{r.amount}</b>
        </div>
      ))}
    </section>
  );
}

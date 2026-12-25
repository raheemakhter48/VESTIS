import { NextRequest } from "next/server";
async function proxy(req: NextRequest) {
  const base = process.env.DRAPE_API || "http://127.0.0.1:8061";
  const headers = new Headers();
  if (req.nextUrl.pathname === "/v1/shopify/webhook" && req.method === "POST") {
    for (const h of [
      "x-shopify-hmac-sha256",
      "x-shopify-topic",
      "x-shopify-shop-domain",
      "x-shopify-webhook-id",
      "content-type",
    ]) {
      if (req.headers.has(h)) headers.set(h, req.headers.get(h)!);
    }
  } else if (req.method === "POST") {
    const origin = req.headers.get("origin");
    if (
      !origin ||
      new URL(origin).host !== req.headers.get("host") ||
      !req.headers.get("content-type")?.startsWith("application/json")
    )
      return new Response(null, { status: 403 });
    headers.set("origin", base);
    headers.set("content-type", "application/json");
  }
  for (const h of ["cookie", "x-admin"])
    if (req.headers.has(h)) headers.set(h, req.headers.get(h)!);
  try {
    const res = await fetch(base + req.nextUrl.pathname + req.nextUrl.search, {
      headers,
      cache: "no-store",
      method: req.method,
      body: req.method === "POST" ? await req.arrayBuffer() : undefined,
      redirect: "manual",
    });
    const out = new Headers({
      "Content-Type": res.headers.get("content-type") || "application/json",
      "Cache-Control": "no-store",
    });
    for (const value of res.headers.getSetCookie())
      out.append("set-cookie", value);
    if (res.headers.has("location"))
      out.set("location", res.headers.get("location")!);
    return new Response(res.body, { status: res.status, headers: out });
  } catch {
    return Response.json(
      { detail: "Start the Drape API to continue." },
      { status: 503 },
    );
  }
}
export { proxy as GET, proxy as POST };

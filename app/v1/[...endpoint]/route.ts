import { NextRequest } from "next/server";
async function proxy(req: NextRequest) {
  const base = (process.env.DRAPE_API || "http://127.0.0.1:8061").replace(
    /\/+$/,
    "",
  );
  const key = process.env.VESTIS_PROXY_KEY;
  const headers = new Headers();
  if (key) {
    if (!base.startsWith("https://") || !/^[a-f0-9]{64}$/.test(key))
      return Response.json(
        { detail: "Invalid API configuration" },
        { status: 503 },
      );
    headers.set("X-Vestis-Proxy", key);
  }
  if (Number(req.headers.get("content-length")) > 16000000)
    return Response.json({ detail: "Request too large" }, { status: 413 });
  if (req.nextUrl.pathname === "/v1/shopify/webhook" && req.method === "POST") {
    for (const h of [
      "x-shopify-hmac-sha256",
      "x-shopify-topic",
      "x-shopify-triggered-at",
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
      !URL.canParse(origin) ||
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
    if (res.headers.has("x-request-id"))
      out.set("x-request-id", res.headers.get("x-request-id")!);
    for (const value of res.headers.getSetCookie())
      out.append("set-cookie", value);
    if (res.headers.has("location"))
      out.set("location", res.headers.get("location")!);
    return new Response(res.body, { status: res.status, headers: out });
  } catch {
    return Response.json(
      { detail: "Service unavailable. Please retry shortly." },
      { status: 503 },
    );
  }
}
export { proxy as GET, proxy as POST };

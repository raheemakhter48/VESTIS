"use client";
import { useEffect, useRef, useState } from "react";
import type { Product } from "./shared";
import { localPortrait } from "./portrait";
import { Sparkles } from "lucide-react";

function MagicTimer({ stage }: { stage: string }) {
  const [seconds, tick] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const timer = window.setInterval(() => {
      tick(Math.floor((performance.now() - start) / 1000));
    }, 250);
    return () => window.clearInterval(timer);
  }, []);
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <div className="relative isolate flex min-h-12 items-center gap-3 overflow-hidden rounded-lg bg-[#211e1b] px-4 py-2 text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-transparent via-[#ad773d]/40 to-transparent motion-safe:animate-pulse"
      />
      <span
        aria-hidden="true"
        className="relative grid size-8 shrink-0 place-items-center text-[#ffda98]"
      >
        <span className="absolute inset-0 rounded-full border border-white/20 border-t-[#ffda98] motion-safe:animate-spin" />
        <Sparkles size={16} className="motion-safe:animate-pulse" />
      </span>
      <span role="status" className="flex-1 text-sm font-medium">
        {stage}
      </span>
      <span
        role="timer"
        aria-label="Elapsed time"
        className="text-base font-medium tabular-nums text-[#ffda98]"
      >
        {pad(Math.floor(seconds / 60))}:{pad(seconds % 60)}
      </span>
    </div>
  );
}

const host = (
  process.env.NEXT_PUBLIC_FASHN_SPACE_URL?.trim() ||
  "https://fashn-ai-fashn-vton-1-5.hf.space"
).replace(/\/+$/, "");
const validSpace = /^https:\/\/[a-z0-9][a-z0-9-]*\.hf\.space$/.test(host);
const primary =
  "w-full min-h-12 bg-primary text-on-primary rounded-lg px-4 py-3 font-label-md text-label-md disabled:opacity-50";
function categoryFor(p: Product) {
  const s = (p.name + " " + p.category + " " + p.handle).toLowerCase();
  if (
    /jean|trouser|\bpants?\b|skirt|shorts|legging|bottom|jogger|chino/.test(s)
  )
    return "bottoms";
  if (/dress[ -]shirt/.test(s)) return "tops";
  if (/dress|jumpsuit|gown|one.piece|abaya/.test(s)) return "one-pieces";
  return "tops";
}

function generationError(reason: unknown, fallback: string) {
  const text =
    typeof reason === "object" && reason && "message" in reason
      ? String(reason.message)
      : String(reason);
  if (/quota|429|rate limit/i.test(text))
    return "Free generation limit reached. Try again later.";
  if (/failed to fetch|networkerror|network request/i.test(text))
    return "Could not connect. Check your connection and retry.";
  if (/pose|body not detected/i.test(text))
    return "Choose a clear front-facing photo with your whole body visible.";
  if (/queue full|no gpu|gpu unavailable/i.test(text))
    return "The free GPU is busy. Try again shortly.";
  return fallback;
}
async function jpeg(file: Blob) {
  if (
    !/^image\/(png|jpeg|webp|avif)$/.test(file.type) ||
    file.size > 12 * 1024 * 1024
  )
    throw Error();
  const bmp = await createImageBitmap(file);
  try {
    if (bmp.width * bmp.height > 32000000) throw Error();
    const canvas = document.createElement("canvas");
    const scale = Math.min(1, 1440 / Math.max(bmp.width, bmp.height));
    canvas.width = Math.max(1, Math.round(bmp.width * scale));
    canvas.height = Math.max(1, Math.round(bmp.height * scale));
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.97);
  } finally {
    bmp.close();
  }
}
export function AiLook({
  product,
  brand,
  variant,
}: {
  product: Product;
  brand: string;
  variant: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className={primary}
        onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}
      >
        Try on with AI
      </button>
      <dialog
        ref={dialog}
        aria-label="Virtual fitting"
        onClose={() => setOpen(false)}
        className="m-auto w-[min(94vw,620px)] max-h-[94dvh] overflow-auto rounded-xl bg-surface text-on-surface backdrop:bg-black/50"
      >
        {open && (
          <Session
            key={product.id + variant}
            p={product}
            brand={brand}
            variant={variant}
            close={() => dialog.current?.close()}
          />
        )}
      </dialog>
    </>
  );
}
function Session({
  p,
  brand,
  variant,
  close,
}: {
  p: Product;
  brand: string;
  variant: string;
  close: () => void;
}) {
  const [photo, setPhoto] = useState(() => localPortrait(brand));
  const [garment, setGarment] = useState(
    p.options?.[variant]?.image || p.images?.[0] || p.image || "",
  );
  const [category, setCategory] = useState(() => categoryFor(p));
  const [kind, setKind] = useState("model");
  const [fitted, setFitted] = useState(false);
  const [guidance, setGuidance] = useState(2);
  const references = Array.from(
    new Set(
      [p.options?.[variant]?.image, p.image, ...(p.images || [])].filter(
        (url): url is string => !!url,
      ),
    ),
  );
  const [provider, setProvider] = useState("magic-hour");
  const fashn = provider === "fashn";
  const service = provider === "magic-hour" ? "Magic Hour" : "Gemini";
  const [consent, agree] = useState(false);
  const [busy, status] = useState("");
  const [isGenerating, generating] = useState(false);
  const [error, report] = useState("");
  const [looks, setLooks] = useState<Blob[]>([]);
  const [selected, select] = useState(0);
  const [output, result] = useState("");
  const current = looks[selected];
  useEffect(() => {
    if (!current) return;
    const url = URL.createObjectURL(current);
    result(url);
    return () => URL.revokeObjectURL(url);
  }, [current]);
  const [before, compare] = useState(false);
  const job = useRef<AbortController | null>(null);
  useEffect(() => () => job.current?.abort(), []);
  async function pick(file: File | undefined, person: boolean) {
    if (!file) return;
    report("");
    agree(false);
    status("Preparing photo…");
    try {
      (person ? setPhoto : setGarment)(await jpeg(file));
    } catch {
      report("Choose a JPG, PNG or WebP under 12 MB and 32 megapixels.");
    } finally {
      status("");
    }
  }
  async function sample() {
    if (!validSpace) return report("Check the Hugging Face Space URL.");
    agree(false);
    report("");
    status("Loading FASHN sample…");
    try {
      const signal = AbortSignal.timeout(20000);
      const config = await (await fetch(host + "/config", { signal })).json();
      const example = config.components.find(
        (c: { type: string }) => c.type === "dataset",
      ).props.samples[0][0];
      const url = new URL(example.url, host);
      if (url.origin !== host) throw Error();
      setPhoto(await jpeg(await (await fetch(url, { signal })).blob()));
    } catch {
      report("Sample unavailable. Choose a demo photo from your device.");
    } finally {
      status("");
    }
  }
  async function generate() {
    if (fashn && !validSpace)
      return report("Check the Hugging Face Space URL.");
    if (busy || !photo || !garment || !consent) return;
    const controller = new AbortController();
    job.current = controller;
    generating(true);
    const signal = controller.signal;
    const timeout = setTimeout(() => {
      controller.abort();
      generating(false);
      status("");
      report("Generation took too long. Please retry.");
    }, 150000);
    signal.addEventListener("abort", () => clearTimeout(timeout), {
      once: true,
    });
    let client: import("@gradio/client").Client | undefined;
    let problem =
      "Could not read the garment. Choose a clothing photo from your device.";
    report("");
    status("Preparing your look…");
    try {
      const clothing = garment.startsWith("data:image/jpeg;base64,")
        ? garment
        : await jpeg(
            await (
              await fetch(garment, { signal, credentials: "omit" })
            ).blob(),
          );
      let rendered: Blob;
      if (!fashn) {
        status(`Creating your look with ${service}?`);
        problem = `${service} request failed. Check your connection.`;
        const body = JSON.stringify({
          provider,
          photo,
          garment: clothing,
          kind,
          category,
          consent,
        });
        if (body.length > 4200000) {
          report("Choose smaller photos.");
          return;
        }
        const res = await fetch("/api/try-on", {
          method: "POST",
          signal,
          headers: {
            "Content-Type": "application/json",
          },
          body,
        });
        if (!res.ok) {
          report((await res.json().catch(() => null))?.detail || problem);
          return;
        }
        rendered = await res.blob();
      } else {
        problem = "Generation failed. Retry or open the FASHN demo.";
        const { Client, handle_file } = await import("@gradio/client");
        signal.throwIfAborted();
        client = await Client.connect(host);
        signal.addEventListener("abort", () => client?.close(), { once: true });
        signal.throwIfAborted();
        const files = await Promise.all(
          [photo, clothing].map(async (src, i) =>
            handle_file(
              new File(
                [await (await fetch(src)).blob()],
                i ? "garment.jpg" : "person.jpg",
                { type: "image/jpeg" },
              ),
            ),
          ),
        );
        signal.throwIfAborted();
        status("Working on your look…");
        const response = await client.predict("/try_on", [
          ...files,
          category,
          kind,
          50,
          guidance,
          crypto.getRandomValues(new Uint32Array(1))[0] % 2147483647,
          !fitted,
        ]);
        const [image] = response.data as Array<{ url?: string }>;
        if (!image?.url || new URL(image.url, host).origin !== host)
          throw Error();
        signal.throwIfAborted();
        status("Loading your look…");
        problem = "The result could not be loaded. Please try again.";
        const res = await fetch(new URL(image.url, host), {
          signal,
          credentials: "omit",
        });
        if (!res.ok) throw Error();
        rendered = await res.blob();
      }
      if (!/^image\/(png|jpeg|webp|avif)$/.test(rendered.type)) throw Error();
      const decoded = await createImageBitmap(rendered);
      decoded.close();
      if (!signal.aborted) {
        select(looks.length);
        setLooks([...looks, rendered]);
        compare(false);
      }
    } catch (reason) {
      if (!signal.aborted) report(generationError(reason, problem));
    } finally {
      clearTimeout(timeout);
      if (!client?.closed) client?.close();
      if (!signal.aborted) {
        generating(false);
        status("");
      }
    }
  }
  return (
    <div className="p-4 sm:p-6 space-y-4 text-sm">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="uppercase tracking-widest text-xs text-secondary">
            Vestis · AI fitting
          </p>
          <h2 className="font-headline-md text-xl">
            {p.name} · {variant}
          </h2>
        </div>
        <button type="button" className="underline p-2" onClick={close}>
          Close
        </button>
      </div>
      {current && output ? (
        <>
          <img
            className="w-full h-[52dvh] object-contain"
            alt={before ? "Your photo" : "AI try-on result"}
            src={before ? photo : output}
          />
          <div className="flex items-center gap-3">
            <img
              src={garment}
              alt="Garment sent to the model"
              className="w-16 h-20 object-contain"
            />
            <p>
              Original garment · Check details against the AI preview. Design
              and fit may differ.
            </p>
          </div>
          <div className="flex justify-between gap-2 flex-wrap underline">
            <button onClick={() => compare(!before)}>
              {before ? "Show result" : "Show original"}
            </button>
            <a
              download={`vestis-look-${selected + 1}.${current.type.split("/")[1]}`}
              href={output}
            >
              Download look
            </a>
            <button
              disabled={isGenerating}
              onClick={() => {
                setLooks([]);
                select(0);
                result("");
                report("");
                agree(false);
              }}
            >
              New look
            </button>
          </div>
          {looks.length > 1 && (
            <div className="flex gap-2">
              {looks.map((_, i) => (
                <button
                  key={i}
                  aria-pressed={selected === i}
                  className="rounded-lg border px-4 py-2 aria-pressed:bg-primary aria-pressed:text-on-primary"
                  onClick={() => {
                    select(i);
                    compare(false);
                  }}
                >
                  Look {i + 1}
                </button>
              ))}
            </div>
          )}
          {isGenerating ? (
            <MagicTimer stage={busy} />
          ) : (
            looks.length < 3 && (
              <button type="button" className={primary} onClick={generate}>
                Generate another version
              </button>
            )
          )}
          {error && <p role="alert">{error}</p>}
        </>
      ) : (
        <fieldset disabled={!!busy} className="space-y-4 min-w-0">
          <div className="grid grid-cols-2 gap-3">
            {[photo, garment].map((src, i) => (
              <label key={i} className="cursor-pointer text-center">
                <div className="h-[min(31dvh,260px)] bg-surface-container-low rounded-lg flex items-center justify-center">
                  {src ? (
                    <img
                      className="size-full object-contain"
                      src={src}
                      alt={i ? "Selected garment" : "Your photo"}
                    />
                  ) : (
                    <span>+ Add photo</span>
                  )}
                </div>
                <span className="block py-2 underline">
                  {i
                    ? "Change garment photo"
                    : photo
                      ? "Change my photo"
                      : "Choose my photo"}
                </span>
                <input
                  className="sr-only"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(e) => {
                    pick(e.target.files?.[0], i === 0);
                    e.target.value = "";
                  }}
                />
              </label>
            ))}
          </div>
          {references.length > 1 && (
            <div>
              <p>
                Choose a front view in the selected color. Keep the collar,
                closures and pockets visible.
              </p>
              <div className="flex gap-2 overflow-x-auto py-2">
                {references.map((url, i) => (
                  <button
                    key={url}
                    type="button"
                    aria-pressed={url === garment}
                    className="shrink-0 rounded border-2 border-transparent aria-pressed:border-primary"
                    onClick={() => {
                      setGarment(url);
                      agree(false);
                      report("");
                    }}
                  >
                    <img
                      className="w-16 h-20 object-contain"
                      loading="lazy"
                      src={url}
                      alt={`Product photo ${i + 1}`}
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
          <button
            type="button"
            className="underline text-secondary"
            onClick={sample}
          >
            Use FASHN sample photo
          </button>
          <p>
            Use even daylight and a straight-on photo with arms slightly apart.
            For shirts, show your head to hips in a fitted tee. For dresses or
            trousers, include your feet.
          </p>
          <div className="grid grid-cols-2 gap-3">
            <select
              aria-label="Clothing type"
              className="border rounded-lg p-2 min-w-0"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="tops">Top / jacket</option>
              <option value="bottoms">Bottoms</option>
              <option value="one-pieces">Dress / one-piece</option>
            </select>
            {provider !== "magic-hour" && (
              <select
                aria-label="Garment image type"
                className="border rounded-lg p-2 min-w-0"
                value={kind}
                onChange={(e) => setKind(e.target.value)}
              >
                <option value="model">On a model</option>
                <option value="flat-lay">Garment only</option>
              </select>
            )}
          </div>
          {categoryFor(p) === "bottoms" && (
            <p
              role="status"
              className="rounded-lg bg-surface-container-low p-3"
            >
              {category !== "bottoms" && (
                <button
                  type="button"
                  className="underline font-medium"
                  onClick={() => setCategory("bottoms")}
                >
                  Switch to Bottoms
                </button>
              )}{" "}
              For trousers, use a standing photo showing your waist, legs and
              feet.
            </p>
          )}
          <label className="flex justify-between gap-2 items-center">
            AI model
            <select
              className="border rounded-lg p-2"
              value={provider}
              onChange={(e) => {
                setProvider(e.target.value);
                agree(false);
                report("");
              }}
            >
              <option value="magic-hour">Magic Hour</option>
              <option value="fashn">FASHN - Free</option>
              <option value="gemini">Gemini - Nano Banana 2</option>
            </select>
          </label>
          {fashn && (
            <details>
              <summary className="cursor-pointer">
                Fit and fabric options
              </summary>
              <label className="flex gap-2 mt-3">
                <input
                  type="checkbox"
                  checked={fitted}
                  onChange={(e) => setFitted(e.target.checked)}
                />
                Closer fit for shirts and fitted tops
              </label>
              <label className="flex gap-2 mt-3">
                Garment detail
                <select
                  value={guidance}
                  onChange={(e) => setGuidance(Number(e.target.value))}
                >
                  <option value="1.5">Balanced</option>
                  <option value="2">Strong</option>
                  <option value="2.5">Stronger</option>
                </select>
              </label>
            </details>
          )}
          <label className="flex items-start gap-2">
            <input
              type="checkbox"
              className="mt-1 shrink-0"
              checked={consent}
              onChange={(e) => agree(e.target.checked)}
            />
            {provider === "magic-hour"
              ? "I have permission to send both photos through VESTIS to Magic Hour. Each generation uses 25 API credits."
              : provider === "gemini"
                ? "I have permission to send both photos through VESTIS to Google Gemini. Each generation may incur API charges."
                : `I have permission to send both images to the FASHN demo on Hugging Face (${validSpace ? new URL(host).hostname : "invalid URL"}). Use non-sensitive demo photos only.`}
          </label>
          {isGenerating ? (
            <MagicTimer stage={busy} />
          ) : (
            <button
              type="button"
              className={primary}
              disabled={!consent || !photo || !garment || !!busy}
              onClick={generate}
              aria-live="polite"
            >
              {busy || "Generate AI look"}
            </button>
          )}
          {error && (
            <p role="alert">
              {error}{" "}
              {fashn && (
                <a
                  className="underline"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={
                    validSpace
                      ? host
                      : "https://huggingface.co/spaces/fashn-ai/fashn-vton-1.5"
                  }
                >
                  Open FASHN demo
                </a>
              )}
            </p>
          )}
        </fieldset>
      )}
    </div>
  );
}

"use client";
import { useEffect, useRef } from "react";
export default function WidgetDemo() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = host.current!;
    const script = document.createElement("script");
    script.src = "/widget.js";
    script.dataset.store = "demo";
    script.dataset.product = "meher";
    node.append(script);
    return () => node.replaceChildren();
  }, []);
  return (
    <main className="legacy">
      <h1>Meher Kurta</h1>
      <div ref={host} />
    </main>
  );
}

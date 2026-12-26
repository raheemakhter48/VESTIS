"use client";
import { createContext, useContext, useEffect, useState } from "react";
export const BrandScope = createContext<string | undefined>(undefined);
type Identity = { name?: string; logo?: string };
export function VestisLogo({
  store,
  size = "md",
  className = "",
}: {
  store?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const scope = useContext(BrandScope);
  const slug = store || scope;
  const [profile, setProfile] = useState<Identity & { slug: string }>();
  useEffect(() => {
    if (!slug || !/^[a-z0-9-]+$/.test(slug)) return;
    const controller = new AbortController();
    fetch("/v1/stores/" + slug + "/identity", {
      signal: controller.signal,
      cache: "no-store",
    })
      .then((res) => (res.ok ? res.json() : {}))
      .then((data) => {
        if (!controller.signal.aborted) setProfile({ ...data, slug });
      })
      .catch(() => {});
    return () => controller.abort();
  }, [slug]);
  if (
    profile &&
    slug === profile.slug &&
    profile.name &&
    profile.name !== "Merchant"
  ) {
    if (profile.logo)
      return (
        <img
          src={profile.logo}
          alt={profile.name}
          referrerPolicy="no-referrer"
          className={
            "inline-block max-w-[min(36vw,160px)] object-contain " +
            (size === "sm" ? "h-6" : "h-9") +
            " " +
            className
          }
          onError={() => setProfile({ ...profile, logo: undefined })}
        />
      );
    return (
      <span
        className={
          "inline-block truncate align-middle max-w-[min(38vw,190px)] " +
          className
        }
        title={profile.name}
      >
        {profile.name}
      </span>
    );
  }
  const sizes = {
    sm: { text: "text-base tracking-[0.26em]", rule: "h-[1px] mt-0.5" },
    md: {
      text: "text-[22px] leading-none tracking-[0.28em]",
      rule: "h-[1.5px] mt-1",
    },
    lg: {
      text: "text-3xl leading-none tracking-[0.3em]",
      rule: "h-[1.5px] mt-1.5",
    },
  }[size];

  return (
    <span
      className={`inline-flex flex-col items-center select-none ${className}`}
      aria-label="VESTIS"
    >
      <span
        className={`${sizes.text} font-normal uppercase text-current`}
        style={{
          fontFamily:
            "'Playfair Display Variable', 'Playfair Display', Georgia, serif",
        }}
      >
        VESTIS
      </span>
      <span
        aria-hidden="true"
        className={`block w-full ${sizes.rule}`}
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, #b39264 14%, #b39264 86%, transparent 100%)",
        }}
      />
    </span>
  );
}

export function VestisLogo({
  size = "md",
  className = "",
}: {
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizes = {
    sm: { text: "text-base tracking-[0.26em]", rule: "h-[1px] mt-0.5" },
    md: { text: "text-[22px] leading-none tracking-[0.28em]", rule: "h-[1.5px] mt-1" },
    lg: { text: "text-3xl leading-none tracking-[0.3em]", rule: "h-[1.5px] mt-1.5" },
  }[size];

  return (
    <span
      className={`inline-flex flex-col items-center select-none ${className}`}
      aria-label="VESTIS"
    >
      <span
        className={`${sizes.text} font-normal uppercase text-current`}
        style={{
          fontFamily: "'Playfair Display Variable', 'Playfair Display', Georgia, serif",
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

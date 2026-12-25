import { useId } from "react";
import type { Product } from "./shared";
export default function Garment({ p }: { p: Product }) {
  const id = "g" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const url = (key: string) => "url(#" + id + key + ")";
  const h = { shirt: 201, kurta: 255 }[p.category.toLowerCase()] || 298;
  const w = h > 260 ? 98 : 67;
  const path =
    "M98 14 Q120 53 142 14 L181 27 Q190 30 194 45 L230 156 L201 167 L166 79 Q163 120 " +
    (120 + w) +
    " " +
    h +
    " Q120 " +
    (h + 15) +
    " " +
    (120 - w) +
    " " +
    h +
    " Q77 120 74 79 L39 167 L10 156 L46 45 Q50 30 59 27Z";
  return (
    <svg
      viewBox={`0 ${(h - 300) / 2} 240 325`}
      aria-hidden
      className="size-full drop-shadow-[0_10px_8px_rgba(64,36,18,.18)]"
    >
      <defs>
        <linearGradient id={id + "silk"}>
          {[
            0.22, 0.02, 0.25, 0.05, 0.4, 0.04, 0.16, 0.03, 0.33, 0.08, 0.38,
            0.01, 0.24, 0.04, 0.29,
          ].map((v, i) => (
            <stop
              key={i}
              offset={i / 14}
              stopColor={i % 2 ? "white" : "#180d10"}
              stopOpacity={v}
            />
          ))}
        </linearGradient>
        <pattern
          id={id + "print"}
          width="24"
          height="32"
          patternUnits="userSpaceOnUse"
        >
          <g fill="#f3d8a4" opacity=".88">
            {[0, 1].map((k) => (
              <g
                key={k}
                transform={
                  "translate(" + (6 + 12 * k) + " " + (8 + k * 16) + ")"
                }
              >
                <path d="M0-4Q4 0 0 2Q-4 0 0-4M-4 1Q0 1 0 4Q-3 4-4 1M4 1Q0 1 0 4Q3 4 4 1" />
                <circle r=".8" cy="5" />
              </g>
            ))}
          </g>
        </pattern>
        <pattern
          id={id + "border"}
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 5L5 0 10 5 5 10Z"
            fill="none"
            stroke="#efd8a0"
            strokeWidth="1.2"
          />
          <circle cx="5" cy="5" r="1.5" fill="#efd8a0" />
        </pattern>
      </defs>
      <path d="M98 14Q120 9 142 14V55H98Z" fill={p.color} />
      <path d="M98 14Q120 9 142 14V55H98Z" opacity=".38" />
      {[p.color, url("print"), url("silk")].map((fill) => (
        <path key={fill} d={path} fill={fill} />
      ))}
      <g fill="none" stroke="#efd8a0">
        {[0, 5, 10].map((k) => (
          <path
            key={k}
            d={
              "M" +
              (98 - k) +
              " " +
              (15 + k / 3) +
              " Q" +
              (98 - k) +
              " 43 " +
              (117 - k) +
              " " +
              (46 + k) +
              " L" +
              (117 - k) +
              " 88 L120 " +
              (94 + k) +
              " L" +
              (123 + k) +
              " 88 V" +
              (46 + k) +
              " Q" +
              (142 + k) +
              " 43 " +
              (142 + k) +
              " " +
              (15 + k / 3)
            }
            strokeWidth={k === 5 ? 3 : 1.4}
          />
        ))}
        <path
          d={
            "M" +
            (121 - w) +
            " " +
            (h - 3) +
            "q" +
            (w - 1) +
            " 15 " +
            (2 * w - 2) +
            " 0 M" +
            (124 - w) +
            " " +
            (h - 18) +
            "q" +
            (w - 4) +
            " 15 " +
            (2 * w - 8) +
            " 0 M12 153l28 11M14 143l29 11M228 153l-28 11M226 143l-29 11"
          }
          strokeWidth="2"
        />
        <path
          d={
            "M" +
            (123 - w) +
            " " +
            (h - 10) +
            "q" +
            (w - 3) +
            " 15 " +
            (2 * w - 6) +
            " 0"
          }
          stroke={url("border")}
          strokeWidth="11"
        />
      </g>
    </svg>
  );
}

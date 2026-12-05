"use client";

import { useState } from "react";
import { formatPrice } from "@/lib/utils";

interface Datum {
  month: string;
  value: number;
}

const BAR = "#3F7A45"; // validated single-series hue (light surface)
const compact = (n: number) => (n >= 100000 ? `₹${(n / 100000).toFixed(n % 100000 ? 1 : 0)}L` : `₹${Math.round(n / 1000)}K`);

/**
 * Single-series column chart with hover tooltips and a table view.
 * Title names the series, so no legend is drawn.
 */
export function RevenueChart({ data, title }: { data: readonly Datum[]; title: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const [showTable, setShowTable] = useState(false);
  const width = 640;
  const height = 240;
  const pad = { top: 16, right: 8, bottom: 28, left: 48 };
  const max = Math.ceil(Math.max(...data.map((d) => d.value)) / 200000) * 200000;
  const ticks = Array.from({ length: 4 }, (_, i) => (max / 3) * i);
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;
  const band = innerW / data.length;
  const barW = Math.min(24, band * 0.5);
  const y = (v: number) => pad.top + innerH - (v / max) * innerH;
  const last = data.length - 1;

  return (
    <figure>
      <div className="flex items-center justify-between gap-3">
        <figcaption className="text-sm font-semibold text-charcoal">{title}</figcaption>
        <button type="button" onClick={() => setShowTable((s) => !s)} className="text-xs text-forest link-underline" aria-pressed={showTable}>
          {showTable ? "Show chart" : "Show table"}
        </button>
      </div>
      {showTable ? (
        <table className="mt-4 w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs text-muted-foreground">
              <th scope="col" className="py-2">Month</th>
              <th scope="col" className="py-2 text-right">Revenue (sample)</th>
            </tr>
          </thead>
          <tbody>
            {data.map((d) => (
              <tr key={d.month} className="border-b border-border">
                <td className="py-2">{d.month}</td>
                <td className="py-2 text-right tabular-nums">{formatPrice(d.value)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="relative mt-4">
          <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full" role="img" aria-label={`${title}. ${data.map((d) => `${d.month} ${formatPrice(d.value)}`).join(", ")}`}>
            {ticks.map((t) => (
              <g key={t}>
                <line x1={pad.left} x2={width - pad.right} y1={y(t)} y2={y(t)} stroke="#e6e2d8" strokeWidth={1} />
                <text x={pad.left - 8} y={y(t)} dy="0.32em" textAnchor="end" className="fill-muted-foreground text-[11px]">
                  {compact(t)}
                </text>
              </g>
            ))}
            {data.map((d, i) => {
              const cx = pad.left + band * i + band / 2;
              const top = y(d.value);
              const h = pad.top + innerH - top;
              const r = 4;
              const x0 = cx - barW / 2;
              const path = `M${x0},${top + h} V${top + r} Q${x0},${top} ${x0 + r},${top} H${x0 + barW - r} Q${x0 + barW},${top} ${x0 + barW},${top + r} V${top + h} Z`;
              return (
                <g key={d.month}>
                  <path d={path} fill={BAR} opacity={hover === null || hover === i ? 1 : 0.45} />
                  <text x={cx} y={height - 8} textAnchor="middle" className="fill-muted-foreground text-[11px]">
                    {d.month}
                  </text>
                  {i === last ? (
                    <text x={cx} y={top - 6} textAnchor="middle" className="fill-charcoal text-[11px] font-semibold">
                      {compact(d.value)}
                    </text>
                  ) : null}
                  <rect
                    x={cx - band / 2}
                    y={pad.top}
                    width={band}
                    height={innerH}
                    fill="transparent"
                    onMouseEnter={() => setHover(i)}
                    onMouseLeave={() => setHover(null)}
                    onFocus={() => setHover(i)}
                    onBlur={() => setHover(null)}
                    tabIndex={0}
                    aria-label={`${d.month}: ${formatPrice(d.value)}`}
                  />
                </g>
              );
            })}
          </svg>
          {hover !== null ? (
            <div
              role="status"
              className="pointer-events-none absolute -translate-x-1/2 rounded-md bg-charcoal px-3 py-2 text-xs text-ivory shadow-lg"
              style={{ left: `${((pad.left + band * hover + band / 2) / width) * 100}%`, top: 0 }}
            >
              <span className="block text-ivory/70">{data[hover].month} · sample</span>
              <span className="font-semibold tabular-nums">{formatPrice(data[hover].value)}</span>
            </div>
          ) : null}
        </div>
      )}
    </figure>
  );
}

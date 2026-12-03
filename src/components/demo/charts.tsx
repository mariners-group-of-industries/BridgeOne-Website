"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { TrendingDown, TrendingUp } from "@/components/ui/glyphs";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Path helpers                                                        */
/* ------------------------------------------------------------------ */
function toPath(values: number[], w: number, h: number, pad = 4) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const span = max - min || 1;
  const step = (w - pad * 2) / (values.length - 1);
  const pts = values.map((v, i) => [pad + i * step, pad + (h - pad * 2) * (1 - (v - min) / span)] as const);
  // Smooth cubic path (Catmull-Rom → Bezier)
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return { d, pts };
}

/* ------------------------------------------------------------------ */
/* Area chart with drawing line                                        */
/* ------------------------------------------------------------------ */
export function AreaChart({
  values,
  compare,
  color = "#2563EB",
  height = 120,
  delay = 0,
  className,
  gridLines = 3,
  dark = false,
}: {
  values: number[];
  compare?: number[];
  color?: string;
  height?: number;
  delay?: number;
  className?: string;
  gridLines?: number;
  dark?: boolean;
}) {
  const w = 400;
  const h = height;
  const { d, pts } = toPath(values, w, h);
  const area = `${d} L${pts[pts.length - 1][0]},${h} L${pts[0][0]},${h} Z`;
  const gid = `g${color.replace("#", "")}${values.length}${Math.round(values[0])}`;
  const last = pts[pts.length - 1];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className={cn("block h-full w-full overflow-visible", className)} aria-hidden="true">
      <defs>
        <linearGradient id={gid} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.22" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {Array.from({ length: gridLines }).map((_, i) => (
        <line
          key={i}
          x1="0"
          x2={w}
          y1={((i + 1) * h) / (gridLines + 1)}
          y2={((i + 1) * h) / (gridLines + 1)}
          stroke={dark ? "rgba(255,255,255,0.06)" : "rgba(148,163,184,0.1)"}
          strokeDasharray="3 4"
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {compare ? (
        <path
          d={toPath(compare, w, h).d}
          fill="none"
          stroke={dark ? "rgba(255,255,255,0.22)" : "rgba(148,163,184,0.38)"}
          strokeWidth="1.5"
          strokeDasharray="4 4"
          vectorEffect="non-scaling-stroke"
          className="anim-fade"
          style={{ "--d": `${delay + 300}ms` } as CSSProperties}
        />
      ) : null}
      <path d={area} fill={`url(#${gid})`} className="anim-fade" style={{ "--d": `${delay + 400}ms` } as CSSProperties} />
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        pathLength={1}
        vectorEffect="non-scaling-stroke"
        className="anim-draw"
        style={{ "--len": 1, "--d": `${delay}ms` } as CSSProperties}
      />
      <circle cx={last[0]} cy={last[1]} r="3.5" fill="var(--surface-window)" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" className="anim-fade" style={{ "--d": `${delay + 1200}ms` } as CSSProperties} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Bar chart                                                           */
/* ------------------------------------------------------------------ */
export function BarChart({
  values,
  color = "#2563EB",
  muted = "#1E2B47",
  highlight,
  delay = 0,
  className,
  labels,
  dark = false,
}: {
  values: number[];
  color?: string;
  muted?: string;
  highlight?: number;
  delay?: number;
  className?: string;
  labels?: string[];
  dark?: boolean;
}) {
  const max = Math.max(...values);
  return (
    <div className={cn("flex h-full flex-col", className)} aria-hidden="true">
      <div className="flex flex-1 items-end gap-[6%]">
        {values.map((v, i) => (
          <div key={i} className="flex h-full flex-1 items-end">
            <div
              className="anim-grow-y w-full rounded-t-[3px]"
              style={
                {
                  height: `${(v / max) * 100}%`,
                  backgroundColor: highlight === undefined || highlight === i ? color : muted,
                  "--d": `${delay + i * 60}ms`,
                } as CSSProperties
              }
            />
          </div>
        ))}
      </div>
      {labels ? (
        <div className={cn("mt-1.5 flex gap-[6%] font-mono text-[9px]", dark ? "text-slate-500" : "text-slate-400")}>
          {labels.map((l, i) => (
            <span key={i} className="flex-1 text-center">
              {l}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Donut / progress ring                                               */
/* ------------------------------------------------------------------ */
export function Ring({
  value,
  size = 64,
  stroke = 7,
  color = "#2563EB",
  track = "#1A2741",
  delay = 0,
  children,
}: {
  value: number;
  size?: number;
  stroke?: number;
  color?: string;
  track?: string;
  delay?: number;
  children?: ReactNode;
}) {
  const r = (size - stroke) / 2;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }} aria-hidden="true">
      <svg viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray={`${value} 100`}
          className="anim-draw"
          style={{ "--len": 100, "--d": `${delay}ms` } as CSSProperties}
        />
      </svg>
      {children ? <div className="absolute inset-0 flex items-center justify-center">{children}</div> : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Count-up number (final value rendered on the server)                */
/* ------------------------------------------------------------------ */
export function CountUp({
  to,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1100,
  delay = 0,
  className,
}: {
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVal(to);
      return;
    }
    let raf = 0;
    let timer = 0;
    const from = 0;
    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        setVal(from + (to - from) * eased);
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVal(from);
          timer = window.setTimeout(run, delay);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [to, duration, delay]);

  return (
    <span ref={ref} className={cn("tabular", className)}>
      {prefix}
      {val.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* KPI card                                                            */
/* ------------------------------------------------------------------ */
export function KpiCard({
  label,
  value,
  delta,
  tone = "up",
  icon,
  delay = 0,
  className,
  children,
  dark = false,
}: {
  label: string;
  value: ReactNode;
  delta?: string;
  tone?: "up" | "down" | "neutral";
  icon?: ReactNode;
  delay?: number;
  className?: string;
  children?: ReactNode;
  dark?: boolean;
}) {
  return (
    <div
      className={cn(
        "anim-rise rounded-xl border p-3",
        dark ? "border-white/10 bg-white/[0.03]" : "border-slate-200/90 bg-white",
        className
      )}
      style={{ "--d": `${delay}ms` } as CSSProperties}
    >
      <div className="flex items-center justify-between gap-2">
        <span className={cn("truncate text-[11px] font-medium", dark ? "text-slate-400" : "text-slate-500")}>{label}</span>
        {icon ? <span className={dark ? "text-slate-500" : "text-slate-400"}>{icon}</span> : null}
      </div>
      <div className="mt-1.5 flex items-end justify-between gap-2">
        <span className={cn("tabular text-lg font-semibold leading-none tracking-tight", dark ? "text-white" : "text-slate-900")}>{value}</span>
        {delta ? <Delta value={delta} tone={tone} /> : null}
      </div>
      {children}
    </div>
  );
}

export function Delta({ value, tone }: { value: string; tone: "up" | "down" | "neutral" }) {
  const Icon = tone === "down" ? TrendingDown : TrendingUp;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-[10px] font-medium tabular",
        tone === "up" && "bg-emerald-50 text-emerald-700",
        tone === "down" && "bg-rose-50 text-rose-700",
        tone === "neutral" && "bg-slate-100 text-slate-600"
      )}
    >
      {tone !== "neutral" ? <Icon className="h-3 w-3" aria-hidden="true" /> : null}
      {value}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Status badge                                                        */
/* ------------------------------------------------------------------ */
const STATUS_STYLES = {
  green: "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
  amber: "bg-amber-50 text-amber-700 ring-amber-600/15",
  red: "bg-rose-50 text-rose-700 ring-rose-600/15",
  blue: "bg-blue-50 text-blue-700 ring-blue-600/15",
  slate: "bg-slate-100 text-slate-600 ring-slate-500/15",
  teal: "bg-teal-50 text-teal-700 ring-teal-600/15",
} as const;

export function Status({ tone, children }: { tone: keyof typeof STATUS_STYLES; children: ReactNode }) {
  return (
    <span className={cn("inline-flex items-center gap-1 whitespace-nowrap rounded-sm px-1.5 py-0.5 text-[10px] font-medium ring-1 ring-inset", STATUS_STYLES[tone])}>
      <span className="h-1 w-1 rounded-full bg-current" aria-hidden="true" />
      {children}
    </span>
  );
}

export function Avatar({ initials, color = "#2563EB", size = 22 }: { initials: string; color?: string; size?: number }) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full font-medium text-white ring-2 ring-[var(--surface-window)]"
      style={{ width: size, height: size, backgroundColor: color, fontSize: size * 0.4 }}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}

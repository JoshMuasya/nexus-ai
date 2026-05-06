"use client"

import * as React from "react"
import { ArrowUpRight, ArrowDownRight } from "lucide-react"
import { Card } from "../ui/card"

/* ----------------------------------------------------------------------------
   Data
---------------------------------------------------------------------------- */

const usageData = [
    { day: "Mon", requests: 1240, prev: 1080 },
    { day: "Tue", requests: 1820, prev: 1490 },
    { day: "Wed", requests: 1560, prev: 1320 },
    { day: "Thu", requests: 2240, prev: 1810 },
    { day: "Fri", requests: 2890, prev: 2510 },
    { day: "Sat", requests: 1120, prev: 1180 },
    { day: "Sun", requests: 980, prev: 1090 },
]

const deptData = [
    { dept: "Engineering", value: 4200, members: 64 },
    { dept: "Support", value: 2950, members: 38 },
    { dept: "Sales", value: 3100, members: 42 },
    { dept: "Marketing", value: 2300, members: 26 },
    { dept: "HR", value: 1800, members: 18 },
    { dept: "Legal", value: 1450, members: 12 },
].sort((a, b) => b.value - a.value)

const PERIOD_OPTIONS = ["24H", "7D", "30D", "90D"] as const
type Period = (typeof PERIOD_OPTIONS)[number]

/* ----------------------------------------------------------------------------
   Shared atoms
---------------------------------------------------------------------------- */

function MonoLabel({
    children,
    className = "",
}: {
    children: React.ReactNode
    className?: string
}) {
    return (
        <span
            className={`text-[10px] uppercase tracking-[0.2em] text-muted-foreground/70 ${className}`}
            style={{
                fontFamily: "var(--font-mono, ui-monospace, SFMono-Regular, monospace)",
            }}
        >
            {children}
        </span>
    )
}

function SerifNumber({
    children,
    size = "lg",
}: {
    children: React.ReactNode
    size?: "md" | "lg" | "xl"
}) {
    const sizes = {
        md: "text-xl",
        lg: "text-3xl",
        xl: "text-[2.5rem]",
    }
    return (
        <span
            className={`${sizes[size]} leading-none tabular-nums tracking-tight`}
            style={{
                fontFamily:
                    "'Fraunces', 'Source Serif Pro', ui-serif, Georgia, serif",
                fontVariationSettings: "'opsz' 144, 'SOFT' 30",
                letterSpacing: "-0.025em",
            }}
        >
            {children}
        </span>
    )
}

function PeriodSelector({
    value,
    onChange,
}: {
    value: Period
    onChange: (p: Period) => void
}) {
    return (
        <div className="inline-flex items-center rounded-lg border border-border/60 bg-surface/40 p-0.5">
            {PERIOD_OPTIONS.map((opt) => {
                const active = opt === value
                return (
                    <button
                        key={opt}
                        onClick={() => onChange(opt)}
                        className={`relative h-6 px-2.5 text-[10px] uppercase tracking-[0.15em] rounded-md transition-colors ${active
                            ? "text-foreground bg-white/[0.06]"
                            : "text-muted-foreground/70 hover:text-foreground"
                            }`}
                        style={{
                            fontFamily: "var(--font-mono, ui-monospace, monospace)",
                        }}
                    >
                        {opt}
                    </button>
                )
            })}
        </div>
    )
}

/* ----------------------------------------------------------------------------
   Usage chart — custom SVG with comparison overlay + crosshair tooltip
---------------------------------------------------------------------------- */

type UsagePoint = (typeof usageData)[number]

function UsageChart({ data }: { data: UsagePoint[] }) {
    const [hoverIdx, setHoverIdx] = React.useState<number | null>(null)
    const svgRef = React.useRef<SVGSVGElement>(null)

    // Use a ResizeObserver-free approach: track container width via a state set on mount + resize.
    const wrapRef = React.useRef<HTMLDivElement>(null)
    const [w, setW] = React.useState(720)
    const h = 240

    React.useEffect(() => {
        if (!wrapRef.current) return
        const el = wrapRef.current
        const update = () => setW(el.clientWidth || 720)
        update()
        const ro = new ResizeObserver(update)
        ro.observe(el)
        return () => ro.disconnect()
    }, [])

    const padding = { top: 24, right: 16, bottom: 28, left: 44 }
    const innerW = Math.max(0, w - padding.left - padding.right)
    const innerH = h - padding.top - padding.bottom

    const max = Math.max(...data.flatMap((d) => [d.requests, d.prev]))
    const niceMax = Math.ceil(max / 500) * 500

    const xFor = (i: number) => padding.left + (i / (data.length - 1)) * innerW
    const yFor = (v: number) => padding.top + innerH - (v / niceMax) * innerH

    // Smoothed path
    const buildPath = (key: "requests" | "prev") => {
        const pts = data.map((d, i) => [xFor(i), yFor(d[key])] as const)
        return pts
            .map(([x, y], i) => {
                if (i === 0) return `M ${x} ${y}`
                const [px, py] = pts[i - 1]
                const cx = (px + x) / 2
                return `C ${cx} ${py}, ${cx} ${y}, ${x} ${y}`
            })
            .join(" ")
    }

    const linePath = buildPath("requests")
    const prevPath = buildPath("prev")
    const areaPath = `${linePath} L ${xFor(data.length - 1)} ${padding.top + innerH} L ${xFor(0)} ${padding.top + innerH} Z`

    // Y-axis ticks: 4 evenly spaced, formatted as K
    const yTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => {
        const v = niceMax * t
        return {
            v,
            y: yFor(v),
            label: v >= 1000 ? `${(v / 1000).toFixed(1)}K` : `${v}`,
        }
    })

    const handleMove = (e: React.MouseEvent<SVGSVGElement>) => {
        const rect = svgRef.current?.getBoundingClientRect()
        if (!rect) return
        const x = e.clientX - rect.left
        const ratio = (x - padding.left) / innerW
        const idx = Math.round(ratio * (data.length - 1))
        if (idx >= 0 && idx < data.length) setHoverIdx(idx)
    }

    const hovered = hoverIdx !== null ? data[hoverIdx] : null
    const hoverDelta =
        hovered && hovered.prev > 0
            ? ((hovered.requests - hovered.prev) / hovered.prev) * 100
            : 0

    return (
        <div ref={wrapRef} className="relative w-full" style={{ height: h }}>
            <svg
                ref={svgRef}
                width={w}
                height={h}
                onMouseMove={handleMove}
                onMouseLeave={() => setHoverIdx(null)}
                className="overflow-visible"
            >
                <defs>
                    <linearGradient id="usage-grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="rgb(192,132,252)" stopOpacity="0.22" />
                        <stop offset="100%" stopColor="rgb(192,132,252)" stopOpacity="0" />
                    </linearGradient>
                </defs>

                {/* Y gridlines + labels */}
                {yTicks.map((t) => (
                    <g key={t.v}>
                        <line
                            x1={padding.left}
                            x2={w - padding.right}
                            y1={t.y}
                            y2={t.y}
                            stroke="currentColor"
                            strokeWidth={1}
                            className="text-border/30"
                            strokeDasharray="2 4"
                        />
                        <text
                            x={padding.left - 10}
                            y={t.y}
                            dominantBaseline="middle"
                            textAnchor="end"
                            className="fill-muted-foreground/60"
                            style={{
                                fontFamily: "var(--font-mono, ui-monospace, monospace)",
                                fontSize: 10,
                                letterSpacing: "0.05em",
                            }}
                        >
                            {t.label}
                        </text>
                    </g>
                ))}

                {/* Previous-period dashed line */}
                <path
                    d={prevPath}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.25}
                    strokeDasharray="3 4"
                    className="text-muted-foreground/40"
                />

                {/* Current-period area + line */}
                <path d={areaPath} fill="url(#usage-grad)" />
                <path
                    d={linePath}
                    fill="none"
                    stroke="rgb(192,132,252)"
                    strokeWidth={1.75}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />

                {/* X labels */}
                {data.map((d, i) => (
                    <text
                        key={d.day}
                        x={xFor(i)}
                        y={h - 8}
                        textAnchor="middle"
                        className="fill-muted-foreground/60"
                        style={{
                            fontFamily: "var(--font-mono, ui-monospace, monospace)",
                            fontSize: 10,
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                        }}
                    >
                        {d.day}
                    </text>
                ))}

                {/* Hover crosshair + dot */}
                {hoverIdx !== null && (
                    <g>
                        <line
                            x1={xFor(hoverIdx)}
                            x2={xFor(hoverIdx)}
                            y1={padding.top}
                            y2={padding.top + innerH}
                            stroke="rgb(192,132,252)"
                            strokeOpacity="0.4"
                            strokeWidth={1}
                            strokeDasharray="2 3"
                        />
                        <circle
                            cx={xFor(hoverIdx)}
                            cy={yFor(data[hoverIdx].requests)}
                            r={5}
                            fill="rgb(192,132,252)"
                            fillOpacity="0.2"
                        />
                        <circle
                            cx={xFor(hoverIdx)}
                            cy={yFor(data[hoverIdx].requests)}
                            r={3}
                            fill="rgb(192,132,252)"
                            stroke="rgb(15,15,20)"
                            strokeWidth={1.5}
                        />
                    </g>
                )}
            </svg>

            {/* Floating tooltip */}
            {hovered && hoverIdx !== null && (
                <div
                    className="absolute pointer-events-none z-10 -translate-x-1/2 -translate-y-full"
                    style={{
                        left: xFor(hoverIdx),
                        top: yFor(hovered.requests) - 12,
                    }}
                >
                    <div className="rounded-lg border border-border/60 bg-background/95 backdrop-blur-md px-3 py-2 shadow-xl whitespace-nowrap min-w-[140px]">
                        <div
                            className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70 mb-1.5"
                            style={{
                                fontFamily: "var(--font-mono, ui-monospace, monospace)",
                            }}
                        >
                            {hovered.day} · this wk
                        </div>
                        <div className="flex items-baseline justify-between gap-3">
                            <SerifNumber size="md">
                                {hovered.requests.toLocaleString()}
                            </SerifNumber>
                            <span
                                className={`inline-flex items-center gap-0.5 text-[10px] tabular-nums ${hoverDelta >= 0 ? "text-emerald-400" : "text-amber-400"
                                    }`}
                                style={{
                                    fontFamily: "var(--font-mono, monospace)",
                                }}
                            >
                                {hoverDelta >= 0 ? (
                                    <ArrowUpRight className="h-2.5 w-2.5" />
                                ) : (
                                    <ArrowDownRight className="h-2.5 w-2.5" />
                                )}
                                {Math.abs(hoverDelta).toFixed(0)}%
                            </span>
                        </div>
                        <div
                            className="text-[10px] text-muted-foreground/50 mt-0.5"
                            style={{
                                fontFamily: "var(--font-mono, ui-monospace, monospace)",
                            }}
                        >
                            vs {hovered.prev.toLocaleString()} prev
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

/* ----------------------------------------------------------------------------
   Department list — proportional bars that read like a leaderboard
---------------------------------------------------------------------------- */

function DepartmentList({ data }: { data: typeof deptData }) {
    const max = Math.max(...data.map((d) => d.value))
    const total = data.reduce((s, d) => s + d.value, 0)

    return (
        <div className="flex flex-col gap-1">
            {data.map((d, i) => {
                const pct = (d.value / max) * 100
                const share = (d.value / total) * 100
                return (
                    <div
                        key={d.dept}
                        className="group relative grid grid-cols-[16px_1fr_auto] items-center gap-2.5 py-1.5"
                    >
                        {/* Rank */}
                        <span
                            className="text-[10px] text-muted-foreground/50 tabular-nums text-right"
                            style={{
                                fontFamily: "var(--font-mono, ui-monospace, monospace)",
                            }}
                        >
                            {String(i + 1).padStart(2, "0")}
                        </span>

                        {/* Bar with name overlay */}
                        <div className="relative h-7 rounded-md overflow-hidden bg-white/[0.02] border border-border/40">
                            {/* Filled bar */}
                            <div
                                className="absolute inset-y-0 left-0 bg-gradient-to-r from-purple-500/30 to-purple-400/10 group-hover:from-purple-500/45 group-hover:to-purple-400/15 transition-colors"
                                style={{ width: `${pct}%` }}
                            />
                            {/* Bar accent edge */}
                            <div
                                className="absolute inset-y-0 w-px bg-purple-400/60 group-hover:bg-purple-300"
                                style={{ left: `calc(${pct}% - 1px)` }}
                            />
                            {/* Label */}
                            <div className="relative h-full flex items-center justify-between px-3">
                                <span className="text-[12.5px] font-medium tracking-tight">
                                    {d.dept}
                                </span>
                                <span
                                    className="text-[10px] text-muted-foreground/60 tabular-nums"
                                    style={{
                                        fontFamily:
                                            "var(--font-mono, ui-monospace, monospace)",
                                    }}
                                >
                                    {share.toFixed(0)}%
                                </span>
                            </div>
                        </div>

                        {/* Value */}
                        <span className="text-[13px] tabular-nums text-foreground/90 min-w-[48px] text-right font-medium">
                            {(d.value / 1000).toFixed(1)}K
                        </span>
                    </div>
                )
            })}
        </div>
    )
}

/* ----------------------------------------------------------------------------
   Main
---------------------------------------------------------------------------- */

const DashboardStats = () => {
    const [period, setPeriod] = React.useState<Period>("7D")

    const total = usageData.reduce((s, d) => s + d.requests, 0)
    const prevTotal = usageData.reduce((s, d) => s + d.prev, 0)
    const delta = ((total - prevTotal) / prevTotal) * 100
    const peak = usageData.reduce((m, d) => (d.requests > m.requests ? d : m))

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* ─────────────────── USAGE CARD ─────────────────── */}
            <Card className="lg:col-span-2 p-6 bg-surface/40 border-border/60 rounded-2xl flex flex-col gap-6">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div className="space-y-3">
                        <div className="flex items-center gap-2">
                            <MonoLabel>Usage · Requests</MonoLabel>
                            <span className="h-3 w-px bg-border/50" />
                            <span className="flex items-center gap-1.5">
                                <span className="relative flex h-1.5 w-1.5">
                                    <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-60" />
                                    <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
                                </span>
                                <MonoLabel>Live</MonoLabel>
                            </span>
                        </div>

                        <div className="flex items-baseline gap-3 flex-wrap">
                            <SerifNumber size="xl">
                                {(total / 1000).toFixed(1)}K
                            </SerifNumber>
                            <span
                                className={`inline-flex items-center gap-1 text-xs tabular-nums px-2 py-1 rounded-md border ${delta >= 0
                                    ? "text-emerald-400 bg-emerald-500/[0.08] border-emerald-500/20"
                                    : "text-amber-400 bg-amber-500/[0.08] border-amber-500/25"
                                    }`}
                                style={{
                                    fontFamily: "var(--font-mono, monospace)",
                                }}
                            >
                                {delta >= 0 ? (
                                    <ArrowUpRight className="h-3 w-3" strokeWidth={2.5} />
                                ) : (
                                    <ArrowDownRight className="h-3 w-3" strokeWidth={2.5} />
                                )}
                                {Math.abs(delta).toFixed(1)}%
                            </span>
                            <MonoLabel className="!normal-case !tracking-normal !text-[11px] !text-muted-foreground/60">
                                vs. prior 7d
                            </MonoLabel>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 flex-wrap">
                        <div className="hidden md:flex items-center gap-3">
                            <span className="flex items-center gap-1.5">
                                <span className="h-[2px] w-3 rounded-full bg-purple-400" />
                                <MonoLabel className="!text-[9px]">This week</MonoLabel>
                            </span>
                            <span className="flex items-center gap-1.5">
                                <span
                                    className="h-[2px] w-3 rounded-full bg-muted-foreground/40"
                                    style={{
                                        backgroundImage:
                                            "repeating-linear-gradient(to right, currentColor 0 3px, transparent 3px 6px)",
                                    }}
                                />
                                <MonoLabel className="!text-[9px]">Prior</MonoLabel>
                            </span>
                        </div>
                        <PeriodSelector value={period} onChange={setPeriod} />
                    </div>
                </div>

                <div className="-mx-2">
                    <UsageChart data={usageData} />
                </div>

                {/* Footer summary strip */}
                <div className="grid grid-cols-3 border-t border-border/40 pt-4 -mx-2 px-2">
                    {[
                        { label: "Peak day", value: peak.day, sub: `${(peak.requests / 1000).toFixed(1)}K req` },
                        { label: "Daily avg", value: `${Math.round(total / usageData.length / 100) / 10}K`, sub: "+12% vs prev" },
                        { label: "Tokens used", value: "789K", sub: "$0.42 / 1K" },
                    ].map((s, i) => (
                        <div
                            key={s.label}
                            className={`px-3 ${i > 0 ? "border-l border-border/30" : ""}`}
                        >
                            <MonoLabel>{s.label}</MonoLabel>
                            <div className="mt-1 flex items-baseline gap-2">
                                <SerifNumber size="md">{s.value}</SerifNumber>
                            </div>
                            <div
                                className="text-[10px] text-muted-foreground/60 mt-0.5"
                                style={{
                                    fontFamily: "var(--font-mono, ui-monospace, monospace)",
                                }}
                            >
                                {s.sub}
                            </div>
                        </div>
                    ))}
                </div>
            </Card>

            {/* ─────────────────── DEPARTMENT CARD ─────────────────── */}
            <Card className="p-6 bg-surface/40 border-border/60 rounded-2xl flex flex-col gap-5">
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <MonoLabel>By department</MonoLabel>
                        <button className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground/60 hover:text-foreground transition-colors inline-flex items-center gap-1">
                            All
                            <ArrowUpRight className="h-3 w-3" />
                        </button>
                    </div>
                    <div className="flex items-baseline gap-2 flex-wrap">
                        <SerifNumber size="xl">
                            {(deptData.reduce((s, d) => s + d.value, 0) / 1000).toFixed(1)}K
                        </SerifNumber>
                        <MonoLabel className="!normal-case !tracking-normal !text-[11px] !text-muted-foreground/60">
                            total requests · {deptData.length} teams
                        </MonoLabel>
                    </div>
                </div>

                <DepartmentList data={deptData} />

                <div className="mt-auto pt-3 border-t border-border/30">
                    <div className="flex items-center justify-between text-[11px]">
                        <span
                            className="text-muted-foreground/60"
                            style={{
                                fontFamily: "var(--font-mono, ui-monospace, monospace)",
                            }}
                        >
                            Top: Engineering, 26%
                        </span>
                        <span
                            className="text-muted-foreground/60"
                            style={{
                                fontFamily: "var(--font-mono, ui-monospace, monospace)",
                            }}
                        >
                            ↗ +18% wk
                        </span>
                    </div>
                </div>
            </Card>
        </div>
    )
}

export default DashboardStats
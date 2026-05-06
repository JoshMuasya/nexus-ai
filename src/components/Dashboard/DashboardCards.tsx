import * as React from "react"
import {
    Bot,
    DollarSign,
    MessageSquare,
    Users,
    ArrowUpRight,
    ArrowDownRight,
} from "lucide-react"
import { Card } from "../ui/card"

/* ----------------------------------------------------------------------------
   Data
   `goodDirection` encodes whether "up" is good (e.g. users) or bad (e.g. cost).
   The trend renderer uses this to color the delta correctly regardless of sign.
---------------------------------------------------------------------------- */

type Stat = {
    label: string
    value: string
    delta: number // signed percent
    deltaLabel: string // formatted display, e.g. "+12%"
    previous: string // e.g. "221"
    goodDirection: "up" | "down"
    icon: React.ComponentType<{ className?: string }>
    series: number[] // small recent series for sparkline / bars
}

const stats: Stat[] = [
    {
        label: "Total users",
        value: "248",
        delta: 12,
        deltaLabel: "+12%",
        previous: "221 last month",
        goodDirection: "up",
        icon: Users,
        series: [180, 192, 188, 201, 215, 210, 228, 234, 230, 248],
    },
    {
        label: "AI requests",
        value: "84.2K",
        delta: 24,
        deltaLabel: "+24%",
        previous: "67.9K prev",
        goodDirection: "up",
        icon: MessageSquare,
        series: [42, 38, 51, 47, 60, 55, 72, 68, 78, 84],
    },
    {
        label: "Active assistants",
        value: "16",
        delta: 23,
        deltaLabel: "+3",
        previous: "13 prev",
        goodDirection: "up",
        icon: Bot,
        series: [10, 11, 11, 12, 12, 13, 13, 14, 15, 16],
    },
    {
        label: "Monthly cost",
        value: "$3,840",
        delta: -8,
        deltaLabel: "−8%",
        previous: "$4,170 prev",
        goodDirection: "down",
        icon: DollarSign,
        series: [4170, 4080, 4120, 4050, 4000, 3950, 3920, 3880, 3860, 3840],
    },
]

/* ----------------------------------------------------------------------------
   Helpers
---------------------------------------------------------------------------- */

function isGoodChange(stat: Stat) {
    if (stat.delta === 0) return null
    const goingUp = stat.delta > 0
    return goingUp === (stat.goodDirection === "up")
}

function MonoLabel({
    children,
    className = "",
}: {
    children: React.ReactNode
    className?: string
}) {
    return (
        <span
            className={`text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70 ${className}`}
            style={{
                fontFamily: "var(--font-mono, ui-monospace, SFMono-Regular, monospace)",
            }}
        >
            {children}
        </span>
    )
}

function DeltaPill({ stat }: { stat: Stat }) {
    const good = isGoodChange(stat)
    const goingUp = stat.delta > 0
    const Arrow = goingUp ? ArrowUpRight : ArrowDownRight

    const tone =
        good === null
            ? "text-muted-foreground bg-white/[0.04] border-border/60"
            : good
                ? "text-emerald-400 bg-emerald-500/[0.08] border-emerald-500/20"
                : "text-amber-400 bg-amber-500/[0.08] border-amber-500/25"

    return (
        <span
            className={`inline-flex items-center gap-1 h-5 px-1.5 rounded-md border text-[11px] tabular-nums leading-none ${tone}`}
            style={{
                fontFamily: "var(--font-mono, ui-monospace, monospace)",
            }}
        >
            <Arrow className="h-2.5 w-2.5" strokeWidth={2.5} />
            {stat.deltaLabel}
        </span>
    )
}

/* ----------------------------------------------------------------------------
   Mini trend bars (small cards)
---------------------------------------------------------------------------- */

function MiniBars({ data, good }: { data: number[]; good: boolean | null }) {
    const max = Math.max(...data)
    const min = Math.min(...data)
    const range = max - min || 1

    const color =
        good === false ? "bg-amber-400/80" : "bg-purple-400/80"
    const colorMuted =
        good === false ? "bg-amber-400/25" : "bg-purple-400/25"

    return (
        <div className="flex items-end gap-[2px] h-5 w-full">
            {data.map((v, i) => {
                const heightPct = 25 + ((v - min) / range) * 75
                const isLast = i === data.length - 1
                return (
                    <div
                        key={i}
                        className={`flex-1 rounded-[1px] ${isLast ? color : colorMuted}`}
                        style={{ height: `${heightPct}%` }}
                    />
                )
            })}
        </div>
    )
}

/* ----------------------------------------------------------------------------
   Stat card
---------------------------------------------------------------------------- */

function StatCard({
    stat,
    animDelay,
}: {
    stat: Stat
    animDelay: number
}) {
    const good = isGoodChange(stat)
    const Icon = stat.icon

    return (
        <Card
            className="group relative overflow-hidden p-4 bg-surface/40 border-border/60 rounded-2xl transition-colors hover:border-border animate-fade-in-up flex flex-col gap-3"
            style={{ animationDelay: `${animDelay}ms` }}
        >
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 min-w-0">
                    <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-white/[0.03] border border-border/50">
                        <Icon className="h-2.5 w-2.5 text-muted-foreground" />
                    </div>
                    <MonoLabel className="truncate">{stat.label}</MonoLabel>
                </div>
                <DeltaPill stat={stat} />
            </div>

            {/* Number + comparison on the same baseline */}
            <div className="flex items-baseline gap-2 flex-wrap">
                <span
                    className="text-[1.875rem] leading-none tracking-tight tabular-nums"
                    style={{
                        fontFamily:
                            "'Fraunces', 'Source Serif Pro', ui-serif, Georgia, serif",
                        fontVariationSettings: "'opsz' 144",
                        letterSpacing: "-0.025em",
                    }}
                >
                    {stat.value}
                </span>
                <span
                    className="text-[10px] text-muted-foreground/60"
                    style={{
                        fontFamily: "var(--font-mono, ui-monospace, monospace)",
                    }}
                >
                    {stat.previous}
                </span>
            </div>

            {/* Full-width bar strip */}
            <div className="flex items-end gap-2 pt-1 mt-auto">
                <div className="flex-1 min-w-0 opacity-80 group-hover:opacity-100 transition-opacity">
                    <MiniBars data={stat.series} good={good} />
                </div>
                <span
                    className="text-[9px] uppercase tracking-[0.18em] text-muted-foreground/40 leading-none pb-0.5"
                    style={{
                        fontFamily: "var(--font-mono, ui-monospace, monospace)",
                    }}
                >
                    10w
                </span>
            </div>
        </Card>
    )
}

/* ----------------------------------------------------------------------------
   Grid
---------------------------------------------------------------------------- */

const DashboardCards = () => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((s, i) => (
                <StatCard key={s.label} stat={s} animDelay={i * 80} />
            ))}
        </div>
    )
}

export default DashboardCards
import * as React from "react"
import {
    Sparkles,
    ArrowUpRight,
    Plus,
    TrendingUp,
    Activity,
    Clock,
} from "lucide-react"
import { Button } from "../ui/button"

/* ----------------------------------------------------------------------------
   Atoms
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

function HeaderStat({
    label,
    value,
    delta,
    icon: Icon,
    tone = "neutral",
}: {
    label: string
    value: string
    delta?: string
    icon: React.ComponentType<{ className?: string }>
    tone?: "neutral" | "positive" | "negative"
}) {
    const toneClass =
        tone === "positive"
            ? "text-emerald-400"
            : tone === "negative"
                ? "text-amber-400"
                : "text-muted-foreground/70"

    return (
        <div className="flex items-center gap-3 px-4 first:pl-0 last:pr-0 first:border-l-0 border-l border-border/40">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-white/[0.03] border border-border/50">
                <Icon className="h-3.5 w-3.5 text-muted-foreground" />
            </div>
            <div className="leading-tight">
                <div className="flex items-baseline gap-1.5">
                    <span
                        className="text-base font-medium tabular-nums tracking-tight"
                        style={{
                            fontFamily:
                                "'Fraunces', 'Source Serif Pro', ui-serif, Georgia, serif",
                            fontVariationSettings: "'opsz' 144",
                        }}
                    >
                        {value}
                    </span>
                    {delta && (
                        <span
                            className={`text-[10px] tabular-nums ${toneClass}`}
                            style={{
                                fontFamily: "var(--font-mono, ui-monospace, monospace)",
                            }}
                        >
                            {delta}
                        </span>
                    )}
                </div>
                <div
                    className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground/60 mt-0.5"
                    style={{
                        fontFamily: "var(--font-mono, ui-monospace, monospace)",
                    }}
                >
                    {label}
                </div>
            </div>
        </div>
    )
}

/* ----------------------------------------------------------------------------
   Header
---------------------------------------------------------------------------- */

const DashboardHeader = () => {
    return (
        <header className="relative animate-fade-in-up">
            {/* Atmospheric backdrop — single soft purple wash, off-center, very subtle.
          Replaces the on-text gradient cliché. */}
            <div
                aria-hidden
                className="pointer-events-none absolute -top-12 -left-12 h-64 w-[28rem] rounded-full opacity-40"
                style={{
                    background:
                        "radial-gradient(60% 60% at 30% 50%, rgba(168,85,247,0.18), transparent 70%)",
                }}
            />

            {/* ─── Eyebrow / metadata strip ─── */}
            <div className="relative flex items-center gap-3 mb-6 flex-wrap">
                <MonoLabel>Tuesday · May 5, 2026</MonoLabel>

                <span className="h-3 w-px bg-border/60" />

                <div className="flex items-center gap-1.5 h-6 px-2 rounded-md border border-amber-500/25 bg-amber-500/[0.05]">
                    <Sparkles className="h-2.5 w-2.5 text-amber-300" />
                    <span
                        className="text-[10px] uppercase tracking-[0.18em] text-amber-200/90 font-medium"
                        style={{
                            fontFamily: "var(--font-mono, ui-monospace, monospace)",
                        }}
                    >
                        Enterprise
                    </span>
                </div>

                <span className="h-3 w-px bg-border/60" />

                <MonoLabel>Acme Corp · Production</MonoLabel>

                <span className="ml-auto flex items-center gap-1.5">
                    <span className="relative flex h-1.5 w-1.5">
                        <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-60" />
                        <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    </span>
                    <MonoLabel>Live</MonoLabel>
                </span>
            </div>

            {/* ─── Title row ─── */}
            <div className="relative flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 lg:gap-8">
                <div className="min-w-0 max-w-2xl">
                    <h1
                        className="text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.02] tracking-tight font-normal"
                        style={{
                            fontFamily:
                                "'Fraunces', 'Source Serif Pro', ui-serif, Georgia, serif",
                            fontVariationSettings: "'opsz' 144, 'SOFT' 30",
                            letterSpacing: "-0.02em",
                        }}
                    >
                        <span className="text-foreground/85">Welcome back,</span>{" "}
                        <span
                            className="italic text-foreground"
                            style={{ fontVariationSettings: "'opsz' 144, 'SOFT' 80" }}
                        >
                            Alex
                        </span>
                        <span className="text-purple-400">.</span>
                    </h1>

                    <p className="text-[15px] text-muted-foreground mt-3 leading-relaxed">
                        <span className="text-foreground/80 font-medium">
                            3 conversations
                        </span>{" "}
                        need your review since yesterday, and your assistants handled{" "}
                        <span className="text-foreground/80 font-medium tabular-nums">
                            1,247 messages
                        </span>{" "}
                        overnight.
                    </p>
                </div>

                {/* ─── Action cluster ─── */}
                <div className="flex items-center gap-2 shrink-0">
                    <Button
                        variant="ghost"
                        className="h-10 px-3.5 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-white/[0.04] border border-transparent hover:border-border/40"
                    >
                        View activity
                        <ArrowUpRight className="h-4 w-4 ml-1.5" />
                    </Button>
                    <Button className="group h-10 px-4 rounded-lg bg-purple-500 hover:bg-purple-400 text-white shadow-[0_0_0_1px_rgba(168,85,247,0.4),0_8px_24px_-8px_rgba(168,85,247,0.5)] transition-all">
                        <Plus
                            className="h-4 w-4 mr-1.5 transition-transform group-hover:rotate-90"
                            strokeWidth={2.5}
                        />
                        New assistant
                        <kbd
                            className="hidden md:inline-flex ml-3 text-[10px] tracking-wider px-1.5 py-0.5 rounded bg-white/15 border border-white/20 leading-none"
                            style={{
                                fontFamily: "var(--font-mono, ui-monospace, monospace)",
                            }}
                        >
                            ⌘ N
                        </kbd>
                    </Button>
                </div>
            </div>
        </header>
    )
}

export default DashboardHeader
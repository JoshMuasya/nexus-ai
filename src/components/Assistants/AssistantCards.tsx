"use client"

import * as React from "react"
import { Assistant } from "@/lib/types"
import {
    MoreHorizontal,
    Database,
    Users,
    MessageSquare,
    ArrowRight,
    Pin,
    Check,
    Scale,
    TrendingUp,
    Code2,
    Headphones,
    Bot,
} from "lucide-react"

/* ----------------------------------------------------------------------------
   Helpers
---------------------------------------------------------------------------- */

/** Derive a 2-letter monogram from a name like "HR Assistant" → "HR".
 *  Falls back gracefully for single-word names. */
function getMonogram(name: string): string {
    const words = name.trim().split(/\s+/).filter(Boolean)
    if (words.length === 0) return "??"
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase()
    return (words[0][0] + words[1][0]).toUpperCase()
}

/** Deterministic gradient pair from a name (so each assistant has a
 *  stable visual identity even without explicit color config). */
const PALETTE: { from: string; to: string }[] = [
    { from: "rgb(45,212,191)", to: "rgb(20,184,166)" }, // teal
    { from: "rgb(129,140,248)", to: "rgb(99,102,241)" }, // indigo
    { from: "rgb(251,146,60)", to: "rgb(249,115,22)" }, // orange
    { from: "rgb(192,132,252)", to: "rgb(168,85,247)" }, // purple
    { from: "rgb(244,114,182)", to: "rgb(236,72,153)" }, // pink
    { from: "rgb(56,189,248)", to: "rgb(14,165,233)" }, // sky
    { from: "rgb(250,204,21)", to: "rgb(234,179,8)" }, // amber
    { from: "rgb(74,222,128)", to: "rgb(34,197,94)" }, // emerald
]

function getAccent(name: string) {
    const seed = [...name].reduce((acc, c) => acc + c.charCodeAt(0), 0)
    return PALETTE[seed % PALETTE.length]
}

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

function StatusDot({ status }: { status: "ready" | "training" | "idle" }) {
    const cfg = {
        ready: { color: "bg-emerald-400", label: "Ready" },
        training: { color: "bg-amber-400", label: "Training" },
        idle: { color: "bg-muted-foreground/40", label: "Idle" },
    }[status]
    return (
        <span className="inline-flex items-center gap-1.5">
            <span className="relative flex h-1.5 w-1.5">
                {status === "ready" && (
                    <span
                        className={`absolute inset-0 rounded-full ${cfg.color} animate-ping opacity-60`}
                    />
                )}
                <span className={`relative h-1.5 w-1.5 rounded-full ${cfg.color}`} />
            </span>
            <MonoLabel>{cfg.label}</MonoLabel>
        </span>
    )
}

function AssistantMonogram({
    name,
    accent,
    size = 44,
}: {
    name: string
    accent: { from: string; to: string }
    size?: number
}) {
    return (
        <div
            className="relative shrink-0 flex items-center justify-center rounded-xl text-white tracking-tight ring-1 ring-white/15"
            style={{
                width: size,
                height: size,
                background: `linear-gradient(135deg, ${accent.from}, ${accent.to})`,
                fontFamily: "'Fraunces', 'Source Serif Pro', ui-serif, Georgia, serif",
                fontVariationSettings: "'opsz' 144",
                fontSize: size * 0.36,
                fontWeight: 500,
                letterSpacing: "-0.02em",
                boxShadow: `0 8px 24px -10px ${accent.from}80, inset 0 1px 0 rgba(255,255,255,0.18)`,
            }}
        >
            {getMonogram(name)}
            <span
                aria-hidden
                className="absolute inset-0 rounded-xl pointer-events-none"
                style={{
                    background:
                        "linear-gradient(180deg, rgba(255,255,255,0.08), transparent 40%)",
                }}
            />
        </div>
    )
}

/* ----------------------------------------------------------------------------
   Single card
---------------------------------------------------------------------------- */

function AssistantCard({
    assistant,
    animDelay,
}: {
    assistant: Assistant & {
        // Optional fields the original type may not have. Defaults handled below.
        status?: "ready" | "training" | "idle"
        pinned?: boolean
        verified?: boolean
        conversations?: number
    }
    animDelay: number
}) {
    const accent = getAccent(assistant.name)
    const status = assistant.status ?? "ready"
    const conversations = assistant.conversations ?? 0

    const ICON_MAP = {
        users: Users,
        scale: Scale,
        "trending-up": TrendingUp,
        "code-2": Code2,
        headphones: Headphones,
        bot: Bot,
    }

    const Icon =
        ICON_MAP[assistant.icon as keyof typeof ICON_MAP] ?? Database

    return (
        <article
            className="group relative overflow-hidden p-5 bg-surface/40 border border-border/60 rounded-2xl transition-all hover:border-border cursor-pointer animate-fade-in-up flex flex-col gap-4"
            style={{ animationDelay: `${animDelay}ms` }}
        >
            {/* Accent corner glow — only visible on hover, tinted by the assistant's color */}
            <div
                aria-hidden
                className="pointer-events-none absolute -top-16 -right-12 h-44 w-44 rounded-full opacity-0 group-hover:opacity-60 transition-opacity duration-500"
                style={{
                    background: `radial-gradient(circle, ${accent.from}28, transparent 65%)`,
                }}
            />

            {/* Top row */}
            <div className="relative flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                    <AssistantMonogram name={assistant.name} accent={accent} />
                    <div className="min-w-0 pt-0.5">
                        <div className="flex items-center gap-1.5 flex-wrap">
                            <h3
                                className="text-[16px] font-medium tracking-tight truncate"
                                style={{
                                    fontFamily:
                                        "'Fraunces', 'Source Serif Pro', ui-serif, Georgia, serif",
                                    fontVariationSettings: "'opsz' 144",
                                    letterSpacing: "-0.015em",
                                }}
                            >
                                {assistant.name}
                            </h3>
                            {assistant.verified && (
                                <span
                                    title="Verified by admin"
                                    className="flex items-center justify-center h-3.5 w-3.5 rounded-full bg-purple-500/15 ring-1 ring-purple-500/30"
                                >
                                    <Check
                                        className="h-2 w-2 text-purple-300"
                                        strokeWidth={3.5}
                                    />
                                </span>
                            )}
                        </div>
                        <div className="mt-1">
                            <StatusDot status={status} />
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                    {assistant.pinned && (
                        <Pin
                            className="h-3 w-3 text-purple-300/80"
                            strokeWidth={2.5}
                            style={{ transform: "rotate(45deg)" }}
                        />
                    )}
                    <button
                        onClick={(e) => e.stopPropagation()}
                        aria-label="Assistant actions"
                        className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground/60 hover:text-foreground hover:bg-white/[0.04] opacity-0 group-hover:opacity-100 transition-all"
                    >
                        <MoreHorizontal className="h-3.5 w-3.5" />
                    </button>
                </div>
            </div>

            {/* Description */}
            <p className="relative text-[13.5px] text-muted-foreground/85 leading-relaxed line-clamp-2 min-h-[40px]">
                {assistant.desc}
            </p>

            {/* Metadata strip */}
            <div className="relative pt-3 border-t border-border/40 grid grid-cols-3 gap-2">
                <Stat icon={Icon} label="Sources" value={assistant.kb} />
                <Stat icon={Icon} label="Members" value={`${assistant.users}`} />
                <Stat
                    icon={Icon}
                    label="Convos"
                    value={
                        conversations > 0
                            ? conversations >= 1000
                                ? `${(conversations / 1000).toFixed(1)}K`
                                : `${conversations}`
                            : "—"
                    }
                />
            </div>

            {/* Hover-revealed open button */}
            <div className="relative flex items-center justify-between pt-1">
                <MonoLabel className="!text-[9px]">
                    Updated 2d ago
                </MonoLabel>
                <button
                    className="group/btn inline-flex items-center gap-1.5 h-7 px-2.5 rounded-md bg-white/[0.03] border border-border/50 text-muted-foreground hover:text-foreground hover:bg-white/[0.06] hover:border-border transition-colors"
                    onClick={(e) => e.stopPropagation()}
                >
                    <span className="text-[11px] uppercase tracking-[0.15em] font-medium"
                        style={{
                            fontFamily: "var(--font-mono, ui-monospace, monospace)",
                        }}>
                        Open
                    </span>
                    <ArrowRight className="h-3 w-3 transition-transform group-hover/btn:translate-x-0.5" />
                </button>
            </div>
        </article>
    )
}

/* ----------------------------------------------------------------------------
   Inline stat — used in the metadata strip
---------------------------------------------------------------------------- */

function Stat({
    icon: Icon,
    label,
    value,
}: {
    icon: React.ComponentType<{ className?: string }>
    label: string
    value: React.ReactNode
}) {
    return (
        <div className="min-w-0">
            <div className="flex items-center gap-1 text-muted-foreground/60">
                <Icon className="h-2.5 w-2.5" />
                <MonoLabel className="!text-[9px]">{label}</MonoLabel>
            </div>
            <p
                className="mt-1 text-[13px] font-medium tabular-nums tracking-tight truncate"
                style={{
                    fontFamily:
                        "'Fraunces', 'Source Serif Pro', ui-serif, Georgia, serif",
                    fontVariationSettings: "'opsz' 144",
                }}
            >
                {value}
            </p>
        </div>
    )
}

/* ----------------------------------------------------------------------------
   Grid
---------------------------------------------------------------------------- */

const AssistantCards = ({ assistants }: { assistants: Assistant[] }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {assistants.map((a, i) => (
                <AssistantCard key={a.name} assistant={a} animDelay={i * 60} />
            ))}
        </div>
    )
}

export default AssistantCards
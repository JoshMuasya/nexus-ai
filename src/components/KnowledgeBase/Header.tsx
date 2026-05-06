"use client"

import * as React from "react"
import {
    Database,
    HardDrive,
    Sparkles,
    Clock,
} from "lucide-react"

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
    sub,
    icon: Icon,
}: {
    label: string
    value: string
    sub: string
    icon: React.ComponentType<{ className?: string }>
}) {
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
                </div>
                <div className="flex items-center gap-1.5 mt-0.5">
                    <span
                        className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground/60"
                        style={{
                            fontFamily: "var(--font-mono, ui-monospace, monospace)",
                        }}
                    >
                        {label}
                    </span>
                    <span className="text-muted-foreground/30">·</span>
                    <span
                        className="text-[10px] text-muted-foreground/50"
                        style={{
                            fontFamily: "var(--font-mono, ui-monospace, monospace)",
                        }}
                    >
                        {sub}
                    </span>
                </div>
            </div>
        </div>
    )
}

/* ----------------------------------------------------------------------------
   Header
---------------------------------------------------------------------------- */

const Header = () => {
    return (
        <header className="relative animate-fade-in-up space-y-6">
            {/* Atmospheric backdrop */}
            <div
                aria-hidden
                className="pointer-events-none absolute -top-12 -left-12 h-56 w-[26rem] rounded-full opacity-40"
                style={{
                    background:
                        "radial-gradient(60% 60% at 30% 50%, rgba(168,85,247,0.18), transparent 70%)",
                }}
            />

            {/* Eyebrow */}
            <div className="relative flex items-center gap-3 flex-wrap">
                <MonoLabel>Workspace · Documents</MonoLabel>
                <span className="h-3 w-px bg-border/60" />
                <span className="flex items-center gap-1.5">
                    <span className="relative flex h-1.5 w-1.5">
                        <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-60" />
                        <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    </span>
                    <MonoLabel>Indexing live</MonoLabel>
                </span>
            </div>

            {/* Title row */}
            <div className="relative max-w-3xl">
                <h1
                    className="text-4xl md:text-5xl leading-[1.02] tracking-tight font-normal"
                    style={{
                        fontFamily:
                            "'Fraunces', 'Source Serif Pro', ui-serif, Georgia, serif",
                        fontVariationSettings: "'opsz' 144, 'SOFT' 30",
                        letterSpacing: "-0.02em",
                    }}
                >
                    <span className="text-foreground/85">Knowledge</span>{" "}
                    <span
                        className="italic text-foreground"
                        style={{ fontVariationSettings: "'opsz' 144, 'SOFT' 80" }}
                    >
                        base
                    </span>
                    <span className="text-purple-400">.</span>
                </h1>
                <p className="text-[14.5px] text-muted-foreground mt-3 leading-relaxed max-w-2xl">
                    Upload documents your assistants can search and cite. Files are encrypted
                    at rest, chunked, and embedded — typically searchable within minutes.
                </p>
            </div>
        </header>
    )
}

export default Header
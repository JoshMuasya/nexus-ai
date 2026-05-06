"use client"

import * as React from "react"
import {
    Plus,
    Search,
    LayoutGrid,
    List,
    Filter,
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

function Kbd({ children }: { children: React.ReactNode }) {
    return (
        <kbd
            className="inline-flex items-center justify-center min-w-[16px] h-[16px] px-1 rounded border border-border/60 bg-white/[0.04] text-[9.5px] text-muted-foreground/80 leading-none"
            style={{
                fontFamily: "var(--font-mono, ui-monospace, monospace)",
            }}
        >
            {children}
        </kbd>
    )
}

/* ----------------------------------------------------------------------------
   Header
---------------------------------------------------------------------------- */

const AssistantHeader = () => {
    const [view, setView] = React.useState<"grid" | "list">("grid")
    const [query, setQuery] = React.useState("")

    return (
        <header className="relative space-y-5 animate-fade-in-up">
            {/* Soft atmospheric backdrop */}
            <div
                aria-hidden
                className="pointer-events-none absolute -top-12 -left-12 h-56 w-[26rem] rounded-full opacity-40"
                style={{
                    background:
                        "radial-gradient(60% 60% at 30% 50%, rgba(168,85,247,0.18), transparent 70%)",
                }}
            />

            {/* Eyebrow + meta */}
            <div className="relative flex items-center gap-3 flex-wrap">
                <MonoLabel>Workspace · Library</MonoLabel>
                <span className="h-3 w-px bg-border/60" />
                <MonoLabel>16 assistants · 6 teams</MonoLabel>
                <span className="ml-auto flex items-center gap-1.5">
                    <span className="relative flex h-1.5 w-1.5">
                        <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-60" />
                        <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    </span>
                    <MonoLabel>14 ready · 2 training</MonoLabel>
                </span>
            </div>

            {/* Title row */}
            <div className="relative flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
                <div className="min-w-0 max-w-2xl">
                    <h1
                        className="text-4xl md:text-5xl leading-[1.02] tracking-tight font-normal"
                        style={{
                            fontFamily:
                                "'Fraunces', 'Source Serif Pro', ui-serif, Georgia, serif",
                            fontVariationSettings: "'opsz' 144, 'SOFT' 30",
                            letterSpacing: "-0.02em",
                        }}
                    >
                        <span className="text-foreground/85">Your</span>{" "}
                        <span
                            className="italic text-foreground"
                            style={{ fontVariationSettings: "'opsz' 144, 'SOFT' 80" }}
                        >
                            assistants
                        </span>
                        <span className="text-purple-400">.</span>
                    </h1>
                    <p className="text-[14.5px] text-muted-foreground mt-3 leading-relaxed">
                        Purpose-built AI agents for every team — each with its own knowledge,
                        permissions, and personality.
                    </p>
                </div>

                {/* Action cluster */}
                <div className="flex items-center gap-2 shrink-0 flex-wrap">
                    {/* Search */}
                    <div className="relative">
                        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground/60 pointer-events-none" />
                        <input
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search assistants"
                            className="w-[200px] h-10 pl-8 pr-12 text-[13px] rounded-lg bg-surface/40 border border-border/60 placeholder:text-muted-foreground/50 focus:outline-none focus:border-purple-500/50 transition-colors"
                        />
                        <span className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-0.5">
                            <Kbd>⌘</Kbd>
                            <Kbd>F</Kbd>
                        </span>
                    </div>

                    {/* View toggle */}
                    <div className="inline-flex items-center rounded-lg border border-border/60 bg-surface/40 p-0.5 h-10">
                        <button
                            onClick={() => setView("grid")}
                            aria-label="Grid view"
                            aria-pressed={view === "grid"}
                            className={`flex items-center justify-center h-8 w-8 rounded-md transition-colors ${view === "grid"
                                ? "bg-white/[0.06] text-foreground"
                                : "text-muted-foreground/70 hover:text-foreground"
                                }`}
                        >
                            <LayoutGrid className="h-3.5 w-3.5" />
                        </button>
                        <button
                            onClick={() => setView("list")}
                            aria-label="List view"
                            aria-pressed={view === "list"}
                            className={`flex items-center justify-center h-8 w-8 rounded-md transition-colors ${view === "list"
                                ? "bg-white/[0.06] text-foreground"
                                : "text-muted-foreground/70 hover:text-foreground"
                                }`}
                        >
                            <List className="h-3.5 w-3.5" />
                        </button>
                    </div>

                    {/* Filter button */}
                    <button className="inline-flex items-center gap-1.5 h-10 px-3 rounded-lg border border-border/60 bg-surface/40 hover:bg-surface/70 hover:border-border text-muted-foreground hover:text-foreground transition-colors">
                        <Filter className="h-3.5 w-3.5" />
                        <span className="text-[12.5px]">Filter</span>
                    </button>

                    {/* Primary CTA */}
                    <button className="group inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-purple-500 hover:bg-purple-400 text-white shadow-[0_0_0_1px_rgba(168,85,247,0.4),0_8px_22px_-8px_rgba(168,85,247,0.5)] transition-colors">
                        <Plus
                            className="h-4 w-4 transition-transform group-hover:rotate-90"
                            strokeWidth={2.5}
                        />
                        <span className="text-[13px] font-medium">Create assistant</span>
                    </button>
                </div>
            </div>
        </header>
    )
}

export default AssistantHeader
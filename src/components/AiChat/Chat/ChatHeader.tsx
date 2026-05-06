"use client"

import * as React from "react"
import {
    Check,
    ChevronDown,
    Database,
    Share2,
    Settings2,
    MoreHorizontal,
    Sparkles,
    Lock,
    Cpu,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Assistant } from "@/lib/types"

/* ----------------------------------------------------------------------------
   Assistant registry
---------------------------------------------------------------------------- */


const assistants: Assistant[] = [
    {
        id: "hr",
        name: "HR Assistant",
        role: "Internal · Knowledge worker",
        monogram: "HR",
        accentFrom: "rgb(45,212,191)", // teal-400
        accentTo: "rgb(20,184,166)", // teal-500
        sources: 12,
        status: "ready",
    },
    {
        id: "legal",
        name: "Legal Reviewer",
        role: "Contract & policy analysis",
        monogram: "LR",
        accentFrom: "rgb(129,140,248)", // indigo-400
        accentTo: "rgb(99,102,241)", // indigo-500
        sources: 38,
        status: "ready",
    },
    {
        id: "sales",
        name: "Sales Coach",
        role: "Pipeline & call review",
        monogram: "SC",
        accentFrom: "rgb(251,146,60)", // orange-400
        accentTo: "rgb(249,115,22)", // orange-500
        sources: 24,
        status: "training",
    },
    {
        id: "eng",
        name: "Engineering Helper",
        role: "Codebase Q&A",
        monogram: "EH",
        accentFrom: "rgb(192,132,252)", // purple-400
        accentTo: "rgb(168,85,247)", // purple-500
        sources: 156,
        status: "ready",
    },
]

const DEFAULT_ID = "hr"
const MODEL_LABEL = "claude-opus-4.7"
const CONTEXT = "200K"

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

function AssistantAvatar({
    assistant,
    size = 40,
}: {
    assistant: Assistant
    size?: number
}) {
    return (
        <div
            className="relative shrink-0 flex items-center justify-center rounded-xl text-white tracking-tight ring-1 ring-white/15"
            style={{
                width: size,
                height: size,
                background: `linear-gradient(135deg, ${assistant.accentFrom}, ${assistant.accentTo})`,
                fontFamily:
                    "'Fraunces', 'Source Serif Pro', ui-serif, Georgia, serif",
                fontVariationSettings: "'opsz' 144",
                fontSize: size * 0.36,
                fontWeight: 500,
                letterSpacing: "-0.02em",
                boxShadow: `0 8px 24px -10px ${assistant.accentFrom}80, inset 0 1px 0 0 rgba(255,255,255,0.18)`,
            }}
        >
            {assistant.monogram}
            {/* subtle inner sheen */}
            <span
                className="absolute inset-0 rounded-xl pointer-events-none"
                style={{
                    background:
                        "linear-gradient(180deg, rgba(255,255,255,0.08), transparent 40%)",
                }}
            />
        </div>
    )
}

function StatusDot({ status = "idle" }: { status: Assistant["status"] }) {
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

/* ----------------------------------------------------------------------------
   Assistant switcher — custom popover
---------------------------------------------------------------------------- */

function AssistantSwitcher({
    current,
    onSelect,
}: {
    current: Assistant
    onSelect: (id: string) => void
}) {
    const [open, setOpen] = React.useState(false)
    const wrapperRef = React.useRef<HTMLDivElement>(null)

    // Close on outside click
    React.useEffect(() => {
        if (!open) return
        const onClick = (e: MouseEvent) => {
            if (
                wrapperRef.current &&
                !wrapperRef.current.contains(e.target as Node)
            ) {
                setOpen(false)
            }
        }
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false)
        }
        document.addEventListener("mousedown", onClick)
        document.addEventListener("keydown", onKey)
        return () => {
            document.removeEventListener("mousedown", onClick)
            document.removeEventListener("keydown", onKey)
        }
    }, [open])

    return (
        <div ref={wrapperRef} className="relative">
            <button
                onClick={() => setOpen((o) => !o)}
                aria-haspopup="listbox"
                aria-expanded={open}
                className="flex items-center gap-2 h-9 px-3 rounded-lg border border-border/60 bg-surface/40 hover:bg-surface/70 hover:border-border transition-colors"
            >
                <span className="text-[13px] font-medium text-foreground/90">
                    Switch
                </span>
                <ChevronDown
                    className={`h-3.5 w-3.5 text-muted-foreground/60 transition-transform ${open ? "rotate-180" : ""
                        }`}
                />
            </button>

            {open && (
                <div
                    className="absolute right-0 top-full mt-2 w-[320px] rounded-xl border border-border/60 bg-background/95 backdrop-blur-xl shadow-2xl z-50 overflow-hidden"
                    role="listbox"
                >
                    <div className="px-3 py-2 border-b border-border/40 flex items-center justify-between">
                        <MonoLabel>Switch assistant</MonoLabel>
                        <MonoLabel className="!text-[9px]">
                            {assistants.length} available
                        </MonoLabel>
                    </div>
                    <ul className="p-1 max-h-[320px] overflow-y-auto">
                        {assistants.map((a) => {
                            const isCurrent = a.id === current.id
                            return (
                                <li key={a.id}>
                                    <button
                                        onClick={() => {
                                            if (a.id) onSelect(a.id)
                                            setOpen(false)
                                        }}
                                        className={`w-full flex items-center gap-3 p-2 rounded-lg text-left transition-colors ${isCurrent
                                            ? "bg-white/[0.04]"
                                            : "hover:bg-white/[0.025]"
                                            }`}
                                    >
                                        <AssistantAvatar assistant={a} size={32} />
                                        <div className="min-w-0 flex-1">
                                            <div className="flex items-center gap-1.5">
                                                <span className="text-[13px] font-medium tracking-tight truncate">
                                                    {a.name}
                                                </span>
                                                {isCurrent && (
                                                    <Check
                                                        className="h-3 w-3 text-purple-400 shrink-0"
                                                        strokeWidth={3}
                                                    />
                                                )}
                                            </div>
                                            <div
                                                className="text-[11px] text-muted-foreground/70 truncate"
                                                style={{
                                                    fontFamily:
                                                        "var(--font-mono, ui-monospace, monospace)",
                                                }}
                                            >
                                                {a.role}
                                            </div>
                                        </div>
                                        <div className="flex flex-col items-end gap-1">
                                            <StatusDot status={a.status} />
                                            <span
                                                className="text-[10px] text-muted-foreground/60 tabular-nums"
                                                style={{
                                                    fontFamily:
                                                        "var(--font-mono, ui-monospace, monospace)",
                                                }}
                                            >
                                                {a.sources} src
                                            </span>
                                        </div>
                                    </button>
                                </li>
                            )
                        })}
                    </ul>
                    <div className="px-3 py-2 border-t border-border/40">
                        <button className="w-full flex items-center justify-center gap-1.5 h-7 text-[10px] uppercase tracking-[0.18em] text-muted-foreground hover:text-foreground transition-colors">
                            <Sparkles className="h-3 w-3" />
                            Create new assistant
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}

/* ----------------------------------------------------------------------------
   Header
---------------------------------------------------------------------------- */

const ChatHeader = () => {
    const [activeId, setActiveId] = React.useState(DEFAULT_ID)
    const active = assistants.find((a) => a.id === activeId) ?? assistants[0]

    return (
        <header className="relative border-b border-border/40 bg-background/70 supports-[backdrop-filter]:bg-background/50 backdrop-blur-xl">
            {/* ── Main row ── */}
            <div className="flex items-center justify-between gap-4 px-6 pt-4 pb-3">
                {/* Identity */}
                <div className="flex items-center gap-3.5 min-w-0">
                    <AssistantAvatar assistant={active} />

                    <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                            <h2
                                className="text-[17px] font-medium tracking-tight"
                                style={{
                                    fontFamily:
                                        "'Fraunces', 'Source Serif Pro', ui-serif, Georgia, serif",
                                    fontVariationSettings: "'opsz' 144",
                                    letterSpacing: "-0.015em",
                                }}
                            >
                                {active.name}
                            </h2>
                            <span className="flex items-center justify-center h-3.5 w-3.5 rounded-full bg-purple-500/15 ring-1 ring-purple-500/30">
                                <Check
                                    className="h-2 w-2 text-purple-300"
                                    strokeWidth={3.5}
                                />
                            </span>
                            <StatusDot status={active.status} />
                        </div>

                        {/* Tech metadata strip */}
                        <div className="flex items-center gap-2 mt-1 flex-wrap">
                            <span
                                className="inline-flex items-center gap-1 h-5 px-1.5 rounded bg-white/[0.03] border border-border/50 text-[10px] text-muted-foreground/80"
                                style={{
                                    fontFamily:
                                        "var(--font-mono, ui-monospace, monospace)",
                                }}
                            >
                                <Cpu className="h-2.5 w-2.5" />
                                {MODEL_LABEL}
                            </span>
                            <span className="h-3 w-px bg-border/50" />
                            <button
                                className="group inline-flex items-center gap-1 text-[11px] text-muted-foreground hover:text-foreground transition-colors"
                                title={`${active.sources} knowledge sources connected`}
                            >
                                <Database className="h-3 w-3" />
                                <span className="tabular-nums font-medium">
                                    {active.sources}
                                </span>
                                <span className="text-muted-foreground/70">
                                    sources
                                </span>
                            </button>
                            <span className="h-3 w-px bg-border/50" />
                            <span
                                className="text-[11px] text-muted-foreground/70 tabular-nums"
                                style={{
                                    fontFamily:
                                        "var(--font-mono, ui-monospace, monospace)",
                                }}
                            >
                                {CONTEXT} ctx
                            </span>
                        </div>
                    </div>
                </div>

                {/* Action cluster */}
                <div className="flex items-center gap-1 shrink-0">
                    <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 px-2.5 text-muted-foreground hover:text-foreground hover:bg-white/[0.04] gap-1.5"
                    >
                        <Share2 className="h-3.5 w-3.5" />
                        <span className="text-[12.5px]">Share</span>
                    </Button>
                    {/* <Button
                        variant="ghost"
                        size="icon-sm"
                        className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-white/[0.04]"
                        aria-label="Configure"
                    >
                        <Settings2 className="h-3.5 w-3.5" />
                    </Button> */}
                    {/* <Button
                        variant="ghost"
                        size="icon-sm"
                        className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-white/[0.04]"
                        aria-label="More"
                    >
                        <MoreHorizontal className="h-3.5 w-3.5" />
                    </Button> */}

                    <span className="h-5 w-px bg-border/40 mx-1.5" />

                    <AssistantSwitcher current={active} onSelect={setActiveId} />
                </div>
            </div>

            {/* ── Sub-strip: conversation state ── */}
            <div className="flex items-center justify-between gap-3 px-6 pb-2.5 flex-wrap">
                <div className="flex items-center gap-3 flex-wrap">
                    <MonoLabel className="!text-[9px]">Conversation</MonoLabel>
                    <span
                        className="text-[10px] text-muted-foreground/70 tabular-nums"
                        style={{
                            fontFamily: "var(--font-mono, ui-monospace, monospace)",
                        }}
                    >
                        Started 14m ago
                    </span>
                    <span className="h-2.5 w-px bg-border/50" />
                    <span
                        className="text-[10px] text-muted-foreground/70 tabular-nums"
                        style={{
                            fontFamily: "var(--font-mono, ui-monospace, monospace)",
                        }}
                    >
                        3,247 tokens
                    </span>
                </div>
                <div className="inline-flex items-center gap-1.5 h-5 px-2 rounded-md bg-white/[0.025] border border-border/40">
                    <Lock className="h-2.5 w-2.5 text-muted-foreground/70" />
                    <span
                        className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70"
                        style={{
                            fontFamily: "var(--font-mono, ui-monospace, monospace)",
                        }}
                    >
                        Private to you
                    </span>
                </div>
            </div>

            {/* Bottom hairline accent */}
            <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-border/50 to-transparent pointer-events-none" />
        </header>
    )
}

export default ChatHeader
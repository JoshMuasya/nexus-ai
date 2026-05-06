"use client"

import * as React from "react"
import {
    ArrowUpRight,
    MessageSquare,
    Upload,
    Bot,
    UserPlus,
    ChevronRight,
    FileText,
    Sparkles,
} from "lucide-react"
import { Card } from "../ui/card"

/* ----------------------------------------------------------------------------
   Event types — each event has a typed icon + tone, plus structured payload
   so we can render rich inline metadata (file names, assistant names, etc.)
   instead of one flat sentence.
---------------------------------------------------------------------------- */

type EventType = "chat" | "upload" | "assistant" | "invite"

type ActivityEvent = {
    id: string
    type: EventType
    who: string
    when: string // human-readable
    minutesAgo: number
    // Structured payload — renderer turns these into stylized chips
    verb: string
    target?: { kind: "file" | "assistant" | "policy" | "people"; label: string; meta?: string }
}

const events: ActivityEvent[] = [
    {
        id: "e1",
        type: "chat",
        who: "Sarah Chen",
        when: "2m ago",
        minutesAgo: 2,
        verb: "asked HR Assistant about",
        target: { kind: "policy", label: "parental leave policy" },
    },
    {
        id: "e2",
        type: "upload",
        who: "Marcus Lee",
        when: "18m ago",
        minutesAgo: 18,
        verb: "uploaded a document to",
        target: {
            kind: "file",
            label: "Q4-Sales-Playbook.pdf",
            meta: "Knowledge Base",
        },
    },
    {
        id: "e3",
        type: "assistant",
        who: "Priya Patel",
        when: "1h ago",
        minutesAgo: 60,
        verb: "created a new assistant",
        target: { kind: "assistant", label: "Legal Contract Reviewer" },
    },
    {
        id: "e4",
        type: "invite",
        who: "James Wong",
        when: "3h ago",
        minutesAgo: 180,
        verb: "invited",
        target: { kind: "people", label: "4 team members", meta: "to the workspace" },
    },
]

const eventConfig: Record<
    EventType,
    {
        icon: React.ComponentType<{ className?: string }>
        tone: string // bg + text classes for the dot
        ring: string // ring color for the dot
        label: string
    }
> = {
    chat: {
        icon: MessageSquare,
        tone: "bg-purple-500/15 text-purple-300",
        ring: "ring-purple-500/20",
        label: "Conversation",
    },
    upload: {
        icon: Upload,
        tone: "bg-sky-500/15 text-sky-300",
        ring: "ring-sky-500/20",
        label: "Upload",
    },
    assistant: {
        icon: Bot,
        tone: "bg-amber-500/15 text-amber-300",
        ring: "ring-amber-500/20",
        label: "Assistant",
    },
    invite: {
        icon: UserPlus,
        tone: "bg-emerald-500/15 text-emerald-300",
        ring: "ring-emerald-500/20",
        label: "Invite",
    },
}

const FILTERS = ["All", "Conversations", "Files", "Assistants"] as const
type Filter = (typeof FILTERS)[number]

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

function Avatar({ name, size = 28 }: { name: string; size?: number }) {
    const initials = name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
    // Deterministic hue from name so each person has their own color
    const hue =
        Math.abs(
            [...name].reduce((acc, c) => acc + c.charCodeAt(0), 0)
        ) % 360
    return (
        <div
            className="shrink-0 flex items-center justify-center rounded-md text-[10px] font-semibold text-white tracking-tight ring-1 ring-white/10"
            style={{
                width: size,
                height: size,
                background: `linear-gradient(135deg, hsl(${hue} 65% 55%), hsl(${(hue + 30) % 360} 65% 35%))`,
            }}
        >
            {initials}
        </div>
    )
}

/* ----------------------------------------------------------------------------
   Inline target chip — renders the "thing" the action was performed on
---------------------------------------------------------------------------- */

function TargetChip({ target }: { target: NonNullable<ActivityEvent["target"]> }) {
    if (target.kind === "file") {
        return (
            <span className="inline-flex items-center gap-1.5 align-baseline">
                <span className="inline-flex items-center gap-1.5 h-5 px-1.5 rounded-md bg-white/[0.04] border border-border/50 text-foreground/85 group-hover:border-border transition-colors">
                    <FileText className="h-3 w-3 text-sky-300/80" strokeWidth={1.75} />
                    <span
                        className="text-[11.5px] tabular-nums"
                        style={{
                            fontFamily:
                                "var(--font-mono, ui-monospace, SFMono-Regular, monospace)",
                        }}
                    >
                        {target.label}
                    </span>
                </span>
                {target.meta && (
                    <span className="text-muted-foreground">in {target.meta}</span>
                )}
            </span>
        )
    }

    if (target.kind === "assistant") {
        return (
            <span className="inline-flex items-center gap-1 h-5 px-1.5 rounded-md bg-amber-500/[0.08] border border-amber-500/20 text-amber-200/95 align-baseline">
                <Sparkles className="h-2.5 w-2.5" />
                <span className="text-[11.5px] font-medium">{target.label}</span>
            </span>
        )
    }

    if (target.kind === "policy") {
        return (
            <span className="text-foreground/85 italic">"{target.label}"</span>
        )
    }

    // people
    return (
        <span>
            <span className="text-foreground/90 font-medium">{target.label}</span>
            {target.meta && <span className="text-muted-foreground"> {target.meta}</span>}
        </span>
    )
}

/* ----------------------------------------------------------------------------
   Single activity row
---------------------------------------------------------------------------- */

function ActivityRow({ event, isLive }: { event: ActivityEvent; isLive: boolean }) {
    const cfg = eventConfig[event.type]
    const Icon = cfg.icon

    return (
        <div className="group relative flex items-start gap-3.5 py-3 -mx-3 px-3 rounded-xl hover:bg-white/[0.02] transition-colors cursor-pointer">
            {/* Type-icon node punching through the rail */}
            <div className="relative shrink-0 z-10">
                <div
                    className={`flex h-7 w-7 items-center justify-center rounded-full ${cfg.tone} ring-4 ring-background`}
                >
                    <Icon className="h-3.5 w-3.5" />
                </div>
                {isLive && (
                    <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2">
                        <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75" />
                        <span className="relative h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-background" />
                    </span>
                )}
            </div>

            {/* Body */}
            <div className="min-w-0 flex-1 pt-0.5">
                <div className="flex items-baseline gap-2 flex-wrap">
                    <Avatar name={event.who} size={20} />
                    <span className="text-[13.5px] font-medium tracking-tight text-foreground/95">
                        {event.who}
                    </span>
                    <span className="text-[13.5px] text-muted-foreground leading-relaxed">
                        {event.verb}
                    </span>
                    {event.target && <TargetChip target={event.target} />}
                </div>

                <div className="flex items-center gap-2 mt-1.5">
                    <MonoLabel className="!text-[9px] !text-muted-foreground/60">
                        {cfg.label}
                    </MonoLabel>
                    <span className="h-2 w-px bg-border/50" />
                    <span
                        className="text-[10px] text-muted-foreground/60"
                        style={{
                            fontFamily:
                                "var(--font-mono, ui-monospace, SFMono-Regular, monospace)",
                        }}
                    >
                        {event.when}
                    </span>
                </div>
            </div>

            {/* Hover affordance */}
            <ChevronRight className="h-4 w-4 shrink-0 mt-2 text-muted-foreground/30 group-hover:text-muted-foreground group-hover:translate-x-0.5 transition-all" />
        </div>
    )
}

/* ----------------------------------------------------------------------------
   Time-grouped section
---------------------------------------------------------------------------- */

function TimeGroup({
    label,
    count,
    events: groupEvents,
    showRail = true,
}: {
    label: string
    count: number
    events: ActivityEvent[]
    showRail?: boolean
}) {
    if (groupEvents.length === 0) return null
    return (
        <div className="relative">
            {/* Group header */}
            <div className="flex items-center gap-3 mb-1 pl-1">
                <MonoLabel>{label}</MonoLabel>
                <span className="h-px flex-1 bg-border/30" />
                <MonoLabel className="!text-[9px] tabular-nums">
                    {String(count).padStart(2, "0")}
                </MonoLabel>
            </div>

            {/* Vertical rail behind the icons */}
            <div className="relative">
                {showRail && (
                    <div
                        aria-hidden
                        className="absolute left-[26px] top-2 bottom-2 w-px bg-gradient-to-b from-border/60 via-border/30 to-transparent"
                    />
                )}
                <div className="space-y-0">
                    {groupEvents.map((e) => (
                        <ActivityRow
                            key={e.id}
                            event={e}
                            isLive={e.minutesAgo <= 5}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}

/* ----------------------------------------------------------------------------
   Filter chips
---------------------------------------------------------------------------- */

function FilterChips({
    value,
    onChange,
}: {
    value: Filter
    onChange: (f: Filter) => void
}) {
    return (
        <div className="inline-flex items-center rounded-lg border border-border/60 bg-surface/40 p-0.5">
            {FILTERS.map((f) => {
                const active = f === value
                return (
                    <button
                        key={f}
                        onClick={() => onChange(f)}
                        className={`h-6 px-2.5 text-[10px] uppercase tracking-[0.15em] rounded-md transition-colors ${active
                            ? "text-foreground bg-white/[0.06]"
                            : "text-muted-foreground/70 hover:text-foreground"
                            }`}
                        style={{
                            fontFamily: "var(--font-mono, ui-monospace, monospace)",
                        }}
                    >
                        {f}
                    </button>
                )
            })}
        </div>
    )
}

/* ----------------------------------------------------------------------------
   Main
---------------------------------------------------------------------------- */

const DashboardActivity = () => {
    const [filter, setFilter] = React.useState<Filter>("All")

    const filtered = React.useMemo(() => {
        if (filter === "All") return events
        const map: Record<Filter, EventType | null> = {
            All: null,
            Conversations: "chat",
            Files: "upload",
            Assistants: "assistant",
        }
        const t = map[filter]
        return t ? events.filter((e) => e.type === t) : events
    }, [filter])

    const justNow = filtered.filter((e) => e.minutesAgo <= 30)
    const earlier = filtered.filter((e) => e.minutesAgo > 30)

    return (
        <Card className="relative overflow-hidden p-6 bg-surface/40 border-border/60 rounded-2xl flex flex-col gap-5">
            {/* Header */}
            <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="space-y-1.5">
                    <div className="flex items-center gap-2.5">
                        <MonoLabel>Activity feed</MonoLabel>
                        <span className="h-3 w-px bg-border/50" />
                        <span className="flex items-center gap-1.5">
                            <span className="relative flex h-1.5 w-1.5">
                                <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-60" />
                                <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
                            </span>
                            <MonoLabel>Streaming</MonoLabel>
                        </span>
                    </div>
                    <h3
                        className="text-2xl tracking-tight"
                        style={{
                            fontFamily:
                                "'Fraunces', 'Source Serif Pro', ui-serif, Georgia, serif",
                            fontVariationSettings: "'opsz' 144",
                            letterSpacing: "-0.015em",
                        }}
                    >
                        Recent activity
                    </h3>
                    <p
                        className="text-[11px] text-muted-foreground/70"
                        style={{
                            fontFamily: "var(--font-mono, ui-monospace, monospace)",
                        }}
                    >
                        247 events today · 12 in the last hour
                    </p>
                </div>

                <FilterChips value={filter} onChange={setFilter} />
            </div>

            {/* Feed */}
            {filtered.length === 0 ? (
                <div className="py-12 text-center">
                    <p className="text-sm text-muted-foreground">No matching events.</p>
                </div>
            ) : (
                <div className="flex flex-col gap-5">
                    <TimeGroup
                        label="Just now"
                        count={justNow.length}
                        events={justNow}
                    />
                    <TimeGroup
                        label="Earlier today"
                        count={earlier.length}
                        events={earlier}
                    />
                </div>
            )}

            {/* Footer */}
            <div className="mt-auto pt-3 border-t border-border/40 flex items-center justify-between">
                <span
                    className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground/60"
                    style={{
                        fontFamily: "var(--font-mono, ui-monospace, monospace)",
                    }}
                >
                    Showing {filtered.length} of 247
                </span>
                <button className="group inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.15em] text-muted-foreground hover:text-foreground transition-colors">
                    View full feed
                    <ArrowUpRight className="h-3 w-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
            </div>
        </Card>
    )
}

export default DashboardActivity
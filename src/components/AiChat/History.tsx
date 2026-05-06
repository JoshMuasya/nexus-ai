"use client"

import * as React from "react"
import {
    Plus,
    Search,
    MoreHorizontal,
    Pin,
    PinOff,
    Pencil,
    Share2,
    Archive,
    Trash2,
    Inbox,
} from "lucide-react"

/* ----------------------------------------------------------------------------
   Conversation data — each chat is tied to a specific assistant so we can
   render the matching monogram avatar. Same avatars as ChatHeader/Message.
---------------------------------------------------------------------------- */

type AssistantKey = "hr" | "legal" | "sales" | "eng"

const ASSISTANT_LOOKUP: Record<
    AssistantKey,
    { monogram: string; from: string; to: string; name: string }
> = {
    hr: { monogram: "HR", from: "rgb(45,212,191)", to: "rgb(20,184,166)", name: "HR Assistant" },
    legal: { monogram: "LR", from: "rgb(129,140,248)", to: "rgb(99,102,241)", name: "Legal Reviewer" },
    sales: { monogram: "SC", from: "rgb(251,146,60)", to: "rgb(249,115,22)", name: "Sales Coach" },
    eng: { monogram: "EH", from: "rgb(192,132,252)", to: "rgb(168,85,247)", name: "Engineering Helper" },
}

type Bucket = "now" | "today" | "yesterday" | "week" | "earlier"

type Conversation = {
    id: string
    title: string
    preview: string
    assistant: AssistantKey
    bucket: Bucket
    relTime: string
    pinned?: boolean
    active?: boolean
}

const seed: Conversation[] = [
    {
        id: "c1",
        title: "Parental leave policy",
        preview: "How many weeks of paid leave do new parents get?",
        assistant: "hr",
        bucket: "now",
        relTime: "Just now",
        active: true,
    },
    {
        id: "c2",
        title: "Q4 sales playbook summary",
        preview: "Summarize the new objection-handling section",
        assistant: "sales",
        bucket: "today",
        relTime: "2h ago",
    },
    {
        id: "c3",
        title: "GDPR compliance questions",
        preview: "What are our DPA obligations for EU contractors?",
        assistant: "legal",
        bucket: "yesterday",
        relTime: "Yesterday",
        pinned: true,
    },
    {
        id: "c4",
        title: "Onboarding checklist v2",
        preview: "Draft the engineering-specific checklist for new hires",
        assistant: "eng",
        bucket: "week",
        relTime: "2d ago",
    },
    {
        id: "c5",
        title: "Vendor contract review",
        preview: "Flag any unusual indemnification clauses in the MSA",
        assistant: "legal",
        bucket: "week",
        relTime: "5d ago",
    },
    {
        id: "c6",
        title: "Health benefits comparison",
        preview: "Compare the PPO and HDHP plans for 2026",
        assistant: "hr",
        bucket: "earlier",
        relTime: "Mar 28",
        pinned: true,
    },
    {
        id: "c7",
        title: "API rate-limiting design",
        preview: "Best practices for our token bucket implementation",
        assistant: "eng",
        bucket: "earlier",
        relTime: "Mar 14",
    },
]

const BUCKET_LABELS: Record<Bucket, string> = {
    now: "Now",
    today: "Earlier today",
    yesterday: "Yesterday",
    week: "This week",
    earlier: "Earlier",
}

const FILTERS = ["All", "Pinned", "Today", "Week"] as const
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

function AssistantMonogram({ k, size = 22 }: { k: AssistantKey; size?: number }) {
    const a = ASSISTANT_LOOKUP[k]
    return (
        <div
            className="shrink-0 flex items-center justify-center rounded-md text-white tracking-tight ring-1 ring-white/10"
            style={{
                width: size,
                height: size,
                background: `linear-gradient(135deg, ${a.from}, ${a.to})`,
                fontFamily: "'Fraunces', 'Source Serif Pro', ui-serif, Georgia, serif",
                fontVariationSettings: "'opsz' 144",
                fontSize: size * 0.4,
                fontWeight: 500,
                letterSpacing: "-0.02em",
                boxShadow: `inset 0 1px 0 rgba(255,255,255,0.18)`,
            }}
        >
            {a.monogram}
        </div>
    )
}

/* ----------------------------------------------------------------------------
   Per-row action menu
---------------------------------------------------------------------------- */

function RowMenu({
    pinned,
    onTogglePin,
}: {
    pinned: boolean
    onTogglePin: () => void
}) {
    const [open, setOpen] = React.useState(false)
    const wrapRef = React.useRef<HTMLDivElement>(null)

    React.useEffect(() => {
        if (!open) return
        const onClick = (e: MouseEvent) => {
            if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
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
        <div ref={wrapRef} className="relative">
            <button
                onClick={(e) => {
                    e.stopPropagation()
                    setOpen((o) => !o)
                }}
                aria-label="Conversation actions"
                className={`flex h-6 w-6 items-center justify-center rounded-md transition-all ${open
                    ? "bg-white/[0.06] text-foreground opacity-100"
                    : "text-muted-foreground/60 hover:text-foreground hover:bg-white/[0.05] opacity-0 group-hover:opacity-100"
                    }`}
            >
                <MoreHorizontal className="h-3.5 w-3.5" />
            </button>

            {open && (
                <div
                    role="menu"
                    onClick={(e) => e.stopPropagation()}
                    className="absolute right-0 top-full mt-1 w-[180px] rounded-lg border border-border/60 bg-background/95 backdrop-blur-xl shadow-2xl z-50 overflow-hidden p-1"
                >
                    <MenuItem
                        icon={pinned ? PinOff : Pin}
                        label={pinned ? "Unpin" : "Pin to top"}
                        onClick={() => {
                            onTogglePin()
                            setOpen(false)
                        }}
                    />
                    <MenuItem icon={Pencil} label="Rename" />
                    <MenuItem icon={Share2} label="Share" />
                    <MenuItem icon={Archive} label="Archive" />
                    <div className="my-1 mx-1 h-px bg-border/40" />
                    <MenuItem icon={Trash2} label="Delete" tone="danger" />
                </div>
            )}
        </div>
    )
}

function MenuItem({
    icon: Icon,
    label,
    onClick,
    tone = "default",
}: {
    icon: React.ComponentType<{ className?: string }>
    label: string
    onClick?: () => void
    tone?: "default" | "danger"
}) {
    return (
        <button
            onClick={onClick}
            className={`w-full flex items-center gap-2.5 h-7 px-2 rounded-md text-[12px] transition-colors ${tone === "danger"
                ? "text-amber-300/90 hover:bg-amber-500/[0.08]"
                : "text-foreground/85 hover:bg-white/[0.04]"
                }`}
        >
            <Icon className="h-3 w-3" />
            <span>{label}</span>
        </button>
    )
}

/* ----------------------------------------------------------------------------
   Single conversation row
---------------------------------------------------------------------------- */

function ConversationRow({
    convo,
    onTogglePin,
}: {
    convo: Conversation
    onTogglePin: (id: string) => void
}) {
    return (
        <div
            className={`group relative flex items-start gap-2.5 pl-3 pr-2 py-2 rounded-lg cursor-pointer transition-colors ${convo.active
                ? "bg-purple-500/[0.06]"
                : "hover:bg-white/[0.025]"
                }`}
        >
            {/* Active rail */}
            {convo.active && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 h-7 w-[2px] rounded-full bg-purple-400" />
            )}

            <AssistantMonogram k={convo.assistant} size={22} />

            <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                    {convo.pinned && (
                        <Pin
                            className="h-2.5 w-2.5 text-purple-300/80 shrink-0"
                            strokeWidth={2.5}
                            style={{ transform: "rotate(45deg)" }}
                        />
                    )}
                    <p
                        className={`text-[12.5px] tracking-tight truncate ${convo.active ? "font-medium text-foreground" : "text-foreground/90"
                            }`}
                    >
                        {convo.title}
                    </p>
                </div>
                <p
                    className="text-[11px] text-muted-foreground/65 truncate mt-0.5"
                    style={{
                        fontFamily: "var(--font-mono, ui-monospace, monospace)",
                    }}
                >
                    {convo.preview}
                </p>
            </div>

            <div className="flex flex-col items-end gap-1 shrink-0">
                <span
                    className="text-[10px] text-muted-foreground/50 tabular-nums whitespace-nowrap"
                    style={{
                        fontFamily: "var(--font-mono, ui-monospace, monospace)",
                    }}
                >
                    {convo.relTime}
                </span>
                <RowMenu
                    pinned={!!convo.pinned}
                    onTogglePin={() => onTogglePin(convo.id)}
                />
            </div>
        </div>
    )
}

/* ----------------------------------------------------------------------------
   Time-grouped section
---------------------------------------------------------------------------- */

function TimeGroup({
    label,
    items,
    onTogglePin,
}: {
    label: string
    items: Conversation[]
    onTogglePin: (id: string) => void
}) {
    if (items.length === 0) return null
    return (
        <div className="mb-3">
            <div className="flex items-center gap-2 px-3 mb-1">
                <MonoLabel>{label}</MonoLabel>
                <span className="h-px flex-1 bg-border/30" />
                <MonoLabel className="!text-[9px] tabular-nums">
                    {String(items.length).padStart(2, "0")}
                </MonoLabel>
            </div>
            <div className="space-y-0.5">
                {items.map((c) => (
                    <ConversationRow
                        key={c.id}
                        convo={c}
                        onTogglePin={onTogglePin}
                    />
                ))}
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
        <div className="inline-flex items-center rounded-lg border border-border/60 bg-white/[0.02] p-0.5 w-full">
            {FILTERS.map((f) => {
                const active = f === value
                return (
                    <button
                        key={f}
                        onClick={() => onChange(f)}
                        className={`flex-1 h-6 text-[10px] uppercase tracking-[0.15em] rounded-md transition-colors ${active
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

const HistorySection = () => {
    const [items, setItems] = React.useState<Conversation[]>(seed)
    const [query, setQuery] = React.useState("")
    const [filter, setFilter] = React.useState<Filter>("All")

    const togglePin = (id: string) => {
        setItems((arr) =>
            arr.map((c) => (c.id === id ? { ...c, pinned: !c.pinned } : c))
        )
    }

    const filtered = React.useMemo(() => {
        const q = query.trim().toLowerCase()
        return items.filter((c) => {
            if (q) {
                const hit =
                    c.title.toLowerCase().includes(q) ||
                    c.preview.toLowerCase().includes(q)
                if (!hit) return false
            }
            if (filter === "Pinned") return c.pinned
            if (filter === "Today") return c.bucket === "now" || c.bucket === "today"
            if (filter === "Week") return c.bucket !== "earlier"
            return true
        })
    }, [items, query, filter])

    const pinned = filtered.filter((c) => c.pinned)
    const unpinned = filtered.filter((c) => !c.pinned)
    const grouped: Record<Bucket, Conversation[]> = {
        now: [],
        today: [],
        yesterday: [],
        week: [],
        earlier: [],
    }
    unpinned.forEach((c) => grouped[c.bucket].push(c))

    return (
        <aside className="hidden lg:flex flex-col w-72 border-r border-border/40 bg-background/40 backdrop-blur-xl">
            {/* ── Header ── */}
            <div className="px-4 pt-4 pb-3 space-y-3">
                <div className="flex items-end justify-between gap-3">
                    <div>
                        <MonoLabel>History</MonoLabel>
                        <h2
                            className="text-[20px] tracking-tight mt-0.5"
                            style={{
                                fontFamily:
                                    "'Fraunces', 'Source Serif Pro', ui-serif, Georgia, serif",
                                fontVariationSettings: "'opsz' 144",
                                letterSpacing: "-0.015em",
                            }}
                        >
                            Conversations
                        </h2>
                    </div>
                    <span
                        className="text-[10px] text-muted-foreground/60 tabular-nums pb-1"
                        style={{
                            fontFamily: "var(--font-mono, ui-monospace, monospace)",
                        }}
                    >
                        {items.length} total
                    </span>
                </div>

                {/* New convo CTA */}
                <button className="group w-full flex items-center justify-between h-9 px-3 rounded-lg bg-purple-500 hover:bg-purple-400 text-white shadow-[0_0_0_1px_rgba(168,85,247,0.4),0_8px_22px_-8px_rgba(168,85,247,0.5)] transition-colors">
                    <span className="flex items-center gap-2">
                        <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
                        <span className="text-[12.5px] font-medium">New conversation</span>
                    </span>
                    <kbd
                        className="text-[10px] px-1.5 py-0.5 rounded bg-white/15 border border-white/20 leading-none"
                        style={{
                            fontFamily: "var(--font-mono, ui-monospace, monospace)",
                        }}
                    >
                        ⌘N
                    </kbd>
                </button>

                {/* Search */}
                <div className="relative">
                    <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground/60 pointer-events-none" />
                    <input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search conversations"
                        className="w-full h-8 pl-8 pr-12 text-[12px] rounded-lg bg-white/[0.02] border border-border/60 placeholder:text-muted-foreground/50 focus:outline-none focus:border-purple-500/50 transition-colors"
                    />
                    <span className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-0.5">
                        <Kbd>⌘</Kbd>
                        <Kbd>F</Kbd>
                    </span>
                </div>

                {/* Filter chips */}
                <FilterChips value={filter} onChange={setFilter} />
            </div>

            {/* Hairline */}
            <div className="h-px bg-border/40" />

            {/* ── List ── */}
            <div className="flex-1 overflow-y-auto px-1.5 py-3">
                {filtered.length === 0 ? (
                    <div className="px-3 py-12 text-center">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.02] border border-border/50 mb-3">
                            <Inbox className="h-4 w-4 text-muted-foreground/60" />
                        </div>
                        <p className="text-[12.5px] text-foreground/80 font-medium">
                            No conversations found
                        </p>
                        <p
                            className="text-[10.5px] text-muted-foreground/60 mt-1"
                            style={{
                                fontFamily: "var(--font-mono, ui-monospace, monospace)",
                            }}
                        >
                            Try a different search term
                        </p>
                    </div>
                ) : (
                    <>
                        {pinned.length > 0 && (
                            <div className="mb-3">
                                <div className="flex items-center gap-2 px-3 mb-1">
                                    <Pin
                                        className="h-2.5 w-2.5 text-purple-300/80"
                                        strokeWidth={2.5}
                                        style={{ transform: "rotate(45deg)" }}
                                    />
                                    <MonoLabel>Pinned</MonoLabel>
                                    <span className="h-px flex-1 bg-border/30" />
                                    <MonoLabel className="!text-[9px] tabular-nums">
                                        {String(pinned.length).padStart(2, "0")}
                                    </MonoLabel>
                                </div>
                                <div className="space-y-0.5">
                                    {pinned.map((c) => (
                                        <ConversationRow
                                            key={c.id}
                                            convo={c}
                                            onTogglePin={togglePin}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}

                        {(["now", "today", "yesterday", "week", "earlier"] as Bucket[]).map(
                            (b) => (
                                <TimeGroup
                                    key={b}
                                    label={BUCKET_LABELS[b]}
                                    items={grouped[b]}
                                    onTogglePin={togglePin}
                                />
                            )
                        )}
                    </>
                )}
            </div>

            {/* ── Footer ── */}
            <div className="border-t border-border/40 px-4 py-2.5 flex items-center justify-between">
                <span
                    className="text-[10px] text-muted-foreground/60 tabular-nums"
                    style={{
                        fontFamily: "var(--font-mono, ui-monospace, monospace)",
                    }}
                >
                    Showing {filtered.length} of {items.length}
                </span>
                <button className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground/60 hover:text-foreground transition-colors">
                    Archived
                </button>
            </div>
        </aside>
    )
}

export default HistorySection
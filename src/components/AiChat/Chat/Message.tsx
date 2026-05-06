"use client"

import * as React from "react"
import { Messages } from "@/lib/types"
import {
    Copy,
    Check,
    RotateCw,
    ThumbsUp,
    ThumbsDown,
    Quote,
    Share2,
    User,
    Sparkles,
    FileText,
    Search,
} from "lucide-react"

/* ----------------------------------------------------------------------------
   Active assistant identity
   In a real app, get this from context/props. Hardcoded here so the message
   component can render the avatar + name without prop drilling for the demo.
---------------------------------------------------------------------------- */

const ACTIVE_ASSISTANT = {
    name: "HR Assistant",
    monogram: "HR",
    accentFrom: "rgb(45,212,191)",
    accentTo: "rgb(20,184,166)",
}

/* ----------------------------------------------------------------------------
   Sources — for citation chips. In production, attach these to each message.
---------------------------------------------------------------------------- */

type Source = { id: number; title: string; type: string; pages?: string }

const DEMO_SOURCES: Source[] = [
    {
        id: 1,
        title: "Employee-Handbook-2026.pdf",
        type: "Policy",
        pages: "p. 14–18",
    },
    {
        id: 2,
        title: "Parental-Leave-Policy.docx",
        type: "Policy",
        pages: "p. 2",
    },
    { id: 3, title: "Benefits-FAQ.md", type: "Knowledge base" },
]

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

function AssistantAvatar({ size = 28 }: { size?: number }) {
    return (
        <div
            className="shrink-0 flex items-center justify-center rounded-lg text-white ring-1 ring-white/15"
            style={{
                width: size,
                height: size,
                background: `linear-gradient(135deg, ${ACTIVE_ASSISTANT.accentFrom}, ${ACTIVE_ASSISTANT.accentTo})`,
                fontFamily:
                    "'Fraunces', 'Source Serif Pro', ui-serif, Georgia, serif",
                fontVariationSettings: "'opsz' 144",
                fontSize: size * 0.4,
                fontWeight: 500,
                letterSpacing: "-0.02em",
                boxShadow: `0 6px 16px -8px ${ACTIVE_ASSISTANT.accentFrom}80, inset 0 1px 0 rgba(255,255,255,0.18)`,
            }}
        >
            {ACTIVE_ASSISTANT.monogram}
        </div>
    )
}

function UserAvatar({ size = 26 }: { size?: number }) {
    return (
        <div
            className="shrink-0 flex items-center justify-center rounded-md bg-white/[0.04] border border-border/60"
            style={{ width: size, height: size }}
        >
            <User
                className="text-muted-foreground"
                style={{ width: size * 0.5, height: size * 0.5 }}
                strokeWidth={2}
            />
        </div>
    )
}

/* ----------------------------------------------------------------------------
   Lightweight inline-markdown renderer
   Handles **bold**, *italic*, `code`, and citation markers like [1], [2]
---------------------------------------------------------------------------- */

function renderInline(
    text: string,
    sources: Source[]
): React.ReactNode[] {
    const out: React.ReactNode[] = []
    // Tokenize by triple, double, single, backtick, and citation marker.
    const re = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[\d+\])/g
    let last = 0
    let idx = 0
    text.replace(re, (match, _, offset) => {
        if (offset > last) out.push(text.slice(last, offset))
        if (match.startsWith("**")) {
            out.push(
                <strong
                    key={idx++}
                    className="font-semibold text-foreground"
                >
                    {match.slice(2, -2)}
                </strong>
            )
        } else if (
            match.startsWith("*") &&
            !match.startsWith("**")
        ) {
            out.push(
                <em key={idx++} className="italic">
                    {match.slice(1, -1)}
                </em>
            )
        } else if (match.startsWith("`")) {
            out.push(
                <code
                    key={idx++}
                    className="px-1.5 py-0.5 rounded text-[0.85em] bg-white/[0.05] border border-border/40 text-foreground/90"
                    style={{
                        fontFamily:
                            "var(--font-mono, ui-monospace, SFMono-Regular, monospace)",
                    }}
                >
                    {match.slice(1, -1)}
                </code>
            )
        } else if (match.startsWith("[") && match.endsWith("]")) {
            const num = parseInt(match.slice(1, -1), 10)
            const src = sources.find((s) => s.id === num)
            out.push(
                <CitationChip key={idx++} number={num} source={src} />
            )
        }
        last = offset + match.length
        return match
    })
    if (last < text.length) out.push(text.slice(last))
    return out
}

function CitationChip({
    number,
    source,
}: {
    number: number
    source?: Source
}) {
    const [show, setShow] = React.useState(false)
    return (
        <span className="relative inline-block">
            <button
                onMouseEnter={() => setShow(true)}
                onMouseLeave={() => setShow(false)}
                onFocus={() => setShow(true)}
                onBlur={() => setShow(false)}
                className="inline-flex items-center justify-center min-w-[16px] h-[16px] px-1 mx-0.5 align-baseline rounded-[3px] text-[9.5px] font-semibold tabular-nums leading-none bg-purple-500/15 text-purple-200 border border-purple-500/30 hover:bg-purple-500/25 transition-colors"
                style={{
                    fontFamily:
                        "var(--font-mono, ui-monospace, monospace)",
                    transform: "translateY(-2px)",
                }}
            >
                {number}
            </button>
            {show && source && (
                <span
                    role="tooltip"
                    className="absolute z-30 bottom-full left-1/2 -translate-x-1/2 mb-1.5 w-[220px] rounded-lg border border-border/60 bg-background/95 backdrop-blur-md p-2.5 shadow-xl pointer-events-none"
                >
                    <span className="flex items-center gap-1.5 mb-1">
                        <FileText className="h-2.5 w-2.5 text-purple-300" />
                        <MonoLabel className="!text-[9px]">
                            {source.type}
                        </MonoLabel>
                    </span>
                    <span
                        className="block text-[11px] font-medium text-foreground/95 truncate"
                        style={{
                            fontFamily:
                                "var(--font-mono, ui-monospace, monospace)",
                        }}
                    >
                        {source.title}
                    </span>
                    {source.pages && (
                        <span
                            className="block text-[10px] text-muted-foreground/70 mt-0.5"
                            style={{
                                fontFamily:
                                    "var(--font-mono, ui-monospace, monospace)",
                            }}
                        >
                            {source.pages}
                        </span>
                    )}
                </span>
            )}
        </span>
    )
}

/* ----------------------------------------------------------------------------
   Block-level markdown renderer
   Splits on blank lines, then handles: headers, blockquotes, lists, paragraphs.
---------------------------------------------------------------------------- */

function renderBlocks(text: string, sources: Source[]) {
    const lines = text.split(/\n/)
    const blocks: React.ReactNode[] = []
    let i = 0
    let key = 0

    while (i < lines.length) {
        const line = lines[i]

        // Skip empty
        if (!line.trim()) {
            i++
            continue
        }

        // Header
        if (/^#{1,3}\s/.test(line)) {
            const level = (line.match(/^#+/) || [""])[0].length
            const content = line.replace(/^#+\s*/, "")
            const headingClass =
                level === 1
                    ? "text-[15px] font-semibold tracking-tight mt-3 mb-1"
                    : "text-[13px] font-semibold tracking-tight mt-3 mb-1 text-foreground/90"
            blocks.push(
                level <= 2 ? (
                    <h3 key={key++} className={headingClass}>
                        {renderInline(content, sources)}
                    </h3>
                ) : (
                    <h4 key={key++} className={headingClass}>
                        {renderInline(content, sources)}
                    </h4>
                )
            )
            i++
            continue
        }

        // Blockquote
        if (line.startsWith("> ")) {
            const quoteLines: string[] = []
            while (i < lines.length && lines[i].startsWith("> ")) {
                quoteLines.push(lines[i].slice(2))
                i++
            }
            blocks.push(
                <blockquote
                    key={key++}
                    className="my-3 pl-3 border-l-2 border-purple-500/40 text-foreground/75 italic"
                    style={{
                        fontFamily:
                            "'Fraunces', 'Source Serif Pro', ui-serif, Georgia, serif",
                        fontVariationSettings: "'opsz' 144",
                    }}
                >
                    {renderInline(quoteLines.join(" "), sources)}
                </blockquote>
            )
            continue
        }

        // Unordered list
        if (/^[-*]\s/.test(line)) {
            const items: string[] = []
            while (i < lines.length && /^[-*]\s/.test(lines[i])) {
                items.push(lines[i].replace(/^[-*]\s+/, ""))
                i++
            }
            blocks.push(
                <ul
                    key={key++}
                    className="my-2 space-y-1 pl-1"
                >
                    {items.map((it, j) => (
                        <li
                            key={j}
                            className="flex gap-2.5 text-[14px] leading-relaxed text-foreground/85"
                        >
                            <span
                                className="text-purple-400 select-none mt-[3px] text-[10px]"
                                aria-hidden
                            >
                                ▸
                            </span>
                            <span className="flex-1">
                                {renderInline(it, sources)}
                            </span>
                        </li>
                    ))}
                </ul>
            )
            continue
        }

        // Ordered list
        if (/^\d+\.\s/.test(line)) {
            const items: string[] = []
            while (i < lines.length && /^\d+\.\s/.test(lines[i])) {
                items.push(lines[i].replace(/^\d+\.\s+/, ""))
                i++
            }
            blocks.push(
                <ol key={key++} className="my-2 space-y-1 pl-1">
                    {items.map((it, j) => (
                        <li
                            key={j}
                            className="flex gap-2.5 text-[14px] leading-relaxed text-foreground/85"
                        >
                            <span
                                className="text-muted-foreground/60 tabular-nums mt-px text-[12px] min-w-[18px]"
                                style={{
                                    fontFamily:
                                        "var(--font-mono, ui-monospace, monospace)",
                                }}
                            >
                                {String(j + 1).padStart(2, "0")}
                            </span>
                            <span className="flex-1">
                                {renderInline(it, sources)}
                            </span>
                        </li>
                    ))}
                </ol>
            )
            continue
        }

        // Paragraph (consume contiguous non-empty lines)
        const paraLines: string[] = []
        while (
            i < lines.length &&
            lines[i].trim() &&
            !/^#{1,3}\s/.test(lines[i]) &&
            !/^>\s/.test(lines[i]) &&
            !/^[-*]\s/.test(lines[i]) &&
            !/^\d+\.\s/.test(lines[i])
        ) {
            paraLines.push(lines[i])
            i++
        }
        blocks.push(
            <p
                key={key++}
                className="text-[14px] leading-[1.7] text-foreground/85"
            >
                {renderInline(paraLines.join(" "), sources)}
            </p>
        )
    }

    return blocks
}

/* ----------------------------------------------------------------------------
   Source footer — renders the cited documents inline below an AI message
---------------------------------------------------------------------------- */

function SourceFooter({ sources }: { sources: Source[] }) {
    if (!sources.length) return null
    return (
        <div className="mt-4 pt-3 border-t border-border/30">
            <MonoLabel className="!text-[9px] mb-2 inline-block">
                {sources.length} source{sources.length === 1 ? "" : "s"} cited
            </MonoLabel>
            <div className="flex flex-wrap gap-1.5">
                {sources.map((s) => (
                    <button
                        key={s.id}
                        className="group flex items-center gap-2 max-w-[280px] h-7 pl-1.5 pr-2.5 rounded-md bg-white/[0.025] border border-border/50 hover:border-border hover:bg-white/[0.04] transition-colors"
                    >
                        <span
                            className="flex items-center justify-center min-w-[16px] h-[16px] px-1 rounded-[3px] text-[9.5px] font-semibold bg-purple-500/15 text-purple-200 border border-purple-500/30"
                            style={{
                                fontFamily:
                                    "var(--font-mono, ui-monospace, monospace)",
                            }}
                        >
                            {s.id}
                        </span>
                        <FileText className="h-3 w-3 text-muted-foreground/60 shrink-0" />
                        <span
                            className="text-[11px] text-foreground/80 truncate"
                            style={{
                                fontFamily:
                                    "var(--font-mono, ui-monospace, monospace)",
                            }}
                        >
                            {s.title}
                        </span>
                    </button>
                ))}
            </div>
        </div>
    )
}

/* ----------------------------------------------------------------------------
   Action toolbar — appears on hover for AI messages
---------------------------------------------------------------------------- */

function MessageActions({ content }: { content: string }) {
    const [copied, setCopied] = React.useState(false)
    const [vote, setVote] = React.useState<"up" | "down" | null>(null)

    const onCopy = async () => {
        try {
            await navigator.clipboard.writeText(content)
            setCopied(true)
            setTimeout(() => setCopied(false), 1500)
        } catch {
            // ignore
        }
    }

    const ActionBtn = ({
        icon: Icon,
        label,
        onClick,
        active = false,
    }: {
        icon: React.ComponentType<{ className?: string }>
        label: string
        onClick?: () => void
        active?: boolean
    }) => (
        <button
            onClick={onClick}
            aria-label={label}
            title={label}
            className={`flex items-center justify-center h-7 w-7 rounded-md transition-colors ${active
                ? "bg-purple-500/15 text-purple-300"
                : "text-muted-foreground/60 hover:text-foreground hover:bg-white/[0.04]"
                }`}
        >
            <Icon className="h-3.5 w-3.5" />
        </button>
    )

    return (
        <div className="mt-2 -ml-1.5 flex items-center gap-0.5 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
            <ActionBtn
                icon={copied ? Check : Copy}
                label={copied ? "Copied" : "Copy"}
                onClick={onCopy}
                active={copied}
            />
            <ActionBtn icon={RotateCw} label="Regenerate" />
            <span className="h-4 w-px bg-border/40 mx-1" />
            <ActionBtn
                icon={ThumbsUp}
                label="Helpful"
                onClick={() => setVote(vote === "up" ? null : "up")}
                active={vote === "up"}
            />
            <ActionBtn
                icon={ThumbsDown}
                label="Not helpful"
                onClick={() => setVote(vote === "down" ? null : "down")}
                active={vote === "down"}
            />
            <span className="h-4 w-px bg-border/40 mx-1" />
            <ActionBtn icon={Quote} label="Quote" />
            <ActionBtn icon={Share2} label="Share" />
        </div>
    )
}

/* ----------------------------------------------------------------------------
   AI message — full-width prose
---------------------------------------------------------------------------- */

function AssistantMessage({
    content,
    timestamp = "Just now",
}: {
    content: string
    timestamp?: string
}) {
    // Find which sources are actually cited in this message
    const cited = React.useMemo(() => {
        const ids = new Set<number>()
        const re = /\[(\d+)\]/g
        let m
        while ((m = re.exec(content))) ids.add(parseInt(m[1], 10))
        return DEMO_SOURCES.filter((s) => ids.has(s.id))
    }, [content])

    return (
        <article className="group animate-fade-in-up">
            {/* Identity row */}
            <div className="flex items-center gap-2.5 mb-2">
                <AssistantAvatar size={24} />
                <span
                    className="text-[13px] font-medium tracking-tight"
                    style={{
                        fontFamily:
                            "'Fraunces', 'Source Serif Pro', ui-serif, Georgia, serif",
                        fontVariationSettings: "'opsz' 144",
                        letterSpacing: "-0.01em",
                    }}
                >
                    {ACTIVE_ASSISTANT.name}
                </span>
                <span className="h-3 w-px bg-border/40" />
                <span
                    className="text-[10px] text-muted-foreground/60"
                    style={{
                        fontFamily:
                            "var(--font-mono, ui-monospace, monospace)",
                    }}
                >
                    {timestamp}
                </span>
            </div>

            {/* Prose body */}
            <div className="pl-[34px]">
                <div className="space-y-2">
                    {renderBlocks(content, DEMO_SOURCES)}
                </div>
                <SourceFooter sources={cited} />
                <MessageActions content={content} />
            </div>
        </article>
    )
}

/* ----------------------------------------------------------------------------
   User message — quiet right-aligned card
---------------------------------------------------------------------------- */

function UserMessage({
    content,
    timestamp = "Just now",
}: {
    content: string
    timestamp?: string
}) {
    return (
        <article className="group animate-fade-in-up flex flex-col items-end gap-1.5">
            <div className="flex items-center gap-2 mr-1">
                <span
                    className="text-[10px] text-muted-foreground/60"
                    style={{
                        fontFamily:
                            "var(--font-mono, ui-monospace, monospace)",
                    }}
                >
                    {timestamp}
                </span>
                <span className="h-3 w-px bg-border/40" />
                <span className="text-[13px] font-medium text-muted-foreground">
                    You
                </span>
                <UserAvatar size={20} />
            </div>
            <div className="max-w-[85%] rounded-2xl rounded-tr-md px-4 py-2.5 bg-white/[0.04] border border-border/60">
                <p className="text-[14px] leading-relaxed whitespace-pre-line text-foreground/95">
                    {content}
                </p>
            </div>
        </article>
    )
}

/* ----------------------------------------------------------------------------
   Thinking state — replaces 3-dot bouncer with reasoning preview
---------------------------------------------------------------------------- */

function ThinkingState() {
    const stages = [
        { icon: Search, label: "Searching knowledge base" },
        { icon: FileText, label: "Reading 3 documents" },
        { icon: Sparkles, label: "Drafting response" },
    ]
    const [stage, setStage] = React.useState(0)

    React.useEffect(() => {
        const t = setInterval(
            () => setStage((s) => (s + 1) % stages.length),
            1400
        )
        return () => clearInterval(t)
    }, [])

    const Current = stages[stage].icon

    return (
        <article className="animate-fade-in-up">
            <div className="flex items-center gap-2.5 mb-2">
                <AssistantAvatar size={24} />
                <span
                    className="text-[13px] font-medium tracking-tight"
                    style={{
                        fontFamily:
                            "'Fraunces', 'Source Serif Pro', ui-serif, Georgia, serif",
                        fontVariationSettings: "'opsz' 144",
                    }}
                >
                    {ACTIVE_ASSISTANT.name}
                </span>
                <span className="h-3 w-px bg-border/40" />
                <span className="flex items-center gap-1.5">
                    <span className="relative flex h-1.5 w-1.5">
                        <span className="absolute inset-0 rounded-full bg-purple-400 animate-ping opacity-70" />
                        <span className="relative h-1.5 w-1.5 rounded-full bg-purple-400" />
                    </span>
                    <span
                        className="text-[10px] uppercase tracking-[0.2em] text-purple-300/90"
                        style={{
                            fontFamily:
                                "var(--font-mono, ui-monospace, monospace)",
                        }}
                    >
                        Thinking
                    </span>
                </span>
            </div>

            <div className="pl-[34px]">
                <div className="inline-flex items-center gap-2.5 h-8 px-3 rounded-lg bg-white/[0.025] border border-border/50">
                    <Current className="h-3.5 w-3.5 text-purple-300 animate-pulse" />
                    <span
                        key={stage}
                        className="text-[12px] text-foreground/80 animate-fade-in-up"
                        style={{
                            fontFamily:
                                "var(--font-mono, ui-monospace, monospace)",
                        }}
                    >
                        {stages[stage].label}
                        <span className="inline-flex ml-0.5">
                            <span
                                className="animate-pulse"
                                style={{ animationDelay: "0ms" }}
                            >
                                .
                            </span>
                            <span
                                className="animate-pulse"
                                style={{ animationDelay: "200ms" }}
                            >
                                .
                            </span>
                            <span
                                className="animate-pulse"
                                style={{ animationDelay: "400ms" }}
                            >
                                .
                            </span>
                        </span>
                    </span>
                </div>
            </div>
        </article>
    )
}

/* ----------------------------------------------------------------------------
   Main component
---------------------------------------------------------------------------- */

const Message = ({
    messages,
    typing,
}: {
    messages: Messages[]
    typing: boolean
}) => {
    return (
        <div className="flex-1 overflow-y-auto">
            <div className="max-w-3xl mx-auto px-4 md:px-6 py-8 space-y-8">
                {messages.map((m, i) =>
                    m.role === "user" ? (
                        <UserMessage key={i} content={m.content} />
                    ) : (
                        <AssistantMessage key={i} content={m.content} />
                    )
                )}
                {typing && <ThinkingState />}
            </div>
        </div>
    )
}

export default Message
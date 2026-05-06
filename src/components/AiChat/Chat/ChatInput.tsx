"use client"

import * as React from "react"
import {
    Paperclip,
    StopCircle,
    Sparkles,
    Search,
    BrainCircuit,
    Code2,
    AtSign,
    X,
    FileText,
    Globe,
    Image as ImageIcon,
    ChevronDown,
    CornerDownLeft,
    Command as CommandIcon,
} from "lucide-react"
import { ChatInput as ChatInputType } from "@/lib/types"

/* ----------------------------------------------------------------------------
   Modes — the assistant can be asked to behave differently
---------------------------------------------------------------------------- */

type Mode = "ask" | "search" | "think" | "code"

const MODES: {
    id: Mode
    label: string
    icon: React.ComponentType<{ className?: string }>
    hint: string
}[] = [
        { id: "ask", label: "Ask", icon: Sparkles, hint: "Direct answer" },
        { id: "search", label: "Search", icon: Search, hint: "Search sources first" },
        { id: "think", label: "Think", icon: BrainCircuit, hint: "Deeper reasoning" },
        { id: "code", label: "Code", icon: Code2, hint: "Code-focused" },
    ]

/* ----------------------------------------------------------------------------
   Attachment menu options
---------------------------------------------------------------------------- */

const ATTACH_OPTIONS = [
    { id: "file", label: "From computer", desc: "PDF, DOCX, TXT, MD up to 25MB", icon: FileText },
    { id: "url", label: "From URL", desc: "Fetch a web page", icon: Globe },
    { id: "image", label: "Image", desc: "PNG, JPG, WEBP up to 10MB", icon: ImageIcon },
    { id: "mention", label: "Mention a doc", desc: "Search the knowledge base", icon: AtSign },
] as const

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
                fontFamily: "var(--font-mono, ui-monospace, SFMono-Regular, monospace)",
            }}
        >
            {children}
        </kbd>
    )
}

/* ----------------------------------------------------------------------------
   Attached file chip — rendered inside the composer above the textarea
---------------------------------------------------------------------------- */

type Attachment = { id: string; name: string; size: string; kind: "file" | "url" | "image" }

function AttachmentChip({
    attachment,
    onRemove,
}: {
    attachment: Attachment
    onRemove: () => void
}) {
    const Icon = attachment.kind === "url" ? Globe : attachment.kind === "image" ? ImageIcon : FileText
    return (
        <span className="group inline-flex items-center gap-2 h-7 pl-2 pr-1 rounded-md bg-white/[0.04] border border-border/60 max-w-[260px]">
            <Icon className="h-3 w-3 text-muted-foreground/70 shrink-0" />
            <span
                className="text-[11.5px] truncate"
                style={{
                    fontFamily: "var(--font-mono, ui-monospace, monospace)",
                }}
            >
                {attachment.name}
            </span>
            <span
                className="text-[10px] text-muted-foreground/50 shrink-0"
                style={{
                    fontFamily: "var(--font-mono, ui-monospace, monospace)",
                }}
            >
                {attachment.size}
            </span>
            <button
                onClick={onRemove}
                aria-label={`Remove ${attachment.name}`}
                className="ml-0.5 flex h-5 w-5 items-center justify-center rounded text-muted-foreground/60 hover:text-foreground hover:bg-white/[0.06] transition-colors shrink-0"
            >
                <X className="h-3 w-3" />
            </button>
        </span>
    )
}

/* ----------------------------------------------------------------------------
   Mode selector — segmented control inside the toolbar
---------------------------------------------------------------------------- */

function ModeSelector({
    value,
    onChange,
}: {
    value: Mode
    onChange: (m: Mode) => void
}) {
    return (
        <div className="inline-flex items-center rounded-lg border border-border/60 bg-white/[0.02] p-0.5">
            {MODES.map((m) => {
                const active = m.id === value
                const Icon = m.icon
                return (
                    <button
                        key={m.id}
                        onClick={() => onChange(m.id)}
                        title={m.hint}
                        className={`group inline-flex items-center gap-1.5 h-7 px-2.5 rounded-md transition-colors ${active
                            ? "bg-purple-500/12 text-purple-200"
                            : "text-muted-foreground/80 hover:text-foreground hover:bg-white/[0.03]"
                            }`}
                    >
                        <Icon className="h-3 w-3" />
                        <span
                            className="text-[11px] uppercase tracking-[0.15em]"
                            style={{
                                fontFamily:
                                    "var(--font-mono, ui-monospace, monospace)",
                            }}
                        >
                            {m.label}
                        </span>
                    </button>
                )
            })}
        </div>
    )
}

/* ----------------------------------------------------------------------------
   Attachment popover
---------------------------------------------------------------------------- */

function AttachmentPopover({
    onAttach,
}: {
    onAttach: (kind: Attachment["kind"]) => void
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
                onClick={() => setOpen((o) => !o)}
                aria-label="Attach"
                aria-expanded={open}
                className="inline-flex items-center gap-1 h-7 px-2 rounded-md text-muted-foreground/80 hover:text-foreground hover:bg-white/[0.04] transition-colors"
            >
                <Paperclip className="h-3.5 w-3.5" />
                <ChevronDown className="h-2.5 w-2.5 opacity-50" />
            </button>

            {open && (
                <div className="absolute bottom-full left-0 mb-2 w-[280px] rounded-xl border border-border/60 bg-background/95 backdrop-blur-xl shadow-2xl z-50 overflow-hidden">
                    <div className="px-3 py-2 border-b border-border/40">
                        <MonoLabel>Attach</MonoLabel>
                    </div>
                    <ul className="p-1">
                        {ATTACH_OPTIONS.map((opt) => {
                            const Icon = opt.icon
                            return (
                                <li key={opt.id}>
                                    <button
                                        onClick={() => {
                                            // For demo: only "file"/"url"/"image" map to Attachment kind
                                            if (
                                                opt.id === "file" ||
                                                opt.id === "url" ||
                                                opt.id === "image"
                                            ) {
                                                onAttach(opt.id as Attachment["kind"])
                                            }
                                            setOpen(false)
                                        }}
                                        className="w-full flex items-start gap-3 p-2 rounded-lg text-left hover:bg-white/[0.025] transition-colors"
                                    >
                                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white/[0.04] border border-border/50">
                                            <Icon className="h-3.5 w-3.5 text-muted-foreground" />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="text-[12.5px] font-medium tracking-tight">
                                                {opt.label}
                                            </p>
                                            <p
                                                className="text-[10.5px] text-muted-foreground/70 mt-0.5"
                                                style={{
                                                    fontFamily:
                                                        "var(--font-mono, ui-monospace, monospace)",
                                                }}
                                            >
                                                {opt.desc}
                                            </p>
                                        </div>
                                    </button>
                                </li>
                            )
                        })}
                    </ul>
                </div>
            )}
        </div>
    )
}

/* ----------------------------------------------------------------------------
   Send button — context-aware
---------------------------------------------------------------------------- */

function SendButton({
    canSend,
    streaming,
    onSend,
    onStop,
}: {
    canSend: boolean
    streaming: boolean
    onSend: () => void
    onStop?: () => void
}) {
    if (streaming) {
        return (
            <button
                onClick={onStop}
                aria-label="Stop generating"
                className="group flex items-center gap-1.5 h-9 pl-2.5 pr-3 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-200 hover:bg-amber-500/25 transition-colors"
            >
                <StopCircle className="h-3.5 w-3.5" />
                <span
                    className="text-[11px] uppercase tracking-[0.15em]"
                    style={{
                        fontFamily: "var(--font-mono, ui-monospace, monospace)",
                    }}
                >
                    Stop
                </span>
            </button>
        )
    }

    return (
        <button
            onClick={onSend}
            disabled={!canSend}
            aria-label="Send message"
            className={`group flex items-center gap-2 h-9 pl-3 pr-2 rounded-lg transition-all ${canSend
                ? "bg-purple-500 hover:bg-purple-400 text-white shadow-[0_0_0_1px_rgba(168,85,247,0.4),0_8px_22px_-8px_rgba(168,85,247,0.5)]"
                : "bg-white/[0.04] text-muted-foreground/40 border border-border/40 cursor-not-allowed"
                }`}
        >
            <span
                className="text-[11px] uppercase tracking-[0.15em] hidden sm:inline"
                style={{
                    fontFamily: "var(--font-mono, ui-monospace, monospace)",
                }}
            >
                Send
            </span>
            <span
                className={`flex items-center justify-center h-5 w-5 rounded-md transition-colors ${canSend
                    ? "bg-white/15 group-hover:bg-white/25"
                    : "bg-white/[0.04]"
                    }`}
            >
                <CornerDownLeft className="h-3 w-3" strokeWidth={2.5} />
            </span>
        </button>
    )
}

/* ----------------------------------------------------------------------------
   Main composer
---------------------------------------------------------------------------- */

const ChatInput = ({ suggestions, send, input, setInput }: ChatInputType) => {
    const [mode, setMode] = React.useState<Mode>("ask")
    const [attachments, setAttachments] = React.useState<Attachment[]>([])
    const [showSuggestions, setShowSuggestions] = React.useState(true)
    const [focused, setFocused] = React.useState(false)
    const textareaRef = React.useRef<HTMLTextAreaElement>(null)

    // Auto-grow the textarea
    React.useEffect(() => {
        const el = textareaRef.current
        if (!el) return
        el.style.height = "auto"
        el.style.height = `${Math.min(el.scrollHeight, 240)}px`
    }, [input])

    const charCount = input.length
    const charLimit = 8000
    const canSend = input.trim().length > 0
    const streaming = false // wire this to your streaming state

    const handleSend = () => {
        if (!canSend) return
        send(input)
        setShowSuggestions(false)
    }

    const handleSuggestion = (s: string) => {
        send(s)
        setShowSuggestions(false)
    }

    const handleAttach = (kind: Attachment["kind"]) => {
        // Demo: insert a fake attachment
        const id = String(Date.now())
        const fake: Record<Attachment["kind"], Attachment> = {
            file: { id, kind: "file", name: "Q4-Sales-Playbook.pdf", size: "2.4 MB" },
            url: { id, kind: "url", name: "https://acme.com/policy", size: "—" },
            image: { id, kind: "image", name: "screenshot.png", size: "847 KB" },
        }
        setAttachments((a) => [...a, fake[kind]])
    }

    return (
        <div className="border-t border-border/40 bg-background/70 supports-[backdrop-filter]:bg-background/50 backdrop-blur-xl">
            <div className="max-w-3xl mx-auto px-4 md:px-6 py-4">
                {/* Suggestions row — collapses after first send */}
                {showSuggestions && suggestions.length > 0 && (
                    <div className="flex items-center gap-2 mb-3 flex-wrap">
                        <MonoLabel className="!text-[9px] mr-1">
                            Try
                        </MonoLabel>
                        {suggestions.map((s) => (
                            <button
                                key={s}
                                onClick={() => handleSuggestion(s)}
                                className="group inline-flex items-center gap-1.5 h-7 px-2.5 rounded-md border border-border/60 bg-white/[0.02] hover:border-border hover:bg-white/[0.04] transition-colors"
                            >
                                <Sparkles className="h-2.5 w-2.5 text-purple-300/70 group-hover:text-purple-300 transition-colors" />
                                <span className="text-[11.5px] text-foreground/80 group-hover:text-foreground transition-colors">
                                    {s}
                                </span>
                            </button>
                        ))}
                        <button
                            onClick={() => setShowSuggestions(false)}
                            aria-label="Hide suggestions"
                            className="ml-auto flex items-center justify-center h-6 w-6 rounded-md text-muted-foreground/50 hover:text-muted-foreground hover:bg-white/[0.04] transition-colors"
                        >
                            <X className="h-3 w-3" />
                        </button>
                    </div>
                )}

                {/* Composer surface */}
                <div className="relative">
                    {/* Animated focus ring — conic gradient that rotates only when focused */}
                    {focused && (
                        <div
                            aria-hidden
                            className="absolute -inset-px rounded-2xl opacity-60 pointer-events-none"
                            style={{
                                background:
                                    "conic-gradient(from var(--angle, 0deg), rgba(168,85,247,0.6), rgba(168,85,247,0) 30%, rgba(168,85,247,0) 70%, rgba(168,85,247,0.6))",
                                animation: "spin-border 4s linear infinite",
                                filter: "blur(2px)",
                            }}
                        />
                    )}

                    <div
                        className={`relative rounded-2xl bg-surface/60 transition-colors ${focused
                            ? "border border-purple-500/40"
                            : "border border-border/60 hover:border-border"
                            }`}
                    >
                        {/* Attachments row */}
                        {attachments.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 px-3 pt-3">
                                {attachments.map((a) => (
                                    <AttachmentChip
                                        key={a.id}
                                        attachment={a}
                                        onRemove={() =>
                                            setAttachments((arr) =>
                                                arr.filter((x) => x.id !== a.id)
                                            )
                                        }
                                    />
                                ))}
                            </div>
                        )}

                        {/* Textarea */}
                        <textarea
                            ref={textareaRef}
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onFocus={() => setFocused(true)}
                            onBlur={() => setFocused(false)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter" && !e.shiftKey) {
                                    e.preventDefault()
                                    handleSend()
                                }
                            }}
                            placeholder="Ask, search, or paste a doc to discuss…"
                            rows={1}
                            className="w-full resize-none bg-transparent border-0 outline-none px-4 pt-3.5 pb-2 text-[14.5px] leading-relaxed placeholder:text-muted-foreground/50 max-h-[240px] overflow-y-auto"
                            style={{ fontFamily: "inherit" }}
                        />

                        {/* Toolbar */}
                        <div className="flex items-center justify-between gap-2 px-2 pb-2 pt-1">
                            <div className="flex items-center gap-1 min-w-0">
                                <AttachmentPopover onAttach={handleAttach} />
                                <span className="h-4 w-px bg-border/40 mx-0.5" />
                                <ModeSelector value={mode} onChange={setMode} />
                            </div>

                            <div className="flex items-center gap-2.5 shrink-0">
                                {/* Char count */}
                                <span
                                    className={`text-[10px] tabular-nums hidden sm:inline ${charCount > charLimit * 0.9
                                        ? "text-amber-400"
                                        : "text-muted-foreground/50"
                                        }`}
                                    style={{
                                        fontFamily:
                                            "var(--font-mono, ui-monospace, monospace)",
                                    }}
                                >
                                    {charCount.toLocaleString()}
                                    <span className="text-muted-foreground/30">
                                        {" "}
                                        / {(charLimit / 1000).toFixed(0)}K
                                    </span>
                                </span>
                                <SendButton
                                    canSend={canSend}
                                    streaming={streaming}
                                    onSend={handleSend}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer hints */}
                <div className="flex items-center justify-between mt-2.5 px-1 flex-wrap gap-y-1.5">
                    <div className="flex items-center gap-3 flex-wrap">
                        <span className="flex items-center gap-1.5">
                            <Kbd>⏎</Kbd>
                            <span
                                className="text-[10px] text-muted-foreground/60"
                                style={{
                                    fontFamily:
                                        "var(--font-mono, ui-monospace, monospace)",
                                }}
                            >
                                send
                            </span>
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Kbd>⇧</Kbd>
                            <Kbd>⏎</Kbd>
                            <span
                                className="text-[10px] text-muted-foreground/60"
                                style={{
                                    fontFamily:
                                        "var(--font-mono, ui-monospace, monospace)",
                                }}
                            >
                                newline
                            </span>
                        </span>
                        <span className="hidden md:flex items-center gap-1.5">
                            <Kbd>
                                <CommandIcon className="h-2 w-2" />
                            </Kbd>
                            <Kbd>K</Kbd>
                            <span
                                className="text-[10px] text-muted-foreground/60"
                                style={{
                                    fontFamily:
                                        "var(--font-mono, ui-monospace, monospace)",
                                }}
                            >
                                commands
                            </span>
                        </span>
                    </div>

                    <span
                        className="text-[10px] text-muted-foreground/50"
                        style={{
                            fontFamily: "var(--font-mono, ui-monospace, monospace)",
                        }}
                    >
                        AI-generated · verify before relying
                    </span>
                </div>
            </div>

            {/* Keyframe for the focus ring */}
            <style>{`
        @property --angle {
          syntax: '<angle>';
          initial-value: 0deg;
          inherits: false;
        }
        @keyframes spin-border {
          to { --angle: 360deg; }
        }
      `}</style>
        </div>
    )
}

export default ChatInput
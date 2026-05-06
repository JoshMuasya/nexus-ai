"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
    Bot,
    Building2,
    CreditCard,
    Shield,
    Sparkles,
    ArrowUpRight,
    Check,
    Command,
    Search,
    Globe2,
    Database,
    KeyRound,
    Activity,
    ShieldCheck,
    Lock,
    AlertCircle,
    TrendingUp,
    Users,
} from "lucide-react"
import { Button } from "../ui/button"
import { Switch } from "../ui/switch"
import { Textarea } from "../ui/textarea"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../ui/select"
import { Label } from "../ui/label"
import { Input } from "../ui/input"
import { SectionKey, SectionMeta } from "@/lib/types"

/* ----------------------------------------------------------------------------
   Section registry
---------------------------------------------------------------------------- */



const SECTIONS: SectionMeta[] = [
    {
        key: "org",
        label: "Organization",
        icon: Building2,
        eyebrow: "01 — Workspace",
        title: "Organization",
        description:
            "Identity, locale, and the public face of your workspace. Visible to every member.",
    },
    {
        key: "ai",
        label: "AI Configuration",
        icon: Bot,
        eyebrow: "02 — Intelligence",
        title: "AI configuration",
        description:
            "Default model, system behavior, and runtime preferences applied to every new assistant.",
    },
    {
        key: "security",
        label: "Security",
        icon: Shield,
        eyebrow: "03 — Compliance",
        title: "Security & privacy",
        description:
            "Authentication, residency, and audit posture. Aligned with SOC 2 Type II, ISO 27001, and GDPR.",
    },
    {
        key: "billing",
        label: "Billing",
        icon: CreditCard,
        eyebrow: "04 — Subscription",
        title: "Billing",
        description:
            "Plan, usage, and invoicing. Manage seats, payment methods, and procurement contacts.",
    },
]

/* ----------------------------------------------------------------------------
   Shared atoms
---------------------------------------------------------------------------- */

function HairlineLabel({ children }: { children: React.ReactNode }) {
    return (
        <span
            className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70"
            style={{ fontFamily: "var(--font-mono, ui-monospace, SFMono-Regular, monospace)" }}
        >
            {children}
        </span>
    )
}

function FieldRow({
    label,
    hint,
    children,
}: {
    label: string
    hint?: string
    children: React.ReactNode
}) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-2 md:gap-10 py-5 border-b border-border/40 last:border-b-0">
            <div className="space-y-1">
                <Label className="text-sm font-medium leading-tight">{label}</Label>
                {hint && (
                    <p className="text-xs text-muted-foreground leading-relaxed max-w-[200px]">
                        {hint}
                    </p>
                )}
            </div>
            <div className="min-w-0">{children}</div>
        </div>
    )
}

function ToggleRow({
    title,
    description,
    defaultChecked = false,
    badge,
}: {
    title: string
    description: string
    defaultChecked?: boolean
    badge?: { label: string; tone: "ok" | "warn" | "info" }
}) {
    const toneMap = {
        ok: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
        warn: "bg-amber-500/10 text-amber-400 border-amber-500/20",
        info: "bg-purple-500/10 text-purple-300 border-purple-500/20",
    }

    return (
        <div className="group flex items-center justify-between py-4 border-b border-border/40 last:border-b-0 transition-colors hover:bg-white/[0.015] -mx-6 px-6">
            <div className="flex items-start gap-3 min-w-0">
                <div className="mt-1 flex h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground/30 transition-colors group-hover:bg-purple-400" />
                <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-sm font-medium leading-tight">{title}</p>
                        {badge && (
                            <span
                                className={`text-[9px] uppercase tracking-[0.15em] px-1.5 py-0.5 rounded-sm border ${toneMap[badge.tone]}`}
                                style={{ fontFamily: "var(--font-mono, ui-monospace, monospace)" }}
                            >
                                {badge.label}
                            </span>
                        )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed pr-6">
                        {description}
                    </p>
                </div>
            </div>
            <Switch defaultChecked={defaultChecked} className="shrink-0" />
        </div>
    )
}

function SectionHeader({ section }: { section: SectionMeta }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-3 pb-8 mb-8 border-b border-border/40"
        >
            <HairlineLabel>{section.eyebrow}</HairlineLabel>
            <div className="flex items-end justify-between gap-6 flex-wrap">
                <h2
                    className="text-3xl md:text-[2.5rem] leading-[1.05] font-normal tracking-tight"
                    style={{
                        fontFamily:
                            "'Fraunces', 'Source Serif Pro', ui-serif, Georgia, serif",
                        fontVariationSettings: "'opsz' 144, 'SOFT' 50",
                        letterSpacing: "-0.01em",
                    }}
                >
                    {section.title}
                </h2>
                <div
                    className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60"
                    style={{ fontFamily: "var(--font-mono, ui-monospace, monospace)" }}
                >
                    Last edited · 2d ago
                </div>
            </div>
            <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
                {section.description}
            </p>
        </motion.div>
    )
}

/* ----------------------------------------------------------------------------
   Section panels
---------------------------------------------------------------------------- */

function OrgPanel() {
    return (
        <div className="space-y-10">
            <div>
                <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-semibold tracking-tight">
                        Organization details
                    </h3>
                    <HairlineLabel>org_8f4c · public</HairlineLabel>
                </div>
                <p className="text-xs text-muted-foreground mb-4">
                    These fields appear in shared assistants, exported reports, and member invites.
                </p>

                <div className="rounded-xl border border-border/60 bg-surface/30 px-6 backdrop-blur-sm">
                    <FieldRow
                        label="Organization name"
                        hint="Shown in invites and the workspace switcher."
                    >
                        <Input
                            defaultValue="Acme Corporation"
                            className="bg-background/40 border-border/60 rounded-lg h-10 font-medium"
                        />
                    </FieldRow>

                    <FieldRow
                        label="Workspace URL"
                        hint="Members will use this to sign in."
                    >
                        <div className="flex items-center rounded-lg border border-border/60 bg-background/40 overflow-hidden">
                            <span
                                className="px-3 py-2.5 text-xs text-muted-foreground border-r border-border/60 bg-white/[0.02]"
                                style={{ fontFamily: "var(--font-mono, ui-monospace, monospace)" }}
                            >
                                https://
                            </span>
                            <Input
                                defaultValue="acme.nexus.ai"
                                className="border-0 bg-transparent rounded-none focus-visible:ring-0 font-medium"
                            />
                            <button className="px-3 text-muted-foreground hover:text-foreground transition-colors">
                                <ArrowUpRight className="h-4 w-4" />
                            </button>
                        </div>
                    </FieldRow>

                    <FieldRow label="Industry">
                        <Select defaultValue="tech">
                            <SelectTrigger className="bg-background/40 border-border/60 rounded-lg h-10">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="tech">Technology</SelectItem>
                                <SelectItem value="finance">Finance</SelectItem>
                                <SelectItem value="health">Healthcare</SelectItem>
                            </SelectContent>
                        </Select>
                    </FieldRow>

                    <FieldRow
                        label="Default timezone"
                        hint="Used for scheduled reports and audit log timestamps."
                    >
                        <Select defaultValue="utc">
                            <SelectTrigger className="bg-background/40 border-border/60 rounded-lg h-10">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="utc">UTC · Coordinated Universal</SelectItem>
                                <SelectItem value="pst">PST · Pacific</SelectItem>
                                <SelectItem value="cet">CET · Central European</SelectItem>
                            </SelectContent>
                        </Select>
                    </FieldRow>
                </div>
            </div>

            <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <div className="flex h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
                    <span>3 unsaved changes</span>
                </div>
                <div className="flex gap-2">
                    <Button
                        variant="ghost"
                        className="rounded-lg h-9 px-4 text-muted-foreground hover:text-foreground"
                    >
                        Discard
                    </Button>
                    <Button className="bg-purple-500 hover:bg-purple-400 text-white rounded-lg h-9 px-5 shadow-[0_0_0_1px_rgba(168,85,247,0.4),0_8px_24px_-8px_rgba(168,85,247,0.5)]">
                        Save changes
                        <kbd
                            className="ml-3 text-[10px] tracking-wider px-1.5 py-0.5 rounded bg-white/15 border border-white/20"
                            style={{ fontFamily: "var(--font-mono, monospace)" }}
                        >
                            ⌘S
                        </kbd>
                    </Button>
                </div>
            </div>
        </div>
    )
}

function AiPanel() {
    return (
        <div className="space-y-10">
            <div>
                <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-semibold tracking-tight">
                        Default model
                    </h3>
                    <HairlineLabel>247K req/mo</HairlineLabel>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {[
                        {
                            id: "claude",
                            name: "Claude Opus 4.5",
                            tag: "Premium",
                            desc: "Highest reasoning quality",
                            latency: "~2.4s",
                            active: true,
                        },
                        {
                            id: "claude-s",
                            name: "Claude Sonnet 4.5",
                            tag: "Balanced",
                            desc: "Fast for most tasks",
                            latency: "~0.8s",
                            active: false,
                        },
                        {
                            id: "gpt",
                            name: "GPT-5",
                            tag: "Alternate",
                            desc: "OpenAI fallback",
                            latency: "~1.2s",
                            active: false,
                        },
                    ].map((m) => (
                        <button
                            key={m.id}
                            className={`group relative text-left p-4 rounded-xl border transition-all ${m.active
                                ? "border-purple-500/60 bg-purple-500/[0.06]"
                                : "border-border/60 bg-surface/30 hover:border-border hover:bg-surface/60"
                                }`}
                        >
                            {m.active && (
                                <div className="absolute -top-px left-4 right-4 h-px bg-gradient-to-r from-transparent via-purple-400 to-transparent" />
                            )}
                            <div className="flex items-start justify-between mb-3">
                                <div className="flex h-7 w-7 items-center justify-center rounded-md bg-background border border-border/60">
                                    <Sparkles
                                        className={`h-3.5 w-3.5 ${m.active ? "text-purple-400" : "text-muted-foreground"
                                            }`}
                                    />
                                </div>
                                {m.active && (
                                    <Check className="h-4 w-4 text-purple-400" strokeWidth={2.5} />
                                )}
                            </div>
                            <p className="text-sm font-semibold tracking-tight">{m.name}</p>
                            <p className="text-xs text-muted-foreground mt-0.5">{m.desc}</p>
                            <div className="flex items-center justify-between mt-4 pt-3 border-t border-border/40">
                                <span
                                    className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground/70"
                                    style={{ fontFamily: "var(--font-mono, monospace)" }}
                                >
                                    {m.tag}
                                </span>
                                <span
                                    className="text-[10px] text-muted-foreground/70"
                                    style={{ fontFamily: "var(--font-mono, monospace)" }}
                                >
                                    {m.latency}
                                </span>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            <div>
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-semibold tracking-tight">System prompt</h3>
                    <HairlineLabel>178 / 4000 tokens</HairlineLabel>
                </div>
                <div className="relative rounded-xl border border-border/60 bg-surface/30 overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-2 border-b border-border/40 bg-white/[0.015]">
                        <span
                            className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70"
                            style={{ fontFamily: "var(--font-mono, monospace)" }}
                        >
                            ─ system.md
                        </span>
                        <div className="flex items-center gap-1">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                            <span className="text-[10px] text-muted-foreground">Saved</span>
                        </div>
                    </div>
                    <Textarea
                        defaultValue="You are a helpful AI assistant for Acme Corporation employees. Be concise, professional, and always cite sources from the connected knowledge base when answering policy questions."
                        className="bg-transparent border-0 rounded-none min-h-[140px] resize-none focus-visible:ring-0 leading-relaxed text-sm p-4"
                        style={{ fontFamily: "var(--font-mono, ui-monospace, monospace)" }}
                    />
                </div>
            </div>

            <div>
                <h3 className="text-sm font-semibold tracking-tight mb-2">Runtime behavior</h3>
                <div className="rounded-xl border border-border/60 bg-surface/30 px-6">
                    <ToggleRow
                        title="Stream responses"
                        description="Show tokens as they're generated for a more responsive feel."
                        defaultChecked
                    />
                    <ToggleRow
                        title="Citation mode"
                        description="Always link source documents in answers from the knowledge base."
                        defaultChecked
                        badge={{ label: "Recommended", tone: "info" }}
                    />
                    <ToggleRow
                        title="Strict mode"
                        description="Refuse to answer questions outside the connected knowledge base."
                        defaultChecked={false}
                    />
                </div>
            </div>
        </div>
    )
}

function SecurityPanel() {
    const items = [
        {
            t: "Single Sign-On (SSO)",
            d: "Require SAML or OIDC for all members. Personal credentials disabled.",
            on: true,
            badge: { label: "SAML", tone: "ok" as const },
            icon: KeyRound,
        },
        {
            t: "Two-factor authentication",
            d: "Enforce 2FA for all administrator accounts via authenticator app or hardware key.",
            on: true,
            icon: Lock,
        },
        {
            t: "Data residency · EU",
            d: "Store and process all data exclusively in our Frankfurt region.",
            on: false,
            badge: { label: "Upgrade", tone: "warn" as const },
            icon: Globe2,
        },
        {
            t: "Audit log streaming",
            d: "Stream every read, write, and admin action to your SIEM in real time.",
            on: true,
            icon: Activity,
        },
        {
            t: "Zero data retention",
            d: "Discard prompts and completions immediately after the session ends.",
            on: false,
            icon: Database,
        },
    ]

    return (
        <div className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {[
                    { label: "SOC 2 Type II", sub: "Reaffirmed Mar 2025" },
                    { label: "ISO 27001", sub: "Cert. valid through 2026" },
                    { label: "GDPR", sub: "DPA on file" },
                ].map((b) => (
                    <div
                        key={b.label}
                        className="relative p-4 rounded-xl border border-border/60 bg-surface/30 overflow-hidden group"
                    >
                        <div className="absolute top-0 right-0 h-16 w-16 bg-emerald-500/[0.04] blur-2xl rounded-full" />
                        <div className="relative flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold tracking-tight">{b.label}</p>
                                <p
                                    className="text-[10px] text-muted-foreground/70 mt-0.5"
                                    style={{ fontFamily: "var(--font-mono, monospace)" }}
                                >
                                    {b.sub}
                                </p>
                            </div>
                            <ShieldCheck className="h-5 w-5 text-emerald-400/80" />
                        </div>
                    </div>
                ))}
            </div>

            <div>
                <h3 className="text-sm font-semibold tracking-tight mb-3">Access controls</h3>
                <div className="rounded-xl border border-border/60 bg-surface/30 divide-y divide-border/40">
                    {items.map((s) => {
                        const Icon = s.icon
                        return (
                            <div
                                key={s.t}
                                className="flex items-center justify-between gap-6 px-5 py-4 transition-colors hover:bg-white/[0.015]"
                            >
                                <div className="flex items-start gap-4 min-w-0">
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-background/60 border border-border/60">
                                        <Icon className="h-4 w-4 text-muted-foreground" />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-center gap-2 flex-wrap">
                                            <p className="text-sm font-medium leading-tight">{s.t}</p>
                                            {s.badge && (
                                                <span
                                                    className={`text-[9px] uppercase tracking-[0.15em] px-1.5 py-0.5 rounded-sm border ${s.badge.tone === "ok"
                                                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                                                        : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                                                        }`}
                                                    style={{ fontFamily: "var(--font-mono, monospace)" }}
                                                >
                                                    {s.badge.label}
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-xs text-muted-foreground mt-1 leading-relaxed pr-6">
                                            {s.d}
                                        </p>
                                    </div>
                                </div>
                                <Switch defaultChecked={s.on} className="shrink-0" />
                            </div>
                        )
                    })}
                </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-xl border border-amber-500/20 bg-amber-500/[0.04]">
                <AlertCircle className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                    <p className="text-sm font-medium text-amber-100/90">
                        Security policy changes apply within 5 minutes
                    </p>
                    <p className="text-xs text-amber-100/60 mt-0.5">
                        Active sessions may be terminated. Members will be notified by email.
                    </p>
                </div>
            </div>
        </div>
    )
}

function BillingPanel() {
    return (
        <div className="space-y-10">
            <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-gradient-to-br from-surface/60 via-surface/40 to-purple-950/20">
                {/* Decorative grid */}
                <div
                    className="absolute inset-0 opacity-[0.04] pointer-events-none"
                    style={{
                        backgroundImage:
                            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
                        backgroundSize: "32px 32px",
                    }}
                />
                <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-purple-500/20 blur-3xl pointer-events-none" />

                <div className="relative p-8">
                    <div className="flex items-start justify-between gap-6 flex-wrap">
                        <div className="space-y-4">
                            <div className="flex items-center gap-2">
                                <span
                                    className="text-[10px] uppercase tracking-[0.2em] px-2 py-1 rounded-sm bg-amber-500/10 text-amber-300 border border-amber-500/20 inline-flex items-center gap-1.5"
                                    style={{ fontFamily: "var(--font-mono, monospace)" }}
                                >
                                    <Sparkles className="h-2.5 w-2.5" />
                                    Enterprise
                                </span>
                                <HairlineLabel>Renews Aug 14, 2026</HairlineLabel>
                            </div>
                            <div>
                                <div className="flex items-baseline gap-2">
                                    <span
                                        className="text-5xl md:text-6xl font-normal tracking-tight"
                                        style={{
                                            fontFamily:
                                                "'Fraunces', 'Source Serif Pro', ui-serif, Georgia, serif",
                                            fontVariationSettings: "'opsz' 144",
                                            letterSpacing: "-0.03em",
                                        }}
                                    >
                                        $3,840
                                    </span>
                                    <span className="text-sm text-muted-foreground">/ month</span>
                                </div>
                                <p className="text-sm text-muted-foreground mt-3 max-w-sm leading-relaxed">
                                    248 seats · unlimited assistants · priority support · dedicated success manager
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-col items-stretch gap-2 min-w-[180px]">
                            <Button className="bg-white text-black hover:bg-white/90 rounded-lg h-10 font-medium">
                                Manage subscription
                                <ArrowUpRight className="h-4 w-4 ml-1" />
                            </Button>
                            <Button
                                variant="ghost"
                                className="rounded-lg h-9 text-xs text-muted-foreground hover:text-foreground"
                            >
                                Download invoice history
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Usage strip */}
                <div className="relative grid grid-cols-3 border-t border-border/40 divide-x divide-border/40">
                    {[
                        { label: "Seats used", value: "248", of: "of 300", icon: Users, pct: 0.83 },
                        { label: "Requests", value: "1.2M", of: "of 5M", icon: TrendingUp, pct: 0.24 },
                        { label: "Storage", value: "847 GB", of: "of 2 TB", icon: Database, pct: 0.41 },
                    ].map((u) => {
                        const Icon = u.icon
                        return (
                            <div key={u.label} className="p-5 space-y-3">
                                <div className="flex items-center justify-between">
                                    <span
                                        className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70"
                                        style={{ fontFamily: "var(--font-mono, monospace)" }}
                                    >
                                        {u.label}
                                    </span>
                                    <Icon className="h-3.5 w-3.5 text-muted-foreground/60" />
                                </div>
                                <div className="flex items-baseline gap-1.5">
                                    <span
                                        className="text-2xl tracking-tight"
                                        style={{
                                            fontFamily:
                                                "'Fraunces', 'Source Serif Pro', ui-serif, Georgia, serif",
                                            fontVariationSettings: "'opsz' 144",
                                        }}
                                    >
                                        {u.value}
                                    </span>
                                    <span className="text-[11px] text-muted-foreground">{u.of}</span>
                                </div>
                                <div className="h-1 rounded-full bg-white/[0.04] overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${u.pct * 100}%` }}
                                        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                                        className="h-full bg-gradient-to-r from-purple-500 to-purple-300 rounded-full"
                                    />
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>

            <div>
                <h3 className="text-sm font-semibold tracking-tight mb-3">Recent invoices</h3>
                <div className="rounded-xl border border-border/60 bg-surface/30 overflow-hidden">
                    {[
                        { id: "INV-2026-0734", date: "Apr 14, 2026", amount: "$3,840.00", status: "Paid" },
                        { id: "INV-2026-0688", date: "Mar 14, 2026", amount: "$3,840.00", status: "Paid" },
                        { id: "INV-2026-0641", date: "Feb 14, 2026", amount: "$3,720.00", status: "Paid" },
                    ].map((inv) => (
                        <div
                            key={inv.id}
                            className="grid grid-cols-[1fr_auto_auto_auto] items-center gap-6 px-5 py-3.5 border-b border-border/40 last:border-0 hover:bg-white/[0.015] transition-colors group cursor-pointer"
                        >
                            <span
                                className="text-xs text-muted-foreground tracking-wide"
                                style={{ fontFamily: "var(--font-mono, monospace)" }}
                            >
                                {inv.id}
                            </span>
                            <span className="text-sm text-muted-foreground">{inv.date}</span>
                            <span className="text-sm font-medium tabular-nums">{inv.amount}</span>
                            <div className="flex items-center gap-3">
                                <span className="text-[10px] uppercase tracking-[0.15em] text-emerald-400">
                                    {inv.status}
                                </span>
                                <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground/40 group-hover:text-foreground transition-colors" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

/* ----------------------------------------------------------------------------
   Main component
---------------------------------------------------------------------------- */

const SettingsTabs = () => {
    const [active, setActive] = React.useState<SectionKey>("org")
    const activeMeta = SECTIONS.find((s) => s.key === active)!

    return (
        <>
            {/* Inject font once. In a real app, prefer a global @font-face. */}
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT@9..144,300..700,0..100&family=JetBrains+Mono:wght@400;500&display=swap');
                :root { --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace; }
            `}</style>

            <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-12 lg:gap-16 max-w-6xl mx-auto">
                {/* ─────────────────── SIDE NAV ─────────────────── */}
                <aside className="lg:sticky lg:top-8 lg:self-start space-y-6">
                    <div>
                        <HairlineLabel>Settings</HairlineLabel>
                        <h1
                            className="text-2xl font-normal tracking-tight mt-2"
                            style={{
                                fontFamily:
                                    "'Fraunces', 'Source Serif Pro', ui-serif, Georgia, serif",
                                fontVariationSettings: "'opsz' 144",
                                letterSpacing: "-0.01em",
                            }}
                        >
                            Acme&nbsp;Corporation
                        </h1>
                        <p className="text-xs text-muted-foreground mt-1">
                            248 members · Enterprise plan
                        </p>
                    </div>

                    {/* Search */}
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground/60" />
                        <input
                            placeholder="Search settings"
                            className="w-full h-9 pl-9 pr-12 text-sm rounded-lg bg-surface/40 border border-border/60 placeholder:text-muted-foreground/50 focus:outline-none focus:border-purple-500/50 transition-colors"
                        />
                        <kbd
                            className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] px-1.5 py-0.5 rounded bg-white/[0.04] border border-border/60 text-muted-foreground/60"
                            style={{ fontFamily: "var(--font-mono, monospace)" }}
                        >
                            ⌘K
                        </kbd>
                    </div>

                    {/* Nav */}
                    <nav className="space-y-0.5">
                        {SECTIONS.map((s) => {
                            const Icon = s.icon
                            const isActive = s.key === active
                            return (
                                <button
                                    key={s.key}
                                    onClick={() => setActive(s.key)}
                                    className={`group relative w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${isActive
                                        ? "text-foreground"
                                        : "text-muted-foreground hover:text-foreground hover:bg-white/[0.02]"
                                        }`}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="activeNavBg"
                                            className="absolute inset-0 rounded-lg bg-purple-500/[0.08] border border-purple-500/20"
                                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                                        />
                                    )}
                                    <span className="relative flex items-center gap-3 w-full">
                                        <Icon
                                            className={`h-4 w-4 transition-colors ${isActive ? "text-purple-400" : ""
                                                }`}
                                        />
                                        <span className="font-medium">{s.label}</span>
                                        {isActive && (
                                            <span
                                                className="ml-auto text-[10px] text-purple-400/70"
                                                style={{ fontFamily: "var(--font-mono, monospace)" }}
                                            >
                                                ●
                                            </span>
                                        )}
                                    </span>
                                </button>
                            )
                        })}
                    </nav>

                    {/* Footer hint */}
                    <div className="pt-6 border-t border-border/40">
                        <div className="flex items-center gap-2 text-[11px] text-muted-foreground/60">
                            <Command className="h-3 w-3" />
                            <span>Press</span>
                            <kbd
                                className="text-[10px] px-1 py-0.5 rounded bg-white/[0.04] border border-border/60"
                                style={{ fontFamily: "var(--font-mono, monospace)" }}
                            >
                                ?
                            </kbd>
                            <span>for shortcuts</span>
                        </div>
                    </div>
                </aside>

                {/* ─────────────────── CONTENT ─────────────────── */}
                <main className="min-w-0">
                    <SectionHeader section={activeMeta} />

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={active}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        >
                            {active === "org" && <OrgPanel />}
                            {active === "ai" && <AiPanel />}
                            {active === "security" && <SecurityPanel />}
                            {active === "billing" && <BillingPanel />}
                        </motion.div>
                    </AnimatePresence>
                </main>
            </div>
        </>
    )
}

export default SettingsTabs
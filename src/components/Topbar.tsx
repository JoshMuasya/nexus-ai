"use client"

import * as React from "react"
import {
    Search,
    Bell,
    Sparkles,
} from "lucide-react"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { ModeToggle } from "@/components/ModeToggle"
import { Button } from "@/components/ui/button"

/* ----------------------------------------------------------------------------
   Atoms
---------------------------------------------------------------------------- */

function Kbd({ children }: { children: React.ReactNode }) {
    return (
        <kbd
            className="hidden md:inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] leading-none rounded border border-border/60 bg-white/[0.04] text-muted-foreground/80"
            style={{ fontFamily: "var(--font-mono, ui-monospace, SFMono-Regular, monospace)" }}
        >
            {children}
        </kbd>
    )
}

function CommandTrigger() {
    return (
        <button
            type="button"
            aria-label="Open command palette"
            className="group relative flex items-center gap-2 h-8 w-[260px] lg:w-[320px] px-2.5 rounded-lg border border-border/60 bg-surface/40 hover:bg-surface/70 hover:border-border transition-colors"
        >
            <Search className="h-3.5 w-3.5 text-muted-foreground/60 shrink-0" />
            <span className="text-xs text-muted-foreground/70 flex-1 text-left truncate">
                Search or jump to
                <span className="hidden lg:inline">
                    <span className="mx-1.5 text-muted-foreground/30">·</span>
                    <span
                        className="text-muted-foreground/50"
                        style={{ fontFamily: "var(--font-mono, ui-monospace, monospace)" }}
                    >
                        try "billing"
                    </span>
                </span>
            </span>
            <div className="flex items-center gap-0.5 shrink-0">
                <Kbd>⌘</Kbd>
                <Kbd>K</Kbd>
            </div>
        </button>
    )
}

function StatusPill() {
    return (
        <div className="hidden lg:flex items-center gap-2 h-7 px-2.5 rounded-md border border-border/40 bg-surface/30">
            <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            <span
                className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground/80"
                style={{ fontFamily: "var(--font-mono, ui-monospace, monospace)" }}
            >
                All systems normal
            </span>
        </div>
    )
}

function NotificationButton() {
    const count = 3
    return (
        <Button
            variant="ghost"
            size="icon-sm"
            aria-label={`Notifications (${count} unread)`}
            className="relative h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-white/[0.04]"
        >
            <Bell className="h-4 w-4" />
            {count > 0 && (
                <span
                    className="absolute -top-0.5 -right-0.5 flex items-center justify-center min-w-[16px] h-[16px] px-1 rounded-full bg-purple-500 text-white text-[10px] font-semibold leading-none ring-2 ring-background tabular-nums"
                    style={{ fontFamily: "var(--font-mono, monospace)" }}
                >
                    {count}
                </span>
            )}
        </Button>
    )
}

function UpgradePill() {
    return (
        <button className="hidden xl:inline-flex items-center gap-1.5 h-7 px-2.5 rounded-md border border-amber-500/25 bg-amber-500/[0.06] text-amber-300/90 hover:bg-amber-500/[0.1] hover:text-amber-200 transition-colors">
            <Sparkles className="h-3 w-3" />
            <span
                className="text-[10px] uppercase tracking-[0.18em] font-medium"
                style={{ fontFamily: "var(--font-mono, monospace)" }}
            >
                Pro · 14d left
            </span>
        </button>
    )
}

/* ----------------------------------------------------------------------------
   Topbar
---------------------------------------------------------------------------- */

export function Topbar() {
    return (
        <header
            id="topbar"
            className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-3 px-3 md:px-4
                       border-b border-border/40
                       bg-background/70 supports-[backdrop-filter]:bg-background/50
                       backdrop-blur-xl backdrop-saturate-150"
        >
            {/* ─── LEFT ─── */}
            <div className="flex items-center gap-2 min-w-0">
                <SidebarTrigger className="-ml-1 h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-white/[0.04]" />
                <Separator orientation="vertical" className="h-5 bg-border/40" />
            </div>

            {/* ─── CENTER (command) ─── */}
            <div className="flex-1 flex min-w-0 px-2">
                <CommandTrigger />
            </div>

            {/* ─── RIGHT ─── */}
            <div className="flex items-center gap-1.5 shrink-0">
                <StatusPill />
                <UpgradePill />

                <Separator orientation="vertical" className="hidden md:block h-5 bg-border/40 mx-0.5" />

                <NotificationButton />
                <ModeToggle />
            </div>

            {/* Bottom hairline accent — extremely subtle, gives the bar physical presence */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-border/60 to-transparent" />
        </header>
    )
}
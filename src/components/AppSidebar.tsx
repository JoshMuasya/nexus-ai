"use client"

import * as React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { usePathname } from "next/navigation"
import {
    LayoutDashboard,
    MessageSquare,
    Bot,
    BookOpen,
    BarChart3,
    Settings,
    Sparkles,
    ChevronsUpDown,
    Users,
    Plus,
    Zap,
    Check,
} from "lucide-react"

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarRail,
    SidebarSeparator,
    useSidebar,
} from "@/components/ui/sidebar"
import { NavItem } from "@/lib/types"

/* ----------------------------------------------------------------------------
   Nav data
---------------------------------------------------------------------------- */



const mainNav: NavItem[] = [
    { title: "Dashboard", icon: LayoutDashboard, href: "/" },
    { title: "AI Chat", icon: MessageSquare, href: "/ai-chat", badge: 12 },
    { title: "Assistants", icon: Bot, href: "/assistants", badge: 3 },
    { title: "Knowledge Base", icon: BookOpen, href: "/knowledge-base" },
]

const manageNav: NavItem[] = [
    { title: "Team", icon: Users, href: "/team", badge: 248 },
    { title: "Analytics", icon: BarChart3, href: "/analytics" },
    { title: "Settings", icon: Settings, href: "/settings" },
]

/* ----------------------------------------------------------------------------
   Workspace switcher (replaces the floating logo)
---------------------------------------------------------------------------- */

function WorkspaceSwitcher() {
    const { state } = useSidebar()
    const isCollapsed = state === "collapsed"

    return (
        <div className={isCollapsed ? "px-0 py-3" : "px-2 py-3"}>
            <button
                aria-label="Switch workspace"
                className={[
                    "group relative w-full flex items-center gap-2.5 rounded-lg transition-colors",
                    isCollapsed
                        ? "h-10 w-10 mx-auto justify-center p-0"
                        : "h-12 px-2 hover:bg-white/[0.03]",
                ].join(" ")}
            >
                {/* Logo mark */}
                <div className="relative flex h-8 w-8 shrink-0 items-center justify-center">
                    <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-purple-500 to-purple-700" />
                    <div className="absolute inset-0 rounded-lg shadow-[inset_0_1px_0_0_rgba(255,255,255,0.18)]" />
                    <Sparkles className="relative h-4 w-4 text-white" strokeWidth={2.25} />
                    {/* tiny corner notch — gives the mark character */}
                    <span className="absolute -top-px -right-px h-1.5 w-1.5 rounded-full bg-emerald-400 ring-2 ring-sidebar" />
                </div>

                {!isCollapsed && (
                    <>
                        <div className="flex flex-col items-start min-w-0 leading-none gap-1">
                            <span
                                className="text-[15px] font-medium tracking-tight truncate"
                                style={{
                                    fontFamily:
                                        "'Fraunces', 'Source Serif Pro', ui-serif, Georgia, serif",
                                    fontVariationSettings: "'opsz' 144",
                                    letterSpacing: "-0.01em",
                                }}
                            >
                                Acme&nbsp;Corp
                            </span>
                            <span
                                className="text-[9px] uppercase tracking-[0.18em] text-muted-foreground/70"
                                style={{ fontFamily: "var(--font-mono, ui-monospace, monospace)" }}
                            >
                                Enterprise
                            </span>
                        </div>
                        <ChevronsUpDown className="ml-auto h-3.5 w-3.5 text-muted-foreground/50 group-hover:text-muted-foreground transition-colors shrink-0" />
                    </>
                )}
            </button>
        </div>
    )
}

/* ----------------------------------------------------------------------------
   Nav group + items
---------------------------------------------------------------------------- */

function NavGroup({ label, items }: { label: string; items: NavItem[] }) {
    const { state } = useSidebar()
    const isCollapsed = state === "collapsed"
    const pathname = usePathname()

    return (
        <SidebarGroup>
            {!isCollapsed && (
                <SidebarGroupLabel
                    className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60 px-3 mb-1"
                    style={{ fontFamily: "var(--font-mono, ui-monospace, monospace)" }}
                >
                    {label}
                </SidebarGroupLabel>
            )}

            <SidebarGroupContent>
                <SidebarMenu className="gap-0.5">
                    {items.map((item) => {
                        const isActive = pathname === item.href
                        return (
                            <SidebarMenuItem key={item.title}>
                                <div
                                    className={[
                                        "relative",
                                        isCollapsed ? "mx-auto h-9 w-9" : "w-full",
                                    ].join(" ")}
                                >
                                    {/* Active accent — left bar (expanded) */}
                                    {isActive && !isCollapsed && (
                                        <motion.span
                                            layoutId="sidebar-active-bar"
                                            className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[2px] rounded-full bg-purple-400"
                                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                                        />
                                    )}

                                    <SidebarMenuButton
                                        asChild
                                        isActive={isActive}
                                        tooltip={item.title}
                                        className={[
                                            "!bg-transparent hover:!bg-transparent focus:!bg-transparent active:!bg-transparent",
                                            "data-[active=true]:!bg-transparent !border-0 !shadow-none",
                                            isCollapsed
                                                ? "!h-9 !w-9 !p-0 !justify-center !gap-0"
                                                : "!h-9 !px-3",
                                        ].join(" ")}
                                    >
                                        <Link
                                            href={item.href}
                                            className={[
                                                "group/nav relative z-10 flex items-center rounded-lg transition-colors",
                                                isCollapsed
                                                    ? "h-9 w-9 justify-center"
                                                    : "h-9 w-full gap-3 px-3",
                                                isActive
                                                    ? "text-foreground bg-white/[0.04]"
                                                    : "text-muted-foreground hover:text-foreground hover:bg-white/[0.025]",
                                            ].join(" ")}
                                        >
                                            <item.icon
                                                className={[
                                                    "!h-[18px] !w-[18px] shrink-0 transition-colors",
                                                    isActive ? "text-purple-400" : "",
                                                ].join(" ")}
                                                strokeWidth={isActive ? 2.25 : 1.75}
                                            />

                                            {!isCollapsed && (
                                                <>
                                                    <span
                                                        className={[
                                                            "text-[13.5px] flex-1 truncate transition-colors",
                                                            isActive ? "font-medium" : "",
                                                        ].join(" ")}
                                                    >
                                                        {item.title}
                                                    </span>

                                                    {item.badge !== undefined && (
                                                        <span
                                                            className={[
                                                                "text-[10px] px-1.5 py-0.5 rounded-md tabular-nums leading-none transition-colors",
                                                                isActive
                                                                    ? "bg-purple-500/15 text-purple-300"
                                                                    : "bg-white/[0.04] text-muted-foreground/70 group-hover/nav:bg-white/[0.06] group-hover/nav:text-muted-foreground",
                                                            ].join(" ")}
                                                            style={{
                                                                fontFamily:
                                                                    "var(--font-mono, ui-monospace, monospace)",
                                                            }}
                                                        >
                                                            {item.badge}
                                                        </span>
                                                    )}
                                                </>
                                            )}

                                            {/* Collapsed active dot */}
                                            {isActive && isCollapsed && (
                                                <span className="absolute right-0.5 top-0.5 h-1 w-1 rounded-full bg-purple-400" />
                                            )}
                                        </Link>
                                    </SidebarMenuButton>
                                </div>
                            </SidebarMenuItem>
                        )
                    })}
                </SidebarMenu>
            </SidebarGroupContent>
        </SidebarGroup>
    )
}

/* ----------------------------------------------------------------------------
   Usage meter — gives the sidebar a sense of "live" data
---------------------------------------------------------------------------- */

function UsageMeter() {
    const { state } = useSidebar()
    const isCollapsed = state === "collapsed"

    const used = 247_000
    const limit = 1_000_000
    const pct = (used / limit) * 100

    if (isCollapsed) return null

    return (
        <div className="px-2 pb-2">
            <div className="rounded-xl border border-border/50 bg-white/[0.015] p-3 space-y-2.5">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                        <Zap className="h-3 w-3 text-amber-400" strokeWidth={2.25} />
                        <span
                            className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground/80"
                            style={{ fontFamily: "var(--font-mono, ui-monospace, monospace)" }}
                        >
                            AI credits
                        </span>
                    </div>
                    <span
                        className="text-[10px] text-muted-foreground/60 tabular-nums"
                        style={{ fontFamily: "var(--font-mono, ui-monospace, monospace)" }}
                    >
                        {Math.round(pct)}%
                    </span>
                </div>

                <div className="h-1 rounded-full bg-white/[0.04] overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                        className="h-full rounded-full bg-gradient-to-r from-amber-400 to-purple-400"
                    />
                </div>

                <div className="flex items-baseline justify-between">
                    <span
                        className="text-xs text-muted-foreground tabular-nums"
                        style={{ fontFamily: "var(--font-mono, ui-monospace, monospace)" }}
                    >
                        247K
                        <span className="text-muted-foreground/40"> / 1M</span>
                    </span>
                    <button className="text-[10px] uppercase tracking-[0.15em] text-purple-300 hover:text-purple-200 transition-colors">
                        Upgrade
                    </button>
                </div>
            </div>
        </div>
    )
}

/* ----------------------------------------------------------------------------
   Footer account block
---------------------------------------------------------------------------- */

function SidebarUser() {
    const { state } = useSidebar()
    const isCollapsed = state === "collapsed"

    if (isCollapsed) {
        return (
            <SidebarFooter>
                <button
                    aria-label="Account menu"
                    className="relative mx-auto flex h-9 w-9 items-center justify-center rounded-lg hover:bg-white/[0.03] transition-colors"
                >
                    <div className="relative flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-purple-500 to-purple-700 text-white text-[10px] font-semibold ring-1 ring-white/10">
                        AT
                        <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-sidebar" />
                    </div>
                </button>
            </SidebarFooter>
        )
    }

    return (
        <SidebarFooter className="p-2">
            <button className="group flex w-full items-center gap-3 rounded-xl px-2 py-2 hover:bg-white/[0.03] transition-colors">
                <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-purple-700 text-white text-[11px] font-semibold ring-1 ring-white/10">
                    AT
                    <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-sidebar" />
                </div>

                <div className="flex flex-col min-w-0 leading-tight gap-0.5 text-left">
                    <div className="flex items-center gap-1.5">
                        <span className="truncate text-sm font-medium">Alex Tanner</span>
                        <Check className="h-3 w-3 text-emerald-400 shrink-0" strokeWidth={3} />
                    </div>
                    <span
                        className="truncate text-[11px] text-muted-foreground/70"
                        style={{ fontFamily: "var(--font-mono, ui-monospace, monospace)" }}
                    >
                        alex@acme.co
                    </span>
                </div>

                <ChevronsUpDown className="ml-auto h-3.5 w-3.5 shrink-0 text-muted-foreground/50 group-hover:text-muted-foreground transition-colors" />
            </button>
        </SidebarFooter>
    )
}

/* ----------------------------------------------------------------------------
   Main
---------------------------------------------------------------------------- */

export function AppSidebar(props: React.ComponentProps<typeof Sidebar>) {
    return (
        <Sidebar collapsible="icon" {...props}>
            <WorkspaceSwitcher />
            <SidebarSeparator className="bg-border/40" />

            <SidebarContent className="px-1">
                <NavGroup label="Workspace" items={mainNav} />
                <NavGroup label="Manage" items={manageNav} />
            </SidebarContent>

            <UsageMeter />
            <SidebarSeparator className="bg-border/40" />
            <SidebarUser />
            <SidebarRail />
        </Sidebar>
    )
}
import { LucideIcon } from "lucide-react";

export type MessageRole = "ai" | "user";
export type BotRole = "hr" | "legal" | "sales" | "eng";

export type Messages = {
    role: MessageRole;
    content: string;
};

export type ChatSession = {
    id: string;
    title: string;
    messages: Messages[];
    createdAt: string;
};

export type ChatInput = {
    suggestions: string[];
    send: (text: string) => Promise<void>;
    input: string;
    setInput: (value: string) => void;
};

export type Assistant = {
    id?: string
    name: string
    role?: string
    monogram?: string // 2 letters
    accentFrom?: string // tailwind/css color
    accentTo?: string
    sources?: number
    status?: "ready" | "training" | "idle"
    desc?: string
    kb?: string
    users?: number
    icon?: string
    color?: string
}

export type FileItem = {
    name: string;
    size: string;
    icon: LucideIcon;
    status: string;
    added: string;
    color: string;
};

export type MemberRole = "Admin" | "Manager" | "Staff";

type MemberStatus = "active" | "invited";

export type Member = {
    name: string;
    email: string;
    role: string;
    dept: string;
    status: string;
    last: string;
};

export type StatItem = {
    label: string;
    value: number;
    icon: LucideIcon;
    color: string;
};

export type KPI = {
    label: string;
    value: string;
    change: string;
    up: boolean;
    icon: LucideIcon;
};

export type AssistantUsage = {
    name: string;
    requests: number;
};

export type SectionKey = "org" | "ai" | "security" | "billing"

export type SectionMeta = {
    key: SectionKey
    label: string
    icon: React.ComponentType<{ className?: string }>
    eyebrow: string
    title: string
    description: string
}

export type NavItem = {
    title: string
    icon: React.ComponentType<{ className?: string; strokeWidth?: number }>
    href: string
    badge?: string | number
}

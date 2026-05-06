import { MoreHorizontal, Search } from "lucide-react"
import { Card } from "../ui/card"
import { Input } from "../ui/input"
import { Avatar, AvatarFallback } from "../ui/avatar"
import { Badge } from "../ui/badge"
import { Button } from "../ui/button"
import { Member } from "@/lib/types"

const AllMembers = ({ roleStyles, members }: { roleStyles: Record<string, string>, members: Member[] }) => {
    return (
        <Card className="bg-surface/60 border-border/60 rounded-2xl shadow-card overflow-hidden">
            <div className="p-5 border-b border-border/60 flex items-center justify-between gap-4">
                <h3 className="font-semibold">All members</h3>
                <div className="relative w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search members…" className="pl-9 h-9 rounded-lg bg-surface/60" />
                </div>
            </div>
            <div className="divide-y divide-border/60">
                {members.map((m) => (
                    <div key={m.email} className="flex items-center gap-4 px-5 py-4 hover:bg-surface-elevated/50 transition-colors">
                        <Avatar className="h-10 w-10 ring-2 ring-primary/20">
                            <AvatarFallback className="bg-gradient-primary text-primary-foreground text-xs font-semibold">
                                {m.name.split(" ").map((n) => n[0]).join("")}
                            </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium">{m.name}</p>
                            <p className="text-xs text-muted-foreground truncate">{m.email}</p>
                        </div>
                        <span className="hidden md:block text-sm text-muted-foreground w-32">{m.dept}</span>
                        <Badge variant="outline" className={`rounded-full ${roleStyles[m.role as keyof typeof roleStyles]}`}>
                            {m.role}
                        </Badge>
                        <span className="hidden lg:block text-xs text-muted-foreground w-24 text-right">
                            {m.status === "invited" ? (
                                <span className="text-gold">Invited</span>
                            ) : (
                                m.last
                            )}
                        </span>
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg">
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </div>
                ))}
            </div>
        </Card>
    )
}

export default AllMembers
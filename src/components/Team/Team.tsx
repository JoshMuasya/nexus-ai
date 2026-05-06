import { Crown, Shield, UserPlus } from "lucide-react"
import AllMembers from "./AllMembers"
import Cards from "./Cards"
import Header from "./Header"

const stats = [
    { label: "Admins", value: 2, icon: Crown, color: "text-gold" },
    { label: "Managers", value: 8, icon: Shield, color: "text-primary-glow" },
    { label: "Staff", value: 238, icon: UserPlus, color: "text-muted-foreground" },
]

const roleStyles: Record<string, string> = {
    Admin: "bg-gold/15 text-gold border-gold/30",
    Manager: "bg-primary/15 text-primary-glow border-primary/30",
    Staff: "bg-muted text-muted-foreground border-border",
};

const members = [
    { name: "Alex Carter", email: "alex@acme.com", role: "Admin", dept: "Operations", status: "active", last: "Now" },
    { name: "Sarah Chen", email: "sarah@acme.com", role: "Manager", dept: "HR", status: "active", last: "5m ago" },
    { name: "Marcus Lee", email: "marcus@acme.com", role: "Staff", dept: "Sales", status: "active", last: "1h ago" },
    { name: "Priya Patel", email: "priya@acme.com", role: "Manager", dept: "Legal", status: "active", last: "3h ago" },
    { name: "James Wong", email: "james@acme.com", role: "Staff", dept: "Engineering", status: "active", last: "Yesterday" },
    { name: "Nora Akin", email: "nora@acme.com", role: "Staff", dept: "Marketing", status: "invited", last: "—" },
];

const Team = () => {
    return (
        <div className="p-6 md:p-8 space-y-8 max-w-[1600px] mx-auto">
            <Header
                members={members}
            />
            <Cards
                stats={stats}
            />
            <AllMembers
                roleStyles={roleStyles}
                members={members}
            />
        </div>
    )
}

export default Team
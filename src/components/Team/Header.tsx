import { UserPlus } from "lucide-react"
import { Button } from "../ui/button"
import { Member } from "@/lib/types"

const Header = ({ members }: { members: Member[] }) => {
    return (
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 animate-fade-in-up">
            <div>
                <h1 className="text-3xl md:text-4xl font-semibold text-gradient">Team</h1>
                <p className="text-muted-foreground mt-1.5">
                    {members.length} members across 6 departments · SSO enabled
                </p>
            </div>
            <Button className="bg-gradient-primary shadow-glow hover:opacity-90 rounded-xl h-11 px-5">
                <UserPlus className="h-4 w-4 mr-2" /> Invite member
            </Button>
        </div>
    )
}

export default Header
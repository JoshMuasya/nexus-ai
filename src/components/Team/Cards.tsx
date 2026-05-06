import { Card } from "@/components/ui/card"
import { StatItem } from "@/lib/types"

const Cards = ({ stats }: { stats: StatItem[] }) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {stats.map((s) => (
                <Card key={s.label} className="p-5 bg-surface/60 border-border/60 rounded-2xl shadow-card">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs uppercase tracking-wider text-muted-foreground">{s.label}</p>
                            <p className="text-2xl font-display font-semibold mt-1">{s.value}</p>
                        </div>
                        <s.icon className={`h-8 w-8 ${s.color}`} />
                    </div>
                </Card>
            ))}
        </div>
    )
}

export default Cards
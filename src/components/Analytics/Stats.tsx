import { TrendingDown, TrendingUp } from "lucide-react"

import { KPI } from "@/lib/types"
import { Card } from "../ui/card"

const Stats = ({ kpis }: { kpis: KPI[] }) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {kpis.map((k, i) => (
                <Card
                    key={k.label}
                    className="p-5 bg-surface/60 border-border/60 rounded-2xl shadow-card animate-fade-in-up"
                    style={{ animationDelay: `${i * 50}ms` }}
                >
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
                                {k.label}
                            </p>
                            <p className="text-2xl font-display font-semibold mt-2">{k.value}</p>
                            <div
                                className={`flex items-center gap-1 mt-2 text-xs ${k.up ? "text-success" : "text-gold"
                                    }`}
                            >
                                {k.up ? (
                                    <TrendingUp className="h-3 w-3" />
                                ) : (
                                    <TrendingDown className="h-3 w-3" />
                                )}
                                <span>{k.change}</span>
                            </div>
                        </div>
                        <div className="h-9 w-9 rounded-xl bg-surface-elevated border border-border/60 flex items-center justify-center">
                            <k.icon className="h-4 w-4 text-primary-glow" />
                        </div>
                    </div>
                </Card>
            ))}
        </div>
    )
}

export default Stats
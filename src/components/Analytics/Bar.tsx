'use client'

import { BarChart, Bar, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { Card } from "../ui/card"
import { Badge } from "../ui/badge"
import { AssistantUsage } from "@/lib/types"

const BarChartCard = ({ assistantUsage }: { assistantUsage: AssistantUsage[] }) => {
    return (
        <Card className="p-6 bg-surface/60 border-border/60 rounded-2xl shadow-card">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="font-semibold text-lg">Most used assistants</h3>
                    <p className="text-sm text-muted-foreground">Total requests this month</p>
                </div>
                <Badge variant="outline" className="rounded-full border-border/60">
                    6 assistants
                </Badge>
            </div>
            <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={assistantUsage}>
                        <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.3 0.06 290 / 0.3)" />
                        <XAxis dataKey="name" stroke="oklch(0.7 0.03 290)" fontSize={12} />
                        <YAxis stroke="oklch(0.7 0.03 290)" fontSize={11} />
                        <Tooltip
                            cursor={{ fill: "oklch(0.3 0.06 290 / 0.3)" }}
                            contentStyle={{
                                background: "oklch(0.21 0.06 290)",
                                border: "1px solid oklch(0.3 0.06 290)",
                                borderRadius: 12,
                            }}
                        />
                        <Bar dataKey="requests" fill="oklch(0.55 0.25 305)" radius={[8, 8, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </Card>
    )
}

export default BarChartCard
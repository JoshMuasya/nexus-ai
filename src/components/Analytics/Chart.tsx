"use client"

import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { Card } from "../ui/card"

const Chart = () => {
    const trendData = Array.from({ length: 30 }, (_, i) => ({
        day: i + 1,
        requests: Math.round(800 + Math.sin(i / 3) * 400 + i * 30 + Math.random() * 200),
        cost: Math.round(50 + Math.sin(i / 3) * 20 + i * 2 + Math.random() * 15),
    }));

    return (
        <Card className="p-6 bg-surface/60 border-border/60 rounded-2xl shadow-card">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="font-semibold text-lg">Requests & cost trend</h3>
                    <p className="text-sm text-muted-foreground">Last 30 days</p>
                </div>
                <div className="flex items-center gap-3 text-xs">
                    <span className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-primary-glow" /> Requests
                    </span>
                    <span className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-gold" /> Cost ($)
                    </span>
                </div>
            </div>
            <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={trendData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.3 0.06 290 / 0.3)" />
                        <XAxis dataKey="day" stroke="oklch(0.7 0.03 290)" fontSize={11} />
                        <YAxis stroke="oklch(0.7 0.03 290)" fontSize={11} />
                        <Tooltip
                            contentStyle={{
                                background: "oklch(0.21 0.06 290)",
                                border: "1px solid oklch(0.3 0.06 290)",
                                borderRadius: 12,
                            }}
                        />
                        <Line
                            type="monotone"
                            dataKey="requests"
                            stroke="oklch(0.6 0.25 305)"
                            strokeWidth={2.5}
                            dot={false}
                        />
                        <Line
                            type="monotone"
                            dataKey="cost"
                            stroke="oklch(0.84 0.16 88)"
                            strokeWidth={2.5}
                            dot={false}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </Card>
    )
}

export default Chart
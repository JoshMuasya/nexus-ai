import { DollarSign, TrendingUp, Users, Zap } from "lucide-react";
import Header from "./Header"
import Stats from "./Stats"
import Chart from "./Chart";
import BarChartCard from "./Bar";

const kpis = [
    { label: "Total Requests", value: "84,210", change: "+24%", up: true, icon: Zap },
    { label: "Active Users", value: "186", change: "+12%", up: true, icon: Users },
    { label: "Avg Cost / User", value: "$15.48", change: "-8%", up: false, icon: DollarSign },
    { label: "Token Efficiency", value: "94.2%", change: "+3%", up: true, icon: TrendingUp },
];

const assistantUsage = [
    { name: "HR", requests: 12400 },
    { name: "Sales", requests: 18200 },
    { name: "Legal", requests: 6800 },
    { name: "Eng", requests: 15600 },
    { name: "Support", requests: 9200 },
    { name: "General", requests: 22100 },
];

const Analytics = () => {
    return (
        <div className="p-6 md:p-8 space-y-8 max-w-[1600px] mx-auto">
            <Header />
            <Stats kpis={kpis} />
            <Chart />
            <BarChartCard assistantUsage={assistantUsage} />
        </div>
    )
}

export default Analytics
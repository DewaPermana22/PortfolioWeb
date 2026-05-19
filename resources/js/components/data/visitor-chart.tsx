import { useState, useMemo } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Button } from "@/components/ui/button";
import { Tooltip as RadixTooltip,  TooltipProvider } from "@/components/ui/tooltip";

const generateWeekly = () =>
    ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((d) => ({
        label: d,
        visitors: Math.floor(Math.random() * 400 + 80),
    }));

const generateMonthly = () =>
    [
        "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
        "Jul", "Ags", "Sep", "Okt", "Nov", "Des",
    ].map((d) => ({
        label: d,
        visitors: Math.floor(Math.random() * 1800 + 300),
    }));

const generateYearly = () =>
    ["2021", "2022", "2023", "2024", "2025"].map((d) => ({
        label: d,
        visitors: Math.floor(Math.random() * 12000 + 4000),
    }));

const DATA = {
    weekly: generateWeekly(),
    monthly: generateMonthly(),
    yearly: generateYearly(),
};

interface ChartItem {
    label: string;
    visitors: number;
}

interface DashboardData {
    weekly: ChartItem[];
    monthly: ChartItem[];
    yearly: ChartItem[];
}

export function VisitorChart() {
const [filter, setFilter] = useState<keyof DashboardData>("monthly");
const data = useMemo<ChartItem[]>(() => DATA[filter], [filter]);
const total = data.reduce((s: number, d: ChartItem) => s + d.visitors, 0);

    return (
        <TooltipProvider>
            <div className="flex flex-col h-full w-full rounded-xl border border-border bg-white dark:bg-neutral-900 p-5 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-5 shrink-0">
                    <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                            Visitor
                        </p>
                        <p className="mt-1 text-2xl font-semibold tracking-tight text-foreground tabular-nums leading-none">
                            {total.toLocaleString()}
                        </p>
                        <p className="mt-1.5 text-xs text-muted-foreground">
                            Total{" "}
                            {filter === "weekly"
                                ? "minggu ini"
                                : filter === "monthly"
                                    ? "tahun ini"
                                    : "semua tahun"}
                        </p>
                    </div>
                    <div className="flex gap-1 p-1 bg-white dark:bg-neutral-900 border rounded-lg">
                        {[
                            { key: "weekly", label: "Minggu" },
                            { key: "monthly", label: "Bulan" },
                            { key: "yearly", label: "Tahun" },
                        ].map(({ key, label }) => (
                            <Button
                                key={key}
                                variant={filter === key ? "default" : "ghost"}
                                size="sm"
                                onClick={() => setFilter(key)}
                                className={`text-xs px-3 h-7 font-medium rounded-md transition-all ${filter === key
                                        ? "bg-indigo-600 text-white shadow-sm hover:bg-indigo-700"
                                        : "text-muted-foreground hover:text-foreground bg-transparent"
                                    }`}
                            >
                                {label}
                            </Button>
                        ))}
                    </div>
                </div>
                <div className="flex-1 w-full min-h-37.5">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                            data={data}
                            margin={{ top: 4, right: 4, left: -20, bottom: 0 }}
                        >
                            <defs>
                                <linearGradient id="visitorGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor={"#4f46e5"} stopOpacity={0.18} />
                                    <stop offset="95%" stopColor={"#4f46e5"} stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid
                                strokeDasharray="3 3"
                                className="stroke-border"
                                vertical={false}
                            />
                            <XAxis
                                dataKey="label"
                                axisLine={false}
                                tickLine={false}
                                className="text-[11px] fill-muted-foreground font-sans"
                            />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                className="text-[11px] fill-muted-foreground font-sans"
                            />
                            <Tooltip
                                cursor={{
                                    className: "stroke-border",
                                    strokeWidth: 1,
                                }}
                                content={({ active, payload, label }) => {
                                    if (!active || !payload?.length) return null;
                                    return (
                                        <div className="rounded-md border border-border bg-popover p-2 px-3 text-xs text-popover-foreground shadow-md animate-in fade-in-50 duration-150">
                                            <p className="text-muted-foreground m-0">{label}</p>
                                            <p className="mt-0.5 font-semibold text-foreground">
                                                {payload[0].value.toLocaleString()} pengunjung
                                            </p>
                                        </div>
                                    );
                                }}
                            />
                            <Area
                                type="monotone"
                                dataKey="visitors"
                                stroke={"#4f46e5"}
                                strokeWidth={1.5}
                                fill="url(#visitorGrad)"
                                dot={false}
                                activeDot={{
                                    r: 4,
                                    className: "fill-background stroke-indigo-600",
                                    strokeWidth: 2,
                                }}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </TooltipProvider>
    );
}

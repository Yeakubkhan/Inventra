
import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
} from "recharts";

const data = [
    { month: "Jan", sales: 4000 },
    { month: "Feb", sales: 3000 },
    { month: "Mar", sales: 5000 },
    { month: "Apr", sales: 4780 },
    { month: "May", sales: 5890 },
    { month: "Jun", sales: 6390 },
    { month: "Jul", sales: 7490 },
    { month: "Aug", sales: 6200 },
    { month: "Sep", sales: 8000 },
    { month: "Oct", sales: 7200 },
    { month: "Nov", sales: 9000 },
    { month: "Dec", sales: 10500 },
];

export default function SalesChart() {
    return (
        <div className="w-full rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">

            {/* Header */}
            <div className="mb-6">
                <h3 className="text-base font-bold text-slate-800">
                    Sales Overview
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                    Monthly sales and purchase performance
                </p>
            </div>

            {/* Chart */}
            <div className="h-70 w-full sm:h-85">

                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                        data={data}
                        margin={{
                            top: 10,
                            right: 10,
                            left: -15,
                            bottom: 0,
                        }}
                    >

                        <defs>
                            <linearGradient id="salesColor" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.25} />
                                <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
                            </linearGradient>

                            <linearGradient id="purchaseColor" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#0D9488" stopOpacity={0.2} />
                                <stop offset="95%" stopColor="#0D9488" stopOpacity={0} />
                            </linearGradient>
                        </defs>

                        <CartesianGrid
                            strokeDasharray="3 3"
                            vertical={false}
                            stroke="#E2E8F0"
                        />

                        <XAxis
                            dataKey="month"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "#94A3B8", fontSize: 11 }}
                            dy={10}
                        />

                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "#94A3B8", fontSize: 11 }}
                        />

                        <Tooltip
                            contentStyle={{
                                borderRadius: "10px",
                                border: "1px solid #E2E8F0",
                                fontSize: "12px",
                            }}
                        />

                        <Legend
                            verticalAlign="top"
                            align="right"
                            iconType="circle"
                            iconSize={8}
                            wrapperStyle={{
                                fontSize: "12px",
                                paddingBottom: "20px",
                            }}
                        />

                        <Area
                            type="monotone"
                            dataKey="sales"
                            name="Sales"
                            stroke="#4F46E5"
                            strokeWidth={2.5}
                            fill="url(#salesColor)"
                            activeDot={{ r: 5 }}
                        />

                        <Area
                            type="monotone"
                            dataKey="purchase"
                            name="Purchase"
                            stroke="#0D9488"
                            strokeWidth={2.5}
                            fill="url(#purchaseColor)"
                            activeDot={{ r: 5 }}
                        />

                    </AreaChart>
                </ResponsiveContainer>

            </div>
        </div>
    );
}

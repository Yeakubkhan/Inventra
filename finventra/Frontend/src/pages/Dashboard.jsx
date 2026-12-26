
import StatCard from "../components/common/StatCard";
import TopStoresChart from "../components/common/TopStoresChart";
import SalesChart from "../components/common/SalesChart";
import {
    ShoppingCart,
    BadgeDollarSign,
    TrendingUp,
    LayoutArrowDown,
    CreditCardCheck,
    ClockExclamationPoint
} from "lucide-react";

export default function Dashboard() {
    return (
        <div className="space-y-5 min-w-0">

            {/* Overview Section */}
            <div className="rounded-xl border border-slate-200 bg-white px-4 py-5 sm:px-6 lg:px-8">

                <h2 className="mb-4 text-lg font-semibold text-slate-800 sm:text-xl">
                    Overview
                </h2>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

                    <StatCard
                        title="Total Products"
                        value="1,234"
                        Icon={ShoppingCart}
                        bg="bg-[#f4f6f5]"
                    />

                    <StatCard
                        title="Total Sales"
                        value="567"
                        Icon={BadgeDollarSign}
                        bg="bg-blue-100"
                    />

                    <StatCard
                        title="Total Stock"
                        value="1,115"
                        Icon={TrendingUp}
                        bg="bg-green-100"
                    />

                    <StatCard
                        title="Out of Stock"
                        value="890"
                        Icon={LayoutArrowDown}
                        bg="bg-red-100"
                    />

                </div>
            </div>


            {/* Main Dashboard Grid */}
            <div className="grid min-w-0 grid-cols-1 gap-4 pb-5 sm:grid-cols-2 xl:grid-cols-5">

                {/* Today Sales */}
                <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-4">

                    <h2 className="text-lg font-semibold text-slate-800">
                        Today Sales
                    </h2>

                    <div className="mt-5 flex flex-col gap-2">

                        <div className="flex items-center gap-3">

                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-emerald-200 bg-[#d1f2e7]">
                                <BadgeDollarSign className="text-black" size={25} />
                            </div>

                            <h3 className="text-3xl font-bold text-slate-800">
                                230
                            </h3>

                        </div>

                        <span className="text-2xl font-bold text-slate-800">
                            $ 1,234
                        </span>

                        <span className="text-sm text-slate-500">
                            Total Sales
                        </span>

                    </div>
                </div>


                {/* Cash & Due Sales */}
                <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 sm:col-span-2 xl:col-span-2">

                    <h2 className="mb-3 px-1 text-lg font-semibold text-slate-800">
                        Cash & Due Sales
                    </h2>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                        {/* Cash Sales */}
                        <div className="min-w-0 rounded-xl bg-blue-50 p-3 sm:p-4">

                            <h3 className="text-center text-base font-semibold text-slate-800">
                                Cash Sales
                            </h3>

                            <div className="mt-4 flex flex-col items-center gap-2">

                                <div className="flex items-center gap-3">

                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-200">
                                        <CreditCardCheck className="text-black" size={23} />
                                    </div>

                                    <h3 className="text-2xl font-bold text-slate-800">
                                        230
                                    </h3>

                                </div>

                                <span className="text-xl font-bold text-slate-800">
                                    $ 1,234
                                </span>

                                <span className="text-xs text-slate-500">
                                    Total Cash Sales
                                </span>

                            </div>
                        </div>


                        {/* Due Sales */}
                        <div className="min-w-0 rounded-xl bg-red-50 p-3 sm:p-4">

                            <h3 className="text-center text-base font-semibold text-slate-800">
                                Due Sales
                            </h3>

                            <div className="mt-4 flex flex-col items-center gap-2">

                                <div className="flex items-center gap-3">

                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-200">
                                        <ClockExclamationPoint className="text-black" size={23} />
                                    </div>

                                    <h3 className="text-2xl font-bold text-slate-800">
                                        230
                                    </h3>

                                </div>

                                <span className="text-xl font-bold text-slate-800">
                                    $ 1,234
                                </span>

                                <span className="text-xs text-slate-500">
                                    Total Due Sales
                                </span>

                            </div>
                        </div>

                    </div>
                </div>


                {/* Top 10 Stores By Sales */}
                <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 sm:col-span-2 xl:col-span-2 xl:row-span-2">

                    <h2 className="text-lg font-semibold text-slate-800">
                        Top 10 Stores By Sales
                    </h2>

                    <div className="mt-5 space-y-4">

                        <TopStoresChart name="Gateway Store" progress={89} />
                        <TopStoresChart name="The Rustic Fox" progress={86} />
                        <TopStoresChart name="The Light" progress={82} />
                        <TopStoresChart name="The Fan" progress={80} />
                        <TopStoresChart name="The Botol Fox" progress={77} />
                        <TopStoresChart name="The Animal" progress={72} />
                        <TopStoresChart name="The Bangladesh" progress={62} />
                        <TopStoresChart name="The Phone" progress={52} />
                        <TopStoresChart name="The Sathi" progress={42} />
                        <TopStoresChart name="The Nasir" progress={32} />

                    </div>
                </div>


                {/* Sales Chart */}
                <div className="min-w-0 sm:col-span-2 xl:col-span-3 xl:row-span-2">

                    <SalesChart />

                </div>

            </div>

        </div>
    );
}

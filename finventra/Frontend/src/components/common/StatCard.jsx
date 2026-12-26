
export default function StatCard({
    title,
    value,
    Icon,
    bg,
}) {
    return (
        <div className={`flex items-center ${bg} gap-3 rounded-xl border border-slate-300 p-6 shadow-sm transition delay-150 duration-300 ease-in-out hover:shadow-md hover:scale-105`}>

            {/* Icon */}
            <div className="flex h-14 w-14 bg-[#d1f2e7] shrink-0 items-center justify-center rounded-xl border border-slate-400">
                {Icon && <Icon className="text-black" size={25} strokeWidth={2.2} />}
            </div>

            {/* Content */}
            <div className="min-w-0">
                <h3 className="text-2xl font-bold leading-tight tracking-tight text-slate-800">
                    {value}
                </h3>

                <p className="mt-1 truncate text-sm font-medium text-slate-500">
                    {title}
                </p>
            </div>

        </div>
    );
}

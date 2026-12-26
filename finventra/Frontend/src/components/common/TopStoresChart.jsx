
export default function TopStoresChart({
    name,
    progress,
}) {
    return (
        <div className="w-full py-2">
            <div className="flex items-center gap-3">

                {/* Store Name */}
                <span className="w-24 shrink-0 truncate text-xs font-medium text-slate-600 sm:w-32">
                    {name}
                </span>

                {/* Progress Bar */}
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                    <div
                        className="h-full rounded-full bg-teal-700 transition-all duration-500"
                        style={{
                            width: `${Math.min(100, Math.max(0, progress))}%`
                        }}
                    />
                </div>

                {/* Percentage */}
                <span className="w-10 shrink-0 text-right text-xs font-semibold text-slate-600">
                    {progress}%
                </span>

            </div>
        </div>
    );
}

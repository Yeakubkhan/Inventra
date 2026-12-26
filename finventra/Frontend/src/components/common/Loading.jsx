
export default function Loading({
    text = "Loading...",
    fullScreen = false,
}) {
    return (
        <div
            className={`flex items-center justify-center gap-3 ${fullScreen ? "min-h-screen" : "py-10"
                }`}
        >
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-slate-200 border-t-[#164e63]" />

            <span className="text-sm font-medium text-slate-500">
                {text}
            </span>
        </div>
    );
}

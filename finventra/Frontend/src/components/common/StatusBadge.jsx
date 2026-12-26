
const styles = {
    active: "bg-emerald-100 text-emerald-700",
    inactive: "bg-slate-100 text-slate-600",
    pending: "bg-amber-100 text-amber-700",
    completed: "bg-blue-100 text-blue-700",
    cancelled: "bg-red-100 text-red-700",
    paid: "bg-emerald-100 text-emerald-700",
    unpaid: "bg-red-100 text-red-700",
    low: "bg-orange-100 text-orange-700",
    out: "bg-red-100 text-red-700",
};

export default function StatusBadge({
    status,
    children,
}) {
    const key = String(status || "").toLowerCase();

    return (
        <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold capitalize ${styles[key] || "bg-slate-100 text-slate-600"
                }`}
        >
            {children || status || "Unknown"}
        </span>
    );
}

//usese
{/* <StatusBadge status="pending" />
<StatusBadge status="completed" />
<StatusBadge status="cancelled" />
<StatusBadge status="paid" /> */}
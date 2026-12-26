
import { Search, X } from "lucide-react";

export default function SearchBar({
    value,
    onChange,
    placeholder = "Search...",
}) {
    return (
        <div className="flex w-full items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2.5 focus-within:border-[#164e63] sm:max-w-sm">
            <Search size={18} className="shrink-0 text-slate-400" />

            <input
                type="text"
                value={value ?? ""}
                onChange={onChange}
                placeholder={placeholder}
                className="w-full bg-transparent text-sm text-black outline-none"
            />

            {value && (
                <button
                    type="button"
                    onClick={() => onChange({ target: { value: "" } })}
                    className="text-slate-400 hover:text-slate-700"
                >
                    <X size={16} />
                </button>
            )}
        </div>
    );
}

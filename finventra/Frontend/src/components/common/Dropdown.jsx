
import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function Dropdown({
    label = "Options",
    items = [],
}) {
    const [open, setOpen] = useState(false);

    return (
        <div className="relative inline-block">
            <button
                type="button"
                onClick={() => setOpen(!open)}
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
                {label}
                <ChevronDown size={16} />
            </button>

            {open && (
                <>
                    <button
                        aria-label="Close dropdown"
                        className="fixed inset-0 z-10 cursor-default"
                        onClick={() => setOpen(false)}
                    />

                    <div className="absolute right-0 z-20 mt-2 min-w-40 rounded-lg border border-slate-200 bg-white p-1 shadow-lg">
                        {items.map((item, index) => (
                            <button
                                key={index}
                                type="button"
                                onClick={() => {
                                    item.onClick?.();
                                    setOpen(false);
                                }}
                                className="w-full rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100"
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}

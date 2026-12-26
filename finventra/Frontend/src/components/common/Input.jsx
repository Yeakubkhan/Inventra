
export default function Input({
    label,
    name,
    type = "text",
    placeholder = "",
    value,
    onChange,
    error,
    required = false,
    disabled = false,
    className = "",
}) {
    return (
        <div className="w-full space-y-1.5">
            {label && (
                <label className="block text-sm font-medium text-slate-700">
                    {label}
                    {required && <span className="ml-1 text-red-500">*</span>}
                </label>
            )}

            <input
                name={name}
                type={type}
                placeholder={placeholder}
                value={value ?? ""}
                onChange={onChange}
                required={required}
                disabled={disabled}
                className={`w-full rounded-lg border bg-white px-3 py-2.5 text-sm outline-none transition focus:border-[#164e63] focus:ring-2 focus:ring-[#164e63]/10 disabled:bg-slate-100 ${error ? "border-red-500" : "border-slate-300"
                    } ${className}`}
            />

            {error && (
                <p className="text-xs text-red-500">{error}</p>
            )}
        </div>
    );
}

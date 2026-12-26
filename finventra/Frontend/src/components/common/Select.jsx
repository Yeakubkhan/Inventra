
export default function Select({
    label,
    name,
    value,
    onChange,
    options = [],
    placeholder = "Select an option",
    error,
    required = false,
    disabled = false,
}) {
    return (
        <div className="w-full space-y-1.5">
            {label && (
                <label className="block text-sm font-medium text-slate-700">
                    {label}
                    {required && <span className="ml-1 text-red-500">*</span>}
                </label>
            )}

            <select
                name={name}
                value={value ?? ""}
                onChange={onChange}
                required={required}
                disabled={disabled}
                className={`w-full rounded-lg border bg-white px-3 py-2.5 text-sm outline-none focus:border-[#164e63] focus:ring-2 focus:ring-[#164e63]/10 ${error ? "border-red-500" : "border-slate-300"
                    }`}
            >
                <option value="">{placeholder}</option>

                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>

            {error && (
                <p className="text-xs text-red-500">{error}</p>
            )}
        </div>
    );
}

//Usese
{/* <Select
  label="Category"
  name="category"
  value={category}
  onChange={(e) => setCategory(e.target.value)}
  options={[
    { value: "electronics", label: "Electronics" },
    { value: "clothing", label: "Clothing" },
  ]}
/> */}

export default function Button({
    children,
    onClick,
    type = "button",
    variant = "primary",
    size = "md",
    disabled = false,
    className = "",
}) {
    const variants = {
        primary: "bg-blue-500 text-white hover:bg-blue-700",
        secondary: "bg-gray-500 text-white hover:bg-gray-700",
        danger: "bg-red-500 text-white hover:bg-red-700",
        success: "bg-emerald-600 text-white hover:bg-emerald-700",
        outline: "border border-slate-300 text-slate-700 hover:bg-slate-50",
    };

    const sizes = {
        mn: "px-2 py-1 text-xs",
        sm: "px-3 py-1.5 text-xs",
        md: "px-4 py-2.5 text-sm",
        lg: "px-5 py-3 text-base",
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`inline-flex items-center justify-center rounded-lg font-medium transition duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}
        >
            {children}
        </button>
    );
}


import { useEffect } from "react";
import { X } from "lucide-react";

export default function Modal({
    isOpen,
    onClose,
    title,
    children,
    size = "md",
}) {
    const sizes = {
        sm: "max-w-sm",
        md: "max-w-lg",
        lg: "max-w-2xl",
        xl: "max-w-4xl",
    };

    useEffect(() => {
        if (!isOpen) return;

        const handleEscape = (e) => {
            if (e.key === "Escape") onClose?.();
        };

        document.addEventListener("keydown", handleEscape);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleEscape);
            document.body.style.overflow = "";
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 p-3 sm:p-5"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) onClose?.();
            }}
        >
            <div
                className={`max-h-[90vh] w-full ${sizes[size]} overflow-y-auto rounded-xl bg-white shadow-xl`}
            >
                <div className="sticky top-0 flex items-center justify-between border-b bg-white px-5 py-4">
                    <h2 className="text-lg font-semibold text-slate-800">
                        {title}
                    </h2>

                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="p-5">{children}</div>
            </div>
        </div>
    );
}

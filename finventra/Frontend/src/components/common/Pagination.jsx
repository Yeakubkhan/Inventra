
export default function Pagination({
    currentPage,
    totalPages,
    onPageChange,
}) {
    if (!totalPages || totalPages <= 1) return null;

    return (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black pt-4">
            <p className="text-sm text-black">
                Page {currentPage} of {totalPages}
            </p>

            <div className="flex items-center gap-2">
                <button
                    disabled={currentPage <= 1}
                    onClick={() => onPageChange(currentPage - 1)}
                    className="rounded-lg border px-3 py-2 text-sm text-black"
                >
                    Previous
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (page) => (
                        <button
                            key={page}
                            onClick={() => onPageChange(page)}
                            className={`h-9 min-w-9 rounded-lg px-2 text-sm ${currentPage === page
                                ? "bg-[#164e63] text-black"
                                : "border text-black border-slate-200 hover:bg-slate-100"
                                }`}
                        >
                            {page}
                        </button>
                    )
                )}

                <button
                    disabled={currentPage >= totalPages}
                    onClick={() => onPageChange(currentPage + 1)}
                    className="rounded-lg border px-3 py-2 text-sm text-black"
                >
                    Next
                </button>
            </div>
        </div>
    );
}

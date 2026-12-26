
import { Plus } from "lucide-react";

export default function PageHeader({
    title,
    description,
    action,
    actionText = "Add New",
    onAction,
}) {
    return (
        <div className="mb-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
                <h1 className="text-xl font-bold text-slate-800">
                    {title}
                </h1>

                {description && (
                    <p className="mt-1 text-sm text-slate-500">
                        {description}
                    </p>
                )}
            </div>

            {action && (
                <button
                    onClick={onAction}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#164e63] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#0e3d4f]"
                >
                    <Plus size={18} />
                    {actionText}
                </button>
            )}
        </div>
    );
}

//Usese
{/* <PageHeader
  title="Inventory"
  description="Manage all your products and stock."
  action={true}
  actionText="Add Product"
  onAction={() => setModalOpen(true)}
/> */}

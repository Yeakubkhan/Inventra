
import Modal from "./Modal";
import Button from "./Button";
import { AlertTriangle } from "lucide-react";

export default function ConfirmDialog({
    isOpen,
    onClose,
    onConfirm,
    title = "Are you sure?",
    message = "Do you really want to continue?",
    confirmText = "Confirm",
    loading = false,
}) {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={title}
            size="sm"
        >
            <div className="flex flex-col items-center text-center">
                <div className="mb-4 rounded-full bg-red-100 p-3 text-red-600">
                    <AlertTriangle size={28} />
                </div>

                <p className="text-sm leading-6 text-slate-600">
                    {message}
                </p>

                <div className="mt-6 flex w-full justify-end gap-3">
                    <Button
                        variant="secondary"
                        onClick={onClose}
                        disabled={loading}
                    >
                        Cancel
                    </Button>

                    <Button
                        variant="danger"
                        onClick={onConfirm}
                        disabled={loading}
                    >
                        {loading ? "Please wait..." : confirmText}
                    </Button>
                </div>
            </div>
        </Modal>
    );
}

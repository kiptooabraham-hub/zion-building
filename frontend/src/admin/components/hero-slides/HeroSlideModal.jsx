import { FaTimes, FaImages } from "react-icons/fa";
import HeroSlideForm from "./HeroSlideForm";

export default function HeroSlideModal({
    open,
    initialData = {},
    onClose,
    onSave,
    loading = false,
}) {
    if (!open) {
        return null;
    }

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-5">
            <div className="flex max-h-[95vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
                {/* Header */}
                <div className="flex shrink-0 items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-6">
                    <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                            <FaImages />
                        </div>

                        <div className="min-w-0">
                            <h2 className="truncate text-lg font-bold text-slate-900">
                                {initialData?.id
                                    ? "Edit Hero Slide"
                                    : "Add Hero Slide"}
                            </h2>

                            <p className="text-xs text-slate-400">
                                Configure homepage slider content.
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={loading}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
                        aria-label="Close"
                    >
                        <FaTimes />
                    </button>
                </div>

                {/* Body */}
                <div className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-6">
                    <HeroSlideForm
                        initialData={initialData}
                        onSave={onSave}
                        onCancel={onClose}
                        loading={loading}
                    />
                </div>
            </div>
        </div>
    );
}
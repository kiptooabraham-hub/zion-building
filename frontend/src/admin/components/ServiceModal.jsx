import ServiceForm from "./ServiceForm";

export default function ServiceModal({
    open,
    title,
    onClose,
    onSave,
    initialData,
    loading = false,
}) {
    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/60 p-3 backdrop-blur-sm sm:p-6"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget && !loading) {
                    onClose();
                }
            }}
        >
            <div className="my-4 w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl sm:my-8">
                <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 sm:px-6">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                            Services
                        </p>

                        <h2 className="mt-1 text-xl font-bold text-slate-900">
                            {title}
                        </h2>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={loading}
                        className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
                        aria-label="Close modal"
                    >
                        ✕
                    </button>
                </div>

                <div className="p-5 sm:p-6">
                    <ServiceForm
                        initialData={initialData}
                        onSubmit={onSave}
                        onCancel={onClose}
                        loading={loading}
                    />
                </div>
            </div>
        </div>
    );
}
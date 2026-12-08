import TestimonialForm from "./TestimonialForm";

export default function TestimonialModal({
    open,
    onClose,
    onSubmit,
    initialData = {},
    loading = false,
}) {
    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">

            <div className="bg-white rounded-xl shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">

                {/* Header */}

                <div className="flex items-center justify-between px-6 py-4 border-b">

                    <h2 className="text-2xl font-bold">

                        {initialData?.id
                            ? "Edit Testimonial"
                            : "Add Testimonial"}

                    </h2>

                    <button
                        onClick={onClose}
                        className="text-2xl text-gray-500 hover:text-red-600"
                    >
                        ×
                    </button>

                </div>

                {/* Body */}

                <div className="p-6">

                    <TestimonialForm
                        initialData={initialData}
                        onSubmit={onSubmit}
                        loading={loading}
                    />

                </div>

            </div>

        </div>
    );
}
export default function DeleteModal({
    open,
    title,
    onCancel,
    onConfirm
}) {

    if (!open) return null;

    return (

        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">

            <div className="bg-white rounded-xl p-8 w-[400px]">

                <h2 className="text-2xl font-bold">
                    Delete Service
                </h2>

                <p className="mt-4">
                    Are you sure you want to delete
                    <strong> {title}</strong>?
                </p>

                <div className="flex justify-end gap-3 mt-8">

                    <button
                        onClick={onCancel}
                        className="border px-4 py-2 rounded"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={onConfirm}
                        className="bg-red-600 text-white px-4 py-2 rounded"
                    >
                        Delete
                    </button>

                </div>

            </div>

        </div>

    );

}
import ServiceForm from "./ServiceForm";

export default function ServiceModal({

    open,

    title,

    onClose,

    onSave,

    initialData,

    loading

}) {

    if (!open) return null;

    return (

        <div className="fixed inset-0 bg-black/40 flex justify-center items-center overflow-auto">

            <div className="bg-white rounded-xl p-8 w-[700px]">

                <div className="flex justify-between items-center mb-6">

                    <h2 className="text-2xl font-bold">

                        {title}

                    </h2>

                    <button

                        onClick={onClose}

                        className="text-xl"

                    >

                        ✕

                    </button>

                </div>

                <ServiceForm

                    initialData={initialData}

                    onSubmit={onSave}

                    loading={loading}

                />

            </div>

        </div>

    );

}
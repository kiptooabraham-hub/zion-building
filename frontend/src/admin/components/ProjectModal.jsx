import ProjectForm from "./ProjectForm";

export default function ProjectModal({

    open,

    title,

    onClose,

    onSave,

    initialData,

    loading

}) {

    if (!open) return null;

    return (

        <div className="fixed inset-0 bg-black/40 flex justify-center items-center overflow-auto z-50">

            <div className="bg-white rounded-xl w-[900px] p-8">

                <div className="flex justify-between items-center mb-6">

                    <h2 className="text-2xl font-bold">

                        {title}

                    </h2>

                    <button
                        onClick={onClose}
                        className="text-2xl"
                    >

                        ×

                    </button>

                </div>

                <ProjectForm

                    initialData={initialData}

                    onSubmit={onSave}

                    loading={loading}

                />

            </div>

        </div>

    );

}
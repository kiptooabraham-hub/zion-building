import { useEffect, useState } from "react";
import ImageUploader from "../projects/ImageUploader";

export default function GalleryModal({
    open,
    onClose,
    onSave,
    image = null,
}) {
    const [form, setForm] = useState({
        image: null,
        is_active: true,
    });

    useEffect(() => {
        if (image) {
            setForm({
                image: null,
                is_active: image.is_active ?? true,
            });
        } else {
            setForm({
                image: null,
                is_active: true,
            });
        }
    }, [image]);

    function submit(e) {
        e.preventDefault();

        if (!image && !form.image) {
            alert("Please select an image.");
            return;
        }

        onSave(form);
    }

    if (!open) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white w-full max-w-xl rounded-xl p-8">

                <h2 className="text-2xl font-bold mb-6">
                    {image ? "Replace Gallery Image" : "Upload Gallery Image"}
                </h2>

                <form
                    onSubmit={submit}
                    className="space-y-6"
                >

                    <ImageUploader
                        value={form.image}
                        existingImage={image?.image}
                        onChange={(file) => {
                            setForm({
                                ...form,
                                image: file,
                            });
                        }}
                    />

                    <label className="flex items-center gap-3">
                        <input
                            type="checkbox"
                            checked={form.is_active}
                            onChange={(e) => {
                                setForm({
                                    ...form,
                                    is_active: e.target.checked,
                                });
                            }}
                        />

                        <span>Active image</span>
                    </label>

                    <div className="flex justify-end gap-3">

                        <button
                            type="button"
                            onClick={onClose}
                            className="border px-5 py-2 rounded"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded"
                        >
                            {image ? "Replace Image" : "Upload Image"}
                        </button>

                    </div>

                </form>
            </div>
        </div>
    );
}
import { useEffect, useState } from "react";
import ImageUploader from "./projects/ImageUploader";

export default function ProjectModal({
    open,
    onClose,
    onSave,
    project = null,
}) {
    const [form, setForm] = useState({
        title: "",
        client_name: "",
        location: "",
        short_description: "",
        description: "",
        status: "Upcoming",
        featured: false,
        cover_image: null,
    });

    useEffect(() => {
        if (project) {
            setForm({
                ...project,
                cover_image: null,
            });
        }
    }, [project]);

    function handleChange(e) {
        const { name, value, type, checked, files } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]:
                type === "checkbox"
                    ? checked
                    : type === "file"
                    ? files[0]
                    : value,
        }));
    }

    function submit(e) {
        e.preventDefault();
        onSave(form);
    }

    if (!open) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

            <div className="bg-white rounded-xl w-full max-w-3xl p-8 overflow-y-auto max-h-[90vh]">

                <h2 className="text-2xl font-bold mb-6">
                    {project ? "Edit Project" : "New Project"}
                </h2>

                <form
                    onSubmit={submit}
                    className="space-y-5"
                >
                    <input
                        name="title"
                        placeholder="Project Title"
                        value={form.title}
                        onChange={handleChange}
                        className="border p-3 rounded w-full"
                    />

                    <input
                        name="client_name"
                        placeholder="Client Name"
                        value={form.client_name}
                        onChange={handleChange}
                        className="border p-3 rounded w-full"
                    />

                    <input
                        name="location"
                        placeholder="Location"
                        value={form.location}
                        onChange={handleChange}
                        className="border p-3 rounded w-full"
                    />

                    <textarea
                        name="short_description"
                        placeholder="Short Description"
                        value={form.short_description}
                        onChange={handleChange}
                        rows={3}
                        className="border p-3 rounded w-full"
                    />

                    <textarea
                        name="description"
                        placeholder="Full Description"
                        value={form.description}
                        onChange={handleChange}
                        rows={6}
                        className="border p-3 rounded w-full"
                    />

                    <select
                        name="status"
                        value={form.status}
                        onChange={handleChange}
                        className="border p-3 rounded w-full"
                    >
                        <option>Upcoming</option>
                        <option>Ongoing</option>
                        <option>Completed</option>
                    </select>

                    <label className="flex items-center gap-3">
                        <input
                            type="checkbox"
                            name="featured"
                            checked={form.featured}
                            onChange={handleChange}
                        />
                        Featured Project
                    </label>

                    <ImageUploader

    value={form.cover_image}

    existingImage={project?.cover_image}

    onChange={(file)=>{

        setForm({

            ...form,

            cover_image:file

        });

    }}

/>

                    <div className="flex justify-end gap-4 pt-4">

                        <button
                            type="button"
                            onClick={onClose}
                            className="px-5 py-2 border rounded"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="bg-blue-600 text-white px-6 py-2 rounded"
                        >
                            Save Project
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}
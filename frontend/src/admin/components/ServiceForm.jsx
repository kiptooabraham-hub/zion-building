import { useState, useEffect } from "react";

export default function ServiceForm({
    onSubmit,
    initialData = {},
    loading
}) {

    const [form, setForm] = useState({
        title: "",
        short_description: "",
        description: "",
        featured: false,
        is_active: true,
    });

    useEffect(() => {

        if (initialData.id) {
            setForm(initialData);
        }

    }, [initialData]);

    function handleChange(e) {

        const { name, value, type, checked } = e.target;

        setForm({
            ...form,
            [name]: type === "checkbox" ? checked : value,
        });

    }

    return (

        <form
            onSubmit={(e) => {
                e.preventDefault();
                onSubmit(form);
            }}
            className="space-y-4"
        >

            <input
                name="title"
                placeholder="Service Title"
                className="border p-3 w-full rounded"
                value={form.title}
                onChange={handleChange}
            />

            <textarea
                name="short_description"
                placeholder="Short Description"
                className="border p-3 w-full rounded"
                value={form.short_description}
                onChange={handleChange}
            />

            <textarea
                name="description"
                placeholder="Full Description"
                className="border p-3 w-full rounded"
                rows="5"
                value={form.description}
                onChange={handleChange}
            />

            <label className="flex items-center gap-2">
                <input
                    type="checkbox"
                    name="featured"
                    checked={form.featured}
                    onChange={handleChange}
                />
                Featured Service
            </label>

            <button
                className="bg-blue-700 text-white px-6 py-3 rounded"
                disabled={loading}
            >
                {loading ? "Saving..." : "Save Service"}
            </button>

        </form>

    );

}
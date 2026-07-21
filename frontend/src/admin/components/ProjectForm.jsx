import { useEffect, useState } from "react";

export default function ProjectForm({

    initialData = {},

    onSubmit,

    loading

}) {

    const [form, setForm] = useState({

        category_id: "",

        title: "",

        client_name: "",

        location: "",

        short_description: "",

        description: "",

        status: "Upcoming",

        featured: false,

        start_date: "",

        completion_date: "",

        cover_image: null,

    });

    useEffect(() => {

        if (initialData.id) {

            setForm({

                ...form,

                ...initialData,

            });

        }

    }, [initialData]);

    function handleChange(e) {

        const {

            name,

            value,

            type,

            checked,

            files,

        } = e.target;

        setForm({

            ...form,

            [name]:
                type === "checkbox"
                    ? checked
                    : type === "file"
                    ? files[0]
                    : value,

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
                placeholder="Project Title"
                className="border p-3 w-full rounded"
                value={form.title}
                onChange={handleChange}
            />

            <input
                name="client_name"
                placeholder="Client Name"
                className="border p-3 w-full rounded"
                value={form.client_name}
                onChange={handleChange}
            />

            <input
                name="location"
                placeholder="Location"
                className="border p-3 w-full rounded"
                value={form.location}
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
                rows="6"
                placeholder="Description"
                className="border p-3 w-full rounded"
                value={form.description}
                onChange={handleChange}
            />

            <select
                name="status"
                className="border p-3 w-full rounded"
                value={form.status}
                onChange={handleChange}
            >

                <option>Upcoming</option>

                <option>Ongoing</option>

                <option>Completed</option>

            </select>

            <label className="flex items-center gap-2">

                <input
                    type="checkbox"
                    name="featured"
                    checked={form.featured}
                    onChange={handleChange}
                />

                Featured Project

            </label>

            <input
                type="date"
                name="start_date"
                className="border p-3 w-full rounded"
                value={form.start_date || ""}
                onChange={handleChange}
            />

            <input
                type="date"
                name="completion_date"
                className="border p-3 w-full rounded"
                value={form.completion_date || ""}
                onChange={handleChange}
            />

            <input
                type="file"
                name="cover_image"
                accept="image/*"
                onChange={handleChange}
            />

            <button
                className="bg-blue-700 text-white px-6 py-3 rounded"
                disabled={loading}
            >

                {loading ? "Saving..." : "Save Project"}

            </button>

        </form>

    );

}
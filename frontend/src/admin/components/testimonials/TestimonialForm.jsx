import { useState, useEffect } from "react";

export default function TestimonialForm({
    initialData = {},
    onSubmit,
    loading = false,
}) {
    const [form, setForm] = useState({
        client_name: "",
        company: "",
        designation: "",
        testimonial: "",
        rating: 5,
        featured: false,
        is_active: true,
        photo: null,
    });

    useEffect(() => {
        if (initialData) {
            setForm({
                client_name: initialData.client_name || "",
                company: initialData.company || "",
                designation: initialData.designation || "",
                testimonial: initialData.testimonial || "",
                rating: initialData.rating || 5,
                featured: initialData.featured || false,
                is_active:
                    initialData.is_active !== undefined
                        ? initialData.is_active
                        : true,
                photo: null,
            });
        }
    }, [initialData]);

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

        const data = new FormData();

        Object.keys(form).forEach((key) => {
            if (form[key] !== null) {
                data.append(key, form[key]);
            }
        });

        onSubmit(data);
    }

    return (
        <form
            onSubmit={submit}
            className="space-y-5"
        >
            <div>
                <label className="block mb-1 font-medium">
                    Client Name
                </label>

                <input
                    type="text"
                    name="client_name"
                    value={form.client_name}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3"
                    required
                />
            </div>

            <div>
                <label className="block mb-1 font-medium">
                    Company
                </label>

                <input
                    type="text"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3"
                />
            </div>

            <div>
                <label className="block mb-1 font-medium">
                    Designation
                </label>

                <input
                    type="text"
                    name="designation"
                    value={form.designation}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3"
                />
            </div>

            <div>
                <label className="block mb-1 font-medium">
                    Testimonial
                </label>

                <textarea
                    rows="5"
                    name="testimonial"
                    value={form.testimonial}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3"
                    required
                />
            </div>

            <div>
                <label className="block mb-1 font-medium">
                    Rating
                </label>

                <select
                    name="rating"
                    value={form.rating}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3"
                >
                    {[1, 2, 3, 4, 5].map((r) => (
                        <option key={r} value={r}>
                            {r} Star{r > 1 ? "s" : ""}
                        </option>
                    ))}
                </select>
            </div>

            <div>
                <label className="block mb-1 font-medium">
                    Client Photo
                </label>

                <input
                    type="file"
                    name="photo"
                    onChange={handleChange}
                    className="w-full"
                    accept="image/*"
                />
            </div>

            <div className="flex gap-6">

                <label className="flex items-center gap-2">

                    <input
                        type="checkbox"
                        name="featured"
                        checked={form.featured}
                        onChange={handleChange}
                    />

                    Featured

                </label>

                <label className="flex items-center gap-2">

                    <input
                        type="checkbox"
                        name="is_active"
                        checked={form.is_active}
                        onChange={handleChange}
                    />

                    Active

                </label>

            </div>

            <button
                type="submit"
                disabled={loading}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
            >
                {loading ? "Saving..." : "Save Testimonial"}
            </button>
        </form>
    );
}
import { useEffect, useState } from "react";
import {
    FaImage,
    FaLink,
    FaStar,
    FaEye,
    FaSortNumericDown,
} from "react-icons/fa";

export default function HeroSlideForm({
    initialData = {},
    onSave,
    onCancel,
    loading = false,
}) {
    const [form, setForm] = useState({
        title: "",
        subtitle: "",
        primary_button: "",
        primary_link: "",
        secondary_button: "",
        secondary_link: "",
        display_order: 0,
        featured: false,
        is_active: true,
    });

    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        setForm({
            title: initialData?.title || "",
            subtitle: initialData?.subtitle || "",
            primary_button:
                initialData?.primary_button || "",
            primary_link:
                initialData?.primary_link || "",
            secondary_button:
                initialData?.secondary_button || "",
            secondary_link:
                initialData?.secondary_link || "",
            display_order:
                initialData?.display_order ?? 0,
            featured:
                Boolean(initialData?.featured),
            is_active:
                initialData?.is_active !== false,
        });

        setImage(null);
        setPreview(initialData?.image_url || null);
        setError("");
    }, [initialData]);

    useEffect(() => {
        if (!image) {
            return;
        }

        const objectUrl = URL.createObjectURL(image);

        setPreview(objectUrl);

        return () => {
            URL.revokeObjectURL(objectUrl);
        };
    }, [image]);

    function handleChange(event) {
        const { name, value, type, checked } =
            event.target;

        setForm((current) => ({
            ...current,
            [name]:
                type === "checkbox"
                    ? checked
                    : value,
        }));
    }

    function handleImageChange(event) {
        const file = event.target.files?.[0];

        if (!file) {
            return;
        }

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp",
        ];

        if (!allowedTypes.includes(file.type)) {
            setError(
                "Please select a JPG, PNG or WebP image."
            );
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError(
                "Image must be 5MB or smaller."
            );
            return;
        }

        setError("");
        setImage(file);
    }

    async function handleSubmit(event) {
        event.preventDefault();

        if (!form.title.trim()) {
            setError("Slide title is required.");
            return;
        }

        if (!initialData?.id && !image) {
            setError("Please select a slide image.");
            return;
        }

        const formData = new FormData();

        formData.append(
            "title",
            form.title.trim()
        );

        formData.append(
            "subtitle",
            form.subtitle.trim()
        );

        formData.append(
            "primary_button",
            form.primary_button.trim()
        );

        formData.append(
            "primary_link",
            form.primary_link.trim()
        );

        formData.append(
            "secondary_button",
            form.secondary_button.trim()
        );

        formData.append(
            "secondary_link",
            form.secondary_link.trim()
        );

        formData.append(
            "display_order",
            String(form.display_order || 0)
        );

        formData.append(
            "featured",
            form.featured ? "1" : "0"
        );

        formData.append(
            "is_active",
            form.is_active ? "1" : "0"
        );

        if (image) {
            formData.append("image", image);
        }

        await onSave(formData);
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-6"
        >
            {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                    {error}
                </div>
            )}

            {/* Image */}
            <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                    Slide Image
                </label>

                <div className="overflow-hidden rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50">
                    {preview ? (
                        <div className="relative">
                            <img
                                src={preview}
                                alt="Slide preview"
                                className="h-56 w-full object-cover"
                            />

                            <label className="absolute bottom-3 right-3 cursor-pointer rounded-xl bg-slate-950/80 px-4 py-2 text-xs font-bold text-white backdrop-blur hover:bg-slate-950">
                                Change Image
                                <input
                                    type="file"
                                    accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                                    onChange={handleImageChange}
                                    className="hidden"
                                />
                            </label>
                        </div>
                    ) : (
                        <label className="flex min-h-56 cursor-pointer flex-col items-center justify-center px-6 text-center">
                            <FaImage className="mb-3 text-3xl text-slate-300" />

                            <p className="text-sm font-bold text-slate-700">
                                Upload slide image
                            </p>

                            <p className="mt-1 text-xs text-slate-400">
                                JPG, PNG or WebP · Maximum 5MB
                            </p>

                            <input
                                type="file"
                                accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                                onChange={handleImageChange}
                                className="hidden"
                            />
                        </label>
                    )}
                </div>
            </div>

            {/* Basic content */}
            <div className="grid gap-5">
                <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700">
                        Slide Title
                    </label>

                    <input
                        type="text"
                        name="title"
                        value={form.title}
                        onChange={handleChange}
                        placeholder="Building Your Future"
                        maxLength={255}
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700">
                        Subtitle
                    </label>

                    <textarea
                        name="subtitle"
                        value={form.subtitle}
                        onChange={handleChange}
                        rows={4}
                        maxLength={1000}
                        placeholder="Professional construction services delivered with quality and reliability."
                        className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                    />
                </div>
            </div>

            {/* Primary CTA */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="mb-4">
                    <p className="text-sm font-bold text-slate-800">
                        Primary Button
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                        Main action displayed on this slide.
                    </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                        <label className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-500">
                            Button Text
                        </label>

                        <input
                            type="text"
                            name="primary_button"
                            value={form.primary_button}
                            onChange={handleChange}
                            placeholder="Request a Quote"
                            maxLength={100}
                            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-500">
                            Link
                        </label>

                        <div className="relative">
                            <FaLink className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-xs text-slate-400" />

                            <input
                                type="text"
                                name="primary_link"
                                value={form.primary_link}
                                onChange={handleChange}
                                placeholder="/quote"
                                maxLength={500}
                                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Secondary CTA */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="mb-4">
                    <p className="text-sm font-bold text-slate-800">
                        Secondary Button
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                        Optional secondary action.
                    </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                        <label className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-500">
                            Button Text
                        </label>

                        <input
                            type="text"
                            name="secondary_button"
                            value={form.secondary_button}
                            onChange={handleChange}
                            placeholder="View Our Projects"
                            maxLength={100}
                            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-500">
                            Link
                        </label>

                        <div className="relative">
                            <FaLink className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-xs text-slate-400" />

                            <input
                                type="text"
                                name="secondary_link"
                                value={form.secondary_link}
                                onChange={handleChange}
                                placeholder="/projects"
                                maxLength={500}
                                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Publishing */}
            <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                            <FaSortNumericDown />
                        </div>

                        <div className="min-w-0">
                            <label className="block text-xs font-bold uppercase tracking-wide text-slate-500">
                                Display Order
                            </label>

                            <input
                                type="number"
                                name="display_order"
                                min="0"
                                value={form.display_order}
                                onChange={handleChange}
                                className="mt-1 w-full bg-transparent text-sm font-bold text-slate-800 outline-none"
                            />
                        </div>
                    </div>
                </div>

                <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4">
                    <input
                        type="checkbox"
                        name="featured"
                        checked={form.featured}
                        onChange={handleChange}
                        className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />

                    <span>
                        <span className="flex items-center gap-2 text-sm font-bold text-slate-800">
                            <FaStar className="text-amber-500" />
                            Featured
                        </span>

                        <span className="mt-1 block text-xs text-slate-400">
                            Highlight this slide.
                        </span>
                    </span>
                </label>

                <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4">
                    <input
                        type="checkbox"
                        name="is_active"
                        checked={form.is_active}
                        onChange={handleChange}
                        className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />

                    <span>
                        <span className="flex items-center gap-2 text-sm font-bold text-slate-800">
                            <FaEye className="text-emerald-500" />
                            Active
                        </span>

                        <span className="mt-1 block text-xs text-slate-400">
                            Show on homepage.
                        </span>
                    </span>
                </label>
            </div>

            {/* Actions */}
            <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:justify-end">
                <button
                    type="button"
                    onClick={onCancel}
                    disabled={loading}
                    className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    disabled={loading}
                    className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {loading
                        ? "Saving..."
                        : initialData?.id
                            ? "Update Slide"
                            : "Create Slide"}
                </button>
            </div>
        </form>
    );
}
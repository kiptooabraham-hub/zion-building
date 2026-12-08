import { useEffect, useRef, useState } from "react";
import {
    FaImage,
    FaSave,
    FaTimes,
    FaStar,
    FaEye,
    FaInfoCircle,
    FaCheckCircle,
} from "react-icons/fa";

const EMPTY_FORM = {
    title: "",
    short_description: "",
    description: "",
    icon: "",
    featured: false,
    is_active: true,
    display_order: 0,
    image: null,
};

const ALLOWED_IMAGE_TYPES = [
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/webp",
];

const MAX_IMAGE_SIZE = 4 * 1024 * 1024;

function FieldError({ children }) {
    if (!children) return null;

    return (
        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
            <FaInfoCircle className="text-[10px]" />
            {children}
        </p>
    );
}

function SectionHeader({ title, description }) {
    return (
        <div className="mb-5">
            <h3 className="text-sm font-bold text-slate-800">
                {title}
            </h3>

            {description && (
                <p className="mt-1 text-xs leading-5 text-slate-500">
                    {description}
                </p>
            )}
        </div>
    );
}

export default function ServiceForm({
    onSubmit,
    onCancel,
    initialData = {},
    loading = false,
}) {
    const [form, setForm] = useState(EMPTY_FORM);
    const [preview, setPreview] = useState("");
    const [errors, setErrors] = useState({});

    const fileInputRef = useRef(null);
    const objectUrlRef = useRef(null);

    const isEditing = Boolean(initialData?.id);

    /*
    |--------------------------------------------------------------------------
    | Load initial data
    |--------------------------------------------------------------------------
    */
    useEffect(() => {
        if (initialData?.id) {
            setForm({
                title: initialData.title ?? "",
                short_description:
                    initialData.short_description ?? "",
                description: initialData.description ?? "",
                icon: initialData.icon ?? "",
                featured: Boolean(initialData.featured),
                is_active:
                    initialData.is_active === undefined
                        ? true
                        : Boolean(initialData.is_active),
                display_order:
                    initialData.display_order ?? 0,
                image: null,
            });

            setPreview(initialData.image ?? "");
        } else {
            setForm({
                ...EMPTY_FORM,
            });

            setPreview("");
        }

        setErrors({});

        return () => {
            if (objectUrlRef.current) {
                URL.revokeObjectURL(objectUrlRef.current);
                objectUrlRef.current = null;
            }
        };
    }, [initialData]);

    /*
    |--------------------------------------------------------------------------
    | Cleanup preview URL when component unmounts
    |--------------------------------------------------------------------------
    */
    useEffect(() => {
        return () => {
            if (objectUrlRef.current) {
                URL.revokeObjectURL(objectUrlRef.current);
            }
        };
    }, []);

    /*
    |--------------------------------------------------------------------------
    | Input changes
    |--------------------------------------------------------------------------
    */
    function handleChange(event) {
        const {
            name,
            value,
            type,
            checked,
        } = event.target;

        setForm((current) => ({
            ...current,
            [name]:
                type === "checkbox"
                    ? checked
                    : name === "display_order"
                      ? Math.max(0, Number(value) || 0)
                      : value,
        }));

        setErrors((current) => ({
            ...current,
            [name]: "",
        }));
    }

    /*
    |--------------------------------------------------------------------------
    | Image selection
    |--------------------------------------------------------------------------
    */
    function handleImageChange(event) {
        const file = event.target.files?.[0];

        if (!file) {
            return;
        }

        if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
            setErrors((current) => ({
                ...current,
                image:
                    "Please select a JPG, PNG, or WEBP image.",
            }));

            event.target.value = "";
            return;
        }

        if (file.size > MAX_IMAGE_SIZE) {
            setErrors((current) => ({
                ...current,
                image: "Image must not exceed 4MB.",
            }));

            event.target.value = "";
            return;
        }

        if (objectUrlRef.current) {
            URL.revokeObjectURL(objectUrlRef.current);
        }

        const objectUrl = URL.createObjectURL(file);

        objectUrlRef.current = objectUrl;

        setForm((current) => ({
            ...current,
            image: file,
        }));

        setPreview(objectUrl);

        setErrors((current) => ({
            ...current,
            image: "",
        }));
    }

    /*
    |--------------------------------------------------------------------------
    | Remove selected image
    |--------------------------------------------------------------------------
    */
    function removeImage() {
        if (objectUrlRef.current) {
            URL.revokeObjectURL(objectUrlRef.current);
            objectUrlRef.current = null;
        }

        setForm((current) => ({
            ...current,
            image: null,
        }));

        setPreview("");

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    }

    /*
    |--------------------------------------------------------------------------
    | Validation
    |--------------------------------------------------------------------------
    */
    function validate() {
        const nextErrors = {};

        const title = form.title.trim();
        const shortDescription =
            form.short_description.trim();
        const description = form.description.trim();

        if (!title) {
            nextErrors.title =
                "Service title is required.";
        } else if (title.length > 255) {
            nextErrors.title =
                "Service title must not exceed 255 characters.";
        }

        if (!shortDescription) {
            nextErrors.short_description =
                "Short description is required.";
        } else if (shortDescription.length > 500) {
            nextErrors.short_description =
                "Short description must not exceed 500 characters.";
        }

        if (!description) {
            nextErrors.description =
                "Full description is required.";
        }

        const order = Number(form.display_order);

        if (!Number.isInteger(order) || order < 0) {
            nextErrors.display_order =
                "Display order must be a whole number of 0 or greater.";
        }

        setErrors(nextErrors);

        return Object.keys(nextErrors).length === 0;
    }

    /*
    |--------------------------------------------------------------------------
    | Submit
    |--------------------------------------------------------------------------
    */
    function handleSubmit(event) {
        event.preventDefault();

        if (loading) {
            return;
        }

        if (!validate()) {
            return;
        }

        const data = new FormData();

        data.append(
            "title",
            form.title.trim()
        );

        data.append(
            "short_description",
            form.short_description.trim()
        );

        data.append(
            "description",
            form.description.trim()
        );

        data.append(
            "icon",
            form.icon?.trim() ?? ""
        );

        data.append(
            "featured",
            form.featured ? "1" : "0"
        );

        data.append(
            "is_active",
            form.is_active ? "1" : "0"
        );

        data.append(
            "display_order",
            String(
                Number.isInteger(Number(form.display_order))
                    ? Number(form.display_order)
                    : 0
            )
        );

        /*
        |--------------------------------------------------------------------------
        | Only send image when a new file was selected.
        |--------------------------------------------------------------------------
        */
        if (form.image instanceof File) {
            data.append("image", form.image);
        }

        onSubmit(data);
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-7"
            noValidate
        >
            {/* ============================================================
                SERVICE INFORMATION
            ============================================================ */}
            <section>
                <SectionHeader
                    title="Service Information"
                    description="Add the information customers will see on the Zion Building website."
                />

                <div className="space-y-5">
                    {/* Title */}
                    <div>
                        <label
                            htmlFor="service-title"
                            className="mb-2 block text-sm font-semibold text-slate-700"
                        >
                            Service Title
                            <span className="ml-1 text-red-500">
                                *
                            </span>
                        </label>

                        <input
                            id="service-title"
                            type="text"
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            maxLength={255}
                            placeholder="e.g. Building Construction"
                            disabled={loading}
                            autoComplete="off"
                            className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-50 disabled:cursor-not-allowed disabled:bg-slate-50 ${
                                errors.title
                                    ? "border-red-300 focus:border-red-500 focus:ring-red-50"
                                    : "border-slate-200"
                            }`}
                        />

                        <div className="mt-1.5 flex items-start justify-between gap-3">
                            <FieldError>
                                {errors.title}
                            </FieldError>

                            <span className="ml-auto shrink-0 text-[11px] text-slate-400">
                                {form.title.length}/255
                            </span>
                        </div>
                    </div>

                    {/* Short description */}
                    <div>
                        <label
                            htmlFor="service-short-description"
                            className="mb-2 block text-sm font-semibold text-slate-700"
                        >
                            Short Description
                            <span className="ml-1 text-red-500">
                                *
                            </span>
                        </label>

                        <textarea
                            id="service-short-description"
                            name="short_description"
                            value={form.short_description}
                            onChange={handleChange}
                            rows={3}
                            maxLength={500}
                            placeholder="Briefly explain what this service offers..."
                            disabled={loading}
                            className={`w-full resize-none rounded-xl border bg-white px-4 py-3 text-sm leading-6 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-50 disabled:cursor-not-allowed disabled:bg-slate-50 ${
                                errors.short_description
                                    ? "border-red-300 focus:border-red-500 focus:ring-red-50"
                                    : "border-slate-200"
                            }`}
                        />

                        <div className="mt-1.5 flex items-start justify-between gap-3">
                            <FieldError>
                                {errors.short_description}
                            </FieldError>

                            <span className="ml-auto shrink-0 text-[11px] text-slate-400">
                                {form.short_description.length}/500
                            </span>
                        </div>
                    </div>

                    {/* Full description */}
                    <div>
                        <label
                            htmlFor="service-description"
                            className="mb-2 block text-sm font-semibold text-slate-700"
                        >
                            Full Description
                            <span className="ml-1 text-red-500">
                                *
                            </span>
                        </label>

                        <textarea
                            id="service-description"
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            rows={7}
                            placeholder="Provide a detailed description of this service..."
                            disabled={loading}
                            className={`w-full resize-y rounded-xl border bg-white px-4 py-3 text-sm leading-6 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-50 disabled:cursor-not-allowed disabled:bg-slate-50 ${
                                errors.description
                                    ? "border-red-300 focus:border-red-500 focus:ring-red-50"
                                    : "border-slate-200"
                            }`}
                        />

                        <FieldError>
                            {errors.description}
                        </FieldError>
                    </div>
                </div>
            </section>

            {/* ============================================================
                SERVICE IMAGE
            ============================================================ */}
            <section className="border-t border-slate-100 pt-7">
                <SectionHeader
                    title="Service Image"
                    description="Use a clear, professional image that represents this service."
                />

                <div
                    className={`overflow-hidden rounded-2xl border border-dashed bg-slate-50 ${
                        errors.image
                            ? "border-red-300"
                            : "border-slate-300"
                    }`}
                >
                    {preview ? (
                        <div className="relative">
                            <img
                                src={preview}
                                alt={
                                    form.title
                                        ? `${form.title} preview`
                                        : "Service preview"
                                }
                                className="h-56 w-full object-cover sm:h-64"
                            />

                            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/70 via-black/30 to-transparent px-4 pb-4 pt-16">
                                <div className="flex items-center gap-2 text-xs font-semibold text-white">
                                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 backdrop-blur-sm">
                                        <FaEye />
                                    </span>

                                    <span>
                                        Image preview
                                    </span>
                                </div>

                                <button
                                    type="button"
                                    onClick={removeImage}
                                    disabled={loading}
                                    className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-bold text-red-600 shadow-sm transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    <FaTimes />
                                    Remove
                                </button>
                            </div>
                        </div>
                    ) : (
                        <button
                            type="button"
                            onClick={() =>
                                fileInputRef.current?.click()
                            }
                            disabled={loading}
                            className="flex min-h-52 w-full flex-col items-center justify-center px-5 text-center transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-xl text-blue-600">
                                <FaImage />
                            </span>

                            <span className="text-sm font-bold text-slate-700">
                                Upload service image
                            </span>

                            <span className="mt-1.5 text-xs text-slate-400">
                                JPG, PNG or WEBP • Maximum 4MB
                            </span>

                            <span className="mt-4 rounded-lg bg-white px-3 py-2 text-xs font-semibold text-blue-600 shadow-sm">
                                Choose Image
                            </span>
                        </button>
                    )}

                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/jpeg,image/jpg,image/png,image/webp"
                        onChange={handleImageChange}
                        disabled={loading}
                        className="hidden"
                    />
                </div>

                <FieldError>
                    {errors.image}
                </FieldError>
            </section>

            {/* ============================================================
                PUBLISHING SETTINGS
            ============================================================ */}
            <section className="border-t border-slate-100 pt-7">
                <SectionHeader
                    title="Publishing Settings"
                    description="Control how this service is displayed and ordered on the website."
                />

                <div className="grid gap-5 sm:grid-cols-2">
                    {/* Icon */}
                    <div>
                        <label
                            htmlFor="service-icon"
                            className="mb-2 block text-sm font-semibold text-slate-700"
                        >
                            Icon Name
                        </label>

                        <input
                            id="service-icon"
                            type="text"
                            name="icon"
                            value={form.icon}
                            onChange={handleChange}
                            maxLength={255}
                            placeholder="e.g. building"
                            disabled={loading}
                            autoComplete="off"
                            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-50 disabled:cursor-not-allowed disabled:bg-slate-50"
                        />

                        <p className="mt-1.5 text-[11px] leading-5 text-slate-400">
                            Optional. Used when the website displays
                            an icon instead of an image.
                        </p>
                    </div>

                    {/* Display order */}
                    <div>
                        <label
                            htmlFor="service-display-order"
                            className="mb-2 block text-sm font-semibold text-slate-700"
                        >
                            Display Order
                        </label>

                        <input
                            id="service-display-order"
                            type="number"
                            name="display_order"
                            min="0"
                            step="1"
                            value={form.display_order}
                            onChange={handleChange}
                            disabled={loading}
                            className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-50 disabled:cursor-not-allowed disabled:bg-slate-50 ${
                                errors.display_order
                                    ? "border-red-300"
                                    : "border-slate-200"
                            }`}
                        />

                        {errors.display_order ? (
                            <FieldError>
                                {errors.display_order}
                            </FieldError>
                        ) : (
                            <p className="mt-1.5 text-[11px] leading-5 text-slate-400">
                                Lower numbers appear first.
                            </p>
                        )}
                    </div>
                </div>

                {/* Toggles */}
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {/* Featured */}
                    <label className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-amber-200 hover:bg-amber-50/30">
                        <div className="flex min-w-0 items-center gap-3">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                                <FaStar />
                            </span>

                            <div className="min-w-0">
                                <p className="text-sm font-bold text-slate-800">
                                    Featured Service
                                </p>

                                <p className="mt-0.5 text-xs leading-5 text-slate-400">
                                    Highlight this service across
                                    the website.
                                </p>
                            </div>
                        </div>

                        <input
                            type="checkbox"
                            name="featured"
                            checked={form.featured}
                            onChange={handleChange}
                            disabled={loading}
                            className="h-5 w-5 shrink-0 cursor-pointer accent-amber-500 disabled:cursor-not-allowed"
                        />
                    </label>

                    {/* Active */}
                    <label className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-emerald-200 hover:bg-emerald-50/30">
                        <div className="flex min-w-0 items-center gap-3">
                            <span
                                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                                    form.is_active
                                        ? "bg-emerald-50 text-emerald-600"
                                        : "bg-slate-100 text-slate-400"
                                }`}
                            >
                                <FaCheckCircle />
                            </span>

                            <div className="min-w-0">
                                <p className="text-sm font-bold text-slate-800">
                                    Published
                                </p>

                                <p className="mt-0.5 text-xs leading-5 text-slate-400">
                                    {form.is_active
                                        ? "Visible to website visitors."
                                        : "Hidden from the public website."}
                                </p>
                            </div>
                        </div>

                        <input
                            type="checkbox"
                            name="is_active"
                            checked={form.is_active}
                            onChange={handleChange}
                            disabled={loading}
                            className="h-5 w-5 shrink-0 cursor-pointer accent-emerald-600 disabled:cursor-not-allowed"
                        />
                    </label>
                </div>
            </section>

            {/* ============================================================
                ACTIONS
            ============================================================ */}
            <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">
                <button
                    type="button"
                    onClick={onCancel}
                    disabled={loading}
                    className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    disabled={loading}
                    className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {loading ? (
                        <>
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                            Saving...
                        </>
                    ) : (
                        <>
                            <FaSave />
                            {isEditing
                                ? "Update Service"
                                : "Create Service"}
                        </>
                    )}
                </button>
            </div>
        </form>
    );
}
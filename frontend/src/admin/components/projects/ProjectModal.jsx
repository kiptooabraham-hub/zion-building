import { useEffect, useMemo, useState } from "react";
import {
    FaTimes,
    FaSave,
    FaUpload,
    FaImage,
    FaStar,
    FaInfoCircle,
    FaCalendarAlt,
    FaMapMarkerAlt,
    FaUser,
    FaTag,
} from "react-icons/fa";

import { getProjectCategories } from "../../services/projects";

const emptyForm = {
    category_id: "",
    title: "",
    slug: "",
    client_name: "",
    location: "",
    short_description: "",
    description: "",
    start_date: "",
    completion_date: "",
    status: "Completed",
    featured: false,
    cover_image: null,
};

function generateSlug(value) {
    return String(value || "")
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-");
}

function FieldLabel({
    children,
    required = false,
    icon: Icon,
}) {
    return (
        <label className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-600">
            {Icon && (
                <Icon className="text-[11px] text-slate-400" />
            )}

            <span>{children}</span>

            {required && (
                <span className="text-red-500">*</span>
            )}
        </label>
    );
}

function TextInput({
    name,
    value,
    onChange,
    placeholder,
    required = false,
    disabled = false,
    type = "text",
}) {
    return (
        <input
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            disabled={disabled}
            className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:bg-white focus:ring-4 focus:ring-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
        />
    );
}

function TextArea({
    name,
    value,
    onChange,
    placeholder,
    rows = 4,
    disabled = false,
}) {
    return (
        <textarea
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            rows={rows}
            disabled={disabled}
            className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:bg-white focus:ring-4 focus:ring-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
        />
    );
}

function Section({
    title,
    description,
    icon: Icon,
    children,
}) {
    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="mb-5 flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                    <Icon className="text-sm" />
                </div>

                <div>
                    <h3 className="text-sm font-bold text-slate-900">
                        {title}
                    </h3>

                    {description && (
                        <p className="mt-1 text-xs leading-5 text-slate-500">
                            {description}
                        </p>
                    )}
                </div>
            </div>

            {children}
        </section>
    );
}

function ImagePreview({
    file,
    currentImage,
    title,
}) {
    const [preview, setPreview] = useState("");

    useEffect(() => {
        if (!file) {
            setPreview("");
            return;
        }

        const url = URL.createObjectURL(file);
        setPreview(url);

        return () => URL.revokeObjectURL(url);
    }, [file]);

    const image = preview || currentImage;

    if (!image) {
        return (
            <div className="flex h-48 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 text-center">
                <FaImage className="text-2xl text-slate-300" />

                <p className="mt-3 text-sm font-semibold text-slate-500">
                    No cover image selected
                </p>

                <p className="mt-1 text-xs text-slate-400">
                    JPG, PNG or WebP
                </p>
            </div>
        );
    }

    return (
        <div className="group relative overflow-hidden rounded-2xl bg-slate-100">
            <img
                src={image}
                alt={title || "Project cover"}
                className="h-56 w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                onError={(event) => {
                    event.currentTarget.style.display =
                        "none";
                }}
            />

            {file && (
                <div className="absolute bottom-0 left-0 right-0 bg-black/60 px-4 py-3 backdrop-blur-sm">
                    <p className="truncate text-xs font-medium text-white">
                        {file.name}
                    </p>

                    <p className="mt-0.5 text-[10px] text-white/70">
                        New image selected
                    </p>
                </div>
            )}
        </div>
    );
}

export default function ProjectModal({
    project = null,
    onClose,
    onSave,
    savingFromParent = false,
}) {
    const isEditing = Boolean(project);

    const [form, setForm] = useState(emptyForm);
    const [categories, setCategories] = useState([]);
    const [loadingCategories, setLoadingCategories] =
        useState(false);
    const [categoryError, setCategoryError] = useState("");
    const [saving, setSaving] = useState(false);
    const [validationError, setValidationError] =
        useState("");

    const isSaving = saving || savingFromParent;

    useEffect(() => {
        let mounted = true;

        async function loadCategories() {
            try {
                setLoadingCategories(true);
                setCategoryError("");

                const response =
                    await getProjectCategories();

                const data =
                    response?.data?.data ??
                    response?.data ??
                    response;

                if (mounted) {
                    setCategories(
                        Array.isArray(data) ? data : []
                    );
                }
            } catch (error) {
                console.error(
                    "Failed to load project categories:",
                    error
                );

                if (mounted) {
                    setCategories([]);
                    setCategoryError(
                        error?.response?.data?.message ||
                            "Failed to load project categories."
                    );
                }
            } finally {
                if (mounted) {
                    setLoadingCategories(false);
                }
            }
        }

        loadCategories();

        return () => {
            mounted = false;
        };
    }, [project]);

    useEffect(() => {
        if (project) {
            setForm({
                category_id:
                    project.category_id ?? "",
                title: project.title ?? "",
                slug: project.slug ?? "",
                client_name:
                    project.client_name ?? "",
                location: project.location ?? "",
                short_description:
                    project.short_description ?? "",
                description:
                    project.description ?? "",
                start_date: project.start_date
                    ? String(
                          project.start_date
                      ).substring(0, 10)
                    : "",
                completion_date:
                    project.completion_date
                        ? String(
                              project.completion_date
                          ).substring(0, 10)
                        : "",
                status:
                    project.status ?? "Completed",
                featured: Boolean(project.featured),
                cover_image: null,
            });
        } else {
            setForm(emptyForm);
        }

        setValidationError("");
    }, [project]);

    const currentImage = useMemo(() => {
        if (!project) return "";

        return (
            project.cover_image ||
            project.cover_image_url ||
            project.image ||
            project.image_url ||
            ""
        );
    }, [project]);

    function handleChange(event) {
        const {
            name,
            value,
            type,
            checked,
            files,
        } = event.target;

        setValidationError("");

        setForm((previous) => ({
            ...previous,
            [name]:
                type === "checkbox"
                    ? checked
                    : type === "file"
                    ? files?.[0] ?? null
                    : value,
        }));
    }

    function handleTitleChange(event) {
        const title = event.target.value;

        setValidationError("");

        setForm((previous) => ({
            ...previous,
            title,
            slug:
                !previous.slug ||
                previous.slug ===
                    generateSlug(previous.title)
                    ? generateSlug(title)
                    : previous.slug,
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        setValidationError("");

        if (!form.title.trim()) {
            setValidationError(
                "Project title is required."
            );
            return;
        }

        if (!form.location.trim()) {
            setValidationError(
                "Project location is required."
            );
            return;
        }

        if (!form.category_id) {
            setValidationError(
                "Please select a project category."
            );
            return;
        }

        if (
            form.start_date &&
            form.completion_date &&
            form.completion_date <
                form.start_date
        ) {
            setValidationError(
                "Completion date cannot be earlier than the start date."
            );
            return;
        }

        try {
            setSaving(true);

            const formData = new FormData();

            formData.append(
                "title",
                form.title.trim()
            );

            formData.append(
                "slug",
                form.slug.trim() ||
                    generateSlug(form.title)
            );

            formData.append(
                "category_id",
                String(form.category_id)
            );

            formData.append(
                "client_name",
                form.client_name.trim()
            );

            formData.append(
                "location",
                form.location.trim()
            );

            formData.append(
                "short_description",
                form.short_description.trim()
            );

            formData.append(
                "description",
                form.description.trim()
            );

            formData.append(
                "status",
                form.status
            );

            formData.append(
                "featured",
                form.featured ? "1" : "0"
            );

            formData.append(
                "start_date",
                form.start_date || ""
            );

            formData.append(
                "completion_date",
                form.completion_date || ""
            );

            if (form.cover_image) {
                formData.append(
                    "cover_image",
                    form.cover_image
                );
            }

            await onSave(formData);
        } catch (error) {
            console.error(
                "Project save error:",
                error
            );

            setValidationError(
                error?.response?.data?.message ||
                    "Failed to save project. Please try again."
            );
        } finally {
            setSaving(false);
        }
    }

    function handleBackdropClick(event) {
        if (
            event.target === event.currentTarget &&
            !isSaving
        ) {
            onClose();
        }
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-3 backdrop-blur-sm sm:p-5"
            onMouseDown={handleBackdropClick}
        >
            <div className="flex max-h-[96vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl bg-slate-100 shadow-2xl">
                {/* Header */}
                <div className="shrink-0 border-b border-slate-200 bg-white px-5 py-4 sm:px-7 sm:py-5">
                    <div className="flex items-center justify-between gap-4">
                        <div className="flex min-w-0 items-center gap-3">
                            <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white sm:flex">
                                <FaFolderIcon />
                            </div>

                            <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-600">
                                        {isEditing
                                            ? "Portfolio"
                                            : "New Portfolio Item"}
                                    </p>
                                </div>

                                <h2 className="truncate text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                                    {isEditing
                                        ? "Edit Project"
                                        : "Create New Project"}
                                </h2>

                                <p className="mt-0.5 hidden text-xs text-slate-500 sm:block">
                                    {isEditing
                                        ? "Update the project information and portfolio presentation."
                                        : "Add a completed or ongoing construction project to your portfolio."}
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isSaving}
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
                            aria-label="Close project form"
                        >
                            <FaTimes />
                        </button>
                    </div>
                </div>

                {/* Form */}
                <form
                    onSubmit={handleSubmit}
                    className="min-h-0 flex-1 overflow-y-auto"
                >
                    <div className="space-y-5 p-4 sm:p-6 lg:p-7">
                        {validationError && (
                            <div className="rounded-2xl border border-red-200 bg-red-50 p-4">
                                <div className="flex gap-3">
                                    <FaInfoCircle className="mt-0.5 shrink-0 text-red-500" />

                                    <div>
                                        <p className="text-sm font-semibold text-red-800">
                                            Please check the form
                                        </p>

                                        <p className="mt-1 text-xs leading-5 text-red-600">
                                            {
                                                validationError
                                            }
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Basic Information */}
                        <Section
                            title="Basic Information"
                            description="The main information visitors will see about this project."
                            icon={FaInfoCircle}
                        >
                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                <div className="md:col-span-2">
                                    <FieldLabel required>
                                        Project Title
                                    </FieldLabel>

                                    <TextInput
                                        name="title"
                                        value={
                                            form.title
                                        }
                                        onChange={
                                            handleTitleChange
                                        }
                                        placeholder="e.g. Modern Residential House"
                                        required
                                        disabled={
                                            isSaving
                                        }
                                    />
                                </div>

                                <div>
                                    <FieldLabel
                                        icon={FaTag}
                                    >
                                        URL Slug
                                    </FieldLabel>

                                    <TextInput
                                        name="slug"
                                        value={
                                            form.slug
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        placeholder="modern-residential-house"
                                        disabled={
                                            isSaving
                                        }
                                    />

                                    <p className="mt-2 text-[11px] leading-4 text-slate-400">
                                        Used to create the project's
                                        SEO-friendly URL.
                                    </p>
                                </div>

                                <div>
                                    <FieldLabel
                                        required
                                        icon={FaTag}
                                    >
                                        Category
                                    </FieldLabel>

                                    <select
                                        name="category_id"
                                        value={
                                            form.category_id
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        required
                                        disabled={
                                            loadingCategories ||
                                            isSaving
                                        }
                                        className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition focus:border-slate-400 focus:bg-white focus:ring-4 focus:ring-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        <option value="">
                                            {loadingCategories
                                                ? "Loading categories..."
                                                : "Select category"}
                                        </option>

                                        {categories.map(
                                            (
                                                category
                                            ) => (
                                                <option
                                                    key={
                                                        category.id
                                                    }
                                                    value={
                                                        category.id
                                                    }
                                                >
                                                    {
                                                        category.name
                                                    }
                                                </option>
                                            )
                                        )}
                                    </select>

                                    {categoryError && (
                                        <p className="mt-2 text-[11px] text-red-500">
                                            {
                                                categoryError
                                            }
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <FieldLabel
                                        icon={FaUser}
                                    >
                                        Client Name
                                    </FieldLabel>

                                    <TextInput
                                        name="client_name"
                                        value={
                                            form.client_name
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        placeholder="Client or organization name"
                                        disabled={
                                            isSaving
                                        }
                                    />
                                </div>

                                <div>
                                    <FieldLabel
                                        required
                                        icon={
                                            FaMapMarkerAlt
                                        }
                                    >
                                        Location
                                    </FieldLabel>

                                    <TextInput
                                        name="location"
                                        value={
                                            form.location
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        placeholder="e.g. Nairobi, Kenya"
                                        required
                                        disabled={
                                            isSaving
                                        }
                                    />
                                </div>
                            </div>
                        </Section>

                        {/* Description */}
                        <Section
                            title="Project Description"
                            description="Describe the work clearly for potential clients and website visitors."
                            icon={FaInfoCircle}
                        >
                            <div className="space-y-5">
                                <div>
                                    <div className="mb-2 flex items-center justify-between">
                                        <FieldLabel>
                                            Short Description
                                        </FieldLabel>

                                        <span className="text-[10px] text-slate-400">
                                            {
                                                form
                                                    .short_description
                                                    .length
                                            }{" "}
                                            characters
                                        </span>
                                    </div>

                                    <TextArea
                                        name="short_description"
                                        value={
                                            form.short_description
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        placeholder="Briefly describe the project, its purpose and the work completed..."
                                        rows={3}
                                        disabled={
                                            isSaving
                                        }
                                    />
                                </div>

                                <div>
                                    <FieldLabel>
                                        Full Description
                                    </FieldLabel>

                                    <TextArea
                                        name="description"
                                        value={
                                            form.description
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        placeholder="Provide a detailed description of the project, construction work, materials, challenges and outcome..."
                                        rows={6}
                                        disabled={
                                            isSaving
                                        }
                                    />
                                </div>
                            </div>
                        </Section>

                        {/* Project Details */}
                        <Section
                            title="Project Details"
                            description="Track the project's progress and portfolio status."
                            icon={FaCalendarAlt}
                        >
                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                <div>
                                    <FieldLabel
                                        icon={
                                            FaCalendarAlt
                                        }
                                    >
                                        Start Date
                                    </FieldLabel>

                                    <TextInput
                                        type="date"
                                        name="start_date"
                                        value={
                                            form.start_date
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        disabled={
                                            isSaving
                                        }
                                    />
                                </div>

                                <div>
                                    <FieldLabel
                                        icon={
                                            FaCalendarAlt
                                        }
                                    >
                                        Completion Date
                                    </FieldLabel>

                                    <TextInput
                                        type="date"
                                        name="completion_date"
                                        value={
                                            form.completion_date
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        disabled={
                                            isSaving
                                        }
                                    />
                                </div>

                                <div>
                                    <FieldLabel>
                                        Project Status
                                    </FieldLabel>

                                    <select
                                        name="status"
                                        value={
                                            form.status
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        disabled={
                                            isSaving
                                        }
                                        className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition focus:border-slate-400 focus:bg-white focus:ring-4 focus:ring-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        <option value="Planning">
                                            Planning
                                        </option>

                                        <option value="Ongoing">
                                            Ongoing
                                        </option>

                                        <option value="Completed">
                                            Completed
                                        </option>

                                        <option value="On Hold">
                                            On Hold
                                        </option>

                                        <option value="Cancelled">
                                            Cancelled
                                        </option>
                                    </select>
                                </div>

                                <div>
                                    <FieldLabel>
                                        Portfolio Visibility
                                    </FieldLabel>

                                    <label
                                        className={`flex min-h-11 cursor-pointer items-center justify-between rounded-xl border px-4 py-2.5 transition ${
                                            form.featured
                                                ? "border-amber-200 bg-amber-50"
                                                : "border-slate-200 bg-slate-50"
                                        }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div
                                                className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                                                    form.featured
                                                        ? "bg-amber-100 text-amber-600"
                                                        : "bg-white text-slate-400"
                                                }`}
                                            >
                                                <FaStar />
                                            </div>

                                            <div>
                                                <p className="text-xs font-bold text-slate-800">
                                                    Featured
                                                    Project
                                                </p>

                                                <p className="text-[10px] text-slate-500">
                                                    Highlight this
                                                    project
                                                </p>
                                            </div>
                                        </div>

                                        <input
                                            type="checkbox"
                                            name="featured"
                                            checked={
                                                form.featured
                                            }
                                            onChange={
                                                handleChange
                                            }
                                            disabled={
                                                isSaving
                                            }
                                            className="h-5 w-5 rounded border-slate-300 text-amber-500 focus:ring-amber-500"
                                        />
                                    </label>
                                </div>
                            </div>
                        </Section>

                        {/* Cover Image */}
                        <Section
                            title="Project Cover Image"
                            description="Use a high-quality image that represents the project."
                            icon={FaImage}
                        >
                            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                                <ImagePreview
                                    file={
                                        form.cover_image
                                    }
                                    currentImage={
                                        currentImage
                                    }
                                    title={
                                        form.title
                                    }
                                />

                                <div className="flex flex-col justify-center">
                                    <label
                                        className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 px-6 py-8 text-center transition hover:border-slate-300 hover:bg-white ${
                                            isSaving
                                                ? "cursor-not-allowed opacity-60"
                                                : ""
                                        }`}
                                    >
                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-slate-500 shadow-sm">
                                            <FaUpload />
                                        </div>

                                        <p className="mt-4 text-sm font-bold text-slate-700">
                                            Choose project image
                                        </p>

                                        <p className="mt-1 text-xs text-slate-400">
                                            JPG, PNG or WebP
                                        </p>

                                        <span className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white">
                                            Browse Image
                                        </span>

                                        <input
                                            type="file"
                                            name="cover_image"
                                            accept="image/jpeg,image/png,image/webp,image/jpg"
                                            onChange={
                                                handleChange
                                            }
                                            disabled={
                                                isSaving
                                            }
                                            className="hidden"
                                        />
                                    </label>

                                    {form.cover_image && (
                                        <div className="mt-3 rounded-xl bg-blue-50 px-4 py-3">
                                            <p className="truncate text-xs font-semibold text-blue-700">
                                                {
                                                    form
                                                        .cover_image
                                                        .name
                                                }
                                            </p>

                                            <p className="mt-1 text-[10px] text-blue-500">
                                                New image will replace the
                                                current image.
                                            </p>
                                        </div>
                                    )}

                                    {isEditing &&
                                        currentImage &&
                                        !form.cover_image && (
                                            <p className="mt-3 text-[11px] leading-5 text-slate-400">
                                                Leave the image
                                                unchanged to keep the
                                                current project cover.
                                            </p>
                                        )}
                                </div>
                            </div>
                        </Section>
                    </div>

                    {/* Footer */}
                    <div className="sticky bottom-0 border-t border-slate-200 bg-white/95 px-4 py-4 backdrop-blur sm:px-6 lg:px-7">
                        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <p className="hidden text-[11px] text-slate-400 sm:block">
                                Fields marked with{" "}
                                <span className="text-red-500">
                                    *
                                </span>{" "}
                                are required.
                            </p>

                            <div className="flex flex-col gap-2 sm:flex-row">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    disabled={
                                        isSaving
                                    }
                                    className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={
                                        isSaving ||
                                        loadingCategories ||
                                        categories.length ===
                                            0
                                    }
                                    className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 text-sm font-bold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    <FaSave />

                                    {isSaving
                                        ? "Saving..."
                                        : isEditing
                                        ? "Update Project"
                                        : "Create Project"}
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}

function FaFolderIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-5 w-5"
            aria-hidden="true"
        >
            <path d="M10 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-8l-2-2z" />
        </svg>
    );
}
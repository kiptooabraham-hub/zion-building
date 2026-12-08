import { useEffect, useState } from "react";
import {
    FaImage,
    FaInfoCircle,
    FaSearch,
    FaStar,
    FaFileAlt,
    FaCheckCircle,
} from "react-icons/fa";

import { getCategories } from "../../services/blog";

function Section({ icon, title, description, children }) {
    return (
        <section className="rounded-2xl border border-slate-200 bg-white">
            <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
                <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                        {icon}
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
            </div>

            <div className="p-5 sm:p-6">
                {children}
            </div>
        </section>
    );
}

function Label({ children, required = false }) {
    return (
        <label className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-600">
            {children}

            {required && (
                <span className="ml-1 text-red-500">*</span>
            )}
        </label>
    );
}

function Input({
    value,
    onChange,
    placeholder,
    type = "text",
    maxLength,
}) {
    return (
        <input
            type={type}
            value={value ?? ""}
            maxLength={maxLength}
            onChange={onChange}
            placeholder={placeholder}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
        />
    );
}

function Textarea({
    value,
    onChange,
    placeholder,
    rows = 7,
    maxLength,
}) {
    return (
        <textarea
            value={value ?? ""}
            onChange={onChange}
            placeholder={placeholder}
            rows={rows}
            maxLength={maxLength}
            className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
        />
    );
}

export default function BlogForm({
    form,
    setForm,
    blog,
}) {
    const [categories, setCategories] = useState([]);
    const [categoriesLoading, setCategoriesLoading] =
        useState(true);
    const [categoriesError, setCategoriesError] =
        useState("");

    const [imagePreview, setImagePreview] = useState(
        blog?.cover_image || null
    );

    useEffect(() => {
        loadCategories();
    }, []);

    useEffect(() => {
        if (blog?.cover_image) {
            setImagePreview(blog.cover_image);
        } else {
            setImagePreview(null);
        }
    }, [blog]);

    useEffect(() => {
        if (!(form.cover_image instanceof File)) {
            return;
        }

        const previewUrl = URL.createObjectURL(
            form.cover_image
        );

        setImagePreview(previewUrl);

        return () => {
            URL.revokeObjectURL(previewUrl);
        };
    }, [form.cover_image]);

    async function loadCategories() {
        try {
            setCategoriesLoading(true);
            setCategoriesError("");

            const response = await getCategories();

            const data =
                response?.data?.data ??
                response?.data ??
                response ??
                [];

            if (Array.isArray(data)) {
                setCategories(data);
            } else {
                setCategories([]);
                setCategoriesError(
                    "Unable to load blog categories."
                );
            }
        } catch (error) {
            console.error(
                "Failed to load blog categories:",
                error
            );

            setCategories([]);
            setCategoriesError(
                "Failed to load categories."
            );
        } finally {
            setCategoriesLoading(false);
        }
    }

    function updateField(field, value) {
        setForm((previous) => ({
            ...previous,
            [field]: value,
        }));
    }

    function handleImageChange(e) {
        const file = e.target.files?.[0] || null;

        if (!file) {
            updateField("cover_image", null);
            return;
        }

        if (!file.type.match(/^image\/(jpeg|png|webp)$/)) {
            e.target.value = "";
            return;
        }

        if (file.size > 4 * 1024 * 1024) {
            e.target.value = "";
            return;
        }

        updateField("cover_image", file);
    }

    return (
        <div className="space-y-5">
            <Section
                icon={<FaInfoCircle />}
                title="Article Information"
                description="Basic information visitors will see when reading your article."
            >
                <div className="space-y-5">
                    <div>
                        <Label required>
                            Article Title
                        </Label>

                        <Input
                            value={form.title}
                            onChange={(e) =>
                                updateField(
                                    "title",
                                    e.target.value
                                )
                            }
                            placeholder="e.g. 5 Things to Consider Before Building a Home"
                            maxLength={255}
                        />

                        <div className="mt-1 flex justify-end text-[11px] text-slate-400">
                            {form.title?.length || 0}/255
                        </div>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">
                        <div>
                            <Label>Category</Label>

                            <select
                                value={
                                    form.category_id || ""
                                }
                                onChange={(e) =>
                                    updateField(
                                        "category_id",
                                        e.target.value
                                    )
                                }
                                disabled={
                                    categoriesLoading
                                }
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                <option value="">
                                    {categoriesLoading
                                        ? "Loading categories..."
                                        : "Select category"}
                                </option>

                                {categories.map(
                                    (category) => (
                                        <option
                                            key={
                                                category.id
                                            }
                                            value={
                                                category.id
                                            }
                                        >
                                            {category.name}
                                        </option>
                                    )
                                )}
                            </select>

                            {categoriesError && (
                                <p className="mt-2 text-xs text-red-600">
                                    {categoriesError}
                                </p>
                            )}
                        </div>

                        <div>
                            <Label>Author</Label>

                            <Input
                                value={form.author}
                                onChange={(e) =>
                                    updateField(
                                        "author",
                                        e.target.value
                                    )
                                }
                                placeholder="e.g. Zion Building Team"
                                maxLength={255}
                            />
                        </div>
                    </div>
                </div>
            </Section>

            <Section
                icon={<FaFileAlt />}
                title="Article Content"
                description="Write the main content of the blog article."
            >
                <div>
                    <Label required>
                        Content
                    </Label>

                    <Textarea
                        value={form.content}
                        onChange={(e) =>
                            updateField(
                                "content",
                                e.target.value
                            )
                        }
                        placeholder="Write your article content here..."
                        rows={14}
                    />

                    <p className="mt-2 text-xs text-slate-400">
                        You can use plain text for now. The
                        existing backend stores the content
                        as text.
                    </p>
                </div>
            </Section>

            <Section
                icon={<FaImage />}
                title="Cover Image"
                description="Use a clear, high-quality image to represent the article."
            >
                <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
                    <div>
                        {imagePreview ? (
                            <img
                                src={imagePreview}
                                alt="Blog cover preview"
                                className="h-48 w-full rounded-2xl border border-slate-200 object-cover"
                            />
                        ) : (
                            <div className="flex h-48 w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 text-center text-slate-400">
                                <FaImage className="text-3xl" />

                                <p className="mt-3 text-xs font-medium">
                                    No cover image
                                </p>
                            </div>
                        )}
                    </div>

                    <div className="flex flex-col justify-center">
                        <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 px-6 py-8 text-center transition hover:border-blue-300 hover:bg-blue-50/40">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                                <FaImage />
                            </div>

                            <p className="mt-3 text-sm font-bold text-slate-700">
                                Choose cover image
                            </p>

                            <p className="mt-1 text-xs text-slate-400">
                                JPG, PNG or WebP · Maximum 4MB
                            </p>

                            <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={
                                    handleImageChange
                                }
                                className="hidden"
                            />
                        </label>

                        {form.cover_image instanceof File && (
                            <p className="mt-3 rounded-xl bg-blue-50 px-4 py-3 text-xs font-medium text-blue-700">
                                New image selected:{" "}
                                {form.cover_image.name}
                            </p>
                        )}
                    </div>
                </div>
            </Section>

            <Section
                icon={<FaCheckCircle />}
                title="Publishing"
                description="Control whether the article is visible and whether it is highlighted."
            >
                <div className="grid gap-5 md:grid-cols-2">
                    <div>
                        <Label>Status</Label>

                        <select
                            value={form.status}
                            onChange={(e) =>
                                updateField(
                                    "status",
                                    e.target.value
                                )
                            }
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-800 outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                        >
                            <option value="Draft">
                                Draft
                            </option>

                            <option value="Published">
                                Published
                            </option>
                        </select>
                    </div>

                    <label className="flex cursor-pointer items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 transition hover:bg-slate-100">
                        <input
                            type="checkbox"
                            checked={Boolean(
                                form.featured
                            )}
                            onChange={(e) =>
                                updateField(
                                    "featured",
                                    e.target.checked
                                )
                            }
                            className="h-5 w-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                        />

                        <div>
                            <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
                                <FaStar className="text-amber-500" />
                                Featured Article
                            </div>

                            <p className="mt-1 text-xs leading-5 text-slate-500">
                                Highlight this article in
                                featured content areas.
                            </p>
                        </div>
                    </label>
                </div>
            </Section>

            <Section
                icon={<FaSearch />}
                title="Search Engine Optimization"
                description="Optional metadata that helps search engines understand the article."
            >
                <div className="space-y-5">
                    <div>
                        <Label>Meta Title</Label>

                        <Input
                            value={form.meta_title}
                            onChange={(e) =>
                                updateField(
                                    "meta_title",
                                    e.target.value
                                )
                            }
                            placeholder="SEO title for search engines"
                            maxLength={255}
                        />

                        <div className="mt-1 flex justify-end text-[11px] text-slate-400">
                            {form.meta_title?.length || 0}
                            /255
                        </div>
                    </div>

                    <div>
                        <Label>
                            Meta Description
                        </Label>

                        <Textarea
                            value={
                                form.meta_description
                            }
                            onChange={(e) =>
                                updateField(
                                    "meta_description",
                                    e.target.value
                                )
                            }
                            placeholder="Brief description that may appear in search results..."
                            rows={4}
                            maxLength={500}
                        />

                        <div className="mt-1 flex justify-end text-[11px] text-slate-400">
                            {form.meta_description
                                ?.length || 0}
                            /500
                        </div>
                    </div>
                </div>
            </Section>
        </div>
    );
}
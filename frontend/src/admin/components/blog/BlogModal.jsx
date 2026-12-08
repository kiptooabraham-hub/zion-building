import { useEffect, useState } from "react";
import {
    FaTimes,
    FaSave,
    FaNewspaper,
    FaSearch,
} from "react-icons/fa";

import BlogForm from "./BlogForm";

const initialState = {
    category_id: "",
    title: "",
    author: "",
    content: "",
    cover_image: null,
    status: "Draft",
    featured: false,
    meta_title: "",
    meta_description: "",
};

export default function BlogModal({
    open,
    blog,
    onClose,
    onSave,
    saving = false,
}) {
    const [form, setForm] = useState(initialState);
    const [submitError, setSubmitError] = useState("");

    useEffect(() => {
        setSubmitError("");

        if (blog) {
            setForm({
                category_id: blog.category_id ?? "",
                title: blog.title ?? "",
                author: blog.author ?? "",
                content: blog.content ?? "",
                cover_image: null,
                status: blog.status ?? "Draft",
                featured: Boolean(blog.featured),
                meta_title: blog.meta_title ?? "",
                meta_description:
                    blog.meta_description ?? "",
            });
        } else {
            setForm(initialState);
        }
    }, [blog, open]);

    async function handleSubmit(e) {
        e.preventDefault();
        setSubmitError("");

        if (!form.title.trim()) {
            setSubmitError("Please enter a blog title.");
            return;
        }

        if (!form.content.trim()) {
            setSubmitError("Please enter the article content.");
            return;
        }

        if (!form.status) {
            setSubmitError("Please select an article status.");
            return;
        }

        try {
            await onSave(form);
        } catch (error) {
            const validationErrors =
                error?.response?.data?.errors;

            const firstError =
                validationErrors &&
                Object.values(validationErrors)
                    .flat()
                    .find(Boolean);

            setSubmitError(
                firstError ||
                    error?.response?.data?.message ||
                    "Unable to save the article. Please check the form."
            );
        }
    }

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-5"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget && !saving) {
                    onClose();
                }
            }}
        >
            <div className="flex max-h-[95vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl sm:rounded-3xl">
                {/* Header */}
                <div className="flex shrink-0 items-center justify-between border-b border-slate-100 bg-white px-5 py-4 sm:px-7">
                    <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                            <FaNewspaper />
                        </div>

                        <div className="min-w-0">
                            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-blue-600">
                                Website Content
                            </p>

                            <h2 className="truncate text-lg font-bold text-slate-900 sm:text-xl">
                                {blog
                                    ? "Edit Blog Article"
                                    : "Create New Article"}
                            </h2>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={saving}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
                        aria-label="Close"
                    >
                        <FaTimes />
                    </button>
                </div>

                {/* Form */}
                <form
                    onSubmit={handleSubmit}
                    className="min-h-0 flex-1 overflow-y-auto"
                >
                    <div className="p-5 sm:p-7">
                        {submitError && (
                            <div className="mb-6 flex items-start justify-between gap-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3">
                                <div>
                                    <p className="text-sm font-semibold text-red-800">
                                        Could not save article
                                    </p>

                                    <p className="mt-1 text-xs leading-5 text-red-600">
                                        {submitError}
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() =>
                                        setSubmitError("")
                                    }
                                    className="text-red-400 hover:text-red-600"
                                >
                                    <FaTimes />
                                </button>
                            </div>
                        )}

                        <BlogForm
                            form={form}
                            setForm={setForm}
                            blog={blog}
                        />
                    </div>

                    {/* Footer */}
                    <div className="sticky bottom-0 border-t border-slate-100 bg-white/95 px-5 py-4 backdrop-blur sm:px-7">
                        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <p className="hidden text-xs text-slate-400 sm:block">
                                Changes are saved to the website when
                                you submit this form.
                            </p>

                            <div className="flex w-full gap-3 sm:w-auto">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    disabled={saving}
                                    className="flex-1 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 sm:flex-none"
                                >
                                    {saving ? (
                                        <>
                                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                                            Saving...
                                        </>
                                    ) : (
                                        <>
                                            <FaSave />
                                            {blog
                                                ? "Update Article"
                                                : "Publish Article"}
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}
import { useEffect, useMemo, useState } from "react";
import {
    FaPlus,
    FaSyncAlt,
    FaSearch,
    FaNewspaper,
    FaCheckCircle,
    FaFileAlt,
    FaStar,
    FaTimes,
} from "react-icons/fa";

import BlogTable from "../components/blog/BlogTable";
import BlogModal from "../components/blog/BlogModal";

import {
    getBlogs,
    createBlog,
    updateBlog,
    deleteBlog,
} from "../services/blog";

function PageHeader({ action }) {
    return (
        <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
            <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
                    Website Content
                </p>

                <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                    Blog Management
                </h1>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                    Create, publish and manage articles, news and updates for
                    the Zion Building website.
                </p>
            </div>

            {action && <div className="shrink-0">{action}</div>}
        </div>
    );
}

function StatCard({ icon, label, value, description, iconClass }) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        {label}
                    </p>

                    <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                        {value}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                        {description}
                    </p>
                </div>

                <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconClass}`}
                >
                    {icon}
                </div>
            </div>
        </div>
    );
}

function LoadingState() {
    return (
        <div className="space-y-4">
            <div className="h-16 animate-pulse rounded-2xl bg-slate-200" />

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className="space-y-4 p-6">
                    {[1, 2, 3, 4, 5].map((item) => (
                        <div
                            key={item}
                            className="h-16 animate-pulse rounded-xl bg-slate-100"
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

function ErrorState({ message, onRetry }) {
    return (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <p className="font-semibold text-red-800">
                        Unable to load blog posts
                    </p>

                    <p className="mt-1 text-sm text-red-600">
                        {message}
                    </p>
                </div>

                <button
                    type="button"
                    onClick={onRetry}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
                >
                    <FaSyncAlt />
                    Retry
                </button>
            </div>
        </div>
    );
}

export default function Blog() {
    const [blogs, setBlogs] = useState([]);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const [modalOpen, setModalOpen] = useState(false);
    const [selectedBlog, setSelectedBlog] = useState(null);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [featuredFilter, setFeaturedFilter] = useState("all");

    const loadBlogs = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getBlogs();

            const data =
                response?.data?.data ??
                response?.data ??
                response ??
                [];

            setBlogs(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error("Failed to load blogs:", err);

            setBlogs([]);

            setError(
                err?.response?.data?.message ||
                    "Something went wrong while loading the blog posts."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadBlogs();
    }, []);

    const filteredBlogs = useMemo(() => {
        const normalizedSearch = search.trim().toLowerCase();

        return blogs.filter((blog) => {
            const matchesSearch =
                !normalizedSearch ||
                blog.title?.toLowerCase().includes(normalizedSearch) ||
                blog.author?.toLowerCase().includes(normalizedSearch) ||
                blog.category?.toLowerCase().includes(normalizedSearch);

            const matchesStatus =
                statusFilter === "all" ||
                blog.status === statusFilter;

            const matchesFeatured =
                featuredFilter === "all" ||
                (featuredFilter === "featured" && Boolean(blog.featured)) ||
                (featuredFilter === "regular" && !Boolean(blog.featured));

            return (
                matchesSearch &&
                matchesStatus &&
                matchesFeatured
            );
        });
    }, [blogs, search, statusFilter, featuredFilter]);

    const stats = useMemo(() => {
        const published = blogs.filter(
            (blog) => blog.status === "Published"
        ).length;

        const drafts = blogs.filter(
            (blog) => blog.status === "Draft"
        ).length;

        const featured = blogs.filter(
            (blog) => Boolean(blog.featured)
        ).length;

        return {
            total: blogs.length,
            published,
            drafts,
            featured,
        };
    }, [blogs]);

    const openCreateModal = () => {
        setSelectedBlog(null);
        setModalOpen(true);
    };

    const openEditModal = (blog) => {
        setSelectedBlog(blog);
        setModalOpen(true);
    };

    const closeModal = () => {
        if (saving) return;

        setModalOpen(false);
        setSelectedBlog(null);
    };

    async function saveBlog(form) {
        try {
            setSaving(true);
            setError("");

            const data = new FormData();

            data.append("title", form.title?.trim() || "");
            data.append("category_id", form.category_id || "");
            data.append("author", form.author?.trim() || "");
            data.append("content", form.content || "");
            data.append("status", form.status || "Draft");
            data.append("featured", form.featured ? "1" : "0");

            data.append("meta_title", form.meta_title?.trim() || "");
            data.append(
                "meta_description",
                form.meta_description?.trim() || ""
            );

            if (form.cover_image instanceof File) {
                data.append("cover_image", form.cover_image);
            }

            if (selectedBlog) {
                await updateBlog(selectedBlog.id, data);
            } else {
                await createBlog(data);
            }

            setModalOpen(false);
            setSelectedBlog(null);

            await loadBlogs();
        } catch (err) {
            console.error("Failed to save blog:", err);

            const validationErrors =
                err?.response?.data?.errors;

            const firstValidationError =
                validationErrors &&
                Object.values(validationErrors)
                    .flat()
                    .find(Boolean);

            const message =
                firstValidationError ||
                err?.response?.data?.message ||
                "Unable to save the blog post. Please check the form and try again.";

            setError(message);

            throw err;
        } finally {
            setSaving(false);
        }
    }

    async function removeBlog(blog) {
        const confirmed = window.confirm(
            `Delete "${blog?.title || "this blog post"}"?\n\nThis action cannot be undone.`
        );

        if (!confirmed) return;

        try {
            setError("");

            await deleteBlog(blog.id);

            await loadBlogs();
        } catch (err) {
            console.error("Failed to delete blog:", err);

            setError(
                err?.response?.data?.message ||
                    "Unable to delete this blog post."
            );
        }
    }

    const hasFilters =
        Boolean(search) ||
        statusFilter !== "all" ||
        featuredFilter !== "all";

    const clearFilters = () => {
        setSearch("");
        setStatusFilter("all");
        setFeaturedFilter("all");
    };

    return (
        <div className="space-y-6">
            <PageHeader
                action={
                    <div className="flex flex-col gap-2 sm:flex-row">
                        <button
                            type="button"
                            onClick={loadBlogs}
                            disabled={loading}
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <FaSyncAlt
                                className={loading ? "animate-spin" : ""}
                            />
                            Refresh
                        </button>

                        <button
                            type="button"
                            onClick={openCreateModal}
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                        >
                            <FaPlus />
                            New Article
                        </button>
                    </div>
                }
            />

            <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
                <StatCard
                    icon={<FaNewspaper className="text-blue-600" />}
                    iconClass="bg-blue-50"
                    label="Total Articles"
                    value={stats.total}
                    description="All blog posts"
                />

                <StatCard
                    icon={<FaCheckCircle className="text-emerald-600" />}
                    iconClass="bg-emerald-50"
                    label="Published"
                    value={stats.published}
                    description="Live on website"
                />

                <StatCard
                    icon={<FaFileAlt className="text-amber-600" />}
                    iconClass="bg-amber-50"
                    label="Drafts"
                    value={stats.drafts}
                    description="Awaiting publication"
                />

                <StatCard
                    icon={<FaStar className="text-purple-600" />}
                    iconClass="bg-purple-50"
                    label="Featured"
                    value={stats.featured}
                    description="Featured articles"
                />
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-100 p-4 sm:p-5">
                    <div className="flex flex-col gap-4 xl:flex-row xl:items-center">
                        <div className="relative min-w-0 flex-1">
                            <FaSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                            <input
                                type="text"
                                value={search}
                                onChange={(e) =>
                                    setSearch(e.target.value)
                                }
                                placeholder="Search by title, author or category..."
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-10 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                            />

                            {search && (
                                <button
                                    type="button"
                                    onClick={() => setSearch("")}
                                    className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-200 hover:text-slate-700"
                                    aria-label="Clear search"
                                >
                                    <FaTimes />
                                </button>
                            )}
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:w-[360px]">
                            <select
                                value={statusFilter}
                                onChange={(e) =>
                                    setStatusFilter(e.target.value)
                                }
                                className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                            >
                                <option value="all">
                                    All statuses
                                </option>
                                <option value="Published">
                                    Published
                                </option>
                                <option value="Draft">
                                    Draft
                                </option>
                            </select>

                            <select
                                value={featuredFilter}
                                onChange={(e) =>
                                    setFeaturedFilter(e.target.value)
                                }
                                className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                            >
                                <option value="all">
                                    All articles
                                </option>
                                <option value="featured">
                                    Featured only
                                </option>
                                <option value="regular">
                                    Regular only
                                </option>
                            </select>
                        </div>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                        <p className="text-xs text-slate-500">
                            Showing{" "}
                            <span className="font-semibold text-slate-700">
                                {filteredBlogs.length}
                            </span>{" "}
                            of{" "}
                            <span className="font-semibold text-slate-700">
                                {blogs.length}
                            </span>{" "}
                            articles
                        </p>

                        {hasFilters && (
                            <button
                                type="button"
                                onClick={clearFilters}
                                className="text-xs font-semibold text-blue-600 hover:text-blue-700"
                            >
                                Clear filters
                            </button>
                        )}
                    </div>
                </div>

                {error && (
                    <div className="border-b border-red-100 bg-red-50 px-4 py-3 sm:px-5">
                        <div className="flex items-start justify-between gap-4">
                            <p className="text-sm text-red-700">
                                {error}
                            </p>

                            <button
                                type="button"
                                onClick={() => setError("")}
                                className="shrink-0 text-red-500 hover:text-red-700"
                            >
                                <FaTimes />
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {loading ? (
                <LoadingState />
            ) : error && blogs.length === 0 ? (
                <ErrorState
                    message={error}
                    onRetry={loadBlogs}
                />
            ) : (
                <BlogTable
                    blogs={filteredBlogs}
                    onEdit={openEditModal}
                    onDelete={removeBlog}
                />
            )}

            <BlogModal
                open={modalOpen}
                blog={selectedBlog}
                saving={saving}
                onClose={closeModal}
                onSave={saveBlog}
            />
        </div>
    );
}
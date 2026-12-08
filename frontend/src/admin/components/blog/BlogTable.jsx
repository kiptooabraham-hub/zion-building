import {
    FaEdit,
    FaTrash,
    FaNewspaper,
    FaStar,
    FaUser,
    FaCalendarAlt,
} from "react-icons/fa";

function formatDate(date) {
    if (!date) return "—";

    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) return "—";

    return parsed.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
}

function StatusBadge({ status }) {
    const published = status === "Published";

    return (
        <span
            className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${
                published
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-amber-50 text-amber-700"
            }`}
        >
            <span
                className={`mr-1.5 h-1.5 w-1.5 rounded-full ${
                    published
                        ? "bg-emerald-500"
                        : "bg-amber-500"
                }`}
            />

            {status || "Draft"}
        </span>
    );
}

function FeaturedBadge({ featured }) {
    if (!featured) {
        return (
            <span className="text-xs text-slate-400">
                Regular
            </span>
        );
    }

    return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-50 px-2.5 py-1 text-xs font-semibold text-purple-700">
            <FaStar className="text-[10px]" />
            Featured
        </span>
    );
}

function BlogImage({ blog, mobile = false }) {
    const image =
        blog.cover_image ||
        blog.cover_image_url ||
        blog.image_url;

    return image ? (
        <img
            src={image}
            alt={blog.title || "Blog cover"}
            loading="lazy"
            className={`object-cover ${
                mobile
                    ? "h-24 w-28 rounded-xl"
                    : "h-16 w-24 rounded-xl"
            }`}
        />
    ) : (
        <div
            className={`flex items-center justify-center bg-slate-100 text-slate-400 ${
                mobile
                    ? "h-24 w-28 rounded-xl"
                    : "h-16 w-24 rounded-xl"
            }`}
        >
            <FaNewspaper />
        </div>
    );
}

function EmptyState() {
    return (
        <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-2xl text-slate-400">
                <FaNewspaper />
            </div>

            <h3 className="mt-5 text-base font-bold text-slate-800">
                No blog posts found
            </h3>

            <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                There are no articles matching your current filters.
                Try changing your search or filter options.
            </p>
        </div>
    );
}

function MobileBlogCard({ blog, onEdit, onDelete }) {
    return (
        <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex gap-4">
                <BlogImage blog={blog} mobile />

                <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                        <StatusBadge status={blog.status} />
                        <FeaturedBadge featured={blog.featured} />
                    </div>

                    <h3 className="mt-2 line-clamp-2 text-sm font-bold leading-5 text-slate-900">
                        {blog.title || "Untitled Article"}
                    </h3>

                    {blog.category && (
                        <p className="mt-1 text-xs font-medium text-blue-600">
                            {blog.category}
                        </p>
                    )}
                </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
                <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Author
                    </p>

                    <p className="mt-1 flex items-center gap-1.5 truncate text-xs font-medium text-slate-700">
                        <FaUser className="text-slate-400" />
                        {blog.author || "Admin"}
                    </p>
                </div>

                <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Created
                    </p>

                    <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-slate-700">
                        <FaCalendarAlt className="text-slate-400" />
                        {formatDate(blog.created_at)}
                    </p>
                </div>
            </div>

            <div className="mt-4 flex gap-2">
                <button
                    type="button"
                    onClick={() => onEdit(blog)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-3 py-2.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
                >
                    <FaEdit />
                    Edit
                </button>

                <button
                    type="button"
                    onClick={() => onDelete(blog)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-100 bg-red-50 px-3 py-2.5 text-xs font-semibold text-red-700 transition hover:bg-red-100"
                >
                    <FaTrash />
                    Delete
                </button>
            </div>
        </article>
    );
}

export default function BlogTable({
    blogs = [],
    onEdit,
    onDelete,
}) {
    if (blogs.length === 0) {
        return (
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <EmptyState />
            </div>
        );
    }

    return (
        <>
            {/* Mobile */}
            <div className="space-y-3 lg:hidden">
                {blogs.map((blog) => (
                    <MobileBlogCard
                        key={blog.id}
                        blog={blog}
                        onEdit={onEdit}
                        onDelete={onDelete}
                    />
                ))}
            </div>

            {/* Desktop */}
            <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:block">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[900px]">
                        <thead>
                            <tr className="border-b border-slate-100 bg-slate-50/80">
                                <th className="px-5 py-4 text-left text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                    Article
                                </th>

                                <th className="px-5 py-4 text-left text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                    Author
                                </th>

                                <th className="px-5 py-4 text-left text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                    Status
                                </th>

                                <th className="px-5 py-4 text-left text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                    Featured
                                </th>

                                <th className="px-5 py-4 text-left text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                    Created
                                </th>

                                <th className="px-5 py-4 text-right text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                    Actions
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">
                            {blogs.map((blog) => (
                                <tr
                                    key={blog.id}
                                    className="group transition hover:bg-slate-50/70"
                                >
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-4">
                                            <BlogImage blog={blog} />

                                            <div className="min-w-0 max-w-[380px]">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    {blog.category && (
                                                        <span className="text-[11px] font-semibold uppercase tracking-wide text-blue-600">
                                                            {blog.category}
                                                        </span>
                                                    )}
                                                </div>

                                                <p className="mt-1 truncate text-sm font-bold text-slate-900">
                                                    {blog.title ||
                                                        "Untitled Article"}
                                                </p>

                                                {blog.meta_description && (
                                                    <p className="mt-1 line-clamp-1 text-xs text-slate-500">
                                                        {
                                                            blog.meta_description
                                                        }
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-2 text-sm text-slate-600">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-xs text-slate-500">
                                                <FaUser />
                                            </div>

                                            <span className="max-w-[140px] truncate">
                                                {blog.author || "Admin"}
                                            </span>
                                        </div>
                                    </td>

                                    <td className="px-5 py-4">
                                        <StatusBadge
                                            status={blog.status}
                                        />
                                    </td>

                                    <td className="px-5 py-4">
                                        <FeaturedBadge
                                            featured={blog.featured}
                                        />
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-2 text-xs text-slate-500">
                                            <FaCalendarAlt className="text-slate-400" />
                                            {formatDate(
                                                blog.created_at
                                            )}
                                        </div>
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    onEdit(blog)
                                                }
                                                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                                                title="Edit article"
                                                aria-label="Edit article"
                                            >
                                                <FaEdit />
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    onDelete(blog)
                                                }
                                                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                                                title="Delete article"
                                                aria-label="Delete article"
                                            >
                                                <FaTrash />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}
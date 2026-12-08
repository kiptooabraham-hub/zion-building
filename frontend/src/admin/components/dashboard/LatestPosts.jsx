import {
    FaArrowRight,
    FaCalendarAlt,
    FaNewspaper,
} from "react-icons/fa";

import { Link } from "react-router-dom";

export default function LatestPosts({ posts = [] }) {
    return (
        <div className="bg-white rounded-xl shadow p-6">

            {/* HEADER */}
            <div className="flex items-center justify-between mb-6">

                <div className="flex items-center gap-3">

                    <div className="w-10 h-10 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center">
                        <FaNewspaper />
                    </div>

                    <div>
                        <h2 className="text-xl font-bold text-gray-800">
                            Latest Blog Posts
                        </h2>

                        <p className="text-sm text-gray-500">
                            Recently created articles
                        </p>
                    </div>

                </div>

                <Link
                    to="/admin/blog"
                    className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-2 font-medium"
                >
                    View All
                    <FaArrowRight />
                </Link>

            </div>

            {/* EMPTY STATE */}
            {posts.length === 0 ? (
                <div className="py-12 text-center">

                    <div className="w-16 h-16 mx-auto rounded-full bg-gray-100 flex items-center justify-center">
                        <FaNewspaper className="text-2xl text-gray-400" />
                    </div>

                    <h3 className="mt-4 font-semibold text-gray-700">
                        No blog posts found
                    </h3>

                    <p className="text-sm text-gray-500 mt-2">
                        Start publishing articles to see them here.
                    </p>

                    <Link
                        to="/admin/blog"
                        className="inline-flex items-center gap-2 mt-5 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition"
                    >
                        Create Blog Post
                        <FaArrowRight />
                    </Link>

                </div>
            ) : (

                /* POSTS */
                <div className="space-y-4">

                    {posts.map((post) => (

                        <div
                            key={post.id}
                            className="flex items-center gap-4 p-3 rounded-xl border border-gray-100 hover:bg-gray-50 transition"
                        >

                            {/* IMAGE */}
                            {post.cover_image ? (
                                <img
                                    src={post.cover_image}
                                    alt={post.title || "Blog post"}
                                    className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                                />
                            ) : (
                                <div className="w-16 h-16 rounded-lg bg-indigo-600 flex items-center justify-center text-white flex-shrink-0">
                                    <FaNewspaper className="text-xl" />
                                </div>
                            )}

                            {/* CONTENT */}
                            <div className="min-w-0 flex-1">

                                <h3 className="font-semibold text-gray-800 truncate">
                                    {post.title}
                                </h3>

                                <div className="flex flex-wrap items-center gap-2 mt-2">

                                    {/* CATEGORY */}
                                    {post.category && (
                                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                                            {typeof post.category === "string"
                                                ? post.category
                                                : post.category?.name}
                                        </span>
                                    )}

                                    {/* STATUS */}
                                    {post.status && (
                                        <span
                                            className={`text-xs px-2 py-1 rounded-full font-medium ${
                                                post.status.toLowerCase() ===
                                                "published"
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-yellow-100 text-yellow-700"
                                            }`}
                                        >
                                            {post.status}
                                        </span>
                                    )}

                                </div>

                                {/* DATE */}
                                {post.created_at && (
                                    <div className="flex items-center gap-1 mt-2 text-xs text-gray-400">

                                        <FaCalendarAlt />

                                        {new Date(
                                            post.created_at
                                        ).toLocaleDateString(
                                            "en-GB",
                                            {
                                                day: "numeric",
                                                month: "short",
                                                year: "numeric",
                                            }
                                        )}

                                    </div>
                                )}

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
}
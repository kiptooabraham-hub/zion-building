import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar } from "lucide-react";
import { getPublicBlogs } from "../../services/blogService";

export default function LatestBlogs() {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadBlogs();
    }, []);

    async function loadBlogs() {
        try {
            const response = await getPublicBlogs();

            setBlogs(
                (response.data || [])
                    .slice(0, 3)
            );
        } catch (error) {
            console.error(
                "Failed to load latest blogs:",
                error
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="py-24 bg-white">

            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center mb-14">

                    <p className="text-yellow-600 uppercase font-semibold">
                        Latest News
                    </p>

                    <h2 className="text-4xl font-bold mt-3">
                        Latest Articles
                    </h2>

                    <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                        Stay informed with the latest construction,
                        plumbing and engineering insights from
                        Zion Building.
                    </p>

                </div>

                {loading ? (
                    <div className="text-center text-gray-500 py-10">
                        Loading latest articles...
                    </div>
                ) : blogs.length === 0 ? (
                    <div className="text-center text-gray-500 py-10">
                        No articles available yet.
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

                        {blogs.map((blog) => (
                            <article
                                key={blog.id}
                                className="bg-gray-50 rounded-2xl overflow-hidden shadow hover:shadow-xl transition group"
                            >

                                {blog.cover_image ? (
                                    <img
                                        src={blog.cover_image}
                                        alt={blog.title}
                                        className="h-56 w-full object-cover group-hover:scale-105 transition duration-500"
                                    />
                                ) : (
                                    <div className="h-56 bg-blue-900 flex items-center justify-center text-white font-bold text-xl">
                                        Zion Building
                                    </div>
                                )}

                                <div className="p-6">

                                    <div className="flex items-center gap-2 text-sm text-gray-500">
                                        <Calendar size={16} />

                                        {blog.created_at &&
                                            new Date(
                                                blog.created_at
                                            ).toLocaleDateString(
                                                "en-GB",
                                                {
                                                    day: "numeric",
                                                    month: "short",
                                                    year: "numeric",
                                                }
                                            )}
                                    </div>

                                    {blog.category && (
                                        <span className="inline-block mt-3 text-sm text-yellow-600 font-semibold">
                                            {blog.category}
                                        </span>
                                    )}

                                    <h3 className="text-2xl font-bold mt-3 line-clamp-2">
                                        {blog.title}
                                    </h3>

                                    <p className="text-gray-600 mt-3 line-clamp-3">
                                        {blog.meta_description ||
                                            blog.content
                                                ?.replace(
                                                    /<[^>]*>/g,
                                                    ""
                                                )
                                                .slice(0, 140)}
                                    </p>

                                    <Link
                                        to={`/blog/${blog.slug}`}
                                        className="inline-flex items-center gap-2 mt-6 text-blue-700 font-semibold"
                                    >
                                        Read More
                                        <ArrowRight size={17} />
                                    </Link>

                                </div>

                            </article>
                        ))}

                    </div>
                )}

                {blogs.length > 0 && (
                    <div className="text-center mt-14">

                        <Link
                            to="/blog"
                            className="inline-flex items-center gap-2 bg-blue-700 text-white px-8 py-3 rounded-lg hover:bg-blue-800 transition"
                        >
                            View All Articles
                            <ArrowRight size={18} />
                        </Link>

                    </div>
                )}

            </div>

        </section>
    );
}
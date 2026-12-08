import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
    ArrowLeft,
    ArrowRight,
    Calendar,
    User,
    Tag,
    Share2,
} from "lucide-react";
import { getPublicBlog } from "../services/blogService";

export default function BlogDetails() {
    const { slug } = useParams();

    const [blog, setBlog] = useState(null);
    const [relatedBlogs, setRelatedBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        loadBlog();
    }, [slug]);

    async function loadBlog() {
        try {
            setLoading(true);
            setError("");

            const response = await getPublicBlog(slug);

            setBlog(response.data?.blog || null);
            setRelatedBlogs(response.data?.related || []);
        } catch (error) {
            console.error("Failed to load blog:", error);

            if (error.response?.status === 404) {
                setError("This article could not be found.");
            } else {
                setError(
                    "Unable to load this article at the moment."
                );
            }
        } finally {
            setLoading(false);
        }
    }

    function formatDate(date) {
        if (!date) return "";

        return new Date(date).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
        });
    }

    async function shareArticle() {
        if (!blog) return;

        const shareData = {
            title: blog.title,
            text:
                blog.meta_description ||
                `Read ${blog.title} from Zion Building & Plumbing Technology.`,
            url: window.location.href,
        };

        try {
            if (navigator.share) {
                await navigator.share(shareData);
            } else {
                await navigator.clipboard.writeText(
                    window.location.href
                );

                alert("Article link copied to clipboard.");
            }
        } catch (error) {
            console.log("Sharing cancelled.");
        }
    }

    /*
    |--------------------------------------------------------------------------
    | Loading State
    |--------------------------------------------------------------------------
    */

    if (loading) {
        return (
            <main className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
                <div className="text-center">

                    <div className="inline-block w-12 h-12 border-4 border-blue-200 border-t-blue-700 rounded-full animate-spin" />

                    <p className="mt-5 text-gray-500">
                        Loading article...
                    </p>

                </div>
            </main>
        );
    }

    /*
    |--------------------------------------------------------------------------
    | Error / 404 State
    |--------------------------------------------------------------------------
    */

    if (error || !blog) {
        return (
            <main className="min-h-screen bg-gray-50 flex items-center justify-center px-6">

                <div className="text-center max-w-xl">

                    <div className="text-7xl font-extrabold text-blue-900">
                        404
                    </div>

                    <h1 className="text-3xl font-bold mt-5">
                        Article Not Found
                    </h1>

                    <p className="text-gray-500 mt-4">
                        {error ||
                            "The article you're looking for doesn't exist."}
                    </p>

                    <Link
                        to="/blog"
                        className="inline-flex items-center gap-2 mt-8 bg-blue-700 text-white px-7 py-3 rounded-lg hover:bg-blue-800 transition"
                    >
                        <ArrowLeft size={18} />
                        Back to Blog
                    </Link>

                </div>

            </main>
        );
    }

    /*
    |--------------------------------------------------------------------------
    | Main Article
    |--------------------------------------------------------------------------
    */

    return (
        <main className="bg-white">

            {/* ============================================================
                ARTICLE HERO
            ============================================================ */}

            <section className="bg-blue-900 text-white">

                <div className="max-w-6xl mx-auto px-6 py-20">

                    {/* Back to Blog */}

                    <Link
                        to="/blog"
                        className="inline-flex items-center gap-2 text-blue-200 hover:text-white transition mb-10"
                    >
                        <ArrowLeft size={18} />
                        Back to Blog
                    </Link>

                    {/* Category */}

                    {blog.category && (
                        <div className="mb-6">

                            <span className="inline-flex items-center gap-2 bg-yellow-500 text-gray-900 px-4 py-2 rounded-full text-sm font-semibold">
                                <Tag size={16} />

                                {blog.category}
                            </span>

                        </div>
                    )}

                    {/* Title */}

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight max-w-5xl">
                        {blog.title}
                    </h1>

                    {/* Description */}

                    {blog.meta_description && (
                        <p className="text-blue-100 text-lg md:text-xl leading-8 max-w-4xl mt-7">
                            {blog.meta_description}
                        </p>
                    )}

                    {/* Article Meta */}

                    <div className="flex flex-wrap items-center gap-6 mt-8 text-blue-200">

                        {blog.author && (
                            <div className="flex items-center gap-2">
                                <User size={18} />

                                <span>
                                    {blog.author}
                                </span>
                            </div>
                        )}

                        {blog.created_at && (
                            <div className="flex items-center gap-2">
                                <Calendar size={18} />

                                <span>
                                    {formatDate(
                                        blog.created_at
                                    )}
                                </span>
                            </div>
                        )}

                        <button
                            onClick={shareArticle}
                            className="inline-flex items-center gap-2 hover:text-white transition"
                        >
                            <Share2 size={18} />

                            Share Article
                        </button>

                    </div>

                </div>

            </section>


            {/* ============================================================
                COVER IMAGE
            ============================================================ */}

            {blog.cover_image && (
                <section className="max-w-6xl mx-auto px-6 -mt-8 relative z-10">

                    <img
                        src={blog.cover_image}
                        alt={blog.title}
                        className="w-full max-h-[600px] object-cover rounded-2xl shadow-2xl"
                    />

                </section>
            )}


            {/* ============================================================
                ARTICLE CONTENT
            ============================================================ */}

            <section className="py-20">

                <div className="max-w-4xl mx-auto px-6">

                    <article
                        className="
                            prose
                            prose-lg
                            max-w-none

                            prose-headings:text-gray-900
                            prose-headings:font-bold

                            prose-p:text-gray-700
                            prose-p:leading-8

                            prose-a:text-blue-700

                            prose-strong:text-gray-900

                            prose-img:rounded-xl

                            prose-blockquote:border-blue-700
                            prose-blockquote:text-gray-600
                        "
                        dangerouslySetInnerHTML={{
                            __html: blog.content,
                        }}
                    />


                    {/* ====================================================
                        ARTICLE NAVIGATION
                    ==================================================== */}

                    <div className="border-t border-gray-200 mt-16 pt-8 flex flex-col sm:flex-row justify-between gap-5">

                        <Link
                            to="/blog"
                            className="inline-flex items-center gap-2 text-blue-700 font-semibold hover:text-blue-900 transition"
                        >
                            <ArrowLeft size={18} />

                            Back to All Articles
                        </Link>

                        <button
                            onClick={shareArticle}
                            className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-700 transition"
                        >
                            <Share2 size={18} />

                            Share Article
                        </button>

                    </div>

                </div>

            </section>


            {/* ============================================================
                RELATED ARTICLES
            ============================================================ */}

            {relatedBlogs.length > 0 && (

                <section className="bg-gray-50 py-20">

                    <div className="max-w-7xl mx-auto px-6">

                        {/* Section Header */}

                        <div className="text-center mb-12">

                            <p className="text-yellow-600 uppercase font-semibold tracking-wider">
                                Keep Reading
                            </p>

                            <h2 className="text-3xl md:text-4xl font-bold mt-3">
                                Related Articles
                            </h2>

                            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
                                Explore more insights from
                                Zion Building & Plumbing
                                Technology.
                            </p>

                        </div>


                        {/* Related Articles Grid */}

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

                            {relatedBlogs.map((related) => (

                                <article
                                    key={related.id}
                                    className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 group"
                                >

                                    {/* Image */}

                                    <div className="relative overflow-hidden">

                                        {related.cover_image ? (

                                            <img
                                                src={related.cover_image}
                                                alt={related.title}
                                                className="w-full h-56 object-cover group-hover:scale-105 transition duration-500"
                                            />

                                        ) : (

                                            <div className="w-full h-56 bg-blue-900 flex items-center justify-center">

                                                <span className="text-white text-xl font-bold">
                                                    Zion Building
                                                </span>

                                            </div>

                                        )}

                                    </div>


                                    {/* Content */}

                                    <div className="p-6">

                                        {/* Category */}

                                        {related.category && (
                                            <span className="inline-block bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-semibold">
                                                {related.category}
                                            </span>
                                        )}


                                        {/* Title */}

                                        <h3 className="text-xl font-bold mt-4 line-clamp-2 group-hover:text-blue-700 transition">
                                            {related.title}
                                        </h3>


                                        {/* Description */}

                                        {related.meta_description && (
                                            <p className="text-gray-600 mt-3 line-clamp-3 leading-7">
                                                {related.meta_description}
                                            </p>
                                        )}


                                        {/* Read Article */}

                                        <Link
                                            to={`/blog/${related.slug}`}
                                            className="inline-flex items-center gap-2 mt-5 text-blue-700 font-semibold hover:text-blue-900 transition"
                                        >
                                            Read Article

                                            <ArrowRight
                                                size={18}
                                                className="group-hover:translate-x-1 transition"
                                            />
                                        </Link>

                                    </div>

                                </article>

                            ))}

                        </div>

                    </div>

                </section>

            )}


            {/* ============================================================
                CALL TO ACTION
            ============================================================ */}

            <section className="bg-blue-900 text-white py-20">

                <div className="max-w-5xl mx-auto px-6 text-center">

                    <p className="text-yellow-400 uppercase font-semibold tracking-wider">
                        Need Professional Construction Services?
                    </p>

                    <h2 className="text-3xl md:text-4xl font-bold mt-4">
                        Let's Build Something Great Together
                    </h2>

                    <p className="text-blue-200 mt-5 max-w-2xl mx-auto leading-7">
                        Talk to Zion Building & Plumbing Technology
                        about your next construction, plumbing or
                        engineering project.
                    </p>

                    <Link
                        to="/contact"
                        className="inline-block mt-8 bg-yellow-500 text-gray-900 px-8 py-4 rounded-lg font-bold hover:bg-yellow-400 transition"
                    >
                        Request a Free Quote
                    </Link>

                </div>

            </section>

        </main>
    );
}
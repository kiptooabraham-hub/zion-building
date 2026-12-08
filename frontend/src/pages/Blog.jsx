import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    Calendar,
    User,
    ArrowRight,
    Search,
} from "lucide-react";

import {
    getPublicBlogs,
    getBlogCategories,
} from "../services/blogService";

export default function Blog() {
    const [blogs, setBlogs] = useState([]);
    const [categories, setCategories] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("");

    useEffect(() => {
        loadBlogs();
        loadCategories();
    }, []);

    /*
    |--------------------------------------------------------------------------
    | Load Public Blogs
    |--------------------------------------------------------------------------
    */

    async function loadBlogs(params = {}) {
        try {
            setLoading(true);
            setError("");

            const response = await getPublicBlogs(params);

            setBlogs(response.data || []);
        } catch (error) {
            console.error(
                "Failed to load blogs:",
                error
            );

            setError(
                "Unable to load articles at the moment."
            );
        } finally {
            setLoading(false);
        }
    }

    /*
    |--------------------------------------------------------------------------
    | Load Blog Categories
    |--------------------------------------------------------------------------
    */

    async function loadCategories() {
        try {
            const response =
                await getBlogCategories();

            setCategories(
                response.data ||
                    response ||
                    []
            );
        } catch (error) {
            console.error(
                "Failed to load blog categories:",
                error
            );
        }
    }

    /*
    |--------------------------------------------------------------------------
    | Search
    |--------------------------------------------------------------------------
    */

    function handleSearch(e) {
        e.preventDefault();

        const params = {};

        if (search.trim()) {
            params.search = search.trim();
        }

        if (selectedCategory) {
            params.category_id =
                selectedCategory;
        }

        loadBlogs(params);
    }

    /*
    |--------------------------------------------------------------------------
    | Category Filter
    |--------------------------------------------------------------------------
    */

    function handleCategory(categoryId) {
        setSelectedCategory(categoryId);

        const params = {};

        if (categoryId) {
            params.category_id =
                categoryId;
        }

        if (search.trim()) {
            params.search = search.trim();
        }

        loadBlogs(params);
    }

    /*
    |--------------------------------------------------------------------------
    | Clear Filters
    |--------------------------------------------------------------------------
    */

    function clearFilters() {
        setSearch("");
        setSelectedCategory("");

        loadBlogs();
    }

    /*
    |--------------------------------------------------------------------------
    | Format Date
    |--------------------------------------------------------------------------
    */

    function formatDate(date) {
        if (!date) return "";

        return new Date(date).toLocaleDateString(
            "en-GB",
            {
                day: "numeric",
                month: "short",
                year: "numeric",
            }
        );
    }

    return (
        <main className="bg-white">

            {/* =========================================================
                HERO
            ========================================================== */}

            <section className="bg-blue-900 text-white py-24">

                <div className="max-w-7xl mx-auto px-6 text-center">

                    <p className="text-yellow-400 uppercase font-semibold tracking-wider">
                        Our Blog
                    </p>

                    <h1 className="text-5xl md:text-6xl font-bold mt-4">
                        Insights & Articles
                    </h1>

                    <p className="text-blue-100 max-w-3xl mx-auto mt-6 text-lg leading-8">
                        Discover construction insights,
                        building trends, plumbing tips,
                        engineering knowledge and updates
                        from Zion Building & Plumbing
                        Technology.
                    </p>

                </div>

            </section>


            {/* =========================================================
                ARTICLES
            ========================================================== */}

            <section className="py-24">

                <div className="max-w-7xl mx-auto px-6">


                    {/* =================================================
                        SECTION HEADER
                    ================================================== */}

                    <div className="text-center mb-12">

                        <p className="text-yellow-600 uppercase font-semibold">
                            Latest Articles
                        </p>

                        <h2 className="text-3xl md:text-4xl font-bold mt-2">
                            Knowledge That Builds
                        </h2>

                        <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
                            Explore practical insights,
                            professional advice and the
                            latest developments in
                            construction and engineering.
                        </p>

                    </div>


                    {/* =================================================
                        CATEGORY NAVIGATION
                    ================================================== */}

                    <div className="mb-12">

                        <div className="flex flex-wrap justify-center gap-3">

                            {/* ALL ARTICLES */}

                            <button
                                type="button"
                                onClick={() =>
                                    handleCategory("")
                                }
                                className={`
                                    px-5
                                    py-2.5
                                    rounded-full
                                    font-semibold
                                    transition
                                    ${
                                        selectedCategory === ""
                                            ? "bg-blue-700 text-white shadow-lg"
                                            : "bg-gray-100 text-gray-700 hover:bg-blue-100 hover:text-blue-700"
                                    }
                                `}
                            >
                                All Articles
                            </button>


                            {/* DYNAMIC CATEGORIES */}

                            {categories.map(
                                (category) => (
                                    <button
                                        key={
                                            category.id
                                        }
                                        type="button"
                                        onClick={() =>
                                            handleCategory(
                                                category.id
                                            )
                                        }
                                        className={`
                                            px-5
                                            py-2.5
                                            rounded-full
                                            font-semibold
                                            transition
                                            ${
                                                String(
                                                    selectedCategory
                                                ) ===
                                                String(
                                                    category.id
                                                )
                                                    ? "bg-blue-700 text-white shadow-lg"
                                                    : "bg-gray-100 text-gray-700 hover:bg-blue-100 hover:text-blue-700"
                                            }
                                        `}
                                    >
                                        {
                                            category.name
                                        }
                                    </button>
                                )
                            )}

                        </div>

                    </div>


                    {/* =================================================
                        SEARCH
                    ================================================== */}

                    <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-14">

                        <div>

                            <h3 className="text-2xl font-bold">
                                Browse Our Articles
                            </h3>

                            <p className="text-gray-500 mt-2">
                                Search by title or filter
                                by category.
                            </p>

                        </div>


                        <form
                            onSubmit={
                                handleSearch
                            }
                            className="flex w-full md:w-auto"
                        >

                            <input
                                type="text"
                                value={search}
                                onChange={(e) =>
                                    setSearch(
                                        e.target.value
                                    )
                                }
                                placeholder="Search articles..."
                                className="
                                    border
                                    border-gray-300
                                    rounded-l-lg
                                    px-4
                                    py-3
                                    w-full
                                    md:w-80
                                    focus:outline-none
                                    focus:ring-2
                                    focus:ring-blue-600
                                "
                            />

                            <button
                                type="submit"
                                className="
                                    bg-blue-700
                                    text-white
                                    px-5
                                    rounded-r-lg
                                    hover:bg-blue-800
                                    transition
                                "
                            >
                                <Search
                                    size={20}
                                />
                            </button>

                        </form>

                    </div>


                    {/* =================================================
                        ACTIVE FILTER
                    ================================================== */}

                    {(search ||
                        selectedCategory) && (
                        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 bg-blue-50 border border-blue-100 rounded-xl px-5 py-4">

                            <div className="text-sm text-blue-900">

                                <span className="font-semibold">
                                    Active filters:
                                </span>

                                {search && (
                                    <span className="ml-2">
                                        Search: "
                                        {search}"
                                    </span>
                                )}

                                {selectedCategory && (
                                    <span className="ml-2">
                                        Category:{" "}
                                        {
                                            categories.find(
                                                (category) =>
                                                    String(
                                                        category.id
                                                    ) ===
                                                    String(
                                                        selectedCategory
                                                    )
                                            )?.name
                                        }
                                    </span>
                                )}

                            </div>


                            <button
                                type="button"
                                onClick={
                                    clearFilters
                                }
                                className="
                                    text-sm
                                    font-semibold
                                    text-blue-700
                                    hover:text-blue-900
                                "
                            >
                                Clear Filters
                            </button>

                        </div>
                    )}


                    {/* =================================================
                        LOADING
                    ================================================== */}

                    {loading && (
                        <div className="text-center py-20">

                            <div className="
                                inline-block
                                w-10
                                h-10
                                border-4
                                border-blue-200
                                border-t-blue-700
                                rounded-full
                                animate-spin
                            " />

                            <p className="mt-4 text-gray-500">
                                Loading articles...
                            </p>

                        </div>
                    )}


                    {/* =================================================
                        ERROR
                    ================================================== */}

                    {!loading && error && (
                        <div className="text-center py-20">

                            <p className="text-red-600">
                                {error}
                            </p>

                            <button
                                type="button"
                                onClick={() =>
                                    loadBlogs()
                                }
                                className="
                                    mt-5
                                    bg-blue-700
                                    text-white
                                    px-6
                                    py-3
                                    rounded-lg
                                    hover:bg-blue-800
                                "
                            >
                                Try Again
                            </button>

                        </div>
                    )}


                    {/* =================================================
                        EMPTY
                    ================================================== */}

                    {!loading &&
                        !error &&
                        blogs.length === 0 && (
                            <div className="text-center py-20">

                                <h3 className="text-2xl font-bold text-gray-700">
                                    No articles found
                                </h3>

                                <p className="text-gray-500 mt-3">
                                    Try another search
                                    or select a
                                    different category.
                                </p>

                                <button
                                    type="button"
                                    onClick={
                                        clearFilters
                                    }
                                    className="
                                        mt-6
                                        bg-blue-700
                                        text-white
                                        px-6
                                        py-3
                                        rounded-lg
                                        hover:bg-blue-800
                                    "
                                >
                                    View All Articles
                                </button>

                            </div>
                        )}


                    {/* =================================================
                        BLOG GRID
                    ================================================== */}

                    {!loading &&
                        !error &&
                        blogs.length > 0 && (

                            <div className="
                                grid
                                md:grid-cols-2
                                lg:grid-cols-3
                                gap-8
                            ">

                                {blogs.map(
                                    (blog) => (

                                        <article
                                            key={
                                                blog.id
                                            }
                                            className="
                                                bg-white
                                                rounded-2xl
                                                overflow-hidden
                                                shadow-lg
                                                hover:shadow-2xl
                                                transition
                                                duration-300
                                                group
                                            "
                                        >

                                            {/* IMAGE */}

                                            <div className="relative overflow-hidden">

                                                {blog.cover_image ? (

                                                    <img
                                                        src={
                                                            blog.cover_image
                                                        }
                                                        alt={
                                                            blog.title
                                                        }
                                                        className="
                                                            w-full
                                                            h-64
                                                            object-cover
                                                            group-hover:scale-105
                                                            transition
                                                            duration-500
                                                        "
                                                    />

                                                ) : (

                                                    <div className="
                                                        w-full
                                                        h-64
                                                        bg-blue-900
                                                        flex
                                                        items-center
                                                        justify-center
                                                    ">

                                                        <span className="
                                                            text-white
                                                            text-2xl
                                                            font-bold
                                                        ">
                                                            Zion Building
                                                        </span>

                                                    </div>

                                                )}


                                                {/* CATEGORY */}

                                                {blog.category && (
                                                    <span className="
                                                        absolute
                                                        top-4
                                                        left-4
                                                        bg-yellow-500
                                                        text-gray-900
                                                        px-3
                                                        py-1
                                                        rounded-full
                                                        text-sm
                                                        font-semibold
                                                    ">
                                                        {
                                                            blog.category
                                                        }
                                                    </span>
                                                )}

                                            </div>


                                            {/* CONTENT */}

                                            <div className="p-7">


                                                {/* META */}

                                                <div className="
                                                    flex
                                                    flex-wrap
                                                    gap-4
                                                    text-sm
                                                    text-gray-500
                                                ">

                                                    {blog.created_at && (
                                                        <div className="flex items-center gap-2">

                                                            <Calendar
                                                                size={
                                                                    16
                                                                }
                                                            />

                                                            {formatDate(
                                                                blog.created_at
                                                            )}

                                                        </div>
                                                    )}


                                                    {blog.author && (
                                                        <div className="flex items-center gap-2">

                                                            <User
                                                                size={
                                                                    16
                                                                }
                                                            />

                                                            {
                                                                blog.author
                                                            }

                                                        </div>
                                                    )}

                                                </div>


                                                {/* TITLE */}

                                                <h3 className="
                                                    text-2xl
                                                    font-bold
                                                    mt-5
                                                    line-clamp-2
                                                    group-hover:text-blue-700
                                                    transition
                                                ">
                                                    {
                                                        blog.title
                                                    }
                                                </h3>


                                                {/* DESCRIPTION */}

                                                <p className="
                                                    text-gray-600
                                                    mt-4
                                                    leading-7
                                                    line-clamp-3
                                                ">
                                                    {blog.meta_description ||
                                                        blog.content
                                                            ?.replace(
                                                                /<[^>]*>/g,
                                                                ""
                                                            )
                                                            .slice(
                                                                0,
                                                                150
                                                            )}
                                                </p>


                                                {/* READ ARTICLE */}

                                                <Link
                                                    to={`/blog/${blog.slug}`}
                                                    className="
                                                        inline-flex
                                                        items-center
                                                        gap-2
                                                        mt-6
                                                        text-blue-700
                                                        font-semibold
                                                        hover:text-blue-900
                                                        transition
                                                    "
                                                >

                                                    Read Article

                                                    <ArrowRight
                                                        size={
                                                            18
                                                        }
                                                        className="
                                                            group-hover:translate-x-1
                                                            transition
                                                        "
                                                    />

                                                </Link>

                                            </div>

                                        </article>

                                    )
                                )}

                            </div>

                        )}

                </div>

            </section>

        </main>
    );
}
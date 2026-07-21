import { Link } from "react-router-dom";

export default function LatestBlogs() {

    const blogs = [

        {
            id: 1,
            title: "Modern Building Trends in Kenya",
            date: "20 July 2026",
            image: "/images/blog1.jpg",
        },

        {
            id: 2,
            title: "How to Choose a Reliable Contractor",
            date: "18 July 2026",
            image: "/images/blog2.jpg",
        },

        {
            id: 3,
            title: "Benefits of Professional Plumbing",
            date: "15 July 2026",
            image: "/images/blog3.jpg",
        },

    ];

    return (

        <section className="py-24 bg-white">

            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center mb-14">

                    <h5 className="text-yellow-600 uppercase font-semibold">
                        Latest News
                    </h5>

                    <h2 className="text-4xl font-bold">

                        Latest Articles

                    </h2>

                </div>

                <div className="grid lg:grid-cols-3 gap-8">

                    {blogs.map(blog => (

                        <div
                            key={blog.id}
                            className="bg-gray-50 rounded-xl overflow-hidden shadow hover:shadow-xl transition"
                        >

                            <img
                                src={blog.image}
                                className="h-56 w-full object-cover"
                                alt={blog.title}
                            />

                            <div className="p-6">

                                <p className="text-sm text-gray-500">

                                    {blog.date}

                                </p>

                                <h3 className="text-2xl font-bold mt-3">

                                    {blog.title}

                                </h3>

                                <Link

                                    to="/blog"

                                    className="inline-block mt-6 text-blue-700 font-semibold"

                                >

                                    Read More →

                                </Link>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </section>

    );

}
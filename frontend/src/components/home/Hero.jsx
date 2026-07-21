import { Link } from "react-router-dom";

export default function Hero() {
    return (
        <section
            data-aos="fade"
            className="relative min-h-screen bg-cover bg-center bg-no-repeat"
            style={{
                backgroundImage: "url('/images/hero-construction.jpg')",
            }}
        >
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/65"></div>

            {/* Hero Content */}
            <div className="relative max-w-7xl mx-auto px-6 flex items-center min-h-screen">

                <div
                    data-aos="fade-right"
                    data-aos-delay="300"
                    className="max-w-3xl text-white"
                >

                    <span className="uppercase tracking-widest text-yellow-400 font-semibold">
                        Zion Building & Plumbing Technology
                    </span>

                    <h1 className="mt-6 text-5xl md:text-7xl font-extrabold leading-tight">
                        Building Your Future,
                        <br />
                        One Project At A Time.
                    </h1>

                    <p className="mt-8 text-xl leading-9 text-gray-200">
                        We deliver professional construction,
                        plumbing, renovation, civil engineering,
                        interior finishing and maintenance
                        services across Kenya.
                    </p>

                    <div
                        data-aos="fade-up"
                        data-aos-delay="700"
                        className="flex flex-wrap gap-5 mt-10"
                    >

                        <Link
                            to="/contact"
                            className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-4 rounded-lg transition duration-300"
                        >
                            Request a Quote
                        </Link>

                        <Link
                            to="/projects"
                            className="border-2 border-white hover:bg-white hover:text-black px-8 py-4 rounded-lg transition duration-300"
                        >
                            View Projects
                        </Link>

                    </div>

                </div>

            </div>

            {/* Scroll Down Indicator */}
            <div
                data-aos="fade-up"
                data-aos-delay="1200"
                className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white animate-bounce"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-8 h-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                    />
                </svg>
            </div>
        </section>
    );
}
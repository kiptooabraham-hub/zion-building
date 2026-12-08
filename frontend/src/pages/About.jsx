import { Link } from "react-router-dom";
import {
    FaArrowRight,
    FaCheckCircle,
    FaHardHat,
    FaTools,
    FaHandshake,
    FaLightbulb,
    FaShieldAlt,
    FaWater,
} from "react-icons/fa";

export default function About() {
    const values = [
        {
            icon: <FaShieldAlt />,
            title: "Quality",
            description:
                "We focus on delivering reliable workmanship and solutions built to last.",
        },
        {
            icon: <FaHandshake />,
            title: "Integrity",
            description:
                "We believe in honest communication, transparency and professional service.",
        },
        {
            icon: <FaTools />,
            title: "Professionalism",
            description:
                "Our approach combines skilled workmanship with careful planning and execution.",
        },
        {
            icon: <FaLightbulb />,
            title: "Innovation",
            description:
                "We embrace practical and modern solutions that improve performance and efficiency.",
        },
    ];

    const highlights = [
        "Building construction and renovation",
        "Professional plumbing installation",
        "Water supply and drainage systems",
        "Borehole and water tank installation",
        "Engineering and technical services",
        "Reliable project management and support",
    ];

    return (
        <main className="bg-white text-gray-800">
            {/* Hero */}
            <section className="relative overflow-hidden bg-slate-900">
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/90 to-slate-900/70" />

                <div className="relative mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-12 lg:py-32">
                    <div className="max-w-3xl">
                        <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-yellow-500/10 px-4 py-2 text-sm font-semibold text-yellow-400 ring-1 ring-yellow-400/30">
                            <FaHardHat />
                            About Zion Building
                        </span>

                        <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
                            Building Quality.
                            <span className="block text-yellow-400">
                                Creating Confidence.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">
                            Zion Building & Plumbing Technology provides
                            professional construction, plumbing, water,
                            drainage and engineering solutions designed to
                            serve homes, businesses, institutions and
                            developments.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-4">
                            <Link
                                to="/contact"
                                className="inline-flex items-center gap-3 rounded-lg bg-yellow-500 px-6 py-3 font-bold text-slate-950 transition hover:bg-yellow-400"
                            >
                                Get In Touch
                                <FaArrowRight />
                            </Link>

                            <Link
                                to="/services"
                                className="inline-flex items-center gap-3 rounded-lg border border-white/30 px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-slate-900"
                            >
                                Our Services
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main About Section */}
            <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12 lg:py-28">
                <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
                    {/* IMAGE — LEFT */}
                    <div className="relative">
                        <div className="absolute -left-5 -top-5 h-24 w-24 rounded-tl-3xl border-l-4 border-t-4 border-yellow-500" />

                        <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                            <img
                                src="/images/about.jpg"
                                alt="Zion Building construction and plumbing services"
                                className="h-[420px] w-full object-cover transition duration-700 hover:scale-105 sm:h-[500px]"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

                            <div className="absolute bottom-6 left-6 right-6">
                                <div className="rounded-xl bg-white/95 p-5 shadow-lg backdrop-blur-sm">
                                    <div className="flex items-center gap-4">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-yellow-500 text-xl text-slate-950">
                                            <FaHardHat />
                                        </div>

                                        <div>
                                            <p className="font-bold text-slate-900">
                                                Zion Building & Plumbing
                                            </p>
                                            <p className="text-sm text-gray-600">
                                                Professional construction solutions
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="absolute -bottom-6 -right-5 h-24 w-24 rounded-br-3xl border-b-4 border-r-4 border-yellow-500" />
                    </div>

                    {/* CONTENT — RIGHT */}
                    <div>
                        <span className="text-sm font-bold uppercase tracking-[0.2em] text-yellow-600">
                            Who We Are
                        </span>

                        <h2 className="mt-3 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
                            Your Trusted Partner in Construction & Plumbing
                        </h2>

                        <div className="mt-6 space-y-5 text-base leading-8 text-gray-600">
                            <p>
                                Zion Building & Plumbing Technology is a
                                professional construction and technical
                                services company committed to providing
                                dependable solutions for residential,
                                commercial and institutional projects.
                            </p>

                            <p>
                                From building construction and renovation to
                                plumbing, water supply, drainage, borehole
                                and water tank installations, we bring
                                practical expertise and attention to detail
                                to every project we undertake.
                            </p>

                            <p>
                                Our goal is simple: to deliver quality work,
                                communicate clearly with our clients and
                                create solutions that provide lasting value.
                            </p>
                        </div>

                        <div className="mt-8 space-y-3">
                            {highlights.map((item) => (
                                <div
                                    key={item}
                                    className="flex items-start gap-3"
                                >
                                    <FaCheckCircle className="mt-1 flex-shrink-0 text-yellow-500" />

                                    <span className="text-gray-700">
                                        {item}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className="mt-9">
                            <Link
                                to="/contact"
                                className="inline-flex items-center gap-3 rounded-lg bg-slate-900 px-6 py-3 font-semibold text-white transition hover:bg-yellow-500 hover:text-slate-950"
                            >
                                Work With Us
                                <FaArrowRight />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission / Vision */}
            <section className="bg-slate-50">
                <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="text-sm font-bold uppercase tracking-[0.2em] text-yellow-600">
                            Our Purpose
                        </span>

                        <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                            What Drives Us
                        </h2>

                        <p className="mt-4 leading-7 text-gray-600">
                            We are focused on building lasting relationships
                            with our clients while delivering dependable
                            technical and construction solutions.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-8 md:grid-cols-2">
                        {/* Mission */}
                        <div className="rounded-2xl bg-slate-900 p-8 text-white shadow-lg">
                            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-yellow-500 text-2xl text-slate-950">
                                <FaTools />
                            </div>

                            <h3 className="mt-6 text-2xl font-bold">
                                Our Mission
                            </h3>

                            <p className="mt-4 leading-7 text-gray-300">
                                To provide high-quality construction,
                                plumbing, water, drainage and engineering
                                services through professional workmanship,
                                responsible project management and
                                customer-focused solutions.
                            </p>
                        </div>

                        {/* Vision */}
                        <div className="rounded-2xl bg-white p-8 shadow-lg ring-1 ring-gray-100">
                            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-yellow-500 text-2xl text-slate-950">
                                <FaLightbulb />
                            </div>

                            <h3 className="mt-6 text-2xl font-bold text-slate-900">
                                Our Vision
                            </h3>

                            <p className="mt-4 leading-7 text-gray-600">
                                To become a trusted and respected provider of
                                innovative construction and infrastructure
                                solutions, recognized for quality,
                                reliability and professional service.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
                <div className="text-center">
                    <span className="text-sm font-bold uppercase tracking-[0.2em] text-yellow-600">
                        Our Values
                    </span>

                    <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                        Built on Strong Principles
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
                        Every project we undertake is guided by principles
                        that help us deliver dependable results and build
                        lasting client relationships.
                    </p>
                </div>

                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {values.map((value) => (
                        <div
                            key={value.title}
                            className="group rounded-2xl border border-gray-100 bg-white p-7 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                        >
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-50 text-2xl text-yellow-600 transition group-hover:bg-yellow-500 group-hover:text-slate-950">
                                {value.icon}
                            </div>

                            <h3 className="mt-5 text-xl font-bold text-slate-900">
                                {value.title}
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-gray-600">
                                {value.description}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Services Highlight */}
            <section className="bg-slate-900">
                <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
                    <div className="grid items-center gap-10 lg:grid-cols-2">
                        <div>
                            <span className="text-sm font-bold uppercase tracking-[0.2em] text-yellow-400">
                                What We Do
                            </span>

                            <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
                                Complete Solutions for Your Project
                            </h2>

                            <p className="mt-5 max-w-xl leading-8 text-gray-300">
                                Whether you are constructing a new property,
                                renovating an existing building, or improving
                                your water and plumbing infrastructure, our
                                team is ready to help turn your plans into
                                reality.
                            </p>

                            <Link
                                to="/services"
                                className="mt-8 inline-flex items-center gap-3 rounded-lg bg-yellow-500 px-6 py-3 font-bold text-slate-950 transition hover:bg-yellow-400"
                            >
                                Explore Our Services
                                <FaArrowRight />
                            </Link>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm">
                                <FaHardHat className="text-3xl text-yellow-400" />
                                <h3 className="mt-4 font-bold text-white">
                                    Construction
                                </h3>
                                <p className="mt-2 text-sm leading-6 text-gray-400">
                                    Building and renovation solutions.
                                </p>
                            </div>

                            <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm">
                                <FaTools className="text-3xl text-yellow-400" />
                                <h3 className="mt-4 font-bold text-white">
                                    Plumbing
                                </h3>
                                <p className="mt-2 text-sm leading-6 text-gray-400">
                                    Professional plumbing installations.
                                </p>
                            </div>

                            <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm">
                                <FaWater className="text-3xl text-yellow-400" />
                                <h3 className="mt-4 font-bold text-white">
                                    Water Systems
                                </h3>
                                <p className="mt-2 text-sm leading-6 text-gray-400">
                                    Reliable water supply solutions.
                                </p>
                            </div>

                            <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm">
                                <FaShieldAlt className="text-3xl text-yellow-400" />
                                <h3 className="mt-4 font-bold text-white">
                                    Engineering
                                </h3>
                                <p className="mt-2 text-sm leading-6 text-gray-400">
                                    Practical technical solutions.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-yellow-500">
                <div className="mx-auto max-w-7xl px-6 py-16 text-center sm:px-8 lg:px-12">
                    <h2 className="text-3xl font-extrabold text-slate-950 sm:text-4xl">
                        Have a Project in Mind?
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-800">
                        Let's discuss your construction, plumbing, water, or
                        engineering requirements and find the right solution
                        for your project.
                    </p>

                    <Link
                        to="/contact"
                        className="mt-7 inline-flex items-center gap-3 rounded-lg bg-slate-950 px-7 py-3.5 font-bold text-white transition hover:bg-slate-800"
                    >
                        Contact Zion Building
                        <FaArrowRight />
                    </Link>
                </div>
            </section>
        </main>
    );
}
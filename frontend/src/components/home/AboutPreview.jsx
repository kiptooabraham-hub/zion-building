import { Link } from "react-router-dom";
import {
    ArrowRight,
    CheckCircle2,
    Building2,
    Users,
    Wrench,
    ShieldCheck,
} from "lucide-react";

export default function AboutPreview() {
    const highlights = [
        {
            icon: ShieldCheck,
            title: "Quality Work",
            description: "High standards on every project.",
        },
        {
            icon: Users,
            title: "Trusted Team",
            description: "Skilled professionals you can trust.",
        },
        {
            icon: Wrench,
            title: "Modern Solutions",
            description: "Modern equipment and techniques.",
        },
        {
            icon: Building2,
            title: "Customer Focus",
            description: "Your satisfaction comes first.",
        },
    ];

    return (
        <section className="relative py-24 lg:py-28 bg-white overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-blue-50 blur-3xl" />

                <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-yellow-50 blur-3xl" />
            </div>

            <div className="relative max-w-7xl mx-auto px-5 sm:px-6">

                <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

                    {/* Image Side */}
                    <div
                        data-aos="fade-right"
                        className="relative"
                    >
                        {/* Main image */}
                        <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                            <img
                                src="/images/about.jpg"
                                alt="Zion Building construction project"
                                className="w-full h-[380px] sm:h-[460px] lg:h-[520px] object-cover transition-transform duration-700 hover:scale-105"
                            />

                            {/* Image overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />

                            {/* Image label */}
                            <div className="absolute bottom-6 left-6 right-6">
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 backdrop-blur-sm text-blue-800 text-sm font-bold shadow-lg">
                                    <Building2 size={16} />
                                    Construction & Engineering
                                </div>
                            </div>
                        </div>

                        {/* Experience badge */}
                        <div className="absolute -bottom-7 -right-4 sm:-right-7 bg-blue-800 text-white rounded-2xl shadow-2xl p-6 sm:p-7 border-4 border-white">
                            <p className="text-4xl sm:text-5xl font-black leading-none">
                                5+
                            </p>

                            <p className="text-xs sm:text-sm text-blue-100 mt-2 font-medium">
                                Years of Experience
                            </p>
                        </div>

                        {/* Decorative square */}
                        <div className="absolute -top-5 -left-5 w-20 h-20 border-8 border-yellow-400/80 rounded-2xl -z-0" />
                    </div>

                    {/* Content Side */}
                    <div data-aos="fade-left">

                        {/* Eyebrow */}
                        <div className="flex items-center gap-3">
                            <span className="w-10 h-1 bg-yellow-500 rounded-full" />

                            <p className="text-yellow-600 font-bold uppercase tracking-[0.18em] text-xs sm:text-sm">
                                About Zion Building
                            </p>
                        </div>

                        {/* Heading */}
                        <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mt-5 leading-[1.1] tracking-tight">
                            Building Kenya's Future With{" "}
                            <span className="text-blue-700">
                                Quality & Excellence
                            </span>
                        </h2>

                        {/* Intro */}
                        <p className="text-gray-600 leading-8 mt-7">
                            Zion Building & Plumbing Technology is a trusted
                            Kenyan construction company providing professional
                            building, plumbing, renovation and engineering
                            solutions.
                        </p>

                        <p className="text-gray-600 leading-8 mt-4">
                            From residential developments to commercial
                            projects, we combine experienced professionals,
                            quality materials and modern construction
                            techniques to deliver reliable results.
                        </p>

                        {/* Highlights */}
                        <div className="grid sm:grid-cols-2 gap-x-6 gap-y-6 mt-9">

                            {highlights.map((item, index) => {
                                const Icon = item.icon;

                                return (
                                    <div
                                        key={item.title}
                                        data-aos="fade-up"
                                        data-aos-delay={index * 100}
                                        className="group flex items-start gap-4"
                                    >
                                        <div className="shrink-0 w-11 h-11 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center group-hover:bg-blue-700 group-hover:text-white transition-all duration-300">
                                            <Icon
                                                size={20}
                                                strokeWidth={2}
                                            />
                                        </div>

                                        <div>
                                            <h4 className="font-bold text-gray-900">
                                                {item.title}
                                            </h4>

                                            <p className="text-sm text-gray-500 mt-1 leading-6">
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}

                        </div>

                        {/* CTA */}
                        <div className="flex flex-col sm:flex-row gap-4 mt-10">

                            <Link
                                to="/about"
                                className="group inline-flex items-center justify-center gap-3 bg-blue-700 hover:bg-blue-800 text-white font-bold px-7 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                            >
                                Discover More

                                <ArrowRight
                                    size={18}
                                    className="group-hover:translate-x-1 transition-transform"
                                />
                            </Link>

                            <Link
                                to="/contact"
                                className="inline-flex items-center justify-center gap-3 border-2 border-gray-200 hover:border-blue-700 hover:text-blue-700 text-gray-800 font-bold px-7 py-4 rounded-xl transition-all duration-300"
                            >
                                Talk To Us
                            </Link>

                        </div>

                        {/* Trust note */}
                        <div className="flex items-center gap-2 mt-7 text-sm text-gray-500">
                            <CheckCircle2
                                size={18}
                                className="text-green-600"
                            />

                            <span>
                                Professional service from planning to completion
                            </span>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
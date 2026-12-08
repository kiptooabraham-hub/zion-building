import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    FaArrowRight,
    FaBuilding,
    FaCheckCircle,
    FaChevronRight,
    FaClock,
    FaHardHat,
    FaHome,
    FaLightbulb,
    FaPhoneAlt,
    FaTools,
    FaWater,
} from "react-icons/fa";
import { getServices } from "../services/services";

const serviceIcons = {
    residential: FaHome,
    commercial: FaBuilding,
    plumbing: FaTools,
    water: FaWater,
    borehole: FaWater,
    civil: FaHardHat,
    renovation: FaTools,
    engineering: FaTools,
    consultancy: FaLightbulb,
};

function getServiceIcon(title = "") {
    const value = title.toLowerCase();

    if (value.includes("residential")) return serviceIcons.residential;
    if (value.includes("commercial")) return serviceIcons.commercial;
    if (value.includes("plumbing")) return serviceIcons.plumbing;
    if (value.includes("water")) return serviceIcons.water;
    if (value.includes("borehole")) return serviceIcons.borehole;
    if (value.includes("civil")) return serviceIcons.civil;
    if (value.includes("renovation")) return serviceIcons.renovation;
    if (value.includes("engineering")) return serviceIcons.engineering;
    if (value.includes("consultancy")) return serviceIcons.consultancy;

    return FaHardHat;
}

export default function Services() {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        loadServices();
    }, []);

    async function loadServices() {
        try {
            setError("");

            const response = await getServices();

            const data = Array.isArray(response?.data)
                ? response.data
                : Array.isArray(response)
                    ? response
                    : [];

            setServices(data);
        } catch (err) {
            console.error("Failed to load services:", err);
            setError("We couldn't load our services right now.");
        } finally {
            setLoading(false);
        }
    }

    const featuredServices = services.filter((service) => service.featured);
    const regularServices = services.filter((service) => !service.featured);

    return (
        <main className="bg-white text-slate-900 overflow-hidden">
            {/* =========================================================
                HERO
            ========================================================== */}
            <section className="relative isolate bg-slate-950 text-white">
                <div className="absolute inset-0 -z-10">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(37,99,235,0.28),transparent_35%),radial-gradient(circle_at_85%_80%,rgba(14,165,233,0.16),transparent_30%)]" />

                    <div
                        className="absolute inset-0 opacity-[0.07]"
                        style={{
                            backgroundImage:
                                "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
                            backgroundSize: "50px 50px",
                        }}
                    />
                </div>

                <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
                    <div className="min-h-[620px] lg:min-h-[680px] flex items-center py-24 lg:py-28">
                        <div className="grid lg:grid-cols-[1.15fr_.85fr] gap-14 lg:gap-20 items-center w-full">
                            <div>
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/5 text-blue-300 text-xs sm:text-sm font-bold uppercase tracking-[0.16em] mb-7">
                                    <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                                    What We Do
                                </div>

                                <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tight leading-[1.02] max-w-4xl">
                                    Building solutions
                                    <span className="block text-blue-400">
                                        that stand the test of time.
                                    </span>
                                </h1>

                                <p className="mt-7 text-base sm:text-lg lg:text-xl text-slate-300 leading-8 max-w-2xl">
                                    From new homes and commercial buildings to
                                    plumbing, water systems and renovations,
                                    Zion Building delivers practical solutions
                                    with quality workmanship and dependable
                                    project execution.
                                </p>

                                <div className="flex flex-col sm:flex-row gap-3 mt-9">
                                    <Link
                                        to="/quote"
                                        className="inline-flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition shadow-xl shadow-blue-950/30"
                                    >
                                        Request a Quote
                                        <FaArrowRight className="text-sm" />
                                    </Link>

                                    <Link
                                        to="/contact"
                                        className="inline-flex items-center justify-center gap-3 px-6 py-4 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-white font-bold transition"
                                    >
                                        Talk to Our Team
                                        <FaPhoneAlt className="text-sm" />
                                    </Link>
                                </div>
                            </div>

                            {/* Hero visual */}
                            <div className="hidden lg:block">
                                <div className="relative">
                                    <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-blue-500/20 blur-3xl" />
                                    <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full bg-cyan-400/10 blur-3xl" />

                                    <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.06] backdrop-blur-sm p-4 shadow-2xl">
                                        <div className="rounded-[1.5rem] border border-white/10 bg-slate-900 p-7">
                                            <div className="flex items-center justify-between mb-10">
                                                <div>
                                                    <p className="text-xs uppercase tracking-[0.18em] text-slate-500 font-bold">
                                                        Zion Building
                                                    </p>
                                                    <p className="text-lg font-bold mt-1">
                                                        Our Expertise
                                                    </p>
                                                </div>

                                                <div className="w-12 h-12 rounded-xl bg-blue-600/15 text-blue-400 flex items-center justify-center">
                                                    <FaHardHat />
                                                </div>
                                            </div>

                                            <div className="space-y-4">
                                                {[
                                                    "Construction",
                                                    "Plumbing",
                                                    "Water Systems",
                                                    "Renovation",
                                                    "Engineering",
                                                ].map((item, index) => (
                                                    <div
                                                        key={item}
                                                        className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.04] border border-white/[0.06]"
                                                    >
                                                        <span className="text-xs font-black text-blue-400 w-6">
                                                            0{index + 1}
                                                        </span>

                                                        <span className="font-semibold text-slate-200">
                                                            {item}
                                                        </span>

                                                        <FaChevronRight className="ml-auto text-xs text-slate-600" />
                                                    </div>
                                                ))}
                                            </div>

                                            <div className="mt-7 pt-6 border-t border-white/10 flex items-center justify-between">
                                                <span className="text-sm text-slate-500">
                                                    Built with purpose
                                                </span>
                                                <span className="text-sm font-bold text-blue-400">
                                                    Since 2010+
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom stats */}
                <div className="border-t border-white/10">
                    <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-2 md:grid-cols-4">
                            {[
                                ["11+", "Service areas"],
                                ["Quality", "Driven workmanship"],
                                ["Reliable", "Project delivery"],
                                ["Client-first", "Approach"],
                            ].map(([value, label]) => (
                                <div
                                    key={label}
                                    className="px-4 sm:px-6 py-6 border-r border-white/10 last:border-r-0"
                                >
                                    <p className="text-lg sm:text-xl font-black text-white">
                                        {value}
                                    </p>
                                    <p className="text-xs sm:text-sm text-slate-500 mt-1">
                                        {label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* =========================================================
                INTRO
            ========================================================== */}
            <section className="py-20 sm:py-24 lg:py-28">
                <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-[.8fr_1.2fr] gap-10 lg:gap-24 items-start">
                        <div>
                            <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-600">
                                Our expertise
                            </p>

                            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                                Everything you need to move your project forward.
                            </h2>
                        </div>

                        <div>
                            <p className="text-lg text-slate-600 leading-8">
                                A successful project requires more than
                                construction materials. It needs good planning,
                                skilled execution, reliable communication and
                                attention to detail.
                            </p>

                            <p className="mt-5 text-base text-slate-500 leading-7">
                                That's why our services are designed to cover
                                the important stages of your project — from
                                construction and plumbing to water systems,
                                renovation and engineering support.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* =========================================================
                SERVICES
            ========================================================== */}
            <section className="pb-20 sm:pb-24 lg:pb-28">
                <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-10">
                        <div>
                            <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-600">
                                What we offer
                            </p>

                            <h2 className="mt-3 text-3xl sm:text-4xl font-black tracking-tight">
                                Our services
                            </h2>
                        </div>

                        <p className="text-sm text-slate-500 max-w-md">
                            Professional solutions for residential,
                            commercial and infrastructure projects.
                        </p>
                    </div>

                    {loading ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {[1, 2, 3, 4, 5, 6].map((item) => (
                                <div
                                    key={item}
                                    className="h-72 rounded-3xl bg-slate-100 animate-pulse"
                                />
                            ))}
                        </div>
                    ) : error ? (
                        <div className="rounded-3xl border border-red-100 bg-red-50 p-8 text-center">
                            <p className="font-semibold text-red-700">
                                {error}
                            </p>

                            <button
                                type="button"
                                onClick={loadServices}
                                className="mt-5 inline-flex items-center justify-center px-5 py-3 rounded-xl bg-slate-900 text-white font-bold hover:bg-slate-800 transition"
                            >
                                Try Again
                            </button>
                        </div>
                    ) : services.length === 0 ? (
                        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-12 text-center">
                            <FaTools className="mx-auto text-3xl text-slate-400" />

                            <h3 className="mt-5 text-xl font-bold text-slate-800">
                                Services coming soon
                            </h3>

                            <p className="mt-2 text-slate-500">
                                Our service information will be available here
                                shortly.
                            </p>
                        </div>
                    ) : (
                        <>
                            {/* Featured */}
                            {featuredServices.length > 0 && (
                                <div className="grid lg:grid-cols-3 gap-6 mb-6">
                                    {featuredServices.map((service, index) => {
                                        const Icon = getServiceIcon(service.title);

                                        return (
                                            <article
                                                key={service.id}
                                                className="group relative min-h-[330px] rounded-3xl overflow-hidden bg-slate-950 text-white p-7 sm:p-8 flex flex-col justify-between transition duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-900/20"
                                            >
                                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(37,99,235,.25),transparent_38%)] opacity-70" />

                                                <div className="relative">
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-sm font-black text-blue-400">
                                                            0{index + 1}
                                                        </span>

                                                        <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center text-blue-300">
                                                            <Icon />
                                                        </div>
                                                    </div>

                                                    <h3 className="mt-10 text-2xl font-black leading-tight">
                                                        {service.title}
                                                    </h3>

                                                    <p className="mt-4 text-sm leading-6 text-slate-400">
                                                        {service.short_description}
                                                    </p>
                                                </div>

                                                <Link
                                                    to={`/services/${service.slug || service.id}`}
                                                    className="relative inline-flex items-center gap-2 text-sm font-bold text-blue-300 group-hover:text-white transition"
                                                >
                                                    Explore service
                                                    <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
                                                </Link>
                                            </article>
                                        );
                                    })}
                                </div>
                            )}

                            {/* Remaining */}
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {regularServices.map((service, index) => {
                                    const Icon = getServiceIcon(service.title);

                                    return (
                                        <article
                                            key={service.id}
                                            className="group rounded-3xl border border-slate-200 bg-white p-7 sm:p-8 min-h-[290px] flex flex-col justify-between transition duration-500 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/60"
                                        >
                                            <div>
                                                <div className="flex items-center justify-between">
                                                    <span className="text-sm font-black text-slate-300 group-hover:text-blue-500 transition">
                                                        {String(
                                                            featuredServices.length +
                                                                index +
                                                                1
                                                        ).padStart(2, "0")}
                                                    </span>

                                                    <div className="w-12 h-12 rounded-2xl bg-slate-100 group-hover:bg-blue-50 text-slate-500 group-hover:text-blue-600 flex items-center justify-center transition">
                                                        <Icon />
                                                    </div>
                                                </div>

                                                <h3 className="mt-8 text-xl font-black leading-snug text-slate-900">
                                                    {service.title}
                                                </h3>

                                                <p className="mt-3 text-sm leading-6 text-slate-500">
                                                    {service.short_description}
                                                </p>
                                            </div>

                                            <Link
                                                to={`/services/${service.slug || service.id}`}
                                                className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-slate-700 group-hover:text-blue-600 transition"
                                            >
                                                Learn more
                                                <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
                                            </Link>
                                        </article>
                                    );
                                })}
                            </div>
                        </>
                    )}
                </div>
            </section>

            {/* =========================================================
                WHY ZION
            ========================================================== */}
            <section className="py-20 sm:py-24 bg-slate-50 border-y border-slate-100">
                <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
                    <div className="max-w-2xl">
                        <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-600">
                            Why Zion
                        </p>

                        <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
                            We don't just build.
                            <span className="block text-blue-600">
                                We build with purpose.
                            </span>
                        </h2>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
                        {[
                            {
                                icon: FaCheckCircle,
                                title: "Quality workmanship",
                                text: "We focus on doing the work properly, with attention to the details that matter.",
                            },
                            {
                                icon: FaClock,
                                title: "Reliable delivery",
                                text: "Clear planning and organized execution help keep projects moving.",
                            },
                            {
                                icon: FaHardHat,
                                title: "Practical expertise",
                                text: "Our services bring construction, plumbing and engineering expertise together.",
                            },
                            {
                                icon: FaLightbulb,
                                title: "Client-focused",
                                text: "We listen to your needs and work toward solutions that fit your project.",
                            },
                        ].map(({ icon: Icon, title, text }) => (
                            <div
                                key={title}
                                className="bg-white rounded-2xl border border-slate-200 p-6"
                            >
                                <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                                    <Icon />
                                </div>

                                <h3 className="mt-6 font-black text-lg">
                                    {title}
                                </h3>

                                <p className="mt-3 text-sm text-slate-500 leading-6">
                                    {text}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* =========================================================
                PROCESS
            ========================================================== */}
            <section className="py-20 sm:py-24 lg:py-28">
                <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto">
                        <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-600">
                            How we work
                        </p>

                        <h2 className="mt-3 text-3xl sm:text-4xl font-black tracking-tight">
                            From idea to completed project
                        </h2>

                        <p className="mt-4 text-slate-500 leading-7">
                            A straightforward process designed to keep your
                            project clear, organized and moving forward.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-4 gap-6 mt-14">
                        {[
                            [
                                "01",
                                "Consultation",
                                "We understand your goals, needs and project requirements.",
                            ],
                            [
                                "02",
                                "Planning",
                                "We discuss the appropriate approach and scope for the work.",
                            ],
                            [
                                "03",
                                "Execution",
                                "Our team carries out the work with attention to quality and detail.",
                            ],
                            [
                                "04",
                                "Completion",
                                "We review the finished work and ensure the project meets expectations.",
                            ],
                        ].map(([number, title, text]) => (
                            <div key={number} className="relative">
                                <div className="text-5xl font-black text-slate-100">
                                    {number}
                                </div>

                                <h3 className="mt-3 text-lg font-black">
                                    {title}
                                </h3>

                                <p className="mt-3 text-sm text-slate-500 leading-6">
                                    {text}
                                </p>

                                {number !== "04" && (
                                    <div className="hidden md:block absolute top-8 left-[75%] w-full border-t border-dashed border-slate-200" />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* =========================================================
                CTA
            ========================================================== */}
            <section className="pb-20 sm:pb-24 lg:pb-28">
                <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
                    <div className="relative overflow-hidden rounded-[2rem] bg-slate-950 text-white px-6 sm:px-10 lg:px-16 py-14 sm:py-16">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(37,99,235,.3),transparent_35%)]" />

                        <div className="relative grid lg:grid-cols-[1fr_auto] gap-10 items-center">
                            <div className="max-w-2xl">
                                <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-400">
                                    Let's build something great
                                </p>

                                <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                                    Have a project in mind?
                                </h2>

                                <p className="mt-5 text-slate-400 leading-7">
                                    Tell us what you're planning and our team
                                    can help you determine the right way
                                    forward.
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                                <Link
                                    to="/quote"
                                    className="inline-flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 font-bold transition whitespace-nowrap"
                                >
                                    Request a Quote
                                    <FaArrowRight className="text-sm" />
                                </Link>

                                <Link
                                    to="/contact"
                                    className="inline-flex items-center justify-center gap-3 px-6 py-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 font-bold transition whitespace-nowrap"
                                >
                                    Contact Us
                                    <FaPhoneAlt className="text-sm" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}

import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
    FaArrowLeft,
    FaArrowRight,
    FaCheckCircle,
    FaClock,
    FaHardHat,
    FaLightbulb,
    FaPhoneAlt,
    FaQuoteRight,
    FaTools,
    FaWater,
} from "react-icons/fa";
import { getService, getServices } from "../services/services";

const serviceIcons = {
    residential: FaHardHat,
    commercial: FaBuildingIcon,
    plumbing: FaTools,
    water: FaWater,
    borehole: FaWater,
    civil: FaHardHat,
    renovation: FaTools,
    engineering: FaTools,
    consultancy: FaLightbulb,
};

function FaBuildingIcon() {
    return <FaHardHat />;
}

function getServiceIcon(title = "") {
    const value = title.toLowerCase();

    if (value.includes("residential")) return FaHardHat;
    if (value.includes("commercial")) return FaBuildingIcon;
    if (value.includes("plumbing")) return FaTools;
    if (value.includes("water")) return FaWater;
    if (value.includes("borehole")) return FaWater;
    if (value.includes("civil")) return FaHardHat;
    if (value.includes("renovation")) return FaTools;
    if (value.includes("engineering")) return FaTools;
    if (value.includes("consultancy")) return FaLightbulb;

    return FaHardHat;
}

function getServiceDescription(service) {
    return (
        service?.description ||
        service?.short_description ||
        "Professional solutions delivered with attention to quality, practical execution and your project requirements."
    );
}

export default function ServiceDetails() {
    const { slug } = useParams();
    const navigate = useNavigate();

    const [service, setService] = useState(null);
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        loadService();
    }, [slug]);

    async function loadService() {
        try {
            setLoading(true);
            setError("");

            const [serviceResponse, servicesResponse] = await Promise.all([
                getService(slug),
                getServices(),
            ]);

            const serviceData = serviceResponse?.data || serviceResponse;

            const servicesData = Array.isArray(servicesResponse?.data)
                ? servicesResponse.data
                : Array.isArray(servicesResponse)
                    ? servicesResponse
                    : [];

            setService(serviceData);
            setServices(servicesData);
        } catch (err) {
            console.error("Failed to load service:", err);
            setService(null);
            setError(
                err?.response?.status === 404
                    ? "The service you're looking for could not be found."
                    : "We couldn't load this service right now."
            );
        } finally {
            setLoading(false);
        }
    }

    const relatedServices = useMemo(() => {
        if (!service) return [];

        return services
            .filter((item) => item.id !== service.id)
            .slice(0, 3);
    }, [services, service]);

    if (loading) {
        return (
            <main className="min-h-screen bg-white">
                <section className="bg-slate-950 min-h-[520px] flex items-center">
                    <div className="max-w-7xl mx-auto w-full px-5 sm:px-6 lg:px-8">
                        <div className="animate-pulse">
                            <div className="h-4 w-32 bg-white/10 rounded mb-7" />
                            <div className="h-14 sm:h-20 w-full max-w-3xl bg-white/10 rounded mb-6" />
                            <div className="h-5 w-full max-w-2xl bg-white/10 rounded mb-3" />
                            <div className="h-5 w-2/3 max-w-2xl bg-white/10 rounded" />
                        </div>
                    </div>
                </section>

                <section className="py-20">
                    <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
                        <div className="grid lg:grid-cols-[1.2fr_.8fr] gap-12">
                            <div className="space-y-5 animate-pulse">
                                <div className="h-8 bg-slate-100 rounded w-2/3" />
                                <div className="h-5 bg-slate-100 rounded" />
                                <div className="h-5 bg-slate-100 rounded" />
                                <div className="h-5 bg-slate-100 rounded w-5/6" />
                            </div>

                            <div className="h-72 bg-slate-100 rounded-3xl animate-pulse" />
                        </div>
                    </div>
                </section>
            </main>
        );
    }

    if (error || !service) {
        return (
            <main className="min-h-[75vh] bg-white flex items-center justify-center px-5">
                <div className="text-center max-w-lg">
                    <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-2xl">
                        <FaTools />
                    </div>

                    <p className="mt-6 text-xs font-black uppercase tracking-[0.18em] text-blue-600">
                        Service unavailable
                    </p>

                    <h1 className="mt-3 text-3xl sm:text-4xl font-black text-slate-900">
                        We couldn't find that service
                    </h1>

                    <p className="mt-4 text-slate-500 leading-7">
                        {error ||
                            "The service may have been removed or the link may be incorrect."}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
                        <button
                            type="button"
                            onClick={() => navigate("/services")}
                            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-950 text-white font-bold hover:bg-slate-800 transition"
                        >
                            <FaArrowLeft className="text-sm" />
                            Back to Services
                        </button>

                        <Link
                            to="/contact"
                            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition"
                        >
                            Contact Us
                        </Link>
                    </div>
                </div>
            </main>
        );
    }

    const Icon = getServiceIcon(service.title);
    const description = getServiceDescription(service);

    return (
        <main className="bg-white text-slate-900 overflow-hidden">
            {/* HERO */}
            <section className="relative isolate bg-slate-950 text-white">
                <div className="absolute inset-0 -z-10">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(37,99,235,.28),transparent_34%),radial-gradient(circle_at_90%_85%,rgba(14,165,233,.15),transparent_32%)]" />

                    <div
                        className="absolute inset-0 opacity-[0.06]"
                        style={{
                            backgroundImage:
                                "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
                            backgroundSize: "50px 50px",
                        }}
                    />
                </div>

                <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
                    <div className="py-12 sm:py-16 lg:py-20">
                        <Link
                            to="/services"
                            className="inline-flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-white transition"
                        >
                            <FaArrowLeft className="text-xs" />
                            All Services
                        </Link>

                        <div className="grid lg:grid-cols-[1fr_360px] gap-12 lg:gap-20 items-center mt-12">
                            <div>
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-400/20 bg-blue-400/10 text-blue-300 text-xs font-black uppercase tracking-[0.16em]">
                                    <span className="w-2 h-2 rounded-full bg-blue-400" />
                                    Our Expertise
                                </div>

                                <h1 className="mt-7 text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05] max-w-4xl">
                                    {service.title}
                                </h1>

                                <p className="mt-7 text-base sm:text-lg text-slate-300 leading-8 max-w-3xl">
                                    {service.short_description || description}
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
                                        className="inline-flex items-center justify-center gap-3 px-6 py-4 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 font-bold transition"
                                    >
                                        Talk to Our Team
                                        <FaPhoneAlt className="text-sm" />
                                    </Link>
                                </div>
                            </div>

                            <div>
                                <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.05] p-4">
                                    <div className="rounded-[1.5rem] bg-slate-900 border border-white/10 p-8">
                                        <div className="w-20 h-20 rounded-3xl bg-blue-600/15 border border-blue-400/10 text-blue-400 flex items-center justify-center text-3xl">
                                            <Icon />
                                        </div>

                                        <p className="mt-10 text-xs uppercase tracking-[0.18em] font-black text-slate-500">
                                            Zion Building
                                        </p>

                                        <h2 className="mt-2 text-2xl font-black">
                                            Built with purpose.
                                        </h2>

                                        <p className="mt-4 text-sm text-slate-400 leading-6">
                                            Practical expertise, quality
                                            workmanship and dependable project
                                            execution.
                                        </p>

                                        <div className="mt-7 pt-6 border-t border-white/10 flex items-center gap-3">
                                            <FaCheckCircle className="text-blue-400" />
                                            <span className="text-sm font-semibold text-slate-300">
                                                Professional service delivery
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SERVICE OVERVIEW */}
            <section className="py-20 sm:py-24 lg:py-28">
                <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-[1.15fr_.85fr] gap-12 lg:gap-24 items-start">
                        <div>
                            <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-600">
                                Service overview
                            </p>

                            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                                The right approach makes all the difference.
                            </h2>

                            <div className="mt-7 space-y-5 text-slate-600 leading-8">
                                {description
                                    .split(/\n+/)
                                    .filter(Boolean)
                                    .map((paragraph, index) => (
                                        <p key={index}>{paragraph}</p>
                                    ))}
                            </div>
                        </div>

                        <div className="rounded-3xl bg-slate-50 border border-slate-200 p-7 sm:p-8">
                            <p className="text-xs font-black uppercase tracking-[0.18em] text-slate-400">
                                What you can expect
                            </p>

                            <div className="mt-7 space-y-5">
                                {[
                                    [
                                        FaCheckCircle,
                                        "Quality-focused execution",
                                    ],
                                    [
                                        FaHardHat,
                                        "Experienced practical approach",
                                    ],
                                    [
                                        FaClock,
                                        "Organized project delivery",
                                    ],
                                    [
                                        FaLightbulb,
                                        "Solutions tailored to your needs",
                                    ],
                                ].map(([ItemIcon, text]) => (
                                    <div
                                        key={text}
                                        className="flex items-start gap-4"
                                    >
                                        <div className="w-10 h-10 shrink-0 rounded-xl bg-white border border-slate-200 text-blue-600 flex items-center justify-center">
                                            <ItemIcon className="text-sm" />
                                        </div>

                                        <div>
                                            <p className="font-bold text-slate-800">
                                                {text}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* WHY ZION */}
            <section className="py-20 sm:py-24 bg-slate-50 border-y border-slate-100">
                <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-[.8fr_1.2fr] gap-12 lg:gap-24">
                        <div>
                            <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-600">
                                Why choose Zion
                            </p>

                            <h2 className="mt-4 text-3xl sm:text-4xl font-black tracking-tight">
                                More than a service.
                                <span className="block text-blue-600">
                                    A dependable partner.
                                </span>
                            </h2>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-5">
                            {[
                                {
                                    number: "01",
                                    title: "Clear communication",
                                    text: "We keep project requirements and expectations clear from the beginning.",
                                },
                                {
                                    number: "02",
                                    title: "Practical solutions",
                                    text: "We focus on solutions that make sense for the actual project and its requirements.",
                                },
                                {
                                    number: "03",
                                    title: "Attention to detail",
                                    text: "Quality is built into the way we approach planning and execution.",
                                },
                                {
                                    number: "04",
                                    title: "Client-focused",
                                    text: "Your goals remain central throughout the project journey.",
                                },
                            ].map((item) => (
                                <div
                                    key={item.number}
                                    className="bg-white rounded-2xl border border-slate-200 p-6"
                                >
                                    <span className="text-sm font-black text-blue-600">
                                        {item.number}
                                    </span>

                                    <h3 className="mt-5 text-lg font-black">
                                        {item.title}
                                    </h3>

                                    <p className="mt-3 text-sm text-slate-500 leading-6">
                                        {item.text}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* PROCESS */}
            <section className="py-20 sm:py-24 lg:py-28">
                <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
                    <div className="max-w-2xl">
                        <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-600">
                            Our process
                        </p>

                        <h2 className="mt-4 text-3xl sm:text-4xl font-black tracking-tight">
                            A straightforward way to get started.
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-4 gap-6 mt-12">
                        {[
                            [
                                "01",
                                "Tell us about it",
                                "Share your project requirements and what you want to achieve.",
                            ],
                            [
                                "02",
                                "Discuss the scope",
                                "We understand the work involved and the best approach for your needs.",
                            ],
                            [
                                "03",
                                "Plan the work",
                                "We agree on the project direction and prepare for execution.",
                            ],
                            [
                                "04",
                                "Get it done",
                                "Our team moves forward with the agreed work and quality expectations.",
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

            {/* RELATED SERVICES */}
            {relatedServices.length > 0 && (
                <section className="pb-20 sm:pb-24">
                    <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
                        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-8">
                            <div>
                                <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-600">
                                    Explore more
                                </p>

                                <h2 className="mt-3 text-3xl font-black tracking-tight">
                                    Related services
                                </h2>
                            </div>

                            <Link
                                to="/services"
                                className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 hover:text-blue-600 transition"
                            >
                                View all services
                                <FaArrowRight className="text-xs" />
                            </Link>
                        </div>

                        <div className="grid md:grid-cols-3 gap-6">
                            {relatedServices.map((item) => {
                                const RelatedIcon = getServiceIcon(item.title);

                                return (
                                    <Link
                                        key={item.id}
                                        to={`/services/${item.slug || item.id}`}
                                        className="group rounded-3xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/60"
                                    >
                                        <div className="flex items-center justify-between">
                                            <div className="w-12 h-12 rounded-2xl bg-slate-100 group-hover:bg-blue-50 text-slate-500 group-hover:text-blue-600 flex items-center justify-center transition">
                                                <RelatedIcon />
                                            </div>

                                            <FaArrowRight className="text-sm text-slate-300 group-hover:text-blue-600 group-hover:translate-x-1 transition" />
                                        </div>

                                        <h3 className="mt-7 text-xl font-black">
                                            {item.title}
                                        </h3>

                                        <p className="mt-3 text-sm text-slate-500 leading-6">
                                            {item.short_description}
                                        </p>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                </section>
            )}

            {/* CTA */}
            <section className="pb-20 sm:pb-24 lg:pb-28">
                <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
                    <div className="relative overflow-hidden rounded-[2rem] bg-slate-950 text-white px-6 sm:px-10 lg:px-16 py-14 sm:py-16">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(37,99,235,.3),transparent_35%)]" />

                        <div className="relative grid lg:grid-cols-[1fr_auto] gap-10 items-center">
                            <div className="max-w-2xl">
                                <div className="flex items-center gap-2 text-blue-400 text-sm font-bold">
                                    <FaQuoteRight />
                                    <span>Ready to get started?</span>
                                </div>

                                <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                                    Let's talk about your project.
                                </h2>

                                <p className="mt-5 text-slate-400 leading-7">
                                    Tell us what you're planning and we'll help
                                    you determine the right way forward.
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
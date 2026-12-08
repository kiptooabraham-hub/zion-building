import { useEffect, useState } from "react";
import {
    FaArrowRight,
    FaCheckCircle,
    FaEnvelope,
    FaHardHat,
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaPaperPlane,
    FaShieldAlt,
    FaTools,
    FaWhatsapp,
} from "react-icons/fa";

import { submitQuote } from "../services/quote";
import { getServices } from "../services/services";
import SuccessModal from "../components/common/SuccessModal";

export default function Quote() {
    const [services, setServices] = useState([]);
    const [loadingServices, setLoadingServices] = useState(true);
    const [loading, setLoading] = useState(false);
    const [successOpen, setSuccessOpen] = useState(false);
    const [error, setError] = useState("");

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        service: "",
        location: "",
        description: "",
    });

    useEffect(() => {
        loadServices();
    }, []);

    async function loadServices() {
        try {
            const response = await getServices();

            setServices(response?.data || []);
        } catch (err) {
            console.error("Failed to load services:", err);
        } finally {
            setLoadingServices(false);
        }
    }

    function handleChange(e) {
        const { name, value } = e.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));

        if (error) {
            setError("");
        }
    }

    async function handleSubmit(e) {
        e.preventDefault();

        setLoading(true);
        setError("");

        try {
            await submitQuote(form);

            setSuccessOpen(true);

            setForm({
                name: "",
                email: "",
                phone: "",
                service: "",
                location: "",
                description: "",
            });
        } catch (err) {
            console.error("Quote submission failed:", err);

            const validationErrors = err?.response?.data?.errors;

            if (validationErrors) {
                const firstError = Object.values(validationErrors)
                    .flat()
                    .find(Boolean);

                setError(
                    firstError ||
                        "Please check the information you entered and try again."
                );
            } else {
                setError(
                    err?.response?.data?.message ||
                        "Unable to submit your quotation request. Please try again."
                );
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="bg-slate-50 overflow-hidden">
            {/* =========================================================
                HERO
            ========================================================== */}
            <section className="relative bg-slate-950 text-white">
                <div className="absolute inset-0 opacity-10">
                    <div
                        className="absolute inset-0"
                        style={{
                            backgroundImage:
                                "linear-gradient(rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.18) 1px, transparent 1px)",
                            backgroundSize: "42px 42px",
                        }}
                    />
                </div>

                <div className="absolute -top-32 -right-32 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-blue-600/20 blur-3xl" />
                <div className="absolute -bottom-32 -left-32 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-cyan-500/10 blur-3xl" />

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="min-h-[430px] sm:min-h-[480px] flex items-center py-20 sm:py-24">
                        <div className="max-w-3xl">
                            <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs sm:text-sm font-semibold text-blue-300 mb-6">
                                <FaHardHat />
                                PROFESSIONAL CONSTRUCTION SERVICES
                            </div>

                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight">
                                Let's Build Something
                                <span className="block text-blue-400">
                                    Great Together.
                                </span>
                            </h1>

                            <p className="mt-6 text-base sm:text-lg lg:text-xl leading-8 text-slate-300 max-w-2xl">
                                Tell us what you need and our team will review
                                your project and get back to you with a
                                professional quotation.
                            </p>

                            <div className="mt-8 flex flex-col sm:flex-row gap-3">
                                <a
                                    href="#quote-form"
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 px-6 py-3.5 font-bold transition shadow-lg shadow-blue-600/20"
                                >
                                    Request a Quote
                                    <FaArrowRight className="text-sm" />
                                </a>

                                <a
                                    href="https://wa.me/254113975065"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 px-6 py-3.5 font-bold transition"
                                >
                                    <FaWhatsapp />
                                    WhatsApp Us
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* =========================================================
                TRUST STRIP
            ========================================================== */}
            <section className="relative -mt-10 sm:-mt-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 sm:grid-cols-3 bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden">
                        <div className="flex items-center gap-4 p-5 sm:p-6 border-b sm:border-b-0 sm:border-r border-slate-100">
                            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                                <FaTools />
                            </div>
                            <div>
                                <p className="font-bold text-slate-900">
                                    Professional Team
                                </p>
                                <p className="text-sm text-slate-500 mt-1">
                                    Skilled construction experts
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 p-5 sm:p-6 border-b sm:border-b-0 sm:border-r border-slate-100">
                            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                                <FaShieldAlt />
                            </div>
                            <div>
                                <p className="font-bold text-slate-900">
                                    Quality Focused
                                </p>
                                <p className="text-sm text-slate-500 mt-1">
                                    Built with care and precision
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 p-5 sm:p-6">
                            <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center shrink-0">
                                <FaCheckCircle />
                            </div>
                            <div>
                                <p className="font-bold text-slate-900">
                                    Free Consultation
                                </p>
                                <p className="text-sm text-slate-500 mt-1">
                                    Let's discuss your project
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* =========================================================
                QUOTE FORM
            ========================================================== */}
            <section
                id="quote-form"
                className="py-16 sm:py-20 lg:py-24"
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-12 items-start">
                        {/* LEFT INFORMATION */}
                        <div className="lg:sticky lg:top-8">
                            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-600">
                                Request a Quote
                            </p>

                            <h2 className="mt-3 text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
                                Tell Us About Your Project
                            </h2>

                            <p className="mt-5 text-slate-600 leading-7">
                                Give us a few details about your project. The
                                more information you provide, the better we can
                                understand what you need.
                            </p>

                            <div className="mt-8 space-y-4">
                                <div className="flex gap-4">
                                    <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                                        <FaPhoneAlt />
                                    </div>

                                    <div>
                                        <p className="text-sm text-slate-400">
                                            Call us
                                        </p>
                                        <a
                                            href="tel:+254113975065"
                                            className="font-semibold text-slate-800 hover:text-blue-600 transition"
                                        >
                                            +254 113 975 065
                                        </a>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                                        <FaEnvelope />
                                    </div>

                                    <div>
                                        <p className="text-sm text-slate-400">
                                            Email us
                                        </p>
                                        <a
                                            href="mailto:info@zionbuilding.co.ke"
                                            className="font-semibold text-slate-800 hover:text-blue-600 transition break-all"
                                        >
                                            info@zionbuilding.co.ke
                                        </a>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                                        <FaMapMarkerAlt />
                                    </div>

                                    <div>
                                        <p className="text-sm text-slate-400">
                                            Our location
                                        </p>
                                        <p className="font-semibold text-slate-800">
                                            Nairobi, Kenya
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 rounded-2xl bg-slate-900 p-5 sm:p-6 text-white">
                                <div className="flex items-start gap-4">
                                    <div className="w-11 h-11 rounded-xl bg-blue-600 flex items-center justify-center shrink-0">
                                        <FaWhatsapp />
                                    </div>

                                    <div>
                                        <h3 className="font-bold">
                                            Need a quick response?
                                        </h3>

                                        <p className="text-sm text-slate-300 mt-1 leading-6">
                                            Chat with our team directly on
                                            WhatsApp.
                                        </p>

                                        <a
                                            href="https://wa.me/254113975065"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 mt-4 text-sm font-bold text-blue-300 hover:text-white transition"
                                        >
                                            Start a conversation
                                            <FaArrowRight className="text-xs" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* FORM */}
                        <div className="bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden">
                            <div className="p-5 sm:p-7 lg:p-8 border-b border-slate-100">
                                <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                                    Project Information
                                </h3>

                                <p className="text-sm text-slate-500 mt-1">
                                    Fields marked with * are required.
                                </p>
                            </div>

                            <form
                                onSubmit={handleSubmit}
                                className="p-5 sm:p-7 lg:p-8"
                            >
                                {error && (
                                    <div
                                        role="alert"
                                        className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-4 text-sm text-red-700"
                                    >
                                        {error}
                                    </div>
                                )}

                                <div className="grid sm:grid-cols-2 gap-5">
                                    {/* NAME */}
                                    <div>
                                        <label
                                            htmlFor="name"
                                            className="block text-sm font-semibold text-slate-700 mb-2"
                                        >
                                            Full Name{" "}
                                            <span className="text-red-500">
                                                *
                                            </span>
                                        </label>

                                        <input
                                            id="name"
                                            type="text"
                                            name="name"
                                            value={form.name}
                                            onChange={handleChange}
                                            placeholder="e.g. John Kamau"
                                            autoComplete="name"
                                            required
                                            maxLength={255}
                                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                        />
                                    </div>

                                    {/* PHONE */}
                                    <div>
                                        <label
                                            htmlFor="phone"
                                            className="block text-sm font-semibold text-slate-700 mb-2"
                                        >
                                            Phone Number{" "}
                                            <span className="text-red-500">
                                                *
                                            </span>
                                        </label>

                                        <input
                                            id="phone"
                                            type="tel"
                                            name="phone"
                                            value={form.phone}
                                            onChange={handleChange}
                                            placeholder="e.g. 0712 345 678"
                                            autoComplete="tel"
                                            required
                                            maxLength={30}
                                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                        />
                                    </div>

                                    {/* EMAIL */}
                                    <div>
                                        <label
                                            htmlFor="email"
                                            className="block text-sm font-semibold text-slate-700 mb-2"
                                        >
                                            Email Address{" "}
                                            <span className="text-red-500">
                                                *
                                            </span>
                                        </label>

                                        <input
                                            id="email"
                                            type="email"
                                            name="email"
                                            value={form.email}
                                            onChange={handleChange}
                                            placeholder="you@example.com"
                                            autoComplete="email"
                                            required
                                            maxLength={255}
                                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                        />
                                    </div>

                                    {/* SERVICE */}
                                    <div>
                                        <label
                                            htmlFor="service"
                                            className="block text-sm font-semibold text-slate-700 mb-2"
                                        >
                                            Service Needed{" "}
                                            <span className="text-red-500">
                                                *
                                            </span>
                                        </label>

                                        <select
                                            id="service"
                                            name="service"
                                            value={form.service}
                                            onChange={handleChange}
                                            required
                                            disabled={loadingServices}
                                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 disabled:opacity-60"
                                        >
                                            <option value="">
                                                {loadingServices
                                                    ? "Loading services..."
                                                    : "Select a service"}
                                            </option>

                                            {services.map((service) => (
                                                <option
                                                    key={service.id}
                                                    value={service.title}
                                                >
                                                    {service.title}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* LOCATION */}
                                    <div className="sm:col-span-2">
                                        <label
                                            htmlFor="location"
                                            className="block text-sm font-semibold text-slate-700 mb-2"
                                        >
                                            Project Location{" "}
                                            <span className="text-red-500">
                                                *
                                            </span>
                                        </label>

                                        <input
                                            id="location"
                                            type="text"
                                            name="location"
                                            value={form.location}
                                            onChange={handleChange}
                                            placeholder="e.g. Nairobi, Kiambu, Nakuru..."
                                            required
                                            maxLength={255}
                                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                        />
                                    </div>

                                    {/* DESCRIPTION */}
                                    <div className="sm:col-span-2">
                                        <label
                                            htmlFor="description"
                                            className="block text-sm font-semibold text-slate-700 mb-2"
                                        >
                                            Project Details{" "}
                                            <span className="text-red-500">
                                                *
                                            </span>
                                        </label>

                                        <textarea
                                            id="description"
                                            name="description"
                                            value={form.description}
                                            onChange={handleChange}
                                            placeholder="Tell us about the work you need, the type of building, plumbing requirements, renovation, approximate size, or any other useful details..."
                                            rows={7}
                                            required
                                            className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                        />
                                    </div>
                                </div>

                                {/* SUBMIT */}
                                <div className="mt-6 pt-6 border-t border-slate-100">
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full inline-flex items-center justify-center gap-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 disabled:cursor-not-allowed px-6 py-4 text-white font-bold shadow-lg shadow-blue-600/20 transition"
                                    >
                                        {loading ? (
                                            <>
                                                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                Sending Request...
                                            </>
                                        ) : (
                                            <>
                                                <FaPaperPlane />
                                                Request My Free Quote
                                            </>
                                        )}
                                    </button>

                                    <p className="text-center text-xs text-slate-400 mt-4">
                                        Your information is used only to
                                        respond to your project enquiry.
                                    </p>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* =========================================================
                HOW IT WORKS
            ========================================================== */}
            <section className="py-16 sm:py-20 bg-white border-y border-slate-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto">
                        <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-600">
                            Simple Process
                        </p>

                        <h2 className="mt-3 text-3xl sm:text-4xl font-black text-slate-900">
                            What Happens Next?
                        </h2>

                        <p className="mt-4 text-slate-500 leading-7">
                            Getting started is simple. Send us your project
                            details and we'll take it from there.
                        </p>
                    </div>

                    <div className="mt-12 grid md:grid-cols-3 gap-6">
                        {[
                            {
                                number: "01",
                                title: "Send Your Request",
                                text: "Fill in the short form with your contact and project details.",
                            },
                            {
                                number: "02",
                                title: "Our Team Reviews",
                                text: "We'll review your requirements and contact you to discuss the project.",
                            },
                            {
                                number: "03",
                                title: "Receive Your Quote",
                                text: "After understanding your needs, we'll prepare the appropriate quotation.",
                            },
                        ].map((step) => (
                            <div
                                key={step.number}
                                className="relative rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-7"
                            >
                                <span className="text-5xl font-black text-blue-100">
                                    {step.number}
                                </span>

                                <h3 className="mt-4 text-xl font-bold text-slate-900">
                                    {step.title}
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-slate-500">
                                    {step.text}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* =========================================================
                BOTTOM CTA
            ========================================================== */}
            <section className="bg-blue-600 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7">
                        <div>
                            <h2 className="text-2xl sm:text-3xl font-black">
                                Have questions before requesting a quote?
                            </h2>

                            <p className="mt-2 text-blue-100">
                                Our team is ready to help you understand the
                                best solution for your project.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                            <a
                                href="tel:+254113975065"
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 font-bold text-blue-700 hover:bg-blue-50 transition"
                            >
                                <FaPhoneAlt />
                                Call Us
                            </a>

                            <a
                                href="https://wa.me/254113975065"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3.5 font-bold text-white hover:bg-blue-800 transition"
                            >
                                <FaWhatsapp />
                                WhatsApp
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <SuccessModal
                open={successOpen}
                title="Quote Submitted"
                message="Your quotation request has been received successfully. Our team will contact you shortly."
                onClose={() => setSuccessOpen(false)}
            />
        </main>
    );
}

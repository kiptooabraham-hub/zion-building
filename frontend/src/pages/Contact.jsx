import { useEffect, useMemo, useState } from "react";
import {
    FaPhoneAlt,
    FaEnvelope,
    FaMapMarkerAlt,
    FaPaperPlane,
    FaWhatsapp,
    FaClock,
    FaArrowRight,
    FaCheckCircle,
} from "react-icons/fa";

import api from "../services/api";
import { sendContact } from "../services/contact";
import SuccessModal from "../components/common/SuccessModal";

const emptyForm = {
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
};

const emptySettings = {
    company_name: "",
    company_tagline: "",
    company_email: "",
    company_phone: "",
    whatsapp: "",
    address: "",
    city: "",
    country: "",
    google_map: "",
    opening_hours: "",
};

export default function Contact() {
    const [form, setForm] = useState(emptyForm);

    const [settings, setSettings] = useState(emptySettings);
    const [settingsLoading, setSettingsLoading] = useState(true);

    const [loading, setLoading] = useState(false);
    const [successOpen, setSuccessOpen] = useState(false);
    const [error, setError] = useState("");

    /*
    |--------------------------------------------------------------------------
    | Load website settings
    |--------------------------------------------------------------------------
    */

    useEffect(() => {
        let mounted = true;

        async function loadSettings() {
            try {
                setSettingsLoading(true);

                const response = await api.get("/settings");

                const data =
                    response?.data?.data ??
                    response?.data ??
                    {};

                if (mounted) {
                    setSettings({
                        ...emptySettings,
                        ...data,
                    });
                }
            } catch (err) {
                console.error(
                    "Failed to load website settings:",
                    err
                );

                if (mounted) {
                    setSettings(emptySettings);
                }
            } finally {
                if (mounted) {
                    setSettingsLoading(false);
                }
            }
        }

        loadSettings();

        return () => {
            mounted = false;
        };
    }, []);

    /*
    |--------------------------------------------------------------------------
    | Contact information from admin settings
    |--------------------------------------------------------------------------
    */

    const phone = settings.company_phone?.trim() || "";
    const email = settings.company_email?.trim() || "";
    const whatsapp = settings.whatsapp?.trim() || "";
    const address = settings.address?.trim() || "";
    const city = settings.city?.trim() || "";
    const country = settings.country?.trim() || "";
    const googleMap = settings.google_map?.trim() || "";
    const openingHours = settings.opening_hours?.trim() || "";

    const companyName =
        settings.company_name?.trim() ||
        "Zion Building & Plumbing Technology";

    const location = useMemo(() => {
        return [city, country].filter(Boolean).join(", ");
    }, [city, country]);

    /*
    |--------------------------------------------------------------------------
    | WhatsApp URL
    |--------------------------------------------------------------------------
    */

    const whatsappUrl = useMemo(() => {
        if (!whatsapp) {
            return "";
        }

        const number = whatsapp.replace(/\D/g, "");

        return number
            ? `https://wa.me/${number}`
            : "";
    }, [whatsapp]);

    /*
    |--------------------------------------------------------------------------
    | Phone URL
    |--------------------------------------------------------------------------
    */

    const phoneUrl = useMemo(() => {
        if (!phone) {
            return "";
        }

        return `tel:${phone.replace(/[^\d+]/g, "")}`;
    }, [phone]);

    /*
    |--------------------------------------------------------------------------
    | Form handlers
    |--------------------------------------------------------------------------
    */

    function handleChange(e) {
        setForm((current) => ({
            ...current,
            [e.target.name]: e.target.value,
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
            await sendContact(form);

            setSuccessOpen(true);

            setForm(emptyForm);
        } catch (err) {
            console.error(
                "Contact form submission failed:",
                err
            );

            const validationErrors =
                err?.response?.data?.errors;

            if (validationErrors) {
                const firstError = Object.values(
                    validationErrors
                )?.[0]?.[0];

                setError(
                    firstError ||
                        "Please check your information and try again."
                );
            } else {
                setError(
                    err?.response?.data?.message ||
                        "Unable to send your message. Please try again."
                );
            }
        } finally {
            setLoading(false);
        }
    }

    /*
    |--------------------------------------------------------------------------
    | Loading helper
    |--------------------------------------------------------------------------
    */

    function ContactValue({ children, fallback = "Not available" }) {
        if (settingsLoading) {
            return (
                <span className="inline-block h-4 w-28 animate-pulse rounded bg-slate-200" />
            );
        }

        return children || (
            <span className="text-slate-400">
                {fallback}
            </span>
        );
    }

    return (
        <>
            <main className="overflow-hidden bg-slate-50 text-slate-900">
                {/* =========================================================
                    HERO
                ========================================================== */}

                <section className="relative bg-slate-950 text-white">
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl sm:h-96 sm:w-96" />

                        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />

                        <div className="absolute inset-0 opacity-[0.04]">
                            <div
                                className="absolute inset-0"
                                style={{
                                    backgroundImage:
                                        "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
                                    backgroundSize: "45px 45px",
                                }}
                            />
                        </div>
                    </div>

                    <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex min-h-[430px] items-center py-20 sm:min-h-[470px] sm:py-24">
                            <div className="max-w-3xl">
                                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-blue-300 sm:text-sm">
                                    <span className="h-2 w-2 animate-pulse rounded-full bg-blue-400" />

                                    Get In Touch
                                </div>

                                <h1 className="text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                                    Let's Build

                                    <span className="mt-2 block text-blue-400">
                                        Something Great
                                    </span>

                                    Together.
                                </h1>

                                <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
                                    Have a construction, plumbing,
                                    renovation, engineering, or
                                    consultation project in mind?
                                    Talk to our team and let's turn
                                    your idea into reality.
                                </p>

                                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                                    <a
                                        href="#contact-form"
                                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
                                    >
                                        Send an Enquiry

                                        <FaArrowRight className="text-xs" />
                                    </a>

                                    {whatsappUrl && (
                                        <a
                                            href={whatsappUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/10 px-6 py-3.5 font-semibold text-white transition hover:bg-white/15"
                                        >
                                            <FaWhatsapp className="text-lg text-green-400" />

                                            WhatsApp Us
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* =========================================================
                    CONTACT INFORMATION CARDS
                ========================================================== */}

                <section className="relative z-10 -mt-12 sm:-mt-16">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
                            {/* Phone */}

                            <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-lg shadow-slate-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-6">
                                <div className="flex items-start gap-4">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                                        <FaPhoneAlt />
                                    </div>

                                    <div className="min-w-0">
                                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                                            Call Us
                                        </p>

                                        <p className="mt-1 break-words text-sm font-bold text-slate-800 sm:text-base">
                                            {phone ? (
                                                <a
                                                    href={phoneUrl}
                                                    className="hover:text-blue-600"
                                                >
                                                    {phone}
                                                </a>
                                            ) : (
                                                <ContactValue />
                                            )}
                                        </p>

                                        <p className="mt-1 text-xs text-slate-500">
                                            Talk to our team
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Email */}

                            <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-lg shadow-slate-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-6">
                                <div className="flex items-start gap-4">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
                                        <FaEnvelope />
                                    </div>

                                    <div className="min-w-0">
                                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                                            Email Us
                                        </p>

                                        <p className="mt-1 break-all text-sm font-bold text-slate-800 sm:text-base">
                                            {email ? (
                                                <a
                                                    href={`mailto:${email}`}
                                                    className="hover:text-indigo-600"
                                                >
                                                    {email}
                                                </a>
                                            ) : (
                                                <ContactValue />
                                            )}
                                        </p>

                                        <p className="mt-1 text-xs text-slate-500">
                                            Send us an email
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Location */}

                            <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-lg shadow-slate-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-6">
                                <div className="flex items-start gap-4">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600 transition group-hover:bg-orange-500 group-hover:text-white">
                                        <FaMapMarkerAlt />
                                    </div>

                                    <div className="min-w-0">
                                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                                            Our Office
                                        </p>

                                        <p className="mt-1 text-sm font-bold text-slate-800 sm:text-base">
                                            {address || location ? (
                                                <>
                                                    {address && (
                                                        <span className="block">
                                                            {address}
                                                        </span>
                                                    )}

                                                    {location && (
                                                        <span className="block">
                                                            {location}
                                                        </span>
                                                    )}
                                                </>
                                            ) : (
                                                <ContactValue />
                                            )}
                                        </p>

                                        <p className="mt-1 text-xs text-slate-500">
                                            Serving our clients
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Opening Hours */}

                            <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-lg shadow-slate-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-6">
                                <div className="flex items-start gap-4">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition group-hover:bg-emerald-600 group-hover:text-white">
                                        <FaClock />
                                    </div>

                                    <div className="min-w-0">
                                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                                            Availability
                                        </p>

                                        <p className="mt-1 whitespace-pre-line text-sm font-bold text-slate-800 sm:text-base">
                                            {openingHours ? (
                                                openingHours
                                            ) : (
                                                <ContactValue />
                                            )}
                                        </p>

                                        <p className="mt-1 text-xs text-slate-500">
                                            Contact us for assistance
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* =========================================================
                    MAIN CONTACT AREA
                ========================================================== */}

                <section
                    id="contact-form"
                    className="py-16 sm:py-20 lg:py-24"
                >
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
                            {/* =================================================
                                FORM
                            ================================================== */}

                            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5">
                                <div className="border-b border-slate-100 px-5 py-6 sm:px-8 sm:py-8">
                                    <div className="flex items-start gap-4">
                                        <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 sm:flex">
                                            <FaPaperPlane />
                                        </div>

                                        <div>
                                            <p className="text-xs font-bold uppercase tracking-[0.15em] text-blue-600">
                                                Send an enquiry
                                            </p>

                                            <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
                                                Tell Us About Your Project
                                            </h2>

                                            <p className="mt-2 text-sm leading-6 text-slate-500">
                                                Fill in the form below
                                                and our team will get
                                                back to you.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-5 sm:p-8">
                                    {error && (
                                        <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
                                            <div className="mt-0.5 shrink-0">
                                                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-100 text-xs font-bold">
                                                    !
                                                </span>
                                            </div>

                                            <div>
                                                <p className="text-sm font-semibold">
                                                    Message could not be
                                                    sent
                                                </p>

                                                <p className="mt-1 text-sm">
                                                    {error}
                                                </p>
                                            </div>
                                        </div>
                                    )}

                                    <form
                                        onSubmit={handleSubmit}
                                        className="space-y-5"
                                    >
                                        {/* Name + Email */}

                                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                            <div>
                                                <label
                                                    htmlFor="name"
                                                    className="mb-2 block text-sm font-semibold text-slate-700"
                                                >
                                                    Full Name
                                                </label>

                                                <input
                                                    id="name"
                                                    type="text"
                                                    name="name"
                                                    placeholder="e.g. John Doe"
                                                    value={form.name}
                                                    onChange={handleChange}
                                                    required
                                                    autoComplete="name"
                                                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                                />
                                            </div>

                                            <div>
                                                <label
                                                    htmlFor="email"
                                                    className="mb-2 block text-sm font-semibold text-slate-700"
                                                >
                                                    Email Address
                                                </label>

                                                <input
                                                    id="email"
                                                    type="email"
                                                    name="email"
                                                    placeholder="you@example.com"
                                                    value={form.email}
                                                    onChange={handleChange}
                                                    required
                                                    autoComplete="email"
                                                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                                />
                                            </div>
                                        </div>

                                        {/* Phone + Subject */}

                                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                            <div>
                                                <label
                                                    htmlFor="phone"
                                                    className="mb-2 block text-sm font-semibold text-slate-700"
                                                >
                                                    Phone Number

                                                    <span className="ml-1 font-normal text-slate-400">
                                                        (Optional)
                                                    </span>
                                                </label>

                                                <input
                                                    id="phone"
                                                    type="tel"
                                                    name="phone"
                                                    placeholder="+254 7XX XXX XXX"
                                                    value={form.phone}
                                                    onChange={handleChange}
                                                    autoComplete="tel"
                                                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                                />
                                            </div>

                                            <div>
                                                <label
                                                    htmlFor="subject"
                                                    className="mb-2 block text-sm font-semibold text-slate-700"
                                                >
                                                    Subject
                                                </label>

                                                <input
                                                    id="subject"
                                                    type="text"
                                                    name="subject"
                                                    placeholder="How can we help?"
                                                    value={form.subject}
                                                    onChange={handleChange}
                                                    required
                                                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                                />
                                            </div>
                                        </div>

                                        {/* Message */}

                                        <div>
                                            <label
                                                htmlFor="message"
                                                className="mb-2 block text-sm font-semibold text-slate-700"
                                            >
                                                Your Message
                                            </label>

                                            <textarea
                                                id="message"
                                                name="message"
                                                rows={6}
                                                placeholder="Tell us about your project, the service you need, your location, or any questions you may have..."
                                                value={form.message}
                                                onChange={handleChange}
                                                required
                                                className="min-h-[150px] w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 leading-6 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                            />
                                        </div>

                                        {/* Submit */}

                                        <div className="pt-1">
                                            <button
                                                type="submit"
                                                disabled={loading}
                                                className="inline-flex h-13 min-w-[190px] w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                                            >
                                                {loading ? (
                                                    <>
                                                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />

                                                        Sending...
                                                    </>
                                                ) : (
                                                    <>
                                                        <FaPaperPlane className="text-sm" />

                                                        Send Message
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>

                            {/* =================================================
                                RIGHT SIDE
                            ================================================== */}

                            <div className="space-y-6">
                                {/* Why Contact Us */}

                                <div className="relative overflow-hidden rounded-3xl bg-slate-950 p-6 text-white sm:p-8">
                                    <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-blue-600/20 blur-2xl" />

                                    <div className="relative">
                                        <span className="text-xs font-bold uppercase tracking-[0.15em] text-blue-400">
                                            Why Choose Zion
                                        </span>

                                        <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                                            Professional Solutions.

                                            <span className="block text-blue-400">
                                                Built to Last.
                                            </span>
                                        </h2>

                                        <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
                                            From the first consultation
                                            to project completion, we
                                            focus on quality
                                            workmanship, reliability,
                                            and solutions that meet
                                            your needs.
                                        </p>

                                        <div className="mt-6 space-y-4">
                                            {[
                                                "Quality construction workmanship",
                                                "Reliable plumbing solutions",
                                                "Professional project consultation",
                                                "Customer-focused service",
                                            ].map((item) => (
                                                <div
                                                    key={item}
                                                    className="flex items-start gap-3"
                                                >
                                                    <FaCheckCircle className="mt-0.5 shrink-0 text-blue-400" />

                                                    <span className="text-sm text-slate-200">
                                                        {item}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* WhatsApp CTA */}

                                {whatsappUrl && (
                                    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                                        <div className="flex items-start gap-4">
                                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50 text-xl text-green-600">
                                                <FaWhatsapp />
                                            </div>

                                            <div>
                                                <h3 className="text-lg font-bold text-slate-900">
                                                    Prefer WhatsApp?
                                                </h3>

                                                <p className="mt-1 text-sm leading-6 text-slate-500">
                                                    Send us a quick
                                                    message and speak
                                                    directly with our
                                                    team.
                                                </p>
                                            </div>
                                        </div>

                                        <a
                                            href={whatsappUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 font-semibold text-white transition hover:bg-green-700"
                                        >
                                            Chat on WhatsApp

                                            <FaArrowRight className="text-xs" />
                                        </a>
                                    </div>
                                )}

                                {/* Map */}

                                <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                                    <div className="relative flex h-64 items-center justify-center bg-slate-200 sm:h-72">
                                        <div className="absolute inset-0 bg-gradient-to-br from-slate-200 via-slate-100 to-slate-300" />

                                        <div className="relative px-6 text-center">
                                            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-xl text-white shadow-lg shadow-blue-600/20">
                                                <FaMapMarkerAlt />
                                            </div>

                                            <h3 className="mt-4 font-bold text-slate-800">
                                                {companyName}
                                            </h3>

                                            <p className="mt-1 text-sm text-slate-500">
                                                {address || location ? (
                                                    <>
                                                        {address}

                                                        {address &&
                                                            location &&
                                                            ", "}

                                                        {location}
                                                    </>
                                                ) : (
                                                    <ContactValue />
                                                )}
                                            </p>

                                            {googleMap && (
                                                <a
                                                    href={googleMap}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
                                                >
                                                    Open in Google Maps

                                                    <FaArrowRight className="text-xs" />
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* =========================================================
                    BOTTOM CTA
                ========================================================== */}

                <section className="pb-16 sm:pb-20 lg:pb-24">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="relative overflow-hidden rounded-3xl bg-blue-600 px-6 py-10 sm:px-10 sm:py-12 lg:px-14">
                            <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/10" />

                            <div className="absolute -bottom-32 -left-16 h-64 w-64 rounded-full bg-blue-900/20" />

                            <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
                                <div className="max-w-2xl">
                                    <p className="text-xs font-bold uppercase tracking-[0.15em] text-blue-100">
                                        Ready to get started?
                                    </p>

                                    <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                                        Have a project in mind?
                                    </h2>

                                    <p className="mt-3 text-sm leading-6 text-blue-100 sm:text-base">
                                        Contact {companyName} today
                                        and let's discuss how we can
                                        help bring your project to
                                        life.
                                    </p>
                                </div>

                                {phoneUrl && (
                                    <a
                                        href={phoneUrl}
                                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-bold text-blue-700 transition hover:bg-blue-50"
                                    >
                                        <FaPhoneAlt className="text-sm" />

                                        Call Us Today
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* =============================================================
                SUCCESS MODAL
            ============================================================== */}

            <SuccessModal
                open={successOpen}
                title="Message Sent"
                message={`Thank you for contacting ${companyName}. We have received your message and our team will get back to you as soon as possible.`}
                onClose={() => setSuccessOpen(false)}
            />
        </>
    );
}
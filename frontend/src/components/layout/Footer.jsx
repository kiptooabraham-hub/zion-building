import { Link } from "react-router-dom";

import {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaYoutube,
    FaPhone,
    FaEnvelope,
    FaMapMarkerAlt,
    FaClock,
} from "react-icons/fa";

import { useSettings } from "../../context/SettingsContext";

export default function Footer() {
    const { settings, loading } = useSettings();

    if (loading) {
        return null;
    }

    const companyName =
        settings?.company_name ||
        "Zion Building & Plumbing Technology";

    const logo =
        settings?.footer_logo_url ||
        settings?.logo_url;

    return (
        <footer className="bg-slate-900 text-white mt-12">

            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-5 sm:px-6 py-10">

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

                    {/* Company */}
                    <div>
                        <Link
                            to="/"
                            className="flex items-center gap-3 group"
                        >
                            {logo && (
                                <img
                                    src={logo}
                                    alt={companyName}
                                    className="h-11 w-auto max-w-[130px] object-contain transition-transform duration-300 group-hover:scale-105"
                                />
                            )}

                            <h2 className="text-lg font-bold leading-tight">
                                {companyName}
                            </h2>
                        </Link>

                        <p className="mt-4 text-gray-400 text-sm leading-6 max-w-md">
                            {settings?.company_description ||
                                "Professional building, plumbing and engineering solutions across Kenya."}
                        </p>

                        {/* Social Media */}
                        <div className="flex items-center gap-3 mt-5">

                            {settings?.facebook && (
                                <a
                                    href={settings.facebook}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="Facebook"
                                    className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-yellow-500 hover:text-gray-900 transition"
                                >
                                    <FaFacebookF size={14} />
                                </a>
                            )}

                            {settings?.instagram && (
                                <a
                                    href={settings.instagram}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="Instagram"
                                    className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-yellow-500 hover:text-gray-900 transition"
                                >
                                    <FaInstagram size={14} />
                                </a>
                            )}

                            {settings?.linkedin && (
                                <a
                                    href={settings.linkedin}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="LinkedIn"
                                    className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-yellow-500 hover:text-gray-900 transition"
                                >
                                    <FaLinkedinIn size={14} />
                                </a>
                            )}

                            {settings?.youtube && (
                                <a
                                    href={settings.youtube}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="YouTube"
                                    className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-yellow-500 hover:text-gray-900 transition"
                                >
                                    <FaYoutube size={14} />
                                </a>
                            )}

                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-base font-semibold mb-4">
                            Quick Links
                        </h3>

                        <div className="grid grid-cols-2 gap-y-3 text-sm">

                            <Link
                                to="/"
                                className="text-gray-400 hover:text-yellow-400 transition"
                            >
                                Home
                            </Link>

                            <Link
                                to="/about"
                                className="text-gray-400 hover:text-yellow-400 transition"
                            >
                                About
                            </Link>

                            <Link
                                to="/services"
                                className="text-gray-400 hover:text-yellow-400 transition"
                            >
                                Services
                            </Link>

                            <Link
                                to="/projects"
                                className="text-gray-400 hover:text-yellow-400 transition"
                            >
                                Projects
                            </Link>

                            <Link
                                to="/gallery"
                                className="text-gray-400 hover:text-yellow-400 transition"
                            >
                                Gallery
                            </Link>

                            <Link
                                to="/contact"
                                className="text-gray-400 hover:text-yellow-400 transition"
                            >
                                Contact
                            </Link>

                        </div>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-base font-semibold mb-4">
                            Contact Us
                        </h3>

                        <div className="space-y-3 text-sm">

                            {settings?.company_phone && (
                                <div className="flex items-start gap-3">
                                    <FaPhone className="text-yellow-400 mt-1 shrink-0" />

                                    <span className="text-gray-400">
                                        {settings.company_phone}
                                    </span>
                                </div>
                            )}

                            {settings?.company_email && (
                                <div className="flex items-start gap-3">
                                    <FaEnvelope className="text-yellow-400 mt-1 shrink-0" />

                                    <span className="text-gray-400 break-all">
                                        {settings.company_email}
                                    </span>
                                </div>
                            )}

                            {(settings?.address ||
                                settings?.company_address ||
                                settings?.city ||
                                settings?.country) && (
                                <div className="flex items-start gap-3">
                                    <FaMapMarkerAlt className="text-yellow-400 mt-1 shrink-0" />

                                    <span className="text-gray-400">
                                        {settings?.address ||
                                            settings?.company_address}

                                        {settings?.city && (
                                            <>
                                                , {settings.city}
                                            </>
                                        )}

                                        {settings?.country && (
                                            <>
                                                , {settings.country}
                                            </>
                                        )}
                                    </span>
                                </div>
                            )}

                            {settings?.working_hours && (
                                <div className="flex items-start gap-3">
                                    <FaClock className="text-yellow-400 mt-1 shrink-0" />

                                    <span className="text-gray-400">
                                        {settings.working_hours}
                                    </span>
                                </div>
                            )}

                        </div>
                    </div>

                </div>
            </div>

            {/* Copyright */}
            <div className="border-t border-white/10">

                <div className="max-w-7xl mx-auto px-5 sm:px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-gray-500">

                    <p className="text-center sm:text-left">
                        © {new Date().getFullYear()} {companyName}.
                        {" "}All Rights Reserved.
                    </p>

                    <p>
                        Powered by{" "}
                        <span className="text-yellow-400 font-semibold">
                            TycoonSolutions
                        </span>
                    </p>

                </div>

            </div>

        </footer>
    );
}
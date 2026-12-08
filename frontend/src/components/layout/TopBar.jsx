import {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaPhone,
    FaEnvelope,
    FaMapMarkerAlt,
} from "react-icons/fa";

import { useSettings } from "../../context/SettingsContext";

export default function TopBar() {
    const { settings } = useSettings();

    return (
        <div className="bg-slate-950 text-gray-300 text-xs sm:text-sm border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5">

                <div className="flex items-center justify-between gap-4">

                    {/* Contact Information */}
                    <div className="flex items-center gap-4 lg:gap-6 min-w-0">

                        {settings?.company_phone && (
                            <a
                                href={`tel:${settings.company_phone}`}
                                className="flex items-center gap-2 hover:text-yellow-400 transition-colors duration-300 whitespace-nowrap"
                            >
                                <FaPhone className="text-yellow-400" />
                                <span>{settings.company_phone}</span>
                            </a>
                        )}

                        {settings?.company_email && (
                            <a
                                href={`mailto:${settings.company_email}`}
                                className="hidden md:flex items-center gap-2 hover:text-yellow-400 transition-colors duration-300 truncate"
                            >
                                <FaEnvelope className="text-yellow-400 shrink-0" />
                                <span className="truncate max-w-[260px]">
                                    {settings.company_email}
                                </span>
                            </a>
                        )}

                        {settings?.company_address && (
                            <span className="hidden xl:flex items-center gap-2">
                                <FaMapMarkerAlt className="text-yellow-400 shrink-0" />
                                <span className="truncate max-w-[300px]">
                                    {settings.company_address}
                                </span>
                            </span>
                        )}
                    </div>

                    {/* Social Media */}
                    <div className="flex items-center gap-2 shrink-0">

                        {settings?.facebook && (
                            <a
                                href={settings.facebook}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                                className="w-7 h-7 flex items-center justify-center rounded-full bg-white/5 hover:bg-yellow-400 hover:text-slate-950 transition-all duration-300"
                            >
                                <FaFacebookF size={12} />
                            </a>
                        )}

                        {settings?.instagram && (
                            <a
                                href={settings.instagram}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                className="w-7 h-7 flex items-center justify-center rounded-full bg-white/5 hover:bg-yellow-400 hover:text-slate-950 transition-all duration-300"
                            >
                                <FaInstagram size={12} />
                            </a>
                        )}

                        {settings?.linkedin && (
                            <a
                                href={settings.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                className="w-7 h-7 flex items-center justify-center rounded-full bg-white/5 hover:bg-yellow-400 hover:text-slate-950 transition-all duration-300"
                            >
                                <FaLinkedinIn size={12} />
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
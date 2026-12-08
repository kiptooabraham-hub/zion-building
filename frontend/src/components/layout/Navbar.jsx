import { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars } from "react-icons/fa";

import { useSettings } from "../../context/SettingsContext";
import NavLinks from "./NavLinks";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
    const { settings, loading } = useSettings();
    const [menuOpen, setMenuOpen] = useState(false);

    // Don't render until settings have loaded
    if (loading) {
        return null;
    }

    return (
        <>
            {/* ================================
                MAIN NAVIGATION
            ================================= */}
            <nav className="sticky top-0 z-40 bg-blue-900/95 backdrop-blur-md text-white shadow-lg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">

                    {/* ================================
                        COMPANY LOGO
                    ================================= */}
                    <Link
                        to="/"
                        className="flex items-center min-w-0 group"
                        aria-label={
                            settings?.company_name ||
                            "Zion Building & Plumbing Technology"
                        }
                    >
                        {settings?.logo ? (
                            <img
                                src={settings.logo}
                                alt={
                                    settings?.company_name ||
                                    "Zion Building & Plumbing Technology"
                                }
                                className="
                                    h-11
                                    sm:h-13
                                    md:h-14
                                    w-auto
                                    max-w-[150px]
                                    sm:max-w-[180px]
                                    object-contain
                                    transition-transform
                                    duration-300
                                    group-hover:scale-105
                                "
                            />
                        ) : (
                            /* Fallback if no logo has been uploaded */
                            <span
                                className="
                                    font-bold
                                    text-base
                                    sm:text-lg
                                    leading-tight
                                    max-w-[180px]
                                "
                            >
                                {settings?.company_name ||
                                    "Zion Building & Plumbing Technology"}
                            </span>
                        )}
                    </Link>

                    {/* ================================
                        DESKTOP NAVIGATION
                    ================================= */}
                    <div className="hidden lg:flex items-center gap-8">

                        {/* Navigation Links */}
                        <div className="flex items-center">
                            <NavLinks />
                        </div>

                        {/* Request Quote */}
                        <Link
                            to="/quote"
                            className="
                                inline-flex
                                items-center
                                justify-center
                                bg-yellow-500
                                hover:bg-yellow-400
                                text-gray-950
                                font-bold
                                px-6
                                py-3
                                rounded-lg
                                shadow-md
                                hover:shadow-lg
                                transition-all
                                duration-300
                                hover:-translate-y-0.5
                                whitespace-nowrap
                            "
                        >
                            Request Quote
                        </Link>
                    </div>

                    {/* ================================
                        MOBILE MENU BUTTON
                    ================================= */}
                    <button
                        type="button"
                        onClick={() => setMenuOpen(true)}
                        aria-label="Open navigation menu"
                        aria-expanded={menuOpen}
                        className="
                            lg:hidden
                            flex
                            items-center
                            justify-center
                            w-11
                            h-11
                            rounded-lg
                            border
                            border-white/20
                            bg-white/10
                            hover:bg-white/20
                            text-white
                            text-xl
                            transition
                            duration-200
                        "
                    >
                        <FaBars />
                    </button>
                </div>
            </nav>

            {/* ================================
                MOBILE NAVIGATION
            ================================= */}
            <MobileMenu
                open={menuOpen}
                close={() => setMenuOpen(false)}
            />
        </>
    );
}
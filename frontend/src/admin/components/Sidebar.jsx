import {
    FaTachometerAlt,
    FaTools,
    FaProjectDiagram,
    FaImages,
    FaLayerGroup,
    FaNewspaper,
    FaStar,
    FaEnvelope,
    FaFileInvoiceDollar,
    FaUsers,
    FaCog,
    FaSignOutAlt,
    FaGlobe,
    FaBuilding,
    FaChevronRight,
} from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";
import api from "../../services/api";

const sections = [
    {
        title: "MAIN",
        items: [
            {
                name: "Dashboard",
                path: "/admin",
                icon: FaTachometerAlt,
            },
        ],
    },
    {
        title: "WEBSITE CONTENT",
        items: [
            {
                name: "Home Slider",
                path: "/admin/hero-slides",
                icon: FaLayerGroup,
            },
            {
                name: "Services",
                path: "/admin/services",
                icon: FaTools,
            },
            {
                name: "Projects",
                path: "/admin/projects",
                icon: FaProjectDiagram,
            },
            {
                name: "Gallery",
                path: "/admin/gallery",
                icon: FaImages,
            },
            {
                name: "Blog",
                path: "/admin/blog",
                icon: FaNewspaper,
            },
            {
                name: "Testimonials",
                path: "/admin/testimonials",
                icon: FaStar,
            },
        ],
    },
    {
        title: "INBOX",
        items: [
            {
                name: "Contacts",
                path: "/admin/contacts",
                icon: FaEnvelope,
            },
            {
                name: "Quotes",
                path: "/admin/quotes",
                icon: FaFileInvoiceDollar,
            },
        ],
    },
    {
        title: "ADMINISTRATION",
        items: [
            {
                name: "Users",
                path: "/admin/users",
                icon: FaUsers,
            },
            {
                name: "Settings",
                path: "/admin/settings",
                icon: FaCog,
            },
        ],
    },
];

export default function Sidebar({
    mobileOpen = false,
    onClose,
}) {
    const navigate = useNavigate();

    async function logout() {
        try {
            await api.post("/logout");
        } catch (error) {
            console.warn(
                "Logout API request failed:",
                error
            );
        } finally {
            localStorage.removeItem("token");
            localStorage.removeItem("user");

            navigate("/admin/login", {
                replace: true,
            });

            if (onClose) {
                onClose();
            }
        }
    }

    function handleNavigation() {
        if (onClose) {
            onClose();
        }
    }

    return (
        <>
            {/* Mobile overlay */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm lg:hidden"
                    onClick={onClose}
                    aria-hidden="true"
                />
            )}

            <aside
                className={`
                    fixed lg:sticky
                    top-0
                    left-0
                    z-50 lg:z-auto
                    h-screen
                    w-72
                    shrink-0
                    bg-gradient-to-b
                    from-emerald-950
                    via-teal-950
                    to-slate-950
                    text-white
                    flex flex-col
                    border-r border-emerald-800/50
                    shadow-2xl shadow-slate-950/40
                    transform
                    transition-transform
                    duration-300
                    ease-in-out
                    ${
                        mobileOpen
                            ? "translate-x-0"
                            : "-translate-x-full lg:translate-x-0"
                    }
                `}
            >
                {/* Brand */}
                <div className="shrink-0 px-5 py-5 border-b border-white/10">
                    <div className="flex items-center gap-3">
                        <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-600 shadow-lg shadow-emerald-900/40">
                            <FaBuilding className="text-xl text-white" />

                            <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-emerald-950 bg-lime-400" />
                        </div>

                        <div className="min-w-0">
                            <h1 className="truncate text-lg font-bold tracking-wide text-white">
                                ZION BUILDING
                            </h1>

                            <p className="text-[10px] uppercase tracking-[0.18em] text-emerald-300/80">
                                Administration
                            </p>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 min-h-0 overflow-y-auto px-3 py-5 space-y-7 scrollbar-thin scrollbar-thumb-emerald-800/70 scrollbar-track-transparent">
                    {sections.map((section) => (
                        <div key={section.title}>
                            {/* Section heading */}
                            <div className="mb-2.5 flex items-center gap-2 px-3">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />

                                <p className="text-[10px] font-bold tracking-[0.16em] text-slate-400">
                                    {section.title}
                                </p>
                            </div>

                            <div className="space-y-1">
                                {section.items.map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <NavLink
                                            key={item.path}
                                            to={item.path}
                                            end={
                                                item.path ===
                                                "/admin"
                                            }
                                            onClick={
                                                handleNavigation
                                            }
                                            className={({ isActive }) =>
                                                `
                                                group
                                                relative
                                                flex
                                                items-center
                                                gap-3
                                                rounded-xl
                                                px-3.5
                                                py-3
                                                transition-all
                                                duration-200
                                                ${
                                                    isActive
                                                        ? "bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-950/40"
                                                        : "text-slate-400 hover:bg-emerald-500/10 hover:text-white"
                                                }
                                                `
                                            }
                                        >
                                            {({ isActive }) => (
                                                <>
                                                    {/* Active indicator */}
                                                    {isActive && (
                                                        <span className="absolute left-0 top-1/2 h-7 w-1 -translate-y-1/2 rounded-r-full bg-lime-300 shadow-sm shadow-lime-300/50" />
                                                    )}

                                                    {/* Icon */}
                                                    <span
                                                        className={`
                                                            flex
                                                            h-9
                                                            w-9
                                                            shrink-0
                                                            items-center
                                                            justify-center
                                                            rounded-lg
                                                            transition-all
                                                            duration-200
                                                            ${
                                                                isActive
                                                                    ? "bg-white/15 shadow-inner"
                                                                    : "bg-white/[0.04] group-hover:bg-emerald-500/15"
                                                            }
                                                        `}
                                                    >
                                                        <Icon
                                                            className={`
                                                                text-sm
                                                                transition-all
                                                                duration-200
                                                                ${
                                                                    isActive
                                                                        ? "text-white"
                                                                        : "text-slate-400 group-hover:scale-110 group-hover:text-emerald-300"
                                                                }
                                                            `}
                                                        />
                                                    </span>

                                                    {/* Label */}
                                                    <span className="flex-1 text-sm font-medium">
                                                        {item.name}
                                                    </span>

                                                    {/* Arrow */}
                                                    <FaChevronRight
                                                        className={`
                                                            text-[9px]
                                                            transition-all
                                                            duration-200
                                                            ${
                                                                isActive
                                                                    ? "translate-x-0 text-white/80 opacity-100"
                                                                    : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"
                                                            }
                                                        `}
                                                    />
                                                </>
                                            )}
                                        </NavLink>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </nav>

                {/* Bottom actions */}
                <div className="shrink-0 space-y-1 border-t border-white/10 bg-slate-950/70 p-3 backdrop-blur-md">
                    {/* View Website */}
                    <a
                        href="/"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={handleNavigation}
                        className="group flex items-center gap-3 rounded-xl px-3.5 py-3 text-slate-300 transition-all duration-200 hover:bg-emerald-500/10 hover:text-emerald-300"
                    >
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.04] transition group-hover:bg-emerald-500/15">
                            <FaGlobe className="text-sm" />
                        </span>

                        <span className="flex-1 text-sm font-medium">
                            View Website
                        </span>

                        <FaChevronRight className="text-[10px] opacity-50 transition-transform group-hover:translate-x-0.5" />
                    </a>

                    {/* Logout */}
                    <button
                        type="button"
                        onClick={logout}
                        className="group flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-slate-400 transition-all duration-200 hover:bg-red-500/10 hover:text-red-400"
                    >
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.04] transition group-hover:bg-red-500/10">
                            <FaSignOutAlt className="text-sm" />
                        </span>

                        <span className="flex-1 text-left text-sm font-medium">
                            Logout
                        </span>
                    </button>
                </div>
            </aside>
        </>
    );
}
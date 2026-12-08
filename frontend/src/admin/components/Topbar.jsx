import {
    FaBell,
    FaChevronDown,
    FaGlobe,
} from "react-icons/fa";
import { useLocation } from "react-router-dom";

const pageTitles = {
    "/admin": {
        title: "Dashboard",
        description: "Overview of your website and business activity.",
    },
    "/admin/services": {
        title: "Services",
        description: "Manage the services displayed on your website.",
    },
    "/admin/projects": {
        title: "Projects",
        description: "Manage your construction and completed projects.",
    },
    "/admin/gallery": {
        title: "Gallery",
        description: "Manage project images and website media.",
    },
    "/admin/blog": {
        title: "Blog",
        description: "Create and manage website articles.",
    },
    "/admin/testimonials": {
        title: "Testimonials",
        description: "Manage customer testimonials and reviews.",
    },
    "/admin/contacts": {
        title: "Contacts",
        description: "View and manage customer messages.",
    },
    "/admin/quotes": {
        title: "Quote Requests",
        description: "Review customer quotation requests.",
    },
    "/admin/users": {
        title: "Users",
        description: "Manage administrator accounts and access.",
    },
    "/admin/settings": {
        title: "Settings",
        description: "Configure your website and company information.",
    },
};

export default function Topbar() {
    const location = useLocation();

    const page =
        pageTitles[location.pathname] || {
            title: "Administration",
            description:
                "Manage your Zion Building website.",
        };

    let user = null;

    try {
        const storedUser =
            localStorage.getItem("user");

        if (storedUser) {
            user = JSON.parse(storedUser);
        }
    } catch {
        user = null;
    }

    const userName =
        user?.name || "Administrator";

    const userEmail =
        user?.email || "Admin account";

    const initials = userName
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((part) =>
            part.charAt(0).toUpperCase()
        )
        .join("");

    return (
        <header className="h-[76px] shrink-0 bg-white border-b border-slate-200 px-5 sm:px-6 lg:px-8 flex items-center justify-between">
            {/* Page information */}
            <div className="min-w-0">
                <div className="flex items-center gap-2">
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900 truncate">
                        {page.title}
                    </h2>
                </div>

                <p className="hidden sm:block text-sm text-slate-500 mt-0.5 truncate">
                    {page.description}
                </p>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-2 sm:gap-4 ml-4">
                {/* Public website */}
                <a
                    href="/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden md:flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-slate-600 hover:text-blue-600 hover:bg-blue-50 transition"
                >
                    <FaGlobe className="text-sm" />
                    <span>Website</span>
                </a>

                {/* Notification */}
                <button
                    type="button"
                    className="relative w-10 h-10 rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition"
                    aria-label="Notifications"
                >
                    <FaBell />

                    <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-blue-600 ring-2 ring-white" />
                </button>

                {/* Divider */}
                <div className="hidden sm:block h-8 w-px bg-slate-200" />

                {/* User */}
                <button
                    type="button"
                    className="flex items-center gap-2 sm:gap-3 rounded-xl px-1.5 sm:px-2 py-1.5 hover:bg-slate-50 transition"
                >
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 text-white flex items-center justify-center font-bold text-sm shadow-sm">
                        {initials || "A"}
                    </div>

                    <div className="hidden sm:block text-left max-w-[150px]">
                        <p className="text-sm font-semibold text-slate-800 truncate">
                            {userName}
                        </p>

                        <p className="text-xs text-slate-400 truncate">
                            {userEmail}
                        </p>
                    </div>

                    <FaChevronDown className="hidden sm:block text-[10px] text-slate-400 ml-1" />
                </button>
            </div>
        </header>
    );
}
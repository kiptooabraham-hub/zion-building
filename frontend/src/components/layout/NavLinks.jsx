import { NavLink } from "react-router-dom";

export default function NavLinks({ mobile = false }) {
    const links = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Services", path: "/services" },
        { name: "Projects", path: "/projects" },
        { name: "Gallery", path: "/gallery" },
        { name: "Contact", path: "/contact" },
    ];

    return (
        <div
            className={
                mobile
                    ? "flex flex-col gap-1"
                    : "flex items-center gap-7"
            }
        >
            {links.map((link) => (
                <NavLink
                    key={link.path}
                    to={link.path}
                    end={link.path === "/"}
                    className={({ isActive }) =>
                        mobile
                            ? `
                                block
                                px-4
                                py-3
                                rounded-lg
                                text-base
                                font-medium
                                transition
                                ${
                                    isActive
                                        ? "bg-white/10 text-yellow-400"
                                        : "text-white hover:bg-white/10 hover:text-yellow-300"
                                }
                            `
                            : `
                                relative
                                py-2
                                whitespace-nowrap
                                transition-all
                                duration-300
                                ${
                                    isActive
                                        ? "text-yellow-400 font-semibold"
                                        : "text-white hover:text-yellow-300"
                                }
                            `
                    }
                >
                    {link.name}
                </NavLink>
            ))}
        </div>
    );
}
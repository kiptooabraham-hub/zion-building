import { FaFolderOpen } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import {
    FaHome,
    FaTools,
    FaProjectDiagram,
    FaImages,
    FaQuoteRight,
    FaEnvelope,
    FaCog
} from "react-icons/fa";

export default function Sidebar() {

    const linkClass = ({ isActive }) =>
        `flex items-center gap-3 px-5 py-3 rounded-lg transition ${
            isActive
                ? "bg-blue-600 text-white"
                : "text-gray-700 hover:bg-gray-200"
        }`;

    return (

        <aside className="w-64 bg-white border-r min-h-screen p-5">

            <h1 className="text-2xl font-bold mb-8">
                Zion CMS
            </h1>

            <nav className="space-y-2">
            <NavLink
    to="/admin/projects"
    className={({ isActive }) =>
        `flex items-center gap-3 p-3 rounded-lg transition ${
            isActive
                ? "bg-blue-600 text-white"
                : "hover:bg-gray-100"
        }`
    }
>
    <FaFolderOpen />
    <span>Projects</span>
</NavLink>

                <NavLink to="/admin" end className={linkClass}>
                    <FaHome />
                    Dashboard
                </NavLink>

                <NavLink to="/admin/services" className={linkClass}>
                    <FaTools />
                    Services
                </NavLink>

                <NavLink to="/admin/projects" className={linkClass}>
                    <FaProjectDiagram />
                    Projects
                </NavLink>

                <NavLink to="/admin/gallery" className={linkClass}>
                    <FaImages />
                    Gallery
                </NavLink>

                <NavLink to="/admin/quotes" className={linkClass}>
                    <FaQuoteRight />
                    Quotes
                </NavLink>

                <NavLink to="/admin/contacts" className={linkClass}>
                    <FaEnvelope />
                    Contacts
                </NavLink>

                <NavLink to="/admin/settings" className={linkClass}>
                    <FaCog />
                    Settings
                </NavLink>

            </nav>

        </aside>

    );

}
import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <nav className="bg-blue-900 text-white shadow-lg">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

                <Link
                    to="/"
                    className="text-2xl font-bold hover:text-yellow-300 transition"
                >
                    Zion Building & Plumbing Technology
                </Link>

                <div className="flex items-center space-x-6">

                    <Link
                        to="/"
                        className="hover:text-yellow-300 transition"
                    >
                        Home
                    </Link>

                    <Link
                        to="/about"
                        className="hover:text-yellow-300 transition"
                    >
                        About
                    </Link>

                    <Link
                        to="/services"
                        className="hover:text-yellow-300 transition"
                    >
                        Services
                    </Link>

                    <Link
                        to="/projects"
                        className="hover:text-yellow-300 transition"
                    >
                        Projects
                    </Link>

                    <Link
                        to="/gallery"
                        className="hover:text-yellow-300 transition"
                    >
                        Gallery
                    </Link>

                    <Link
                        to="/contact"
                        className="hover:text-yellow-300 transition"
                    >
                        Contact
                    </Link>

                </div>

            </div>
        </nav>
    );
}
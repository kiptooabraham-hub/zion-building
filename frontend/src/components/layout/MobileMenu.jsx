import { Link } from "react-router-dom";
import { FaTimes } from "react-icons/fa";
import NavLinks from "./NavLinks";

export default function MobileMenu({ open, close }) {
    if (!open) return null;

    return (
        <div className="lg:hidden fixed inset-0 z-50">

            {/* Overlay */}
            <button
                type="button"
                onClick={close}
                aria-label="Close menu"
                className="absolute inset-0 bg-black/50"
            />

            {/* Menu */}
            <div className="absolute top-0 right-0 h-full w-[85%] max-w-sm bg-blue-900 text-white shadow-2xl">

                {/* Header */}
                <div className="flex items-center justify-between px-5 h-20 border-b border-white/10">

                    <Link
                        to="/"
                        onClick={close}
                        className="flex items-center"
                    >
                        <span className="font-bold text-lg">
                            Menu
                        </span>
                    </Link>

                    <button
                        type="button"
                        onClick={close}
                        aria-label="Close navigation menu"
                        className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 transition"
                    >
                        <FaTimes />
                    </button>

                </div>

                {/* Navigation */}
                <div
                    className="px-5 py-6"
                    onClick={(e) => {
                        if (e.target.closest("a")) {
                            close();
                        }
                    }}
                >
                    <div className="flex flex-col gap-1">
                        <NavLinks mobile />
                    </div>
                </div>

                {/* Quote Button */}
                <div className="px-5 mt-2">
                    <Link
                        to="/quote"
                        onClick={close}
                        className="
                            flex
                            items-center
                            justify-center
                            w-full
                            bg-yellow-500
                            hover:bg-yellow-400
                            text-gray-950
                            font-bold
                            px-5
                            py-3
                            rounded-lg
                            transition
                        "
                    >
                        Request Quote
                    </Link>
                </div>

            </div>
        </div>
    );
}
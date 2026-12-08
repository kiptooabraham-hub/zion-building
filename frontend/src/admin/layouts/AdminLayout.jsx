import { useState } from "react";
import { Outlet } from "react-router-dom";
import { FaBars } from "react-icons/fa";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

export default function AdminLayout() {
    const [mobileSidebarOpen, setMobileSidebarOpen] =
        useState(false);

    return (
        <div className="h-screen overflow-hidden bg-slate-100 flex">
            {/* Sidebar */}
            <Sidebar
                mobileOpen={mobileSidebarOpen}
                onClose={() => setMobileSidebarOpen(false)}
            />

            {/* Main application area */}
            <div className="flex-1 min-w-0 h-screen flex flex-col">
                {/* Mobile header */}
                <div className="lg:hidden shrink-0 h-16 bg-white border-b border-slate-200 flex items-center px-4 shadow-sm">
                    <button
                        type="button"
                        onClick={() =>
                            setMobileSidebarOpen(true)
                        }
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-600 hover:bg-slate-100 transition"
                        aria-label="Open navigation"
                    >
                        <FaBars />
                    </button>

                    <div className="ml-3">
                        <p className="text-sm font-bold text-slate-800">
                            ZION BUILDING
                        </p>

                        <p className="text-[11px] text-slate-400">
                            Administration
                        </p>
                    </div>
                </div>

                {/* Desktop topbar */}
                <div className="hidden lg:block shrink-0">
                    <Topbar />
                </div>

                {/* Page content */}
                <main className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden">
                    <div className="p-4 sm:p-5 lg:p-7 xl:p-8">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
}
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import Loader from "../components/common/Loader";

import WebsiteLayout from "../layouts/WebsiteLayout";
import AdminLayout from "../admin/layouts/AdminLayout";
import ProtectedRoute from "../admin/components/ProtectedRoute";

// ===========================
// Public Website Pages
// ===========================

const Home = lazy(() => import("../pages/Home"));
const About = lazy(() => import("../pages/About"));
const Services = lazy(() => import("../pages/Services"));
const Projects = lazy(() => import("../pages/Projects"));
const Gallery = lazy(() => import("../pages/Gallery"));
const Contact = lazy(() => import("../pages/Contact"));

// ===========================
// Admin Pages
// ===========================

const Login = lazy(() => import("../admin/pages/Login"));
const Dashboard = lazy(() => import("../admin/pages/Dashboard"));
const AdminServices = lazy(() => import("../admin/pages/Services"));
const AdminProjects = lazy(() => import("../admin/pages/Projects"));

// ===========================

export default function AppRoutes() {
    return (
        <Suspense fallback={<Loader />}>
            <Routes>

                {/* ===========================
                    Public Website
                =========================== */}

                <Route element={<WebsiteLayout />}>

                    <Route
                        path="/"
                        element={<Home />}
                    />

                    <Route
                        path="/about"
                        element={<About />}
                    />

                    <Route
                        path="/services"
                        element={<Services />}
                    />

                    <Route
                        path="/projects"
                        element={<Projects />}
                    />

                    <Route
                        path="/gallery"
                        element={<Gallery />}
                    />

                    <Route
                        path="/contact"
                        element={<Contact />}
                    />

                </Route>

                {/* ===========================
                    Admin Login
                =========================== */}

                <Route
                    path="/admin/login"
                    element={<Login />}
                />

                {/* ===========================
                    Protected Admin
                =========================== */}

                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute>
                            <AdminLayout />
                        </ProtectedRoute>
                    }
                >

                    <Route
                        index
                        element={<Dashboard />}
                    />

                    <Route
                        path="services"
                        element={<AdminServices />}
                    />

                    <Route
                        path="projects"
                        element={<AdminProjects />}
                    />

                </Route>

                {/* ===========================
                    404 Page
                =========================== */}

                <Route
                    path="*"
                    element={
                        <div className="min-h-screen flex items-center justify-center text-3xl font-bold">
                            404 | Page Not Found
                        </div>
                    }
                />

            </Routes>
        </Suspense>
    );
}
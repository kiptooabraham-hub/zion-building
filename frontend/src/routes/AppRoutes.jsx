import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import WebsiteLayout from "../layouts/WebsiteLayout";
import AdminLayout from "../admin/layouts/AdminLayout";
import ProtectedRoute from "../admin/components/ProtectedRoute";

// Public pages
const Home = lazy(() => import("../pages/Home"));
const About = lazy(() => import("../pages/About"));
const Services = lazy(() => import("../pages/Services"));
const ServiceDetails = lazy(() => import("../pages/ServiceDetails"));
const Projects = lazy(() => import("../pages/Projects"));
const Gallery = lazy(() => import("../pages/Gallery"));
const Contact = lazy(() => import("../pages/Contact"));
const Blog = lazy(() => import("../pages/Blog"));
const BlogDetails = lazy(() => import("../pages/BlogDetails"));
const Quote = lazy(() => import("../pages/Quote"));

// Authentication
const Login = lazy(() => import("../admin/pages/Login"));

// Admin pages
const Dashboard = lazy(() => import("../admin/pages/Dashboard"));
const AdminServices = lazy(() => import("../admin/pages/Services"));
const AdminProjects = lazy(() => import("../admin/pages/Projects"));
const AdminGallery = lazy(() => import("../admin/pages/Gallery"));
const AdminBlog = lazy(() => import("../admin/pages/Blog"));
const Testimonials = lazy(() => import("../admin/pages/Testimonials"));
const Contacts = lazy(() => import("../admin/pages/Contacts"));
const Quotes = lazy(() => import("../admin/pages/Quotes"));
const AdminSettings = lazy(() => import("../admin/pages/Settings"));
const HeroSlides = lazy(() =>
    import("../admin/pages/HeroSlides")
);
const Users = lazy(() => import("../admin/pages/Users"));

function PageLoader() {
    return (
        <div className="min-h-[50vh] flex items-center justify-center">
            <div className="text-center">
                <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-700 rounded-full animate-spin mx-auto" />
                <p className="mt-4 text-gray-500 text-sm">
                    Loading...
                </p>
            </div>
        </div>
    );
}

export default function AppRoutes() {
    return (
        <Suspense fallback={<PageLoader />}>
            <Routes>

                {/* =========================
                    PUBLIC WEBSITE
                ========================= */}

                <Route element={<WebsiteLayout />}>

                    <Route path="/" element={<Home />} />

                    <Route path="/about" element={<About />} />

                    <Route path="/services" element={<Services />} />
                    <Route path="/services/:slug" element={<ServiceDetails />} />

                    <Route path="/projects" element={<Projects />} />

                    <Route path="/gallery" element={<Gallery />} />

                    <Route path="/contact" element={<Contact />} />

                    <Route path="/quote" element={<Quote />} />

                    <Route path="/blog" element={<Blog />} />

                    <Route
                        path="/blog/:slug"
                        element={<BlogDetails />}
                    />

                </Route>

                {/* =========================
                    ADMIN LOGIN
                ========================= */}

                <Route
                    path="/admin/login"
                    element={<Login />}
                />

                {/* =========================
                    ADMIN PANEL
                ========================= */}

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

                    <Route
                        path="gallery"
                        element={<AdminGallery />}
                    />
                    <Route
    path="hero-slides"
    element={<HeroSlides />}
/>
                    <Route
                        path="blog"
                        element={<AdminBlog />}
                    />

                    <Route
                        path="testimonials"
                        element={<Testimonials />}
                    />

                    <Route
                        path="contacts"
                        element={<Contacts />}
                    />

                    <Route
                        path="quotes"
                        element={<Quotes />}
                    />

                    <Route
                        path="users"
                        element={<Users />}
                    />

                    <Route
                        path="settings"
                        element={<AdminSettings />}
                    />

                </Route>

                {/* =========================
                    FALLBACK
                ========================= */}

                <Route
                    path="*"
                    element={
                        <div className="min-h-screen flex items-center justify-center px-6">
                            <div className="text-center">
                                <p className="text-blue-700 font-bold text-sm uppercase tracking-widest">
                                    404
                                </p>

                                <h1 className="text-5xl font-black text-gray-900 mt-3">
                                    Page Not Found
                                </h1>

                                <p className="text-gray-500 mt-4">
                                    The page you're looking for doesn't exist.
                                </p>

                                <a
                                    href="/"
                                    className="inline-flex mt-8 bg-blue-700 hover:bg-blue-800 text-white font-semibold px-7 py-3 rounded-lg transition"
                                >
                                    Return Home
                                </a>
                            </div>
                        </div>
                    }
                />

            </Routes>
        </Suspense>
    );
}
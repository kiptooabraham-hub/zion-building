import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowRight,
    MapPin,
    FolderOpen,
    CalendarDays,
} from "lucide-react";
import { getFeaturedProjects } from "../../services/homeService";

const statusStyles = {
    Upcoming: "bg-blue-100 text-blue-700",
    Ongoing: "bg-yellow-100 text-yellow-800",
    Completed: "bg-green-100 text-green-700",
};

export default function FeaturedProjects() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadProjects();
    }, []);

    async function loadProjects() {
        try {
            setLoading(true);

            const data = await getFeaturedProjects();

            const featured = Array.isArray(data)
                ? data.filter((project) => project.featured).slice(0, 4)
                : [];

            setProjects(featured);
        } catch (error) {
            console.error("Failed to load featured projects:", error);
            setProjects([]);
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">

                    <div className="max-w-3xl">

                        <p className="text-yellow-600 font-bold uppercase tracking-[0.18em] text-sm">
                            Our Portfolio
                        </p>

                        <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mt-4 leading-tight">
                            Projects We're
                            <span className="text-blue-700">
                                {" "}Proud Of
                            </span>
                        </h2>

                        <p className="text-gray-600 leading-8 mt-5">
                            Explore some of our construction, plumbing and
                            engineering projects delivered with quality,
                            precision and professionalism.
                        </p>

                    </div>

                    <Link
                        to="/projects"
                        className="shrink-0 inline-flex items-center gap-2 text-blue-700 font-bold hover:text-blue-900 transition"
                    >
                        View Complete Portfolio
                        <ArrowRight size={19} />
                    </Link>

                </div>

                {/* Loading Skeleton */}
                {loading && (
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-7">

                        {[1, 2, 3, 4].map((item) => (
                            <div
                                key={item}
                                className="rounded-2xl overflow-hidden shadow-sm animate-pulse"
                            >
                                <div className="h-72 bg-gray-200" />

                                <div className="p-6 bg-white">

                                    <div className="h-5 bg-gray-200 rounded w-2/3" />

                                    <div className="h-4 bg-gray-200 rounded w-1/2 mt-4" />

                                    <div className="h-4 bg-gray-200 rounded w-full mt-5" />
                                    <div className="h-4 bg-gray-200 rounded w-5/6 mt-2" />

                                </div>
                            </div>
                        ))}

                    </div>
                )}

                {/* Projects */}
                {!loading && projects.length > 0 && (
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-7">

                        {projects.map((project) => {

                            const statusClass =
                                statusStyles[project.status] ||
                                "bg-gray-100 text-gray-700";

                            return (
                                <article
                                    key={project.id}
                                    className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                                >

                                    {/* Image */}
                                    <div className="relative h-72 overflow-hidden bg-gray-100">

                                        {project.cover_image_url ? (
                                            <img
                                                src={project.cover_image_url}
                                                alt={project.title}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                            />
                                        ) : (
                                            <div className="w-full h-full bg-gradient-to-br from-blue-800 to-blue-950 flex items-center justify-center">
                                                <FolderOpen
                                                    size={65}
                                                    className="text-white/70"
                                                />
                                            </div>
                                        )}

                                        {/* Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

                                        {/* Status */}
                                        <div className="absolute top-5 left-5">

                                            <span
                                                className={`px-3 py-1.5 rounded-full text-xs font-bold ${statusClass}`}
                                            >
                                                {project.status || "Project"}
                                            </span>

                                        </div>

                                        {/* View Project */}
                                        <div className="absolute bottom-5 right-5">

                                            <Link
                                                to={`/projects/${project.slug || project.id}`}
                                                className="w-11 h-11 rounded-full bg-white text-blue-700 flex items-center justify-center shadow-lg opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
                                                aria-label={`View ${project.title}`}
                                            >
                                                <ArrowRight size={19} />
                                            </Link>

                                        </div>

                                    </div>

                                    {/* Content */}
                                    <div className="p-6">

                                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-700 transition">
                                            {project.title}
                                        </h3>

                                        {project.location && (
                                            <div className="flex items-center gap-2 mt-3 text-gray-500 text-sm">

                                                <MapPin
                                                    size={16}
                                                    className="text-yellow-600 shrink-0"
                                                />

                                                <span>
                                                    {project.location}
                                                </span>

                                            </div>
                                        )}

                                        {project.short_description && (
                                            <p className="text-gray-600 leading-6 text-sm mt-4 line-clamp-3">
                                                {project.short_description}
                                            </p>
                                        )}

                                        {project.completed_at && (
                                            <div className="flex items-center gap-2 mt-5 text-gray-400 text-xs">

                                                <CalendarDays size={15} />

                                                <span>
                                                    {project.completed_at}
                                                </span>

                                            </div>
                                        )}

                                        <Link
                                            to={`/projects/${project.slug || project.id}`}
                                            className="inline-flex items-center gap-2 mt-6 text-blue-700 font-bold text-sm group/link"
                                        >
                                            View Project
                                            <ArrowRight
                                                size={17}
                                                className="group-hover/link:translate-x-1 transition-transform"
                                            />
                                        </Link>

                                    </div>

                                </article>
                            );
                        })}

                    </div>
                )}

                {/* Empty State */}
                {!loading && projects.length === 0 && (
                    <div className="rounded-2xl bg-gray-50 border border-gray-100 py-20 px-6 text-center">

                        <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center">
                            <FolderOpen size={32} />
                        </div>

                        <h3 className="text-2xl font-bold text-gray-900 mt-6">
                            Our Portfolio Is Growing
                        </h3>

                        <p className="text-gray-500 max-w-lg mx-auto mt-3">
                            We're preparing our featured projects. Check
                            back soon to explore our latest work.
                        </p>

                        <Link
                            to="/projects"
                            className="inline-flex items-center gap-2 mt-7 bg-blue-700 hover:bg-blue-800 text-white font-bold px-7 py-3.5 rounded-xl transition"
                        >
                            Explore Projects
                            <ArrowRight size={18} />
                        </Link>

                    </div>
                )}

                {/* Bottom CTA */}
                {!loading && projects.length > 0 && (
                    <div className="text-center mt-14">

                        <Link
                            to="/projects"
                            className="inline-flex items-center gap-3 bg-blue-700 hover:bg-blue-800 text-white font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition"
                        >
                            Explore Our Full Portfolio
                            <ArrowRight size={20} />
                        </Link>

                    </div>
                )}

            </div>
        </section>
    );
}
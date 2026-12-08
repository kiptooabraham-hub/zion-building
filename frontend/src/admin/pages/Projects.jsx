import { useCallback, useEffect, useMemo, useState } from "react";
import {
    FaPlus,
    FaSyncAlt,
    FaSearch,
    FaProjectDiagram,
    FaStar,
    FaCheckCircle,
    FaClock,
    FaLayerGroup,
    FaTimes,
} from "react-icons/fa";

import ProjectModal from "../components/projects/ProjectModal";
import ProjectTable from "../components/projects/ProjectTable";

import {
    getProjects,
    createProject,
    updateProject,
    deleteProject,
} from "../services/projects";

function StatCard({ icon: Icon, label, value, description, iconClass }) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <p className="text-sm font-medium text-slate-500">
                        {label}
                    </p>

                    <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                        {value}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                        {description}
                    </p>
                </div>

                <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconClass}`}
                >
                    <Icon className="text-sm" />
                </div>
            </div>
        </div>
    );
}

function LoadingState() {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="space-y-4 animate-pulse">
                <div className="h-6 w-48 rounded bg-slate-200" />
                <div className="h-4 w-72 rounded bg-slate-100" />

                <div className="space-y-3 pt-4">
                    {[1, 2, 3, 4].map((item) => (
                        <div
                            key={item}
                            className="h-16 rounded-xl bg-slate-100"
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

function ErrorState({ message, onRetry }) {
    return (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <p className="font-semibold text-red-800">
                        Unable to load projects
                    </p>

                    <p className="mt-1 text-sm text-red-600">
                        {message}
                    </p>
                </div>

                <button
                    type="button"
                    onClick={onRetry}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
                >
                    <FaSyncAlt />
                    Try Again
                </button>
            </div>
        </div>
    );
}
function PageHeader({ eyebrow, title, subtitle, action }) {
    return (
        <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
            <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
                    {eyebrow}
                </p>

                <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                    {title}
                </h1>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                    {subtitle}
                </p>
            </div>

            {action && (
                <div className="shrink-0">
                    {action}
                </div>
            )}
        </div>
    );
}

function AdminCard({ title, subtitle, children }) {
    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {(title || subtitle) && (
                <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
                    {title && (
                        <h2 className="text-sm font-bold text-slate-900">
                            {title}
                        </h2>
                    )}

                    {subtitle && (
                        <p className="mt-1 text-xs text-slate-500">
                            {subtitle}
                        </p>
                    )}
                </div>
            )}

            <div className="p-5 sm:p-6">
                {children}
            </div>
        </div>
    );
}
export default function Projects() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const [modalOpen, setModalOpen] = useState(false);
    const [selectedProject, setSelectedProject] = useState(null);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [featuredFilter, setFeaturedFilter] = useState("All");

    const loadProjects = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getProjects();

            const data =
                response?.data?.data ??
                response?.data ??
                response;

            setProjects(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error("Failed to load projects:", err);

            setProjects([]);

            setError(
                err?.response?.data?.message ||
                    "Something went wrong while loading projects."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadProjects();
    }, [loadProjects]);

    const stats = useMemo(() => {
        const total = projects.length;

        const featured = projects.filter(
            (project) => Boolean(project.featured)
        ).length;

        const completed = projects.filter(
            (project) =>
                String(project.status || "").toLowerCase() ===
                "completed"
        ).length;

        const ongoing = projects.filter(
            (project) =>
                String(project.status || "").toLowerCase() ===
                "ongoing"
        ).length;

        const planning = projects.filter(
            (project) =>
                String(project.status || "").toLowerCase() ===
                "planning"
        ).length;

        return {
            total,
            featured,
            completed,
            ongoing,
            planning,
        };
    }, [projects]);

    const filteredProjects = useMemo(() => {
        const normalizedSearch = search.trim().toLowerCase();

        return projects.filter((project) => {
            const matchesSearch =
                !normalizedSearch ||
                [
                    project.title,
                    project.client_name,
                    project.location,
                    project.short_description,
                    project.description,
                ]
                    .filter(Boolean)
                    .some((value) =>
                        String(value)
                            .toLowerCase()
                            .includes(normalizedSearch)
                    );

            const matchesStatus =
                statusFilter === "All" ||
                String(project.status || "") === statusFilter;

            const matchesFeatured =
                featuredFilter === "All" ||
                (featuredFilter === "Featured" &&
                    Boolean(project.featured)) ||
                (featuredFilter === "Regular" &&
                    !Boolean(project.featured));

            return (
                matchesSearch &&
                matchesStatus &&
                matchesFeatured
            );
        });
    }, [
        projects,
        search,
        statusFilter,
        featuredFilter,
    ]);

    function openCreateModal() {
        setSelectedProject(null);
        setModalOpen(true);
    }

    function openEditModal(project) {
        setSelectedProject(project);
        setModalOpen(true);
    }

    function closeModal() {
        if (saving) return;

        setModalOpen(false);
        setSelectedProject(null);
    }

    async function handleSave(formData) {
        try {
            setSaving(true);
            setError("");

            if (selectedProject) {
                await updateProject(
                    selectedProject.id,
                    formData
                );
            } else {
                await createProject(formData);
            }

            setModalOpen(false);
            setSelectedProject(null);

            await loadProjects();
        } catch (err) {
            console.error("Project save error:", err);

            const message =
                err?.response?.data?.message ||
                "Failed to save project.";

            setError(message);

            throw err;
        } finally {
            setSaving(false);
        }
    }

    async function handleDelete(project) {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${project.title || "this project"}"? This action cannot be undone.`
        );

        if (!confirmed) return;

        try {
            setError("");

            await deleteProject(project.id);

            await loadProjects();
        } catch (err) {
            console.error("Project delete error:", err);

            setError(
                err?.response?.data?.message ||
                    "Failed to delete project."
            );
        }
    }

    function clearFilters() {
        setSearch("");
        setStatusFilter("All");
        setFeaturedFilter("All");
    }

    const hasFilters =
        search ||
        statusFilter !== "All" ||
        featuredFilter !== "All";

    return (
        <div className="space-y-6">
            <PageHeader
                eyebrow="Portfolio Management"
                title="Projects"
                subtitle="Manage the construction projects displayed across the Zion Building portfolio."
                action={
                    <div className="flex flex-col gap-2 sm:flex-row">
                        <button
                            type="button"
                            onClick={loadProjects}
                            disabled={loading}
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <FaSyncAlt
                                className={
                                    loading
                                        ? "animate-spin"
                                        : ""
                                }
                            />
                            Refresh
                        </button>

                        <button
                            type="button"
                            onClick={openCreateModal}
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
                        >
                            <FaPlus />
                            Add Project
                        </button>
                    </div>
                }
            />

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    icon={FaProjectDiagram}
                    label="Total Projects"
                    value={stats.total}
                    description="Projects in your portfolio"
                    iconClass="bg-blue-50 text-blue-600"
                />

                <StatCard
                    icon={FaStar}
                    label="Featured"
                    value={stats.featured}
                    description="Highlighted on the website"
                    iconClass="bg-amber-50 text-amber-600"
                />

                <StatCard
                    icon={FaCheckCircle}
                    label="Completed"
                    value={stats.completed}
                    description="Successfully completed"
                    iconClass="bg-emerald-50 text-emerald-600"
                />

                <StatCard
                    icon={FaClock}
                    label="Ongoing"
                    value={stats.ongoing}
                    description="Currently in progress"
                    iconClass="bg-purple-50 text-purple-600"
                />
            </div>

            {error && (
                <ErrorState
                    message={error}
                    onRetry={loadProjects}
                />
            )}

            {!error && (
                <>
                    {/* Filters */}
                    <AdminCard
                        title="Project Portfolio"
                        subtitle={`${filteredProjects.length} of ${projects.length} projects shown`}
                    >
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
                                <div className="relative lg:col-span-6">
                                    <FaSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-400" />

                                    <input
                                        type="search"
                                        value={search}
                                        onChange={(event) =>
                                            setSearch(
                                                event.target
                                                    .value
                                            )
                                        }
                                        placeholder="Search projects, clients or locations..."
                                        className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:bg-white focus:ring-4 focus:ring-slate-100"
                                    />
                                </div>

                                <select
                                    value={statusFilter}
                                    onChange={(event) =>
                                        setStatusFilter(
                                            event.target.value
                                        )
                                    }
                                    className="h-11 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none transition focus:border-slate-400 focus:bg-white focus:ring-4 focus:ring-slate-100 lg:col-span-3"
                                >
                                    <option value="All">
                                        All statuses
                                    </option>
                                    <option value="Planning">
                                        Planning
                                    </option>
                                    <option value="Ongoing">
                                        Ongoing
                                    </option>
                                    <option value="Completed">
                                        Completed
                                    </option>
                                    <option value="On Hold">
                                        On Hold
                                    </option>
                                    <option value="Cancelled">
                                        Cancelled
                                    </option>
                                </select>

                                <select
                                    value={featuredFilter}
                                    onChange={(event) =>
                                        setFeaturedFilter(
                                            event.target.value
                                        )
                                    }
                                    className="h-11 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none transition focus:border-slate-400 focus:bg-white focus:ring-4 focus:ring-slate-100 lg:col-span-3"
                                >
                                    <option value="All">
                                        All projects
                                    </option>
                                    <option value="Featured">
                                        Featured
                                    </option>
                                    <option value="Regular">
                                        Regular
                                    </option>
                                </select>
                            </div>

                            {hasFilters && (
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="text-xs font-medium text-slate-500">
                                        Filters active
                                    </span>

                                    <button
                                        type="button"
                                        onClick={clearFilters}
                                        className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-200"
                                    >
                                        <FaTimes />
                                        Clear filters
                                    </button>
                                </div>
                            )}
                        </div>
                    </AdminCard>

                    {/* Project list */}
                    {loading ? (
                        <LoadingState />
                    ) : (
                        <ProjectTable
                            projects={filteredProjects}
                            onEdit={openEditModal}
                            onDelete={handleDelete}
                        />
                    )}

                    {/* Portfolio summary */}
                    {!loading && projects.length > 0 && (
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                                        <FaLayerGroup />
                                    </div>

                                    <div>
                                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                            Portfolio
                                        </p>

                                        <p className="font-semibold text-slate-800">
                                            {stats.total} Projects
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                                        <FaCheckCircle />
                                    </div>

                                    <div>
                                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                            Completed
                                        </p>

                                        <p className="font-semibold text-slate-800">
                                            {stats.completed} Completed
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                                        <FaClock />
                                    </div>

                                    <div>
                                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                            Active Work
                                        </p>

                                        <p className="font-semibold text-slate-800">
                                            {stats.ongoing} Ongoing
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </>
            )}

            {modalOpen && (
                <ProjectModal
                    project={selectedProject}
                    onClose={closeModal}
                    onSave={handleSave}
                    savingFromParent={saving}
                />
            )}
        </div>
    );
}
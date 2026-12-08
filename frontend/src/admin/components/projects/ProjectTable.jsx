import {
    FaEdit,
    FaTrash,
    FaFolderOpen,
    FaMapMarkerAlt,
    FaUser,
    FaStar,
    FaCalendarAlt,
    FaExternalLinkAlt,
} from "react-icons/fa";

import StatusBadge from "./StatusBadge";

function formatDate(date) {
    if (!date) return null;

    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) {
        return String(date);
    }

    return parsed.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
}

function ProjectImage({ project }) {
    const image =
        project.cover_image ||
        project.cover_image_url ||
        project.image ||
        project.image_url;

    if (!image) {
        return (
            <div className="flex h-14 w-20 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
                <FaFolderOpen />
            </div>
        );
    }

    return (
        <div className="h-14 w-20 shrink-0 overflow-hidden rounded-xl bg-slate-100">
            <img
                src={image}
                alt={project.title || "Project"}
                className="h-full w-full object-cover transition duration-300 hover:scale-105"
                loading="lazy"
                onError={(event) => {
                    event.currentTarget.style.display = "none";
                }}
            />
        </div>
    );
}

function FeaturedBadge() {
    return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
            <FaStar className="text-[10px]" />
            Featured
        </span>
    );
}

function EmptyState() {
    return (
        <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <FaFolderOpen className="text-2xl" />
            </div>

            <h3 className="mt-5 text-base font-bold text-slate-800">
                No projects found
            </h3>

            <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                There are no projects matching your current search or
                filters. Try changing the filters or add a new project.
            </p>
        </div>
    );
}

function MobileProjectCard({ project, onEdit, onDelete }) {
    return (
        <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex gap-4">
                <ProjectImage project={project} />

                <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                            <h3 className="truncate text-sm font-bold text-slate-900">
                                {project.title ||
                                    "Untitled Project"}
                            </h3>

                            {project.client_name && (
                                <p className="mt-1 flex items-center gap-1.5 truncate text-xs text-slate-500">
                                    <FaUser className="shrink-0 text-[9px]" />
                                    {project.client_name}
                                </p>
                            )}
                        </div>

                        {project.featured && (
                            <FeaturedBadge />
                        )}
                    </div>

                    <div className="mt-3">
                        <StatusBadge
                            status={project.status}
                        />
                    </div>
                </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-2 border-t border-slate-100 pt-4">
                {project.location && (
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                        <FaMapMarkerAlt className="text-slate-400" />
                        <span className="truncate">
                            {project.location}
                        </span>
                    </div>
                )}

                {(project.start_date ||
                    project.completion_date) && (
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                        <FaCalendarAlt className="text-slate-400" />

                        <span>
                            {project.start_date
                                ? formatDate(
                                      project.start_date
                                  )
                                : "—"}

                            {" → "}

                            {project.completion_date
                                ? formatDate(
                                      project.completion_date
                                  )
                                : "Present"}
                        </span>
                    </div>
                )}
            </div>

            {project.short_description && (
                <p className="mt-3 line-clamp-2 text-xs leading-5 text-slate-500">
                    {project.short_description}
                </p>
            )}

            <div className="mt-4 flex gap-2">
                <button
                    type="button"
                    onClick={() => onEdit(project)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                    <FaEdit />
                    Edit
                </button>

                <button
                    type="button"
                    onClick={() => onDelete(project)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-100 bg-red-50 px-3 py-2.5 text-xs font-semibold text-red-600 transition hover:bg-red-100"
                >
                    <FaTrash />
                    Delete
                </button>
            </div>
        </article>
    );
}

export default function ProjectTable({
    projects = [],
    onEdit,
    onDelete,
}) {
    if (projects.length === 0) {
        return (
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <EmptyState />
            </div>
        );
    }

    return (
        <>
            {/* Mobile */}
            <div className="space-y-3 lg:hidden">
                {projects.map((project) => (
                    <MobileProjectCard
                        key={project.id}
                        project={project}
                        onEdit={onEdit}
                        onDelete={onDelete}
                    />
                ))}
            </div>

            {/* Desktop */}
            <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:block">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[1050px]">
                        <thead>
                            <tr className="border-b border-slate-200 bg-slate-50/80">
                                <th className="px-6 py-4 text-left text-[11px] font-bold uppercase tracking-wider text-slate-500">
                                    Project
                                </th>

                                <th className="px-5 py-4 text-left text-[11px] font-bold uppercase tracking-wider text-slate-500">
                                    Status
                                </th>

                                <th className="px-5 py-4 text-left text-[11px] font-bold uppercase tracking-wider text-slate-500">
                                    Location
                                </th>

                                <th className="px-5 py-4 text-left text-[11px] font-bold uppercase tracking-wider text-slate-500">
                                    Timeline
                                </th>

                                <th className="px-5 py-4 text-left text-[11px] font-bold uppercase tracking-wider text-slate-500">
                                    Featured
                                </th>

                                <th className="px-6 py-4 text-right text-[11px] font-bold uppercase tracking-wider text-slate-500">
                                    Actions
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">
                            {projects.map((project) => (
                                <tr
                                    key={project.id}
                                    className="group transition hover:bg-slate-50/70"
                                >
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-4">
                                            <ProjectImage
                                                project={
                                                    project
                                                }
                                            />

                                            <div className="min-w-0">
                                                <div className="flex items-center gap-2">
                                                    <h3 className="max-w-[260px] truncate text-sm font-bold text-slate-900">
                                                        {project.title ||
                                                            "Untitled Project"}
                                                    </h3>

                                                    {project.featured && (
                                                        <FaStar className="shrink-0 text-xs text-amber-500" />
                                                    )}
                                                </div>

                                                {project.client_name ? (
                                                    <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                                                        <FaUser className="text-[9px] text-slate-400" />
                                                        {project.client_name}
                                                    </p>
                                                ) : (
                                                    <p className="mt-1 text-xs text-slate-400">
                                                        No client specified
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </td>

                                    <td className="px-5 py-4">
                                        <StatusBadge
                                            status={
                                                project.status
                                            }
                                        />
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="flex max-w-[180px] items-center gap-2 text-sm text-slate-600">
                                            <FaMapMarkerAlt className="shrink-0 text-xs text-slate-400" />

                                            <span className="truncate">
                                                {project.location ||
                                                    "—"}
                                            </span>
                                        </div>
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="text-xs text-slate-500">
                                            <div>
                                                {project.start_date
                                                    ? formatDate(
                                                          project.start_date
                                                      )
                                                    : "No start date"}
                                            </div>

                                            <div className="mt-1 text-slate-400">
                                                {project.completion_date
                                                    ? formatDate(
                                                          project.completion_date
                                                      )
                                                    : "Not completed"}
                                            </div>
                                        </div>
                                    </td>

                                    <td className="px-5 py-4">
                                        {project.featured ? (
                                            <FeaturedBadge />
                                        ) : (
                                            <span className="text-xs font-medium text-slate-400">
                                                Regular
                                            </span>
                                        )}
                                    </td>

                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    onEdit(
                                                        project
                                                    )
                                                }
                                                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                                                title="Edit project"
                                                aria-label={`Edit ${project.title || "project"}`}
                                            >
                                                <FaEdit />
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    onDelete(
                                                        project
                                                    )
                                                }
                                                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-red-100 bg-white text-red-500 transition hover:bg-red-50"
                                                title="Delete project"
                                                aria-label={`Delete ${project.title || "project"}`}
                                            >
                                                <FaTrash />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="border-t border-slate-100 bg-slate-50/50 px-6 py-3">
                    <p className="text-xs text-slate-400">
                        Showing{" "}
                        <span className="font-semibold text-slate-600">
                            {projects.length}
                        </span>{" "}
                        {projects.length === 1
                            ? "project"
                            : "projects"}
                    </p>
                </div>
            </div>
        </>
    );
}
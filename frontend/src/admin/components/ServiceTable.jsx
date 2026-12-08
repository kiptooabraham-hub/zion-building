import {
    FaEdit,
    FaTrash,
    FaStar,
    FaCheckCircle,
    FaTimesCircle,
} from "react-icons/fa";

function StatusBadge({ active }) {
    return active ? (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            <FaCheckCircle className="text-[10px]" />
            Active
        </span>
    ) : (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
            <FaTimesCircle className="text-[10px]" />
            Inactive
        </span>
    );
}

function FeaturedBadge({ featured }) {
    return featured ? (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
            <FaStar className="text-[10px]" />
            Featured
        </span>
    ) : (
        <span className="text-xs text-slate-400">Standard</span>
    );
}

export default function ServiceTable({
    services = [],
    onEdit,
    onDelete,
}) {
    if (!services.length) {
        return (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                    <FaCheckCircle />
                </div>

                <h3 className="text-base font-bold text-slate-800">
                    No services found
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                    Try changing your search or add a new service.
                </p>
            </div>
        );
    }

    return (
        <>
            {/* Mobile cards */}
            <div className="grid gap-4 md:hidden">
                {services.map((service) => (
                    <div
                        key={service.id}
                        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                    >
                        <div className="flex gap-4">
                            <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                                {service.image ? (
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        className="h-full w-full object-cover"
                                        loading="lazy"
                                    />
                                ) : (
                                    <div className="flex h-full items-center justify-center text-xs text-slate-400">
                                        No image
                                    </div>
                                )}
                            </div>

                            <div className="min-w-0 flex-1">
                                <div className="flex items-start justify-between gap-2">
                                    <div>
                                        <h3 className="truncate font-bold text-slate-800">
                                            {service.title}
                                        </h3>

                                        <p className="mt-1 line-clamp-2 text-xs text-slate-500">
                                            {service.short_description ||
                                                "No short description"}
                                        </p>
                                    </div>

                                    <span className="shrink-0 rounded-lg bg-slate-100 px-2 py-1 text-xs font-bold text-slate-600">
                                        #{service.display_order ?? 0}
                                    </span>
                                </div>

                                <div className="mt-3 flex flex-wrap gap-2">
                                    <StatusBadge
                                        active={service.is_active}
                                    />

                                    <FeaturedBadge
                                        featured={service.featured}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="mt-4 flex gap-2 border-t border-slate-100 pt-3">
                            <button
                                type="button"
                                onClick={() => onEdit(service)}
                                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
                            >
                                <FaEdit />
                                Edit
                            </button>

                            <button
                                type="button"
                                onClick={() => onDelete(service)}
                                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100"
                            >
                                <FaTrash />
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Desktop table */}
            <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:block">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[850px]">
                        <thead>
                            <tr className="border-b border-slate-200 bg-slate-50">
                                <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
                                    Service
                                </th>

                                <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
                                    Featured
                                </th>

                                <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
                                    Status
                                </th>

                                <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
                                    Order
                                </th>

                                <th className="px-5 py-4 text-right text-xs font-bold uppercase tracking-wide text-slate-500">
                                    Actions
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">
                            {services.map((service) => (
                                <tr
                                    key={service.id}
                                    className="transition hover:bg-slate-50/70"
                                >
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-4">
                                            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                                                {service.image ? (
                                                    <img
                                                        src={service.image}
                                                        alt={service.title}
                                                        className="h-full w-full object-cover"
                                                        loading="lazy"
                                                    />
                                                ) : (
                                                    <div className="flex h-full items-center justify-center text-[10px] text-slate-400">
                                                        No image
                                                    </div>
                                                )}
                                            </div>

                                            <div className="min-w-0">
                                                <p className="font-bold text-slate-800">
                                                    {service.title}
                                                </p>

                                                <p className="mt-1 max-w-md truncate text-xs text-slate-500">
                                                    {service.short_description ||
                                                        "No short description"}
                                                </p>
                                            </div>
                                        </div>
                                    </td>

                                    <td className="px-5 py-4">
                                        <FeaturedBadge
                                            featured={service.featured}
                                        />
                                    </td>

                                    <td className="px-5 py-4">
                                        <StatusBadge
                                            active={service.is_active}
                                        />
                                    </td>

                                    <td className="px-5 py-4">
                                        <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600">
                                            {service.display_order ?? 0}
                                        </span>
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    onEdit(service)
                                                }
                                                className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition hover:bg-blue-100"
                                                title="Edit service"
                                            >
                                                <FaEdit />
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    onDelete(service)
                                                }
                                                className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-red-600 transition hover:bg-red-100"
                                                title="Delete service"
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
            </div>
        </>
    );
}
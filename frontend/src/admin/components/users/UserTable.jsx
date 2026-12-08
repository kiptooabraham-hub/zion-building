import {
    FaEdit,
    FaTrash,
    FaUserShield,
    FaEnvelope,
    FaCalendarAlt,
} from "react-icons/fa";

function getRole(user) {
    return (
        user.roles?.[0]?.name ||
        user.role ||
        "No Role"
    );
}

function getInitials(name = "") {
    const parts = name.trim().split(/\s+/).filter(Boolean);

    if (!parts.length) return "U";

    if (parts.length === 1) {
        return parts[0].charAt(0).toUpperCase();
    }

    return (
        parts[0].charAt(0) +
        parts[parts.length - 1].charAt(0)
    ).toUpperCase();
}

function getRoleStyles(role) {
    switch (role) {
        case "Super Admin":
            return {
                badge: "bg-purple-50 text-purple-700 border-purple-200",
                avatar: "bg-purple-100 text-purple-700",
            };

        case "Admin":
            return {
                badge: "bg-blue-50 text-blue-700 border-blue-200",
                avatar: "bg-blue-100 text-blue-700",
            };

        case "Editor":
            return {
                badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
                avatar: "bg-emerald-100 text-emerald-700",
            };

        default:
            return {
                badge: "bg-slate-50 text-slate-600 border-slate-200",
                avatar: "bg-slate-100 text-slate-600",
            };
    }
}

function formatDate(date) {
    if (!date) return "—";

    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) {
        return "—";
    }

    return parsed.toLocaleDateString(undefined, {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
}

function LoadingState() {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="hidden md:block">
                <div className="space-y-4">
                    {[1, 2, 3, 4, 5].map((item) => (
                        <div
                            key={item}
                            className="flex items-center gap-4 animate-pulse"
                        >
                            <div className="h-11 w-11 rounded-full bg-slate-200" />

                            <div className="flex-1 space-y-2">
                                <div className="h-3.5 w-40 rounded bg-slate-200" />
                                <div className="h-3 w-24 rounded bg-slate-100" />
                            </div>

                            <div className="h-8 w-36 rounded bg-slate-100" />
                            <div className="h-8 w-24 rounded bg-slate-100" />
                            <div className="h-8 w-20 rounded bg-slate-100" />
                        </div>
                    ))}
                </div>
            </div>

            <div className="md:hidden space-y-4">
                {[1, 2, 3].map((item) => (
                    <div
                        key={item}
                        className="rounded-xl border border-slate-100 p-4 animate-pulse"
                    >
                        <div className="flex gap-3">
                            <div className="h-11 w-11 rounded-full bg-slate-200" />

                            <div className="flex-1 space-y-2">
                                <div className="h-4 w-32 rounded bg-slate-200" />
                                <div className="h-3 w-44 rounded bg-slate-100" />
                            </div>
                        </div>

                        <div className="mt-4 h-8 w-24 rounded bg-slate-100" />
                    </div>
                ))}
            </div>

            <p className="mt-6 text-center text-sm text-slate-500">
                Loading users...
            </p>
        </div>
    );
}

function EmptyState() {
    return (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-500">
                <FaUserShield className="text-2xl" />
            </div>

            <h3 className="mt-5 text-lg font-bold text-slate-800">
                No users found
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                There are no user accounts matching your current
                search. Try changing your search or add a new user.
            </p>
        </div>
    );
}

export default function UserTable({
    users = [],
    loading = false,
    onEdit,
    onDelete,
}) {
    if (loading) {
        return <LoadingState />;
    }

    if (!users.length) {
        return <EmptyState />;
    }

    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {/* Desktop */}
            <div className="hidden md:block">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[760px] text-left">
                        <thead>
                            <tr className="border-b border-slate-200 bg-slate-50/80">
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                                    User
                                </th>

                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Email
                                </th>

                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Role
                                </th>

                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Created
                                </th>

                                <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Actions
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">
                            {users.map((user) => {
                                const role = getRole(user);
                                const styles = getRoleStyles(role);

                                return (
                                    <tr
                                        key={user.id}
                                        className="group transition hover:bg-slate-50/70"
                                    >
                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-3">
                                                <div
                                                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${styles.avatar}`}
                                                >
                                                    {getInitials(user.name)}
                                                </div>

                                                <div className="min-w-0">
                                                    <p className="truncate font-semibold text-slate-800">
                                                        {user.name || "Unnamed User"}
                                                    </p>

                                                    <p className="mt-0.5 text-xs text-slate-400">
                                                        User ID #{user.id}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>

                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-2 text-sm text-slate-600">
                                                <FaEnvelope className="text-xs text-slate-400" />
                                                <span className="truncate">
                                                    {user.email || "—"}
                                                </span>
                                            </div>
                                        </td>

                                        <td className="px-6 py-5">
                                            <span
                                                className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-semibold ${styles.badge}`}
                                            >
                                                {role}
                                            </span>
                                        </td>

                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-2 text-sm text-slate-500">
                                                <FaCalendarAlt className="text-xs text-slate-400" />
                                                {formatDate(user.created_at)}
                                            </div>
                                        </td>

                                        <td className="px-6 py-5">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => onEdit(user)}
                                                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                                                    title={`Edit ${user.name || "user"}`}
                                                    aria-label={`Edit ${user.name || "user"}`}
                                                >
                                                    <FaEdit className="text-sm" />
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => onDelete(user)}
                                                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                                                    title={`Delete ${user.name || "user"}`}
                                                    aria-label={`Delete ${user.name || "user"}`}
                                                >
                                                    <FaTrash className="text-sm" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Mobile */}
            <div className="divide-y divide-slate-100 md:hidden">
                {users.map((user) => {
                    const role = getRole(user);
                    const styles = getRoleStyles(role);

                    return (
                        <div
                            key={user.id}
                            className="p-4 transition hover:bg-slate-50"
                        >
                            <div className="flex items-start gap-3">
                                <div
                                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${styles.avatar}`}
                                >
                                    {getInitials(user.name)}
                                </div>

                                <div className="min-w-0 flex-1">
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="min-w-0">
                                            <h3 className="truncate font-semibold text-slate-800">
                                                {user.name || "Unnamed User"}
                                            </h3>

                                            <p className="mt-0.5 truncate text-xs text-slate-400">
                                                ID #{user.id}
                                            </p>
                                        </div>

                                        <span
                                            className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${styles.badge}`}
                                        >
                                            {role}
                                        </span>
                                    </div>

                                    <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                                        <FaEnvelope className="shrink-0 text-xs text-slate-400" />
                                        <span className="truncate">
                                            {user.email || "No email"}
                                        </span>
                                    </div>

                                    <div className="mt-2 flex items-center gap-2 text-xs text-slate-400">
                                        <FaCalendarAlt />
                                        Created {formatDate(user.created_at)}
                                    </div>
                                </div>
                            </div>

                            <div className="mt-4 flex gap-2">
                                <button
                                    type="button"
                                    onClick={() => onEdit(user)}
                                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
                                >
                                    <FaEdit />
                                    Edit
                                </button>

                                <button
                                    type="button"
                                    onClick={() => onDelete(user)}
                                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-700 transition hover:bg-red-100"
                                >
                                    <FaTrash />
                                    Delete
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
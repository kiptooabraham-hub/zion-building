import { useEffect, useMemo, useState } from "react";
import {
    FaCheckCircle,
    FaExclamationCircle,
    FaFilter,
    FaPlus,
    FaSearch,
    FaSyncAlt,
    FaTimes,
    FaUserEdit,
    FaUsers,
    FaUserShield,
} from "react-icons/fa";

import UserTable from "../components/users/UserTable";
import UserModal from "../components/users/UserModal";
import DeleteModal from "../components/DeleteModal";

import {
    getUsers,
    createUser,
    updateUser,
    deleteUser,
} from "../../services/userService";

const ROLE_OPTIONS = [
    "All Roles",
    "Super Admin",
    "Admin",
    "Editor",
];

export default function Users() {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState("All Roles");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [modalOpen, setModalOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);

    const [deleteOpen, setDeleteOpen] = useState(false);
    const [userToDelete, setUserToDelete] = useState(null);

    const [feedbackOpen, setFeedbackOpen] = useState(false);
    const [feedbackType, setFeedbackType] = useState("success");
    const [feedbackMessage, setFeedbackMessage] = useState("");

    const showFeedback = (type, message) => {
        setFeedbackType(type);
        setFeedbackMessage(message);
        setFeedbackOpen(true);

        window.setTimeout(() => {
            setFeedbackOpen(false);
        }, 3500);
    };

    const loadUsers = async () => {
        setLoading(true);
        setError("");

        try {
            const response = await getUsers(search);

            const data =
                response?.data ??
                response ??
                [];

            setUsers(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error("Failed to load users:", err);

            const message =
                err?.response?.data?.message ||
                "Failed to load users. Please try again.";

            setError(message);
            showFeedback("error", message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadUsers();
    }, []);

    const filteredUsers = useMemo(() => {
        if (roleFilter === "All Roles") {
            return users;
        }

        return users.filter((user) => {
            const role =
                user?.role?.name ||
                user?.role ||
                "";

            return String(role).toLowerCase() ===
                roleFilter.toLowerCase();
        });
    }, [users, roleFilter]);

    const totalUsers = users.length;

    const administrators = users.filter((user) => {
        const role =
            user?.role?.name ||
            user?.role ||
            "";

        return ["admin", "super admin"].includes(
            String(role).toLowerCase()
        );
    }).length;

    const editors = users.filter((user) => {
        const role =
            user?.role?.name ||
            user?.role ||
            "";

        return String(role).toLowerCase() === "editor";
    }).length;

    const handleAddUser = () => {
        setSelectedUser(null);
        setError("");
        setModalOpen(true);
    };

    const handleEditUser = (user) => {
        setSelectedUser(user);
        setError("");
        setModalOpen(true);
    };

    const handleCloseModal = () => {
        if (saving) return;

        setModalOpen(false);
        setSelectedUser(null);
    };

    const handleSaveUser = async (formData) => {
        setSaving(true);
        setError("");

        try {
            if (selectedUser?.id) {
                await updateUser(selectedUser.id, formData);

                setSuccess("User updated successfully.");
                showFeedback(
                    "success",
                    "User updated successfully."
                );
            } else {
                await createUser(formData);

                setSuccess("User created successfully.");
                showFeedback(
                    "success",
                    "User created successfully."
                );
            }

            setModalOpen(false);
            setSelectedUser(null);

            await loadUsers();
        } catch (err) {
            console.error("Failed to save user:", err);

            const message =
                err?.response?.data?.message ||
                err?.response?.data?.errors
                    ? Object.values(
                          err.response.data.errors
                      )
                          .flat()
                          .join(" ")
                    : "Failed to save user. Please check the form and try again.";

            setError(message);

            showFeedback("error", message);
        } finally {
            setSaving(false);
        }
    };

    const handleDeleteClick = (user) => {
        setUserToDelete(user);
        setDeleteOpen(true);
    };

    const handleDeleteConfirm = async () => {
        if (!userToDelete?.id) return;

        setSaving(true);
        setError("");

        try {
            await deleteUser(userToDelete.id);

            setDeleteOpen(false);
            setUserToDelete(null);

            setSuccess("User deleted successfully.");

            showFeedback(
                "success",
                "User deleted successfully."
            );

            await loadUsers();
        } catch (err) {
            console.error("Failed to delete user:", err);

            const message =
                err?.response?.data?.message ||
                "Failed to delete user. Please try again.";

            setError(message);

            showFeedback("error", message);
        } finally {
            setSaving(false);
        }
    };

    const clearFilters = () => {
        setSearch("");
        setRoleFilter("All Roles");
    };

    return (
        <div className="relative min-h-full overflow-hidden rounded-3xl bg-slate-100">
            {/* Background image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage:
                        "url('/images/users.jpg')",
                }}
            />

            {/* Background overlay */}
            <div className="absolute inset-0 bg-slate-950/70" />

            {/* Content */}
            <div className="relative z-10 min-h-full p-4 sm:p-6 lg:p-8">
                <div className="mx-auto max-w-[1600px] space-y-6">

                    {/* Header */}
                    <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                        <div>
                            <div className="mb-2 flex items-center gap-2">
                                <span className="h-2 w-2 rounded-full bg-blue-400" />
                                <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-200">
                                    Administration
                                </span>
                            </div>

                            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                                Users Management
                            </h1>

                            <p className="mt-1 max-w-2xl text-sm text-slate-200 sm:text-base">
                                Manage administrators, editors and
                                other users who have access to the
                                Zion Building administration system.
                            </p>
                        </div>

                        <div className="flex flex-col gap-2 sm:flex-row">
                            <button
                                type="button"
                                onClick={loadUsers}
                                disabled={loading}
                                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-60"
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
                                onClick={handleAddUser}
                                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-bold text-white shadow-lg shadow-blue-900/30 transition hover:bg-blue-500 active:scale-[0.98]"
                            >
                                <FaPlus />
                                Add User
                            </button>
                        </div>
                    </div>

                    {/* Statistics */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        <div className="rounded-2xl border border-white/20 bg-white/95 p-5 shadow-xl shadow-slate-950/10 backdrop-blur-xl">
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-sm font-medium text-slate-500">
                                        Total Users
                                    </p>

                                    <p className="mt-2 text-3xl font-bold text-slate-900">
                                        {totalUsers}
                                    </p>
                                </div>

                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                                    <FaUsers />
                                </div>
                            </div>

                            <p className="mt-3 text-xs text-slate-500">
                                All registered administration users
                            </p>
                        </div>

                        <div className="rounded-2xl border border-white/20 bg-white/95 p-5 shadow-xl shadow-slate-950/10 backdrop-blur-xl">
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-sm font-medium text-slate-500">
                                        Administrators
                                    </p>

                                    <p className="mt-2 text-3xl font-bold text-slate-900">
                                        {administrators}
                                    </p>
                                </div>

                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                                    <FaUserShield />
                                </div>
                            </div>

                            <p className="mt-3 text-xs text-slate-500">
                                Admin and Super Admin accounts
                            </p>
                        </div>

                        <div className="rounded-2xl border border-white/20 bg-white/95 p-5 shadow-xl shadow-slate-950/10 backdrop-blur-xl sm:col-span-2 xl:col-span-1">
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-sm font-medium text-slate-500">
                                        Editors
                                    </p>

                                    <p className="mt-2 text-3xl font-bold text-slate-900">
                                        {editors}
                                    </p>
                                </div>

                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                                    <FaUserEdit />
                                </div>
                            </div>

                            <p className="mt-3 text-xs text-slate-500">
                                Users with editor-level access
                            </p>
                        </div>
                    </div>

                    {/* Search and filters */}
                    <div className="rounded-2xl border border-white/20 bg-white/95 p-4 shadow-xl shadow-slate-950/10 backdrop-blur-xl sm:p-5">
                        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
                            <div className="relative flex-1">
                                <FaSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                                <input
                                    type="search"
                                    value={search}
                                    onChange={(event) =>
                                        setSearch(
                                            event.target.value
                                        )
                                    }
                                    onKeyDown={(event) => {
                                        if (
                                            event.key === "Enter"
                                        ) {
                                            loadUsers();
                                        }
                                    }}
                                    placeholder="Search users by name or email..."
                                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                />
                            </div>

                            <div className="flex flex-col gap-3 sm:flex-row">
                                <div className="relative">
                                    <FaFilter className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                                    <select
                                        value={roleFilter}
                                        onChange={(event) =>
                                            setRoleFilter(
                                                event.target.value
                                            )
                                        }
                                        className="h-12 w-full min-w-[190px] appearance-none rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-10 text-sm font-medium text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 sm:w-auto"
                                    >
                                        {ROLE_OPTIONS.map(
                                            (role) => (
                                                <option
                                                    key={role}
                                                    value={role}
                                                >
                                                    {role}
                                                </option>
                                            )
                                        )}
                                    </select>
                                </div>

                                {(search ||
                                    roleFilter !==
                                        "All Roles") && (
                                    <button
                                        type="button"
                                        onClick={clearFilters}
                                        className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
                                    >
                                        <FaTimes />
                                        Clear
                                    </button>
                                )}

                                <button
                                    type="button"
                                    onClick={loadUsers}
                                    disabled={loading}
                                    className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 text-sm font-bold text-white transition hover:bg-slate-800 disabled:opacity-60"
                                >
                                    <FaSearch />
                                    Search
                                </button>
                            </div>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
                            <p className="text-xs text-slate-500">
                                Showing{" "}
                                <span className="font-bold text-slate-800">
                                    {filteredUsers.length}
                                </span>{" "}
                                of{" "}
                                <span className="font-bold text-slate-800">
                                    {users.length}
                                </span>{" "}
                                users
                            </p>

                            {roleFilter !== "All Roles" && (
                                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                                    Filter: {roleFilter}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Error banner */}
                    {error && (
                        <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-red-700 shadow-sm">
                            <FaExclamationCircle className="mt-0.5 shrink-0" />

                            <div className="min-w-0 flex-1">
                                <p className="text-sm font-semibold">
                                    Something went wrong
                                </p>

                                <p className="mt-1 text-sm">
                                    {error}
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setError("")}
                                className="rounded-lg p-1 text-red-500 transition hover:bg-red-100"
                                aria-label="Close error"
                            >
                                <FaTimes />
                            </button>
                        </div>
                    )}

                    {/* Users table/cards */}
                    <UserTable
                        users={filteredUsers}
                        loading={loading}
                        onEdit={handleEditUser}
                        onDelete={handleDeleteClick}
                    />
                </div>
            </div>

            {/* User modal */}
            <UserModal
                isOpen={modalOpen}
                user={selectedUser}
                onClose={handleCloseModal}
                onSubmit={handleSaveUser}
                loading={saving}
            />

            {/* Delete modal */}
            <DeleteModal
                isOpen={deleteOpen}
                onClose={() => {
                    if (!saving) {
                        setDeleteOpen(false);
                        setUserToDelete(null);
                    }
                }}
                onConfirm={handleDeleteConfirm}
                loading={saving}
                title="Delete User"
                message={
                    userToDelete
                        ? `Are you sure you want to delete ${userToDelete.name}? This action cannot be undone.`
                        : "Are you sure you want to delete this user?"
                }
            />

            {/* Feedback */}
            {feedbackOpen && (
                <div className="fixed inset-x-4 bottom-5 z-[100] sm:left-auto sm:right-6 sm:max-w-md">
                    <div
                        className={`flex items-start gap-3 rounded-2xl border p-4 shadow-2xl backdrop-blur-xl ${
                            feedbackType === "success"
                                ? "border-emerald-200 bg-white/95 text-emerald-700"
                                : "border-red-200 bg-white/95 text-red-700"
                        }`}
                    >
                        <div className="mt-0.5 shrink-0">
                            {feedbackType === "success" ? (
                                <FaCheckCircle />
                            ) : (
                                <FaExclamationCircle />
                            )}
                        </div>

                        <div className="min-w-0 flex-1">
                            <p className="text-sm font-bold">
                                {feedbackType === "success"
                                    ? "Success"
                                    : "Error"}
                            </p>

                            <p className="mt-1 text-sm text-slate-600">
                                {feedbackMessage}
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={() =>
                                setFeedbackOpen(false)
                            }
                            className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
                            aria-label="Close notification"
                        >
                            <FaTimes />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
import { useEffect, useMemo, useState } from "react";
import {
    FaPlus,
    FaSyncAlt,
    FaSearch,
    FaConciergeBell,
    FaStar,
    FaCheckCircle,
    FaEyeSlash,
} from "react-icons/fa";

import ServiceTable from "../components/ServiceTable";
import ServiceModal from "../components/ServiceModal";
import DeleteModal from "../components/DeleteModal";

import {
    getServices,
    createService,
    updateService,
    deleteService,
} from "../services/serviceService";

function PageHeader({
    onRefresh,
    onAdd,
    loading,
}) {
    return (
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
                    Website Content
                </p>

                <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                    Services
                </h1>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                    Manage the services displayed across the Zion
                    Building website.
                </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
                <button
                    type="button"
                    onClick={onRefresh}
                    disabled={loading}
                    className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-60"
                >
                    <FaSyncAlt
                        className={loading ? "animate-spin" : ""}
                    />
                    Refresh
                </button>

                <button
                    type="button"
                    onClick={onAdd}
                    className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700"
                >
                    <FaPlus />
                    Add Service
                </button>
            </div>
        </div>
    );
}

function StatCard({
    icon,
    label,
    value,
    description,
    className,
}) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
                        {label}
                    </p>

                    <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                        {value}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                        {description}
                    </p>
                </div>

                <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${className}`}
                >
                    {icon}
                </div>
            </div>
        </div>
    );
}

function LoadingState() {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="space-y-4">
                {[1, 2, 3, 4].map((item) => (
                    <div
                        key={item}
                        className="flex animate-pulse gap-4"
                    >
                        <div className="h-14 w-14 rounded-xl bg-slate-200" />

                        <div className="flex-1 space-y-2">
                            <div className="h-4 w-1/3 rounded bg-slate-200" />
                            <div className="h-3 w-2/3 rounded bg-slate-100" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default function Services() {
    const [services, setServices] = useState([]);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [featuredFilter, setFeaturedFilter] =
        useState("all");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [modalOpen, setModalOpen] = useState(false);
    const [deleteOpen, setDeleteOpen] = useState(false);

    const [selectedService, setSelectedService] =
        useState(null);

    async function loadServices() {
        try {
            setLoading(true);
            setError("");

            const response = await getServices(search, true);

            const data =
                response?.data?.data ??
                response?.data ??
                response ??
                [];

            setServices(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error(err);

            setError(
                err?.response?.data?.message ||
                    "Unable to load services. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        const timer = setTimeout(() => {
            loadServices();
        }, 300);

        return () => clearTimeout(timer);
    }, [search]);

    useEffect(() => {
        if (!success) return;

        const timer = setTimeout(() => {
            setSuccess("");
        }, 3500);

        return () => clearTimeout(timer);
    }, [success]);

    function openCreate() {
        setSelectedService(null);
        setModalOpen(true);
        setError("");
    }

    function openEdit(service) {
        setSelectedService(service);
        setModalOpen(true);
        setError("");
    }

    async function handleSave(formData) {
        try {
            setSaving(true);
            setError("");

            if (selectedService?.id) {
                await updateService(
                    selectedService.id,
                    formData
                );

                setSuccess("Service updated successfully.");
            } else {
                await createService(formData);

                setSuccess("Service created successfully.");
            }

            setModalOpen(false);
            setSelectedService(null);

            await loadServices();
        } catch (err) {
            console.error(err);

            const validationErrors =
                err?.response?.data?.errors;

            if (validationErrors) {
                const firstError = Object.values(
                    validationErrors
                )?.[0]?.[0];

                setError(
                    firstError ||
                        "Please check the information and try again."
                );
            } else {
                setError(
                    err?.response?.data?.message ||
                        "Unable to save service. Please try again."
                );
            }
        } finally {
            setSaving(false);
        }
    }

    function openDelete(service) {
        setSelectedService(service);
        setDeleteOpen(true);
        setError("");
    }

    async function confirmDelete() {
        if (!selectedService?.id) return;

        try {
            setSaving(true);
            setError("");

            await deleteService(selectedService.id);

            setDeleteOpen(false);
            setSelectedService(null);

            setSuccess("Service deleted successfully.");

            await loadServices();
        } catch (err) {
            console.error(err);

            setError(
                err?.response?.data?.message ||
                    "Unable to delete service. Please try again."
            );
        } finally {
            setSaving(false);
        }
    }

    const stats = useMemo(() => {
        const total = services.length;

        const active = services.filter(
            (service) => service.is_active
        ).length;

        const inactive = services.filter(
            (service) => !service.is_active
        ).length;

        const featured = services.filter(
            (service) => service.featured
        ).length;

        return {
            total,
            active,
            inactive,
            featured,
        };
    }, [services]);

    const filteredServices = useMemo(() => {
        return services.filter((service) => {
            if (
                statusFilter === "active" &&
                !service.is_active
            ) {
                return false;
            }

            if (
                statusFilter === "inactive" &&
                service.is_active
            ) {
                return false;
            }

            if (
                featuredFilter === "featured" &&
                !service.featured
            ) {
                return false;
            }

            if (
                featuredFilter === "standard" &&
                service.featured
            ) {
                return false;
            }

            return true;
        });
    }, [
        services,
        statusFilter,
        featuredFilter,
    ]);

    return (
        <div className="mx-auto max-w-[1600px]">
            <PageHeader
                onRefresh={loadServices}
                onAdd={openCreate}
                loading={loading}
            />

            {/* Feedback */}
            {error && (
                <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                    {error}
                </div>
            )}

            {success && (
                <div className="mb-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                    {success}
                </div>
            )}

            {/* Statistics */}
            <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    icon={<FaConciergeBell />}
                    label="Total Services"
                    value={stats.total}
                    description="Services in the admin system"
                    className="bg-blue-50 text-blue-600"
                />

                <StatCard
                    icon={<FaCheckCircle />}
                    label="Active"
                    value={stats.active}
                    description="Currently visible on website"
                    className="bg-emerald-50 text-emerald-600"
                />

                <StatCard
                    icon={<FaEyeSlash />}
                    label="Inactive"
                    value={stats.inactive}
                    description="Hidden from public pages"
                    className="bg-slate-100 text-slate-500"
                />

                <StatCard
                    icon={<FaStar />}
                    label="Featured"
                    value={stats.featured}
                    description="Highlighted services"
                    className="bg-amber-50 text-amber-600"
                />
            </div>

            {/* Filters */}
            <div className="mb-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
                    <div className="relative flex-1">
                        <FaSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-400" />

                        <input
                            type="search"
                            value={search}
                            onChange={(event) =>
                                setSearch(event.target.value)
                            }
                            placeholder="Search services..."
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50"
                        />
                    </div>

                    <select
                        value={statusFilter}
                        onChange={(event) =>
                            setStatusFilter(event.target.value)
                        }
                        className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                    >
                        <option value="all">
                            All Statuses
                        </option>

                        <option value="active">
                            Active
                        </option>

                        <option value="inactive">
                            Inactive
                        </option>
                    </select>

                    <select
                        value={featuredFilter}
                        onChange={(event) =>
                            setFeaturedFilter(event.target.value)
                        }
                        className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                    >
                        <option value="all">
                            All Services
                        </option>

                        <option value="featured">
                            Featured
                        </option>

                        <option value="standard">
                            Standard
                        </option>
                    </select>
                </div>

                <div className="mt-3 text-xs text-slate-400">
                    Showing{" "}
                    <span className="font-bold text-slate-600">
                        {filteredServices.length}
                    </span>{" "}
                    of{" "}
                    <span className="font-bold text-slate-600">
                        {services.length}
                    </span>{" "}
                    services
                </div>
            </div>

            {/* Content */}
            {loading ? (
                <LoadingState />
            ) : (
                <ServiceTable
                    services={filteredServices}
                    onEdit={openEdit}
                    onDelete={openDelete}
                />
            )}

            {/* Create/Edit */}
            <ServiceModal
                open={modalOpen}
                title={
                    selectedService
                        ? "Edit Service"
                        : "Add New Service"
                }
                initialData={selectedService || {}}
                onClose={() => {
                    if (!saving) {
                        setModalOpen(false);
                        setSelectedService(null);
                    }
                }}
                onSave={handleSave}
                loading={saving}
            />

            {/* Delete */}
            <DeleteModal
                open={deleteOpen}
                title="Delete Service"
                message={`Are you sure you want to delete "${
                    selectedService?.title || "this service"
                }"? This action cannot be undone.`}
                onCancel={() => {
                    if (!saving) {
                        setDeleteOpen(false);
                        setSelectedService(null);
                    }
                }}
                onConfirm={confirmDelete}
                loading={saving}
            />
        </div>
    );
}
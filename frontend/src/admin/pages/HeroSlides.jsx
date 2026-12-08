import { useEffect, useMemo, useState } from "react";
import {
    FaPlus,
    FaSyncAlt,
    FaSearch,
    FaImages,
    FaCheckCircle,
    FaEyeSlash,
    FaStar,
} from "react-icons/fa";

import HeroSlideCard from "../components/hero-slides/HeroSlideCard";
import HeroSlideModal from "../components/hero-slides/HeroSlideModal";
import DeleteModal from "../components/DeleteModal";

import {
    getHeroSlides,
    createHeroSlide,
    updateHeroSlide,
    deleteHeroSlide,
} from "../services/heroSlideService";

export default function HeroSlides() {
    const [slides, setSlides] = useState([]);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] =
        useState("all");
    const [featuredFilter, setFeaturedFilter] =
        useState("all");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [modalOpen, setModalOpen] = useState(false);
    const [deleteOpen, setDeleteOpen] = useState(false);

    const [selectedSlide, setSelectedSlide] =
        useState(null);

    async function loadSlides() {
        try {
            setLoading(true);
            setError("");

            const response = await getHeroSlides({
                search,
            });

            const data =
                response?.data?.data ??
                response?.data ??
                response ??
                [];

            setSlides(
                Array.isArray(data) ? data : []
            );
        } catch (err) {
            console.error(err);

            setError(
                err?.response?.data?.message ||
                    "Unable to load hero slides. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        const timer = setTimeout(() => {
            loadSlides();
        }, 300);

        return () => clearTimeout(timer);
    }, [search]);

    useEffect(() => {
        if (!success) {
            return;
        }

        const timer = setTimeout(() => {
            setSuccess("");
        }, 3500);

        return () => clearTimeout(timer);
    }, [success]);

    function openCreate() {
        setSelectedSlide(null);
        setModalOpen(true);
        setError("");
    }

    function openEdit(slide) {
        setSelectedSlide(slide);
        setModalOpen(true);
        setError("");
    }

    async function handleSave(formData) {
        try {
            setSaving(true);
            setError("");

            if (selectedSlide?.id) {
                await updateHeroSlide(
                    selectedSlide.id,
                    formData
                );

                setSuccess(
                    "Hero slide updated successfully."
                );
            } else {
                await createHeroSlide(formData);

                setSuccess(
                    "Hero slide created successfully."
                );
            }

            setModalOpen(false);
            setSelectedSlide(null);

            await loadSlides();
        } catch (err) {
            console.error(err);

            const validationErrors =
                err?.response?.data?.errors;

            if (validationErrors) {
                const firstError =
                    Object.values(
                        validationErrors
                    )?.[0]?.[0];

                setError(
                    firstError ||
                        "Please check the information and try again."
                );
            } else {
                setError(
                    err?.response?.data?.message ||
                        "Unable to save hero slide. Please try again."
                );
            }
        } finally {
            setSaving(false);
        }
    }

    function openDelete(slide) {
        setSelectedSlide(slide);
        setDeleteOpen(true);
        setError("");
    }

    async function confirmDelete() {
        if (!selectedSlide?.id) {
            return;
        }

        try {
            setSaving(true);
            setError("");

            await deleteHeroSlide(
                selectedSlide.id
            );

            setDeleteOpen(false);
            setSelectedSlide(null);

            setSuccess(
                "Hero slide deleted successfully."
            );

            await loadSlides();
        } catch (err) {
            console.error(err);

            setError(
                err?.response?.data?.message ||
                    "Unable to delete hero slide. Please try again."
            );
        } finally {
            setSaving(false);
        }
    }

    const filteredSlides = useMemo(() => {
        return slides.filter((slide) => {
            if (
                statusFilter === "active" &&
                !slide.is_active
            ) {
                return false;
            }

            if (
                statusFilter === "inactive" &&
                slide.is_active
            ) {
                return false;
            }

            if (
                featuredFilter === "featured" &&
                !slide.featured
            ) {
                return false;
            }

            if (
                featuredFilter === "standard" &&
                slide.featured
            ) {
                return false;
            }

            return true;
        });
    }, [
        slides,
        statusFilter,
        featuredFilter,
    ]);

    const stats = useMemo(() => {
        return {
            total: slides.length,
            active: slides.filter(
                (slide) => slide.is_active
            ).length,
            inactive: slides.filter(
                (slide) => !slide.is_active
            ).length,
            featured: slides.filter(
                (slide) => slide.featured
            ).length,
        };
    }, [slides]);

    return (
        <div className="mx-auto max-w-[1600px]">
            {/* Header */}
            <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
                        Website Content
                    </p>

                    <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        Home Slider
                    </h1>

                    <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                        Manage the slides displayed on
                        the homepage hero section.
                    </p>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row">
                    <button
                        type="button"
                        onClick={loadSlides}
                        disabled={loading}
                        className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-60"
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
                        onClick={openCreate}
                        className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700"
                    >
                        <FaPlus />
                        Add Slide
                    </button>
                </div>
            </div>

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

            {/* Stats */}
            <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    icon={<FaImages />}
                    label="Total Slides"
                    value={stats.total}
                    description="Slides in the system"
                    className="bg-blue-50 text-blue-600"
                />

                <StatCard
                    icon={<FaCheckCircle />}
                    label="Active"
                    value={stats.active}
                    description="Visible on homepage"
                    className="bg-emerald-50 text-emerald-600"
                />

                <StatCard
                    icon={<FaEyeSlash />}
                    label="Hidden"
                    value={stats.inactive}
                    description="Not shown publicly"
                    className="bg-slate-100 text-slate-500"
                />

                <StatCard
                    icon={<FaStar />}
                    label="Featured"
                    value={stats.featured}
                    description="Featured slides"
                    className="bg-amber-50 text-amber-600"
                />
            </div>

            {/* Filters */}
            <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
                    <div className="relative flex-1">
                        <FaSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-400" />

                        <input
                            type="search"
                            value={search}
                            onChange={(event) =>
                                setSearch(
                                    event.target.value
                                )
                            }
                            placeholder="Search hero slides..."
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50"
                        />
                    </div>

                    <select
                        value={statusFilter}
                        onChange={(event) =>
                            setStatusFilter(
                                event.target.value
                            )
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
                            Hidden
                        </option>
                    </select>

                    <select
                        value={featuredFilter}
                        onChange={(event) =>
                            setFeaturedFilter(
                                event.target.value
                            )
                        }
                        className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                    >
                        <option value="all">
                            All Slides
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
                        {filteredSlides.length}
                    </span>{" "}
                    of{" "}
                    <span className="font-bold text-slate-600">
                        {slides.length}
                    </span>{" "}
                    slides
                </div>
            </div>

            {/* Slides */}
            {loading ? (
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {[1, 2, 3].map((item) => (
                        <div
                            key={item}
                            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                        >
                            <div className="aspect-[16/8] animate-pulse bg-slate-200" />

                            <div className="space-y-3 p-5">
                                <div className="h-5 w-2/3 animate-pulse rounded bg-slate-200" />
                                <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
                                <div className="h-4 w-4/5 animate-pulse rounded bg-slate-100" />
                            </div>
                        </div>
                    ))}
                </div>
            ) : filteredSlides.length > 0 ? (
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {filteredSlides.map((slide) => (
                        <HeroSlideCard
                            key={slide.id}
                            slide={slide}
                            onEdit={openEdit}
                            onDelete={openDelete}
                        />
                    ))}
                </div>
            ) : (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                    <FaImages className="mx-auto text-4xl text-slate-200" />

                    <h3 className="mt-4 text-lg font-bold text-slate-800">
                        No hero slides found
                    </h3>

                    <p className="mt-2 text-sm text-slate-500">
                        Add your first homepage slide
                        to get started.
                    </p>

                    <button
                        type="button"
                        onClick={openCreate}
                        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700"
                    >
                        <FaPlus />
                        Add Slide
                    </button>
                </div>
            )}

            {/* Create/Edit modal */}
            <HeroSlideModal
                open={modalOpen}
                initialData={
                    selectedSlide || {}
                }
                onClose={() => {
                    if (!saving) {
                        setModalOpen(false);
                        setSelectedSlide(null);
                    }
                }}
                onSave={handleSave}
                loading={saving}
            />

            {/* Delete modal */}
            <DeleteModal
                open={deleteOpen}
                title="Delete Hero Slide"
                message={
                    `Are you sure you want to delete "${selectedSlide?.title || "this slide"}"? This action cannot be undone.`
                }
                onClose={() => {
                    if (!saving) {
                        setDeleteOpen(false);
                        setSelectedSlide(null);
                    }
                }}
                onConfirm={confirmDelete}
                loading={saving}
            />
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
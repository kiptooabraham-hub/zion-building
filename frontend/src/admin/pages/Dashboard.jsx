import { useEffect, useMemo, useState } from "react";
import {
    FaTools,
    FaProjectDiagram,
    FaImages,
    FaEnvelope,
    FaFileInvoiceDollar,
    FaStar,
    FaNewspaper,
    FaUsers,
    FaSyncAlt,
    FaArrowRight,
    FaChartLine,
    FaPlus,
    FaExternalLinkAlt,
} from "react-icons/fa";
import { Link } from "react-router-dom";

import StatCard from "../components/StatCard";
import AdminCard from "../components/common/AdminCard";

import api from "../../services/api";

import LatestProjects from "../components/dashboard/LatestProjects";
import LatestQuotes from "../components/dashboard/LatestQuotes";
import LatestContacts from "../components/dashboard/LatestContacts";
import LatestPosts from "../components/dashboard/LatestPosts";

const INITIAL_STATS = {
    services: 0,
    projects: 0,
    gallery: 0,
    contacts: 0,
    quotes: 0,
    testimonials: 0,
    posts: 0,
    users: 0,
};

/* =========================================================
   DASHBOARD SKELETON
========================================================= */

function DashboardSkeleton() {
    return (
        <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
                <div
                    key={index}
                    className="min-w-0 animate-pulse rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                    <div className="flex min-w-0 items-start justify-between gap-4">
                        <div className="min-w-0 flex-1 space-y-3">
                            <div className="h-3 w-20 max-w-full rounded bg-slate-200" />
                            <div className="h-9 w-16 max-w-full rounded bg-slate-200" />
                            <div className="h-3 w-28 max-w-full rounded bg-slate-100" />
                        </div>

                        <div className="h-11 w-11 shrink-0 rounded-xl bg-slate-100" />
                    </div>
                </div>
            ))}
        </div>
    );
}

/* =========================================================
   SECTION HEADING
========================================================= */

function SectionHeading({
    eyebrow,
    title,
    description,
    action,
}) {
    return (
        <div className="mb-5 flex min-w-0 flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0 flex-1">
                {eyebrow && (
                    <p className="break-words text-[10px] font-bold uppercase tracking-[0.14em] text-blue-600 sm:text-[11px] sm:tracking-[0.18em]">
                        {eyebrow}
                    </p>
                )}

                <h2 className="mt-1 break-words text-xl font-black tracking-tight text-slate-900 sm:text-2xl">
                    {title}
                </h2>

                {description && (
                    <p className="mt-1 max-w-2xl break-words text-sm leading-6 text-slate-500">
                        {description}
                    </p>
                )}
            </div>

            {action && (
                <div className="w-full shrink-0 sm:w-auto">
                    {action}
                </div>
            )}
        </div>
    );
}

/* =========================================================
   QUICK ACTION
========================================================= */

function QuickAction({
    to,
    icon,
    title,
    description,
    tone = "blue",
}) {
    const tones = {
        blue: {
            icon: "bg-blue-50 text-blue-600",
            hover:
                "group-hover:border-blue-200 group-hover:bg-blue-50/40",
            arrow: "group-hover:text-blue-600",
        },
        purple: {
            icon: "bg-purple-50 text-purple-600",
            hover:
                "group-hover:border-purple-200 group-hover:bg-purple-50/40",
            arrow: "group-hover:text-purple-600",
        },
        indigo: {
            icon: "bg-indigo-50 text-indigo-600",
            hover:
                "group-hover:border-indigo-200 group-hover:bg-indigo-50/40",
            arrow: "group-hover:text-indigo-600",
        },
        orange: {
            icon: "bg-orange-50 text-orange-600",
            hover:
                "group-hover:border-orange-200 group-hover:bg-orange-50/40",
            arrow: "group-hover:text-orange-600",
        },
    };

    const selectedTone = tones[tone] || tones.blue;

    return (
        <Link
            to={to}
            className={[
                "group flex min-w-0 items-center gap-3 rounded-2xl border",
                "border-slate-200 bg-white p-4",
                "transition duration-200",
                "hover:-translate-y-0.5 hover:shadow-sm",
                selectedTone.hover,
            ].join(" ")}
        >
            <div
                className={[
                    "flex h-11 w-11 shrink-0 items-center justify-center",
                    "rounded-xl text-sm",
                    selectedTone.icon,
                ].join(" ")}
            >
                {icon}
            </div>

            <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-slate-800">
                    {title}
                </p>

                <p className="mt-0.5 break-words text-xs leading-5 text-slate-500">
                    {description}
                </p>
            </div>

            <FaArrowRight
                className={[
                    "shrink-0 text-xs text-slate-300",
                    "transition duration-200",
                    "group-hover:translate-x-1",
                    selectedTone.arrow,
                ].join(" ")}
            />
        </Link>
    );
}

/* =========================================================
   SNAPSHOT CARD
========================================================= */

function SnapshotCard({
    label,
    value,
    description,
    icon,
    gradient,
    border,
    labelColor,
}) {
    return (
        <div
            className={[
                "min-w-0 overflow-hidden rounded-2xl border p-5",
                "text-white shadow-sm",
                gradient,
                border,
            ].join(" ")}
        >
            <div className="flex min-w-0 items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                    <p
                        className={[
                            "break-words text-xs font-bold uppercase",
                            "tracking-[0.14em]",
                            labelColor,
                        ].join(" ")}
                    >
                        {label}
                    </p>

                    <p className="mt-2 text-3xl font-black tracking-tight">
                        {value}
                    </p>

                    <p className="mt-1 break-words text-sm leading-6 opacity-90">
                        {description}
                    </p>
                </div>

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15">
                    {icon}
                </div>
            </div>
        </div>
    );
}

/* =========================================================
   DASHBOARD
========================================================= */

export default function Dashboard() {
    const [stats, setStats] = useState(INITIAL_STATS);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState("");

    /* =====================================================
       LOAD DASHBOARD DATA
    ===================================================== */

    async function loadDashboard(showRefreshState = false) {
        try {
            if (showRefreshState) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }

            setError("");

            const response = await api.get("/dashboard");

            const data =
                response?.data?.data ||
                response?.data ||
                {};

            setStats({
                services: Number(data.services ?? 0),
                projects: Number(data.projects ?? 0),
                gallery: Number(data.gallery ?? 0),
                contacts: Number(data.contacts ?? 0),
                quotes: Number(data.quotes ?? 0),
                testimonials: Number(data.testimonials ?? 0),
                posts: Number(data.posts ?? 0),
                users: Number(data.users ?? 0),
            });
        } catch (err) {
            console.error("Dashboard loading failed:", err);

            setError(
                err?.response?.data?.message ||
                    "Unable to load dashboard data. Make sure Laravel is running."
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }

    useEffect(() => {
        loadDashboard();
    }, []);

    /* =====================================================
       STAT CARDS
    ===================================================== */

    const statCards = useMemo(
        () => [
            {
                title: "Services",
                value: stats.services,
                color: "blue",
                icon: <FaTools />,
                subtitle: "Active services",
                link: "/admin/services",
            },
            {
                title: "Projects",
                value: stats.projects,
                color: "green",
                icon: <FaProjectDiagram />,
                subtitle: "Construction projects",
                link: "/admin/projects",
            },
            {
                title: "Gallery",
                value: stats.gallery,
                color: "purple",
                icon: <FaImages />,
                subtitle: "Uploaded images",
                link: "/admin/gallery",
            },
            {
                title: "Contacts",
                value: stats.contacts,
                color: "orange",
                icon: <FaEnvelope />,
                subtitle: "Customer messages",
                link: "/admin/contacts",
            },
            {
                title: "Quotes",
                value: stats.quotes,
                color: "indigo",
                icon: <FaFileInvoiceDollar />,
                subtitle: "Quote requests",
                link: "/admin/quotes",
            },
            {
                title: "Testimonials",
                value: stats.testimonials,
                color: "pink",
                icon: <FaStar />,
                subtitle: "Customer reviews",
                link: "/admin/testimonials",
            },
            {
                title: "Blog Posts",
                value: stats.posts,
                color: "cyan",
                icon: <FaNewspaper />,
                subtitle: "Published content",
                link: "/admin/blog",
            },
            {
                title: "Users",
                value: stats.users,
                color: "gray",
                icon: <FaUsers />,
                subtitle: "Administrator accounts",
                link: "/admin/users",
            },
        ],
        [stats]
    );

    const customerActivity =
        stats.quotes + stats.contacts;

    const websiteContent =
        stats.projects + stats.services + stats.posts;

    return (
        <div
            className="
                relative mx-auto min-w-0 max-w-[1600px]
                overflow-hidden rounded-2xl sm:rounded-3xl
                bg-slate-50 pb-3 sm:pb-4
            "
            style={{
                backgroundImage:
                    "linear-gradient(rgba(248,250,252,0.52), rgba(248,250,252,0.64)), url('/images/dashboard-bg.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundAttachment: "scroll",
            }}
        >
            <div className="relative z-10 min-w-0 space-y-7 p-3 sm:space-y-8 sm:p-4 lg:p-5">
                {/* =====================================================
                    HEADER
                ===================================================== */}

                <header
                    className="
                        min-w-0 overflow-hidden rounded-2xl
                        border border-white/80
                        bg-white/90 p-4 shadow-sm
                        backdrop-blur-md
                        sm:rounded-3xl sm:p-6
                    "
                >
                    <div
                        className="
                            flex min-w-0 flex-col gap-5
                            lg:flex-row lg:items-center
                            lg:justify-between
                        "
                    >
                        <div className="min-w-0 flex-1">
                            <p
                                className="
                                    break-words text-[10px]
                                    font-bold uppercase
                                    tracking-[0.14em] text-blue-600
                                    sm:text-[11px]
                                    sm:tracking-[0.18em]
                                "
                            >
                                Administration
                            </p>

                            <h1
                                className="
                                    mt-1 break-words
                                    text-2xl font-black
                                    tracking-tight text-slate-900
                                    sm:text-3xl
                                "
                            >
                                Dashboard
                            </h1>

                            <p
                                className="
                                    mt-1 max-w-2xl
                                    break-words text-sm
                                    leading-6 text-slate-500
                                "
                            >
                                A quick overview of your website, content
                                and customer activity.
                            </p>
                        </div>

                        <div
                            className="
                                flex w-full min-w-0 flex-col gap-2
                                sm:flex-row lg:w-auto lg:shrink-0
                            "
                        >
                            <Link
                                to="/"
                                target="_blank"
                                rel="noreferrer"
                                className="
                                    inline-flex min-w-0
                                    items-center justify-center
                                    gap-2 rounded-xl
                                    border border-slate-200
                                    bg-white px-4 py-2.5
                                    text-sm font-semibold
                                    text-slate-700 shadow-sm
                                    transition
                                    hover:border-slate-300
                                    hover:bg-slate-50
                                    focus:outline-none
                                    focus:ring-2
                                    focus:ring-blue-500
                                    focus:ring-offset-2
                                "
                            >
                                <FaExternalLinkAlt className="shrink-0 text-xs" />

                                <span className="truncate">
                                    View Website
                                </span>
                            </Link>

                            <button
                                type="button"
                                onClick={() => loadDashboard(true)}
                                disabled={loading || refreshing}
                                className="
                                    inline-flex min-w-0
                                    items-center justify-center
                                    gap-2 rounded-xl
                                    bg-slate-900 px-4 py-2.5
                                    text-sm font-semibold text-white
                                    shadow-sm transition
                                    hover:bg-slate-800
                                    focus:outline-none
                                    focus:ring-2
                                    focus:ring-slate-500
                                    focus:ring-offset-2
                                    disabled:cursor-not-allowed
                                    disabled:opacity-60
                                "
                            >
                                <FaSyncAlt
                                    className={
                                        refreshing
                                            ? "animate-spin"
                                            : ""
                                    }
                                />

                                <span>
                                    {refreshing
                                        ? "Refreshing..."
                                        : "Refresh"}
                                </span>
                            </button>
                        </div>
                    </div>
                </header>

                {/* =====================================================
                    ERROR
                ===================================================== */}

                {error && (
                    <div
                        className="
                            min-w-0 overflow-hidden
                            rounded-2xl border border-red-200
                            bg-red-50
                        "
                    >
                        <div
                            className="
                                flex min-w-0 flex-col gap-4
                                px-4 py-4
                                sm:flex-row sm:items-center
                                sm:justify-between sm:px-5
                            "
                        >
                            <div className="min-w-0 flex-1">
                                <p className="break-words text-sm font-bold text-red-800">
                                    Dashboard unavailable
                                </p>

                                <p className="mt-1 break-words text-sm leading-6 text-red-600">
                                    {error}
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => loadDashboard()}
                                className="
                                    inline-flex w-full shrink-0
                                    items-center justify-center
                                    rounded-xl bg-red-600
                                    px-4 py-2.5
                                    text-sm font-bold text-white
                                    transition
                                    hover:bg-red-700
                                    focus:outline-none
                                    focus:ring-2
                                    focus:ring-red-500
                                    focus:ring-offset-2
                                    sm:w-auto
                                "
                            >
                                Try Again
                            </button>
                        </div>
                    </div>
                )}

                {/* =====================================================
                    QUICK SNAPSHOT
                ===================================================== */}

                {!loading && (
                    <section className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-3">
                        <SnapshotCard
                            label="Website content"
                            value={websiteContent}
                            description="Projects, services & blog posts"
                            icon={<FaChartLine />}
                            gradient="bg-gradient-to-br from-blue-600 to-blue-700"
                            border="border-blue-100"
                            labelColor="text-blue-100"
                        />

                        <SnapshotCard
                            label="Customer activity"
                            value={customerActivity}
                            description="Quotes & contact enquiries"
                            icon={<FaEnvelope />}
                            gradient="bg-gradient-to-br from-indigo-600 to-indigo-700"
                            border="border-indigo-100"
                            labelColor="text-indigo-100"
                        />

                        <SnapshotCard
                            label="Visual content"
                            value={stats.gallery}
                            description="Images available in the gallery"
                            icon={<FaImages />}
                            gradient="bg-gradient-to-br from-purple-600 to-purple-700"
                            border="border-purple-100"
                            labelColor="text-purple-100"
                        />
                    </section>
                )}

                {/* =====================================================
                    OVERVIEW
                ===================================================== */}

                <section className="min-w-0">
                    <SectionHeading
                        eyebrow="Overview"
                        title="Website statistics"
                        description="Monitor the main areas of your administration panel."
                        action={
                            <div className="hidden items-center gap-2 text-xs font-semibold text-slate-400 sm:flex">
                                <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                                <span>Live data</span>
                            </div>
                        }
                    />

                    {loading ? (
                        <DashboardSkeleton />
                    ) : (
                        <div
                            className="
                                grid min-w-0 grid-cols-1
                                gap-4 sm:grid-cols-2
                                xl:grid-cols-4
                            "
                        >
                            {statCards.map((stat) => (
                                <Link
                                    key={stat.title}
                                    to={stat.link}
                                    className="
                                        block min-w-0 rounded-2xl
                                        focus:outline-none
                                        focus:ring-2
                                        focus:ring-blue-500
                                        focus:ring-offset-2
                                    "
                                >
                                    <StatCard
                                        title={stat.title}
                                        value={stat.value}
                                        color={stat.color}
                                        icon={stat.icon}
                                        subtitle={stat.subtitle}
                                    />
                                </Link>
                            ))}
                        </div>
                    )}
                </section>

                {/* =====================================================
                    QUICK ACTIONS
                ===================================================== */}

                <section className="min-w-0">
                    <SectionHeading
                        eyebrow="Shortcuts"
                        title="Quick actions"
                        description="Frequently used administration tools."
                    />

                    <div
                        className="
                            grid min-w-0 grid-cols-1
                            gap-3 sm:grid-cols-2
                            xl:grid-cols-4
                        "
                    >
                        <QuickAction
                            to="/admin/projects"
                            icon={<FaPlus />}
                            title="Add Project"
                            description="Create a new construction project"
                            tone="blue"
                        />

                        <QuickAction
                            to="/admin/gallery"
                            icon={<FaImages />}
                            title="Manage Gallery"
                            description="Upload and organize project images"
                            tone="purple"
                        />

                        <QuickAction
                            to="/admin/quotes"
                            icon={<FaFileInvoiceDollar />}
                            title="Review Quotes"
                            description="Review customer quote requests"
                            tone="indigo"
                        />

                        <QuickAction
                            to="/admin/contacts"
                            icon={<FaEnvelope />}
                            title="View Messages"
                            description="Check customer enquiries"
                            tone="orange"
                        />
                    </div>
                </section>

                {/* =====================================================
                    RECENT PROJECTS + QUOTES
                ===================================================== */}

                <section className="min-w-0">
                    <SectionHeading
                        eyebrow="Recent activity"
                        title="Latest updates"
                        description="Stay up to date with recent activity across the website."
                    />

                    <div
                        className="
                            grid min-w-0 grid-cols-1
                            gap-5 xl:grid-cols-2
                        "
                    >
                        <div className="min-w-0">
                            <AdminCard
                                title="Latest Projects"
                                subtitle="Recently added or updated construction projects."
                                action={
                                    <Link
                                        to="/admin/projects"
                                        className="
                                            inline-flex shrink-0
                                            items-center gap-2
                                            text-sm font-bold
                                            text-blue-600
                                            transition
                                            hover:text-blue-700
                                            focus:outline-none
                                            focus:ring-2
                                            focus:ring-blue-500
                                            focus:ring-offset-2
                                            rounded-md
                                        "
                                    >
                                        <span>View all</span>
                                        <FaArrowRight className="text-[10px]" />
                                    </Link>
                                }
                            >
                                <div className="min-w-0 overflow-x-auto">
                                    <LatestProjects />
                                </div>
                            </AdminCard>
                        </div>

                        <div className="min-w-0">
                            <AdminCard
                                title="Latest Quote Requests"
                                subtitle="Recent requests submitted by customers."
                                action={
                                    <Link
                                        to="/admin/quotes"
                                        className="
                                            inline-flex shrink-0
                                            items-center gap-2
                                            text-sm font-bold
                                            text-blue-600
                                            transition
                                            hover:text-blue-700
                                            focus:outline-none
                                            focus:ring-2
                                            focus:ring-blue-500
                                            focus:ring-offset-2
                                            rounded-md
                                        "
                                    >
                                        <span>View all</span>
                                        <FaArrowRight className="text-[10px]" />
                                    </Link>
                                }
                            >
                                <div className="min-w-0 overflow-x-auto">
                                    <LatestQuotes />
                                </div>
                            </AdminCard>
                        </div>
                    </div>
                </section>

                {/* =====================================================
                    CONTACTS + BLOG
                ===================================================== */}

                <section className="min-w-0">
                    <SectionHeading
                        eyebrow="Content & communication"
                        title="More activity"
                        description="Customer messages and website publishing activity."
                    />

                    <div
                        className="
                            grid min-w-0 grid-cols-1
                            gap-5 xl:grid-cols-2
                        "
                    >
                        <div className="min-w-0">
                            <AdminCard
                                title="Latest Contacts"
                                subtitle="Recent messages from website visitors."
                                action={
                                    <Link
                                        to="/admin/contacts"
                                        className="
                                            inline-flex shrink-0
                                            items-center gap-2
                                            text-sm font-bold
                                            text-blue-600
                                            transition
                                            hover:text-blue-700
                                            focus:outline-none
                                            focus:ring-2
                                            focus:ring-blue-500
                                            focus:ring-offset-2
                                            rounded-md
                                        "
                                    >
                                        <span>View all</span>
                                        <FaArrowRight className="text-[10px]" />
                                    </Link>
                                }
                            >
                                <div className="min-w-0 overflow-x-auto">
                                    <LatestContacts />
                                </div>
                            </AdminCard>
                        </div>

                        <div className="min-w-0">
                            <AdminCard
                                title="Latest Blog Posts"
                                subtitle="Recently published or updated articles."
                                action={
                                    <Link
                                        to="/admin/blog"
                                        className="
                                            inline-flex shrink-0
                                            items-center gap-2
                                            text-sm font-bold
                                            text-blue-600
                                            transition
                                            hover:text-blue-700
                                            focus:outline-none
                                            focus:ring-2
                                            focus:ring-blue-500
                                            focus:ring-offset-2
                                            rounded-md
                                        "
                                    >
                                        <span>View all</span>
                                        <FaArrowRight className="text-[10px]" />
                                    </Link>
                                }
                            >
                                <div className="min-w-0 overflow-x-auto">
                                    <LatestPosts />
                                </div>
                            </AdminCard>
                        </div>
                    </div>
                </section>

                {/* =====================================================
                    BOTTOM CTA
                ===================================================== */}

                <section className="min-w-0">
                    <div className="overflow-hidden rounded-2xl bg-slate-900 shadow-sm sm:rounded-3xl">
                        <div className="relative px-4 py-7 sm:px-8 sm:py-8">
                            <div
                                className="
                                    relative z-10 flex min-w-0
                                    flex-col gap-6
                                    lg:flex-row lg:items-center
                                    lg:justify-between
                                "
                            >
                                <div className="min-w-0 max-w-2xl">
                                    <p
                                        className="
                                            break-words text-xs
                                            font-bold uppercase
                                            tracking-[0.16em]
                                            text-blue-400
                                        "
                                    >
                                        Zion Building & Plumbing Technology
                                    </p>

                                    <h2
                                        className="
                                            mt-2 break-words
                                            text-2xl font-black
                                            tracking-tight text-white
                                            sm:text-3xl
                                        "
                                    >
                                        Keep your website up to date.
                                    </h2>

                                    <p
                                        className="
                                            mt-2 max-w-xl
                                            break-words text-sm
                                            leading-6 text-slate-400
                                        "
                                    >
                                        Manage your projects, services,
                                        gallery, customer enquiries and
                                        website content from one central
                                        dashboard.
                                    </p>
                                </div>

                                <div
                                    className="
                                        flex min-w-0 flex-col
                                        gap-2 sm:flex-row
                                        lg:shrink-0
                                    "
                                >
                                    <Link
                                        to="/admin/projects"
                                        className="
                                            inline-flex min-w-0
                                            items-center justify-center
                                            gap-2 rounded-xl
                                            bg-white px-5 py-3
                                            text-sm font-bold
                                            text-slate-900
                                            transition
                                            hover:bg-slate-100
                                            focus:outline-none
                                            focus:ring-2
                                            focus:ring-white
                                            focus:ring-offset-2
                                            focus:ring-offset-slate-900
                                        "
                                    >
                                        <span>Manage Projects</span>
                                        <FaArrowRight className="shrink-0 text-xs" />
                                    </Link>

                                    <Link
                                        to="/"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="
                                            inline-flex min-w-0
                                            items-center justify-center
                                            gap-2 rounded-xl
                                            border border-white/15
                                            bg-white/5 px-5 py-3
                                            text-sm font-bold
                                            text-white transition
                                            hover:bg-white/10
                                            focus:outline-none
                                            focus:ring-2
                                            focus:ring-white
                                            focus:ring-offset-2
                                            focus:ring-offset-slate-900
                                        "
                                    >
                                        <span>Visit Website</span>
                                        <FaExternalLinkAlt className="shrink-0 text-[10px]" />
                                    </Link>
                                </div>
                            </div>

                            <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-600/10 blur-3xl" />

                            <div className="absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-purple-600/10 blur-3xl" />
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
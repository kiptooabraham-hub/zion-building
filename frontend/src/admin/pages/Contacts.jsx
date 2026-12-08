import { useEffect, useMemo, useState } from "react";
import {
    FaEnvelope,
    FaEnvelopeOpen,
    FaEye,
    FaRedo,
    FaSearch,
    FaTrash,
    FaInbox,
} from "react-icons/fa";

import {
    getContacts,
    getContact,
    updateContact,
    deleteContact,
} from "../services/contact";

import ContactTable from "../components/contacts/ContactTable";
import ContactModal from "../components/contacts/ContactModal";
import DeleteModal from "../components/DeleteModal";

function StatCard({ icon, label, value, description, tone = "blue" }) {
    const tones = {
        blue: "bg-blue-50 text-blue-600",
        green: "bg-emerald-50 text-emerald-600",
        amber: "bg-amber-50 text-amber-600",
        purple: "bg-purple-50 text-purple-600",
    };

    return (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <p className="text-sm font-medium text-slate-500">{label}</p>
                    <p className="mt-2 text-3xl font-bold text-slate-900">
                        {value}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                        {description}
                    </p>
                </div>

                <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center ${tones[tone]}`}
                >
                    {icon}
                </div>
            </div>
        </div>
    );
}

function LoadingState() {
    return (
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="animate-pulse">
                <div className="h-12 bg-slate-100 border-b border-slate-200" />

                {[1, 2, 3, 4, 5].map((item) => (
                    <div
                        key={item}
                        className="h-16 border-b border-slate-100 flex items-center gap-6 px-5"
                    >
                        <div className="h-3 bg-slate-200 rounded w-32" />
                        <div className="h-3 bg-slate-200 rounded w-48" />
                        <div className="h-3 bg-slate-200 rounded w-40" />
                        <div className="h-7 bg-slate-200 rounded-full w-20 ml-auto" />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default function Contacts() {
    const [contacts, setContacts] = useState([]);
    const [selected, setSelected] = useState(null);

    const [modalOpen, setModalOpen] = useState(false);
    const [deleteOpen, setDeleteOpen] = useState(false);

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");

    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        loadContacts();
    }, []);

    async function loadContacts(params = {}) {
        setLoading(true);
        setError("");

        try {
            const response = await getContacts(params);

            const data =
                response?.data?.data ??
                response?.data ??
                response ??
                [];

            setContacts(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error(err);
            setError(
                err?.response?.data?.message ||
                    "Unable to load contact messages. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }

    async function refreshContacts() {
        await loadContacts({
            ...(search.trim() ? { search: search.trim() } : {}),
            ...(status !== "all" ? { status } : {}),
        });
    }

    function handleSearch(e) {
        const value = e.target.value;
        setSearch(value);
    }

    function handleStatusChange(e) {
        setStatus(e.target.value);
    }

    async function openMessage(contact) {
        setError("");

        try {
            const response = await getContact(contact.id);

            const data =
                response?.data?.data ??
                response?.data ??
                response;

            setSelected(data);
            setModalOpen(true);

            await refreshContacts();
        } catch (err) {
            console.error(err);
            setError(
                err?.response?.data?.message ||
                    "Unable to open this message."
            );
        }
    }

    function openDelete(contact) {
        setSelected(contact);
        setDeleteOpen(true);
    }

    async function toggleRead() {
        if (!selected?.id) return;

        setActionLoading(true);
        setError("");

        try {
            const response = await updateContact(selected.id);

            const updated =
                response?.data?.data ??
                response?.data ??
                response;

            setSelected(updated);
            setSuccess(
                updated?.is_read
                    ? "Message marked as read."
                    : "Message marked as unread."
            );

            await refreshContacts();
        } catch (err) {
            console.error(err);
            setError(
                err?.response?.data?.message ||
                    "Unable to update message status."
            );
        } finally {
            setActionLoading(false);
        }
    }

    async function removeMessage() {
        if (!selected?.id) return;

        setActionLoading(true);
        setError("");

        try {
            await deleteContact(selected.id);

            setDeleteOpen(false);
            setModalOpen(false);
            setSelected(null);

            setSuccess("Message deleted successfully.");

            await refreshContacts();
        } catch (err) {
            console.error(err);
            setError(
                err?.response?.data?.message ||
                    "Unable to delete this message."
            );
        } finally {
            setActionLoading(false);
        }
    }

    const stats = useMemo(() => {
        const total = contacts.length;
        const unread = contacts.filter((item) => !item.is_read).length;
        const read = contacts.filter((item) => item.is_read).length;

        return {
            total,
            unread,
            read,
            latest: contacts.length > 0 ? contacts[0] : null,
        };
    }, [contacts]);

    useEffect(() => {
        const timer = setTimeout(() => {
            loadContacts({
                ...(search.trim() ? { search: search.trim() } : {}),
                ...(status !== "all" ? { status } : {}),
            });
        }, 350);

        return () => clearTimeout(timer);
    }, [search, status]);

    useEffect(() => {
        if (!success) return;

        const timer = setTimeout(() => {
            setSuccess("");
        }, 3500);

        return () => clearTimeout(timer);
    }, [success]);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
                <div>
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600">
                        <FaInbox />
                        Inbox
                    </div>

                    <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900">
                        Contact Messages
                    </h1>

                    <p className="mt-1 text-sm sm:text-base text-slate-500">
                        Manage enquiries and messages submitted through your
                        website.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={refreshContacts}
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 transition disabled:opacity-50"
                >
                    <FaRedo className={loading ? "animate-spin" : ""} />
                    Refresh
                </button>
            </div>

            {/* Alerts */}
            {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                </div>
            )}

            {success && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                    {success}
                </div>
            )}

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <StatCard
                    icon={<FaEnvelope />}
                    label="Messages"
                    value={stats.total}
                    description="Messages currently loaded"
                    tone="blue"
                />

                <StatCard
                    icon={<FaEnvelopeOpen />}
                    label="Read"
                    value={stats.read}
                    description="Messages already reviewed"
                    tone="green"
                />

                <StatCard
                    icon={<FaEnvelope />}
                    label="Unread"
                    value={stats.unread}
                    description="Messages needing attention"
                    tone="amber"
                />

                <StatCard
                    icon={<FaInbox />}
                    label="Latest"
                    value={stats.latest ? "New" : "—"}
                    description={
                        stats.latest
                            ? `From ${stats.latest.name}`
                            : "No messages available"
                    }
                    tone="purple"
                />
            </div>

            {/* Filters */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
                <div className="flex flex-col md:flex-row gap-3">
                    <div className="relative flex-1">
                        <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />

                        <input
                            type="text"
                            value={search}
                            onChange={handleSearch}
                            placeholder="Search by name, email or subject..."
                            className="w-full h-11 pl-11 pr-4 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                        />
                    </div>

                    <select
                        value={status}
                        onChange={handleStatusChange}
                        className="h-11 px-4 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    >
                        <option value="all">All messages</option>
                        <option value="unread">Unread</option>
                        <option value="read">Read</option>
                    </select>
                </div>
            </div>

            {/* Messages */}
            {loading ? (
                <LoadingState />
            ) : (
                <ContactTable
                    contacts={contacts}
                    onView={openMessage}
                    onDelete={openDelete}
                    loading={loading}
                />
            )}

            {/* Message modal */}
            <ContactModal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                contact={selected}
                onToggleRead={toggleRead}
                actionLoading={actionLoading}
                onDelete={() => {
                    setModalOpen(false);
                    setDeleteOpen(true);
                }}
            />

            {/* Delete modal */}
            <DeleteModal
                open={deleteOpen}
                title="Delete Message"
                message={`Delete message from "${selected?.name || "this contact"}"? This action cannot be undone.`}
                onClose={() => {
                    if (!actionLoading) setDeleteOpen(false);
                }}
                onConfirm={removeMessage}
            />
        </div>
    );
}
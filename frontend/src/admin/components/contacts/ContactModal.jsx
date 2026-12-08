import {
    FaEnvelope,
    FaEnvelopeOpen,
    FaPhone,
    FaUser,
    FaCalendarAlt,
    FaTrash,
    FaTimes,
} from "react-icons/fa";

function formatDate(date) {
    if (!date) return "—";

    const value = new Date(date);

    if (Number.isNaN(value.getTime())) return date;

    return value.toLocaleString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
}

export default function ContactModal({
    open,
    onClose,
    contact,
    onToggleRead,
    onDelete,
    actionLoading = false,
}) {
    if (!open || !contact) return null;

    return (
        <div
            className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm p-3 sm:p-5 flex items-center justify-center"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget && !actionLoading) {
                    onClose();
                }
            }}
        >
            <div className="w-full max-w-3xl max-h-[92vh] bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col">
                {/* Header */}
                <div className="px-5 sm:px-7 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                        <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                            {contact.is_read ? (
                                <FaEnvelopeOpen />
                            ) : (
                                <FaEnvelope />
                            )}
                        </div>

                        <div className="min-w-0">
                            <h2 className="font-bold text-slate-900 truncate">
                                Contact Message
                            </h2>

                            <p className="text-xs text-slate-500 truncate">
                                {formatDate(contact.created_at)}
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={actionLoading}
                        className="w-10 h-10 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700 flex items-center justify-center transition disabled:opacity-50"
                        aria-label="Close"
                    >
                        <FaTimes />
                    </button>
                </div>

                {/* Body */}
                <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
                    {/* Sender */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
                            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                                <FaUser />
                                Sender
                            </div>

                            <p className="mt-2 font-semibold text-slate-900 break-words">
                                {contact.name || "—"}
                            </p>
                        </div>

                        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
                            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                                <FaEnvelope />
                                Email
                            </div>

                            <a
                                href={`mailto:${contact.email}`}
                                className="mt-2 block font-semibold text-blue-600 hover:text-blue-700 break-all"
                            >
                                {contact.email || "—"}
                            </a>
                        </div>

                        {contact.phone && (
                            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
                                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                                    <FaPhone />
                                    Phone
                                </div>

                                <a
                                    href={`tel:${contact.phone}`}
                                    className="mt-2 block font-semibold text-slate-900 hover:text-blue-600"
                                >
                                    {contact.phone}
                                </a>
                            </div>
                        )}

                        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
                            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                                <FaCalendarAlt />
                                Received
                            </div>

                            <p className="mt-2 font-semibold text-slate-900">
                                {formatDate(contact.created_at)}
                            </p>
                        </div>
                    </div>

                    {/* Subject */}
                    <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                            Subject
                        </p>

                        <h3 className="mt-2 text-xl font-bold text-slate-900 break-words">
                            {contact.subject || "No subject"}
                        </h3>
                    </div>

                    {/* Message */}
                    <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                            Message
                        </p>

                        <div className="mt-2 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm sm:text-base text-slate-700 leading-7 whitespace-pre-wrap break-words">
                            {contact.message || "No message content."}
                        </div>
                    </div>

                    {/* Status */}
                    <div
                        className={`rounded-2xl border p-4 flex items-center gap-3 ${
                            contact.is_read
                                ? "bg-emerald-50 border-emerald-200"
                                : "bg-amber-50 border-amber-200"
                        }`}
                    >
                        {contact.is_read ? (
                            <FaEnvelopeOpen className="text-emerald-600" />
                        ) : (
                            <FaEnvelope className="text-amber-600" />
                        )}

                        <div>
                            <p
                                className={`font-semibold ${
                                    contact.is_read
                                        ? "text-emerald-800"
                                        : "text-amber-800"
                                }`}
                            >
                                {contact.is_read
                                    ? "Message has been read"
                                    : "Message is unread"}
                            </p>

                            <p
                                className={`text-xs mt-0.5 ${
                                    contact.is_read
                                        ? "text-emerald-700"
                                        : "text-amber-700"
                                }`}
                            >
                                You can change the message status below.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="px-5 sm:px-7 py-4 border-t border-slate-200 bg-slate-50 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
                    <button
                        type="button"
                        onClick={onDelete}
                        disabled={actionLoading}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 transition disabled:opacity-50"
                    >
                        <FaTrash />
                        Delete
                    </button>

                    <div className="flex flex-col sm:flex-row gap-2">
                        <button
                            type="button"
                            onClick={onToggleRead}
                            disabled={actionLoading}
                            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition disabled:opacity-50"
                        >
                            {contact.is_read ? (
                                <FaEnvelope />
                            ) : (
                                <FaEnvelopeOpen />
                            )}

                            {actionLoading
                                ? "Updating..."
                                : contact.is_read
                                ? "Mark as Unread"
                                : "Mark as Read"}
                        </button>

                        <button
                            type="button"
                            onClick={onClose}
                            disabled={actionLoading}
                            className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-100 transition disabled:opacity-50"
                        >
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
import {
    FaEnvelope,
    FaEnvelopeOpen,
    FaEye,
    FaTrash,
} from "react-icons/fa";

function StatusBadge({ read }) {
    return read ? (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
            <FaEnvelopeOpen />
            Read
        </span>
    ) : (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-semibold">
            <FaEnvelope />
            Unread
        </span>
    );
}

function formatDate(date) {
    if (!date) return "—";

    const value = new Date(date);

    if (Number.isNaN(value.getTime())) return date;

    return value.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
}

function MobileContactCard({ contact, onView, onDelete }) {
    return (
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <h3 className="font-semibold text-slate-900 truncate">
                        {contact.name || "Unknown sender"}
                    </h3>

                    <p className="text-sm text-slate-500 truncate mt-0.5">
                        {contact.email}
                    </p>
                </div>

                <StatusBadge read={contact.is_read} />
            </div>

            <div className="mt-4">
                <p className="text-sm font-semibold text-slate-800 line-clamp-1">
                    {contact.subject || "No subject"}
                </p>

                <p className="mt-1 text-sm text-slate-500 line-clamp-2">
                    {contact.message || "No message content."}
                </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-400">
                    {formatDate(contact.created_at)}
                </span>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={() => onView(contact)}
                        className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100 transition"
                        title="View message"
                    >
                        <FaEye />
                    </button>

                    <button
                        type="button"
                        onClick={() => onDelete(contact)}
                        className="w-9 h-9 rounded-lg bg-red-50 text-red-600 flex items-center justify-center hover:bg-red-100 transition"
                        title="Delete message"
                    >
                        <FaTrash />
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function ContactTable({
    contacts = [],
    onView,
    onDelete,
}) {
    if (contacts.length === 0) {
        return (
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-10 text-center">
                <div className="mx-auto w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center">
                    <FaEnvelope size={22} />
                </div>

                <h3 className="mt-4 font-semibold text-slate-900">
                    No messages found
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                    Try changing your search or filter.
                </p>
            </div>
        );
    }

    return (
        <>
            {/* Mobile */}
            <div className="grid grid-cols-1 gap-4 lg:hidden">
                {contacts.map((contact) => (
                    <MobileContactCard
                        key={contact.id}
                        contact={contact}
                        onView={onView}
                        onDelete={onDelete}
                    />
                ))}
            </div>

            {/* Desktop */}
            <div className="hidden lg:block bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead className="bg-slate-50 border-b border-slate-200">
                            <tr>
                                <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Sender
                                </th>

                                <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Subject
                                </th>

                                <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Received
                                </th>

                                <th className="px-5 py-4 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Status
                                </th>

                                <th className="px-5 py-4 text-right text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Actions
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">
                            {contacts.map((contact) => (
                                <tr
                                    key={contact.id}
                                    className={`hover:bg-slate-50 transition ${
                                        !contact.is_read
                                            ? "bg-blue-50/30"
                                            : ""
                                    }`}
                                >
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <div
                                                className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                                                    contact.is_read
                                                        ? "bg-slate-100 text-slate-500"
                                                        : "bg-blue-100 text-blue-600"
                                                }`}
                                            >
                                                {contact.is_read ? (
                                                    <FaEnvelopeOpen />
                                                ) : (
                                                    <FaEnvelope />
                                                )}
                                            </div>

                                            <div className="min-w-0">
                                                <p
                                                    className={`text-sm truncate max-w-[190px] ${
                                                        contact.is_read
                                                            ? "font-medium text-slate-800"
                                                            : "font-bold text-slate-900"
                                                    }`}
                                                >
                                                    {contact.name ||
                                                        "Unknown sender"}
                                                </p>

                                                <p className="text-xs text-slate-500 truncate max-w-[220px]">
                                                    {contact.email}
                                                </p>
                                            </div>
                                        </div>
                                    </td>

                                    <td className="px-5 py-4">
                                        <p
                                            className={`text-sm max-w-[280px] truncate ${
                                                contact.is_read
                                                    ? "text-slate-700"
                                                    : "font-semibold text-slate-900"
                                            }`}
                                        >
                                            {contact.subject || "No subject"}
                                        </p>
                                    </td>

                                    <td className="px-5 py-4 text-sm text-slate-500 whitespace-nowrap">
                                        {formatDate(contact.created_at)}
                                    </td>

                                    <td className="px-5 py-4 text-center">
                                        <StatusBadge
                                            read={contact.is_read}
                                        />
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    onView(contact)
                                                }
                                                className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100 transition"
                                                title="View message"
                                            >
                                                <FaEye />
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    onDelete(contact)
                                                }
                                                className="w-9 h-9 rounded-lg bg-red-50 text-red-600 flex items-center justify-center hover:bg-red-100 transition"
                                                title="Delete message"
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
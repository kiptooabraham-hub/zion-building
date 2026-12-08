import { useEffect, useState } from "react";
import {
    FaCheckCircle,
    FaEnvelope,
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaTimes,
    FaTools,
} from "react-icons/fa";

const STATUS_OPTIONS = [
    "Pending",
    "Contacted",
    "Approved",
    "Completed",
    "Rejected",
];

const STATUS_STYLES = {
    Pending: "bg-amber-50 text-amber-700 border-amber-200",
    Contacted: "bg-blue-50 text-blue-700 border-blue-200",
    Approved: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Completed: "bg-purple-50 text-purple-700 border-purple-200",
    Rejected: "bg-red-50 text-red-700 border-red-200",
};

export default function QuoteModal({
    open,
    quote,
    onClose,
    onSave,
    saving = false,
}) {
    const [status, setStatus] = useState("Pending");

    useEffect(() => {
        if (quote) {
            setStatus(quote.status || "Pending");
        }
    }, [quote]);

    if (!open || !quote) {
        return null;
    }

    function handleSubmit(event) {
        event.preventDefault();

        onSave({
            status,
        });
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 sm:p-5 backdrop-blur-sm"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget && !saving) {
                    onClose();
                }
            }}
        >
            <div className="flex max-h-[94vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
                {/* Header */}
                <div className="flex shrink-0 items-center justify-between border-b border-slate-200 px-4 py-4 sm:px-6 sm:py-5">
                    <div className="flex min-w-0 items-center gap-3">
                        <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 sm:flex">
                            <FaTools />
                        </div>

                        <div className="min-w-0">
                            <h2 className="truncate text-lg font-bold text-slate-900 sm:text-xl">
                                Quote Request
                            </h2>

                            <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                                Review customer project information
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={saving}
                        aria-label="Close quote"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <FaTimes />
                    </button>
                </div>

                {/* Content */}
                <form
                    onSubmit={handleSubmit}
                    className="min-h-0 flex-1 overflow-y-auto"
                >
                    <div className="space-y-6 p-4 sm:p-6">
                        {/* Customer Information */}
                        <section>
                            <div className="mb-4 flex items-center gap-2">
                                <div className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                                <h3 className="text-sm font-bold uppercase tracking-wide text-slate-800">
                                    Customer Information
                                </h3>
                            </div>

                            <div className="grid gap-3 sm:grid-cols-2">
                                <InfoField
                                    icon={<FaTools />}
                                    label="Name"
                                    value={quote.name}
                                />

                                <InfoField
                                    icon={<FaEnvelope />}
                                    label="Email"
                                    value={quote.email}
                                />

                                <InfoField
                                    icon={<FaPhoneAlt />}
                                    label="Phone"
                                    value={quote.phone}
                                />

                                <InfoField
                                    icon={<FaMapMarkerAlt />}
                                    label="Location"
                                    value={quote.location}
                                />
                            </div>
                        </section>

                        {/* Project Information */}
                        <section>
                            <div className="mb-4 flex items-center gap-2">
                                <div className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                                <h3 className="text-sm font-bold uppercase tracking-wide text-slate-800">
                                    Project Information
                                </h3>
                            </div>

                            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
                                    Service Needed
                                </p>

                                <p className="text-sm font-semibold text-slate-800">
                                    {quote.service || "Not specified"}
                                </p>
                            </div>

                            <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
                                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                                    Project Details
                                </p>

                                <p className="whitespace-pre-wrap text-sm leading-6 text-slate-700">
                                    {quote.description ||
                                        "No project details provided."}
                                </p>
                            </div>
                        </section>

                        {/* Status */}
                        <section>
                            <div className="mb-3 flex items-center justify-between gap-3">
                                <div>
                                    <h3 className="text-sm font-bold uppercase tracking-wide text-slate-800">
                                        Quote Status
                                    </h3>

                                    <p className="mt-1 text-xs text-slate-500">
                                        Update the progress of this request.
                                    </p>
                                </div>

                                <FaCheckCircle className="text-slate-300" />
                            </div>

                            <select
                                value={status}
                                onChange={(event) =>
                                    setStatus(event.target.value)
                                }
                                disabled={saving}
                                className={`w-full rounded-xl border px-4 py-3 text-sm font-semibold outline-none transition focus:ring-4 focus:ring-blue-100 disabled:cursor-not-allowed disabled:opacity-60 ${
                                    STATUS_STYLES[status] ||
                                    "border-slate-200 bg-white text-slate-700"
                                }`}
                            >
                                {STATUS_OPTIONS.map((option) => (
                                    <option key={option} value={option}>
                                        {option}
                                    </option>
                                ))}
                            </select>
                        </section>
                    </div>

                    {/* Footer */}
                    <div className="flex shrink-0 flex-col-reverse gap-2 border-t border-slate-200 bg-slate-50 px-4 py-4 sm:flex-row sm:justify-end sm:px-6">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={saving}
                            className="w-full rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={saving}
                            className="w-full rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                        >
                            {saving ? "Updating..." : "Update Status"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

function InfoField({ icon, label, value }) {
    return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <div className="flex items-center gap-2">
                <span className="text-xs text-blue-600">{icon}</span>

                <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    {label}
                </span>
            </div>

            <p className="mt-2 break-words text-sm font-medium text-slate-800">
                {value || "Not provided"}
            </p>
        </div>
    );
}

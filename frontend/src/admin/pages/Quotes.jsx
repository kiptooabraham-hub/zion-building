import { useCallback, useEffect, useState } from "react";
import { FaSyncAlt, FaQuoteRight } from "react-icons/fa";

import QuoteTable from "../components/quote/QuoteTable";
import QuoteModal from "../components/quote/QuoteModal";

import {
    getQuotes,
    getQuote,
    updateQuote,
    deleteQuote,
} from "../services/quote";

export default function Quotes() {
    const [quotes, setQuotes] = useState([]);

    const [selectedQuote, setSelectedQuote] = useState(null);

    const [modalOpen, setModalOpen] = useState(false);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [deleting, setDeleting] = useState(false);

    const [error, setError] = useState("");

    const loadQuotes = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getQuotes();

            setQuotes(
                Array.isArray(response?.data)
                    ? response.data
                    : []
            );
        } catch (err) {
            console.error("Failed to load quotes:", err);

            setQuotes([]);

            setError(
                err?.response?.data?.message ||
                "Failed to load quote requests."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadQuotes();
    }, [loadQuotes]);

    async function openQuote(quote) {
        try {
            setError("");

            const data = await getQuote(quote.id);

            setSelectedQuote(data);
            setModalOpen(true);
        } catch (err) {
            console.error("Failed to load quote:", err);

            setError(
                err?.response?.data?.message ||
                "Failed to load quote details."
            );
        }
    }

    function closeModal() {
        if (saving) {
            return;
        }

        setModalOpen(false);
        setSelectedQuote(null);
    }

    async function saveQuote(data) {
        if (!selectedQuote?.id) {
            return;
        }

        try {
            setSaving(true);
            setError("");

            await updateQuote(
                selectedQuote.id,
                {
                    status: data.status,
                }
            );

            setModalOpen(false);
            setSelectedQuote(null);

            await loadQuotes();
        } catch (err) {
            console.error("Failed to update quote:", err);

            const message =
                err?.response?.data?.message ||
                "Failed to update quote.";

            setError(message);
        } finally {
            setSaving(false);
        }
    }

    async function removeQuote(quote) {
        if (!quote?.id) {
            return;
        }

        const confirmed = window.confirm(
            `Delete quote request from "${quote.name}"?`
        );

        if (!confirmed) {
            return;
        }

        try {
            setDeleting(true);
            setError("");

            await deleteQuote(quote.id);

            await loadQuotes();
        } catch (err) {
            console.error("Failed to delete quote:", err);

            const message =
                err?.response?.data?.message ||
                "Failed to delete quote.";

            setError(message);
        } finally {
            setDeleting(false);
        }
    }

    const totalQuotes = quotes.length;

    const pendingQuotes = quotes.filter(
        (quote) =>
            String(quote.status || "").toLowerCase() ===
            "pending"
    ).length;

    const completedQuotes = quotes.filter(
        (quote) =>
            String(quote.status || "").toLowerCase() ===
            "completed"
    ).length;

    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div>
                    <div className="flex items-center gap-3">

                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                            <FaQuoteRight />
                        </div>

                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">
                                Quote Requests
                            </h1>

                            <p className="mt-1 text-gray-500">
                                Manage customer quotation requests.
                            </p>
                        </div>

                    </div>
                </div>

                <button
                    type="button"
                    onClick={loadQuotes}
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-3 font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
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

            </div>

            {/* Error */}
            {error && (
                <div className="flex items-center justify-between rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">

                    <span>{error}</span>

                    <button
                        type="button"
                        onClick={loadQuotes}
                        className="font-semibold underline"
                    >
                        Retry
                    </button>

                </div>
            )}

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

                <div className="rounded-xl bg-white p-5 shadow-sm">
                    <p className="text-sm text-gray-500">
                        Total Requests
                    </p>

                    <p className="mt-2 text-3xl font-bold text-gray-900">
                        {totalQuotes}
                    </p>
                </div>

                <div className="rounded-xl bg-white p-5 shadow-sm">
                    <p className="text-sm text-gray-500">
                        Pending
                    </p>

                    <p className="mt-2 text-3xl font-bold text-yellow-600">
                        {pendingQuotes}
                    </p>
                </div>

                <div className="rounded-xl bg-white p-5 shadow-sm">
                    <p className="text-sm text-gray-500">
                        Completed
                    </p>

                    <p className="mt-2 text-3xl font-bold text-green-600">
                        {completedQuotes}
                    </p>
                </div>

            </div>

            {/* Content */}
            {loading ? (
                <div className="rounded-xl bg-white p-12 text-center shadow-sm">

                    <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600" />

                    <p className="mt-4 text-gray-500">
                        Loading quote requests...
                    </p>

                </div>
            ) : quotes.length === 0 ? (
                <div className="rounded-xl bg-white p-12 text-center shadow-sm">

                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                        <FaQuoteRight size={24} />
                    </div>

                    <h2 className="mt-4 text-lg font-semibold text-gray-900">
                        No quote requests
                    </h2>

                    <p className="mt-1 text-gray-500">
                        Customer quote requests will appear here.
                    </p>

                </div>
            ) : (
                <QuoteTable
                    quotes={quotes}
                    onView={openQuote}
                    onDelete={removeQuote}
                    deleting={deleting}
                />
            )}

            {/* Modal */}
            <QuoteModal
                open={modalOpen}
                quote={selectedQuote}
                saving={saving}
                onClose={closeModal}
                onSave={saveQuote}
            />

        </div>
    );
}
import {
    FaEye,
    FaTrash,
} from "react-icons/fa";

export default function QuoteTable({
    quotes = [],
    onView,
    onDelete,
    deleting = false,
}) {
    function statusColor(status) {
        switch (status) {
            case "Pending":
                return "bg-yellow-100 text-yellow-700";

            case "Contacted":
                return "bg-blue-100 text-blue-700";

            case "Approved":
                return "bg-green-100 text-green-700";

            case "Completed":
                return "bg-purple-100 text-purple-700";

            case "Rejected":
                return "bg-red-100 text-red-700";

            default:
                return "bg-gray-100 text-gray-700";
        }
    }

    return (
        <div className="overflow-hidden rounded-xl bg-white shadow-sm">

            <div className="overflow-x-auto">

                <table className="w-full min-w-[760px]">

                    <thead className="bg-gray-50">

                        <tr className="border-b">

                            <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">
                                Customer
                            </th>

                            <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">
                                Service
                            </th>

                            <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">
                                Location
                            </th>

                            <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">
                                Status
                            </th>

                            <th className="px-5 py-4 text-right text-sm font-semibold text-gray-700">
                                Actions
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {quotes.map((quote) => (

                            <tr
                                key={quote.id}
                                className="border-b last:border-b-0 hover:bg-gray-50"
                            >

                                <td className="px-5 py-4">

                                    <div>
                                        <p className="font-medium text-gray-900">
                                            {quote.name || "Unknown"}
                                        </p>

                                        <p className="text-sm text-gray-500">
                                            {quote.email || "No email"}
                                        </p>
                                    </div>

                                </td>

                                <td className="px-5 py-4 text-gray-700">
                                    {quote.service || "—"}
                                </td>

                                <td className="px-5 py-4 text-gray-700">
                                    {quote.location || "—"}
                                </td>

                                <td className="px-5 py-4">

                                    <span
                                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusColor(
                                            quote.status
                                        )}`}
                                    >
                                        {quote.status || "Unknown"}
                                    </span>

                                </td>

                                <td className="px-5 py-4">

                                    <div className="flex justify-end gap-2">

                                        <button
                                            type="button"
                                            onClick={() =>
                                                onView(quote)
                                            }
                                            title="View quote"
                                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition hover:bg-blue-100"
                                        >
                                            <FaEye />
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                onDelete(quote)
                                            }
                                            disabled={deleting}
                                            title="Delete quote"
                                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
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
    );
}
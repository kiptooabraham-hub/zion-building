export default function LatestQuotes({ quotes = [] }) {
    return (
        <div className="bg-white rounded-2xl shadow p-6">

            <div className="flex items-center justify-between mb-5">

                <h2 className="text-xl font-bold text-gray-900">
                    Latest Quotes
                </h2>

                <span className="text-sm text-gray-500">
                    {quotes.length} request{quotes.length !== 1 ? "s" : ""}
                </span>

            </div>

            {quotes.length === 0 ? (
                <div className="py-10 text-center text-gray-500">

                    <div className="text-4xl mb-3">
                        📋
                    </div>

                    <p>
                        No quote requests.
                    </p>

                </div>
            ) : (
                <div className="overflow-x-auto">

                    <table className="w-full">

                        <thead>
                            <tr className="border-b text-sm text-gray-500">

                                <th className="text-left py-3">
                                    Name
                                </th>

                                <th className="text-left py-3">
                                    Service
                                </th>

                                <th className="text-left py-3">
                                    Status
                                </th>

                            </tr>
                        </thead>

                        <tbody>

                            {quotes.map((quote) => (
                                <tr
                                    key={quote.id}
                                    className="border-b last:border-0 hover:bg-gray-50"
                                >

                                    <td className="py-4 font-medium">
                                        {quote.name || "Unknown"}
                                    </td>

                                    <td className="py-4 text-gray-600">
                                        {quote.service || "N/A"}
                                    </td>

                                    <td className="py-4">

                                        <span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-700">
                                            {quote.status || "Pending"}
                                        </span>

                                    </td>

                                </tr>
                            ))}

                        </tbody>

                    </table>

                </div>
            )}

        </div>
    );
}
export default function LatestContacts({ contacts = [] }) {
    return (
        <div className="bg-white rounded-2xl shadow p-6">

            <div className="flex items-center justify-between mb-5">

                <h2 className="text-xl font-bold text-gray-900">
                    Latest Messages
                </h2>

                <span className="text-sm text-gray-500">
                    {contacts.length} message{contacts.length !== 1 ? "s" : ""}
                </span>

            </div>

            {contacts.length === 0 ? (
                <div className="py-10 text-center text-gray-500">

                    <div className="text-4xl mb-3">
                        💬
                    </div>

                    <p>
                        No messages.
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
                                    Email
                                </th>

                                <th className="text-left py-3">
                                    Subject
                                </th>

                            </tr>
                        </thead>

                        <tbody>

                            {contacts.map((contact) => (
                                <tr
                                    key={contact.id}
                                    className="border-b last:border-0 hover:bg-gray-50"
                                >

                                    <td className="py-4 font-medium">
                                        {contact.name || "Unknown"}
                                    </td>

                                    <td className="py-4 text-gray-600">
                                        {contact.email || "N/A"}
                                    </td>

                                    <td className="py-4 text-gray-600">
                                        {contact.subject || "No subject"}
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
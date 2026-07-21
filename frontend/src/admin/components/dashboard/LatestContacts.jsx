export default function LatestContacts({ contacts = [] }) {

    return (

        <div className="bg-white rounded-xl shadow p-6">

            <h2 className="text-xl font-bold mb-5">

                Latest Messages

            </h2>

            <table className="w-full">

                <thead>

                    <tr className="border-b">

                        <th>Name</th>

                        <th>Email</th>

                    </tr>

                </thead>

                <tbody>

                    {contacts.length === 0 ? (

                        <tr>

                            <td
                                colSpan="2"
                                className="text-center py-6 text-gray-500"
                            >

                                No messages.

                            </td>

                        </tr>

                    ) : (

                        contacts.map(contact => (

                            <tr
                                key={contact.id}
                                className="border-b"
                            >

                                <td className="py-3">

                                    {contact.name}

                                </td>

                                <td>

                                    {contact.email}

                                </td>

                            </tr>

                        ))

                    )}

                </tbody>

            </table>

        </div>

    );

}
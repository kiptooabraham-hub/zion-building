export default function LatestQuotes({ quotes = [] }) {

    return (

        <div className="bg-white rounded-xl shadow p-6">

            <h2 className="text-xl font-bold mb-5">

                Latest Quotes

            </h2>

            <table className="w-full">

                <thead>

                    <tr className="border-b">

                        <th>Name</th>

                        <th>Status</th>

                    </tr>

                </thead>

                <tbody>

                    {quotes.length === 0 ? (

                        <tr>

                            <td
                                colSpan="2"
                                className="py-6 text-center text-gray-500"
                            >

                                No quote requests.

                            </td>

                        </tr>

                    ) : (

                        quotes.map(item => (

                            <tr
                                key={item.id}
                                className="border-b"
                            >

                                <td className="py-3">

                                    {item.name}

                                </td>

                                <td>

                                    {item.status}

                                </td>

                            </tr>

                        ))

                    )}

                </tbody>

            </table>

        </div>

    );

}
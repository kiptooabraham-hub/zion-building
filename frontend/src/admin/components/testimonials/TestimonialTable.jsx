import { FaEdit, FaTrash } from "react-icons/fa";

export default function TestimonialTable({
    testimonials = [],
    onEdit,
    onDelete,
}) {
    return (
        <div className="overflow-x-auto bg-white rounded-xl shadow">

            <table className="min-w-full">

                <thead className="bg-gray-100">

                    <tr>

                        <th className="px-4 py-3 text-left">
                            Photo
                        </th>

                        <th className="px-4 py-3 text-left">
                            Client
                        </th>

                        <th className="px-4 py-3 text-left">
                            Company
                        </th>

                        <th className="px-4 py-3 text-center">
                            Rating
                        </th>

                        <th className="px-4 py-3 text-center">
                            Featured
                        </th>

                        <th className="px-4 py-3 text-center">
                            Status
                        </th>

                        <th className="px-4 py-3 text-center">
                            Actions
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {testimonials.length === 0 && (

                        <tr>

                            <td
                                colSpan="7"
                                className="text-center py-8 text-gray-500"
                            >
                                No testimonials found.
                            </td>

                        </tr>

                    )}

                    {testimonials.map((item) => (

                        <tr
                            key={item.id}
                            className="border-b hover:bg-gray-50"
                        >

                            <td className="px-4 py-3">

                                {item.photo ? (

                                    <img
                                        src={item.photo}
                                        alt={item.client_name}
                                        className="w-14 h-14 rounded-full object-cover"
                                    />

                                ) : (

                                    <div className="w-14 h-14 rounded-full bg-gray-200 flex items-center justify-center">
                                        👤
                                    </div>

                                )}

                            </td>

                            <td className="px-4 py-3 font-medium">
                                {item.client_name}
                            </td>

                            <td className="px-4 py-3">
                                {item.company || "-"}
                            </td>

                            <td className="px-4 py-3 text-center">

                                {"⭐".repeat(item.rating)}

                            </td>

                            <td className="px-4 py-3 text-center">

                                {item.featured ? (
                                    <span className="text-green-600 font-semibold">
                                        Yes
                                    </span>
                                ) : (
                                    <span className="text-gray-500">
                                        No
                                    </span>
                                )}

                            </td>

                            <td className="px-4 py-3 text-center">

                                {item.is_active ? (
                                    <span className="text-green-600">
                                        Active
                                    </span>
                                ) : (
                                    <span className="text-red-600">
                                        Inactive
                                    </span>
                                )}

                            </td>

                            <td className="px-4 py-3">

                                <div className="flex justify-center gap-3">

                                    <button
                                        onClick={() => onEdit(item)}
                                        className="text-blue-600 hover:text-blue-800"
                                    >
                                        <FaEdit />
                                    </button>

                                    <button
                                        onClick={() => onDelete(item)}
                                        className="text-red-600 hover:text-red-800"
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
    );
}
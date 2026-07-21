import {
    FaEdit,
    FaTrash
} from "react-icons/fa";

export default function ServiceTable({

    services,

    onEdit,

    onDelete

}) {

    return (

        <div className="bg-white rounded-xl shadow overflow-hidden">

            <table className="w-full">

                <thead className="bg-gray-100">

                    <tr>

                        <th className="text-left p-4">Image</th>

                        <th className="text-left p-4">Title</th>

                        <th className="text-left p-4">Featured</th>

                        <th className="text-left p-4">Active</th>

                        <th className="text-left p-4">Order</th>

                        <th className="text-left p-4">Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {services.map(service => (

                        <tr
                            key={service.id}
                            className="border-t"
                        >

                            <td className="p-4">

                                {service.image ?

                                    <img
                                        src={`http://127.0.0.1:8000/storage/${service.image}`}
                                        className="w-14 h-14 rounded object-cover"
                                    />

                                    :

                                    <div className="w-14 h-14 bg-gray-200 rounded"></div>

                                }

                            </td>

                            <td className="p-4 font-semibold">

                                {service.title}

                            </td>

                            <td className="p-4">

                                {service.featured ?

                                    "Yes"

                                    :

                                    "No"

                                }

                            </td>

                            <td className="p-4">

                                {service.is_active ?

                                    "Yes"

                                    :

                                    "No"

                                }

                            </td>

                            <td className="p-4">

                                {service.display_order}

                            </td>

                            <td className="p-4 flex gap-3">

                                <button

                                    onClick={() => onEdit(service)}

                                    className="text-blue-600"

                                >

                                    <FaEdit />

                                </button>

                                <button

                                    onClick={() => onDelete(service)}

                                    className="text-red-600"

                                >

                                    <FaTrash />

                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}
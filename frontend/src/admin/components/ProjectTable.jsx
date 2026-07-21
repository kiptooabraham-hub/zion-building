import { FaEdit, FaTrash } from "react-icons/fa";

export default function ProjectTable({

    projects,

    onEdit,

    onDelete

}) {

    return (

        <div className="bg-white rounded-xl shadow overflow-hidden">

            <table className="w-full">

                <thead className="bg-gray-100">

                    <tr>

                        <th className="p-4 text-left">Image</th>
                        <th className="p-4 text-left">Project</th>
                        <th className="p-4 text-left">Client</th>
                        <th className="p-4 text-left">Location</th>
                        <th className="p-4 text-left">Status</th>
                        <th className="p-4 text-left">Featured</th>
                        <th className="p-4 text-left">Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {projects.length === 0 && (

                        <tr>

                            <td
                                colSpan="7"
                                className="text-center py-12 text-gray-500"
                            >

                                No projects found.

                            </td>

                        </tr>

                    )}

                    {projects.map(project => (

                        <tr
                            key={project.id}
                            className="border-t"
                        >

                            <td className="p-4">

                                {project.cover_image ? (

                                    <img
                                        src={`http://127.0.0.1:8000/storage/${project.cover_image}`}
                                        className="w-16 h-16 rounded object-cover"
                                        alt={project.title}
                                    />

                                ) : (

                                    <div className="w-16 h-16 bg-gray-200 rounded"></div>

                                )}

                            </td>

                            <td className="p-4 font-semibold">

                                {project.title}

                            </td>

                            <td className="p-4">

                                {project.client_name}

                            </td>

                            <td className="p-4">

                                {project.location}

                            </td>

                            <td className="p-4">

                                <span className={`px-3 py-1 rounded-full text-sm ${
                                    project.status === "Completed"
                                        ? "bg-green-100 text-green-700"
                                        : project.status === "Ongoing"
                                        ? "bg-yellow-100 text-yellow-700"
                                        : "bg-blue-100 text-blue-700"
                                }`}>

                                    {project.status}

                                </span>

                            </td>

                            <td className="p-4">

                                {project.featured ? "⭐" : "-"}

                            </td>

                            <td className="p-4 flex gap-3">

                                <button
                                    onClick={() => onEdit(project)}
                                    className="text-blue-600"
                                >

                                    <FaEdit />

                                </button>

                                <button
                                    onClick={() => onDelete(project)}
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
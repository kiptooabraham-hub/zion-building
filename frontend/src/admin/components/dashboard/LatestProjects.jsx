export default function LatestProjects({ projects = [] }) {
    return (
        <div className="bg-white rounded-2xl shadow p-6">

            <div className="flex items-center justify-between mb-5">

                <h2 className="text-xl font-bold text-gray-900">
                    Latest Projects
                </h2>

                <span className="text-sm text-gray-500">
                    {projects.length} project{projects.length !== 1 ? "s" : ""}
                </span>

            </div>

            {projects.length === 0 ? (
                <div className="py-10 text-center text-gray-500">
                    <div className="text-4xl mb-3">
                        🏗️
                    </div>

                    <p>
                        No projects found.
                    </p>
                </div>
            ) : (
                <div className="overflow-x-auto">

                    <table className="w-full">

                        <thead>
                            <tr className="border-b text-sm text-gray-500">

                                <th className="text-left py-3">
                                    Project
                                </th>

                                <th className="text-left py-3">
                                    Status
                                </th>

                                <th className="text-left py-3">
                                    Location
                                </th>

                            </tr>
                        </thead>

                        <tbody>
                            {projects.map((project) => (
                                <tr
                                    key={project.id}
                                    className="border-b last:border-0 hover:bg-gray-50"
                                >

                                    <td className="py-4 font-medium text-gray-900">
                                        {project.title || "Untitled Project"}
                                    </td>

                                    <td className="py-4">
                                        {project.status || "N/A"}
                                    </td>

                                    <td className="py-4 text-gray-600">
                                        {project.location || "N/A"}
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
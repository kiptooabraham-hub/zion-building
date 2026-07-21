export default function LatestProjects({ projects = [] }) {

    return (

        <div className="bg-white rounded-xl shadow p-6">

            <h2 className="text-xl font-bold mb-5">

                Latest Projects

            </h2>

            <table className="w-full">

                <thead>

                    <tr className="border-b">

                        <th className="text-left py-3">Project</th>

                        <th>Status</th>

                        <th>Location</th>

                    </tr>

                </thead>

                <tbody>

                    {projects.length === 0 ? (

                        <tr>

                            <td
                                colSpan="3"
                                className="text-center py-6 text-gray-500"
                            >
                                No projects found.
                            </td>

                        </tr>

                    ) : (

                        projects.map(project => (

                            <tr
                                key={project.id}
                                className="border-b hover:bg-gray-50"
                            >

                                <td className="py-4">

                                    {project.title}

                                </td>

                                <td>

                                    {project.status}

                                </td>

                                <td>

                                    {project.location}

                                </td>

                            </tr>

                        ))

                    )}

                </tbody>

            </table>

        </div>

    );

}
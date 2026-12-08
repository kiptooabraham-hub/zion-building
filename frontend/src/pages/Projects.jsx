import { useEffect, useState } from "react";
import { getProjects } from "../services/project";

export default function Projects() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadProjects();
    }, []);

    async function loadProjects() {
        try {
            const response = await getProjects();
            setProjects(response.data || []);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    const badge = {
        Upcoming: "bg-blue-100 text-blue-700",
        Ongoing: "bg-yellow-100 text-yellow-700",
        Completed: "bg-green-100 text-green-700",
    };

    if (loading) {
        return (
            <div className="py-24 text-center text-xl">
                Loading projects...
            </div>
        );
    }

    return (
        <section className="max-w-7xl mx-auto px-6 py-16">
            <h1 className="text-4xl font-bold mb-10">
                Our Projects
            </h1>

            {projects.length === 0 ? (
                <div className="text-center py-20">
                    No projects available.
                </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project) => (
                        <div
                            key={project.id}
                            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition"
                        >
                            <img
                                src={
                                    project.cover_image_url || undefined
                                }
                                alt={project.title}
                                className="w-full h-56 object-cover"
                            />

                            <div className="p-5">
                                <span
                                    className={`inline-block px-3 py-1 rounded-full text-sm mb-3 ${badge[project.status]}`}
                                >
                                    {project.status}
                                </span>

                                <h2 className="text-xl font-bold mb-2">
                                    {project.title}
                                </h2>

                                <p className="text-gray-600 mb-4">
                                    {project.short_description}
                                </p>

                                <div className="text-sm text-gray-500">
                                    📍 {project.location}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}
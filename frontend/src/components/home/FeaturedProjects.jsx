import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getFeaturedProjects } from "../../services/homeService";

export default function FeaturedProjects() {

    const [projects, setProjects] = useState([]);

    const storageUrl = import.meta.env.VITE_STORAGE_URL;

    useEffect(() => {
        loadProjects();
    }, []);

    async function loadProjects() {

        try {

            const data = await getFeaturedProjects();

            setProjects(data.slice(0, 4));

        } catch (error) {


        }

    }

    return (

        <section className="py-24 bg-white">

            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center mb-16">

                    <h5 className="uppercase text-yellow-600 font-semibold">
                        Our Portfolio
                    </h5>

                    <h2 className="text-4xl font-bold mt-3">
                        Featured Projects
                    </h2>

                    <p className="text-gray-600 mt-4">
                        Some of our recently completed construction,
                        plumbing and engineering projects.
                    </p>

                </div>

                <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">

                    {projects.map((project) => (

                        <div
                            key={project.id}
                            className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition"
                        >

                            {project.cover_image && (

                                <img
                                    src={`${storageUrl}/${project.cover_image}`}
                                    alt={project.title}
                                    className="w-full h-60 object-cover"
                                />

                            )}

                            <div className="p-6">

                                <h3 className="text-xl font-bold">
                                    {project.title}
                                </h3>

                                <p className="text-gray-500 mt-2">
                                    📍 {project.location}
                                </p>

                                <p className="text-gray-600 mt-4">
                                    {project.short_description}
                                </p>

                                <span className="inline-block mt-5 bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm">
                                    {project.status}
                                </span>

                            </div>

                        </div>

                    ))}

                </div>

                <div className="text-center mt-14">

                    <Link
                        to="/projects"
                        className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-3 rounded-lg"
                    >
                        View All Projects
                    </Link>

                </div>

            </div>

        </section>

    );

}
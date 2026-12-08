import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowRight,
    Building2,
    Droplets,
    Hammer,
    Wrench,
    HardHat,
    Paintbrush,
} from "lucide-react";
import { getFeaturedServices } from "../../services/homeService";

const fallbackIcons = [
    Building2,
    Droplets,
    Hammer,
    Wrench,
    HardHat,
    Paintbrush,
];

export default function ServicesPreview() {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadServices();
    }, []);

    async function loadServices() {
        try {
            setLoading(true);

            const data = await getFeaturedServices();

            setServices(Array.isArray(data) ? data.slice(0, 6) : []);
        } catch (error) {
            console.error("Failed to load services:", error);
            setServices([]);
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-6">

                {/* Section Header */}
                <div className="max-w-3xl mx-auto text-center mb-16">

                    <p className="text-yellow-600 font-bold uppercase tracking-wider text-sm">
                        What We Do
                    </p>

                    <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mt-4">
                        Professional Construction
                        <span className="text-blue-700">
                            {" "}Services
                        </span>
                    </h2>

                    <p className="text-gray-600 leading-8 mt-5">
                        From construction and plumbing to renovations and
                        engineering solutions, we provide reliable services
                        tailored to meet the needs of residential and
                        commercial clients.
                    </p>

                </div>

                {/* Loading */}
                {loading && (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

                        {[1, 2, 3, 4, 5, 6].map((item) => (
                            <div
                                key={item}
                                className="bg-white rounded-2xl shadow-sm overflow-hidden animate-pulse"
                            >
                                <div className="h-56 bg-gray-200" />

                                <div className="p-7">
                                    <div className="h-6 bg-gray-200 rounded w-2/3" />
                                    <div className="h-4 bg-gray-200 rounded mt-5 w-full" />
                                    <div className="h-4 bg-gray-200 rounded mt-2 w-5/6" />
                                </div>
                            </div>
                        ))}

                    </div>
                )}

                {/* Services */}
                {!loading && services.length > 0 && (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

                        {services.map((service, index) => {

                            const Icon =
                                fallbackIcons[index % fallbackIcons.length];

                            const imageUrl = service.image || null;

                            return (
                                <article
                                    key={service.id}
                                    className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                                >

                                    {/* Image */}
                                    <div className="relative h-56 overflow-hidden">

                                        {imageUrl ? (
                                            <img
                                                src={imageUrl}
                                                alt={service.title}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                            />
                                        ) : (
                                            <div className="w-full h-full bg-gradient-to-br from-blue-800 to-blue-950 flex items-center justify-center">
                                                <Icon
                                                    size={70}
                                                    className="text-white/80"
                                                />
                                            </div>
                                        )}

                                        {/* Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                                        {/* Service Number */}
                                        <div className="absolute top-5 left-5 w-11 h-11 rounded-full bg-yellow-500 text-gray-900 flex items-center justify-center font-extrabold shadow-lg">
                                            {String(index + 1).padStart(2, "0")}
                                        </div>

                                    </div>

                                    {/* Content */}
                                    <div className="p-7">

                                        <div className="flex items-start justify-between gap-4">

                                            <div>
                                                <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-700 transition">
                                                    {service.title}
                                                </h3>
                                            </div>

                                            <div className="shrink-0 w-11 h-11 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center group-hover:bg-blue-700 group-hover:text-white transition duration-300">
                                                <Icon size={22} />
                                            </div>

                                        </div>

                                        <p className="text-gray-600 leading-7 mt-4 line-clamp-3">
                                            {service.short_description ||
                                                service.description ||
                                                "Professional solutions delivered by our experienced team."}
                                        </p>

                                        <Link
                                            to={`/services/${service.slug || service.id}`}
                                            className="inline-flex items-center gap-2 mt-6 text-blue-700 font-bold hover:text-blue-900 transition"
                                        >
                                            Learn More
                                            <ArrowRight
                                                size={18}
                                                className="group-hover:translate-x-1 transition-transform"
                                            />
                                        </Link>

                                    </div>

                                </article>
                            );
                        })}

                    </div>
                )}

                {/* Empty State */}
                {!loading && services.length === 0 && (
                    <div className="bg-white rounded-2xl shadow-sm py-16 px-6 text-center">

                        <div className="w-16 h-16 mx-auto rounded-full bg-blue-50 text-blue-700 flex items-center justify-center">
                            <Hammer size={30} />
                        </div>

                        <h3 className="text-2xl font-bold text-gray-900 mt-5">
                            Our Services
                        </h3>

                        <p className="text-gray-500 mt-3 max-w-lg mx-auto">
                            Our professional construction and plumbing
                            services will be available here shortly.
                        </p>

                    </div>
                )}

                {/* Bottom CTA */}
                <div className="text-center mt-14">

                    <Link
                        to="/services"
                        className="inline-flex items-center gap-3 bg-blue-700 hover:bg-blue-800 text-white font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition duration-300"
                    >
                        Explore All Services
                        <ArrowRight size={20} />
                    </Link>

                </div>

            </div>
        </section>
    );
}
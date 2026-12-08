import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    Star,
    Quote,
    ArrowRight,
    UserRound,
} from "lucide-react";

import { getFeaturedTestimonials } from "../../services/testimonial";

export default function HomeTestimonials() {
    const [testimonials, setTestimonials] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadTestimonials();
    }, []);

    async function loadTestimonials() {
        try {
            setLoading(true);

            const response = await getFeaturedTestimonials();

            setTestimonials(response?.data || []);
        } catch (error) {
            console.error("Failed to load testimonials:", error);
            setTestimonials([]);
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="relative py-24 bg-gray-50 overflow-hidden">

            {/* Background decoration */}
            <div className="absolute inset-0 pointer-events-none">

                <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100/50 rounded-full blur-3xl" />

                <div className="absolute bottom-0 right-0 w-80 h-80 bg-yellow-100/40 rounded-full blur-3xl" />

            </div>

            <div className="relative max-w-7xl mx-auto px-6">

                {/* Section Header */}
                <div className="max-w-3xl mx-auto text-center mb-16">

                    <p className="text-yellow-600 font-bold uppercase tracking-[0.2em] text-sm">
                        Client Testimonials
                    </p>

                    <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mt-4 leading-tight">
                        Trusted By Our
                        <span className="text-blue-700">
                            {" "}Clients
                        </span>
                    </h2>

                    <p className="text-gray-600 leading-8 mt-5">
                        We believe successful projects are built on trust,
                        communication and quality. Here's what some of our
                        clients have to say about working with us.
                    </p>

                </div>

                {/* Loading */}
                {loading && (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">

                        {[1, 2, 3].map((item) => (
                            <div
                                key={item}
                                className="bg-white rounded-2xl p-8 shadow-sm animate-pulse"
                            >
                                <div className="h-10 w-10 bg-gray-200 rounded-lg" />

                                <div className="flex gap-1 mt-6">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <div
                                            key={star}
                                            className="h-4 w-4 bg-gray-200 rounded"
                                        />
                                    ))}
                                </div>

                                <div className="h-4 bg-gray-200 rounded mt-6" />
                                <div className="h-4 bg-gray-200 rounded mt-3 w-5/6" />
                                <div className="h-4 bg-gray-200 rounded mt-3 w-4/6" />

                                <div className="flex items-center mt-8">
                                    <div className="w-12 h-12 rounded-full bg-gray-200" />

                                    <div className="ml-4">
                                        <div className="h-4 w-28 bg-gray-200 rounded" />
                                        <div className="h-3 w-20 bg-gray-200 rounded mt-2" />
                                    </div>
                                </div>
                            </div>
                        ))}

                    </div>
                )}

                {/* Testimonials */}
                {!loading && testimonials.length > 0 && (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">

                        {testimonials.slice(0, 6).map((item) => (
                            <article
                                key={item.id}
                                className="group relative bg-white rounded-2xl p-8 shadow-md border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
                            >

                                {/* Quote icon */}
                                <div className="absolute top-7 right-7 text-blue-100 group-hover:text-blue-200 transition">
                                    <Quote size={48} fill="currentColor" />
                                </div>

                                {/* Stars */}
                                <div className="flex gap-1">

                                    {[...Array(5)].map((_, index) => (
                                        <Star
                                            key={index}
                                            size={17}
                                            fill={
                                                index < (item.rating || 0)
                                                    ? "currentColor"
                                                    : "none"
                                            }
                                            className={
                                                index < (item.rating || 0)
                                                    ? "text-yellow-500"
                                                    : "text-gray-300"
                                            }
                                        />
                                    ))}

                                </div>

                                {/* Testimonial */}
                                <p className="relative text-gray-600 leading-8 italic mt-6">
                                    "{item.testimonial}"
                                </p>

                                {/* Divider */}
                                <div className="h-px bg-gray-100 mt-7" />

                                {/* Client */}
                                <div className="flex items-center mt-6">

                                    {item.photo_url ? (
                                        <img
                                            src={item.photo_url}
                                            alt={item.name}
                                            className="w-14 h-14 rounded-full object-cover ring-4 ring-blue-50"
                                        />
                                    ) : (
                                        <div className="w-14 h-14 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center ring-4 ring-blue-50">
                                            {item.name ? (
                                                <span className="text-lg font-bold">
                                                    {item.name
                                                        .charAt(0)
                                                        .toUpperCase()}
                                                </span>
                                            ) : (
                                                <UserRound size={22} />
                                            )}
                                        </div>
                                    )}

                                    <div className="ml-4">

                                        <h4 className="font-bold text-gray-900">
                                            {item.name}
                                        </h4>

                                        {item.position && (
                                            <p className="text-gray-500 text-sm mt-1">
                                                {item.position}
                                            </p>
                                        )}

                                        {item.company && (
                                            <p className="text-blue-600 text-xs font-semibold mt-1">
                                                {item.company}
                                            </p>
                                        )}

                                    </div>

                                </div>

                            </article>
                        ))}

                    </div>
                )}

                {/* Empty state */}
                {!loading && testimonials.length === 0 && (
                    <div className="bg-white border border-gray-100 rounded-2xl p-14 text-center shadow-sm">

                        <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center">
                            <Quote size={30} />
                        </div>

                        <h3 className="text-2xl font-bold text-gray-900 mt-6">
                            Client Reviews Coming Soon
                        </h3>

                        <p className="text-gray-500 max-w-lg mx-auto mt-3 leading-7">
                            We're building our collection of client
                            experiences. Check back soon to hear from people
                            we've worked with.
                        </p>

                    </div>
                )}

                {/* Bottom CTA */}
                {!loading && testimonials.length > 0 && (
                    <div className="text-center mt-14">

                        <Link
                            to="/testimonials"
                            className="inline-flex items-center gap-3 text-blue-700 font-bold hover:text-blue-900 transition"
                        >
                            Read More Client Stories
                            <ArrowRight
                                size={19}
                                className="group-hover:translate-x-1"
                            />
                        </Link>

                    </div>
                )}

            </div>
        </section>
    );
}
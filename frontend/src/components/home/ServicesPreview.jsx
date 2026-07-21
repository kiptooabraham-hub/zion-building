import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getFeaturedServices } from "../../services/homeService";

export default function ServicesPreview() {

    const [services, setServices] = useState([]);

    useEffect(() => {
        loadServices();
    }, []);

    async function loadServices() {

        try {

            const data = await getFeaturedServices();

            setServices(data.slice(0, 6));

        } catch (error) {


        }

    }

    return (

        <section className="py-24 bg-gray-50">

            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center mb-16">

                    <h5 className="uppercase text-yellow-600 font-semibold">
                        Our Services
                    </h5>

                    <h2 className="text-4xl font-bold mt-3">
                        Professional Construction Services
                    </h2>

                    <p className="text-gray-600 mt-4">
                        Quality workmanship backed by experience,
                        innovation and customer satisfaction.
                    </p>

                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

                    {services.map((service) => (

                        <div
                            key={service.id}
                            className="bg-white rounded-xl shadow hover:shadow-xl transition p-8"
                        >

                            {service.image && (

                                <img
                                    src={`http://127.0.0.1:8000/storage/${service.image}`}
                                    alt={service.title}
                                    className="h-52 w-full object-cover rounded-lg mb-5"
                                />

                            )}

                            <h3 className="text-2xl font-bold">
                                {service.title}
                            </h3>

                            <p className="text-gray-600 mt-4">
                                {service.short_description}
                            </p>

                        </div>

                    ))}

                </div>

                <div className="text-center mt-14">

                    <Link
                        to="/services"
                        className="bg-blue-700 text-white px-8 py-3 rounded-lg hover:bg-blue-800"
                    >
                        View All Services
                    </Link>

                </div>

            </div>

        </section>

    );

}
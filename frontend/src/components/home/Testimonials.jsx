import { Star } from "lucide-react";

export default function Testimonials() {

    const testimonials = [

        {
            name: "Alfred Yegon",
            position: "Property Developer",
            message:
                "Zion Building completed our apartment project ahead of schedule. Their professionalism and workmanship were outstanding.",
        },

        {
            name: "Sarah Chepkwony",
            position: "Home Owner",
            message:
                "Their plumbing installation was neat, reliable and affordable. I highly recommend their services.",
        },

        {
            name: "David R",
            position: "Commercial Client",
            message:
                "From planning to completion, the Zion team exceeded our expectations. Excellent communication and quality work.",
        },

    ];

    return (

        <section className="py-24 bg-gray-50">

            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center mb-16">

                    <h5 className="uppercase text-yellow-600 font-semibold">
                        Testimonials
                    </h5>

                    <h2 className="text-4xl font-bold mt-3">
                        What Our Clients Say
                    </h2>

                    <p className="mt-4 text-gray-600">
                        Trusted by homeowners, businesses and developers across Kenya.
                    </p>

                </div>

                <div className="grid lg:grid-cols-3 gap-8">

                    {testimonials.map((item, index) => (

                        <div
                            key={index}
                            className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition"
                        >

                            <div className="flex mb-6">

                                {[1,2,3,4,5].map((star) => (

                                    <Star
                                        key={star}
                                        size={20}
                                        className="fill-yellow-400 text-yellow-400"
                                    />

                                ))}

                            </div>

                            <p className="text-gray-600 italic leading-8">

                                "{item.message}"

                            </p>

                            <div className="mt-8">

                                <h4 className="font-bold text-xl">

                                    {item.name}

                                </h4>

                                <p className="text-gray-500">

                                    {item.position}

                                </p>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </section>

    );

}
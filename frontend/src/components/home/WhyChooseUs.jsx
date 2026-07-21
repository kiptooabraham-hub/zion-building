import {
    ShieldCheck,
    HardHat,
    Clock3,
    BadgeCheck,
    Hammer,
    Users,
} from "lucide-react";

export default function WhyChooseUs() {

    const features = [

        {
            icon: <HardHat size={40} />,
            title: "Experienced Professionals",
            description:
                "Our skilled engineers, technicians and builders deliver quality workmanship on every project.",
        },

        {
            icon: <ShieldCheck size={40} />,
            title: "Quality Guaranteed",
            description:
                "We use high-quality materials and follow industry standards to ensure long-lasting results.",
        },

        {
            icon: <Clock3 size={40} />,
            title: "On-Time Delivery",
            description:
                "Projects are completed within agreed timelines without compromising quality.",
        },

        {
            icon: <Hammer size={40} />,
            title: "Modern Equipment",
            description:
                "We utilize modern construction equipment and innovative building techniques.",
        },

        {
            icon: <BadgeCheck size={40} />,
            title: "Licensed & Trusted",
            description:
                "We operate professionally with transparency, integrity and customer satisfaction.",
        },

        {
            icon: <Users size={40} />,
            title: "Customer First",
            description:
                "Every project begins by understanding your needs and delivering beyond expectations.",
        },

    ];

    return (

        <section className="py-24 bg-gray-100">

            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center mb-16">

                    <h5 className="uppercase text-yellow-600 font-semibold">
                        Why Choose Us
                    </h5>

                    <h2 className="text-4xl font-bold mt-3">
                        Building Excellence Through Quality
                    </h2>

                    <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
                        Zion Building & Plumbing Technology has earned a
                        reputation for delivering reliable construction,
                        plumbing and engineering solutions across Kenya.
                    </p>

                </div>

                <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">

                    {features.map((feature, index) => (

                        <div
                            key={index}
                            className="bg-white rounded-xl shadow-lg p-8 hover:-translate-y-2 hover:shadow-2xl transition duration-300"
                        >

                            <div className="text-blue-700 mb-5">
                                {feature.icon}
                            </div>

                            <h3 className="text-2xl font-bold">
                                {feature.title}
                            </h3>

                            <p className="text-gray-600 mt-4 leading-7">
                                {feature.description}
                            </p>

                        </div>

                    ))}

                </div>

            </div>

        </section>

    );

}
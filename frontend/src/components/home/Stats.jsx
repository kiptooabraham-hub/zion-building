export default function Stats() {

    const stats = [

        {
            number: "150+",
            title: "Projects Completed",
        },

        {
            number: "35+",
            title: "Professional Engineers",
        },

        {
            number: "450+",
            title: "Happy Clients",
        },

        {
            number: "20+",
            title: "Years Experience",
        },

    ];

    return (

        <section className="bg-blue-900 py-24">

            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center mb-14">

                    <h2 className="text-4xl font-bold text-white">
                        Our Achievements
                    </h2>

                    <p className="text-gray-300 mt-4">
                        Numbers that reflect our commitment to excellence.
                    </p>

                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">

                    {stats.map((item, index) => (

                        <div
                            key={index}
                            className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-2xl hover:-translate-y-2 transition duration-300"
                        >

                            <h3 className="text-5xl font-extrabold text-blue-700">

                                {item.number}

                            </h3>

                            <p className="mt-4 text-gray-700 font-semibold">

                                {item.title}

                            </p>

                        </div>

                    ))}

                </div>

            </div>

        </section>

    );

}
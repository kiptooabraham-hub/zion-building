import { Link } from "react-router-dom";

export default function AboutPreview() {
    return (
        <section className="py-24 bg-white">

            <div
    className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center px-6"
>

    <div data-aos="fade-right">

    </div>

                <img
                    src="/images/about.jpg"
                    alt="About Zion Building"
                    className="rounded-xl shadow-lg"
                />
                <div
    data-aos="fade-left"
></div>

                <div>

                    <h5 className="text-yellow-600 font-semibold uppercase">
                        About Us
                    </h5>

                    <h2 className="text-4xl font-bold mt-4">
                        Your Trusted Construction Partner
                    </h2>

                    <p className="mt-6 text-gray-600 leading-8">
                        Zion Building & Plumbing Technology is a
                        trusted Kenyan construction company
                        delivering quality residential,
                        commercial, plumbing and renovation
                        projects using modern engineering
                        standards.
                    </p>

                    <Link
                        to="/about"
                        className="inline-block mt-8 bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800"
                    >
                        Learn More
                    </Link>

                </div>

            </div>

        </section>
    );
}
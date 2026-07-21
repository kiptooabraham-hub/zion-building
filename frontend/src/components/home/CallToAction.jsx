import { Link } from "react-router-dom";

export default function CallToAction() {
    return (
        <section className="bg-blue-900 text-white py-20">

            <div className="max-w-5xl mx-auto text-center px-6">

                <h2 className="text-5xl font-bold">

                    Ready To Start Your Project?

                </h2>

                <p className="mt-6 text-blue-200 text-lg">

                    Contact Zion Building & Plumbing Technology today for a
                    free consultation and quotation.

                </p>

                <Link
                    to="/contact"
                    className="inline-block mt-10 bg-white text-blue-900 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition"
                >
                    Request a Free Quote
                </Link>

            </div>

        </section>
    );
}
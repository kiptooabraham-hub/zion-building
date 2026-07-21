import { Link } from "react-router-dom";

export default function QuoteCTA() {

    return (

        <section className="bg-blue-700 py-20">

            <div className="max-w-6xl mx-auto px-6 flex flex-col lg:flex-row justify-between items-center gap-8">

                <div className="text-white">

                    <h2 className="text-4xl font-bold">

                        Ready To Start Your Next Project?

                    </h2>

                    <p className="mt-4 text-blue-100">

                        Contact our team today for a free consultation
                        and quotation.

                    </p>

                </div>

                <Link
                    to="/contact"
                    className="bg-yellow-500 hover:bg-yellow-600 px-8 py-4 rounded-lg font-semibold transition"
                >

                    Request a Free Quote

                </Link>

            </div>

        </section>

    );

}
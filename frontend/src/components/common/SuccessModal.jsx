import { FaCheckCircle } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function SuccessModal({

    open,

    title,

    message,

    onClose,

}) {

    if (!open) return null;

    return (

        <div className="fixed inset-0 bg-black/60 z-50 flex justify-center items-center">

            <div className="bg-white rounded-2xl p-10 w-full max-w-lg text-center shadow-2xl">

                <FaCheckCircle
                    className="text-green-500 text-7xl mx-auto mb-6"
                />

                <h2 className="text-3xl font-bold">

                    {title}

                </h2>

                <p className="text-gray-600 mt-5">

                    {message}

                </p>

                <div className="flex justify-center gap-5 mt-10">

                    <Link

                        to="/"

                        className="bg-blue-700 text-white px-6 py-3 rounded-lg"

                    >

                        Back Home

                    </Link>

                    <button

                        onClick={onClose}

                        className="border border-blue-700 text-blue-700 px-6 py-3 rounded-lg"

                    >

                        Submit Another

                    </button>

                </div>

            </div>

        </div>

    );

}
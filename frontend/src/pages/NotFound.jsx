import { Link } from "react-router-dom";

export default function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">

            <h1 className="text-7xl font-bold text-blue-700">
                404
            </h1>

            <p className="text-2xl mt-4">
                Page Not Found
            </p>

            <p className="text-gray-500 mt-2">
                The page you are looking for doesn't exist.
            </p>

            <Link
                to="/"
                className="mt-8 bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800"
            >
                Back to Home
            </Link>

        </div>
    );
}
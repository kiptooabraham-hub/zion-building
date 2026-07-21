export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-8 mt-20">

            <div className="max-w-7xl mx-auto px-6 text-center">

                <h2 className="text-2xl font-bold">
                    Zion Building & Plumbing Technology
                </h2>

                <p className="mt-3 text-gray-400">
                    Professional Building and Plumbing Solutions
                </p>

                <p className="mt-6 text-sm text-gray-500">
                    © {new Date().getFullYear()} Zion Building & Plumbing Technology.
                    All rights reserved.
                </p>

            </div>

        </footer>
    );
}
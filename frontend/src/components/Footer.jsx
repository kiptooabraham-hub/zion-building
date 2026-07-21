import { Link } from "react-router-dom";

export default function Footer() {

    return (

        <footer className="bg-slate-900 text-white">

            <div className="max-w-7xl mx-auto grid lg:grid-cols-4 gap-10 px-6 py-20">

                <div>

                    <h2 className="text-3xl font-bold">

                        Zion Building

                    </h2>

                    <p className="mt-6 text-gray-400">

                        Professional construction, plumbing and
                        engineering solutions across Kenya.

                    </p>

                </div>

                <div>

                    <h3 className="font-bold text-xl mb-5">

                        Company

                    </h3>

                    <ul className="space-y-3">

                        <li><Link to="/">Home</Link></li>

                        <li><Link to="/about">About</Link></li>

                        <li><Link to="/services">Services</Link></li>

                        <li><Link to="/projects">Projects</Link></li>

                    </ul>

                </div>

                <div>

                    <h3 className="font-bold text-xl mb-5">

                        Services

                    </h3>

                    <ul className="space-y-3">

                        <li>Construction</li>

                        <li>Plumbing</li>

                        <li>Renovation</li>

                        <li>Civil Engineering</li>

                    </ul>

                </div>

                <div>

                    <h3 className="font-bold text-xl mb-5">

                        Contact

                    </h3>

                    <p>info@zionbuilding.co.ke</p>

                    <p className="mt-2">

                        +254 792 794 712

                    </p>

                </div>

            </div>

            <div className="border-t border-gray-700 text-center py-6 text-gray-400">

                © {new Date().getFullYear()} Zion Building &
                Plumbing Technology. All Rights Reserved.

            </div>

        </footer>

    );

}
import { useEffect, useState } from "react";
import {
    FaTools,
    FaProjectDiagram,
    FaImages,
    FaEnvelope,
    FaQuoteLeft,
    FaUsers,
    FaPlusCircle,
    FaArrowRight,
} from "react-icons/fa";
import { Link } from "react-router-dom";

import StatCard from "../components/StatCard";
import { getDashboard } from "../services/dashboard";

import LatestProjects from "../components/dashboard/LatestProjects";
import LatestQuotes from "../components/dashboard/LatestQuotes";
import LatestContacts from "../components/dashboard/LatestContacts";

import ProjectsChart from "../components/charts/ProjectsChart";
import QuoteChart from "../components/charts/QuoteChart";

export default function Dashboard() {

    const [stats, setStats] = useState({

        services: 0,
        projects: 0,
        galleries: 0,
        blogs: 0,
        testimonials: 0,
        contacts: 0,
        quotes: 0,
        users: 0,

        latest_projects: [],
        latest_quotes: [],
        latest_contacts: [],

    });

    useEffect(() => {

        loadDashboard();

    }, []);

    async function loadDashboard() {

        try {

            const data = await getDashboard();

            setStats(data);

        } catch (error) {

            console.error(error);

        }

    }

    /*
    |--------------------------------------------------------------------------
    | Temporary Chart Data
    | Replace with real analytics API later
    |--------------------------------------------------------------------------
    */

    const projectChart = [

        { month: "Jan", projects: 3 },

        { month: "Feb", projects: 6 },

        { month: "Mar", projects: 5 },

        { month: "Apr", projects: 8 },

        { month: "May", projects: 4 },

        { month: "Jun", projects: 7 },

    ];

    const quoteChart = [

        { name: "Pending", value: 12 },

        { name: "Approved", value: 7 },

        { name: "Rejected", value: 2 },

    ];

    return (

        <div className="space-y-8">

            {/* Header */}

            <div className="flex justify-between items-center">

                <div>

                    <h1 className="text-4xl font-bold text-gray-800">

                        Dashboard

                    </h1>

                    <p className="text-gray-500 mt-2">

                        Welcome back to Zion Building & Plumbing Technology Admin Panel.

                    </p>

                </div>

                <div className="text-gray-500">

                    {new Date().toLocaleDateString()}

                </div>

            </div>

            {/* Statistics */}

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

                <StatCard
                    title="Services"
                    value={stats.services}
                    color="bg-blue-600"
                    icon={<FaTools />}
                />

                <StatCard
                    title="Projects"
                    value={stats.projects}
                    color="bg-green-600"
                    icon={<FaProjectDiagram />}
                />

                <StatCard
                    title="Gallery"
                    value={stats.galleries}
                    color="bg-purple-600"
                    icon={<FaImages />}
                />

                <StatCard
                    title="Messages"
                    value={stats.contacts}
                    color="bg-red-600"
                    icon={<FaEnvelope />}
                />

                <StatCard
                    title="Quotes"
                    value={stats.quotes}
                    color="bg-orange-500"
                    icon={<FaQuoteLeft />}
                />

                <StatCard
                    title="Testimonials"
                    value={stats.testimonials}
                    color="bg-pink-600"
                    icon={<FaUsers />}
                />

                <StatCard
                    title="Blog Posts"
                    value={stats.blogs}
                    color="bg-indigo-600"
                    icon={<FaProjectDiagram />}
                />

                <StatCard
                    title="Users"
                    value={stats.users}
                    color="bg-gray-700"
                    icon={<FaUsers />}
                />

            </div>

            {/* Charts */}

            <div className="grid lg:grid-cols-2 gap-6">

                <ProjectsChart
                    data={projectChart}
                />

                <QuoteChart
                    data={quoteChart}
                />

            </div>

            {/* Quick Actions */}

            <div className="bg-white rounded-xl shadow p-6">

                <h2 className="text-2xl font-bold mb-6">

                    Quick Actions

                </h2>

                <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5">

                    <Link
                        to="/admin/services"
                        className="flex items-center justify-between bg-blue-600 text-white rounded-lg p-5 hover:bg-blue-700 transition"
                    >

                        <div>

                            <FaPlusCircle className="text-3xl mb-3" />

                            <h3 className="font-semibold">

                                Add Service

                            </h3>

                        </div>

                        <FaArrowRight />

                    </Link>

                    <Link
                        to="/admin/projects"
                        className="flex items-center justify-between bg-green-600 text-white rounded-lg p-5 hover:bg-green-700 transition"
                    >

                        <div>

                            <FaPlusCircle className="text-3xl mb-3" />

                            <h3 className="font-semibold">

                                Add Project

                            </h3>

                        </div>

                        <FaArrowRight />

                    </Link>

                    <Link
                        to="/admin/gallery"
                        className="flex items-center justify-between bg-purple-600 text-white rounded-lg p-5 hover:bg-purple-700 transition"
                    >

                        <div>

                            <FaPlusCircle className="text-3xl mb-3" />

                            <h3 className="font-semibold">

                                Upload Gallery

                            </h3>

                        </div>

                        <FaArrowRight />

                    </Link>

                    <Link
                        to="/admin/blog"
                        className="flex items-center justify-between bg-indigo-600 text-white rounded-lg p-5 hover:bg-indigo-700 transition"
                    >

                        <div>

                            <FaPlusCircle className="text-3xl mb-3" />

                            <h3 className="font-semibold">

                                Publish Blog

                            </h3>

                        </div>

                        <FaArrowRight />

                    </Link>

                </div>

            </div>

            {/* Latest Records */}

            <div className="grid lg:grid-cols-3 gap-6">

                <LatestProjects
                    projects={stats.latest_projects}
                />

                <LatestQuotes
                    quotes={stats.latest_quotes}
                />

                <LatestContacts
                    contacts={stats.latest_contacts}
                />

            </div>

        </div>

    );

}
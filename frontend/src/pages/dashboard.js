import { useEffect, useState } from "react";
import {
    FaTools,
    FaProjectDiagram,
    FaImages,
    FaEnvelope,
    FaFileInvoice,
    FaBell
} from "react-icons/fa";

import StatCard from "../components/StatCard";
import { getDashboard } from "../services/dashboard";

export default function Dashboard() {

    const [stats, setStats] = useState({
        services: 0,
        projects: 0,
        gallery: 0,
        quotes: 0,
        contacts: 0,
        pending_quotes: 0,
        unread_messages: 0,
    });

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadDashboard();
    }, []);

    async function loadDashboard() {
        try {

            const data = await getDashboard();


            setStats(data);

        } catch (error) {


        } finally {

            setLoading(false);

        }
    }

    if (loading) {
        return (
            <div className="text-center py-20 text-xl">
                Loading Dashboard...
            </div>
        );
    }

    return (

        <div>

            <h1 className="text-3xl font-bold mb-8">
                Dashboard
            </h1>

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
                    value={stats.gallery}
                    color="bg-purple-600"
                    icon={<FaImages />}
                />

                <StatCard
                    title="Contacts"
                    value={stats.contacts}
                    color="bg-red-600"
                    icon={<FaEnvelope />}
                />

                <StatCard
                    title="Quotes"
                    value={stats.quotes}
                    color="bg-orange-500"
                    icon={<FaFileInvoice />}
                />

                <StatCard
                    title="Pending Quotes"
                    value={stats.pending_quotes}
                    color="bg-yellow-500"
                    icon={<FaBell />}
                />

                <StatCard
                    title="Unread Messages"
                    value={stats.unread_messages}
                    color="bg-pink-600"
                    icon={<FaEnvelope />}
                />

            </div>

        </div>

    );

}
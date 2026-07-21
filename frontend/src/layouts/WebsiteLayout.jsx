import { Outlet } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/Footer";

export default function WebsiteLayout() {
    return (
        <>
            <Navbar />

            <Outlet />

            <Footer />
        </>
    );
}
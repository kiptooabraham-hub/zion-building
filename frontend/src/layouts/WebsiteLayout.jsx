import { Outlet } from "react-router-dom";

import TopBar from "../components/layout/TopBar";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import FloatingWhatsApp from "../components/common/FloatingWhatsApp";

export default function WebsiteLayout() {

    return (

        <>

            <TopBar />

            <Navbar />

            <Outlet />

            <Footer />

            <FloatingWhatsApp />

        </>

    );

}
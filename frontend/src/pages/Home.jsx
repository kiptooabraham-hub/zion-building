import Hero from "../components/home/Hero";
import AboutPreview from "../components/home/AboutPreview";
import ServicesPreview from "../components/home/ServicesPreview";
import FeaturedProjects from "../components/home/FeaturedProjects";
import WhyChooseUs from "../components/home/WhyChooseUs";
import Stats from "../components/home/Stats";
import Testimonials from "../components/home/Testimonials";
import QuoteCTA from "../components/home/QuoteCTA";
import LatestBlogs from "../components/home/LatestBlogs";
import ContactPreview from "../components/home/ContactPreview";

export default function Home() {

    return (
        <>
            <Hero />
            <AboutPreview />
            <ServicesPreview />
            <FeaturedProjects />
            <WhyChooseUs />
            <Stats />
            <Testimonials />
            <QuoteCTA />
            <LatestBlogs />
            <ContactPreview />
        </>
    );

}
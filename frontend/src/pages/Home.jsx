import Hero from "../components/home/Hero";
import AboutPreview from "../components/home/AboutPreview";
import ServicesPreview from "../components/home/ServicesPreview";
import WhyChooseUs from "../components/home/WhyChooseUs";
import FeaturedProjects from "../components/home/FeaturedProjects";
import Stats from "../components/home/Stats";
import HomeTestimonials from "../components/home/HomeTestimonials";
import LatestBlogs from "../components/home/LatestBlogs";
import QuoteCTA from "../components/home/QuoteCTA";
import ContactPreview from "../components/home/ContactPreview";
import CallToAction from "../components/home/CallToAction";

export default function Home() {
    return (
        <>
            {/* 1. Hero */}
            <Hero />

            {/* 2. Company Introduction */}
            <div id="home-content">
    <AboutPreview />
</div>

            {/* 3. Services */}
            <ServicesPreview />

            {/* 4. Why Clients Choose Us */}
            <WhyChooseUs />

            {/* 5. Portfolio / Proof of Work */}
            <FeaturedProjects />

            {/* 6. Company Achievements */}
            <Stats />

            {/* 7. Client Testimonials */}
            <HomeTestimonials />

            {/* 8. Latest Articles */}
            <LatestBlogs />

            {/* 9. Quote Conversion */}
            <QuoteCTA />

            {/* 10. Contact Information + Map */}
            <ContactPreview />

            {/* 11. Final CTA */}
            <CallToAction />
        </>
    );
}
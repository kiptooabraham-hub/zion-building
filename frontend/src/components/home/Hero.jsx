import { useEffect, useState } from "react";
import {
    FaArrowRight,
    FaChevronLeft,
    FaChevronRight,
    FaHardHat,
    FaShieldAlt,
    FaTools,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import api from "../../services/api";

const FALLBACK_IMAGE = "/images/hero-construction.jpg";

const fallbackSlide = {
    id: "fallback",
    title: "Building Quality. Creating the Future.",
    subtitle:
        "Professional building, construction and plumbing solutions delivered with quality, reliability and expertise.",
    image_url: FALLBACK_IMAGE,
    primary_button: "Request a Quote",
    primary_link: "/quote",
    secondary_button: "Our Services",
    secondary_link: "/services",
};

export default function Hero() {
    const [slides, setSlides] = useState([]);
    const [current, setCurrent] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let mounted = true;

        async function loadSlides() {
            try {
                const response = await api.get("/hero-slides");

                const data =
                    response.data?.data ??
                    response.data ??
                    [];

                if (!mounted) return;

                const activeSlides = Array.isArray(data)
                    ? data.filter((slide) => slide.is_active !== false)
                    : [];

                setSlides(
                    activeSlides.length > 0
                        ? activeSlides
                        : [fallbackSlide]
                );
            } catch (error) {
                console.error("Failed to load hero slides:", error);

                if (mounted) {
                    setSlides([fallbackSlide]);
                }
            } finally {
                if (mounted) {
                    setLoading(false);
                }
            }
        }

        loadSlides();

        return () => {
            mounted = false;
        };
    }, []);

    useEffect(() => {
        if (slides.length <= 1) return;

        const interval = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 6000);

        return () => clearInterval(interval);
    }, [slides.length]);

    const nextSlide = () => {
        setCurrent((prev) => (prev + 1) % slides.length);
    };

    const previousSlide = () => {
        setCurrent(
            (prev) => (prev - 1 + slides.length) % slides.length
        );
    };

    const goToSlide = (index) => {
        setCurrent(index);
    };

    if (loading) {
        return (
            <section className="relative min-h-[650px] overflow-hidden bg-slate-900">
                <div className="absolute inset-0 animate-pulse bg-slate-800" />
            </section>
        );
    }

    const slide = slides[current] || fallbackSlide;

    const image =
        slide.image_url ||
        slide.image ||
        FALLBACK_IMAGE;

    return (
        <section className="relative min-h-[650px] overflow-hidden bg-slate-950">
            {/* Background image */}
            <div
                key={slide.id}
                className="absolute inset-0 bg-cover bg-center transition-all duration-700"
                style={{
                    backgroundImage: `url("${image}")`,
                }}
            />

            {/* Dark overlays */}
            <div className="absolute inset-0 bg-slate-950/65" />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-slate-950/20" />

            {/* Content */}
            <div className="relative z-10 mx-auto flex min-h-[650px] max-w-7xl items-center px-4 py-20 sm:px-6 lg:px-8">
                <div className="max-w-3xl text-white">
                    {/* Small label */}
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur-sm">
                        <FaHardHat className="text-amber-400" />
                        <span>Zion Building & Plumbing Technology</span>
                    </div>

                    {/* Title */}
                    <h1
                        key={`${slide.id}-title`}
                        className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
                    >
                        {slide.title || fallbackSlide.title}
                    </h1>

                    {/* Subtitle */}
                    {slide.subtitle && (
                        <p
                            key={`${slide.id}-subtitle`}
                            className="mt-6 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg"
                        >
                            {slide.subtitle}
                        </p>
                    )}

                    {/* Buttons */}
                    {(slide.primary_button || slide.secondary_button) && (
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            {slide.primary_button && slide.primary_link && (
                                <Link
                                    to={slide.primary_link}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-3.5 font-bold text-slate-950 shadow-lg transition hover:bg-amber-400"
                                >
                                    {slide.primary_button}
                                    <FaArrowRight className="text-sm" />
                                </Link>
                            )}

                            {slide.secondary_button && slide.secondary_link && (
                                <Link
                                    to={slide.secondary_link}
                                    className="inline-flex items-center justify-center rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
                                >
                                    {slide.secondary_button}
                                </Link>
                            )}
                        </div>
                    )}

                    {/* Trust indicators */}
                    <div className="mt-10 flex flex-wrap gap-6 border-t border-white/15 pt-6">
                        <div className="flex items-center gap-3">
                            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
                                <FaTools />
                            </span>
                            <div>
                                <p className="text-sm font-bold">Professional</p>
                                <p className="text-xs text-slate-300">
                                    Skilled workmanship
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
                                <FaShieldAlt />
                            </span>
                            <div>
                                <p className="text-sm font-bold">Reliable</p>
                                <p className="text-xs text-slate-300">
                                    Quality you can trust
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Navigation arrows */}
            {slides.length > 1 && (
                <>
                    <button
                        type="button"
                        onClick={previousSlide}
                        aria-label="Previous slide"
                        className="absolute left-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white backdrop-blur-sm transition hover:bg-white/20 sm:flex"
                    >
                        <FaChevronLeft />
                    </button>

                    <button
                        type="button"
                        onClick={nextSlide}
                        aria-label="Next slide"
                        className="absolute right-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white backdrop-blur-sm transition hover:bg-white/20 sm:flex"
                    >
                        <FaChevronRight />
                    </button>
                </>
            )}

            {/* Indicators */}
            {slides.length > 1 && (
                <div className="absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
                    {slides.map((item, index) => (
                        <button
                            key={item.id ?? index}
                            type="button"
                            onClick={() => goToSlide(index)}
                            aria-label={`Go to slide ${index + 1}`}
                            className={`h-2.5 rounded-full transition-all ${
                                index === current
                                    ? "w-8 bg-white"
                                    : "w-2.5 bg-white/40 hover:bg-white/70"
                            }`}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}

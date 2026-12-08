import {
    ShieldCheck,
    HardHat,
    Clock3,
    BadgeCheck,
    Hammer,
    Users,
    ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const features = [
    {
        icon: HardHat,
        title: "Experienced Professionals",
        description:
            "Our skilled engineers, technicians and builders bring practical experience and attention to detail to every project.",
    },
    {
        icon: ShieldCheck,
        title: "Quality Guaranteed",
        description:
            "We use quality materials and proven construction practices to deliver strong, reliable and long-lasting results.",
    },
    {
        icon: Clock3,
        title: "On-Time Delivery",
        description:
            "We carefully plan our projects and work with agreed timelines while maintaining our standards of quality.",
    },
    {
        icon: Hammer,
        title: "Modern Equipment",
        description:
            "We embrace modern tools, equipment and construction techniques to improve efficiency and project outcomes.",
    },
    {
        icon: BadgeCheck,
        title: "Professional & Trusted",
        description:
            "We operate with transparency, professionalism and integrity, building relationships that last beyond the project.",
    },
    {
        icon: Users,
        title: "Customer First",
        description:
            "We listen to our clients, understand their goals and work closely with them from planning to project completion.",
    },
];

export default function WhyChooseUs() {
    return (
        <section className="relative py-24 bg-slate-950 overflow-hidden">

            {/* Background Decoration */}
            <div className="absolute inset-0 pointer-events-none">

                <div className="absolute -top-32 -right-32 w-96 h-96 bg-blue-700/20 rounded-full blur-3xl" />

                <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl" />

                <div className="absolute inset-0 opacity-[0.04]">
                    <div
                        className="w-full h-full"
                        style={{
                            backgroundImage:
                                "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
                            backgroundSize: "50px 50px",
                        }}
                    />
                </div>

            </div>

            <div className="relative max-w-7xl mx-auto px-6">

                {/* Section Header */}
                <div className="max-w-3xl mx-auto text-center mb-16">

                    <p className="text-yellow-500 font-bold uppercase tracking-[0.2em] text-sm">
                        Why Choose Us
                    </p>

                    <h2 className="text-4xl lg:text-5xl font-extrabold text-white mt-4 leading-tight">
                        Building Excellence
                        <span className="text-blue-400">
                            {" "}Through Quality
                        </span>
                    </h2>

                    <p className="text-slate-300 leading-8 mt-5">
                        We combine experience, quality workmanship, modern
                        solutions and customer-focused service to deliver
                        construction projects our clients can be proud of.
                    </p>

                </div>

                {/* Features */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

                    {features.map((feature, index) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={feature.title}
                                className="group relative bg-white/[0.06] border border-white/10 rounded-2xl p-8 backdrop-blur-sm hover:bg-white/[0.10] hover:border-blue-500/40 hover:-translate-y-2 transition-all duration-500"
                            >

                                {/* Number */}
                                <span className="absolute top-6 right-7 text-5xl font-black text-white/[0.05] group-hover:text-blue-400/10 transition">
                                    {String(index + 1).padStart(2, "0")}
                                </span>

                                {/* Icon */}
                                <div className="w-14 h-14 rounded-2xl bg-blue-600/15 border border-blue-500/20 text-blue-400 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">

                                    <Icon size={28} strokeWidth={2} />

                                </div>

                                {/* Content */}
                                <h3 className="text-xl font-bold text-white mt-7">
                                    {feature.title}
                                </h3>

                                <p className="text-slate-400 leading-7 mt-4">
                                    {feature.description}
                                </p>

                                {/* Bottom Accent */}
                                <div className="mt-6 w-10 h-1 bg-yellow-500 rounded-full group-hover:w-16 transition-all duration-300" />

                            </div>
                        );
                    })}

                </div>

                {/* Bottom CTA */}
                <div className="mt-16 bg-white/[0.06] border border-white/10 rounded-2xl p-8 lg:p-10 flex flex-col lg:flex-row items-center justify-between gap-7">

                    <div className="text-center lg:text-left">

                        <p className="text-yellow-500 font-semibold uppercase tracking-wider text-sm">
                            Ready to build?
                        </p>

                        <h3 className="text-2xl lg:text-3xl font-bold text-white mt-2">
                            Let's turn your idea into reality.
                        </h3>

                        <p className="text-slate-400 mt-2">
                            Talk to our team about your next construction
                            or plumbing project.
                        </p>

                    </div>

                    <Link
                        to="/contact"
                        className="shrink-0 inline-flex items-center gap-3 bg-yellow-500 hover:bg-yellow-400 text-gray-950 font-bold px-7 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-yellow-500/20"
                    >
                        Get In Touch
                        <ArrowRight size={19} />
                    </Link>

                </div>

            </div>
        </section>
    );
}
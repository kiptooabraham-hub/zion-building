import {
    Building2,
    Users,
    HardHat,
    Award,
    ArrowUpRight,
} from "lucide-react";

const stats = [
    {
        number: "150+",
        title: "Projects Completed",
        description: "Construction and engineering projects delivered successfully.",
        icon: Building2,
    },
    {
        number: "35+",
        title: "Professionals",
        description: "Engineers, technicians and construction specialists.",
        icon: HardHat,
    },
    {
        number: "450+",
        title: "Happy Clients",
        description: "Clients who have trusted us with their projects.",
        icon: Users,
    },
    {
        number: "20+",
        title: "Years Experience",
        description: "Years of experience delivering reliable solutions.",
        icon: Award,
    },
];

export default function Stats() {
    return (
        <section className="relative py-24 bg-blue-900 overflow-hidden">

            {/* Background decoration */}
            <div className="absolute inset-0 pointer-events-none">

                <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-blue-500/20 blur-3xl" />

                <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-yellow-500/10 blur-3xl" />

                <div className="absolute inset-0 opacity-[0.04]">
                    <div
                        className="w-full h-full"
                        style={{
                            backgroundImage:
                                "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                            backgroundSize: "55px 55px",
                        }}
                    />
                </div>

            </div>

            <div className="relative max-w-7xl mx-auto px-6">

                {/* Heading */}
                <div className="max-w-3xl mx-auto text-center mb-16">

                    <p className="text-yellow-400 font-bold uppercase tracking-[0.2em] text-sm">
                        Our Achievements
                    </p>

                    <h2 className="text-4xl lg:text-5xl font-extrabold text-white mt-4">
                        Experience That
                        <span className="text-yellow-400">
                            {" "}Delivers Results
                        </span>
                    </h2>

                    <p className="text-blue-100/80 leading-8 mt-5">
                        Our growing portfolio, experienced team and satisfied
                        clients reflect our commitment to quality and
                        professional construction services.
                    </p>

                </div>

                {/* Statistics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                    {stats.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={item.title}
                                className="group relative bg-white rounded-2xl p-7 shadow-xl hover:-translate-y-2 hover:shadow-2xl transition-all duration-500 overflow-hidden"
                            >

                                {/* Decorative number */}
                                <span className="absolute -right-3 -top-5 text-8xl font-black text-blue-900/[0.04] select-none">
                                    {index + 1}
                                </span>

                                {/* Icon */}
                                <div className="relative w-14 h-14 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center group-hover:bg-blue-700 group-hover:text-white transition-all duration-300">

                                    <Icon size={27} strokeWidth={2} />

                                </div>

                                {/* Number */}
                                <div className="relative flex items-center gap-2 mt-7">

                                    <h3 className="text-5xl font-black text-gray-900 tracking-tight">
                                        {item.number}
                                    </h3>

                                    <ArrowUpRight
                                        size={22}
                                        className="text-yellow-500 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                                    />

                                </div>

                                {/* Title */}
                                <h4 className="text-lg font-bold text-gray-900 mt-3">
                                    {item.title}
                                </h4>

                                {/* Description */}
                                <p className="text-gray-500 text-sm leading-6 mt-3">
                                    {item.description}
                                </p>

                                {/* Bottom line */}
                                <div className="mt-6 h-1 w-10 rounded-full bg-yellow-500 group-hover:w-20 transition-all duration-500" />

                            </div>
                        );
                    })}

                </div>

                {/* Trust statement */}
                <div className="mt-14 text-center">

                    <div className="inline-flex flex-wrap justify-center items-center gap-x-3 gap-y-2 text-blue-100/80 text-sm">

                        <span className="w-2 h-2 rounded-full bg-yellow-400" />

                        <span>
                            Built on experience
                        </span>

                        <span className="hidden sm:block text-blue-300">
                            •
                        </span>

                        <span>
                            Driven by quality
                        </span>

                        <span className="hidden sm:block text-blue-300">
                            •
                        </span>

                        <span>
                            Focused on our clients
                        </span>

                    </div>

                </div>

            </div>
        </section>
    );
}
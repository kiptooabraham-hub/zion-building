export default function StatCard({
    title,
    value = 0,
    color = "blue",
    icon,
    subtitle,
}) {
    const themes = {
        blue: {
            icon: "bg-blue-50 text-blue-600",
            accent: "bg-blue-600",
        },
        green: {
            icon: "bg-emerald-50 text-emerald-600",
            accent: "bg-emerald-600",
        },
        purple: {
            icon: "bg-purple-50 text-purple-600",
            accent: "bg-purple-600",
        },
        orange: {
            icon: "bg-orange-50 text-orange-600",
            accent: "bg-orange-500",
        },
        indigo: {
            icon: "bg-indigo-50 text-indigo-600",
            accent: "bg-indigo-600",
        },
        pink: {
            icon: "bg-pink-50 text-pink-600",
            accent: "bg-pink-600",
        },
        cyan: {
            icon: "bg-cyan-50 text-cyan-600",
            accent: "bg-cyan-600",
        },
        gray: {
            icon: "bg-slate-100 text-slate-600",
            accent: "bg-slate-700",
        },
    };

    const theme =
        themes[color] || themes.blue;

    return (
        <div className="group relative overflow-hidden bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-md transition-all duration-200">
            {/* Accent */}
            <div
                className={`absolute top-0 left-0 right-0 h-1 ${theme.accent}`}
            />

            <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-500 truncate">
                        {title}
                    </p>

                    <p className="text-3xl sm:text-4xl font-bold text-slate-900 mt-2 tracking-tight">
                        {value ?? 0}
                    </p>

                    {subtitle && (
                        <p className="text-xs text-slate-400 mt-2">
                            {subtitle}
                        </p>
                    )}
                </div>

                <div
                    className={`
                        shrink-0
                        w-12 h-12
                        rounded-xl
                        flex items-center justify-center
                        text-xl
                        ${theme.icon}
                        group-hover:scale-105
                        transition-transform
                    `}
                >
                    {icon}
                </div>
            </div>
        </div>
    );
}
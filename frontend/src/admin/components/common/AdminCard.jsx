export default function AdminCard({
    title,
    subtitle,
    action,
    children,
    className = "",
}) {
    return (
        <section
            className={`
                bg-white
                border border-slate-200
                rounded-2xl
                shadow-sm
                overflow-hidden
                ${className}
            `}
        >
            {(title || subtitle || action) && (
                <div className="px-5 sm:px-6 py-5 border-b border-slate-100">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <div>
                            {title && (
                                <h2 className="text-lg font-bold text-slate-900">
                                    {title}
                                </h2>
                            )}

                            {subtitle && (
                                <p className="text-sm text-slate-500 mt-1">
                                    {subtitle}
                                </p>
                            )}
                        </div>

                        {action && (
                            <div className="shrink-0">
                                {action}
                            </div>
                        )}
                    </div>
                </div>
            )}

            <div className="p-5 sm:p-6">
                {children}
            </div>
        </section>
    );
}
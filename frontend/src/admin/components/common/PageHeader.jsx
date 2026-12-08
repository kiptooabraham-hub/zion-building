export default function PageHeader({
    title,
    subtitle,
    action,
    eyebrow,
}) {
    return (
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-7">
            <div className="min-w-0">
                {eyebrow && (
                    <p className="text-xs font-bold uppercase tracking-[0.15em] text-blue-600 mb-2">
                        {eyebrow}
                    </p>
                )}

                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                    {title}
                </h1>

                {subtitle && (
                    <p className="text-sm sm:text-base text-slate-500 mt-2 max-w-2xl">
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
    );
}
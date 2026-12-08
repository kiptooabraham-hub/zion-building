import {
    FaEdit,
    FaTrash,
    FaStar,
    FaEye,
    FaEyeSlash,
    FaGripVertical,
} from "react-icons/fa";

export default function HeroSlideCard({
    slide,
    onEdit,
    onDelete,
}) {
    return (
        <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            {/* Image */}
            <div className="relative aspect-[16/8] overflow-hidden bg-slate-100">
                {slide.image_url ? (
                    <img
                        src={slide.image_url}
                        alt={slide.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center text-sm text-slate-400">
                        No image
                    </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />

                {/* Order */}
                <div className="absolute left-3 top-3 flex items-center gap-2 rounded-lg bg-slate-950/75 px-2.5 py-1.5 text-xs font-bold text-white backdrop-blur">
                    <FaGripVertical className="text-slate-300" />
                    #{slide.display_order}
                </div>

                {/* Status */}
                <div className="absolute right-3 top-3 flex gap-2">
                    {slide.featured && (
                        <span className="flex items-center gap-1.5 rounded-lg bg-amber-400 px-2.5 py-1.5 text-xs font-bold text-slate-950 shadow-sm">
                            <FaStar />
                            Featured
                        </span>
                    )}

                    <span
                        className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold shadow-sm ${
                            slide.is_active
                                ? "bg-emerald-500 text-white"
                                : "bg-slate-700 text-white"
                        }`}
                    >
                        {slide.is_active ? (
                            <FaEye />
                        ) : (
                            <FaEyeSlash />
                        )}

                        {slide.is_active
                            ? "Active"
                            : "Hidden"}
                    </span>
                </div>
            </div>

            {/* Content */}
            <div className="p-5">
                <h3 className="line-clamp-2 text-lg font-bold text-slate-900">
                    {slide.title}
                </h3>

                {slide.subtitle && (
                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-500">
                        {slide.subtitle}
                    </p>
                )}

                {/* Buttons preview */}
                <div className="mt-4 flex flex-wrap gap-2">
                    {slide.primary_button && (
                        <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">
                            {slide.primary_button}
                        </span>
                    )}

                    {slide.secondary_button && (
                        <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600">
                            {slide.secondary_button}
                        </span>
                    )}
                </div>

                {/* Actions */}
                <div className="mt-5 flex gap-2 border-t border-slate-100 pt-4">
                    <button
                        type="button"
                        onClick={() => onEdit(slide)}
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
                    >
                        <FaEdit />
                        Edit
                    </button>

                    <button
                        type="button"
                        onClick={() => onDelete(slide)}
                        className="flex items-center justify-center gap-2 rounded-xl border border-red-100 bg-red-50 px-4 py-2.5 text-sm font-bold text-red-600 transition hover:bg-red-100"
                    >
                        <FaTrash />
                        Delete
                    </button>
                </div>
            </div>
        </article>
    );
}
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function GalleryLightbox({
    images,
    currentIndex,
    open,
    onClose,
    onNext,
    onPrevious,
}) {
    if (!open || images.length === 0) return null;

    const image = images[currentIndex];

    return (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center">

            <button
                onClick={onClose}
                className="absolute top-6 right-6 text-white text-3xl hover:text-red-400"
            >
                <FaTimes />
            </button>

            <button
                onClick={onPrevious}
                className="absolute left-6 text-white text-4xl hover:text-blue-400"
            >
                <FaChevronLeft />
            </button>

            <img
                src={image.image_url}
                alt={image.title}
                className="max-w-[90%] max-h-[85vh] rounded-lg shadow-2xl"
            />

            <button
                onClick={onNext}
                className="absolute right-6 text-white text-4xl hover:text-blue-400"
            >
                <FaChevronRight />
            </button>

            <div className="absolute bottom-8 text-center text-white">

                <h3 className="text-2xl font-bold">

                    {image.title}

                </h3>

                {image.category && (

                    <p className="mt-2 text-gray-300">

                        {image.category}

                    </p>

                )}

            </div>

        </div>
    );
}
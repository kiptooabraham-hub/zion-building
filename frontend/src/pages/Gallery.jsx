import { useEffect, useState } from "react";
import { getGallery } from "../services/gallery";
import GalleryLightbox from "../components/gallery/GalleryLightbox";

export default function Gallery() {
    const [gallery, setGallery] = useState([]);
    const [loading, setLoading] = useState(true);

    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [currentImage, setCurrentImage] = useState(0);

    useEffect(() => {
        loadGallery();
    }, []);

    async function loadGallery() {
        try {
            const response = await getGallery();

            setGallery(response.data || []);
        } catch (error) {
            console.error("Failed to load gallery:", error);
        } finally {
            setLoading(false);
        }
    }

    function openLightbox(index) {
        setCurrentImage(index);
        setLightboxOpen(true);
    }

    function closeLightbox() {
        setLightboxOpen(false);
    }

    function nextImage() {
        setCurrentImage((prev) =>
            prev === gallery.length - 1 ? 0 : prev + 1
        );
    }

    function previousImage() {
        setCurrentImage((prev) =>
            prev === 0 ? gallery.length - 1 : prev - 1
        );
    }

    if (loading) {
        return (
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <h2 className="text-2xl font-semibold text-gray-700">
                        Loading Gallery...
                    </h2>
                </div>
            </section>
        );
    }

    return (
        <>
            <section className="py-24 bg-gray-50">

                <div className="max-w-7xl mx-auto px-6">

                    {/* Heading */}

                    <div className="text-center mb-16">

                        <h5 className="uppercase text-blue-600 font-semibold">
                            Our Gallery
                        </h5>

                        <h2 className="text-4xl font-bold mt-3">
                            Recent Projects
                        </h2>

                        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                            Explore some of our completed construction,
                            plumbing, renovation and engineering projects.
                        </p>

                    </div>

                    {/* Empty State */}

                    {gallery.length === 0 ? (

                        <div className="text-center py-20">

                            <h3 className="text-2xl font-semibold text-gray-600">

                                No gallery images available.

                            </h3>

                            <p className="text-gray-500 mt-3">

                                Upload images from the Admin Dashboard.

                            </p>

                        </div>

                    ) : (

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

                            {gallery.map((image, index) => (

                                <div
                                    key={image.id}
                                    onClick={() => openLightbox(index)}
                                    className="bg-white rounded-xl overflow-hidden shadow-lg cursor-pointer group hover:shadow-2xl transition duration-300"
                                >

                                    <div className="overflow-hidden">

                                        <img
                                            src={image.image_url}
                                            alt={image.title}
                                            className="w-full h-72 object-cover transition duration-500 group-hover:scale-110"
                                        />

                                    </div>

                                    <div className="p-5">

                                        <h3 className="text-lg font-semibold">

                                            {image.title}

                                        </h3>

                                        {image.category && (

                                            <span className="inline-block mt-3 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">

                                                {image.category}

                                            </span>

                                        )}

                                    </div>

                                </div>

                            ))}

                        </div>

                    )}

                </div>

            </section>

            <GalleryLightbox
                images={gallery}
                currentIndex={currentImage}
                open={lightboxOpen}
                onClose={closeLightbox}
                onNext={nextImage}
                onPrevious={previousImage}
            />
        </>
    );
}
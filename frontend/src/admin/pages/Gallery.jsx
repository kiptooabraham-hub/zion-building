import { useEffect, useMemo, useState } from "react";
import {
    FaCheckCircle,
    FaExclamationCircle,
    FaImages,
    FaPlus,
    FaSyncAlt,
    FaTrash,
} from "react-icons/fa";

import BulkGalleryUploader from "../components/gallery/BulkGalleryUploader";
import {
    bulkCreateGallery,
    deleteGallery,
    getGallery,
} from "../services/gallery";

const EMPTY_FILES = [];

export default function Gallery() {
    const [gallery, setGallery] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const [showUploadModal, setShowUploadModal] = useState(false);
    const [selectedFiles, setSelectedFiles] = useState(EMPTY_FILES);

    const [category, setCategory] = useState("");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [featured, setFeatured] = useState(false);

    const [uploading, setUploading] = useState(false);

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const [deleteTarget, setDeleteTarget] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const categories = useMemo(() => {
        const values = gallery
            .map((item) => item.category)
            .filter(Boolean);

        return [...new Set(values)].sort();
    }, [gallery]);

    async function loadGallery(showRefresh = false) {
        try {
            if (showRefresh) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }

            setError("");

            const response = await getGallery({
                per_page: 100,
            });

            setGallery(response?.data || []);
        } catch (err) {
            console.error("Failed to load gallery:", err);

            setError(
                err.response?.data?.message ||
                    "Unable to load gallery images."
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }

    useEffect(() => {
        loadGallery();
    }, []);

    function resetUploadForm() {
        setSelectedFiles([]);
        setCategory("");
        setTitle("");
        setDescription("");
        setFeatured(false);
    }

    function closeUploadModal() {
        if (uploading) return;

        resetUploadForm();
        setShowUploadModal(false);
    }

    async function handleUpload(e) {
        e.preventDefault();

        if (selectedFiles.length === 0) {
            setError("Please select at least one image.");
            return;
        }

        try {
            setUploading(true);
            setError("");
            setMessage("");

            const formData = new FormData();

            selectedFiles.forEach((item) => {
                formData.append("images[]", item.file);
            });

            if (title.trim()) {
                formData.append("title", title.trim());
            }

            if (category.trim()) {
                formData.append("category", category.trim());
            }

            if (description.trim()) {
                formData.append(
                    "description",
                    description.trim()
                );
            }

            formData.append(
                "featured",
                featured ? "1" : "0"
            );

            formData.append("is_active", "1");

            const response = await bulkCreateGallery(
                formData
            );

            setMessage(
                response?.message ||
                    `${selectedFiles.length} images uploaded successfully.`
            );

            resetUploadForm();
            setShowUploadModal(false);

            await loadGallery(true);
        } catch (err) {
            console.error("Gallery upload failed:", err);

            const validationErrors =
                err.response?.data?.errors;

            if (validationErrors) {
                const firstError = Object.values(
                    validationErrors
                )
                    .flat()
                    .find(Boolean);

                setError(
                    firstError ||
                        "Some images could not be uploaded."
                );
            } else {
                setError(
                    err.response?.data?.message ||
                        "Gallery upload failed."
                );
            }
        } finally {
            setUploading(false);
        }
    }

    async function handleDelete() {
        if (!deleteTarget) return;

        try {
            setDeleting(true);
            setError("");

            await deleteGallery(deleteTarget.id);

            setGallery((current) =>
                current.filter(
                    (item) => item.id !== deleteTarget.id
                )
            );

            setDeleteTarget(null);

            setMessage(
                "Gallery image deleted successfully."
            );
        } catch (err) {
            console.error(
                "Failed to delete gallery image:",
                err
            );

            setError(
                err.response?.data?.message ||
                    "Unable to delete the gallery image."
            );
        } finally {
            setDeleting(false);
        }
    }

    return (
        <div className="p-4 sm:p-6 lg:p-8 space-y-6">

            {/* Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

                <div>
                    <div className="flex items-center gap-3">
                        <div className="bg-blue-100 text-blue-600 p-3 rounded-xl">
                            <FaImages size={24} />
                        </div>

                        <div>
                            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                                Gallery
                            </h1>

                            <p className="text-gray-500 mt-1">
                                Manage your project photos and
                                company gallery.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex gap-3">

                    <button
                        type="button"
                        onClick={() => loadGallery(true)}
                        disabled={refreshing}
                        className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                    >
                        <FaSyncAlt
                            className={
                                refreshing
                                    ? "animate-spin"
                                    : ""
                            }
                        />

                        Refresh
                    </button>

                    <button
                        type="button"
                        onClick={() => {
                            setError("");
                            setMessage("");
                            setShowUploadModal(true);
                        }}
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
                    >
                        <FaPlus />

                        Upload Images
                    </button>

                </div>
            </div>

            {/* Feedback */}
            {message && (
                <div className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-green-800">
                    <FaCheckCircle className="mt-1 shrink-0" />

                    <p>{message}</p>
                </div>
            )}

            {error && (
                <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-800">
                    <FaExclamationCircle className="mt-1 shrink-0" />

                    <p>{error}</p>
                </div>
            )}

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

                <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
                    <p className="text-sm text-gray-500">
                        Total Images
                    </p>

                    <p className="text-3xl font-bold text-gray-900 mt-2">
                        {gallery.length}
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
                    <p className="text-sm text-gray-500">
                        Categories
                    </p>

                    <p className="text-3xl font-bold text-gray-900 mt-2">
                        {categories.length}
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
                    <p className="text-sm text-gray-500">
                        Featured
                    </p>

                    <p className="text-3xl font-bold text-gray-900 mt-2">
                        {
                            gallery.filter(
                                (item) => item.featured
                            ).length
                        }
                    </p>
                </div>

            </div>

            {/* Gallery */}
            {loading ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
                    {Array.from({ length: 10 }).map(
                        (_, index) => (
                            <div
                                key={index}
                                className="h-56 rounded-2xl bg-gray-200 animate-pulse"
                            />
                        )
                    )}
                </div>
            ) : gallery.length === 0 ? (
                <div className="bg-white border border-dashed border-gray-300 rounded-2xl p-12 text-center">

                    <div className="mx-auto w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                        <FaImages size={28} />
                    </div>

                    <h2 className="text-xl font-semibold text-gray-800 mt-5">
                        Your gallery is empty
                    </h2>

                    <p className="text-gray-500 mt-2">
                        Upload your first collection of
                        project images to get started.
                    </p>

                    <button
                        type="button"
                        onClick={() =>
                            setShowUploadModal(true)
                        }
                        className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700"
                    >
                        <FaPlus />

                        Upload Images
                    </button>

                </div>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">

                    {gallery.map((item) => (
                        <div
                            key={item.id}
                            className="group bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg transition"
                        >
                            <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">

                                <img
                                    src={item.image_url}
                                    alt={
                                        item.title ||
                                        "Gallery image"
                                    }
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-contain group-hover:scale-105 transition duration-300"
                                />

                                {item.featured && (
                                    <span className="absolute top-3 left-3 bg-yellow-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                                        Featured
                                    </span>
                                )}

                                <button
                                    type="button"
                                    onClick={() =>
                                        setDeleteTarget(item)
                                    }
                                    className="absolute top-3 right-3 bg-red-600 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 hover:bg-red-700 transition shadow-lg"
                                    title="Delete image"
                                >
                                    <FaTrash size={12} />
                                </button>

                            </div>

                            <div className="p-4">

                                <h3 className="font-semibold text-gray-900 truncate">
                                    {item.title ||
                                        "Untitled image"}
                                </h3>

                                {item.category && (
                                    <p className="text-sm text-blue-600 mt-1 truncate">
                                        {item.category}
                                    </p>
                                )}

                                <div className="mt-3 flex items-center justify-between">

                                    <span
                                        className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                                            item.is_active
                                                ? "bg-green-100 text-green-700"
                                                : "bg-gray-100 text-gray-600"
                                        }`}
                                    >
                                        {item.is_active
                                            ? "Active"
                                            : "Inactive"}
                                    </span>

                                    <span className="text-xs text-gray-400">
                                        #{item.id}
                                    </span>

                                </div>

                            </div>
                        </div>
                    ))}

                </div>
            )}

            {/* Upload Modal */}
            {showUploadModal && (
                <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">

                    <div className="w-full max-w-5xl max-h-[95vh] overflow-y-auto bg-white rounded-3xl shadow-2xl">

                        <div className="sticky top-0 z-10 bg-white border-b border-gray-200 px-6 py-5 flex items-center justify-between">

                            <div>
                                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                                    Upload Gallery Images
                                </h2>

                                <p className="text-sm text-gray-500 mt-1">
                                    Add multiple project photos at
                                    once.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={closeUploadModal}
                                disabled={uploading}
                                className="text-gray-500 hover:text-gray-800 text-2xl disabled:opacity-50"
                                aria-label="Close"
                            >
                                ×
                            </button>

                        </div>

                        <form
                            onSubmit={handleUpload}
                            className="p-6 space-y-6"
                        >

                            <BulkGalleryUploader
                                files={selectedFiles}
                                onChange={setSelectedFiles}
                                disabled={uploading}
                            />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Title
                                    </label>

                                    <input
                                        type="text"
                                        value={title}
                                        onChange={(e) =>
                                            setTitle(
                                                e.target.value
                                            )
                                        }
                                        disabled={uploading}
                                        placeholder="e.g. Completed Building Project"
                                        className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none disabled:bg-gray-100"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Category
                                    </label>

                                    <input
                                        type="text"
                                        value={category}
                                        onChange={(e) =>
                                            setCategory(
                                                e.target.value
                                            )
                                        }
                                        disabled={uploading}
                                        placeholder="e.g. Construction"
                                        className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none disabled:bg-gray-100"
                                    />
                                </div>

                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Description
                                </label>

                                <textarea
                                    value={description}
                                    onChange={(e) =>
                                        setDescription(
                                            e.target.value
                                        )
                                    }
                                    disabled={uploading}
                                    rows={3}
                                    placeholder="Optional description for these images..."
                                    className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none disabled:bg-gray-100"
                                />
                            </div>

                            <label className="flex items-center gap-3 cursor-pointer">

                                <input
                                    type="checkbox"
                                    checked={featured}
                                    onChange={(e) =>
                                        setFeatured(
                                            e.target.checked
                                        )
                                    }
                                    disabled={uploading}
                                    className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                />

                                <span className="text-sm font-medium text-gray-700">
                                    Mark these images as featured
                                </span>

                            </label>

                            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-4 border-t border-gray-200">

                                <button
                                    type="button"
                                    onClick={closeUploadModal}
                                    disabled={uploading}
                                    className="px-5 py-3 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={
                                        uploading ||
                                        selectedFiles.length === 0
                                    }
                                    className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {uploading
                                        ? "Uploading..."
                                        : `Upload ${
                                              selectedFiles.length
                                          } Image${
                                              selectedFiles.length ===
                                              1
                                                  ? ""
                                                  : "s"
                                          }`}
                                </button>

                            </div>

                        </form>

                    </div>
                </div>
            )}

            {/* Delete Confirmation */}
            {deleteTarget && (
                <div className="fixed inset-0 z-[60] bg-black/50 flex items-center justify-center p-4">

                    <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-6">

                        <div className="flex items-start gap-4">

                            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                                <FaTrash />
                            </div>

                            <div>
                                <h2 className="text-lg font-bold text-gray-900">
                                    Delete gallery image?
                                </h2>

                                <p className="text-sm text-gray-500 mt-2">
                                    This image will be permanently
                                    removed from the gallery.
                                </p>
                            </div>

                        </div>

                        <div className="flex justify-end gap-3 mt-6">

                            <button
                                type="button"
                                onClick={() =>
                                    setDeleteTarget(null)
                                }
                                disabled={deleting}
                                className="px-4 py-2.5 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                onClick={handleDelete}
                                disabled={deleting}
                                className="px-4 py-2.5 rounded-xl bg-red-600 text-white font-semibold hover:bg-red-700 disabled:opacity-50"
                            >
                                {deleting
                                    ? "Deleting..."
                                    : "Delete Image"}
                            </button>

                        </div>

                    </div>
                </div>
            )}

        </div>
    );
}
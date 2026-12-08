import { useEffect, useRef, useState } from "react";
import {
    FaCloudUploadAlt,
    FaTimes,
    FaImages,
} from "react-icons/fa";

const MAX_FILES = 50;
const MAX_SIZE = 10 * 1024 * 1024;

export default function BulkGalleryUploader({
    files = [],
    onChange,
    disabled = false,
}) {
    const inputRef = useRef(null);
    const [dragActive, setDragActive] = useState(false);
    const [errors, setErrors] = useState([]);

    useEffect(() => {
        return () => {
            files.forEach((file) => {
                if (file.preview) {
                    URL.revokeObjectURL(file.preview);
                }
            });
        };
    }, [files]);

    function validateFiles(selectedFiles) {
        const valid = [];
        const validationErrors = [];

        for (const file of selectedFiles) {
            if (!file.type.startsWith("image/")) {
                validationErrors.push(
                    `${file.name}: Only image files are allowed.`
                );
                continue;
            }

            if (file.size > MAX_SIZE) {
                validationErrors.push(
                    `${file.name}: Maximum file size is 10MB.`
                );
                continue;
            }

            valid.push({
                file,
                preview: URL.createObjectURL(file),
                id: `${file.name}-${file.size}-${file.lastModified}-${Math.random()}`,
            });
        }

        return {
            valid,
            validationErrors,
        };
    }

    function addFiles(fileList) {
        if (disabled) return;

        const selectedFiles = Array.from(fileList || []);

        if (selectedFiles.length === 0) {
            return;
        }

        const remainingSlots = MAX_FILES - files.length;

        if (remainingSlots <= 0) {
            setErrors([
                `You can upload a maximum of ${MAX_FILES} images at once.`,
            ]);
            return;
        }

        const filesToProcess = selectedFiles.slice(
            0,
            remainingSlots
        );

        const { valid, validationErrors } =
            validateFiles(filesToProcess);

        if (selectedFiles.length > remainingSlots) {
            validationErrors.push(
                `Only ${remainingSlots} more image${
                    remainingSlots === 1 ? "" : "s"
                } can be added.`
            );
        }

        setErrors(validationErrors);

        if (valid.length > 0) {
            onChange([...files, ...valid]);
        }
    }

    function handleInputChange(e) {
        addFiles(e.target.files);
        e.target.value = "";
    }

    function handleDragOver(e) {
        e.preventDefault();

        if (!disabled) {
            setDragActive(true);
        }
    }

    function handleDragLeave(e) {
        e.preventDefault();
        setDragActive(false);
    }

    function handleDrop(e) {
        e.preventDefault();
        setDragActive(false);

        if (disabled) return;

        addFiles(e.dataTransfer.files);
    }

    function removeFile(id) {
        if (disabled) return;

        const target = files.find(
            (item) => item.id === id
        );

        if (target?.preview) {
            URL.revokeObjectURL(target.preview);
        }

        onChange(
            files.filter((item) => item.id !== id)
        );
    }

    function clearFiles() {
        if (disabled) return;

        files.forEach((item) => {
            if (item.preview) {
                URL.revokeObjectURL(item.preview);
            }
        });

        onChange([]);
        setErrors([]);
    }

    return (
        <div className="space-y-5">

            <div
                onDragOver={handleDragOver}
                onDragEnter={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`
                    border-2 border-dashed rounded-2xl
                    p-8 text-center transition
                    ${
                        dragActive
                            ? "border-blue-500 bg-blue-50"
                            : "border-gray-300 bg-gray-50 hover:border-blue-400"
                    }
                    ${
                        disabled
                            ? "opacity-60 cursor-not-allowed"
                            : "cursor-pointer"
                    }
                `}
                onClick={() => {
                    if (!disabled) {
                        inputRef.current?.click();
                    }
                }}
            >
                <div className="flex flex-col items-center">

                    <div className="bg-blue-100 text-blue-600 p-5 rounded-full mb-4">
                        <FaCloudUploadAlt size={35} />
                    </div>

                    <h3 className="text-lg font-semibold text-gray-800">
                        Drag & drop your images here
                    </h3>

                    <p className="text-gray-500 mt-2">
                        or click to browse from your computer
                    </p>

                    <p className="text-xs text-gray-400 mt-3">
                        JPG, JPEG, PNG or WEBP · Maximum 10MB each · Up to 50 images
                    </p>

                    <input
                        ref={inputRef}
                        type="file"
                        accept="image/jpeg,image/jpg,image/png,image/webp"
                        multiple
                        hidden
                        disabled={disabled}
                        onChange={handleInputChange}
                    />
                </div>
            </div>

            {errors.length > 0 && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                    <p className="font-semibold text-red-700 mb-2">
                        Some files could not be added:
                    </p>

                    <ul className="text-sm text-red-600 space-y-1">
                        {errors.map((error, index) => (
                            <li key={index}>
                                {error}
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {files.length > 0 && (
                <>
                    <div className="flex items-center justify-between">

                        <div className="flex items-center gap-2">
                            <FaImages className="text-blue-600" />

                            <span className="font-semibold text-gray-800">
                                {files.length} image
                                {files.length === 1 ? "" : "s"} selected
                            </span>
                        </div>

                        <button
                            type="button"
                            onClick={clearFiles}
                            disabled={disabled}
                            className="text-sm text-red-600 hover:text-red-800 disabled:opacity-50"
                        >
                            Remove all
                        </button>

                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 max-h-[420px] overflow-y-auto pr-1">

                        {files.map((item) => (
                            <div
                                key={item.id}
                                className="relative group rounded-xl overflow-hidden bg-gray-100 border border-gray-200"
                            >
                                <img
                                    src={item.preview}
                                    alt={item.file.name}
                                    className="w-full h-32 object-contain"
                                />

                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        removeFile(item.id);
                                    }}
                                    disabled={disabled}
                                    className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white rounded-full p-2 shadow-lg disabled:opacity-50"
                                    title="Remove image"
                                >
                                    <FaTimes size={12} />
                                </button>

                                <div className="absolute bottom-0 inset-x-0 bg-black/60 px-2 py-1">
                                    <p className="text-white text-xs truncate">
                                        {item.file.name}
                                    </p>
                                </div>
                            </div>
                        ))}

                    </div>
                </>
            )}
        </div>
    );
}
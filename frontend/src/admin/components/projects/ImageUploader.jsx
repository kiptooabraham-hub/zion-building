import { useEffect, useState } from "react";
import { FaCloudUploadAlt, FaTrash } from "react-icons/fa";

export default function ImageUploader({

    value,

    onChange,

    existingImage = null,

}) {

    const [preview, setPreview] = useState(null);

    useEffect(() => {

        if (value instanceof File) {

            const url = URL.createObjectURL(value);

            setPreview(url);

            return () => URL.revokeObjectURL(url);

        }

        if (existingImage) {

            setPreview(existingImage);

        }

    }, [value, existingImage]);

    function handleFile(e) {

        const file = e.target.files[0];

        if (!file) return;

        onChange(file);

    }

    function removeImage() {

        setPreview(null);

        onChange(null);

    }

    return (

        <div className="space-y-4">

            {preview ? (

                <div className="relative">

                    <img

                        src={preview}

                        alt="Preview"

                        className="w-full h-64 object-cover rounded-lg border"

                    />

                    <button

                        type="button"

                        onClick={removeImage}

                        className="absolute top-3 right-3 bg-red-600 text-white rounded-full p-3"

                    >

                        <FaTrash />

                    </button>

                </div>

            ) : (

                <label className="border-2 border-dashed rounded-xl h-64 flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 transition">

                    <FaCloudUploadAlt
                        className="text-5xl text-blue-600 mb-4"
                    />

                    <p className="font-semibold">

                        Click to Upload

                    </p>

                    <p className="text-gray-500 text-sm">

                        JPG, PNG or WEBP

                    </p>

                    <input

                        type="file"

                        accept="image/*"

                        hidden

                        onChange={handleFile}

                    />

                </label>

            )}

        </div>

    );

}
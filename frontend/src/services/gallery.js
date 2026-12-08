import api from "./api";

/**
 * Get all gallery images
 */
export async function getGallery(params = {}) {
    const response = await api.get("/gallery", {
        params,
    });

    return response.data;
}

/**
 * Get one gallery image
 */
export async function getGalleryItem(id) {
    const response = await api.get(`/gallery/${id}`);

    return response.data;
}

/**
 * Create gallery image
 */
export async function createGallery(formData) {
    const response = await api.post("/gallery", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

    return response.data;
}

/**
 * Update gallery image
 *
 * Laravel handles multipart PUT/PATCH requests poorly in some setups,
 * so we send POST with _method=PUT.
 */
export async function updateGallery(id, formData) {
    formData.append("_method", "PUT");

    const response = await api.post(
        `/gallery/${id}`,
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return response.data;
}

/**
 * Delete gallery image
 */
export async function deleteGallery(id) {
    const response = await api.delete(`/gallery/${id}`);

    return response.data;
}
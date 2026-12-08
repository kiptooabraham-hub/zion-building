import api from "../../services/api";

/**
 * Get gallery images.
 */
export async function getGallery(params = {}) {
    const response = await api.get("/gallery", {
        params,
    });

    return response.data;
}

/**
 * Create a single gallery image.
 */
export async function createGallery(formData) {
    const response = await api.post("/gallery", formData);

    return response.data;
}

/**
 * Upload multiple gallery images.
 */
export async function bulkCreateGallery(formData) {
    const response = await api.post("/gallery/bulk", formData);

    return response.data;
}

/**
 * Update an existing gallery image.
 */
export async function updateGallery(id, data) {
    const response = await api.post(
        `/gallery/${id}?_method=PUT`,
        data
    );

    return response.data;
}

/**
 * Delete a gallery image.
 */
export async function deleteGallery(id) {
    const response = await api.delete(`/gallery/${id}`);

    return response.data;
}
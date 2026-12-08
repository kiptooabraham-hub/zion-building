import api from "./api";

/**
 * Get all active testimonials.
 */
export async function getTestimonials(params = {}) {
    const response = await api.get("/testimonials", {
        params,
    });

    return response.data;
}

/**
 * Get featured testimonials for homepage.
 */
export async function getFeaturedTestimonials() {
    const response = await api.get("/testimonials/featured");

    return response.data;
}

/**
 * Get one testimonial.
 */
export async function getTestimonial(id) {
    const response = await api.get(`/testimonials/${id}`);

    return response.data;
}
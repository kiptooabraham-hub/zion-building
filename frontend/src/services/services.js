import api from "./api";

/**
 * Get all public services
 */
export async function getServices(params = {}) {
    const response = await api.get("/services", {
        params,
    });

    return response.data;
}

/**
 * Get one service
 */
export async function getService(slug) {
    const response = await api.get(`/services/${slug}`);

    return response.data;
}
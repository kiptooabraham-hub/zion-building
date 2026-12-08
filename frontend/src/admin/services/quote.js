import api from "../../services/api";

/**
 * Get quote requests.
 *
 * Laravel QuoteResource::collection() returns:
 * {
 *   data: [...]
 * }
 *
 * This service normalizes that response and returns the array.
 */
export async function getQuotes(params = {}) {
    const response = await api.get("/quotes", {
        params,
    });

    return {
        data: Array.isArray(response.data?.data)
            ? response.data.data
            : [],
        meta: response.data?.meta || null,
        links: response.data?.links || null,
    };
}

/**
 * Get one quote request.
 */
export async function getQuote(id) {
    const response = await api.get(`/quotes/${id}`);

    return response.data?.data || null;
}

/**
 * Update quote status.
 *
 * The backend QuoteRequest validates the request, so we only
 * send the field that is actually being changed.
 */
export async function updateQuote(id, data) {
    const response = await api.put(`/quotes/${id}`, {
        status: data.status,
    });

    return response.data?.data || null;
}

/**
 * Delete quote request.
 */
export async function deleteQuote(id) {
    const response = await api.delete(`/quotes/${id}`);

    return response.data;
}
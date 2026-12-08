import api from "../../services/api";

/**
 * Get website settings.
 *
 * Laravel returns:
 *
 * {
 *     data: {
 *         company_name: "...",
 *         company_tagline: "...",
 *         logo: "...",
 *         ...
 *     }
 * }
 *
 * This function returns only the actual settings object.
 */
export async function getSettings() {
    const response = await api.get(
        "/settings"
    );

    return (
        response.data?.data ??
        response.data ??
        {}
    );
}

/**
 * Update website settings.
 *
 * The caller passes a FormData object.
 *
 * IMPORTANT:
 * We intentionally do NOT manually set:
 *
 * Content-Type: multipart/form-data
 *
 * Axios/browser will automatically generate the correct
 * multipart boundary for FormData.
 */
export async function updateSettings(formData) {
    const response = await api.post(
        "/settings",
        formData
    );

    return (
        response.data?.data ??
        response.data ??
        {}
    );
}
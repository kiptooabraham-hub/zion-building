import api from "../../services/api";

/**
 * Get complete admin dashboard data.
 */
export async function getDashboard() {
    const response = await api.get("/dashboard");

    return response.data ?? {
        success: false,
        data: {
            stats: {},
            latest_projects: [],
            latest_quotes: [],
            latest_contacts: [],
            latest_posts: [],
        },
    };
}
import api from "./api";

export async function sendContact(data) {
    try {
        const response = await api.post("/contacts", data);

        return response.data;
    } catch (error) {
        console.error("CONTACT API ERROR:", error);

        if (error.response) {
            console.error("Status:", error.response.status);
            console.error("Response:", error.response.data);
        } else if (error.request) {
            console.error("No response received:", error.request);
        } else {
            console.error("Request error:", error.message);
        }

        throw error;
    }
}

export async function getContacts(params = {}) {
    const response = await api.get("/contacts", {
        params,
    });

    return response.data;
}
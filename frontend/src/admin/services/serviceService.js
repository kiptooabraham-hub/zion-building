import api from "../../services/api";

export async function getServices(search = "", includeInactive = true) {
    const response = await api.get("/services", {
        params: {
            search,
            ...(includeInactive ? { include_inactive: 1 } : {}),
        },
    });

    return response.data;
}

export async function createService(data) {
    const response = await api.post("/services", data);

    return response.data;
}

export async function updateService(id, data) {
    const response = await api.post(`/services/${id}?_method=PUT`, data);

    return response.data;
}

export async function deleteService(id) {
    const response = await api.delete(`/services/${id}`);

    return response.data;
}
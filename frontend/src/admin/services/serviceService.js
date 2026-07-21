import api from "../../services/api";

export async function getServices(search = "") {

    const response = await api.get("/services", {
        params: { search },
    });

    return response.data;
}

export async function createService(data) {

    const response = await api.post(
        "/services",
        data
    );

    return response.data;
}

export async function updateService(id, data) {

    const response = await api.put(
        `/services/${id}`,
        data
    );

    return response.data;
}

export async function deleteService(id) {

    const response = await api.delete(
        `/services/${id}`
    );

    return response.data;
}
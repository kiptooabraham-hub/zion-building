import api from "./api";

export async function getUsers(search = "") {
    const response = await api.get("/users", {
        params: {
            search: String(search).trim(),
        },
    });

    return response.data?.data ?? {};
}

export async function getUser(id) {
    const response = await api.get(`/users/${id}`);
    return response.data?.data ?? null;
}

export async function createUser(data) {
    const response = await api.post("/users", data);
    return response.data?.data ?? null;
}

export async function updateUser(id, data) {
    const response = await api.put(`/users/${id}`, data);
    return response.data?.data ?? null;
}

export async function deleteUser(id) {
    const response = await api.delete(`/users/${id}`);
    return response.data;
}
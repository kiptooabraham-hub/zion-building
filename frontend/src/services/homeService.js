import api from "./api";

export async function getFeaturedServices() {
    const response = await api.get("/services");
    return response.data.data;
}

export async function getFeaturedProjects() {
    const response = await api.get("/projects");
    return response.data.data;
}
import api from "./api";

/**
 * Get all projects
 */
export async function getProjects(params = {}) {
    const response = await api.get("/projects", {
        params,
    });

    return response.data;
}

/**
 * Get one project
 */
export async function getProject(id) {
    const response = await api.get(`/projects/${id}`);

    return response.data;
}
import api from "../../services/api";

/**
 * Get projects
 */
export async function getProjects(params = {}) {
    const response = await api.get("/projects", {
        params,
    });

    return response.data?.data || [];
}

/**
 * Get project categories
 */
export async function getProjectCategories() {
    const response = await api.get("/project-categories");

    return response.data?.data || [];
}

/**
 * Create project
 */
export async function createProject(formData) {
    const response = await api.post("/projects", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

    return response.data?.data;
}

/**
 * Update project
 */
export async function updateProject(id, formData) {
    formData.append("_method", "PUT");

    const response = await api.post(
        `/projects/${id}`,
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return response.data?.data;
}

/**
 * Delete project
 */
export async function deleteProject(id) {
    const response = await api.delete(`/projects/${id}`);

    return response.data;
}
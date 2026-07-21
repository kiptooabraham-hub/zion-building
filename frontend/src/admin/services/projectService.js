import api from "../../services/api";

export async function getProjects(search = "") {

    const response = await api.get("/projects", {
        params: { search }
    });

    return response.data;

}

export async function createProject(data) {

    const formData = new FormData();

    Object.keys(data).forEach((key) => {

        if (data[key] !== null && data[key] !== "") {
            formData.append(key, data[key]);
        }

    });

    const response = await api.post(
        "/projects",
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return response.data;

}

export async function updateProject(id, data) {

    const formData = new FormData();

    Object.keys(data).forEach((key) => {

        if (data[key] !== null && data[key] !== "") {
            formData.append(key, data[key]);
        }

    });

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

    return response.data;

}

export async function deleteProject(id) {

    const response = await api.delete(`/projects/${id}`);

    return response.data;

}
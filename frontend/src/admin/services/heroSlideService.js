import api from "../../services/api";

export async function getHeroSlides(params = {}) {
    const response = await api.get("/admin/hero-slides", {
        params,
    });

    return response.data;
}

export async function createHeroSlide(formData) {
    const response = await api.post(
        "/admin/hero-slides",
        formData
    );

    return response.data;
}

export async function updateHeroSlide(id, formData) {
    const response = await api.post(
        `/admin/hero-slides/${id}?_method=PUT`,
        formData
    );

    return response.data;
}

export async function deleteHeroSlide(id) {
    const response = await api.delete(
        `/admin/hero-slides/${id}`
    );

    return response.data;
}
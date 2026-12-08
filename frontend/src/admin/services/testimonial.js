import api from "../../services/api";

/*
|--------------------------------------------------------------------------
| Get Testimonials
|--------------------------------------------------------------------------
*/

export async function getTestimonials(params = {}) {
    const response = await api.get("/testimonials", {
        params,
    });

    return Array.isArray(response.data?.data)
        ? response.data.data
        : [];
}

/*
|--------------------------------------------------------------------------
| Get One Testimonial
|--------------------------------------------------------------------------
*/

export async function getTestimonial(id) {
    const response = await api.get(
        `/testimonials/${id}`
    );

    return response.data?.data ?? null;
}

/*
|--------------------------------------------------------------------------
| Create Testimonial
|--------------------------------------------------------------------------
*/

export async function createTestimonial(data) {
    const response = await api.post(
        "/testimonials",
        data,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return response.data?.data ?? null;
}

/*
|--------------------------------------------------------------------------
| Update Testimonial
|--------------------------------------------------------------------------
*/

export async function updateTestimonial(id, data) {
    data.append("_method", "PUT");

    const response = await api.post(
        `/testimonials/${id}`,
        data,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return response.data?.data ?? null;
}

/*
|--------------------------------------------------------------------------
| Delete Testimonial
|--------------------------------------------------------------------------
*/

export async function deleteTestimonial(id) {
    const response = await api.delete(
        `/testimonials/${id}`
    );

    return response.data;
}
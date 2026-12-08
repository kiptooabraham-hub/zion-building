import api from "../../services/api";

/**
 * Get all admin blog posts
 * GET /api/blog
 */
export async function getBlogs(params = {}) {
    try {
        const response = await api.get("/blog", {
            params,
        });

        return response.data;
    } catch (error) {
        console.error("========== GET BLOGS ERROR ==========");
        console.error("Status:", error.response?.status);
        console.error("Response:", error.response?.data);
        console.error("Message:", error.message);
        console.error("======================================");

        throw error;
    }
}


/**
 * Create a new blog post
 * POST /api/blog
 */
export async function createBlog(data) {
    try {
        const response = await api.post(
            "/blog",
            data,
            {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            }
        );

        return response.data;
    } catch (error) {
        console.error("========== CREATE BLOG ERROR ==========");
        console.error("Status:", error.response?.status);
        console.error("Response:", error.response?.data);
        console.error(
            "Validation errors:",
            error.response?.data?.errors
        );
        console.error("Message:", error.message);
        console.error("========================================");

        throw error;
    }
}


/**
 * Update an existing blog post
 * POST /api/blog/{id}?_method=PUT
 */
export async function updateBlog(id, data) {
    try {
        const response = await api.post(
            `/blog/${id}?_method=PUT`,
            data,
            {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            }
        );

        return response.data;
    } catch (error) {
        console.error("========== UPDATE BLOG ERROR ==========");
        console.error("Blog ID:", id);
        console.error("Status:", error.response?.status);
        console.error("Response:", error.response?.data);
        console.error(
            "Validation errors:",
            error.response?.data?.errors
        );
        console.error("Message:", error.message);
        console.error("========================================");

        throw error;
    }
}


/**
 * Delete a blog post
 * DELETE /api/blog/{id}
 */
export async function deleteBlog(id) {
    try {
        const response = await api.delete(
            `/blog/${id}`
        );

        return response.data;
    } catch (error) {
        console.error("========== DELETE BLOG ERROR ==========");
        console.error("Blog ID:", id);
        console.error("Status:", error.response?.status);
        console.error("Response:", error.response?.data);
        console.error("Message:", error.message);
        console.error("========================================");

        throw error;
    }
}


/**
 * Get blog categories
 * GET /api/blog-categories
 */
export async function getCategories() {
    try {
        const response = await api.get(
            "/blog-categories"
        );

        return response.data;
    } catch (error) {
        console.error("======= GET CATEGORIES ERROR =======");
        console.error("Status:", error.response?.status);
        console.error("Response:", error.response?.data);
        console.error("Message:", error.message);
        console.error("====================================");

        throw error;
    }
}
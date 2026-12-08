import api from "./api";

/**
 * Get published blogs for the public website.
 */
export async function getPublicBlogs(params = {}) {
    const response = await api.get("/public/blogs", {
        params,
    });

    return response.data;
}

/**
 * Get one published blog.
 */
export async function getPublicBlog(slug) {
    const response = await api.get(
        `/public/blogs/${slug}`
    );

    return response.data;
}

/**
 * Get blog categories.
 */
export async function getBlogCategories() {
    const response = await api.get("/blog-categories");

    return response.data;
}
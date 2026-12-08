import api from "../../services/api";

/*
|--------------------------------------------------------------------------
| Get Users
|--------------------------------------------------------------------------
*/

export async function getUsers(params = {}) {
    const response = await api.get("/users", {
        params,
    });

    return response.data?.data ?? {};
}

/*
|--------------------------------------------------------------------------
| Get One User
|--------------------------------------------------------------------------
*/

export async function getUser(id) {
    const response = await api.get(
        `/users/${id}`
    );

    return response.data?.data ?? null;
}

/*
|--------------------------------------------------------------------------
| Update User
|--------------------------------------------------------------------------
*/

export async function updateUser(id, data) {
    const response = await api.put(
        `/users/${id}`,
        data
    );

    return response.data?.data ?? null;
}

/*
|--------------------------------------------------------------------------
| Delete User
|--------------------------------------------------------------------------
*/

export async function deleteUser(id) {
    const response = await api.delete(
        `/users/${id}`
    );

    return response.data;
}
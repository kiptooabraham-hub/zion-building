import api from "../../services/api";

/*
|--------------------------------------------------------------------------
| Get All Contacts
|--------------------------------------------------------------------------
*/

export async function getContacts(params = {}) {

    const response = await api.get("/contacts", {
        params,
    });

    return response.data;
}

/*
|--------------------------------------------------------------------------
| Get One Contact
|--------------------------------------------------------------------------
*/

export async function getContact(id) {

    const response = await api.get(`/contacts/${id}`);

    return response.data;
}

/*
|--------------------------------------------------------------------------
| Toggle Read / Unread
|--------------------------------------------------------------------------
*/

export async function updateContact(id) {

    const response = await api.put(`/contacts/${id}`);

    return response.data;
}

/*
|--------------------------------------------------------------------------
| Delete Contact
|--------------------------------------------------------------------------
*/

export async function deleteContact(id) {

    const response = await api.delete(`/contacts/${id}`);

    return response.data;
}
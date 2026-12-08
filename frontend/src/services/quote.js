import api from "./api";

/*
|--------------------------------------------------------------------------
| Submit Quote Request
|--------------------------------------------------------------------------
*/

export async function submitQuote(data) {
    const response = await api.post("/quotes", data);

    return response.data;
}

/*
|--------------------------------------------------------------------------
| Get Quotes (Admin)
|--------------------------------------------------------------------------
*/

export async function getQuotes(params = {}) {
    const response = await api.get("/quotes", {
        params,
    });

    return response.data;
}
import apiClient from "./apiClient";

export const getGroceries = async () => {
    const res = await apiClient.get("/fridge/items");
    return res.data;
};

export const addGrocery = async (item) => {
    const res = await apiClient.post("/fridge/items", item);
    return res.data;
};

export const deleteGrocery = async (id) => {
    const res = await apiClient.delete(`/fridge/items/${id}`);
    return res.data;
};

export const getSuggestions = async () => {
    const res = await apiClient.get("/fridge/suggestions");
    return res.data;
};
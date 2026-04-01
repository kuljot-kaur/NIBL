import apiClient from "./apiClient";

export const getListings = async () => {
    const res = await apiClient.get("/community");
    return res.data;
};

export const addListing = async (data) => {
    const res = await apiClient.post("/community", data);
    return res.data;
};

export const claimItem = async (id) => {
    const res = await apiClient.post(`/community/claim/${id}`);
    return res.data;
};
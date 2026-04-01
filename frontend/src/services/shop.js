import apiClient from "./apiClient";

export const getDeals = async () => {
    const res = await apiClient.get("/shop/expiring");
    return res.data;
};
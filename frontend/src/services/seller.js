import apiClient from "./apiClient";

export const getWasteData = async () => {
    const res = await apiClient.get("/seller/waste");
    return res.data;
};
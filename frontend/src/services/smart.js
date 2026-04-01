import apiClient from "./apiClient";

export const getRecipes = async () => {
    const res = await apiClient.get("/smart/recipes");
    return res.data;
};

export const getAlerts = async () => {
    const res = await apiClient.get("/smart/alerts");
    return res.data;
};

export const getAutoBasket = async () => {
    const res = await apiClient.get("/smart/auto-basket");
    return res.data;
};

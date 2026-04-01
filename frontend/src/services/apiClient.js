import axios from "axios";
import API from "../api";
import { getToken } from "./auth";

const apiClient = axios.create({
    baseURL: API,
});

apiClient.interceptors.request.use((config) => {
    const token = getToken();

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export default apiClient;
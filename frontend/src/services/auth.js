import axios from "axios";
import API from "../api";

export const register = async (email, password, name) => {
    const res = await axios.post(`${API}/auth/register`, {
        email,
        password,
        name,
        household_size: 1,
    });
    return res.data;
};

export const login = async (email, password) => {
    const res = await axios.post(`${API}/auth/login`, {
        email,
        password,
    });

    const token = res.data.access_token;
    const userId = res.data.user_id;

    localStorage.setItem("token", token);
    localStorage.setItem("user_id", userId);

    return { token, userId };
};

export const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user_id");
};

export const getToken = () => {
    return localStorage.getItem("token");
};

export const getUserId = () => {
    return localStorage.getItem("user_id");
};

export const isLoggedIn = () => {
    return !!localStorage.getItem("token");
};
import axios from "axios";

const API_URL = "http://localhost:5043/api/auth";

export const loginUser = (loginData) => {
    return axios.post(`${API_URL}/login`, loginData);
};

export const registerUser = (userData) => {
    return axios.post(`${API_URL}/register`, userData);
};
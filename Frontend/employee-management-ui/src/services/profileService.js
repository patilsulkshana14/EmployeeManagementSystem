
import axios from "axios";

const API_URL = "http://localhost:5043/api/employee";

export const getEmployeeProfile = (id) => {
    return axios.get(`${API_URL}/profile/${id}`);
};

export const updateEmployeeProfile = (id, profileData) => {
    return axios.put(`${API_URL}/profile/${id}`, profileData);
};

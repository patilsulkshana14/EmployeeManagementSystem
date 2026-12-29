import axios from "axios";

const API_URL = "http://localhost:5043/api/department";

// Get all departments
export const getDepartments = () => {
    return axios.get(API_URL);
};

// Add department
export const addDepartment = (department) => {
    return axios.post(API_URL, department);
};

export const updateDepartment = (id, department) => {
    return axios.put(`${API_URL}/${id}`, department);
};

export const deleteDepartment = (id) => {
    return axios.delete(`${API_URL}/${id}`);
};
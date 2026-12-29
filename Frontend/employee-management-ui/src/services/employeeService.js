import axios from "axios";

const API_URL = "http://localhost:5043/api/employee";

export const getEmployees = () => {
    return axios.get(API_URL);
};

export const addEmployee = (employee) => {
    return axios.post(API_URL, employee);
};

export const updateEmployee = (id, employee) => {
    return axios.put(`${API_URL}/${id}`, employee);
};

export const deleteEmployee = (id) => {
    return axios.delete(`${API_URL}/${id}`);
};

export const assignManager = (employeeId, managerId) => {
    return axios.put(`${API_URL}/${employeeId}/assign-manager`, {
        managerId: managerId
    });
};

export const getManagerTeam = (managerId) => {
    return axios.get(`${API_URL}/manager/${managerId}/team`);
};
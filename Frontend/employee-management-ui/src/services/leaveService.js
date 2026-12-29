import axios from "axios";

const API_URL = "http://localhost:5043/api/leave";

export const applyLeave = (leaveData) => {
    return axios.post(API_URL, leaveData);
};

export const getEmployeeLeaves = (employeeId) => {
    return axios.get(`${API_URL}/employee/${employeeId}`);
};

// Get all leave applications
export const getAllLeaves = () => {
    return axios.get(API_URL);
};

// Approve or reject leave
export const updateLeaveStatus = (id, status) => {
    return axios.put(`${API_URL}/${id}/status`, { status });
};

export const getManagerLeaves = (managerId) => {
    return axios.get(`${API_URL}/manager/${managerId}`);
};
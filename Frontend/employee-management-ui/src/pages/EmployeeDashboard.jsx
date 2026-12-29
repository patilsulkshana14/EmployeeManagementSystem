import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getEmployeeLeaves } from "../services/leaveService";
import { logout } from "../utils/logout";

function EmployeeDashboard() {
    const navigate = useNavigate();
    const employeeName = sessionStorage.getItem("name");
    const employeeId = sessionStorage.getItem("employeeId");
    const [leaves, setLeaves] = useState([]);

    useEffect(() => {
        if (!employeeId) return;
        getEmployeeLeaves(employeeId)
            .then((response) => setLeaves(response.data))
            .catch(() => {});
    }, [employeeId]);

    const pendingCount = leaves.filter((l) => l.status === "Pending").length;
    const approvedCount = leaves.filter((l) => l.status === "Approved").length;

    const getStatusClass = (status) => {
        if (status === "Approved") return "badge badge-approved";
        if (status === "Rejected") return "badge badge-rejected";
        return "badge badge-pending";
    };

    return (
        <div className="page-wrapper">
            <div className="dashboard-container">
                <header className="page-header">
                    <div>
                        <h1 className="dashboard-title">Employee Dashboard</h1>
                        <p className="page-subtitle">
                            {employeeName
                                ? `Welcome back, ${employeeName}`
                                : "Welcome to Employee Management System"}
                        </p>
                    </div>

                    <button
                        className="btn btn-secondary"
                        onClick={() => logout(navigate)}
                    >
                        Logout
                    </button>
                </header>

                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-label">Total Leaves</div>
                        <div className="stat-value">{leaves.length}</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-label">Pending</div>
                        <div className="stat-value">{pendingCount}</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-label">Approved</div>
                        <div className="stat-value">{approvedCount}</div>
                    </div>
                </div>

                <div className="quick-actions-grid" style={{ marginBottom: "28px" }}>
                    <div className="action-card">
                        <h3>Apply for Leave</h3>
                        <button
                            className="btn btn-primary"
                            onClick={() => navigate("/employee/apply-leave")}
                        >
                            Apply Leave
                        </button>
                    </div>

                    <div className="action-card">
                        <h3>My Leave Applications</h3>
                        <button
                            className="btn btn-secondary"
                            onClick={() => navigate("/employee/profile")}
                        >
                            View All Leaves
                        </button>
                    </div>
                </div>

                <div className="section-header">
                    <h2 className="section-title">Recent Leave Requests</h2>
                    <span className="section-meta">{leaves.length} total</span>
                </div>

                <div className="table-wrapper">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Leave Type</th>
                                <th>Start Date</th>
                                <th>End Date</th>
                                <th>Reason</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {leaves.slice(0, 5).map((leave) => (
                                <tr key={leave.id}>
                                    <td>{leave.leaveType}</td>
                                    <td>{leave.startDate?.split("T")[0]}</td>
                                    <td>{leave.endDate?.split("T")[0]}</td>
                                    <td>{leave.reason}</td>
                                    <td>
                                        <span className={getStatusClass(leave.status)}>
                                            {leave.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                            {leaves.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="table-empty">
                                        No leave applications yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default EmployeeDashboard;

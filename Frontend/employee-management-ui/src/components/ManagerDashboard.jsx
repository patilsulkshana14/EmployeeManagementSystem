import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getManagerTeam } from "../services/employeeService";
import {
    getManagerLeaves,
    updateLeaveStatus
} from "../services/leaveService";
import { logout } from "../utils/logout";

function ManagerDashboard() {
    const navigate = useNavigate();
    const managerName = sessionStorage.getItem("name");

    const [activeTab, setActiveTab] = useState("team");
    const [leaves, setLeaves] = useState([]);
    const [error, setError] = useState("");
    const [teamEmployees, setTeamEmployees] = useState([]);

    const fetchLeaves = async () => {
        try {
            const managerId = sessionStorage.getItem("employeeId");
            const response = await getManagerLeaves(managerId);
            setLeaves(response.data);
        } catch (err) {
            console.log("Error fetching manager leaves:", err);
        }
    };

    useEffect(() => {
        let active = true;
        const managerId = sessionStorage.getItem("employeeId");

        getManagerLeaves(managerId)
            .then((response) => {
                if (active) setLeaves(response.data);
            })
            .catch((err) => {
                console.log("Error fetching manager leaves:", err);
            });

        getManagerTeam(managerId)
            .then((response) => {
                if (active) setTeamEmployees(response.data);
            })
            .catch((err) => {
                console.log("Error fetching team:", err);
            });

        return () => {
            active = false;
        };
    }, []);

    const handleStatus = async (id, status) => {
        try {
            await updateLeaveStatus(id, status);
            setError("");
            await fetchLeaves();
        } catch {
            setError("Unable to update leave status.");
        }
    };

    const pendingLeaves = leaves.filter((l) => l.status === "Pending").length;
    const approvedLeaves = leaves.filter((l) => l.status === "Approved").length;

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
                        <h1 className="dashboard-title">Manager Dashboard</h1>
                        <p className="page-subtitle">
                            {managerName
                                ? `Welcome back, ${managerName}`
                                : "Manage your team and leave requests"}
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
                        <div className="stat-label">Team Members</div>
                        <div className="stat-value">{teamEmployees.length}</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-label">Total Leave Requests</div>
                        <div className="stat-value">{leaves.length}</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-label">Pending Approval</div>
                        <div className="stat-value">{pendingLeaves}</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-label">Approved</div>
                        <div className="stat-value">{approvedLeaves}</div>
                    </div>
                </div>

                <nav className="tab-nav">
                    <button
                        className={`tab-button ${activeTab === "team" ? "active" : ""}`}
                        onClick={() => setActiveTab("team")}
                    >
                        Team Members
                    </button>

                    <button
                        className={`tab-button ${activeTab === "leaves" ? "active" : ""}`}
                        onClick={() => setActiveTab("leaves")}
                    >
                        Leave Requests
                    </button>
                </nav>

                {error && <div className="alert alert-error">{error}</div>}

                {activeTab === "team" && (
                    <section>
                        <div className="section-header">
                            <h2 className="section-title">My Team Employees</h2>
                            <span className="section-meta">
                                {teamEmployees.length} member{teamEmployees.length === 1 ? "" : "s"}
                            </span>
                        </div>

                        <div className="table-wrapper">
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Department</th>
                                        <th>Designation</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {teamEmployees.map((emp) => (
                                        <tr key={emp.id}>
                                            <td>{emp.id}</td>
                                            <td>{emp.name}</td>
                                            <td>{emp.email}</td>
                                            <td>{emp.department}</td>
                                            <td>{emp.designation}</td>
                                        </tr>
                                    ))}
                                    {teamEmployees.length === 0 && (
                                        <tr>
                                            <td colSpan="5" className="table-empty">
                                                No employees assigned to you yet.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>
                )}

                {activeTab === "leaves" && (
                    <section>
                        <div className="section-header">
                            <h2 className="section-title">Team Leave Requests</h2>
                            <span className="section-meta">
                                {leaves.length} request{leaves.length === 1 ? "" : "s"}
                            </span>
                        </div>

                        <div className="table-wrapper">
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>Employee</th>
                                        <th>Department</th>
                                        <th>Leave Type</th>
                                        <th>Start Date</th>
                                        <th>End Date</th>
                                        <th>Reason</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {leaves.map((leave) => (
                                        <tr key={leave.id}>
                                            <td>
                                                <div>{leave.employeeName}</div>
                                                <div className="section-meta">
                                                    ID: {leave.employeeId}
                                                </div>
                                            </td>
                                            <td>{leave.department}</td>
                                            <td>{leave.leaveType}</td>
                                            <td>{leave.startDate?.split("T")[0]}</td>
                                            <td>{leave.endDate?.split("T")[0]}</td>
                                            <td>{leave.reason}</td>
                                            <td>
                                                <span className={getStatusClass(leave.status)}>
                                                    {leave.status}
                                                </span>
                                            </td>
                                            <td>
                                                {leave.status === "Pending" ? (
                                                    <div className="action-group">
                                                        <button
                                                            className="btn btn-success btn-sm"
                                                            onClick={() =>
                                                                handleStatus(leave.id, "Approved")
                                                            }
                                                        >
                                                            Approve
                                                        </button>
                                                        <button
                                                            className="btn btn-danger btn-sm"
                                                            onClick={() =>
                                                                handleStatus(leave.id, "Rejected")
                                                            }
                                                        >
                                                            Reject
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <span className="section-meta">—</span>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                    {leaves.length === 0 && (
                                        <tr>
                                            <td colSpan="8" className="table-empty">
                                                No leave applications found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
}

export default ManagerDashboard;

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getEmployeeLeaves } from "../services/leaveService";

function MyLeaves() {
    const navigate = useNavigate();
    const employeeId = sessionStorage.getItem("employeeId");

    const [leaves, setLeaves] = useState([]);
    const [error, setError] = useState(employeeId ? "" : "Please login again.");

    useEffect(() => {
        if (!employeeId) return;

        let active = true;
        getEmployeeLeaves(employeeId)
            .then((response) => {
                if (active) setLeaves(response.data);
            })
            .catch(() => {
                if (active) setError("Unable to load leave applications.");
            });

        return () => {
            active = false;
        };
    }, [employeeId]);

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
                        <h1 className="dashboard-title">My Leave Applications</h1>
                        <p className="page-subtitle">
                            {leaves.length} total application{leaves.length === 1 ? "" : "s"}
                        </p>
                    </div>

                    <div className="action-group">
                        <button
                            className="btn btn-primary"
                            onClick={() => navigate("/employee/apply-leave")}
                        >
                            Apply Leave
                        </button>
                        <button
                            className="btn btn-secondary"
                            onClick={() => navigate("/employee/dashboard")}
                        >
                            Back to Dashboard
                        </button>
                    </div>
                </header>

                {error && <div className="alert alert-error">{error}</div>}

                <div className="table-wrapper">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Leave Type</th>
                                <th>Start Date</th>
                                <th>End Date</th>
                                <th>Reason</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {leaves.map((leave) => (
                                <tr key={leave.id}>
                                    <td>{leave.id}</td>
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

                            {leaves.length === 0 && !error && (
                                <tr>
                                    <td colSpan="6" className="table-empty">
                                        No leave applications found.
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

export default MyLeaves;

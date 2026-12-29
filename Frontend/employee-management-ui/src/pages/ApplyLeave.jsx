import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { applyLeave } from "../services/leaveService";

function ApplyLeave() {
    const [leaveType, setLeaveType] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [reason, setReason] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const navigate = useNavigate();

    const today = new Date().toLocaleDateString("en-CA");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        const employeeId = sessionStorage.getItem("employeeId");

        if (!employeeId) {
            setError("Employee ID not found. Please login again.");
            return;
        }

        if (!leaveType || !startDate || !endDate || !reason.trim()) {
            setError("All fields are required");
            return;
        }

        if (startDate < today) {
            setError("Past dates are not allowed.");
            return;
        }

        if (endDate < startDate) {
            setError("End date cannot be earlier than start date.");
            return;
        }

        const leaveData = {
            employeeId: Number(employeeId),
            leaveType: leaveType,
            startDate: startDate,
            endDate: endDate,
            reason: reason
        };

        try {
            await applyLeave(leaveData);
            setSuccess("Leave request submitted successfully!");

            setLeaveType("");
            setStartDate("");
            setEndDate("");
            setReason("");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to submit leave request."
            );
        }
    };

    return (
        <div className="page-wrapper">
            <div className="dashboard-container dashboard-container-narrow">
                <header className="page-header">
                    <div>
                        <h1 className="dashboard-title">Apply for Leave</h1>
                        <p className="page-subtitle">Fill out the details below to submit a request</p>
                    </div>
                    <button
                        className="btn btn-secondary"
                        onClick={() => navigate("/employee/dashboard")}
                    >
                        Back to Dashboard
                    </button>
                </header>

                {error && <div className="alert alert-error">{error}</div>}
                {success && <div className="alert alert-success">{success}</div>}

                <form className="form-stack" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label" htmlFor="leave-type">Leave Type</label>
                        <select
                            id="leave-type"
                            className="form-control"
                            required
                            value={leaveType}
                            onChange={(e) => setLeaveType(e.target.value)}
                        >
                            <option value="">Select Leave type</option>
                            <option value="Casual">Casual Leave</option>
                            <option value="Sick">Sick Leave</option>
                            <option value="Earned">Earned Leave</option>
                        </select>
                    </div>

                    <div className="form-grid" style={{ marginBottom: 0 }}>
                        <div className="form-group">
                            <label className="form-label" htmlFor="start-date">Start Date</label>
                            <input
                                id="start-date"
                                className="form-control"
                                type="date"
                                name="startDate"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}
                                min={today}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="end-date">End Date</label>
                            <input
                                id="end-date"
                                className="form-control"
                                type="date"
                                name="endDate"
                                value={endDate}
                                onChange={(e) => setEndDate(e.target.value)}
                                min={startDate || today}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="leave-reason">Reason</label>
                        <textarea
                            id="leave-reason"
                            className="form-control"
                            placeholder="Briefly describe the reason for leave"
                            required
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                        />
                    </div>

                    <div className="form-actions">
                        <button className="btn btn-primary" type="submit">
                            Submit Leave Request
                        </button>
                        <button
                            className="btn btn-secondary"
                            type="button"
                            onClick={() => navigate("/employee/dashboard")}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default ApplyLeave;

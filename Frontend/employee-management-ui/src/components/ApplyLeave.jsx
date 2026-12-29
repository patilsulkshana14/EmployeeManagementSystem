
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { applyLeave } from "../services/leaveService";

function ApplyLeave() {

    const navigate = useNavigate();

    const employeeId = sessionStorage.getItem("employeeId");

    const [leaveType, setLeaveType] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [reason, setReason] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!employeeId) {
            setError("Please login again. Employee ID not found.");
            return;
        }

        if (!leaveType || !startDate || !endDate || !reason.trim()) {
            setError("Please fill all fields.");
            return;
        }

        if (new Date(endDate) < new Date(startDate)) {
            setError("End date cannot be earlier than start date.");
            return;
        }

        try {
            setLoading(true);

            const leaveData = {
                employeeId: Number(employeeId),
                leaveType,
                startDate,
                endDate,
                reason
            };

            await applyLeave(leaveData);

            alert("Leave application submitted successfully!");

            navigate("/employee/dashboard");
        }
        catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to submit leave application."
            );
        }
        finally {
            setLoading(false);
        }
    };

    return (
        <div className="profile-container">

            <h1>Apply for Leave</h1>

            {error && (
                <p style={{ color: "red" }}>{error}</p>
            )}

            <form onSubmit={handleSubmit}>

                <div>
                    <label>Leave Type</label>

                    <select
                        value={leaveType}
                        onChange={(e) => setLeaveType(e.target.value)}
                    >
                        <option value="">Select Leave Type</option>
                        <option value="Casual Leave">Casual Leave</option>
                        <option value="Sick Leave">Sick Leave</option>
                        <option value="Earned Leave">Earned Leave</option>
                    </select>
                </div>

                <div>
                    <label>Start Date</label>

                    <input
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                    />
                </div>

                <div>
                    <label>End Date</label>

                    <input
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                    />
                </div>

                <div>
                    <label>Reason</label>

                    <textarea
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        placeholder="Enter reason for leave"
                        rows="4"
                    />
                </div>

                <button type="submit" disabled={loading}>
                    {loading ? "Submitting..." : "Apply Leave"}
                </button>

            </form>

            <button
                onClick={() => navigate("/employee/dashboard")}
            >
                Back to Dashboard
            </button>

        </div>
    );
}

export default ApplyLeave;


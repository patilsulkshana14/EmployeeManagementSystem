import { useEffect, useState } from "react";
import {
    getEmployees,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    assignManager
} from "../services/employeeService";
import { getAllLeaves } from "../services/leaveService";
import { useNavigate } from "react-router-dom";
import { logout } from "../utils/logout";
import {
    getDepartments,
    addDepartment,
    updateDepartment,
    deleteDepartment
} from "../services/departmentService";

function HRDashboard() {
    const [activeTab, setActiveTab] = useState("employees");
    const navigate = useNavigate();

    const [employees, setEmployees] = useState([]);
    const [leaves, setLeaves] = useState([]);
    const [statusFilter, setStatusFilter] = useState("All");

    const [employee, setEmployee] = useState({
        name: "",
        department: "",
        designation: ""
    });
    const [editId, setEditId] = useState(null);

    const [departments, setDepartments] = useState([]);
    const [departmentName, setDepartmentName] = useState("");
    const [departmentDescription, setDepartmentDescription] = useState("");
    const [editDepartmentId, setEditDepartmentId] = useState(null);

    const [selectedEmployee, setSelectedEmployee] = useState("");
    const [selectedManager, setSelectedManager] = useState("");
    const [assignmentMessage, setAssignmentMessage] = useState("");
    const [assignmentError, setAssignmentError] = useState(false);

    const loadEmployees = () => {
        getEmployees()
            .then((response) => setEmployees(response.data))
            .catch((error) => console.log(error));
    };

    const loadDepartments = async () => {
        try {
            const response = await getDepartments();
            setDepartments(response.data);
        } catch (error) {
            console.log("Error loading departments", error);
        }
    };

    useEffect(() => {
        let active = true;

        getEmployees()
            .then((response) => {
                if (active) setEmployees(response.data);
            })
            .catch((error) => console.log(error));

        getAllLeaves()
            .then((response) => {
                if (active) setLeaves(response.data);
            })
            .catch((error) => console.log(error));

        getDepartments()
            .then((response) => {
                if (active) setDepartments(response.data);
            })
            .catch((error) => console.log("Error loading departments", error));

        return () => {
            active = false;
        };
    }, []);

    const handleChange = (e) => {
        setEmployee({
            ...employee,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const request = editId === null
            ? addEmployee(employee)
            : updateEmployee(editId, employee);

        request
            .then(() => {
                alert(
                    editId === null
                        ? "Employee added successfully!"
                        : "Employee updated successfully!"
                );

                setEmployee({ name: "", department: "", designation: "" });
                setEditId(null);
                loadEmployees();
                setActiveTab("employees");
            })
            .catch((error) => {
                console.log("Status:", error.response?.status);
                console.log("Backend error:", error.response?.data);
                alert("Operation failed");
            });
    };

    const handleEdit = (emp) => {
        setEditId(emp.id);
        setEmployee({
            name: emp.name,
            department: emp.department,
            designation: emp.designation
        });
        setActiveTab("addEmployee");
    };

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this employee?")) {
            deleteEmployee(id)
                .then(() => {
                    alert("Employee deleted successfully");
                    loadEmployees();
                })
                .catch((error) => {
                    console.log(error);
                    alert("Delete failed");
                });
        }
    };

    const handleCancel = () => {
        setEditId(null);
        setEmployee({ name: "", department: "", designation: "" });
    };

    const handleEditDepartment = (department) => {
        setEditDepartmentId(department.id);
        setDepartmentName(department.name);
        setDepartmentDescription(department.description);
    };

    const handleDeleteDepartment = async (id) => {
        if (!window.confirm("Are you sure you want to delete this department?")) {
            return;
        }

        try {
            await deleteDepartment(id);
            alert("Department deleted successfully!");
            loadDepartments();
        } catch (error) {
            console.log(error);
            alert("Unable to delete department");
        }
    };

    const handleAddDepartment = async (e) => {
        e.preventDefault();

        if (!departmentName.trim()) {
            alert("Department name is required");
            return;
        }

        const departmentData = {
            name: departmentName,
            description: departmentDescription
        };

        try {
            if (editDepartmentId === null) {
                await addDepartment(departmentData);
                alert("Department added successfully!");
            } else {
                await updateDepartment(editDepartmentId, departmentData);
                alert("Department updated successfully!");
            }

            setDepartmentName("");
            setDepartmentDescription("");
            setEditDepartmentId(null);
            loadDepartments();
        } catch (error) {
            console.log(error);
            alert("Department operation failed");
        }
    };

    const handleAssignManager = async (e) => {
        e.preventDefault();

        if (!selectedEmployee || !selectedManager) {
            setAssignmentError(true);
            setAssignmentMessage("Please select both employee and manager");
            return;
        }

        try {
            await assignManager(selectedEmployee, selectedManager);
            setAssignmentError(false);
            setAssignmentMessage("Manager assigned successfully!");
            setSelectedEmployee("");
            setSelectedManager("");
            loadEmployees();
        } catch (error) {
            setAssignmentError(true);
            setAssignmentMessage(
                error.response?.data || "Manager assignment failed"
            );
        }
    };

    const filteredLeaves = statusFilter === "All"
        ? leaves
        : leaves.filter((leave) => leave.status === statusFilter);

    const departmentCounts = (() => {
        const countsMap = new Map();

        departments.forEach((dept) => {
            const name = dept.name?.trim();
            if (name && !countsMap.has(name.toLowerCase())) {
                countsMap.set(name.toLowerCase(), { name, count: 0 });
            }
        });

        employees.forEach((emp) => {
            const rawName = emp.department?.trim();
            const key = rawName ? rawName.toLowerCase() : "__unassigned__";
            const displayName = rawName || "Unassigned";

            if (countsMap.has(key)) {
                countsMap.get(key).count += 1;
            } else {
                countsMap.set(key, { name: displayName, count: 1 });
            }
        });

        return Array.from(countsMap.values());
    })();

    const employeeMap = new Map(employees.map((emp) => [emp.id, emp.name]));
    const pendingLeavesCount = leaves.filter((l) => l.status === "Pending").length;
    const approvedLeavesCount = leaves.filter((l) => l.status === "Approved").length;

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
                        <h1 className="dashboard-title">HR Dashboard</h1>
                        <p className="page-subtitle">Manage employees, departments, managers, and leave reports</p>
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
                        <div className="stat-label">Employees</div>
                        <div className="stat-value">{employees.length}</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-label">Departments</div>
                        <div className="stat-value">{departments.length}</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-label">Pending Leaves</div>
                        <div className="stat-value">{pendingLeavesCount}</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-label">Approved Leaves</div>
                        <div className="stat-value">{approvedLeavesCount}</div>
                    </div>
                </div>

                <nav className="tab-nav">
                    <button
                        className={`tab-button ${activeTab === "employees" ? "active" : ""}`}
                        onClick={() => setActiveTab("employees")}
                    >
                        Employees
                    </button>
                    <button
                        className={`tab-button ${activeTab === "addEmployee" ? "active" : ""}`}
                        onClick={() => setActiveTab("addEmployee")}
                    >
                        {editId === null ? "Add Employee" : "Edit Employee"}
                    </button>
                    <button
                        className={`tab-button ${activeTab === "assignManager" ? "active" : ""}`}
                        onClick={() => setActiveTab("assignManager")}
                    >
                        Assign Manager
                    </button>
                    <button
                        className={`tab-button ${activeTab === "leaves" ? "active" : ""}`}
                        onClick={() => setActiveTab("leaves")}
                    >
                        Leave Reports
                    </button>
                    <button
                        className={`tab-button ${activeTab === "departments" ? "active" : ""}`}
                        onClick={() => setActiveTab("departments")}
                    >
                        Departments
                    </button>
                    <button
                        className={`tab-button ${activeTab === "empcount" ? "active" : ""}`}
                        onClick={() => setActiveTab("empcount")}
                    >
                        Department Count
                    </button>
                </nav>

                {activeTab === "addEmployee" && (
                    <section>
                        <div className="section-header">
                            <h2 className="section-title">
                                {editId === null ? "Add New Employee" : `Edit Employee (ID: ${editId})`}
                            </h2>
                        </div>

                        <div className="form-card">
                            <form onSubmit={handleSubmit}>
                                <div className="form-grid">
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="emp-name">Employee Name</label>
                                        <input
                                            id="emp-name"
                                            className="form-control"
                                            type="text"
                                            name="name"
                                            placeholder="Enter full name"
                                            value={employee.name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label" htmlFor="emp-dept">Department</label>
                                        <select
                                            id="emp-dept"
                                            className="form-control"
                                            name="department"
                                            value={employee.department}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">Select Department</option>
                                            {departments.map((department) => (
                                                <option key={department.id} value={department.name}>
                                                    {department.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    
                                </div>

                                <div className="form-actions">
                                    <button className="btn btn-primary" type="submit">
                                        {editId === null ? "Add Employee" : "Update Employee"}
                                    </button>
                                    {editId !== null && (
                                        <button
                                            className="btn btn-secondary"
                                            type="button"
                                            onClick={handleCancel}
                                        >
                                            Cancel
                                        </button>
                                    )}
                                </div>
                            </form>
                        </div>
                    </section>
                )}

                {activeTab === "assignManager" && (
                    <section>
                        <div className="section-header">
                            <h2 className="section-title">Assign Manager</h2>
                        </div>

                        {assignmentMessage && (
                            <div className={`alert ${assignmentError ? "alert-error" : "alert-success"}`}>
                                {assignmentMessage}
                            </div>
                        )}

                        <div className="form-card">
                            <form onSubmit={handleAssignManager}>
                                <div className="form-grid">
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="assign-emp">Employee</label>
                                        <select
                                            id="assign-emp"
                                            className="form-control"
                                            value={selectedEmployee}
                                            onChange={(e) => setSelectedEmployee(e.target.value)}
                                            required
                                        >
                                            <option value="">Select Employee</option>
                                            {employees
                                                .filter((emp) => emp.role === "Employee")
                                                .map((emp) => (
                                                    <option key={emp.id} value={emp.id}>
                                                        {emp.name} (ID: {emp.id})
                                                    </option>
                                                ))}
                                        </select>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label" htmlFor="assign-mgr">Manager</label>
                                        <select
                                            id="assign-mgr"
                                            className="form-control"
                                            value={selectedManager}
                                            onChange={(e) => setSelectedManager(e.target.value)}
                                            required
                                        >
                                            <option value="">Select Manager</option>
                                            {employees
                                                .filter((emp) => emp.role === "Manager")
                                                .map((emp) => (
                                                    <option key={emp.id} value={emp.id}>
                                                        {emp.name} (ID: {emp.id})
                                                    </option>
                                                ))}
                                        </select>
                                    </div>
                                </div>

                                <div className="form-actions">
                                    <button className="btn btn-primary" type="submit">
                                        Assign Manager
                                    </button>
                                </div>
                            </form>
                        </div>

                        <div className="section-header">
                            <h3 className="section-title">Current Assignments</h3>
                        </div>

                        <div className="table-wrapper">
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Employee</th>
                                        <th>Department</th>
                                        <th>Assigned Manager</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {employees
                                        .filter((emp) => emp.role === "Employee")
                                        .map((emp) => (
                                            <tr key={emp.id}>
                                                <td>{emp.id}</td>
                                                <td>{emp.name}</td>
                                                <td>{emp.department}</td>
                                                <td>
                                                    {emp.managerId
                                                        ? employeeMap.get(emp.managerId) || `ID: ${emp.managerId}`
                                                        : <span className="section-meta">Unassigned</span>}
                                                </td>
                                            </tr>
                                        ))}
                                    {employees.filter((emp) => emp.role === "Employee").length === 0 && (
                                        <tr>
                                            <td colSpan="4" className="table-empty">
                                                No employees found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>
                )}

                {activeTab === "employees" && (
                    <section>
                        <div className="section-header">
                            <h2 className="section-title">Employee Management</h2>
                            <span className="section-meta">
                                {employees.length} employee{employees.length === 1 ? "" : "s"}
                            </span>
                        </div>

                        <div className="table-wrapper">
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Name</th>
                                        <th>Department</th>
                                        <th>Role</th>
                                        <th>Manager</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {employees.map((emp) => (
                                        <tr key={emp.id}>
                                            <td>{emp.id}</td>
                                            <td>{emp.name}</td>
                                            <td>{emp.department}</td>
                                            <td>{emp.role}</td>
                                            <td>
                                                {emp.managerId
                                                    ? employeeMap.get(emp.managerId) || `ID: ${emp.managerId}`
                                                    : <span className="section-meta">—</span>}
                                            </td>
                                            <td>
                                                <div className="action-group">
                                                    <button
                                                        className="btn btn-secondary btn-sm"
                                                        onClick={() => handleEdit(emp)}
                                                    >
                                                        Edit
                                                    </button>
                                                    <button
                                                        className="btn btn-danger btn-sm"
                                                        onClick={() => handleDelete(emp.id)}
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    {employees.length === 0 && (
                                        <tr>
                                            <td colSpan="7" className="table-empty">
                                                No employees found.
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
                            <div>
                                <h2 className="section-title" id="leave-reports">Leave Reports</h2>
                                <span className="section-meta">
                                    Showing {filteredLeaves.length} of {leaves.length} applications
                                </span>
                            </div>

                            <div className="filter-bar">
                                <label className="form-label" htmlFor="status-filter">Status:</label>
                                <select
                                    id="status-filter"
                                    className="form-control"
                                    value={statusFilter}
                                    onChange={(e) => setStatusFilter(e.target.value)}
                                >
                                    <option value="All">All Leaves</option>
                                    <option value="Pending">Pending</option>
                                    <option value="Approved">Approved</option>
                                    <option value="Rejected">Rejected</option>
                                </select>
                            </div>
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
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredLeaves.map((leave) => (
                                        <tr key={leave.id}>
                                            <td>{leave.employeeName}</td>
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
                                        </tr>
                                    ))}
                                    {filteredLeaves.length === 0 && (
                                        <tr>
                                            <td colSpan="7" className="table-empty">
                                                No leave applications found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>
                )}

                {activeTab === "departments" && (
                    <section>
                        <div className="section-header">
                            <h2 className="section-title" id="department-management">Department Management</h2>
                        </div>

                        <div className="form-card">
                            <form onSubmit={handleAddDepartment}>
                                <div className="form-grid">
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="dept-name">Department Name</label>
                                        <input
                                            id="dept-name"
                                            className="form-control"
                                            type="text"
                                            placeholder="e.g. Engineering"
                                            value={departmentName}
                                            onChange={(e) => setDepartmentName(e.target.value)}
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label" htmlFor="dept-desc">Description</label>
                                        <input
                                            id="dept-desc"
                                            className="form-control"
                                            type="text"
                                            placeholder="Short description"
                                            value={departmentDescription}
                                            onChange={(e) => setDepartmentDescription(e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div className="form-actions">
                                    <button className="btn btn-primary" type="submit">
                                        {editDepartmentId === null ? "Add Department" : "Update Department"}
                                    </button>
                                    {editDepartmentId !== null && (
                                        <button
                                            className="btn btn-secondary"
                                            type="button"
                                            onClick={() => {
                                                setEditDepartmentId(null);
                                                setDepartmentName("");
                                                setDepartmentDescription("");
                                            }}
                                        >
                                            Cancel
                                        </button>
                                    )}
                                </div>
                            </form>
                        </div>

                        <div className="section-header">
                            <h3 className="section-title">Department List</h3>
                            <span className="section-meta">
                                {departments.length} department{departments.length === 1 ? "" : "s"}
                            </span>
                        </div>

                        <div className="table-wrapper">
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Name</th>
                                        <th>Description</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {departments.map((department) => (
                                        <tr key={department.id}>
                                            <td>{department.id}</td>
                                            <td>{department.name}</td>
                                            <td>{department.description}</td>
                                            <td>
                                                <div className="action-group">
                                                    <button
                                                        className="btn btn-secondary btn-sm"
                                                        onClick={() => handleEditDepartment(department)}
                                                    >
                                                        Edit
                                                    </button>
                                                    <button
                                                        className="btn btn-danger btn-sm"
                                                        onClick={() => handleDeleteDepartment(department.id)}
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    {departments.length === 0 && (
                                        <tr>
                                            <td colSpan="4" className="table-empty">
                                                No departments found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>
                )}

                {activeTab === "empcount" && (
                    <section>
                        <div className="section-header">
                            <h2 className="section-title" id="department-employee-count">
                                Employee Count by Department
                            </h2>
                            <span className="section-meta">
                                Total Employees: {employees.length}
                            </span>
                        </div>

                        <div className="table-wrapper">
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>Department</th>
                                        <th>Employee Count</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {departmentCounts.map((item) => (
                                        <tr key={item.name}>
                                            <td>{item.name}</td>
                                            <td>{item.count}</td>
                                        </tr>
                                    ))}
                                    {departmentCounts.length === 0 && (
                                        <tr>
                                            <td colSpan="2" className="table-empty">
                                                No departments or employees found.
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

export default HRDashboard;

import { useState } from "react";
import { addEmployee } from "../services/employeeService";

function AddEmployee({ onEmployeeAdded }) {

    const [employee, setEmployee] = useState({
        name: "",
        department: "",
        designation: ""
    });

    const handleChange = (e) => {
        setEmployee({
            ...employee,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        addEmployee(employee)
            .then(() => {
                alert("Employee added successfully!");

                setEmployee({
                    name: "",
                    department: "",
                    designation: ""
                });

                onEmployeeAdded();
            })
            .catch((error) => {
                console.log(error);
                alert("Error adding employee");
            });
    };

    return (
        <div>
            <h2>Add Employee</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="name"
                    placeholder="Employee Name"
                    value={employee.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="department"
                    placeholder="Department"
                    value={employee.department}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="designation"
                    placeholder="Designation"
                    value={employee.designation}
                    onChange={handleChange}
                    required
                />

                <button type="submit">Add Employee</button>
            </form>
        </div>
    );
}

export default AddEmployee;
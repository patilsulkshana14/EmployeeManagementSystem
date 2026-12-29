import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";

function Register() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [cpassword, setCpassword] = useState("");
    const [department, setDepartment] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!name || !email || !password || !cpassword || !department) {
            setError("All fields are required");
            return;
        }

        if (password !== cpassword) {
            setError("Password and Confirm Password do not match");
            return;
        }

        if (password.length < 6) {
            setError("Password must contain at least 6 characters");
            return;
        }

        try {
            await registerUser({
                name,
                email,
                password,
                department,
                designation: "Employee"
            });

            alert("Registration successful!");
            navigate("/login");
        } catch (error) {
            const responseData = error.response?.data;

            if (responseData?.errors) {
                const messages = Object.values(responseData.errors)
                    .flat()
                    .join(", ");

                setError(messages);
            } else {
                setError(
                    responseData?.title ||
                    responseData?.message ||
                    (typeof responseData === "string" ? responseData : "") ||
                    "Registration failed. Please try again."
                );
            }
        }
    };

    return (
        <div className="auth-wrapper">
            <div className="auth-card">
                <div className="auth-header">
                    <h1 className="auth-title">Create Account</h1>
                    <p className="auth-subtitle">Register as an employee</p>
                </div>

                {error && <div className="alert alert-error">{error}</div>}

                <form className="form-stack" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label" htmlFor="reg-name">Name</label>
                        <input
                            id="reg-name"
                            className="form-control"
                            type="text"
                            placeholder="Enter your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="reg-email">Email</label>
                        <input
                            id="reg-email"
                            className="form-control"
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="reg-password">Password</label>
                        <input
                            id="reg-password"
                            className="form-control"
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="reg-cpassword">Confirm Password</label>
                        <input
                            id="reg-cpassword"
                            className="form-control"
                            type="password"
                            placeholder="Re-enter your password"
                            value={cpassword}
                            onChange={(e) => setCpassword(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="reg-department">Department</label>
                        <select
                            id="reg-department"
                            className="form-control"
                            value={department}
                            onChange={(e) => setDepartment(e.target.value)}
                        >
                            <option value="">Select Department</option>
                            <option value="HR">HR</option>
                            <option value="IT">IT</option>
                            <option value="Finance">Finance</option>
                            <option value="Marketing">Marketing</option>
                            <option value="Sales">Sales</option>
                        </select>
                    </div>

                    <button className="btn btn-success btn-full" type="submit">
                        Create Account
                    </button>
                </form>

                <p className="auth-footer">
                    Already have an account?{" "}
                    <Link to="/login">Login</Link>
                </p>
            </div>
        </div>
    );
}

export default Register;

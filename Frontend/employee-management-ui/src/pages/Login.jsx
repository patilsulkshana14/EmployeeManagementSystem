import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!email || !password) {
            setError("Email and password are required");
            return;
        }

        setLoading(true);

        try {
            const response = await loginUser({
                email: email,
                password: password
            });

            const { token, name, role, id } = response.data;

            sessionStorage.setItem("token", token);
            sessionStorage.setItem("name", name);
            sessionStorage.setItem("role", role);
            sessionStorage.setItem("employeeId", id);

            if (role === "HR") {
                navigate("/hr/dashboard");
            } else if (role === "Manager") {
                navigate("/manager/dashboard");
            } else if (role === "Employee") {
                navigate("/employee/dashboard");
            } else {
                setError("Invalid user role");
            }
        } catch (error) {
            if (error.response) {
                setError("Invalid email or password");
            } else {
                setError("Unable to connect to server");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-wrapper">
            <div className="auth-card">
                <div className="auth-header">
                    <h1 className="auth-title">Employee Management System</h1>
                    <p className="auth-subtitle">Sign in to your account</p>
                </div>

                {error && <div className="alert alert-error">{error}</div>}

                <form className="form-stack" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label" htmlFor="login-email">Email</label>
                        <input
                            id="login-email"
                            className="form-control"
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="login-password">Password</label>
                        <input
                            id="login-password"
                            className="form-control"
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button
                        className="btn btn-primary btn-full"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>

                <p className="auth-footer">
                    Don&apos;t have an account?{" "}
                    <Link to="/register">Register here</Link>
                </p>
            </div>
        </div>
    );
}

export default Login;

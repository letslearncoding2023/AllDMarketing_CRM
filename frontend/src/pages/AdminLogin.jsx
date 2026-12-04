
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "./AdminLogin.css";

function AdminLogin() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");

            const response = await api.post("/auth/login", formData);

            localStorage.setItem("adminToken", response.data.token);
            localStorage.setItem(
                "adminData",
                JSON.stringify(response.data.admin)
            );

            navigate("/admin/inquiries");
        } catch (err) {
            setError(
                err.response?.data?.message || "Login failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="admin-login-page">
            <div className="admin-login-card">
                <div className="admin-login-logo">ALLDMARKETING</div>

                <div className="admin-login-heading">
                    <span>ADMIN PANEL</span>
                    <h1>Welcome Back</h1>
                    <p>Sign in to manage your business inquiries.</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <label>Email Address</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter admin email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        name="password"
                        placeholder="Enter password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />

                    {error && <div className="admin-login-error">{error}</div>}

                    <button type="submit" disabled={loading}>
                        {loading ? "Signing in..." : "Sign In"}
                    </button>
                </form>

                <p className="admin-login-footer">
                    Secure Admin Access
                </p>

                <button
                    onClick={() => {
                        localStorage.removeItem("adminToken");
                        localStorage.removeItem("adminData");
                        window.location.href = "/admin/login";
                    }}
                >
                    Logout
                </button>
            </div>
        </div>
    );
}

export default AdminLogin;

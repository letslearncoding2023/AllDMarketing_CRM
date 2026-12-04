
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { exportAnalyticsPDF } from "../utils/exportAnalyticsPDF";
import { exportAnalyticsCSV } from "../utils/exportAnalyticsCSV";
import api from "../services/api";
import "./AdminAnalytics.css";
// import { exportAnalyticsPDF } from "../utils/exportAnalyticsPDF";
const statsConfig = [
    { key: "total", label: "Total Inquiries", color: "#6366f1", icon: "◈" },
    { key: "newInquiries", label: "New Inquiries", color: "#0ea5e9", icon: "✉" },
    { key: "contacted", label: "Contacted", color: "#f59e0b", icon: "↗" },
    { key: "inProgress", label: "In Progress", color: "#8b5cf6", icon: "◷" },
    { key: "completed", label: "Completed", color: "#10b981", icon: "✓" },
];

function AdminAnalytics() {
    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [datePreset, setDatePreset] = useState("all");
    const [filterLoading, setFilterLoading] = useState(false);

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const response = await api.get("/analytics/overview");
                setAnalytics(response.data.analytics);
            } catch (err) {
                setError(
                    err.response?.data?.message || "Unable to load analytics data."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchAnalytics();
    }, []);


    const getLocalDate = (date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    };

    const handleDatePreset = (value) => {
        setDatePreset(value);

        const today = new Date();
        const end = getLocalDate(today);

        const start = new Date(today);

        if (value === "today") {
            setStartDate(end);
            setEndDate(end);
        } else if (value === "7days") {
            start.setDate(start.getDate() - 6);
            setStartDate(getLocalDate(start));
            setEndDate(end);
        } else if (value === "30days") {
            start.setDate(start.getDate() - 29);
            setStartDate(getLocalDate(start));
            setEndDate(end);
        } else if (value === "month") {
            start.setDate(1);
            setStartDate(getLocalDate(start));
            setEndDate(end);
        } else if (value === "all") {
            setStartDate("");
            setEndDate("");
        }
    };

    const applyDateFilter = async () => {
        if (startDate && endDate && startDate > endDate) {
            alert("Start date cannot be after end date.");
            return;
        }

        try {
            setFilterLoading(true);
            setError("");

            const params = {};

            if (startDate) params.startDate = startDate;
            if (endDate) params.endDate = endDate;

            const response = await api.get("/analytics/overview", {
                params,
            });

            setAnalytics(response.data.analytics);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to filter analytics data."
            );
        } finally {
            setFilterLoading(false);
        }
    };


    const adminData = JSON.parse(localStorage.getItem("adminData") || "{}");

    const maxMonthly = Math.max(
        ...(analytics?.monthlyData || []).map((item) => item.count),
        1
    );

    const maxService = Math.max(
        ...(analytics?.serviceData || []).map((item) => item.count),
        1
    );

    if (loading) {
        return <div className="analytics-loading">Loading Analytics...</div>;
    }

    if (error) {
        return <div className="analytics-error">{error}</div>;
    }

    return (
        <div className="analytics-layout">
            <aside className="analytics-sidebar">
                <div className="analytics-brand">
                    <div className="analytics-brand-icon">A</div>
                    <div>
                        <h2>ALLDMARKETING</h2>
                        <span>ADMIN PANEL</span>
                    </div>
                </div>

                <nav className="analytics-nav">
                    <p className="analytics-nav-label">MAIN MENU</p>

                    <Link to="/admin/dashboard">◈ Dashboard</Link>
                    <Link to="/admin/inquiries">✉ Inquiries</Link>
                    <Link to="/admin/analytics" className="active">▥ Analytics</Link>
                </nav>

                <div className="analytics-sidebar-bottom">
                    <a href="/" target="_blank" rel="noreferrer">
                        ↗ Visit Website
                    </a>

                    <button
                        onClick={() => {
                            localStorage.removeItem("adminToken");
                            localStorage.removeItem("adminData");
                            window.location.href = "/admin/login";
                        }}
                    >
                        ↪ Logout
                    </button>
                </div>
            </aside>

            <main className="analytics-main">
                <header className="analytics-topbar">
                    <div>
                        <h1>Analytics Overview</h1>
                        <p>Track your business inquiries and performance.</p>
                    </div>

                    <div className="analytics-user">
                        <div className="analytics-avatar">
                            {(adminData.name || "A").charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <strong>{adminData.name || "Admin"}</strong>
                            <span>Administrator</span>
                        </div>
                    </div>
                </header>


                <section className="analytics-date-filter">
                    <div className="analytics-filter-heading">
                        <div>
                            <h3>Filter Analytics</h3>
                            <p>Select a date range to view business performance</p>
                        </div>

                        <span className="analytics-filter-icon">▦</span>
                    </div>

                    <div className="analytics-filter-controls">
                        <div className="analytics-filter-field">
                            <label>Quick Filter</label>

                            <select
                                value={datePreset}
                                onChange={(e) => handleDatePreset(e.target.value)}
                            >
                                <option value="all">All Time / Default</option>
                                <option value="today">Today</option>
                                <option value="7days">Last 7 Days</option>
                                <option value="30days">Last 30 Days</option>
                                <option value="month">This Month</option>
                                <option value="custom">Custom Date Range</option>
                            </select>
                        </div>

                        <div className="analytics-filter-field">
                            <label>Start Date</label>

                            <input
                                type="date"
                                value={startDate}
                                onChange={(e) => {
                                    setStartDate(e.target.value);
                                    setDatePreset("custom");
                                }}
                            />
                        </div>

                        <div className="analytics-filter-field">
                            <label>End Date</label>

                            <input
                                type="date"
                                value={endDate}
                                min={startDate || undefined}
                                onChange={(e) => {
                                    setEndDate(e.target.value);
                                    setDatePreset("custom");
                                }}
                            />
                        </div>

                        <button
                            className="analytics-apply-btn"
                            onClick={applyDateFilter}
                            disabled={filterLoading}
                        >
                            {filterLoading ? "Applying..." : "Apply Filter"}
                        </button>

                        <button
                            className="analytics-reset-btn"
                            onClick={() => {
                                handleDatePreset("all");
                                setTimeout(() => {
                                    api.get("/analytics/overview")
                                        .then((response) => setAnalytics(response.data.analytics))
                                        .catch((err) => setError(
                                            err.response?.data?.message || "Unable to load analytics."
                                        ));
                                }, 0);
                            }}
                        >
                            Reset
                        </button>
                    </div>
                </section>


                <section className="analytics-welcome">
                    <div>
                        <h2>Business Performance</h2>
                        <p>
                            Monitor your inquiries, services and business growth
                            from one place.
                        </p>
                    </div>
                    <div className="analytics-welcome-actions">
                        <button
                            className="analytics-pdf-btn"
                            onClick={() => exportAnalyticsPDF(analytics)}
                        >
                            ↓ Download PDF Report
                        </button>
                        <div className="analytics-welcome-actions">
                            <button
                                className="analytics-csv-btn"
                                onClick={() => exportAnalyticsCSV(analytics)}
                            >
                                ↓ Download CSV
                            </button>

                            <button
                                className="analytics-pdf-btn"
                                onClick={() => exportAnalyticsPDF(analytics)}
                            >
                                ↓ Download PDF
                            </button>

                            <div className="analytics-welcome-icon">▥</div>
                        </div>

                        <div className="analytics-welcome-icon">▥</div>
                    </div>
                </section>

                <section className="analytics-stats">
                    {statsConfig.map((item) => (
                        <div className="analytics-stat-card" key={item.key}>
                            <div className="analytics-stat-top">
                                <span>{item.label}</span>
                                <div
                                    className="analytics-stat-icon"
                                    style={{ color: item.color, background: `${item.color}15` }}
                                >
                                    {item.icon}
                                </div>
                            </div>

                            <h2>{analytics?.[item.key] ?? 0}</h2>

                            <div className="analytics-stat-footer">
                                <span style={{ color: item.color }}>●</span>
                                <span>Live database statistics</span>
                            </div>
                        </div>
                    ))}
                </section>

                <section className="analytics-chart-grid">
                    <div className="analytics-panel">
                        <div className="analytics-panel-header">
                            <div>
                                <h3>Monthly Inquiry Growth</h3>
                                <p>Inquiry volume over the last 6 months</p>
                            </div>
                            <span className="analytics-chart-badge">6 Months</span>
                        </div>

                        <div className="analytics-chart">
                            {analytics?.monthlyData?.map((item, index) => (
                                <div className="analytics-chart-column" key={index}>
                                    <div className="analytics-bar-area">
                                        <span className="analytics-bar-value">{item.count}</span>
                                        <div
                                            className="analytics-bar"
                                            style={{
                                                height: `${(item.count / maxMonthly) * 100}%`,
                                                minHeight: item.count > 0 ? "8px" : "0",
                                            }}
                                        />
                                    </div>

                                    <span className="analytics-month">{item.month}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="analytics-panel analytics-summary-panel">
                        <div className="analytics-panel-header">
                            <div>
                                <h3>Inquiry Summary</h3>
                                <p>Current inquiry status</p>
                            </div>
                        </div>

                        {statsConfig.slice(1).map((item) => {
                            const value = analytics?.[item.key] || 0;
                            const total = analytics?.total || 0;
                            const percentage = total ? (value / total) * 100 : 0;

                            return (
                                <div className="analytics-summary-item" key={item.key}>
                                    <div className="analytics-summary-top">
                                        <span>{item.label}</span>
                                        <strong>{value}</strong>
                                    </div>

                                    <div className="analytics-progress">
                                        <div
                                            style={{
                                                width: `${percentage}%`,
                                                background: item.color,
                                            }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>

                <section className="analytics-panel analytics-services-panel">
                    <div className="analytics-panel-header">
                        <div>
                            <h3>Service Performance</h3>
                            <p>Inquiry distribution by requested service</p>
                        </div>
                    </div>

                    {analytics?.serviceData?.length > 0 ? (
                        analytics.serviceData.map((item, index) => (
                            <div className="analytics-service-item" key={index}>
                                <div className="analytics-service-top">
                                    <strong>{item.service || "Other"}</strong>
                                    <span>{item.count} inquiries</span>
                                </div>

                                <div className="analytics-progress analytics-service-progress">
                                    <div
                                        style={{
                                            width: `${(item.count / maxService) * 100}%`,
                                        }}
                                    />
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="analytics-empty">No service data available.</p>
                    )}
                </section>
            </main>
        </div>
    );
}

export default AdminAnalytics;

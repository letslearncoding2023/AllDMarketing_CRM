
import { useEffect, useState } from "react";
import {
    Mail,
    Users,
    Trash2,
    RefreshCw,
    Search,
    CalendarDays,
    Download,
} from "lucide-react";

import api from "../services/api";
import "./AdminNewsletter.css";

function AdminNewsletter() {
    const [subscribers, setSubscribers] = useState([]);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [error, setError] = useState("");

    const fetchSubscribers = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/newsletter");

            setSubscribers(response.data.subscribers || []);
            setTotal(response.data.total || 0);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load newsletter subscribers."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSubscribers();
    }, []);

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this subscriber?"
        );

        if (!confirmDelete) return;

        try {
            await api.delete(`/newsletter/${id}`);
            fetchSubscribers();
        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Unable to delete subscriber."
            );
        }
    };

    const filteredSubscribers = subscribers.filter((subscriber) =>
        subscriber.email?.toLowerCase().includes(search.toLowerCase())
    );

    const exportCSV = () => {
        if (!subscribers.length) {
            alert("No subscribers available to export.");
            return;
        }

        const rows = [
            ["Email", "Status", "Subscribed Date"],
            ...subscribers.map((subscriber) => [
                subscriber.email,
                subscriber.status,
                new Date(subscriber.subscribedAt || subscriber.createdAt)
                    .toLocaleDateString(),
            ]),
        ];

        const csv = rows
            .map((row) =>
                row.map((value) =>
                    `"${String(value ?? "").replace(/"/g, '""')}"`
                ).join(",")
            )
            .join("\n");

        const blob = new Blob(["\uFEFF" + csv], {
            type: "text/csv;charset=utf-8;",
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "newsletter-subscribers.csv";
        link.click();

        URL.revokeObjectURL(url);
    };

    return (
        <div className="admin-newsletter-page">

            <div className="admin-newsletter-header">
                <div>
                    <span className="admin-newsletter-eyebrow">
                        MARKETING MANAGEMENT
                    </span>

                    <h1>Newsletter Subscribers</h1>

                    <p>
                        Manage your email subscribers and grow your audience.
                    </p>
                </div>

                <div className="admin-newsletter-actions">
                    <button
                        className="newsletter-refresh-btn"
                        onClick={fetchSubscribers}
                    >
                        <RefreshCw size={17} />
                        Refresh
                    </button>

                    <button
                        className="newsletter-export-btn"
                        onClick={exportCSV}
                    >
                        <Download size={17} />
                        Export CSV
                    </button>
                </div>
            </div>

            <div className="newsletter-stats-grid">
                <div className="newsletter-stat-card">
                    <div className="newsletter-stat-icon">
                        <Users size={23} />
                    </div>

                    <div>
                        <span>Total Subscribers</span>
                        <h2>{total}</h2>
                    </div>
                </div>

                <div className="newsletter-stat-card">
                    <div className="newsletter-stat-icon purple">
                        <Mail size={23} />
                    </div>

                    <div>
                        <span>Active Subscribers</span>
                        <h2>
                            {subscribers.filter(
                                (item) => item.status === "Active"
                            ).length}
                        </h2>
                    </div>
                </div>
            </div>

            <div className="newsletter-table-card">

                <div className="newsletter-table-header">
                    <div>
                        <h2>Subscriber List</h2>
                        <p>All newsletter email subscriptions</p>
                    </div>

                    <div className="newsletter-search">
                        <Search size={18} />

                        <input
                            type="text"
                            placeholder="Search email..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                {error && (
                    <div className="newsletter-error">
                        {error}
                    </div>
                )}

                {loading ? (
                    <div className="newsletter-loading">
                        <RefreshCw className="newsletter-spin" size={25} />
                        <p>Loading subscribers...</p>
                    </div>
                ) : filteredSubscribers.length === 0 ? (
                    <div className="newsletter-empty">
                        <Mail size={40} />
                        <h3>No subscribers found</h3>
                        <p>
                            Newsletter subscriptions will appear here.
                        </p>
                    </div>
                ) : (
                    <div className="newsletter-table-wrapper">
                        <table className="newsletter-table">
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Email Address</th>
                                    <th>Status</th>
                                    <th>Subscribed Date</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredSubscribers.map((subscriber, index) => (
                                    <tr key={subscriber._id}>
                                        <td>{index + 1}</td>

                                        <td>
                                            <div className="newsletter-email-cell">
                                                <span className="newsletter-email-icon">
                                                    <Mail size={16} />
                                                </span>
                                                {subscriber.email}
                                            </div>
                                        </td>

                                        <td>
                                            <span
                                                className={`newsletter-status ${
                                                    subscriber.status === "Active"
                                                        ? "active"
                                                        : "unsubscribed"
                                                }`}
                                            >
                                                {subscriber.status}
                                            </span>
                                        </td>

                                        <td>
                                            <span className="newsletter-date">
                                                <CalendarDays size={15} />
                                                {new Date(
                                                    subscriber.subscribedAt ||
                                                    subscriber.createdAt
                                                ).toLocaleDateString()}
                                            </span>
                                        </td>

                                        <td>
                                            <button
                                                className="newsletter-delete-btn"
                                                onClick={() =>
                                                    handleDelete(subscriber._id)
                                                }
                                                title="Delete subscriber"
                                            >
                                                <Trash2 size={17} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

export default AdminNewsletter;

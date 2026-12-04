
import { useEffect, useMemo, useState } from "react";

import { Link, useNavigate, useLocation } from "react-router-dom";
import { exportInquiriesPDF } from "../utils/exportInquiriesPDF";
import api from "../services/api";
import "./AdminInquiries.css";

const statuses = ["New", "Contacted", "In Progress", "Completed"];

function AdminInquiries() {
    const navigate = useNavigate();
    const location = useLocation();

    const [inquiries, setInquiries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [activeFilter, setActiveFilter] = useState("All");
    const [selectedInquiry, setSelectedInquiry] = useState(null);
    const [updatingId, setUpdatingId] = useState("");
    const [deletingId, setDeletingId] = useState("");
    const [replyMessage, setReplyMessage] = useState("");
    const [sendingReply, setSendingReply] = useState(false);
    const [replySuccess, setReplySuccess] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const adminData = useMemo(() => {
        try {
            return JSON.parse(localStorage.getItem("adminData") || "{}");
        } catch {
            return {};
        }
    }, []);

    const fetchInquiries = async () => {
        try {
            setError("");
            setLoading(true);

            const response = await api.get("/inquiries");
            const payload = response.data;

            const list = Array.isArray(payload)
                ? payload
                : Array.isArray(payload.inquiries)
                    ? payload.inquiries
                    : Array.isArray(payload.data)
                        ? payload.data
                        : [];

            setInquiries(list);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load inquiries. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchInquiries();
    }, []);

    const logout = () => {
        localStorage.removeItem("adminToken");
        localStorage.removeItem("adminData");
        navigate("/admin/login");
    };

    const updateStatus = async (id, status) => {
        try {
            setUpdatingId(id);

            await api.put(`/inquiries/${id}`, { status });

            setInquiries((previous) =>
                previous.map((item) =>
                    item._id === id ? { ...item, status } : item
                )
            );

            setSelectedInquiry((previous) =>
                previous?._id === id ? { ...previous, status } : previous
            );
        } catch (err) {
            alert(err.response?.data?.message || "Status update failed.");
        } finally {
            setUpdatingId("");
        }
    };

    const deleteInquiry = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this inquiry?"
        );

        if (!confirmed) return;

        try {
            setDeletingId(id);

            await api.delete(`/inquiries/${id}`);

            setInquiries((previous) =>
                previous.filter((item) => item._id !== id)
            );

            if (selectedInquiry?._id === id) {
                setSelectedInquiry(null);
            }
        } catch (err) {
            alert(err.response?.data?.message || "Unable to delete inquiry.");
        } finally {
            setDeletingId("");
        }
    };
    const sendReply = async () => {
        if (!selectedInquiry || !replyMessage.trim()) {
            alert("Please write a reply first.");
            return;
        }

        try {
            setSendingReply(true);
            setReplySuccess("");

            await api.post(
                `/inquiries/${selectedInquiry._id}/reply`,
                { message: replyMessage }
            );

            setReplySuccess("Reply sent successfully!");
            setReplyMessage("");

            const response = await api.get(`/inquiries/${selectedInquiry._id}`);

            setSelectedInquiry(
                response.data.inquiry || response.data.data || response.data
            );

            await fetchInquiries();
        } catch (err) {
            alert(err.response?.data?.message || "Unable to send reply.");
        } finally {
            setSendingReply(false);
        }
    };

    const filteredInquiries = inquiries.filter((item) => {
        const query = search.toLowerCase();

        const matchesSearch = [
            item.name,
            item.email,
            item.phone,
            item.service,
        ]
            .filter(Boolean)
            .some((value) => String(value).toLowerCase().includes(query));

        const matchesStatus =
            activeFilter === "All" || item.status === activeFilter;

        return matchesSearch && matchesStatus;
    });

    const totalPages = Math.ceil(filteredInquiries.length / itemsPerPage);

    const paginatedInquiries = filteredInquiries.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const exportCSV = () => {
        const headers = [
            "Name",
            "Email",
            "Phone",
            "Service",
            "Budget",
            "Message",
            "Status",
            "Date",
        ];

        const rows = paginatedInquiries.map((item) => [
            item.name,
            item.email,
            item.phone,
            item.service,
            item.budget,
            item.message,
            item.status,
            formatDate(item.createdAt),
        ]);

        const escapeCSV = (value) =>
            `"${String(value ?? "").replace(/"/g, '""')}"`;

        const csvContent = [
            headers,
            ...rows,
        ]
            .map((row) => row.map(escapeCSV).join(","))
            .join("\n");

        const blob = new Blob(["\uFEFF" + csvContent], {
            type: "text/csv;charset=utf-8;",
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "ALLDMARKETING-Inquiries.csv";
        link.click();

        URL.revokeObjectURL(url);
    };

    const stats = [
        {
            label: "Total Inquiries",
            value: inquiries.length,
            filter: "All",
            icon: "▤",
            color: "blue",
        },
        {
            label: "New Inquiries",
            value: inquiries.filter((item) => item.status === "New").length,
            filter: "New",
            icon: "✦",
            color: "purple",
        },
        {
            label: "In Progress",
            value: inquiries.filter((item) => item.status === "In Progress").length,
            filter: "In Progress",
            icon: "◷",
            color: "orange",
        },
        {
            label: "Completed",
            value: inquiries.filter((item) => item.status === "Completed").length,
            filter: "Completed",
            icon: "✓",
            color: "green",
        },
    ];

    const formatDate = (date) => {
        if (!date) return "—";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    const getInitials = (name) => {
        return (name || "User")
            .trim()
            .split(" ")
            .map((part) => part[0])
            .join("")
            .slice(0, 2)
            .toUpperCase();
    };

    return (
        <div className="inq-layout">
            <aside className="inq-sidebar">
                <Link to="/admin/dashboard" className="inq-brand">
                    <span className="inq-brand-icon">A</span>
                    <span>
                        <strong>ALLDMARKETING</strong>
                        <small>ADMIN PANEL</small>
                    </span>
                </Link>

                <div className="inq-menu-label">MAIN MENU</div>

                <nav className="inq-navigation">
                    <Link to="/admin/dashboard" className="inq-nav-link">
                        <span>▦</span> Dashboard
                    </Link>


                    <Link
                        to="/admin/analytics"
                        className={`inq-nav-link ${location.pathname === "/admin/analytics" ? "active" : ""
                            }`}
                    >
                        <span>▥</span>
                        Analytics
                    </Link>

                </nav>

                <div className="inq-sidebar-bottom">
                    <div className="inq-help-box">
                        <div className="inq-help-icon">?</div>
                        <strong>Need Help?</strong>
                        <p>Contact our support team for assistance.</p>
                        <a href="mailto:support@alldmarketing.com">
                            Contact Support →
                        </a>
                    </div>

                    <Link to="/" className="inq-website-link">
                        ↗ Visit Website
                    </Link>

                    <button className="inq-logout" onClick={logout}>
                        ⇥ Logout
                    </button>
                </div>
            </aside>

            <main className="inq-main">
                <header className="inq-topbar">
                    <div>
                        <div className="inq-breadcrumb">Admin / Inquiries</div>
                        <h2>Inquiry Management</h2>
                    </div>

                    <div className="inq-admin-profile">
                        <div className="inq-avatar">
                            {getInitials(adminData.name || "Admin")}
                        </div>
                        <div>
                            <strong>{adminData.name || "Administrator"}</strong>
                            <small>Super Admin</small>
                        </div>
                    </div>
                </header>

                <section className="inq-content">
                    <div className="inq-page-heading">
                        <div>
                            <span className="inq-eyebrow">CUSTOMER RELATIONSHIP</span>
                            <h1>All Inquiries</h1>
                            <p>Manage and track all customer enquiries in one place.</p>
                        </div>

                        <button
                            className="inq-refresh-btn"
                            onClick={fetchInquiries}
                            disabled={loading}
                        >
                            ↻ {loading ? "Loading..." : "Refresh Data"}
                        </button>
                    </div>

                    <div className="inq-stats-grid">
                        {stats.map((stat) => (
                            <button
                                key={stat.label}
                                className={`inq-stat-card ${activeFilter === stat.filter ? "selected" : ""
                                    }`}
                                onClick={() => setActiveFilter(stat.filter)}
                            >
                                <div className="inq-stat-top">
                                    <span>{stat.label}</span>
                                    <span className={`inq-stat-icon ${stat.color}`}>
                                        {stat.icon}
                                    </span>
                                </div>
                                <strong>{stat.value}</strong>
                                <small>View {stat.label.toLowerCase()} →</small>
                            </button>
                        ))}
                    </div>

                    <div className="inq-table-panel">
                        <div className="inq-table-heading">
                            <div>
                                <h3>Customer Inquiries</h3>
                                <p>Review, manage and respond to customer requests.</p>
                            </div>

                            <span className="inq-total-badge">
                                {filteredInquiries.length} Records
                            </span>
                        </div>


                        <div className="inq-toolbar">
                            <div className="inq-search">
                                <span>⌕</span>
                                <input
                                    type="text"
                                    placeholder="Search name, email, phone or service..."
                                    value={search}
                                    onChange={(e) => {
                                        setSearch(e.target.value);
                                        setCurrentPage(1);
                                    }}
                                />
                            </div>

                            <div className="inq-export-actions">
                                <button className="inq-export-btn" onClick={exportCSV}>
                                    ↓ Export CSV
                                </button>

                                <button
                                    className="inq-export-btn inq-pdf-btn"
                                    onClick={() => exportInquiriesPDF(filteredInquiries)}
                                >
                                    ↓ Export PDF
                                </button>
                            </div>

                            <select
                                className="inq-filter-select"
                                value={activeFilter}
                                onChange={(e) => {
                                    setActiveFilter(e.target.value);
                                    setCurrentPage(1);
                                }}
                            >
                                <option value="All">All Status</option>
                                {statuses.map((status) => (
                                    <option key={status} value={status}>
                                        {status}
                                    </option>
                                ))}
                            </select>
                        </div>


                        {error && (
                            <div className="inq-error">
                                {error}
                                <button onClick={fetchInquiries}>Try Again</button>
                            </div>
                        )}

                        {loading ? (
                            <div className="inq-empty">
                                <div className="inq-loader"></div>
                                <p>Loading inquiries...</p>
                            </div>
                        ) : !error && filteredInquiries.length === 0 ? (
                            <div className="inq-empty">
                                <div className="inq-empty-icon">✉</div>
                                <h3>No inquiries found</h3>
                                <p>
                                    {search || activeFilter !== "All"
                                        ? "Try changing your search or filter."
                                        : "Customer inquiries will appear here when submitted."}
                                </p>
                            </div>
                        ) : (
                            <div className="inq-table-wrapper">
                                <table className="inq-table">
                                    <thead>
                                        <tr>
                                            <th>CUSTOMER</th>
                                            <th>SERVICE</th>
                                            <th>DATE</th>
                                            <th>STATUS</th>
                                            <th>ACTIONS</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {filteredInquiries.map((item) => (
                                            <tr key={item._id}>
                                                <td>
                                                    <div className="inq-customer">
                                                        <div className="inq-customer-avatar">
                                                            {getInitials(item.name)}
                                                        </div>
                                                        <div>
                                                            <strong>{item.name || "Unknown"}</strong>
                                                            <span>{item.email || "No email"}</span>
                                                            <span>{item.phone || "No phone"}</span>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td>
                                                    <span className="inq-service">
                                                        {item.service || "General Inquiry"}
                                                    </span>
                                                </td>

                                                <td className="inq-date">
                                                    {formatDate(item.createdAt)}
                                                </td>

                                                <td>
                                                    <select
                                                        className={`inq-status-select status-${(
                                                            item.status || "New"
                                                        )
                                                            .toLowerCase()
                                                            .replaceAll(" ", "-")}`}
                                                        value={statuses.includes(item.status) ? item.status : "New"}
                                                        disabled={updatingId === item._id}
                                                        onChange={(e) =>
                                                            updateStatus(item._id, e.target.value)
                                                        }
                                                    >
                                                        {statuses.map((status) => (
                                                            <option key={status} value={status}>
                                                                {status}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </td>

                                                <td>
                                                    <div className="inq-actions">
                                                        <button
                                                            className="inq-view-btn"
                                                            title="View details"
                                                            onClick={() => setSelectedInquiry(item)}
                                                        >
                                                            View
                                                        </button>

                                                        <button
                                                            className="inq-delete-btn"
                                                            title="Delete inquiry"
                                                            disabled={deletingId === item._id}
                                                            onClick={() => deleteInquiry(item._id)}
                                                        >
                                                            {deletingId === item._id ? "..." : "Delete"}
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        <div className="inq-table-footer">
                            <span>
                                Showing {filteredInquiries.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1}
                                {" - "}
                                {Math.min(currentPage * itemsPerPage, filteredInquiries.length)}
                                {" of "}
                                {filteredInquiries.length} inquiries
                            </span>

                            <div className="inq-pagination">
                                <button
                                    disabled={currentPage === 1}
                                    onClick={() => setCurrentPage((page) => page - 1)}
                                >
                                    Previous
                                </button>

                                <span>
                                    Page {currentPage} of {Math.max(totalPages, 1)}
                                </span>

                                <button
                                    disabled={currentPage >= totalPages || totalPages === 0}
                                    onClick={() => setCurrentPage((page) => page + 1)}
                                >
                                    Next
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {selectedInquiry && (
                <div
                    className="inq-modal-overlay"
                    onClick={() => setSelectedInquiry(null)}
                >
                    <div
                        className="inq-modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="inq-modal-header">
                            <div>
                                <span>INQUIRY DETAILS</span>
                                <h2>Customer Request</h2>
                            </div>
                            <button onClick={() => setSelectedInquiry(null)}>×</button>
                        </div>

                        <div className="inq-modal-body">
                            <div className="inq-detail-customer">
                                <div className="inq-customer-avatar large">
                                    {getInitials(selectedInquiry.name)}
                                </div>
                                <div>
                                    <h3>{selectedInquiry.name || "Unknown"}</h3>
                                    <p>Submitted on {formatDate(selectedInquiry.createdAt)}</p>
                                </div>
                            </div>

                            <div className="inq-detail-grid">
                                <div>
                                    <span>Email Address</span>
                                    <strong>{selectedInquiry.email || "—"}</strong>
                                </div>
                                <div>
                                    <span>Phone Number</span>
                                    <strong>{selectedInquiry.phone || "—"}</strong>
                                </div>
                                <div>
                                    <span>Service</span>
                                    <strong>{selectedInquiry.service || "General Inquiry"}</strong>
                                </div>
                                <div>
                                    <span>Budget</span>
                                    <strong>{selectedInquiry.budget || "Not specified"}</strong>
                                </div>
                            </div>

                            <div className="inq-message-box">
                                <span>CUSTOMER MESSAGE</span>
                                <p>{selectedInquiry.message || "No message provided."}</p>
                            </div>

                            <label className="inq-modal-status">
                                Update Inquiry Status
                                <select
                                    value={
                                        statuses.includes(selectedInquiry.status)
                                            ? selectedInquiry.status
                                            : "New"
                                    }
                                    disabled={updatingId === selectedInquiry._id}
                                    onChange={(e) =>
                                        updateStatus(selectedInquiry._id, e.target.value)
                                    }
                                >
                                    {statuses.map((status) => (
                                        <option key={status} value={status}>
                                            {status}
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <div className="inq-reply-box">
                                <h3>Reply to Customer</h3>

                                <textarea
                                    rows="5"
                                    placeholder="Write your professional reply here..."
                                    value={replyMessage}
                                    onChange={(e) => setReplyMessage(e.target.value)}
                                />

                                {replySuccess && (
                                    <p className="inq-reply-success">{replySuccess}</p>
                                )}

                                <button
                                    onClick={sendReply}
                                    disabled={sendingReply || !replyMessage.trim()}
                                >
                                    {sendingReply ? "Sending..." : "Send Email Reply"}
                                </button>
                            </div>

                            <div className="inq-history-box">
                                <div className="inq-history-heading">
                                    <div>
                                        <h3>Reply History</h3>
                                        <p>Previous email conversations with this customer</p>
                                    </div>

                                    <span>
                                        {selectedInquiry.replies?.length || 0} Replies
                                    </span>
                                </div>

                                {!selectedInquiry.replies ||
                                    selectedInquiry.replies.length === 0 ? (
                                    <div className="inq-history-empty">
                                        <span>✉</span>
                                        <p>No replies sent yet.</p>
                                    </div>
                                ) : (
                                    <div className="inq-history-list">
                                        {[...selectedInquiry.replies]
                                            .reverse()
                                            .map((reply, index) => (
                                                <div className="inq-history-item" key={index}>
                                                    <div className="inq-history-icon">↗</div>

                                                    <div className="inq-history-content">
                                                        <div className="inq-history-meta">
                                                            <strong>Admin Reply</strong>
                                                            <span>
                                                                {reply.sentAt
                                                                    ? new Date(reply.sentAt).toLocaleString("en-IN")
                                                                    : "Date unavailable"}
                                                            </span>
                                                        </div>

                                                        <p>{reply.message}</p>

                                                        <small>Sent by: {reply.sentBy || "Admin"}</small>
                                                    </div>
                                                </div>
                                            ))}
                                    </div>
                                )}
                            </div>


                        </div>



                        <div className="inq-modal-footer">
                            {selectedInquiry.email && (
                                <a href={`mailto:${selectedInquiry.email}`}>
                                    ✉ Reply by Email
                                </a>
                            )}
                            <button onClick={() => setSelectedInquiry(null)}>
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default AdminInquiries;

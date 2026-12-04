
import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  MessageSquare,
  BarChart3,
  FileText,
  LogOut,
  Globe,
  Bell,
  Plus,
  X,
  ArrowUpRight,
  Clock,
  Activity,
} from "lucide-react";
import { FolderKanban } from "lucide-react";
import { MessageSquareQuote } from "lucide-react";
import { Mail } from "lucide-react";
import { Settings } from "lucide-react";
import api from "../services/api";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);

  const location = useLocation();

  const adminData = JSON.parse(
    localStorage.getItem("adminData") || "{}"
  );

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/inquiries");
        setInquiries(response.data.inquiries || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load dashboard data."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const count = (status) =>
    inquiries.filter(
      (item) => (item.status || "New") === status
    ).length;

  const newNotifications = useMemo(() => {
    return [...inquiries]
      .filter((item) => (item.status || "New") === "New")
      .sort(
        (a, b) =>
          new Date(b.createdAt || 0) -
          new Date(a.createdAt || 0)
      )
      .slice(0, 5);
  }, [inquiries]);

  const activities = useMemo(() => {
    const items = [];

    inquiries.forEach((inquiry) => {
      const customer = inquiry.name || "A customer";

      const createdAt = inquiry.createdAt
        ? new Date(inquiry.createdAt)
        : null;

      const updatedAt = inquiry.updatedAt
        ? new Date(inquiry.updatedAt)
        : null;

      if (
        createdAt &&
        !Number.isNaN(createdAt.getTime())
      ) {
        items.push({
          id: `${inquiry._id}-created`,
          type: "new",
          title: "New inquiry received",
          description: `${customer} submitted an inquiry for ${inquiry.service || "General Inquiry"
            }.`,
          date: createdAt,
        });
      }

      if (
        createdAt &&
        updatedAt &&
        !Number.isNaN(updatedAt.getTime()) &&
        updatedAt.getTime() - createdAt.getTime() > 1000
      ) {
        items.push({
          id: `${inquiry._id}-updated`,
          type: "updated",
          title: "Inquiry updated",
          description: `${customer}'s inquiry status is now ${inquiry.status || "New"
            }.`,
          date: updatedAt,
        });
      }

      if (Array.isArray(inquiry.replies)) {
        inquiry.replies.forEach((reply, index) => {
          const replyDate = reply.createdAt
            ? new Date(reply.createdAt)
            : null;

          if (
            replyDate &&
            !Number.isNaN(replyDate.getTime())
          ) {
            items.push({
              id: `${inquiry._id}-reply-${index}`,
              type: "reply",
              title: "Admin reply sent",
              description: `A reply was sent to ${customer}.`,
              date: replyDate,
            });
          }
        });
      }
    });

    return items
      .sort((a, b) => b.date - a.date)
      .slice(0, 8);
  }, [inquiries]);

  const stats = [
    {
      title: "Total Inquiries",
      value: inquiries.length,
      icon: <MessageSquare size={21} />,
      color: "purple",
      note: "All customer requests",
    },
    {
      title: "New Inquiries",
      value: count("New"),
      icon: <Plus size={21} />,
      color: "blue",
      note: "Awaiting response",
    },
    {
      title: "In Progress",
      value: count("In Progress"),
      icon: <Clock size={21} />,
      color: "orange",
      note: "Currently being handled",
    },
    {
      title: "Completed",
      value: count("Completed"),
      icon: <Activity size={21} />,
      color: "green",
      note: "Successfully completed",
    },
  ];

  const getInitials = (name = "Admin") =>
    name
      .split(" ")
      .filter(Boolean)
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  const getStatusClass = (status) => {
    const value = (status || "New")
      .toLowerCase()
      .replace(/\s+/g, "-");

    return `status-badge status-${value}`;
  };

  const getTimeAgo = (date) => {
    if (!date) return "Date unavailable";

    const seconds = Math.floor(
      (Date.now() - new Date(date).getTime()) / 1000
    );

    if (!Number.isFinite(seconds) || seconds < 0) {
      return "Recently";
    }

    if (seconds < 60) return "Just now";
    if (seconds < 3600) {
      return `${Math.floor(seconds / 60)} min ago`;
    }
    if (seconds < 86400) {
      return `${Math.floor(seconds / 3600)} hours ago`;
    }
    if (seconds < 604800) {
      return `${Math.floor(seconds / 86400)} days ago`;
    }

    return new Date(date).toLocaleDateString("en-IN");
  };

  const logout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminData");
    window.location.href = "/admin/login";
  };

  const navItems = [
    {
      label: "Dashboard",
      path: "/admin/dashboard",
      icon: <LayoutDashboard size={19} />,
    },
    {
      label: "Inquiries",
      path: "/admin/inquiries",
      icon: <MessageSquare size={19} />,
      count: inquiries.length,
    },
    {
      label: "Analytics",
      path: "/admin/analytics",
      icon: <BarChart3 size={19} />,
    },
    {
      label: "Blog Management",
      path: "/admin/blogs",
      icon: <FileText size={19} />,
    },

    {
      label: "Portfolio Management",
      path: "/admin/portfolio",
      icon: <FolderKanban size={19} />,
    },
    {
      label: "Newsletter Subscribers",
      path: "/admin/newsletter",
      icon: <Mail size={19} />,
    },
    {
      label: "Account Settings",
      path: "/admin/settings",
      icon: <Settings size={19} />,
    }
  ];

  return (
    <div className="pro-admin-layout">

      {/* SIDEBAR */}
      <aside className="pro-sidebar">
        <Link to="/admin/dashboard" className="pro-brand">
          <span className="pro-brand-mark">A</span>

          <span>
            <strong>
              ALLD<span>MARKETING</span>
            </strong>
            <small>ADMIN CONSOLE</small>
          </span>
        </Link>

        <div className="pro-sidebar-label">
          WORKSPACE
        </div>

        <nav className="pro-sidebar-nav">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`pro-nav-link ${location.pathname === item.path ? "active" : ""
                }`}
            >
              <span className="pro-nav-icon">
                {item.icon}
              </span>

              <span className="pro-nav-text">
                {item.label}
              </span>

              {item.count !== undefined && (
                <span className="pro-nav-count">
                  {item.count}
                </span>
              )}
            </Link>
          ))}
        </nav>

        <div className="pro-sidebar-bottom">
          <div className="pro-help-card">
            <div className="pro-help-icon">
              <Globe size={19} />
            </div>

            <strong>Need assistance?</strong>

            <p>
              Manage your business growth from one place.
            </p>

            <Link
              to="/admin/portfolio"
              className="pro-quick-card"
            >
              <div className="pro-quick-icon purple">
                <FolderKanban size={21} />
              </div>

              <div>
                <strong>Manage Portfolio</strong>
                <p>Add and showcase your projects</p>
              </div>

              <span className="pro-quick-arrow">→</span>
            </Link>

            <Link to="/">
              Visit Website <ArrowUpRight size={14} />
            </Link>
          </div>

          <button className="pro-logout" onClick={logout}>
            <LogOut size={18} />
            Sign out
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="pro-main">

        {/* TOPBAR */}
        <header className="pro-topbar">
          <div className="pro-breadcrumb">
            Workspace <span>/</span> Dashboard
          </div>

          <div className="pro-topbar-right">

            <div className="pro-notification-wrapper">
              <button
                className="pro-notification-btn"
                onClick={() =>
                  setShowNotifications(!showNotifications)
                }
                aria-label="Show notifications"
              >
                <Bell size={19} />

                {newNotifications.length > 0 && (
                  <span className="pro-notification-count">
                    {newNotifications.length}
                  </span>
                )}
              </button>

              {showNotifications && (
                <div className="pro-notification-dropdown">
                  <div className="pro-notification-header">
                    <div>
                      <strong>Notifications</strong>
                      <p>
                        {newNotifications.length} new inquiries
                      </p>
                    </div>

                    <button
                      onClick={() => setShowNotifications(false)}
                      aria-label="Close notifications"
                    >
                      <X size={17} />
                    </button>
                  </div>

                  {newNotifications.length === 0 ? (
                    <div className="pro-notification-empty">
                      <span>✓</span>
                      <strong>You're all caught up!</strong>
                      <p>No new inquiries available.</p>
                    </div>
                  ) : (
                    <div className="pro-notification-list">
                      {newNotifications.map((item) => (
                        <Link
                          to="/admin/inquiries"
                          className="pro-notification-item"
                          key={item._id}
                          onClick={() =>
                            setShowNotifications(false)
                          }
                        >
                          <div className="pro-notification-avatar">
                            {(item.name || "C")
                              .charAt(0)
                              .toUpperCase()}
                          </div>

                          <div className="pro-notification-details">
                            <strong>
                              {item.name || "New Customer"}
                            </strong>

                            <p>
                              New inquiry ·{" "}
                              {item.service || "General Inquiry"}
                            </p>

                            <small>
                              {getTimeAgo(item.createdAt)}
                            </small>
                          </div>

                          <span className="pro-notification-dot" />
                        </Link>
                      ))}
                    </div>
                  )}

                  <Link
                    to="/admin/inquiries"
                    className="pro-notification-footer"
                    onClick={() => setShowNotifications(false)}
                  >
                    View all inquiries →
                  </Link>
                </div>
              )}
            </div>

            <div className="pro-topbar-user">
              <div className="pro-user-info">
                <strong>
                  {adminData.name || "Administrator"}
                </strong>
                <span>Super Admin</span>
              </div>

              <div className="pro-avatar">
                {getInitials(adminData.name)}
              </div>
            </div>

          </div>
        </header>

        <div className="pro-content">

          {/* WELCOME */}
          <section className="pro-welcome">
            <div>
              <span className="pro-eyebrow">
                OVERVIEW
              </span>

              <h1>Dashboard</h1>

              <p>
                Welcome back, {adminData.name || "Admin"}.
                Here's what's happening with your business today.
              </p>
            </div>

            <Link
              to="/admin/inquiries"
              className="pro-primary-btn"
            >
              <Plus size={18} />
              Manage Inquiries
            </Link>
          </section>

          {error && (
            <div className="pro-error">
              {error}

              <button onClick={() => window.location.reload()}>
                Retry
              </button>
            </div>
          )}

          {/* STATS */}
          <section className="pro-stats-grid">
            {stats.map((stat) => (
              <article
                className="pro-stat-card"
                key={stat.title}
              >
                <div className="pro-stat-top">
                  <span>{stat.title}</span>

                  <div className={`pro-stat-icon ${stat.color}`}>
                    {stat.icon}
                  </div>
                </div>

                <div className="pro-stat-value">
                  {loading ? "—" : stat.value}
                </div>

                <p>{stat.note}</p>
              </article>
            ))}
          </section>

          {/* ACTIVITY TIMELINE */}
          <section className="pro-activity-card">
            <div className="pro-activity-heading">
              <div>
                <span className="pro-eyebrow">
                  LATEST UPDATES
                </span>

                <h2>Recent Activity</h2>

                <p>
                  Stay updated with the latest customer activities.
                </p>
              </div>

              <span className="pro-activity-live">
                <span />
                Activity Feed
              </span>
            </div>

            {loading ? (
              <div className="pro-activity-empty">
                Loading activities...
              </div>
            ) : activities.length === 0 ? (
              <div className="pro-activity-empty">
                <Clock size={30} />
                <strong>No activity yet</strong>
                <p>Customer activities will appear here.</p>
              </div>
            ) : (
              <div className="pro-activity-list">
                {activities.map((activity) => (
                  <div
                    className="pro-activity-item"
                    key={activity.id}
                  >
                    <div
                      className={`pro-activity-icon ${activity.type}`}
                    >
                      {activity.type === "new"
                        ? "+"
                        : activity.type === "reply"
                          ? "✉"
                          : "↻"}
                    </div>

                    <div className="pro-activity-details">
                      <strong>{activity.title}</strong>
                      <p>{activity.description}</p>

                      <span>
                        {activity.date.toLocaleString("en-IN")}
                        {" · "}
                        {getTimeAgo(activity.date)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* RECENT INQUIRIES */}
          <section className="pro-table-card">
            <div className="pro-table-heading">
              <div>
                <h2>Recent Inquiries</h2>
                <p>
                  Keep track of your latest customer requests.
                </p>
              </div>

              <Link
                to="/admin/inquiries"
                className="pro-view-all"
              >
                View all inquiries →
              </Link>
            </div>

            {loading ? (
              <div className="pro-empty-state">
                Loading inquiries...
              </div>
            ) : inquiries.length === 0 ? (
              <div className="pro-empty-state">
                <div className="pro-empty-icon">▤</div>
                <strong>No inquiries yet</strong>
                <p>
                  New customer inquiries will appear here.
                </p>
              </div>
            ) : (
              <div className="pro-table-scroll">
                <table className="pro-table">
                  <thead>
                    <tr>
                      <th>Customer</th>
                      <th>Service</th>
                      <th>Email</th>
                      <th>Date received</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {inquiries.slice(0, 6).map((item) => (
                      <tr key={item._id}>
                        <td>
                          <div className="pro-customer">
                            <div className="pro-customer-avatar">
                              {getInitials(item.name)}
                            </div>

                            <strong>{item.name}</strong>
                          </div>
                        </td>

                        <td>
                          {item.service || "General Inquiry"}
                        </td>

                        <td>{item.email}</td>

                        <td>
                          {item.createdAt
                            ? new Date(
                              item.createdAt
                            ).toLocaleDateString("en-IN")
                            : "—"}
                        </td>

                        <td>
                          <span className={getStatusClass(item.status)}>
                            {item.status || "New"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* QUICK ACTIONS */}
          <section className="pro-quick-actions">
            <div className="pro-quick-heading">
              <div>
                <span className="pro-eyebrow">
                  SHORTCUTS
                </span>

                <h2>Quick Actions</h2>

                <p>
                  Access your important admin tools quickly.
                </p>
              </div>
            </div>

            <div className="pro-quick-grid">
              <Link
                to="/admin/inquiries"
                className="pro-quick-card"
              >
                <div className="pro-quick-icon purple">
                  <MessageSquare size={21} />
                </div>

                <div>
                  <strong>Manage Inquiries</strong>
                  <p>View and manage customer requests</p>
                </div>

                <span className="pro-quick-arrow">→</span>
              </Link>

              <Link
                to="/admin/analytics"
                className="pro-quick-card"
              >
                <div className="pro-quick-icon blue">
                  <BarChart3 size={21} />
                </div>

                <div>
                  <strong>View Analytics</strong>
                  <p>Check business performance</p>
                </div>

                <span className="pro-quick-arrow">→</span>
              </Link>

              <Link
                to="/admin/blogs"
                className="pro-quick-card"
              >
                <div className="pro-quick-icon orange">
                  <FileText size={21} />
                </div>

                <div>
                  <strong>Manage Blogs</strong>
                  <p>Create and publish articles</p>
                </div>

                <span className="pro-quick-arrow">→</span>
              </Link>

              <Link
                to="/"
                className="pro-quick-card"
              >
                <div className="pro-quick-icon green">
                  <Globe size={21} />
                </div>

                <div>
                  <strong>Visit Website</strong>
                  <p>Open your main business website</p>
                </div>

                <span className="pro-quick-arrow">→</span>
              </Link>
            </div>
          </section>

          <footer className="pro-footer">
            <span>
              © {new Date().getFullYear()} ALLDMARKETING
            </span>

            <span>
              Admin Console · All rights reserved
            </span>
          </footer>

        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;

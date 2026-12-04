
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Edit,
  Trash2,
  X,
  FolderKanban,
  ExternalLink,
  ArrowLeft,
  Save,
  RefreshCw,
} from "lucide-react";

import api from "../services/api";
import "./AdminPortfolio.css";

const initialForm = {
  title: "",
  category: "Development",
  description: "",
  image: "",
  tags: "",
  liveUrl: "",
  visual: "default",
  status: "Draft",
};

function AdminPortfolio() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchProjects = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/portfolio");
      setProjects(response.data.projects || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load portfolio projects. Please check your admin login."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const openAddForm = () => {
    setForm(initialForm);
    setEditingId(null);
    setShowForm(true);
    setError("");
    setSuccess("");
  };

  const handleEdit = (project) => {
    setForm({
      title: project.title || "",
      category: project.category || "Development",
      description: project.description || "",
      image: project.image || "",
      tags: (project.tags || []).join(", "),
      liveUrl: project.liveUrl || "",
      visual: project.visual || "default",
      status: project.status || "Draft",
    });

    setEditingId(project._id);
    setShowForm(true);
    setError("");
    setSuccess("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const payload = {
        ...form,
        tags: form.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
      };

      if (editingId) {
        await api.put(`/portfolio/${editingId}`, payload);
        setSuccess("Project updated successfully!");
      } else {
        await api.post("/portfolio", payload);
        setSuccess("Project created successfully!");
      }

      setForm(initialForm);
      setEditingId(null);
      setShowForm(false);

      await fetchProjects();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await api.delete(`/portfolio/${id}`);

      setSuccess("Project deleted successfully!");
      await fetchProjects();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete project."
      );
    }
  };

  const handleStatusChange = async (project, status) => {
    try {
      setError("");
      setSuccess("");

      await api.put(`/portfolio/${project._id}`, {
        status,
      });

      setProjects((prev) =>
        prev.map((item) =>
          item._id === project._id
            ? { ...item, status }
            : item
        )
      );

      setSuccess(`Project ${status.toLowerCase()} successfully!`);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to update project status."
      );
    }
  };

  return (
    <main className="admin-portfolio-page">
      <div className="admin-portfolio-container">

        <header className="admin-portfolio-header">
          <div>
            <Link to="/admin/dashboard" className="portfolio-back-link">
              <ArrowLeft size={16} />
              Back to Dashboard
            </Link>

            <span className="admin-portfolio-eyebrow">
              CONTENT MANAGEMENT
            </span>

            <h1>Portfolio Management</h1>

            <p>
              Manage your projects, showcase your work and control
              published portfolio content.
            </p>
          </div>

          <button
            className="portfolio-add-btn"
            onClick={openAddForm}
          >
            <Plus size={18} />
            Add New Project
          </button>
        </header>

        {error && (
          <div className="portfolio-alert error">
            {error}
          </div>
        )}

        {success && (
          <div className="portfolio-alert success">
            {success}
          </div>
        )}

        <section className="portfolio-admin-stats">
          <div className="portfolio-admin-stat">
            <div className="portfolio-stat-icon">
              <FolderKanban size={22} />
            </div>
            <div>
              <span>Total Projects</span>
              <h3>{projects.length}</h3>
            </div>
          </div>

          <div className="portfolio-admin-stat">
            <div className="portfolio-stat-icon published">
              <ExternalLink size={22} />
            </div>
            <div>
              <span>Published</span>
              <h3>
                {projects.filter((p) => p.status === "Published").length}
              </h3>
            </div>
          </div>

          <div className="portfolio-admin-stat">
            <div className="portfolio-stat-icon draft">
              <Edit size={22} />
            </div>
            <div>
              <span>Drafts</span>
              <h3>
                {projects.filter((p) => p.status === "Draft").length}
              </h3>
            </div>
          </div>
        </section>

        {showForm && (
          <section className="portfolio-form-section">
            <div className="portfolio-form-heading">
              <div>
                <span>{editingId ? "UPDATE PROJECT" : "NEW PROJECT"}</span>
                <h2>{editingId ? "Edit Project" : "Add New Project"}</h2>
              </div>

              <button
                type="button"
                className="portfolio-close-btn"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                  setForm(initialForm);
                }}
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="portfolio-form-grid">

                <div className="portfolio-field">
                  <label>Project Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Enter project title"
                    required
                  />
                </div>

                <div className="portfolio-field">
                  <label>Category *</label>
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="Marketing">Marketing</option>
                    <option value="Development">Development</option>
                    <option value="Automation">Automation</option>
                    <option value="Design">Design</option>
                    <option value="Analytics">Analytics</option>
                    <option value="Technology">Technology</option>
                  </select>
                </div>

                <div className="portfolio-field full">
                  <label>Description *</label>
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Describe your project..."
                    rows="4"
                    required
                  />
                </div>

                <div className="portfolio-field full">
                  <label>Project Image URL</label>
                  <input
                    type="url"
                    name="image"
                    value={form.image}
                    onChange={handleChange}
                    placeholder="https://example.com/project-image.jpg"
                  />

                  {form.image && (
                    <div className="portfolio-image-preview">
                      <img
                        src={form.image}
                        alt="Project preview"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                        onLoad={(e) => {
                          e.currentTarget.style.display = "block";
                        }}
                      />
                    </div>
                  )}
                </div>

                <div className="portfolio-field">
                  <label>Technologies / Tags</label>
                  <input
                    type="text"
                    name="tags"
                    value={form.tags}
                    onChange={handleChange}
                    placeholder="React, Node.js, MongoDB"
                  />
                  <small>Separate tags with commas.</small>
                </div>

                <div className="portfolio-field">
                  <label>Live Project URL</label>
                  <input
                    type="url"
                    name="liveUrl"
                    value={form.liveUrl}
                    onChange={handleChange}
                    placeholder="https://yourproject.com"
                  />
                </div>

                <div className="portfolio-field">
                  <label>Visual Style</label>
                  <select
                    name="visual"
                    value={form.visual}
                    onChange={handleChange}
                  >
                    <option value="default">Default</option>
                    <option value="marketing">Marketing</option>
                    <option value="commerce">Commerce</option>
                    <option value="automation">Automation</option>
                    <option value="branding">Branding</option>
                    <option value="analytics">Analytics</option>
                    <option value="cloud">Cloud</option>
                  </select>
                </div>

                <div className="portfolio-field">
                  <label>Project Status</label>
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                  >
                    <option value="Draft">Draft</option>
                    <option value="Published">Published</option>
                  </select>
                </div>

              </div>

              <div className="portfolio-form-actions">
                <button
                  type="button"
                  className="portfolio-cancel-btn"
                  onClick={() => {
                    setShowForm(false);
                    setEditingId(null);
                    setForm(initialForm);
                  }}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="portfolio-save-btn"
                  disabled={saving}
                >
                  <Save size={17} />
                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Update Project"
                      : "Save Project"}
                </button>
              </div>
            </form>
          </section>
        )}

        <section className="portfolio-table-section">
          <div className="portfolio-table-heading">
            <div>
              <span>YOUR WORK</span>
              <h2>All Projects</h2>
            </div>

            <button
              className="portfolio-refresh-btn"
              onClick={fetchProjects}
              disabled={loading}
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>

          {loading ? (
            <div className="portfolio-loading">
              Loading projects...
            </div>
          ) : projects.length === 0 ? (
            <div className="portfolio-empty">
              <FolderKanban size={42} />
              <h3>No projects yet</h3>
              <p>Add your first portfolio project to get started.</p>
              <button onClick={openAddForm}>
                <Plus size={17} />
                Add Project
              </button>
            </div>
          ) : (
            <div className="portfolio-table-wrapper">
              <table className="portfolio-admin-table">
                <thead>
                  <tr>
                    <th>Project</th>
                    <th>Category</th>
                    <th>Tags</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {projects.map((project) => (
                    <tr key={project._id}>
                      <td>
                        <div className="portfolio-project-info">
                          {project.image ? (
                            <img
                              src={project.image}
                              alt={project.title}
                            />
                          ) : (
                            <div className="portfolio-project-placeholder">
                              <FolderKanban size={20} />
                            </div>
                          )}

                          <div>
                            <strong>{project.title}</strong>
                            <small>
                              {project.description?.slice(0, 65)}
                              {project.description?.length > 65 ? "..." : ""}
                            </small>
                          </div>
                        </div>
                      </td>

                      <td>{project.category}</td>

                      <td>
                        <div className="portfolio-table-tags">
                          {(project.tags || []).slice(0, 3).map((tag) => (
                            <span key={tag}>{tag}</span>
                          ))}
                        </div>
                      </td>

                      <td>
                        <select
                          className={`portfolio-status-select ${project.status === "Published"
                              ? "is-published"
                              : "is-draft"
                            }`}
                          value={project.status}
                          onChange={(e) =>
                            handleStatusChange(project, e.target.value)
                          }
                        >
                          <option value="Draft">Draft</option>
                          <option value="Published">Published</option>
                        </select>
                      </td>

                      <td>
                        <div className="portfolio-action-buttons">
                          <button
                            className="portfolio-edit-btn"
                            onClick={() => handleEdit(project)}
                            title="Edit project"
                          >
                            <Edit size={17} />
                          </button>

                          <button
                            className="portfolio-delete-btn"
                            onClick={() => handleDelete(project._id)}
                            title="Delete project"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

      </div>
    </main>
  );
}

export default AdminPortfolio;

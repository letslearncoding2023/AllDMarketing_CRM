
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Edit,
  Trash2,
  X,
  FileText,
  ArrowLeft,
  Eye,
} from "lucide-react";

import api from "../services/api";
import "./AdminBlogs.css";

const initialForm = {
  title: "",
  excerpt: "",
  content: "",
  image: "",
  category: "Digital Marketing",
  author: "ALLDMARKETING",
  status: "Draft",
};

function AdminBlogs() {
  const [blogs, setBlogs] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/blogs");
      setBlogs(response.data.blogs || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load blogs."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const openCreateForm = () => {
    setEditingId(null);
    setForm(initialForm);
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  const openEditForm = (blog) => {
    setEditingId(blog._id);

    setForm({
      title: blog.title || "",
      excerpt: blog.excerpt || "",
      content: blog.content || "",
      image: blog.image || "",
      category: blog.category || "General",
      author: blog.author || "ALLDMARKETING",
      status: blog.status || "Draft",
    });

    setError("");
    setSuccess("");
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      if (editingId) {
        await api.put(`/blogs/${editingId}`, form);
        setSuccess("Blog updated successfully!");
      } else {
        await api.post("/blogs", form);
        setSuccess("Blog created successfully!");
      }

      setShowForm(false);
      setEditingId(null);
      setForm(initialForm);

      await fetchBlogs();
    } catch (err) {
      setError(
        err.response?.data?.message || "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (!confirmed) return;

    try {
      setError("");
      await api.delete(`/blogs/${id}`);
      setSuccess("Blog deleted successfully!");
      await fetchBlogs();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete blog."
      );
    }
  };

  const handleStatusChange = async (blog, status) => {
    try {
      setError("");
      await api.put(`/blogs/${blog._id}`, {
        ...blog,
        status,
      });

      setSuccess(`Blog ${status.toLowerCase()} successfully!`);
      await fetchBlogs();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update status."
      );
    }
  };

  return (
    <div className="admin-blogs-page">
      <div className="admin-blogs-container">

        <div className="admin-blogs-top">
          <div>
            <Link to="/admin/dashboard" className="admin-blogs-back">
              <ArrowLeft size={17} /> Dashboard
            </Link>

            <h1>Blog Management</h1>
            <p>Create, edit and manage your website articles.</p>
          </div>

          <button
            className="admin-blog-create-btn"
            onClick={openCreateForm}
          >
            <Plus size={19} /> Create New Blog
          </button>
        </div>

        {error && <div className="admin-blog-alert error">{error}</div>}
        {success && (
          <div className="admin-blog-alert success">{success}</div>
        )}

        <div className="admin-blog-stats">
          <div className="admin-blog-stat">
            <FileText size={23} />
            <div>
              <h3>{blogs.length}</h3>
              <p>Total Blogs</p>
            </div>
          </div>

          <div className="admin-blog-stat">
            <Eye size={23} />
            <div>
              <h3>{blogs.filter((b) => b.status === "Published").length}</h3>
              <p>Published</p>
            </div>
          </div>

          <div className="admin-blog-stat">
            <Edit size={23} />
            <div>
              <h3>{blogs.filter((b) => b.status === "Draft").length}</h3>
              <p>Drafts</p>
            </div>
          </div>
        </div>

        {showForm && (
          <div className="admin-blog-form-card">
            <div className="admin-blog-form-heading">
              <div>
                <h2>{editingId ? "Edit Blog" : "Create New Blog"}</h2>
                <p>Enter your article information below.</p>
              </div>

              <button
                type="button"
                className="admin-blog-close"
                onClick={() => setShowForm(false)}
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="admin-blog-form-grid">
                <label>
                  Blog Title *
                  <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Enter blog title"
                    required
                  />
                </label>

                <label>
                  Category
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                  >
                    <option>Digital Marketing</option>
                    <option>AI & Automation</option>
                    <option>SEO</option>
                    <option>Branding</option>
                    <option>Development</option>
                    <option>Analytics</option>
                    <option>Technology</option>
                    <option>General</option>
                  </select>
                </label>

                <label className="full-width">
                  Short Description *
                  <textarea
                    name="excerpt"
                    value={form.excerpt}
                    onChange={handleChange}
                    placeholder="Write a short blog description"
                    rows="3"
                    required
                  />
                </label>

                <label className="full-width">
                  Blog Content *
                  <textarea
                    name="content"
                    value={form.content}
                    onChange={handleChange}
                    placeholder="Write your complete blog content..."
                    rows="10"
                    required
                  />
                </label>

                <label className="full-width">
                  Blog Image URL
                  <input
                    name="image"
                    type="url"
                    value={form.image}
                    onChange={handleChange}
                    placeholder="https://example.com/image.jpg"
                  />
                </label>

                <label>
                  Author
                  <input
                    name="author"
                    value={form.author}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  Blog Status
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                  >
                    <option value="Draft">Draft</option>
                    <option value="Published">Published</option>
                  </select>
                </label>
              </div>

              <div className="admin-blog-form-actions">
                <button
                  type="button"
                  className="admin-blog-cancel-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="admin-blog-save-btn"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingId
                    ? "Update Blog"
                    : "Save Blog"}
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="admin-blog-list-card">
          <div className="admin-blog-list-heading">
            <h2>All Articles</h2>
            <span>{blogs.length} Articles</span>
          </div>

          {loading ? (
            <p className="admin-blog-empty">Loading blogs...</p>
          ) : blogs.length === 0 ? (
            <div className="admin-blog-empty">
              <FileText size={40} />
              <h3>No blogs found</h3>
              <p>Create your first blog to get started.</p>
            </div>
          ) : (
            <div className="admin-blog-table-wrapper">
              <table className="admin-blog-table">
                <thead>
                  <tr>
                    <th>Article</th>
                    <th>Category</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {blogs.map((blog) => (
                    <tr key={blog._id}>
                      <td>
                        <div className="admin-blog-article">
                          {blog.image ? (
                            <img src={blog.image} alt="" />
                          ) : (
                            <div className="admin-blog-placeholder">
                              <FileText size={22} />
                            </div>
                          )}

                          <div>
                            <strong>{blog.title}</strong>
                            <p>{blog.author || "ALLDMARKETING"}</p>
                          </div>
                        </div>
                      </td>

                      <td>{blog.category}</td>

                      <td>
                        <select
                          className={`admin-blog-status ${blog.status === "Published" ? "published" : "draft"}`}
                          value={blog.status}
                          onChange={(e) =>
                            handleStatusChange(blog, e.target.value)
                          }
                        >
                          <option value="Draft">Draft</option>
                          <option value="Published">Published</option>
                        </select>
                      </td>

                      <td>
                        <div className="admin-blog-actions">
                          <button
                            title="Edit Blog"
                            onClick={() => openEditForm(blog)}
                          >
                            <Edit size={17} />
                          </button>

                          {blog.status === "Published" && (
                            <Link
                              title="View Blog"
                              to={`/blog/${blog.slug}`}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <Eye size={17} />
                            </Link>
                          )}

                          <button
                            title="Delete Blog"
                            className="delete"
                            onClick={() => handleDelete(blog._id)}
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
        </div>

      </div>
    </div>
  );
}

export default AdminBlogs;

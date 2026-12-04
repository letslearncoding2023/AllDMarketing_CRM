
import { useEffect, useState } from "react";
import {
  Plus,
  Edit,
  Trash2,
  X,
  Star,
  MessageSquareQuote,
  RefreshCw,
  Save,
} from "lucide-react";

import api from "../services/api";
import "./AdminTestimonials.css";

const emptyForm = {
  name: "",
  designation: "",
  company: "",
  message: "",
  rating: 5,
  image: "",
  status: "Published",
};

function AdminTestimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const fetchTestimonials = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/testimonials");
      setTestimonials(response.data.testimonials || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load testimonials."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
    setNotice("");
  };

  const openEditForm = (item) => {
    setEditingId(item._id);
    setForm({
      name: item.name || "",
      designation: item.designation || "",
      company: item.company || "",
      message: item.message || "",
      rating: item.rating || 5,
      image: item.image || "",
      status: item.status || "Published",
    });
    setShowForm(true);
    setNotice("");
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "rating" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setNotice("");

      if (editingId) {
        await api.put(`/testimonials/${editingId}`, form);
        setNotice("Testimonial updated successfully.");
      } else {
        await api.post("/testimonials", form);
        setNotice("Testimonial added successfully.");
      }

      closeForm();
      await fetchTestimonials();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save testimonial."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this testimonial?"
    );

    if (!confirmed) return;

    try {
      setError("");
      await api.delete(`/testimonials/${id}`);
      setNotice("Testimonial deleted successfully.");
      await fetchTestimonials();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete testimonial."
      );
    }
  };

  const handleStatusChange = async (item) => {
    const newStatus =
      item.status === "Published" ? "Draft" : "Published";

    try {
      await api.put(`/testimonials/${item._id}`, {
        status: newStatus,
      });

      setNotice(`Testimonial moved to ${newStatus}.`);
      await fetchTestimonials();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to update status."
      );
    }
  };

  const publishedCount = testimonials.filter(
    (item) => item.status === "Published"
  ).length;

  const draftCount = testimonials.filter(
    (item) => item.status === "Draft"
  ).length;

  return (
    <main className="admin-testimonials">
      <div className="at-header">
        <div>
          <span className="at-eyebrow">CONTENT MANAGEMENT</span>
          <h1>Testimonials</h1>
          <p>Manage customer feedback and reviews.</p>
        </div>

        <div className="at-header-actions">
          <button
            className="at-refresh-btn"
            onClick={fetchTestimonials}
            disabled={loading}
          >
            <RefreshCw size={17} /> Refresh
          </button>

          <button className="at-add-btn" onClick={openAddForm}>
            <Plus size={18} /> Add Testimonial
          </button>
        </div>
      </div>

      {error && <div className="at-alert error">{error}</div>}
      {notice && <div className="at-alert success">{notice}</div>}

      <div className="at-stats">
        <div className="at-stat-card">
          <div className="at-stat-icon purple">
            <MessageSquareQuote size={22} />
          </div>
          <div>
            <span>Total Reviews</span>
            <h2>{testimonials.length}</h2>
          </div>
        </div>

        <div className="at-stat-card">
          <div className="at-stat-icon green">
            <Star size={22} />
          </div>
          <div>
            <span>Published</span>
            <h2>{publishedCount}</h2>
          </div>
        </div>

        <div className="at-stat-card">
          <div className="at-stat-icon orange">
            <Edit size={22} />
          </div>
          <div>
            <span>Drafts</span>
            <h2>{draftCount}</h2>
          </div>
        </div>
      </div>

      {showForm && (
        <div className="at-modal-overlay">
          <div className="at-modal">
            <div className="at-modal-header">
              <div>
                <h2>
                  {editingId ? "Edit Testimonial" : "Add Testimonial"}
                </h2>
                <p>Enter customer review details below.</p>
              </div>

              <button
                type="button"
                className="at-close-btn"
                onClick={closeForm}
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="at-form-grid">
                <div className="at-field">
                  <label>Customer Name *</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter customer name"
                    required
                  />
                </div>

                <div className="at-field">
                  <label>Designation</label>
                  <input
                    name="designation"
                    value={form.designation}
                    onChange={handleChange}
                    placeholder="e.g. Founder"
                  />
                </div>

                <div className="at-field">
                  <label>Company</label>
                  <input
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Company name"
                  />
                </div>

                <div className="at-field">
                  <label>Rating</label>
                  <select
                    name="rating"
                    value={form.rating}
                    onChange={handleChange}
                  >
                    {[5, 4, 3, 2, 1].map((number) => (
                      <option key={number} value={number}>
                        {number} Stars
                      </option>
                    ))}
                  </select>
                </div>

                <div className="at-field full">
                  <label>Profile Image URL</label>
                  <input
                    name="image"
                    type="url"
                    value={form.image}
                    onChange={handleChange}
                    placeholder="https://example.com/photo.jpg"
                  />
                </div>

                <div className="at-field full">
                  <label>Customer Review *</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Write customer feedback..."
                    rows="5"
                    required
                  />
                </div>

                <div className="at-field">
                  <label>Publication Status</label>
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                  >
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                  </select>
                </div>
              </div>

              <div className="at-form-actions">
                <button
                  type="button"
                  className="at-cancel-btn"
                  onClick={closeForm}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="at-save-btn"
                  disabled={saving}
                >
                  <Save size={17} />
                  {saving ? "Saving..." : "Save Testimonial"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <section className="at-table-section">
        <div className="at-table-heading">
          <div>
            <h2>All Testimonials</h2>
            <p>Manage your customer reviews here.</p>
          </div>
          <span>{testimonials.length} Reviews</span>
        </div>

        {loading ? (
          <div className="at-empty">Loading testimonials...</div>
        ) : testimonials.length === 0 ? (
          <div className="at-empty">
            <MessageSquareQuote size={42} />
            <h3>No testimonials found</h3>
            <p>Add your first customer review to get started.</p>
            <button onClick={openAddForm}>
              <Plus size={17} /> Add Testimonial
            </button>
          </div>
        ) : (
          <div className="at-table-wrap">
            <table className="at-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Review</th>
                  <th>Rating</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {testimonials.map((item) => (
                  <tr key={item._id}>
                    <td>
                      <div className="at-customer">
                        {item.image ? (
                          <img src={item.image} alt={item.name} />
                        ) : (
                          <div className="at-avatar">
                            {item.name?.charAt(0)?.toUpperCase()}
                          </div>
                        )}

                        <div>
                          <strong>{item.name}</strong>
                          <span>
                            {[item.designation, item.company]
                              .filter(Boolean)
                              .join(" • ") || "Customer"}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td>
                      <p className="at-review">
                        {item.message}
                      </p>
                    </td>

                    <td>
                      <div className="at-rating">
                        <Star size={15} fill="currentColor" />
                        {item.rating}/5
                      </div>
                    </td>

                    <td>
                      <button
                        className={`at-status ${
                          item.status === "Published"
                            ? "published"
                            : "draft"
                        }`}
                        onClick={() => handleStatusChange(item)}
                      >
                        {item.status}
                      </button>
                    </td>

                    <td>
                      <div className="at-actions">
                        <button
                          className="edit"
                          title="Edit"
                          onClick={() => openEditForm(item)}
                        >
                          <Edit size={17} />
                        </button>

                        <button
                          className="delete"
                          title="Delete"
                          onClick={() => handleDelete(item._id)}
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
    </main>
  );
}

export default AdminTestimonials;

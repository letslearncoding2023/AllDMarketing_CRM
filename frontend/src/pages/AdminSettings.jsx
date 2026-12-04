
import { useEffect, useState } from "react";
import {
  User,
  Lock,
  Save,
  ShieldCheck,
  Settings,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import api from "../services/api";
import "./AdminSettings.css";

function AdminSettings() {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
  });

  const [password, setPassword] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(true);
  const [profileLoading, setProfileLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);

  const [message, setMessage] = useState({
    type: "",
    text: "",
  });

  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await api.get("/auth/profile");

      setProfile({
        name: response.data.admin.name || "",
        email: response.data.admin.email || "",
      });
    } catch (error) {
      setMessage({
        type: "error",
        text:
          error.response?.data?.message ||
          "Unable to load admin profile.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleProfileChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileLoading(true);
    setMessage({ type: "", text: "" });

    try {
      const response = await api.put("/auth/profile", profile);

      setProfile({
        name: response.data.admin.name,
        email: response.data.admin.email,
      });

      const storedAdmin = JSON.parse(
        localStorage.getItem("adminData") || "{}"
      );

      localStorage.setItem(
        "adminData",
        JSON.stringify({
          ...storedAdmin,
          ...response.data.admin,
        })
      );

      setMessage({
        type: "success",
        text: "Profile updated successfully!",
      });
    } catch (error) {
      setMessage({
        type: "error",
        text:
          error.response?.data?.message ||
          "Profile update failed.",
      });
    } finally {
      setProfileLoading(false);
    }
  };

  const handlePasswordChange = (e) => {
    setPassword({
      ...password,
      [e.target.name]: e.target.value,
    });
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPasswordLoading(true);
    setMessage({ type: "", text: "" });

    try {
      const response = await api.put(
        "/auth/change-password",
        password
      );

      setPassword({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      setMessage({
        type: "success",
        text:
          response.data.message ||
          "Password changed successfully. Please login again.",
      });
    } catch (error) {
      setMessage({
        type: "error",
        text:
          error.response?.data?.message ||
          "Password change failed.",
      });
    } finally {
      setPasswordLoading(false);
    }
  };

  const togglePassword = (field) => {
    setShowPasswords((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  if (loading) {
    return <div className="settings-loading">Loading settings...</div>;
  }

  return (
    <div className="admin-settings-page">
      <div className="settings-heading">
        <div>
          <span className="settings-eyebrow">
            ADMIN CONTROL PANEL
          </span>
          <h1>Account Settings</h1>
          <p>Manage your profile and account security.</p>
        </div>

        <div className="settings-heading-icon">
          <Settings size={28} />
        </div>
      </div>

      {message.text && (
        <div className={`settings-alert ${message.type}`}>
          {message.type === "success" ? (
            <CheckCircle size={19} />
          ) : (
            <AlertCircle size={19} />
          )}
          <span>{message.text}</span>
        </div>
      )}

      <div className="settings-grid">
        <section className="settings-card">
          <div className="settings-card-heading">
            <div className="settings-icon blue">
              <User size={22} />
            </div>
            <div>
              <h2>Profile Information</h2>
              <p>Update your personal account details.</p>
            </div>
          </div>

          <form onSubmit={handleProfileSubmit}>
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              value={profile.name}
              onChange={handleProfileChange}
              placeholder="Enter your name"
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={profile.email}
              onChange={handleProfileChange}
              placeholder="Enter your email"
              required
            />

            <div className="settings-account-info">
              <ShieldCheck size={18} />
              <span>Administrator account</span>
            </div>

            <button
              className="settings-submit-btn"
              type="submit"
              disabled={profileLoading}
            >
              <Save size={18} />
              {profileLoading ? "Saving..." : "Save Profile"}
            </button>
          </form>
        </section>

        <section className="settings-card">
          <div className="settings-card-heading">
            <div className="settings-icon purple">
              <Lock size={22} />
            </div>
            <div>
              <h2>Change Password</h2>
              <p>Keep your administrator account secure.</p>
            </div>
          </div>

          <form onSubmit={handlePasswordSubmit}>
            <label>Current Password</label>
            <div className="settings-password-wrap">
              <input
                type={showPasswords.current ? "text" : "password"}
                name="currentPassword"
                value={password.currentPassword}
                onChange={handlePasswordChange}
                placeholder="Enter current password"
                required
              />
              <button
                type="button"
                onClick={() => togglePassword("current")}
                aria-label="Toggle current password visibility"
              >
                {showPasswords.current ? <EyeOff /> : <Eye />}
              </button>
            </div>

            <label>New Password</label>
            <div className="settings-password-wrap">
              <input
                type={showPasswords.new ? "text" : "password"}
                name="newPassword"
                value={password.newPassword}
                onChange={handlePasswordChange}
                placeholder="Minimum 8 characters"
                minLength={8}
                required
              />
              <button
                type="button"
                onClick={() => togglePassword("new")}
                aria-label="Toggle new password visibility"
              >
                {showPasswords.new ? <EyeOff /> : <Eye />}
              </button>
            </div>

            <label>Confirm New Password</label>
            <div className="settings-password-wrap">
              <input
                type={showPasswords.confirm ? "text" : "password"}
                name="confirmPassword"
                value={password.confirmPassword}
                onChange={handlePasswordChange}
                placeholder="Confirm new password"
                minLength={8}
                required
              />
              <button
                type="button"
                onClick={() => togglePassword("confirm")}
                aria-label="Toggle confirm password visibility"
              >
                {showPasswords.confirm ? <EyeOff /> : <Eye />}
              </button>
            </div>

            <div className="settings-password-note">
              Use at least 8 characters for your new password.
            </div>

            <button
              className="settings-submit-btn password-btn"
              type="submit"
              disabled={passwordLoading}
            >
              <Lock size={18} />
              {passwordLoading ? "Updating..." : "Update Password"}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}

export default AdminSettings;

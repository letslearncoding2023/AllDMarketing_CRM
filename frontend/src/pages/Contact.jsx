
import { useState } from "react";
import { Link } from "react-router-dom";

import {
    ArrowRight,
    Mail,
    Phone,
    MapPin,
    Clock,
    Send,
    MessageCircle,
    Sparkles,
    CheckCircle,
    Globe,
    Loader2,
} from "lucide-react";

import api from "../services/api";
import SEO from "../components/SEO";
import "./Contact.css";

function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        service: "",
        budget: "",
        message: "",
    });

    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Business contact information
    const businessEmail = "info@alldmarketing.com";
    const businessPhone = "+919582430595";

    // Same Google Maps link used in Footer.jsx
    const locationLink =
        "https://maps.app.goo.gl/iXG34ftM3782ab6B8";

    // Contact details with working links
    const contactDetails = [
        {
            icon: Mail,
            title: "Email Us",
            value: businessEmail,
            description: "Send us your project details",
            action: "Send Email",
            href: `mailto:${businessEmail}`,
        },
        {
            icon: Phone,
            title: "Call Us",
            value: "+91 9582430595",
            description: "Mon - Sat, 9 AM - 6 PM",
            action: "Call Now",
            href: `tel:${businessPhone}`,
        },
        {
            icon: MapPin,
            title: "Our Location",
            value: "India",
            description: "Serving clients worldwide",
            action: "Open Google Maps",
            href: locationLink,
            external: true,
        },
    ];

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

        setSuccess(false);
        setError("");
    };

    // Submit inquiry to backend and save in MongoDB
    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setSuccess(false);
        setError("");

        try {
            const response = await api.post("/inquiries", formData);

            if (response.data.success === false) {
                throw new Error(
                    response.data.message ||
                    "Unable to submit your inquiry"
                );
            }

            setSuccess(true);

            setFormData({
                name: "",
                email: "",
                phone: "",
                service: "",
                budget: "",
                message: "",
            });
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <SEO
                title="Contact Us | ALLDMARKETING - Start Your Digital Growth"
                description="Contact ALLDMARKETING for digital marketing, SEO, web development, AI automation and branding services. Tell us about your project and get expert guidance."
                keywords="Contact ALLDMARKETING, Digital Marketing Agency Contact, Web Development Services, SEO Consultation, AI Automation Services, Start a Project"
                url="https://alldmarketing.com/contact"
            />

            <main className="contact-page">

                {/* HERO */}
                <section className="contact-hero">
                    <div className="contact-hero-glow"></div>

                    <div className="contact-hero-content">
                        <div className="contact-eyebrow">
                            <Sparkles size={15} />
                            LET'S CONNECT
                        </div>

                        <h1>
                            Let's build something
                            <br />
                            <span>extraordinary together.</span>
                        </h1>

                        <p>
                            Have an idea, a project or a business challenge?
                            Tell us about it. Our team is ready to help you
                            turn your vision into digital success.
                        </p>

                        <div className="contact-hero-points">
                            <span>
                                <CheckCircle size={17} />
                                Free Consultation
                            </span>

                            <span>
                                <CheckCircle size={17} />
                                Expert Guidance
                            </span>

                            <span>
                                <CheckCircle size={17} />
                                Quick Response
                            </span>
                        </div>
                    </div>

                    <div className="contact-hero-visual">
                        <div className="contact-visual-orbit orbit-a"></div>
                        <div className="contact-visual-orbit orbit-b"></div>

                        <div className="contact-visual-card">
                            <div className="contact-visual-icon">
                                <MessageCircle size={38} />
                            </div>

                            <span>YOUR NEXT BIG MOVE</span>

                            <h3>
                                Great ideas begin with a conversation.
                            </h3>

                            <div className="contact-visual-bottom">
                                <Globe size={19} />
                                <span>Let's grow globally</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CONTACT DETAILS */}
                <section className="contact-details-section">
                    <div className="contact-section-heading">
                        <span>GET IN TOUCH</span>
                        <h2>We'd love to hear from you</h2>
                        <p>
                            Choose the easiest way to connect with our team.
                        </p>
                    </div>

                    <div className="contact-details-grid">
                        {contactDetails.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <a
                                    className="contact-detail-card"
                                    key={index}
                                    href={item.href}
                                    target={
                                        item.external ? "_blank" : undefined
                                    }
                                    rel={
                                        item.external
                                            ? "noopener noreferrer"
                                            : undefined
                                    }
                                >
                                    <div className="contact-detail-icon">
                                        <Icon size={25} />
                                    </div>

                                    <h3>{item.title}</h3>

                                    <strong>{item.value}</strong>

                                    <p>{item.description}</p>

                                    <span className="contact-card-action">
                                        {item.action}
                                        <ArrowRight size={16} />
                                    </span>
                                </a>
                            );
                        })}
                    </div>
                </section>

                {/* CONTACT FORM */}
                <section className="contact-form-section">

                    <div className="contact-form-info">
                        <span className="contact-section-label">
                            START A PROJECT
                        </span>

                        <h2>
                            Tell us about your
                            <span> project.</span>
                        </h2>

                        <p>
                            Share a few details about your requirements.
                            We'll review your inquiry and get back to you
                            with the next steps.
                        </p>

                        <div className="contact-info-note">
                            <div className="contact-info-note-icon">
                                <Clock size={22} />
                            </div>

                            <div>
                                <strong>Quick response time</strong>
                                <span>
                                    We typically respond within 1 business day.
                                </span>
                            </div>
                        </div>

                        <div className="contact-info-note">
                            <div className="contact-info-note-icon">
                                <CheckCircle size={22} />
                            </div>

                            <div>
                                <strong>Focused on your goals</strong>
                                <span>
                                    We suggest solutions based on your
                                    business needs.
                                </span>
                            </div>
                        </div>

                        <div className="contact-form-decoration">
                            <Sparkles size={30} />
                        </div>
                    </div>

                    <form
                        className="contact-form"
                        onSubmit={handleSubmit}
                    >
                        <div className="contact-form-heading">
                            <h3>Send us a message</h3>
                            <p>Fields marked with * are required.</p>
                        </div>

                        <div className="contact-input-grid">

                            <div className="contact-field">
                                <label htmlFor="contact-name">
                                    Full Name *
                                </label>

                                <input
                                    id="contact-name"
                                    type="text"
                                    name="name"
                                    placeholder="Enter your full name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="contact-field">
                                <label htmlFor="contact-email">
                                    Email Address *
                                </label>

                                <input
                                    id="contact-email"
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="contact-field">
                                <label htmlFor="contact-phone">
                                    Phone Number
                                </label>

                                <input
                                    id="contact-phone"
                                    type="tel"
                                    name="phone"
                                    placeholder="+91 9582430595"
                                    value={formData.phone}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="contact-field">
                                <label htmlFor="contact-service">
                                    Interested Service *
                                </label>

                                <select
                                    id="contact-service"
                                    name="service"
                                    value={formData.service}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select a service</option>
                                    <option value="Digital Marketing">
                                        Digital Marketing
                                    </option>
                                    <option value="Web Development">
                                        Web Development
                                    </option>
                                    <option value="SEO">
                                        SEO Services
                                    </option>
                                    <option value="AI Automation">
                                        AI Automation
                                    </option>
                                    <option value="AI Agents & Chatbots">
                                        AI Agents & Chatbots
                                    </option>
                                    <option value="Branding & Design">
                                        Branding & Design
                                    </option>
                                    <option value="Video Production">
                                        Video Production
                                    </option>
                                    <option value="Data & Analytics">
                                        Data & Analytics
                                    </option>
                                    <option value="IT & Cloud Solutions">
                                        IT & Cloud Solutions
                                    </option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>

                            <div className="contact-field contact-field-full">
                                <label htmlFor="contact-budget">
                                    Project Budget
                                </label>

                                <select
                                    id="contact-budget"
                                    name="budget"
                                    value={formData.budget}
                                    onChange={handleChange}
                                >
                                    <option value="">Select your budget</option>
                                    <option value="Below ₹10,000">
                                        Below ₹10,000
                                    </option>
                                    <option value="₹10,000 - ₹25,000">
                                        ₹10,000 - ₹25,000
                                    </option>
                                    <option value="₹25,000 - ₹50,000">
                                        ₹25,000 - ₹50,000
                                    </option>
                                    <option value="₹50,000 - ₹1,00,000">
                                        ₹50,000 - ₹1,00,000
                                    </option>
                                    <option value="Above ₹1,00,000">
                                        Above ₹1,00,000
                                    </option>
                                </select>
                            </div>

                            <div className="contact-field contact-field-full">
                                <label htmlFor="contact-message">
                                    Tell us about your project *
                                </label>

                                <textarea
                                    id="contact-message"
                                    name="message"
                                    rows="5"
                                    placeholder="Describe your project, goals and requirements..."
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                ></textarea>
                            </div>
                        </div>

                        {success && (
                            <div className="contact-success">
                                <CheckCircle size={20} />
                                Your inquiry has been submitted successfully!
                            </div>
                        )}

                        {error && (
                            <div className="contact-error">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="contact-submit-button"
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <Loader2 size={18} />
                                    Submitting...
                                </>
                            ) : (
                                <>
                                    Send Message
                                    <Send size={18} />
                                </>
                            )}
                        </button>

                        <p className="contact-form-privacy">
                            <CheckCircle size={14} />
                            Your information will be handled with care.
                        </p>
                    </form>
                </section>

                {/* FINAL CTA */}
                <section className="contact-final-cta">
                    <div className="contact-final-icon">
                        <Sparkles size={27} />
                    </div>

                    <span>READY TO GET STARTED?</span>

                    <h2>
                        Let's turn your vision
                        <br />
                        <span>into reality.</span>
                    </h2>

                    <p>
                        The right strategy can change everything.
                        Let's make your next move count.
                    </p>

                    <Link
                        to="/services"
                        className="contact-final-button"
                    >
                        Explore Our Services
                        <ArrowRight size={19} />
                    </Link>
                </section>

            </main>
        </>
    );
}

export default Contact;

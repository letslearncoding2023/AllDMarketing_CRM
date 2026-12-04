
import "./Footer.css";
import { useState } from "react";
import { Link } from "react-router-dom";

import {
    ArrowUpRight,
    Mail,
    Phone,
    MapPin,
    Send,
    Loader2,
    Globe,
    Sparkles,
} from "lucide-react";

import { services } from "../data/services";
import api from "../services/api";

function Footer() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");

    const businessEmail = "info@alldmarketing.com";
    const businessPhone = "+919582430595";

    const locationLink =
        "https://maps.app.goo.gl/iXG34ftM3782ab6B8";

    const quickLinks = [
        { name: "Home", path: "/" },
        { name: "About Us", path: "/about" },
        { name: "Our Services", path: "/services" },
        { name: "Portfolio", path: "/portfolio" },
        { name: "Blog", path: "/blog" },
        { name: "Contact", path: "/contact" },
    ];


    const socialLinks = [
        {
            label: "Instagram",
            url: "https://www.instagram.com/",
            icon: (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="18" cy="6" r="1" className="social-dot" />
                </svg>
            ),
        },
        {
            label: "LinkedIn",
            url: "https://www.linkedin.com/",
            icon: (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 9v10M5 5v.1M10 19v-6a3 3 0 0 1 6 0v6M10 9v10M19 19v-6a3 3 0 0 0-6 0" />
                </svg>
            ),
        },
        {
            label: "Facebook",
            url: "https://www.facebook.com/",
            icon: (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M14 21v-8h3l.5-4H14V7c0-1.2.4-2 2-2h2V1.5C17.2 1.3 16.1 1.2 15 1.2 11.8 1.2 10 3.1 10 6.5V9H7v4h3v8z" />
                </svg>
            ),
        },
        {
            label: "YouTube",
            url: "https://www.youtube.com/",
            icon: (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="2" y="5" width="20" height="14" rx="4" />
                    <path d="m10 9 5 3-5 3z" className="social-play" />
                </svg>
            ),
        },
    ];

    const handleSubscribe = async (e) => {
        e.preventDefault();

        if (!email.trim()) {
            setMessage("Please enter your email address.");
            setMessageType("error");
            return;
        }

        try {
            setLoading(true);
            setMessage("");

            const response = await api.post("/newsletter/subscribe", {
                email: email.trim(),
            });

            setMessage(response.data.message || "Successfully subscribed!");
            setMessageType("success");
            setEmail("");
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Subscription failed. Please try again."
            );
            setMessageType("error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <footer className="site-footer">
            <div className="footer-newsletter">
                <div>
                    <span className="footer-eyebrow">
                        <Sparkles size={15} /> STAY CONNECTED
                    </span>

                    <h2>
                        Ready to grow your
                        <span> digital presence?</span>
                    </h2>

                    <p>
                        Subscribe to receive the latest digital marketing insights,
                        technology updates and business tips.
                    </p>
                </div>

                <div className="footer-subscribe-box">
                    <form className="footer-subscribe-form" onSubmit={handleSubscribe}>
                        <div className="footer-subscribe-input">
                            <Mail size={19} />

                            <input
                                type="email"
                                placeholder="Enter your email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                disabled={loading}
                            />
                        </div>

                        <button type="submit" disabled={loading}>
                            {loading ? (
                                <>
                                    <Loader2 size={18} className="footer-loader" />
                                    Subscribing...
                                </>
                            ) : (
                                <>
                                    Subscribe
                                    <Send size={17} />
                                </>
                            )}
                        </button>
                    </form>

                    {message && (
                        <p
                            className={`footer-subscribe-message ${messageType}`}
                            role="status"
                        >
                            {message}
                        </p>
                    )}

                    <Link to="/contact" className="footer-newsletter-project-link">
                        Or start a project with us
                        <ArrowUpRight size={16} />
                    </Link>
                </div>
            </div>

            <div className="footer-main">
                <div className="footer-brand">
                    <Link to="/" className="footer-logo">
                        <span className="footer-logo-icon">
                            <Globe size={27} />
                        </span>

                        <span>
                            ALL<span>DMARKETING</span>
                        </span>
                    </Link>

                    <p>
                        We help businesses grow with digital marketing,
                        modern technology, creative design and intelligent
                        automation solutions.
                    </p>


                    <div className="footer-socials">
                        {socialLinks.map((social) => (
                            <a
                                key={social.label}
                                href={social.url}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={social.label}
                                title={social.label}
                            >
                                {social.icon}
                            </a>
                        ))}
                    </div>

                </div>

                <div className="footer-column">
                    <h3>Quick Links</h3>

                    <ul>
                        {quickLinks.map((link) => (
                            <li key={link.path}>
                                <Link to={link.path}>
                                    <ArrowUpRight size={14} />
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="footer-column">
                    <h3>Our Services</h3>

                    <ul>
                        {services.map((service) => (
                            <li key={service.slug}>
                                <Link to={`/services/${service.slug}`}>
                                    <ArrowUpRight size={14} />
                                    {service.title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="footer-column footer-contact">
                    <h3>Get In Touch</h3>

                    <div className="footer-contact-item">
                        <Mail size={19} />
                        <a href={`mailto:${businessEmail}`}>{businessEmail}</a>
                    </div>

                    <div className="footer-contact-item">
                        <Phone size={19} />
                        <a href={`tel:${businessPhone}`}>+91 9582430595</a>
                    </div>

                    <div className="footer-contact-item">
                        <MapPin size={19} />
                        <a href={locationLink} target="_blank" rel="noreferrer">
                            INDIA
                        </a>
                    </div>

                    <Link to="/contact" className="footer-contact-link">
                        Contact Our Team
                        <ArrowUpRight size={16} />
                    </Link>
                </div>
            </div>

            <div className="footer-bottom">
                <p>
                    © {new Date().getFullYear()} ALLDMARKETING.
                    All rights reserved.
                </p>

                <div className="footer-bottom-links">
                    <Link to="/contact">Privacy Policy</Link>
                    <Link to="/contact">Terms & Conditions</Link>
                </div>

                <span className="footer-made">
                    Built for digital growth <Send size={14} />
                </span>
            </div>
        </footer>
    );
}

export default Footer;

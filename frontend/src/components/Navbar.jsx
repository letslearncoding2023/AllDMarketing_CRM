import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
    Menu,
    X,
    ArrowUpRight,
} from "lucide-react";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Services", path: "/services" },
        { name: "Portfolio", path: "/portfolio" },
        { name: "Blog", path: "/blog" },
        { name: "Contact", path: "/contact" },
    ];

    return (
        <header className="site-header">
            <nav className="main-navbar">

                {/* LOGO */}
                <Link
                    to="/"
                    className="navbar-logo"
                    onClick={closeMenu}
                >
                    <img
                        src="/images/logo.webp"
                        alt="ALLDMARKETING Logo"
                        className="navbar-logo-image"
                    />

                    {/* <span className="navbar-logo-text">
                        ALL<span>DMARKETING</span>
                    </span> */}
                </Link>

                {/* DESKTOP LINKS */}
                <div className={`navbar-links ${menuOpen ? "mobile-open" : ""}`}>
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            end={link.path === "/"}
                            onClick={closeMenu}
                            className={({ isActive }) =>
                                isActive ? "navbar-link active" : "navbar-link"
                            }
                        >
                            {link.name}
                        </NavLink>
                    ))}

                    <Link
                        to="/contact"
                        className="navbar-mobile-cta"
                        onClick={closeMenu}
                    >
                        Get Started
                        <ArrowUpRight size={17} />
                    </Link>
                </div>

                {/* DESKTOP CTA */}
                <Link to="/contact" className="navbar-cta">
                    Get Started
                    <ArrowUpRight size={17} />
                </Link>

                {/* MOBILE MENU BUTTON */}
                <button
                    type="button"
                    className="navbar-menu-button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? <X size={25} /> : <Menu size={25} />}
                </button>

            </nav>
        </header>
    );
}

export default Navbar;
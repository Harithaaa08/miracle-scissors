import React, { useState, useEffect, useRef } from "react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navbarRef = useRef(null);

  const closeMenu = () => setMenuOpen(false);

  // Close menu when clicking outside the navbar
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, []);

  // Close menu when pressing Escape
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Close mobile menu when scrolling
  useEffect(() => {
    const handleScroll = () => {
      setMenuOpen(false);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <nav className="navbar" ref={navbarRef}>
      <a href="#home" className="navbar-logo" onClick={closeMenu}>
        <img src="/images/logo.png" alt="Miracle Scissors Logo" />
        <div className="logo-text">
          <h2>Miracle Scissors</h2>
          <span>UNISEX SALON</span>
        </div>
      </a>

      <button
        className={`menu-toggle ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
        aria-controls="navigation-links"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <ul
        id="navigation-links"
        className={`nav-links ${menuOpen ? "open" : ""}`}
      >
        <li>
          <a href="#home" onClick={closeMenu}>
            Home
          </a>
        </li>
        <li>
          <a href="#about" onClick={closeMenu}>
            About
          </a>
        </li>
        <li>
          <a href="#services" onClick={closeMenu}>
            Services
          </a>
        </li>
        <li>
          <a href="#gallery" onClick={closeMenu}>
            Gallery
          </a>
        </li>
        <li>
          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>
        </li>

        <li className="mobile-booking">
          <a href="#contact" onClick={closeMenu}>
            Book Appointment <span>↗</span>
          </a>
        </li>
      </ul>

      <a href="#contact" className="nav-button">
        Book Appointment <span>↗</span>
      </a>
    </nav>
  );
}

export default Navbar;


"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

export default function Nav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <nav className="navbar">

      {/* Logo */}
      <Link href="/home" className="logo" onClick={closeMenu}>
        <span className="logo-icon">🎓</span>
        <span>LearnHub</span>
      </Link>

      {/* Hamburger Button */}
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* Navigation */}
      <div className={`nav-menu ${menuOpen ? "open" : ""}`}>

        <div className="nav-links">

          <Link
            href="/home"
            onClick={closeMenu}
            className={pathname === "/home" ? "active" : ""}
          >
            Home
          </Link>

          <Link
            href="/courses"
            onClick={closeMenu}
            className={pathname.startsWith("/courses") ? "active" : ""}
          >
            Courses
          </Link>

          <Link
            href="/about"
            onClick={closeMenu}
            className={pathname === "/about" ? "active" : ""}
          >
            About
          </Link>

          <Link
            href="/contact"
            onClick={closeMenu}
            className={pathname === "/contact" ? "active" : ""}
          >
            Contact
          </Link>

        </div>

        {/* Right Side */}
        <div className="nav-actions">

          <button className="search-btn" aria-label="Search">
            🔍
          </button>

          <Link
            href="/"
            className="login-btn"
            onClick={closeMenu}
          >
            Login
          </Link>

          <Link
            href="/register"
            className="register-btn"
            onClick={closeMenu}
          >
            Register
          </Link>

        </div>
      </div>
    </nav>
  );
}

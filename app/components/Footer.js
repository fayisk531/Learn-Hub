
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-logo">
        <h2>🎓 LearnHub</h2>
        <p>Learn • Practice • Grow</p>
      </div>

      <div className="footer-links">
        <h4>Quick Links</h4>
        <Link href="/home">Home</Link>
        <Link href="/courses">Courses</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
      </div>

<div className="footer-social">
  <h4>Follow Us</h4>

  <div className="social-icons">

    {/* Instagram */}
    <a href="https://instagram.com" target="_blank" rel="noreferrer">
      <img src="https://cdn.simpleicons.org/instagram/ffffff" alt="Instagram" />
    </a>

    {/* Facebook */}
    <a href="https://facebook.com" target="_blank" rel="noreferrer">
      <img src="https://cdn.simpleicons.org/facebook/ffffff" alt="Facebook" />
    </a>

    {/* GitHub */}
    <a href="https://github.com" target="_blank" rel="noreferrer">
      <img src="https://cdn.simpleicons.org/github/ffffff" alt="GitHub" />
    </a>

    {/* LinkedIn */}
    <a href="https://linkedin.com" target="_blank" rel="noreferrer">
      <svg viewBox="0 0 24 24" className="linkedin-svg">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM3.555 9h3.564v11.452H3.555V9zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    </a>

  </div>
</div>

      <div className="copyright">
        © 2026 LearnHub. All rights reserved.
      </div>

    </footer>
  );
}

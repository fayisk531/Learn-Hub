
"use client";

import { useState } from "react";
import Nav from "../components/Navbar";
import Footer from "../components/Footer";
import "../style.css";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [success, setSuccess] = useState("");

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    setSuccess("Thank you! Your message has been submitted.");

    setForm({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  }

  return (
    <>
      <Nav />

      <section className="contact-hero">
        <h1>Get In Touch</h1>
        <p>
          Have questions? We'd love to hear from you.
          Contact our team anytime.
        </p>
      </section>

      <section className="contact-section">

        <div className="contact-info">
          <h2>Let's Talk</h2>
          <p>
            We are here to help you with your learning journey.
            Feel free to contact us.
          </p>

          <div className="contact-item">
            <span>📧</span>
            <div>
              <h3>Email</h3>
              <p>learnhub@gmail.com</p>
            </div>
          </div>

          <div className="contact-item">
            <span>📞</span>
            <div>
              <h3>Phone</h3>
              <p>+91 9037346467</p>
            </div>
          </div>

          <div className="contact-item">
            <span>📍</span>
            <div>
              <h3>Location</h3>
              <p>Malappuram, Kottakkal</p>
              <p>Kerala, India</p>
            </div>
          </div>
        </div>

        <div className="contact-form-box">
          <h2>Send Us a Message</h2>

          <form onSubmit={handleSubmit}>
            <label>Your Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <label>Subject</label>
            <input
              type="text"
              name="subject"
              placeholder="Enter subject"
              value={form.subject}
              onChange={handleChange}
              required
            />

            <label>Message</label>
            <textarea
              name="message"
              placeholder="Write your message..."
              rows="5"
              value={form.message}
              onChange={handleChange}
              required
            />

            <button type="submit" className="contact-submit">
              Send Message →
            </button>

            {success && (
              <p className="success-message">{success}</p>
            )}
          </form>
        </div>

      </section>

      <Footer />
    </>
  );
}

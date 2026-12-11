
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import "../style.css";

export default function Register() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [message, setMessage] = useState("");

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    const user = {
      name: form.name,
      username: form.username,
      email: form.email,
      password: form.password
    };

    localStorage.setItem("learnhubUser", JSON.stringify(user));

    alert("Registration successful! Please login.");

    router.push("/login");
  }

  return (
    <>
     

      <section className="register-section">
        <div className="register-box">

          <div className="register-icon">🎓</div>

          <h1>Create Account</h1>
          <p className="register-subtitle">
            Start your learning journey with LearnHub.
          </p>

          <form onSubmit={handleSubmit}>

            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <label>Username</label>
            <input
              type="text"
              name="username"
              placeholder="Choose a username"
              value={form.username}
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

            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Create password"
              value={form.password}
              onChange={handleChange}
              minLength={6}
              required
            />

            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm your password"
              value={form.confirmPassword}
              onChange={handleChange}
              minLength={6}
              required
            />

            {message && (
              <p className="register-error">{message}</p>
            )}

            <button type="submit" className="register-submit">
              Create Account →
            </button>

          </form>

          <p className="register-login">
            Already have an account?
            <Link href="/"> Login</Link>
          </p>

        </div>
      </section>

     
    </>
  );
}




"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import "./style.css";

export default function Login() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  
function handleSubmit(event) {
  event.preventDefault();

  const savedUser = JSON.parse(
    localStorage.getItem("learnhubUser") || "null"
  );

  if (
    savedUser &&
    savedUser.username === username &&
    savedUser.password === password
  ) {
    router.push("/home");
  } else {
    alert("Invalid username or password!");
  }
}


  return (
    <>
      

      <section className="login-section">
        <div className="login-box">

          <div className="login-icon">🎓</div>

          <h1>Welcome Back!</h1>
          <p className="login-subtitle">
            Login to continue your learning journey.
          </p>

          <form onSubmit={handleSubmit}>

            <label>Username</label>
            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            <label>Password</label>

            <div className="password-box">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="show-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <button type="submit" className="login-submit">
              Login →
            </button>

          </form>

          <p className="register-text">
            Don't have an account?
            <Link href="/register"> Create Account</Link>
          </p>

        </div>
      </section>

      
    </>
  );
}

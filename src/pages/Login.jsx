import React, { useState } from "react";
import "../styles/style.css";

export default function LoginRegister() {
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newEmail, setNewEmail] = useState("");

  // ---------------- LOGIN ----------------
  const handleLogin = async (e) => {
    e.preventDefault();

    if (!loginUsername || !loginPassword) {
      alert("Please enter both username and password");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/login", { // updated URL
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: loginUsername, // matches backend
          password: loginPassword,
        }),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(`HTTP error! status: ${res.status}, message: ${text}`);
      }

      const data = await res.json();

      if (data.success) {
        window.location.href = "/skills"; // redirect to skills page
      } else {
        alert("Login failed. Please check your credentials.");
      }
    } catch (err) {
      console.error("Login fetch failed:", err);
      alert("Login failed. Could not reach server.");
    }
  };

  // ---------------- REGISTER ----------------
  const handleRegister = async (e) => {
    e.preventDefault();

    if (!newUsername || !newPassword || !newEmail) {
      alert("Please fill all fields");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/register", { // updated URL
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: newUsername, // matches backend
          password: newPassword,
          email: newEmail,
        }),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(`HTTP error! status: ${res.status}, message: ${text}`);
      }

      const data = await res.json(); 
      alert(data.message || "Registration successful!");
    } catch (err) {
      console.error("Register fetch failed:", err);
      alert("Registration failed. Could not reach server.");
    }
  };

  // ---------------- UI STYLES ----------------
  const styles = {
    container: { textAlign: "center", marginTop: "40px" },
    input: {
      display: "block",
      width: "320px",
      padding: "12px 20px",
      margin: "10px auto",
      fontSize: "16px",
      borderRadius: "30px",
      border: "1px solid #ccc",
    },
    button: {
      width: "320px",
      padding: "12px",
      margin: "10px auto",
      display: "block",
      fontSize: "16px",
      fontWeight: "600",
      cursor: "pointer",
      border: "none",
      borderRadius: "30px",
      background: "linear-gradient(45deg, #00BFFF, #1E3C72)",
      color: "white",
    },
    hr: {
      width: "60%",
      margin: "30px auto",
      border: "0",
      borderTop: "1px solid #ccc",
    },
  };

  return (
    <div className="login-page">
      <div style={styles.container}>
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
          <input
            style={styles.input}
            type="text"
            placeholder="Username"
            value={loginUsername}
            onChange={(e) => setLoginUsername(e.target.value)}
            required
          />

          <input
            style={styles.input}
            type="password"
            placeholder="Password"
            value={loginPassword}
            onChange={(e) => setLoginPassword(e.target.value)}
            required
          />

          <button style={styles.button} type="submit">
            Login
          </button>
        </form>

        <hr style={styles.hr} />

        <h2>Register</h2>
        <form onSubmit={handleRegister}>
          <input
            style={styles.input}
            type="text"
            placeholder="New Username"
            value={newUsername}
            onChange={(e) => setNewUsername(e.target.value)}
            required
          />

          <input
            style={styles.input}
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />

          <input
            style={styles.input}
            type="email"
            placeholder="Email (Gmail only)"
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
            required
          />

          <button style={styles.button} type="submit">
            Register
          </button>
        </form>
      </div>
    </div>
  );
}

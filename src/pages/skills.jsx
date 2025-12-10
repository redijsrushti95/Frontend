import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/style.css";

export default function SelectSkill() {
  const navigate = useNavigate();

  return (
    <div className="login-page">
      <div className="container" style={{ textAlign: "center", marginTop: "40px" }}>
        <h2 style={{ fontSize: "24px", marginBottom: "30px" }}>
          Choose Your Skill Track
        </h2>

        {/* Technical Skills */}
        <button
          style={{
            display: "block",
            margin: "15px auto",
            width: "220px",
            padding: "12px",
            fontSize: "18px",
            textAlign: "center",
          }}
          onClick={() => navigate("/guidelines")}
        >
          Technical Skills
        </button>

        {/* Soft Skills */}
        <button
          style={{
            display: "block",
            margin: "15px auto",
            width: "220px",
            padding: "12px",
            fontSize: "18px",
            textAlign: "center",
          }}
          onClick={() => navigate("/softskills")}
        >
          Soft Skills
        </button>

        {/* Logout */}
        <button
          className="logout-btn"
          style={{ marginTop: "30px" }}
          onClick={() => navigate("/logout")}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

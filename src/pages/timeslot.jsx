import React from "react";
import { useNavigate } from "react-router-dom";

export default function TimeSlot() {
  const navigate = useNavigate();

  const selectSlot = (duration) => {
    navigate(`/select-domain?duration=${duration}`);
  };

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        background: "#f0f0f0",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        margin: 0,
      }}
    >
      <h2 style={{ color: "#6A0572", marginBottom: "20px" }}>🕑 Select Your Time Slot</h2>
      <p style={{ marginBottom: "30px", color: "#555" }}>
        How much time would you like for the assessment?
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "15px" }}>
        {["10", "15", "20"].map((time) => (
          <button
            key={time}
            onClick={() => selectSlot(time)}
            style={{
              padding: "15px 25px",
              fontSize: "1.1rem",
              fontWeight: "bold",
              borderRadius: "12px",
              border: "none",
              cursor: "pointer",
              background: "linear-gradient(45deg, #00BFFF, #1E3C72)",
              color: "white",
              transition: "transform 0.2s, box-shadow 0.3s",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow = "0 6px 18px rgba(0,0,0,0.3)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            {time} Minutes
          </button>
        ))}
      </div>
    </div>
  );
}

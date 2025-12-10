import React from "react";

export default function SoftSkills() {
  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        background: "#f9f9f9",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        margin: 0
      }}
    >
      <div
        className="container"
        style={{
          textAlign: "center",
          background: "white",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)"
        }}
      >
        <h2 style={{ color: "#6A0572", marginBottom: "20px" }}>
          Choose a Soft Skill Assessment
        </h2>

        <button
          style={{
            display: "block",
            width: "220px",
            margin: "10px auto",
            padding: "12px",
            fontSize: "16px",
            background: "#6A0572",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            transition: "background 0.3s"
          }}
          onClick={() => (window.location.href = "/analyze/posture")}
        >
          📏 Body Posture Detection
        </button>

        <button
          style={{
            display: "block",
            width: "220px",
            margin: "10px auto",
            padding: "12px",
            fontSize: "16px",
            background: "#6A0572",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            transition: "background 0.3s"
          }}
          onClick={() => (window.location.href = "/analyze/eye")}
        >
          👀 Eye Contact Analysis
        </button>

        <button
          style={{
            display: "block",
            width: "220px",
            margin: "10px auto",
            padding: "12px",
            fontSize: "16px",
            background: "#6A0572",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            transition: "background 0.3s"
          }}
          onClick={() => (window.location.href = "/analyze/fer")}
        >
          😊 Emotion Detection
        </button>

        <button
          style={{
            display: "block",
            width: "220px",
            margin: "10px auto",
            padding: "12px",
            fontSize: "16px",
            background: "#6A0572",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            transition: "background 0.3s"
          }}
          onClick={() => (window.location.href = "/analyze/sound")}
        >
          🎤 Analyze Sound
        </button>

        <button
          className="logout-btn"
          style={{
            marginTop: "20px",
            width: "220px",
            padding: "12px",
            background: "crimson",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer"
          }}
          onClick={() => (window.location.href = "/logout")}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

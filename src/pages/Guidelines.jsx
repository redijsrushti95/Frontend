import React from "react";
import { useNavigate } from "react-router-dom";

export default function Guidelines() {
  const navigate = useNavigate();

  const startAssessment = () => {
    navigate("/timeslot");
  };

  const styles = {
    bodyWrapper: {
      fontFamily: "'Segoe UI', Arial, sans-serif",
      background: "#f4f4f4",
      padding: "40px",
      textAlign: "center",
      minHeight: "100vh",
    },
    box: {
      maxWidth: "700px",
      margin: "auto",
      background: "white",
      padding: "30px 40px",
      borderRadius: "15px",
      boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
      textAlign: "left",
    },
    heading: {
      textAlign: "center",
      color: "#6A0572",
      marginBottom: "25px",
    },
    list: {
      listStyle: "none",
      padding: 0,
      margin: 0,
      fontSize: "17px",
      lineHeight: "1.8",
    },
    listItem: {
      marginBottom: "12px",
      paddingLeft: "25px",
      position: "relative",
      color: "black",
    },
    checkMark: {
      marginRight: "8px",
      color: "#6A0572",
    },
    button: {
      display: "block",
      margin: "30px auto 0",
      padding: "12px 28px",
      fontSize: "16px",
      background: "#6A0572",
      color: "white",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      transition: "0.3s",
    },
  };

  const guidelines = [
    "Maintain a stable internet connection throughout the assessment.",
    "Use a laptop or desktop with a functioning camera and microphone.",
    "Work in a quiet, well-lit environment for better video analysis.",
    "Each question will be presented as a video — record your answers clearly.",
    "Questions can be skipped, and you may end the assessment early.",
    "A performance report will be generated automatically after submission.",
  ];

  return (
    <div style={styles.bodyWrapper}>
      <div style={styles.box}>
        <h2 style={styles.heading}>📝 Assessment Guidelines</h2>

        <ul style={styles.list}>
          {guidelines.map((item, index) => (
            <li key={index} style={styles.listItem}>
              <span style={styles.checkMark}>✔️</span>
              {item}
            </li>
          ))}
        </ul>

        <button style={styles.button} onClick={startAssessment}>
          I Agree & Continue
        </button>
      </div>
    </div>
  );
}
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Domains() {
  const navigate = useNavigate();
  const location = useLocation();

  // Get duration from query params
  const params = new URLSearchParams(location.search);
  const duration = params.get("duration");

  // Navigate directly without backend API call
  const chooseDomain = (domain) => {
    navigate(`/video?domain=${domain}&duration=${duration}`);
  };

  const handleLogout = () => {
    navigate("/logout");
  };

  const styles = {
    body: {
      fontFamily: "Arial, sans-serif",
      background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      height: "100vh",
      margin: 0,
    },
    container: {
      background: "white",
      padding: "40px",
      borderRadius: "12px",
      boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
      textAlign: "center",
      maxWidth: "500px",
      width: "90%",
    },
    heading: {
      color: "#333",
      marginBottom: "30px",
      fontSize: "24px",
    },
    subHeading: {
      color: "#666",
      marginBottom: "20px",
      fontSize: "16px",
    },
    button: {
      display: "block",
      width: "100%",
      margin: "10px 0",
      padding: "12px 20px",
      fontSize: "16px",
      background: "#4CAF50",
      color: "white",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
      transition: "0.3s",
    },
    logoutButton: {
      marginTop: "20px",
      padding: "10px 20px",
      fontSize: "14px",
      background: "#f44336",
      color: "white",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
      transition: "0.3s",
    },
  };

  const domains = [
    { id: "1_Python", label: "Python" },
    { id: "2_Data Structures", label: "Data Structures" },
    { id: "3_DBMS", label: "DBMS" },
    { id: "4_OS", label: "Operating System" },
    { id: "5_CN", label: "Computer Networks" },
  ];

  return (
    <div style={styles.body}>
      <div style={styles.container}>
        <h2 style={styles.heading}>Select a Domain</h2>

        {duration && (
          <p style={styles.subHeading}>
            Selected Time: <strong>{duration} minutes</strong>
          </p>
        )}

        {domains.map((domain) => (
          <button
            key={domain.id}
            onClick={() => chooseDomain(domain.id)}
            style={styles.button}
            onMouseOver={(e) => {
              e.currentTarget.style.background = "#45a049";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = "#4CAF50";
            }}
          >
            {domain.label}
          </button>
        ))}

        <br />
        <br />

        <button
          onClick={handleLogout}
          style={styles.logoutButton}
          onMouseOver={(e) => (e.currentTarget.style.background = "#d32f2f")}
          onMouseOut={(e) => (e.currentTarget.style.background = "#f44336")}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

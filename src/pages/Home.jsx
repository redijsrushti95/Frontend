import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const styles = {
    bodyWrapper: {
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      background: "linear-gradient(to right, #6c12cde1, #256ae1)",
      color: "#fff",
      minHeight: "100vh",
      overflowX: "hidden",
      paddingBottom: "20px",
    },
    header: {
      textAlign: "center",
      padding: "10px",
      background: "rgba(255, 255, 255, 0.05)",
      color: "#ccc",
    },
    hero: {
      textAlign: "center",
      padding: "30px 10px 20px",
    },
    heroTitle: {
      fontSize: "3rem",
      marginBottom: "10px",
      color: "#fff",
    },
    heroText: {
      fontSize: "1.2rem",
      color: "#ccc",
      maxWidth: "800px",
      margin: "2px auto",
    },
    button: {
      display: "inline-block",
      marginTop: "20px",
      padding: "7px 18px",
      fontSize: "1rem",
      fontWeight: "bold",
      color: "white",
      backgroundColor: "#2d10d6",
      borderRadius: "10px",
      textDecoration: "none",
      transition: "0.3s",
    },
    sectionTitle: {
      textAlign: "center",
      fontSize: "2rem",
      margin: "5px 0 10px",
      color: "#ffffff",
    },
    grid: {
      display: "flex",
      flexWrap: "wrap",
      justifyContent: "center",
      gap: "25px",
      padding: "0 10px",
    },
    card: {
      background: "rgba(255, 255, 255, 0.08)",
      backdropFilter: "blur(4px)",
      padding: "10px",
      borderRadius: "16px",
      width: "300px",
      height: "110px",
      textAlign: "center",
      boxShadow: "0 4px 16px rgba(79, 2, 2, 0.4)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
    },
    strong: {
      fontSize: "1.2rem",
      marginBottom: "10px",
      color: "#fff",
    },
    cardText: {
      fontSize: "1rem",
      color: "#dddddd",
    },
    stepNumber: {
      background: "#b4a5d0",
      color: "white",
      fontSize: "1rem",
      width: "28px",
      height: "28px",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      margin: "0 auto 10px",
    },
    footer: {
      textAlign: "center",
      padding: "10px",
      marginTop: "40px",
      background: "rgba(255, 255, 255, 0.05)",
      color: "#ccc",
    },
  };

  return (
    <div style={styles.bodyWrapper}>
      <header style={styles.header}>
        <h2>Pick-Up Tool</h2>
      </header>

      <div className="hero" style={styles.hero}>
        <h1 style={styles.heroTitle}>Bridging the Gap</h1>
        <p style={styles.heroText}>
          Prepare for real interviews with AI-powered video questions and instant performance feedback.
        </p>

        <Link to="/login" style={styles.button}>Get Started</Link>
      </div>

      {/* Key Features */}
      <section>
        <h2 style={styles.sectionTitle}>Key Features</h2>
        <div style={styles.grid}>
          <div style={styles.card}>
            <strong style={styles.strong}>🎥 AI Interviews</strong>
            <p style={styles.cardText}>Simulated real-time video-based Q&A sessions.</p>
          </div>

          <div style={styles.card}>
            <strong style={styles.strong}>📊 Smart Feedback</strong>
            <p style={styles.cardText}>Posture, grammar, emotion, and accuracy analyzed.</p>
          </div>

          <div style={styles.card}>
            <strong style={styles.strong}>⚡ Instant Insights</strong>
            <p style={styles.cardText}>Real-time clarity and eye contact evaluation.</p>
          </div>

          <div style={styles.card}>
            <strong style={styles.strong}>📈 Reports</strong>
            <p style={styles.cardText}>Visual summary of your performance trends.</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section>
        <h2 style={styles.sectionTitle}>How It Works</h2>
        <div style={styles.grid}>
          <div style={styles.card}>
            <div style={styles.stepNumber}>1</div>
            <p style={styles.cardText}>Sign up and log in</p>
          </div>

          <div style={styles.card}>
            <div style={styles.stepNumber}>2</div>
            <p style={styles.cardText}>Select a track: Technical or Soft Skills</p>
          </div>

          <div style={styles.card}>
            <div style={styles.stepNumber}>3</div>
            <p style={styles.cardText}>Answer video-based questions</p>
          </div>

          <div style={styles.card}>
            <div style={styles.stepNumber}>4</div>
            <p style={styles.cardText}>Receive your performance report</p>
          </div>
        </div>
      </section>

      <footer style={styles.footer}>
        © 2025 Pick-Up Tool. All rights reserved.
      </footer>
    </div>
  );
}

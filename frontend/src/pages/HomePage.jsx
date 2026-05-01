import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllBooks } from "../services/bookService.js";

function HomePage() {
  const [stats,   setStats]   = useState({ total: 0, categories: 0 });
  const [dbStatus, setDbStatus] = useState("checking");

  useEffect(() => {
    getAllBooks()
      .then((res) => {
        const cats = new Set(res.data.map((b) => b.category));
        setStats({ total: res.data.length, categories: cats.size });
        setDbStatus("connected");
      })
      .catch(() => setDbStatus("error"));
  }, []);

  return (
    <div>
      {/* ── Hero ─────────────────────────────────────────── */}
      <div className="hero">
        <div className="hero-badge">
          <span className={`db-dot ${dbStatus}`} />
          {dbStatus === "connected"
            ? "🍃 MongoDB Connected"
            : dbStatus === "error"
            ? "❌ DB Connection Failed"
            : "⏳ Connecting to MongoDB…"}
        </div>
        <h1>Your Complete<br /><span>Book Library</span></h1>
        <p>
          Full-stack app powered by <strong>MongoDB</strong> + <strong>Mongoose</strong>.<br />
          All data is stored in your MongoDB database — real persistence!
        </p>
        <div className="hero-actions">
          <Link to="/add"   className="btn btn-primary"   style={{ fontSize: 15, padding: "13px 28px" }}>➕ Add Book</Link>
          <Link to="/books" className="btn btn-secondary" style={{ fontSize: 15, padding: "13px 28px" }}>📖 View Books</Link>
        </div>
      </div>

      {/* ── Stats ────────────────────────────────────────── */}
      <div className="container">
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-icon">📚</span>
            <span className="stat-number">{stats.total}</span>
            <span className="stat-label">Total Books</span>
          </div>
          <div className="stat-card">
            <span className="stat-icon">🏷️</span>
            <span className="stat-number">{stats.categories}</span>
            <span className="stat-label">Categories</span>
          </div>
          <div className="stat-card">
            <span className="stat-icon">🍃</span>
            <span className="stat-number">Mongo</span>
            <span className="stat-label">Database</span>
          </div>
          <div className="stat-card">
            <span className="stat-icon">⚡</span>
            <span className="stat-number">Vite</span>
            <span className="stat-label">Build Tool</span>
          </div>
        </div>

        {/* ── Tech Stack ───────────────────────────────────── */}
        <div className="features-section">
          <h2>Tech Stack 🛠️</h2>
          <div className="features-grid">
            <div className="feature-card">
              <span className="feature-icon">⚡</span>
              <h3>Vite + React 18</h3>
              <p>Lightning-fast dev server with component-based UI.</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">🟢</span>
              <h3>Node.js + Express</h3>
              <p>REST API backend with 5 routes for full CRUD.</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">🍃</span>
              <h3>MongoDB + Mongoose</h3>
              <p>NoSQL database with schema validation via Mongoose.</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">🔗</span>
              <h3>Axios + CORS</h3>
              <p>Frontend-backend connected seamlessly via HTTP.</p>
            </div>
          </div>
        </div>
      </div>
      <div style={{ height: 60 }} />
    </div>
  );
}

export default HomePage;

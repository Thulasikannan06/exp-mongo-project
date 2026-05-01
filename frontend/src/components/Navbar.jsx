import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      {/* Brand */}
      <NavLink to="/" className="navbar-brand">
        <span className="logo-icon">📚</span>
        <span className="logo-text">BookStore</span>
        <span className="db-badge">🍃 MongoDB</span>
      </NavLink>

      {/* Nav links */}
      <ul className="navbar-links">
        <li>
          <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
            🏠 Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/books" className={({ isActive }) => (isActive ? "active" : "")}>
            📖 All Books
          </NavLink>
        </li>
        <li>
          <NavLink to="/add" className={({ isActive }) => (isActive ? "active" : "")}>
            ➕ Add Book
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;

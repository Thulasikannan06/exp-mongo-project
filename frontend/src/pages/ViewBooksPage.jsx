import React, { useEffect, useState, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import Alert from "../components/Alert.jsx";
import { getAllBooks, deleteBook } from "../services/bookService.js";

const BADGE_MAP = {
  Fiction:       "badge-fiction",
  "Non-Fiction": "badge-nonfiction",
  Science:       "badge-science",
  History:       "badge-history",
  Technology:    "badge-technology",
  Business:      "badge-business",
};

function ViewBooksPage() {
  const [books,    setBooks]    = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [search,   setSearch]   = useState("");
  const [alert,    setAlert]    = useState(null);
  const [deleting, setDeleting] = useState(null);
  const navigate = useNavigate();

  // ── Fetch from MongoDB via API ────────────────────────
  const fetchBooks = useCallback(async (q = "") => {
    setLoading(true);
    try {
      const res = await getAllBooks(q);
      setBooks(res.data);
    } catch {
      setAlert({ type: "error", message: "Could not load books. Is the backend running?" });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchBooks(); }, [fetchBooks]);

  // Debounced search
  useEffect(() => {
    const t = setTimeout(() => fetchBooks(search), 350);
    return () => clearTimeout(t);
  }, [search, fetchBooks]);

  // ── Delete from MongoDB ───────────────────────────────
  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}" from MongoDB? This cannot be undone.`)) return;
    setDeleting(id);
    try {
      await deleteBook(id);
      setAlert({ type: "success", message: `"${name}" deleted from MongoDB.` });
      setBooks((prev) => prev.filter((b) => b._id !== id));
    } catch {
      setAlert({ type: "error", message: "Delete failed. Try again." });
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="page">

      {/* Header */}
      <div className="page-header-flex">
        <div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: 32, fontWeight: 700 }}>
            📖 All Books
          </h1>
          <p style={{ color: "var(--text-secondary)", marginTop: 4 }}>
            Data fetched live from MongoDB
          </p>
        </div>
        <Link to="/add" className="btn btn-primary">➕ Add Book</Link>
      </div>

      {alert && (
        <Alert type={alert.type} message={alert.message} onClose={() => setAlert(null)} />
      )}

      {/* Search */}
      <div style={{ marginBottom: 24 }}>
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search books by name…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div className="loading">
          <div className="spinner" />
          <span>Fetching from MongoDB…</span>
        </div>
      ) : books.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">📭</span>
          <h3>{search ? "No results found" : "No books in database"}</h3>
          <p>{search ? `No match for "${search}"` : "Add your first book to MongoDB!"}</p>
          {!search && (
            <Link to="/add" className="btn btn-primary">➕ Add First Book</Link>
          )}
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Book Name</th>
                <th>Author</th>
                <th>Category</th>
                <th>Price</th>
                <th>Added On</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {books.map((book, i) => (
                <tr key={book._id}>
                  <td className="td-muted">{i + 1}</td>
                  <td><strong>{book.bookName}</strong></td>
                  <td className="td-muted">{book.author}</td>
                  <td>
                    <span className={`badge ${BADGE_MAP[book.category] || "badge-default"}`}>
                      {book.category}
                    </span>
                  </td>
                  <td className="td-price">₹{book.price.toLocaleString()}</td>
                  <td className="td-muted" style={{ fontSize: 12 }}>
                    {new Date(book.createdAt).toLocaleDateString("en-IN", {
                      day: "2-digit", month: "short", year: "numeric",
                    })}
                  </td>
                  <td>
                    <div className="td-actions">
                      <button
                        className="btn btn-edit btn-sm"
                        onClick={() => navigate(`/edit/${book._id}`)}
                      >
                        ✏️ Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        disabled={deleting === book._id}
                        onClick={() => handleDelete(book._id, book.bookName)}
                      >
                        {deleting === book._id ? "⏳" : "🗑️"} Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="results-info">
            🍃 {books.length} book{books.length !== 1 ? "s" : ""} in MongoDB
            {search && ` matching "${search}"`}
          </div>
        </div>
      )}

    </div>
  );
}

export default ViewBooksPage;

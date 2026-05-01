import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import BookForm from "../components/BookForm.jsx";
import Alert    from "../components/Alert.jsx";
import { getBookById, updateBook } from "../services/bookService.js";

function EditBookPage() {
  const { id }   = useParams();
  const navigate = useNavigate();

  const [book,     setBook]     = useState(null);
  const [fetching, setFetching] = useState(true);
  const [loading,  setLoading]  = useState(false);
  const [alert,    setAlert]    = useState(null);

  // ── Load book from MongoDB by _id ────────────────────
  useEffect(() => {
    getBookById(id)
      .then((res) => setBook(res.data))
      .catch(() =>
        setAlert({ type: "error", message: "Could not load book from MongoDB." })
      )
      .finally(() => setFetching(false));
  }, [id]);

  // ── Update in MongoDB ────────────────────────────────
  const handleSubmit = async (data) => {
    setLoading(true);
    setAlert(null);
    try {
      await updateBook(id, data);
      setAlert({ type: "success", message: "✅ Book updated in MongoDB!" });
      setTimeout(() => navigate("/books"), 1600);
    } catch (err) {
      setAlert({
        type: "error",
        message: err.response?.data?.message || "Update failed.",
      });
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="loading">
        <div className="spinner" />
        <span>Loading from MongoDB…</span>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="form-page">

        <div className="form-title-row">
          <div className="form-title-icon">✏️</div>
          <div>
            <h1>Edit Book</h1>
            <p style={{ color: "var(--text-secondary)", fontSize: 14, marginTop: 2 }}>
              {book ? `Editing: ${book.bookName}` : "Update MongoDB document"}
            </p>
          </div>
        </div>

        {alert && (
          <Alert type={alert.type} message={alert.message} onClose={() => setAlert(null)} />
        )}

        {book ? (
          <div className="card">
            <BookForm
              initialData={book}
              onSubmit={handleSubmit}
              loading={loading}
              submitLabel="💾 Update in MongoDB"
            />
          </div>
        ) : (
          <div className="empty-state">
            <span className="empty-icon">❌</span>
            <h3>Book not found</h3>
            <p>This MongoDB document may have been deleted.</p>
            <button className="btn btn-secondary" onClick={() => navigate("/books")}>
              ← Back to Books
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default EditBookPage;

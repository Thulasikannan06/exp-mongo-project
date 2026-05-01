import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import BookForm from "../components/BookForm.jsx";
import Alert    from "../components/Alert.jsx";
import { addBook } from "../services/bookService.js";

function AddBookPage() {
  const [loading, setLoading] = useState(false);
  const [alert,   setAlert]   = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    setLoading(true);
    setAlert(null);
    try {
      await addBook(data);
      setAlert({ type: "success", message: "🎉 Book added to MongoDB successfully!" });
      setTimeout(() => navigate("/books"), 1600);
    } catch (err) {
      setAlert({
        type: "error",
        message: err.response?.data?.message || "Failed to add book. Check server.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="form-page">
        <div className="form-title-row">
          <div className="form-title-icon">➕</div>
          <div>
            <h1>Add New Book</h1>
            <p style={{ color: "var(--text-secondary)", fontSize: 14, marginTop: 2 }}>
              Saved directly to MongoDB database
            </p>
          </div>
        </div>

        {alert && (
          <Alert type={alert.type} message={alert.message} onClose={() => setAlert(null)} />
        )}

        <div className="card">
          <BookForm onSubmit={handleSubmit} loading={loading} submitLabel="➕ Add to MongoDB" />
        </div>
      </div>
    </div>
  );
}

export default AddBookPage;

import React, { useState } from "react";

const CATEGORIES = [
  "Fiction", "Non-Fiction", "Science", "History",
  "Technology", "Business", "Biography", "Self-Help",
  "Fantasy", "Mystery", "Romance", "Children", "Other",
];

function BookForm({ initialData, onSubmit, loading, submitLabel }) {
  const [form, setForm]     = useState({
    bookName: initialData?.bookName || "",
    author:   initialData?.author   || "",
    price:    initialData?.price    || "",
    category: initialData?.category || "",
  });
  const [errors, setErrors] = useState({});

  // ── Validation ─────────────────────────────────────────
  const validate = () => {
    const e = {};
    if (!form.bookName.trim())          e.bookName = "Book name is required";
    if (!form.author.trim())            e.author   = "Author name is required";
    if (!form.price && form.price !== 0) e.price   = "Price is required";
    else if (Number(form.price) < 0)    e.price    = "Price must be 0 or more";
    if (!form.category)                 e.category = "Please select a category";
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSubmit({ ...form, price: Number(form.price) });
  };

  return (
    <form onSubmit={handleSubmit} noValidate>

      {/* Book Name */}
      <div className="form-group">
        <label className="form-label">Book Name</label>
        <input type="text" name="bookName" className="form-control"
          placeholder="e.g. The Great Gatsby"
          value={form.bookName} onChange={handleChange} />
        {errors.bookName && <span className="form-error">{errors.bookName}</span>}
      </div>

      {/* Author */}
      <div className="form-group">
        <label className="form-label">Author Name</label>
        <input type="text" name="author" className="form-control"
          placeholder="e.g. F. Scott Fitzgerald"
          value={form.author} onChange={handleChange} />
        {errors.author && <span className="form-error">{errors.author}</span>}
      </div>

      {/* Price */}
      <div className="form-group">
        <label className="form-label">Price (₹)</label>
        <input type="number" name="price" className="form-control"
          placeholder="e.g. 299" min="0"
          value={form.price} onChange={handleChange} />
        {errors.price && <span className="form-error">{errors.price}</span>}
      </div>

      {/* Category */}
      <div className="form-group">
        <label className="form-label">Category</label>
        <select name="category" className="form-control"
          value={form.category} onChange={handleChange}>
          <option value="">Select a category…</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        {errors.category && <span className="form-error">{errors.category}</span>}
      </div>

      {/* Actions */}
      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "⏳ Saving…" : submitLabel || "💾 Save Book"}
        </button>
        <button type="button" className="btn btn-secondary"
          onClick={() => window.history.back()}>
          Cancel
        </button>
      </div>

    </form>
  );
}

export default BookForm;

const express = require("express");
const router  = express.Router();
const Book    = require("../models/Book");

// ── POST /api/books ─── Add a new book ───────────────────
router.post("/", async (req, res) => {
  try {
    const { bookName, author, price, category } = req.body;

    if (!bookName || !author || !price || !category)
      return res.status(400).json({ message: "All fields are required" });

    const book = new Book({ bookName, author, price: Number(price), category });
    const saved = await book.save();

    res.status(201).json({ message: "Book added successfully!", book: saved });
  } catch (err) {
    // Mongoose validation error
    if (err.name === "ValidationError") {
      const msg = Object.values(err.errors).map((e) => e.message).join(", ");
      return res.status(400).json({ message: msg });
    }
    res.status(500).json({ message: "Server error: " + err.message });
  }
});

// ── GET /api/books ─── Get all books (+ optional search) ─
router.get("/", async (req, res) => {
  try {
    const { search } = req.query;
    const query = search
      ? { bookName: { $regex: search, $options: "i" } }
      : {};

    const books = await Book.find(query).sort({ createdAt: -1 });
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: "Server error: " + err.message });
  }
});

// ── GET /api/books/:id ─── Get single book ────────────────
router.get("/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
  } catch (err) {
    res.status(500).json({ message: "Server error: " + err.message });
  }
});

// ── PUT /api/books/:id ─── Update a book ─────────────────
router.put("/:id", async (req, res) => {
  try {
    const { bookName, author, price, category } = req.body;

    const updated = await Book.findByIdAndUpdate(
      req.params.id,
      { bookName, author, price: Number(price), category },
      { new: true, runValidators: true }
    );

    if (!updated) return res.status(404).json({ message: "Book not found" });
    res.json({ message: "Book updated successfully!", book: updated });
  } catch (err) {
    if (err.name === "ValidationError") {
      const msg = Object.values(err.errors).map((e) => e.message).join(", ");
      return res.status(400).json({ message: msg });
    }
    res.status(500).json({ message: "Server error: " + err.message });
  }
});

// ── DELETE /api/books/:id ─── Delete a book ───────────────
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Book.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Book not found" });
    res.json({ message: "Book deleted successfully!" });
  } catch (err) {
    res.status(500).json({ message: "Server error: " + err.message });
  }
});

module.exports = router;

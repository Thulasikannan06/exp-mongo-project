const mongoose = require("mongoose");

// ── Book Schema ──────────────────────────────────────────
const bookSchema = new mongoose.Schema(
  {
    bookName: {
      type:     String,
      required: [true, "Book name is required"],
      trim:     true,
    },
    author: {
      type:     String,
      required: [true, "Author name is required"],
      trim:     true,
    },
    price: {
      type:     Number,
      required: [true, "Price is required"],
      min:      [0,    "Price cannot be negative"],
    },
    category: {
      type:     String,
      required: [true, "Category is required"],
      trim:     true,
      enum: {
        values: [
          "Fiction", "Non-Fiction", "Science", "History",
          "Technology", "Business", "Biography", "Self-Help",
          "Fantasy", "Mystery", "Romance", "Children", "Other",
        ],
        message: "Invalid category: {VALUE}",
      },
    },
  },
  {
    timestamps: true,   // adds createdAt and updatedAt automatically
  }
);

module.exports = mongoose.model("Book", bookSchema);

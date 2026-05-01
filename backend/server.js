const express    = require("express");
const mongoose   = require("mongoose");
const cors       = require("cors");
require("dotenv").config();

const bookRoutes = require("./routes/bookRoutes");

const app  = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── Routes ────────────────────────────────────────────────
app.use("/api/books", bookRoutes);

// Root health check
app.get("/", (req, res) => {
  res.json({
    message: "📚 Book Store API is running!",
    database: mongoose.connection.readyState === 1 ? "✅ MongoDB Connected" : "❌ Not Connected",
  });
});

// ── MongoDB Connection + Server Start ─────────────────────
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/bookstore";

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅  MongoDB connected →", MONGO_URI.split("@").pop() || "localhost");
    app.listen(PORT, () => {
      console.log(`🚀  Server running  → http://localhost:${PORT}`);
      console.log(`📦  Database        → MongoDB (Mongoose)`);
    });
  })
  .catch((err) => {
    console.error("❌  MongoDB connection failed:", err.message);
    console.error("    Make sure MongoDB is running: mongod");
    process.exit(1);
  });

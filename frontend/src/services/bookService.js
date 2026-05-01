import axios from "axios";

// Vite proxy forwards /api → http://localhost:5000
const API = axios.create({ baseURL: "/api" });

// ── Book CRUD ─────────────────────────────────────────────
export const getAllBooks  = (search = "") =>
  API.get(`/books${search ? `?search=${encodeURIComponent(search)}` : ""}`);

export const getBookById = (id)           => API.get(`/books/${id}`);
export const addBook     = (data)         => API.post("/books", data);
export const updateBook  = (id, data)     => API.put(`/books/${id}`, data);
export const deleteBook  = (id)           => API.delete(`/books/${id}`);

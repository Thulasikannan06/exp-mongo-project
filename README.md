# 📚 Book Store Management System — MongoDB Edition

**Vite + React 18 · Node.js + Express · MongoDB + Mongoose**

---

## 📁 Folder Structure

```
EXP1-6-mongo/
├── backend/
│   ├── models/
│   │   └── Book.js           ← Mongoose schema
│   ├── routes/
│   │   └── bookRoutes.js     ← All REST API routes
│   ├── .env                  ← MongoDB URI + PORT
│   ├── .gitignore
│   ├── package.json
│   └── server.js             ← Express + MongoDB entry
│
└── frontend/
    ├── index.html
    ├── vite.config.js        ← Vite + proxy config
    ├── package.json
    └── src/
        ├── main.jsx          ← Vite entry
        ├── App.jsx
        ├── App.css
        ├── index.css
        ├── router/
        │   └── AppRouter.jsx      ← Separate router
        ├── components/
        │   ├── Navbar.jsx
        │   ├── Alert.jsx
        │   └── BookForm.jsx       ← Reusable form
        ├── pages/
        │   ├── HomePage.jsx
        │   ├── AddBookPage.jsx
        │   ├── ViewBooksPage.jsx
        │   └── EditBookPage.jsx
        └── services/
            └── bookService.js     ← All Axios calls
```

---

## ⚙️ Prerequisites

| Tool | Version | Download |
|------|---------|----------|
| Node.js | v16+ | https://nodejs.org |
| npm | comes with Node | — |
| MongoDB | v6+ | https://www.mongodb.com/try/download/community |

---

## 🍃 MongoDB Setup

### Option A — Local MongoDB (Recommended for beginners)

1. Download and install MongoDB Community:
   https://www.mongodb.com/try/download/community

2. Start MongoDB service:
   - **Windows:** Runs automatically as a service after install
   - **macOS:** `brew services start mongodb-community`
   - **Linux:** `sudo systemctl start mongod`

3. Verify it's running:
   ```
   mongosh
   ```
   You should see a `>` prompt. Type `exit` to quit.

4. The `.env` file is already set up:
   ```
   MONGO_URI=mongodb://localhost:27017/bookstore
   ```
   MongoDB will auto-create the `bookstore` database on first use.

---

### Option B — MongoDB Atlas (Free Cloud Database)

1. Go to https://www.mongodb.com/atlas/database
2. Sign up free → Create a free M0 cluster
3. Database Access → Add user with username & password
4. Network Access → Add IP `0.0.0.0/0` (allow all)
5. Connect → Drivers → Copy the connection string
6. Open `backend/.env` and replace:
   ```
   MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/bookstore?retryWrites=true&w=majority
   ```

---

## 🚀 Run the Project

### Terminal 1 — Backend

```bash
cd EXP1-6-mongo/backend
npm install
npm start
```

Expected output:
```
✅  MongoDB connected → localhost/bookstore
🚀  Server running  → http://localhost:5000
📦  Database        → MongoDB (Mongoose)
```

---

### Terminal 2 — Frontend

```bash
cd EXP1-6-mongo/frontend
npm install
npm run dev
```

Expected output:
```
  VITE v4.x  ready in ~400ms
  ➜  Local:   http://localhost:3000/
```

---

### Open in Browser

👉 http://localhost:3000

- Green dot on navbar = MongoDB connected ✅
- All book data is stored in MongoDB
- Changes persist after page refresh

---

## 🌐 REST API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/books | Get all books |
| GET | /api/books?search=X | Search by book name |
| GET | /api/books/:id | Get single book by MongoDB _id |
| POST | /api/books | Add new book |
| PUT | /api/books/:id | Update book |
| DELETE | /api/books/:id | Delete book |

---

## 📦 Book Schema (Mongoose)

```js
{
  bookName:  String  (required, trimmed)
  author:    String  (required, trimmed)
  price:     Number  (required, min: 0)
  category:  String  (required, enum validated)
  createdAt: Date    (auto — timestamps: true)
  updatedAt: Date    (auto — timestamps: true)
}
```

---

## 🛠 Troubleshooting

| Problem | Solution |
|---------|----------|
| `MongoDB connection failed` | Run `mongod` or start MongoDB service |
| `ECONNREFUSED 5000` | Start the backend first |
| Blank page in browser | Check browser console; run `npm install` again |
| Port 3000 in use | Change port in `vite.config.js` |
| Port 5000 in use | Change `PORT=5001` in `backend/.env` |

---

## ✅ Features

- Add / Edit / Delete books stored in MongoDB
- Real-time search using MongoDB `$regex`
- Form validation (frontend + Mongoose)
- MongoDB connection status shown in UI
- "Added On" date from MongoDB `timestamps`
- Auto-dismiss success/error alerts
- Separate router file (`AppRouter.jsx`)
- Reusable `BookForm` component
- Axios service module (`bookService.js`)
- Beautiful dark theme UI with Vite

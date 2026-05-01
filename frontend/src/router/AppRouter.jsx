import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar        from "../components/Navbar.jsx";
import HomePage      from "../pages/HomePage.jsx";
import AddBookPage   from "../pages/AddBookPage.jsx";
import ViewBooksPage from "../pages/ViewBooksPage.jsx";
import EditBookPage  from "../pages/EditBookPage.jsx";

function AppRouter() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/"         element={<HomePage />}      />
        <Route path="/books"    element={<ViewBooksPage />} />
        <Route path="/add"      element={<AddBookPage />}   />
        <Route path="/edit/:id" element={<EditBookPage />}  />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;

import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Footer from "./components/Footer";
import Products from "./components/Products";

function User() {
  return (
    <>
      <Navbar />
        <Routes>
          <Route index element={<Home />} />
          <Route path="Products" element={<Products />} />
        </Routes>
      <Footer />
    </>
  );
}

export default User;

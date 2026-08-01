import React from "react";
import Navbar from "./components/Navbar";
import { Route, Routes } from "react-router-dom";
import Products from "./components/Products";
import AddProduct from "./components/AddProduct";
import Settings from "./components/Settings";
import TopTab from "./components/TopTab";

function Admin() {
  return (
    <>
      <div className="flex">
        <Navbar />
        <div className="w-full">
          <TopTab />
          <Routes>
            <Route index element={<Products />} />
            <Route path="AddProduct" element={<AddProduct />} />
            <Route path="AddProduct/:id" element={<AddProduct />} />
            <Route path="Settings" element={<Settings />} />
          </Routes>
        </div>
      </div>
    </>
  );
}

export default Admin;

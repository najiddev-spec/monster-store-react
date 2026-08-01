import React, { useState } from "react";
import Btn from "../../../components/btn";
import { Link } from "react-router-dom";
import { Pencil, Trash2 } from "lucide-react";
import img from "../../../assets/Monster.png";
import { useSelector, useDispatch } from "react-redux";
import { deleteProduct } from "../../../features/products/productSlice";

function Products() {
  const products = useSelector((state) => state.products);
  console.log(products.image);
  const dispatch = useDispatch();
  const handleDelete = (id) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this product?"
  );

  if (confirmed) {
    dispatch(deleteProduct(id));
  }
};

  return (
    <div className="ml-[25vh] p-3.75 text-taupe-800">
      <div className="flex justify-between items-center mb-5">
        <div>
          <h3 className="font-extrabold text-3xl mb-2">INVENTORY MANAGEMENT</h3>
          <p className="text-stone-500 text-xs">
            Monitor, update, and manage your high-performance product
            <br /> catalog. Ensure stock levels match global demand peaks.
          </p>
        </div>
        <Link to="/Admin/AddProduct">
          <Btn
            className={"border-0 bg-taupe-800  text-white hover:bg-[#30AA49]"}
            txt={"+ ADD NEW PRODUCT"}
          />
        </Link>
      </div>
      <table className="w-full border-2 text-left">
        <tr className="bg-taupe-800 text-white [&_th]:py-5 [&_th]:px-4">
          <th>PREVIEW</th>
          <th>PRODUCT IDENTITY</th>
          <th>UNIT PRICE</th>
          <th>STOCK LEVEL</th>
          <th>STATUS</th>
          <th className="text-right">ACTIONS</th>
        </tr>
        {products.map((product) => (
          <tr className="border-2 [&_td]:px-4 [&_td]:py-5" key={product.id}>
            <td>
              <img src={product.image} className="w-15" />
            </td>
            <td>{product.name}</td>
            <td>{product.price}</td>
            <td>{product.stock}</td>
            <td className={product.stock<20&&"text-red-600"}>{product.stock > 20 ? "In Stock" : "Critical Low"}</td>
            <td className="text-right">
              <Link to={`/Admin/AddProduct/${product.id}`}>
                <button className="border px-2 py-1 mr-2 cursor-pointer duration-300 hover:bg-black hover:text-white">
                  <Pencil className="w-3.5" />
                </button>
              </Link>
              <button
                onClick={() => handleDelete(product.id)}
                className="border px-2 py-1 cursor-pointer text-red-600 duration-300 hover:bg-red-600 hover:text-white"
              >
                <Trash2 className="w-3.5" />
              </button>
            </td>
          </tr>
        ))}
      </table>
    </div>
  );
}

export default Products;

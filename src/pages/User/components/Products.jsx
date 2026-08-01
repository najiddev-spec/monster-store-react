import React from "react";
import ProductCard from "./ProductCard";
import { useSelector } from "react-redux";

function Products() {
  const products = useSelector((state) => state.products);
  
  return (
    <div
      className={`py-[10vh] ${
        products.length === 1
          ? "flex justify-center items-center"
          : "grid grid-cols-2 gap-5"
      }`}
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>

  );
}

export default Products;

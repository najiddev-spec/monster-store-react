import React, { useState } from "react";
import monster from "../assets/Monster.png";
import AccentButton from "../../../components/AccentButton";
import { useSelector } from "react-redux";

function ProductCard({product}) {
  const [qtyCount, setQtyCount] = useState(1);
  const products = useSelector((state) => state.products);

  return (
    <div
      key={product.id}
      className="px-[10%] h-[80vh] flex justify-center items-center"
    >
      <div className="flex items-center">
        {/* Image */}
        <div className="w-40 h-125 flex items-center  pr-5">
          <img
            className="w-full h-full object-contain"
            src={product.image}
            alt="Monster Energy Ultra"
          />
        </div>

        {/* Text */}
        <div className="w-[70%] pl-5">
          <h3 className="text-4xl font-bold leading-10 tracking-tighter mb-3">
            {product.name}
          </h3>
          <p className="mb-2 text-2xl font-semibold">
            {product.price}{" "}
            <span className="text-lg text-stone-500 line-through">₹250</span>
          </p>
          <p className="text-stone-700 leading-4 text-xs mb-2">
            {product.description}
          </p>
          <div className="flex gap-2">
            <p>Qty</p>
            <div className="flex gap-6 text-lg border-b mb-5">
              <button
                onClick={() => {
                  qtyCount - 1 && setQtyCount(qtyCount - 1);
                }}
                className="cursor-pointer hover:text-[#30AA49] duration-300"
              >
                -
              </button>
              <h1>{qtyCount}</h1>
              <button
                onClick={() => {
                  setQtyCount(qtyCount + 1);
                }}
                className="cursor-pointer hover:text-[#30AA49] duration-300"
              >
                +
              </button>
            </div>
          </div>
          <AccentButton className={"text-xs mr-4"} txt={"ADD TO CART"} />
          <AccentButton
            className={"text-xs bg-black text-white"}
            txt={"BUY IT NOW"}
          />
        </div>
      </div>
    </div>
  );
}
export default ProductCard;

import React from "react";
import Btn from "../../../components/btn";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  return (
    <div className="fixed left-0 top-0 h-screen w-[25vh] pl-5 border-r bg-white">
      <h1
        className={`mt-5 tracking-tight text-3xl font-black text-[#30AA49] leading-none`}
      >
        Monster
        <br />
        <span className="block text-stone-500 text-[.4em] pl-1 pt-2 font-normal leading-none">
          Admin Panel
        </span>
      </h1>
      <div className="text-xs flex flex-col gap-2 mt-36 pr-5">
        <Link to="/Admin">
          <Btn
            txt={"Products"}
            className={`border-0 w-full text-left duration-300 ${
              location.pathname === "/Admin"
                ? "bg-[#30AA49] text-white border-2 border-black"
                : "hover:bg-stone-200 border-2 border-white"
            }`}
          />
        </Link>
        <Link to="/Admin/AddProduct">
          <Btn
            txt={"Add Product"}
            className={`border-0 w-full text-left duration-300 ${
              location.pathname === "/Admin/AddProduct"
                ? "bg-[#30AA49] text-white border-2 border-black"
                : "hover:bg-stone-200 border-2 border-white"
            }`}
          />
        </Link>
        <Link to="/Admin/Settings">
          <Btn
            txt={"Settings"}
            className={`border-0 w-full text-left ${
              location.pathname === "/Admin/Settings"
                ? "bg-[#30AA49] text-white border-2 border-black"
                : "hover:bg-stone-200 border-2 border-white"
            }`}
          />
        </Link>
      </div>
      <Link to="/">
        <button className="text-xs cursor-pointer absolute left-0 bottom-0 border-t w-full px-5 py-4 text-left">
          LOGOUT
        </button>
      </Link>
    </div>
  );
}

export default Navbar;

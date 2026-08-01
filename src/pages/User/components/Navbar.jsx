import React, { useEffect, useState } from "react";
import logo from "../../../assets/monsterLogo.png";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === "/User";

  return (
    <div className="fixed text-xs w-full bg-white flex px-10 justify-between items-center border-bottom border h-[10vh]">
      <img src={logo} alt="logo of monster" className="w-5" />
      <ul className="flex gap-10">
        <Link to="/User">
          <li
            className={`hover:text-[#30AA49] duration-300 ${!isHome && "text-stone-600"}`}
          >
            Home
          </li>
        </Link>
        <Link to="/User/Products">
          <li
            className={`hover:text-[#30AA49] duration-300 ${isHome && "text-stone-600"}`}
          >
            Products
          </li>
        </Link>
      </ul>
      <Link to='/'>
        <button className="border border-black px-5 py-1 cursor-pointer hover:text-[#30AA49] duration-200">
          LogOut
        </button>
      </Link>
    </div>
  );
}

export default Navbar;

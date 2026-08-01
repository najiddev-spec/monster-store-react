import React from "react";
import Profile from "../assets/NajidProfilePic.png";
import { useLocation } from "react-router-dom";
function TopTab() {
    const location = useLocation()
  return (
    <div className="ml-[25vh] flex justify-between items-center border-b p-4">
      <h3 className="font-extrabold text-xl text-taupe-800 ">{location.pathname==='/Admin'&&'Products'||location.pathname==='/Admin/AddProduct'&&'Add Products'||location.pathname==='/Admin/Settings'&&'Settings'}</h3>
      <div className="flex gap-3 items-center">
        <p className="text-taupe-800 ">Hey Najid!!</p>
        <img src={Profile} className="border w-10 h-10 object-cover" />
      </div>
    </div>
  );
}

export default TopTab;

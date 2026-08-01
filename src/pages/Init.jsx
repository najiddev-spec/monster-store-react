import React from "react";
import AccentButton from "../components/AccentButton";
import { Link } from "react-router-dom";

function Init() {
  return (
    <div className="flex justify-center items-center h-screen bg-stone-200">
      <div className="w-[30%] min-h-[20vh] border flex justify-center items-center gap-5">
        <Link to="/User">
          <AccentButton txt="User" />
        </Link>
        <Link to="/Admin">
          <AccentButton txt="Admin" />
        </Link>
      </div>
    </div>
  );
}

export default Init;

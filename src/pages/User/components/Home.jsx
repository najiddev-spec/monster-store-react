import React from "react";
import underline from "../assets/underline.png";
import ProductSwiper from "./ProductSwiper/ProductSwiper";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="pt-[10vh] h-[90vh]">
      <div className="flex h-full">
        <div className="w-1/2  border-r flex flex-col justify-center px-10">
          <h2 className="text-8xl font-bold leading-20 tracking-tighter mb-12">
            Be the
            <br />
            <span className="relative">
              <span className="relative z-50">Monster.</span>
              <img
                src={underline}
                alt=""
                className="absolute left-1/2 -translate-x-1/2 -bottom-7 scale-x-150"
              />
            </span>
          </h2>
          <p className="mb-6 text-stone-600 leading-4 text-xs">
            In a world that never slows down, Monster delivers the ultimate
            balance of sharp mental clarity and smooth physical vitality.
            Formulated with premium plant-based caffeine, nootropics, and real
            fruit extracts, it gives your brain the spark it needs to stay
            locked in while keeping your body at peak performance. No artificial
            junk, no sugar spikes, and zero compromise, just pure, uninterrupted
            drive to help you turn ambition into action.
          </p>
          <div>
            <Link to="/User/Products">
              <button className="group border border-black px-5 py-1 cursor-pointer">
                GET YOUR{" "}
                <span className="group-hover:text-[#30AA49] duration-200">
                  MONSTER
                </span>{" "}
                OUT
              </button>
            </Link>
          </div>
        </div>
        <ProductSwiper />
      </div>
    </div>
  );
}

export default Home;

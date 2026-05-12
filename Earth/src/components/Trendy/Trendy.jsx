import React from "react";
import plantImg from "../../assets/plant1.png";
import { FiShoppingBag } from "react-icons/fi";

const Trendy = () => {
  return (
    <section className="relative py-24 overflow-hidden">

      {/* Heading */}
      <div className="text-center mb-24">
        <h1 className="text-white text-5xl font-semibold">
          Our Trendy Plants
        </h1>
      </div>

      {/* Card */}
      <div className="flex justify-center px-8">

        <div
          className="
            relative
            w-full
            max-w-[1050px]
            min-h-[320px]
            rounded-[60px]
            border
            border-white/10
            bg-[rgba(255,255,255,0.08)]
            backdrop-blur-xl
            shadow-2xl
            flex
            items-center
            justify-between
            px-16
          "
        >

          {/* Overlay */}
          <div className="absolute inset-0 rounded-[60px] bg-gradient-to-r from-white/5 to-transparent"></div>

          {/* Plant Image */}
          <div className="relative z-10 -ml-12 -mt-10">

            <img
              src={plantImg}
              alt="plant"
              className="
                w-[340px]
                object-contain
                drop-shadow-[0_25px_50px_rgba(0,0,0,0.7)]
              "
            />

          </div>

          {/* Content */}
          <div className="relative p-10 z-10 max-w-[420px] text-white">

            <h2 className="text-4xl font-semibold leading-tight">
              For Your Desk Decorations
            </h2>

            <p className="text-zinc-300 text-sm leading-7 mt-5">
              Add freshness and elegance to your workspace with
              aesthetic indoor plants that create a peaceful vibe.
            </p>

            <h3 className="text-4xl font-bold mt-6">
              Rs. 599/-
            </h3>

            {/* Buttons */}
            <div className="flex items-center gap-4 mt-7">

              <button
                className="
                  border
                  border-white
                  px-8
                  py-3
                  rounded-xl
                  text-white
                  hover:bg-white
                  hover:text-black
                  transition-all
                  duration-300
                "
              >
                Explore
              </button>

              <button
                className="
                  w-12
                  h-12
                  border
                  border-white
                  rounded-xl
                  flex
                  items-center
                  justify-center
                  text-white
                  hover:bg-white
                  hover:text-black
                  transition-all
                  duration-300
                "
              >
                <FiShoppingBag size={20} />
              </button>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Trendy;

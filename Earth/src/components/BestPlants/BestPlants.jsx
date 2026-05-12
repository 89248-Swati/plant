import React from "react";
import plantImg from "../../assets/plant1.png";
import { FiChevronRight } from "react-icons/fi";

const BestPlants = () => {
  return (
    <section className="bg-[#071306] py-24 px-6 overflow-hidden">

      {/* Title */}
      <div className="flex justify-center mb-20">
        <div className="relative">

          <h1 className="text-white text-[46px] font-semibold tracking-wide">
            Our Best o2
          </h1>

          {/* Top Border Design */}
          <span className="absolute -left-6 top-2 w-8 h-8 border-l-2 border-t-2 border-lime-400 rounded-tl-xl"></span>

          <span className="absolute -right-6 top-2 w-8 h-8 border-r-2 border-t-2 border-lime-400 rounded-tr-xl"></span>

        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-[1180px] mx-auto">

        <div
          className="
            relative
            rounded-[42px]
            border
            border-white/10
            bg-[rgba(255,255,255,0.04)]
            backdrop-blur-lg
            min-h-[470px]
            flex
            items-center
            justify-between
            px-14
            py-10
            overflow-hidden
          "
        >

          {/* Gradient Glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-lime-400/5 to-transparent"></div>

          {/* Plant Image */}
          <div className="relative z-10 w-1/2 flex items-center">

            <img
              src={plantImg}
              alt="plant"
              className="
                w-[420px]
                object-contain
                drop-shadow-[0_35px_60px_rgba(0,0,0,0.65)]
                -ml-16
              "
            />

          </div>

          {/* Content */}
          <div className="relative z-10 w-1/2 text-white pr-6">

            <h2 className="text-[38px] leading-tight font-semibold text-[#F2FFF2]">
              We Have Small And Best O2 Plants Collection’s
            </h2>

            <p className="text-[#B7C9B0] text-[15px] leading-8 mt-8">
              Oxygen-producing plants, often referred to as “O2 plants,”
              are those that release oxygen into the atmosphere through
              the process of photosynthesis.
            </p>

            <p className="text-[#B7C9B0] text-[15px] leading-8 mt-6">
              Many plants can help filter out pollutants and toxins from
              the air, such as formaldehyde, benzene, and
              trichloroethylene. This makes the air cleaner and healthier
              to breathe.
            </p>

            {/* Bottom Actions */}
            <div className="flex items-center justify-between mt-10">

              {/* Explore Button */}
              <button
                className="
                  border
                  border-white/30
                  px-8
                  py-3
                  rounded-xl
                  text-white
                  transition-all
                  duration-300
                  hover:bg-white
                  hover:text-black
                "
              >
                Explore
              </button>

              {/* Pagination */}
              <div className="flex items-center gap-5">

                <span className="text-lime-400 text-sm font-medium">
                  01/04
                </span>

                <button
                  className="
                    w-10
                    h-10
                    rounded-full
                    border
                    border-white/20
                    flex
                    items-center
                    justify-center
                    transition-all
                    duration-300
                    hover:bg-lime-400
                    hover:text-black
                  "
                >
                  <FiChevronRight size={18} />
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Slider Dots */}
      <div className="flex justify-center gap-3 mt-12">

        <span className="w-3 h-3 rounded-full bg-white"></span>

        <span className="w-3 h-3 rounded-full bg-white/40"></span>

        <span className="w-3 h-3 rounded-full bg-white/40"></span>

      </div>

    </section>
  );
};

export default BestPlants;
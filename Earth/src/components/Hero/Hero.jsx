import React from "react";
import { FaPlay } from "react-icons/fa";
import plant from "../../assets/plant1.png"

const Hero = () => {
  return (
    <section className="relative w-full min-h-screen flex items-center px-20 text-white overflow-hidden">
      
      {/* Left Content */}
      <div className="flex-1 z-10">
        <h1 className="text-6xl font-bold leading-tight mb-6">
          Earth's Exhale
        </h1>

        <p className="text-gray-300 max-w-lg mb-6">
          “Earth Exhale symbolizes the purity and vitality of the Earth's
          natural environment and its essential role in sustaining life.”
        </p>

        <div className="flex items-center gap-4">
          <button className="px-6 py-2 border border-white rounded-full hover:bg-white hover:text-black transition">
            Buy Now
          </button>

          <div className="flex items-center gap-2 cursor-pointer">
            <div className="w-10 h-10 flex items-center justify-center border border-white rounded-full">
              <FaPlay size={12} />
            </div>
            <span className="text-sm">Live Demo</span>
          </div>
        </div>

        {/* Review Card */}
        <div className="mt-10 bg-white/10 backdrop-blur-md p-4 rounded-xl w-[280px]">
          <p className="text-sm text-gray-200">
            I can't express how thrilled I am with my new natural plant! They
            bring such a fresh and vibrant energy to my home.
          </p>

          <div className="flex items-center gap-3 mt-4">
            <img
              src=""
              alt="user"
              className="w-8 h-8 rounded-full"
            />
            <span className="text-sm">Ronnie Hamill</span>
          </div>
        </div>
      </div>

      {/* Right Card */}
      <div className="flex-1 flex justify-center items-center">
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl w-[280px] text-center relative">
          
          <img
            src={plant}
            alt="plant"
            className="w-40 mx-auto mb-4"
          />

          <p className="text-gray-300 text-sm">Indoor Plant</p>
          <h3 className="text-lg font-semibold mb-3">Aglaonema plant</h3>

          <button className="px-4 py-2 border border-white rounded-full text-sm hover:bg-white hover:text-black transition">
            Buy Now
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-4">
            <span className="w-2 h-2 bg-white rounded-full"></span>
            <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
            <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
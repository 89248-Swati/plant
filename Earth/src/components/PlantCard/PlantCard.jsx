import React from "react";
import { FiShoppingBag } from "react-icons/fi";
import plantImg from "../../assets/plant2.png";

const PlantCard = () => {
  return (
    <section className="py-20 px-6">

      <div
        className="
          relative
          max-w-[1100px]
          h-[320px]
          mx-auto
          rounded-[60px]
          border
          border-white/10
          bg-[rgba(255,255,255,0.06)]
          backdrop-blur-xl
          overflow-hidden
          flex
          items-center
          justify-between
          px-16
        "
      >

        {/* Blur Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent"></div>

        {/* Content */}
        <div className="relative z-10 max-w-[420px] text-white">

          <h2 className="text-4xl font-semibold leading-tight">
            For Your Desks Decorations
          </h2>

          <p className="text-zinc-300 text-sm leading-6 mt-5">
            The greenery adds a touch of nature and serenity to my
            desk, making it feel more inviting and calming.
          </p>

          <h3 className="text-4xl font-bold mt-6">
            Rs. 399/-
          </h3>

          {/* Buttons */}
          <div className="flex items-center gap-4 mt-6">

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
              <FiShoppingBag size={18} />
            </button>

          </div>

        </div>

        {/* Plant Image */}
        <div className="relative z-10 -mt-20">

          <img
            src={plantImg}
            alt="plant"
            className="
              w-[300px]
              object-contain
              drop-shadow-[0_25px_50px_rgba(0,0,0,0.7)]
            "
          />

        </div>

      </div>

    </section>
  );
};

export default PlantCard;
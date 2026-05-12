import React from "react";
import { FiShoppingBag } from "react-icons/fi";

import plant1 from "../../assets/plant1.png";
import plant2 from "../../assets/plant2.png";
import plant3 from "../../assets/plant3.png";
import plant4 from "../../assets/plant4.png";
import plant5 from "../../assets/plant5.png";
import plant6 from "../../assets/plant6.png";

const plants = [
  {
    id: 1,
    name: "Aglaonema plant",
    price: "Rs. 300/-",
    image: plant1,
    desc: "The Aglaonema plant, commonly known as Chinese Evergreen.",
  },
  {
    id: 2,
    name: "Plantain Lilies",
    price: "Rs. 380/-",
    image: plant2,
    desc: "Hostas are primarily grown for their lush decorative leaves.",
  },
  {
    id: 3,
    name: "Cactus",
    price: "Rs. 259/-",
    image: plant3,
    desc: "It is known for their ability to thrive in arid environments.",
  },
  {
    id: 4,
    name: "Swiss cheese Plant",
    price: "Rs. 400/-",
    image: plant4,
    desc: "It is a popular tropical houseplant known for its leaves.",
  },
  {
    id: 5,
    name: "Sansevieria plant",
    price: "Rs. 450/-",
    image: plant5,
    desc: "It is a popular indoor plant admired for its appearance.",
  },
  {
    id: 6,
    name: "Agave plant",
    price: "Rs. 359/-",
    image: plant6,
    desc: "The Agave plant is a genus of succulent plants.",
  },
];

const TopSellingPlants = () => {
  return (
    <section className="py-24 px-6 overflow-hidden">

      {/* Heading */}
      <div className="text-center mb-20">
        <h1 className="text-white text-5xl font-semibold">
          Our Top Selling Plants
        </h1>
      </div>

      {/* Grid */}
      <div className="max-w-[1200px] mx-auto grid grid-cols-3 gap-10">

        {plants.map((plant) => (
          <div
            key={plant.id}
            className="
              relative
              rounded-[35px]
              border
              border-white/10
              bg-[rgba(255,255,255,0.06)]
              backdrop-blur-xl
              overflow-hidden
              px-6
              pt-6
              pb-8
              transition-all
              duration-300
              hover:-translate-y-2
              hover:shadow-2xl
            "
          >

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent"></div>

            {/* Image */}
            <div className="relative z-10 flex justify-center -mt-10">

              <img
                src={plant.image}
                alt={plant.name}
                className="
                  w-[170px]
                  h-[170px]
                  object-contain
                  drop-shadow-[0_20px_40px_rgba(0,0,0,0.7)]
                "
              />

            </div>

            {/* Content */}
            <div className="relative z-10 text-white mt-2">

              <h2 className="text-2xl font-medium">
                {plant.name}
              </h2>

              <p className="text-zinc-300 text-sm leading-6 mt-3">
                {plant.desc}
              </p>

              {/* Bottom */}
              <div className="flex items-center justify-between mt-5">

                <h3 className="text-3xl font-semibold">
                  {plant.price}
                </h3>

                <button
                  className="
                    w-11
                    h-11
                    rounded-xl
                    border
                    border-white/20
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

          </div>
        ))}

      </div>

    </section>
  );
};

export default TopSellingPlants;
import React from "react";
import plant from "../../assets/logoPlant.png"

const Footer = () => {
  return (
    <footer className="bg-[#071306] pt-20 pb-10 px-8">

      <div className="max-w-[1200px] mx-auto">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">

          {/* Left Section */}
          <div>

            {/* Logo */}
            <div className="flex items-center gap-3">

              <span className="text-4xl">

                <img src={plant} className="w-10 h-10"></img>
              </span>

              <h1 className="text-white text-4xl font-semibold tracking-wide">
                FloraVision.
              </h1>

            </div>

            {/* Description */}
            <p className="text-[#B7C9B0] text-[15px] leading-7 mt-6 max-w-[320px]">
              "From lush indoor greens to vibrant outdoor blooms,
              our plants are crafted to thrive and elevate your
              living environment."
            </p>

            {/* Socials */}
            <div className="flex items-center gap-8 mt-12">

              <button className="text-white text-sm font-semibold tracking-widest hover:text-lime-300 transition-all duration-300">
                FB
              </button>

              <button className="text-white text-sm font-semibold tracking-widest hover:text-lime-300 transition-all duration-300">
                TW
              </button>

              <button className="text-white text-sm font-semibold tracking-widest hover:text-lime-300 transition-all duration-300">
                LI
              </button>

            </div>

          </div>

          {/* Middle Links */}
          <div className="md:pl-16">

            <h2 className="text-white text-xl font-semibold mb-8">
              Quick Link's
            </h2>

            <div className="flex flex-col gap-5">

              <a
                href="/"
                className="text-[#B7C9B0] text-sm hover:text-lime-300 transition-all duration-300"
              >
                Home
              </a>

              <a
                href="/plants"
                className="text-[#B7C9B0] text-sm hover:text-lime-300 transition-all duration-300"
              >
                Type's Of plant's
              </a>

              <a
                href="/contact"
                className="text-[#B7C9B0] text-sm hover:text-lime-300 transition-all duration-300"
              >
                Contact
              </a>

              <a
                href="/privacy"
                className="text-[#B7C9B0] text-sm hover:text-lime-300 transition-all duration-300"
              >
                Privacy
              </a>

            </div>

          </div>

          {/* Right Section */}
          <div>

            <h2 className="text-white text-xl font-semibold mb-8">
              For Every Update.
            </h2>

            {/* Subscribe */}
            <div className="flex items-center border border-white/20 rounded-md overflow-hidden max-w-[360px]">

              <input
                type="email"
                placeholder="Enter Email"
                className="
                  w-full
                  bg-transparent
                  px-5
                  py-4
                  text-white
                  outline-none
                  placeholder:text-[#7C8B78]
                "
              />

              <button
                className="
                  bg-white
                  text-black
                  text-xs
                  font-semibold
                  px-6
                  py-4
                  hover:bg-lime-300
                  transition-all
                  duration-300
                "
              >
                SUBSCRIBE
              </button>

            </div>

            {/* Copyright */}
            <p className="text-[#7C8B78] text-sm mt-20">
              FloraVision © all right reserve
            </p>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
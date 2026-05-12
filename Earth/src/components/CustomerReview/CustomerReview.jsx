import React from "react";

const reviews = [
  {
    name: "Shelly Russel",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200",
    review:
      "Just got my hands on some absolutely awesome plants, and I couldn't be happier!",
  },
  {
    name: "Lula Rolfson",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200",
    review:
      "Each one has its own unique charm and personality, and they've already started brightening up my space.",
  },
  {
    name: "Carol Huels",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200",
    review:
      "It's like bringing a little piece of nature indoors. Definitely worth the investment!",
  },
];

const CustomerReview = () => {
  return (
    <section className="relative py-24 overflow-hidden bg-[#081207]">

      {/* Heading */}
      <div className="text-center mb-24">
        <h1
          className="
            text-[#E8F5E9]
            text-5xl
            font-semibold
            relative
            inline-block
            tracking-wide
          "
        >
          Customer Review

          {/* Underline */}
          <span
            className="
              absolute
              left-0
              -bottom-3
              w-full
              h-[2px]
              bg-[#A3E635]
            "
          ></span>
        </h1>
      </div>

      {/* Cards */}
      <div className="flex justify-center px-8">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl">

          {reviews.map((review, index) => (
            <div
              key={index}
              className="
                relative
                w-[320px]
                min-h-[250px]
                rounded-[40px]
                border
                border-white/10
                bg-[rgba(255,255,255,0.05)]
                backdrop-blur-xl
                shadow-[0_20px_60px_rgba(0,0,0,0.4)]
                overflow-hidden
                p-8
                transition-all
                duration-300
                hover:-translate-y-2
                hover:border-lime-300/30
              "
            >

              {/* Glow Overlay */}
              <div className="absolute inset-0 rounded-[40px] bg-gradient-to-br from-lime-300/10 to-transparent"></div>

              {/* Profile */}
              <div className="relative z-10 flex items-center gap-4 mb-6">

                <img
                  src={review.image}
                  alt={review.name}
                  className="
                    w-14
                    h-14
                    rounded-full
                    object-cover
                    border-2
                    border-lime-300
                  "
                />

                <div>

                  {/* Name */}
                  <h3 className="text-[#F5FFF6] text-lg font-semibold">
                    {review.name}
                  </h3>

                  {/* Stars */}
                  <div className="flex text-[#D9F99D] text-sm mt-1">
                    ★ ★ ★ ★ ★
                  </div>

                </div>

              </div>

              {/* Review Text */}
              <p className="relative z-10 text-[#B7C9B0] text-sm leading-7">
                {review.review}
              </p>

              {/* Bottom Glow */}
              <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-lime-300/5 to-transparent"></div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default CustomerReview;
import React from "react";
import { Link } from "react-router-dom";

const fragrances = [
  {
    name: "Maknoun",
    image: "https://lundary.vercel.app/home/maknoun.jpg",
    description:
      "A luxurious fragrance that embodies the charm of a confident man. A refined blend of fresh fruits, elegant florals, and warm woods.",
    price: "150 QAR",
  },
  {
    name: "Mad",
    image: "https://lundary.vercel.app/home/mad.jpg",
    description:
      "A powerful masculine fragrance that radiates prestige and luxury. A unique composition blending saffron, jasmine, and amber.",
    price: "180 QAR",
  },
  {
    name: "Lulwa",
    image: "https://lundary.vercel.app/home/lulwa.jpg",
    description:
      "The fragrance of radiant femininity, combining modern freshness with timeless elegance. A stunning blend of citrus and floral notes.",
    price: "160 QAR",
  },
  {
    name: "Sadaf",
    image: "https://lundary.vercel.app/home/sadf.jpg",
    description:
      "A refreshing fragrance for both men and women, featuring bright citrus notes, warm ginger, and ambergris undertones.",
    price: "170 QAR",
  },
];

const SignatureFragrances = () => {
  return (
    <section className="bg-gray-50 py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-12 flex flex-col items-center">
      {/* --- Heading --- */}
      <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 text-center leading-tight">
        Akoya Signature Fragrances
      </h1>
      <p className="text-gray-600 text-sm sm:text-base md:text-lg mb-10 text-center max-w-2xl">
        Premium scents crafted to elevate your laundry experience
      </p>

      {/* --- Cards Grid --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8 lg:gap-10 max-w-7xl w-full">
        {fragrances.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md overflow-hidden transform transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            {/* --- Image --- */}
            <div className="overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-48 sm:h-56 md:h-60 lg:h-64 object-cover transition-transform duration-500 hover:scale-110"
              />
            </div>

            {/* --- Card Content --- */}
            <Link to="/booknow">
              <div className="p-5 sm:p-6 flex flex-col justify-between h-auto md:h-64">
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                    {item.name}
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed line-clamp-4">
                    {item.description}
                  </p>
                </div>

                {/* --- Price & Button --- */}
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-base sm:text-lg font-semibold text-yellow-500">
                    {item.price}
                  </span>
                  <button className="bg-yellow-500 hover:bg-yellow-600 text-white text-xs sm:text-sm font-semibold px-4 sm:px-5 py-1.5 sm:py-2 rounded-full transition duration-300">
                    Add
                  </button>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SignatureFragrances;

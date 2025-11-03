import React, { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";

const packagingOptions = [
  {
    id: 1,
    title: "Plastic Wrap",
    price: "Included",
    img: "https://lundary.vercel.app/home/professionalCollection.jpg",
    description:
      "Crystal-clear protective wrapping with our embossed gold seal for discreet luxury.",
    features: [
      "Medical-grade transparency",
      "Anti-static interior",
      "Recyclable material",
      "Tamper-evident closure",
    ],
  },
  {
    id: 2,
    title: "Luxury Fabric Wrap",
    price: "+25 QAR",
    img: "https://lundary.vercel.app/home/package.jpg",
    description:
      "Cashmere-lined protective casing with magnetic closure and monogram option.",
    features: [
      "Italian wool exterior",
      "Silk-lined interior",
      "Magnetic seal",
      "Reusable design",
    ],
  },
  {
    id: 3,
    title: "Premium Gift Box",
    price: "+50 QAR",
    img: "https://lundary.vercel.app/home/middle.jpg",
    description:
      "Handcrafted wooden presentation case with velvet interior and scent capsule.",
    features: [
      "Sandalwood construction",
      "French velvet lining",
      "Integrated scent capsule",
      "Heirloom quality",
    ],
  },
];

const PackagingOptions = () => {
  const [selectedId, setSelectedId] = useState(2);

  return (
    <section className="bg-[#fafafa] min-h-screen py-12 sm:py-16 lg:py-20 px-4 sm:px-8 lg:px-16">
      {/* --- Heading --- */}
      <div className="text-center mb-10 sm:mb-14">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 mb-3">
          The Final Touch
        </h2>
        <p className="text-[#d4af37] font-semibold text-sm sm:text-base md:text-lg tracking-wide uppercase">
          — Packaging Options —
        </p>
      </div>

      {/* --- Cards Grid --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 max-w-7xl mx-auto">
        {packagingOptions.map((option) => (
          <motion.div
            key={option.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: option.id * 0.2 }}
            onClick={() => setSelectedId(option.id)}
            className={`relative cursor-pointer bg-white rounded-2xl overflow-hidden flex flex-col transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${
              selectedId === option.id
                ? "border-4 border-[#d4af37] scale-[1.03] shadow-xl"
                : "border border-gray-200 shadow-md"
            } w-full max-w-[380px] sm:max-w-none mx-auto`}
          >
            {/* --- "Selected" Ribbon --- */}
            {selectedId === option.id && (
              <div className="absolute top-3 right-[-45px] w-[160px] bg-[#d4af37] text-white text-[11px] sm:text-[12px] font-semibold py-1 text-center rotate-45 shadow-lg tracking-widest z-30">
                SELECTED
              </div>
            )}

            {/* --- Image --- */}
            <div className="relative bg-gray-50">
              <img
                src={option.img}
                alt={option.title}
                className="w-full h-48 sm:h-56 md:h-60 lg:h-64 object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute bottom-3 left-3 text-black text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-full shadow-md bg-[#d4af37]">
                {option.price}
              </div>
            </div>

            {/* --- Content --- */}
            <div className="p-4 sm:p-5 flex flex-col flex-grow">
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                {option.title}
              </h3>
              <p className="text-gray-600 text-sm sm:text-base mb-4 leading-relaxed">
                {option.description}
              </p>

              <ul className="text-gray-700 text-sm sm:text-base space-y-1 sm:space-y-2">
                {option.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <span className="text-[#d4af37] mr-2 font-bold">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>

      {/* --- Continue Button --- */}
      <Link to="/booknow">
        <div className="flex justify-center mt-14 sm:mt-16">
          <button className="flex items-center gap-2 bg-black text-white px-6 sm:px-8 py-3 sm:py-4 rounded-2xl hover:bg-gray-800 transition-all duration-300 shadow-md hover:scale-105 text-sm sm:text-base font-semibold">
            <ShoppingCart className="w-5 h-5" />
            <span>Book Your Order</span>
          </button>
        </div>
      </Link>
    </section>
  );
};

export default PackagingOptions;

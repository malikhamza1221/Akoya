import React from "react";
import { Star, Shirt, Shield } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const SignatureLines = () => {
  const collections = [
    {
      id: 1,
      title: "The Platinum Care",
      desc: "Our highest tier service for your most precious garments. Hand-washed, steamed, and wrapped in protective tissue.",
      image: "https://lundary.vercel.app/home/platinumCare.jpg",
      icon: <Star className="text-yellow-800" size={20} />,
    },
    {
      id: 2,
      title: "Executive Collection",
      desc: "Precision care for business attire. Perfect creases, stain removal, and fabric revitalization for your professional image.",
      image: "https://lundary.vercel.app/home/eco.jpg",
      icon: <Shirt className="text-blue-700" size={20} />,
    },
    {
      id: 3,
      title: "Couture Preservation",
      desc: "Specialized care for designer pieces and delicate fabrics. Museum-quality cleaning to maintain texture and color integrity.",
      image: "https://lundary.vercel.app/home/pressing.jpg",
      icon: <Shield className="text-blue-900" size={20} />,
    },
  ];

  return (
    <section className="py-14 md:py-20 bg-white text-gray-800 overflow-hidden">
      {/* --- Section Header --- */}
      <motion.div
        className="text-center mb-12 md:mb-16 px-4"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-900 leading-snug">
          Signature Lines
        </h2>
        <p className="text-yellow-600 tracking-widest font-medium mt-2 uppercase text-sm md:text-base">
          The Akoya Collection
        </p>
        <div className="mx-auto mt-3 w-16 sm:w-20 h-[2px] bg-yellow-400 rounded-full"></div>
      </motion.div>

      {/* --- Collection Cards --- */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 px-5 sm:px-8 md:px-10">
        {collections.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: index * 0.2,
              ease: "easeOut",
            }}
            whileHover={{
              scale: 1.04,
              y: -6,
              transition: { duration: 0.3 },
            }}
            className="relative rounded-2xl overflow-hidden shadow-xl group cursor-pointer"
          >
            {/* Background Image */}
            <div
              className="h-64 sm:h-72 md:h-80 lg:h-96 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: `url(${item.image})` }}
            ></div>

            {/* Soft Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>

            {/* Card Content */}
            <div className="absolute bottom-5 sm:bottom-6 left-4 sm:left-5 right-4 sm:right-5 text-white">
              <div className="flex items-center mb-3">
                <div className="bg-yellow-300/90 p-2 rounded-full mr-3 shadow-md">
                  {item.icon}
                </div>
                <h3 className="text-base sm:text-lg md:text-xl font-semibold">
                  {item.title}
                </h3>
              </div>
              <p className="text-xs sm:text-sm md:text-base text-gray-100 mb-4 leading-relaxed line-clamp-3">
                {item.desc}
              </p>

              {/* Discover Button */}
              <Link to="/services">
                <motion.button
                  whileHover={{ scale: 1.07 }}
                  whileTap={{ scale: 0.96 }}
                  className="bg-yellow-400 text-black font-medium px-5 sm:px-6 md:px-7 py-2 sm:py-2.5 md:py-3 rounded-full shadow-sm hover:bg-yellow-500 transition-all duration-300 tracking-wide text-sm sm:text-base"
                >
                  Discover →
                </motion.button>
              </Link>
            </div>
          </motion.div>
        ))}
      </div>

      {/* --- View All Collection Button --- */}
      <div className="flex justify-center mt-10 md:mt-14">
        <Link to="/services">
          <button className="group flex items-center gap-2 bg-white text-black border border-gray-300 px-7 sm:px-8 md:px-10 py-2.5 sm:py-3 rounded-full font-semibold shadow-md hover:bg-black hover:text-white transition-all duration-500 text-sm sm:text-base">
            View All Collection
            <span className="transform transition-transform duration-500 group-hover:translate-x-2">
              →
            </span>
          </button>
        </Link>
      </div>
    </section>
  );
};

export default SignatureLines;

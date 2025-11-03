import React, { useEffect, useRef } from "react";
import Flickity from "flickity";
import "flickity/css/flickity.css";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Slider = () => {
  const flickityRef = useRef(null);

  useEffect(() => {
    flickityRef.current = new Flickity(".main-carousel", {
      wrapAround: true,
      autoPlay: 4000,
      pauseAutoPlayOnHover: false,
      prevNextButtons: false,
      pageDots: true,
      draggable: true,
      fade: true,
    });

    return () => flickityRef.current.destroy();
  }, []);

  const slides = [
    {
      title: "Premium Garment Care",
      subtitle: "Experience luxury fabric treatment with a soft touch.",
      image: "https://lundary.vercel.app/home/platinumCare.jpg",
    },
    {
      title: "Eco-Friendly Cleaning",
      subtitle: "Sustainable washing with planet-safe detergents.",
      image: "https://lundary.vercel.app/home/eco.jpg",
    },
    {
      title: "Premium Fabric Care",
      subtitle: "Gentle pressing and professional finishing for every garment.",
      image: "https://lundary.vercel.app/home/pressing.jpg",
    },
  ];

  return (
    <div className="main-carousel w-full h-[100vh] overflow-hidden relative">
      {slides.map((slide, index) => (
        <div
          key={index}
          className="carousel-cell relative w-full h-[100vh] flex items-center justify-start bg-cover bg-center overflow-hidden"
          style={{
            backgroundImage: `url(${slide.image})`,
          }}
        >
          {/* Overlay for readability */}
          <div className="absolute inset-0 bg-black/40 md:bg-black/30"></div>

          {/* Floating Sparkles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(10)].map((_, i) => (
              <motion.span
                key={i}
                className="absolute w-1 h-1 bg-yellow-400 rounded-full opacity-70"
                initial={{
                  x: Math.random() * window.innerWidth,
                  y: Math.random() * window.innerHeight,
                  scale: 0,
                }}
                animate={{
                  y: [Math.random() * 800, -50],
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                }}
                transition={{
                  duration: 5 + Math.random() * 5,
                  repeat: Infinity,
                  delay: Math.random() * 3,
                }}
              />
            ))}
          </div>

          {/* Background zoom animation */}
          <motion.div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
            initial={{ scale: 1 }}
            animate={{ scale: 1.1 }}
            transition={{
              duration: 12,
              ease: "easeInOut",
              repeat: Infinity,
              repeatType: "reverse",
            }}
          ></motion.div>

          {/* Text content */}
          <div className="relative z-10 px-6 sm:px-10 md:px-20 max-w-[90%] sm:max-w-lg md:max-w-2xl">
            <motion.h2
              className="text-white text-3xl sm:text-4xl md:text-6xl font-light drop-shadow-lg mb-4 leading-snug"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              {slide.title}
            </motion.h2>

            <motion.p
              className="text-amber-300 text-base sm:text-lg md:text-xl mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              {slide.subtitle}
            </motion.p>

            <Link to="/booknow">
              <motion.button
                whileHover={{
                  scale: 1.05,
                  rotate: [0, -1, 1, 0],
                  transition: { duration: 0.3, repeat: 1 },
                }}
                className="bg-yellow-400 text-gray-900 font-semibold px-6 py-2 sm:px-8 sm:py-3 rounded-full shadow-md hover:bg-yellow-500 transition-all duration-300 text-sm sm:text-base"
              >
                Schedule Pickup →
              </motion.button>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Slider;

import React, { useEffect, useRef } from "react";
import Flickity from "flickity";
import "flickity/css/flickity.css";
import { Link } from "react-router-dom";

const Slider2Page = () => {
  const carouselRef = useRef(null);
  const flickityRef = useRef(null);

  useEffect(() => {
    flickityRef.current = new Flickity(carouselRef.current, {
      wrapAround: true,
      autoPlay: 4000,
      pauseAutoPlayOnHover: false,
      prevNextButtons: false,
      pageDots: true,
      draggable: true,
      fade: true, // smooth fade transition
    });

    return () => flickityRef.current?.destroy();
  }, []);

  const slides = [
    {
      id: 1,
      title: "Premium Garment Care",
      subtitle: "Experience luxury fabric treatment with a soft touch.",
      img: "https://lundary.vercel.app/home/eco.jpg",
    },
    {
      id: 2,
      title: "Eco-Friendly Cleaning",
      subtitle: "Sustainable washing with planet-safe detergents.",
      img: "https://lundary.vercel.app/home/pCollection.jpg",
    },
    {
      id: 3,
      title: "Expert Fabric Finishing",
      subtitle: "Gentle pressing and professional finishing for every garment.",
      img: "https://lundary.vercel.app/home/expert.jpg",
    },
  ];

  return (
    <div className="w-full h-screen overflow-hidden relative">
      <div ref={carouselRef} className="carousel w-full h-screen">
        {slides.map((slide) => (
          <div
            key={slide.id}
            className="carousel-cell relative w-full h-screen bg-cover bg-center"
            style={{ backgroundImage: `url('${slide.img}')` }}
          >
            {/* Dark overlay for readability */}
            <div className="absolute inset-0 bg-black/40"></div>

            {/* Content */}
            <Link to="/booknow">
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 sm:px-8 md:px-12 z-10">
                <div className="max-w-2xl">
                  <h2 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light drop-shadow-md leading-tight">
                    {slide.title}
                  </h2>
                  <p className="text-amber-300 text-base sm:text-lg md:text-xl mt-4">
                    {slide.subtitle}
                  </p>
                  <button className="bg-yellow-400 text-gray-900 font-semibold px-6 sm:px-8 py-2 sm:py-3 rounded-full shadow-md hover:bg-yellow-500 transition-all duration-300 mt-6 text-sm sm:text-base">
                    Schedule Pickup
                  </button>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>

      {/* Optional: bottom gradient fade for smoother text visibility */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/40 to-transparent pointer-events-none"></div>
    </div>
  );
};

export default Slider2Page;

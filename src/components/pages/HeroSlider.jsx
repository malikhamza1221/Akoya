// src/components/HeroSlider.jsx
import React, { useEffect, useRef } from "react";
import Flickity from "flickity";
import "flickity/css/flickity.css";

function HeroSlider() {
  const flickityRef = useRef(null);

  useEffect(() => {
    // Initialize Flickity when component mounts
    flickityRef.current = new Flickity(".main-carousel", {
      wrapAround: true,
      autoPlay: 4000,
      pauseAutoPlayOnHover: false,
      prevNextButtons: false,
      pageDots: true,
      fade: true,
      draggable: true,
    });

    return () => flickityRef.current.destroy(); // cleanup on unmount
  }, []);

  const slides = [
    {
      id: 1,
      image:
        "https://lundary.vercel.app/home/exectiveCollection.jpg",
      title: "Luxury Laundry Reimagined",
      subtitle: "Akoya Collection",
    },
    {
      id: 2,
      image:
        "https://lundary.vercel.app/home/platinumCare.jpg",
      title: "Experience True Elegance",
      subtitle: "Premium Fabric Care",
    },
    {
      id: 3,
      image:
        "https://lundary.vercel.app/home/eco.jpg",
      title: "Tailored to Perfection",
      subtitle: "Luxury Garment Service",
    },
  ];

  return (
    <div className="main-carousel relative w-full overflow-hidden">
      {slides.map((slide) => (
        <div
          key={slide.id}
          className="carousel-cell relative w-full min-h-[600px] flex flex-col justify-center items-center text-center text-white"
        >
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          ></div>

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/60"></div>

          {/* Text Content */}
          <div className="relative z-10 px-6">
            <h1 className="text-3xl md:text-6xl font-light mb-4">
              {slide.title}
            </h1>
            <div className="flex items-center justify-center gap-4 my-6">
              <div className="w-12 border-t-2 border-yellow-500"></div>
              <h5 className="text-yellow-500 text-lg font-semibold tracking-widest uppercase">
                {slide.subtitle}
              </h5>
              <div className="w-12 border-t-2 border-yellow-400"></div>
            </div>
            <button className="px-6 py-3 bg-yellow-400 text-black rounded-full text-base font-medium tracking-wide hover:bg-yellow-600 transition-all duration-300 shadow-sm hover:shadow-md transform hover:scale-105">
              Schedule Your Pickup
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default HeroSlider;

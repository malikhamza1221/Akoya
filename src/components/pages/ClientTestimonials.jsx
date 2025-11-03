// src/components/ClientTestimonials.jsx
import React, { useEffect, useRef } from "react";
import Flickity from "flickity";
import "flickity/css/flickity.css";
import { Star, ArrowRight } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sheikha Al-Thani",
    role: "Fashion Designer",
    image:
      "https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    text: "Akoya's attention to detail is unmatched. My delicate couture pieces return looking better than when they were new. The only service I trust with my collection.",
  },
  {
    id: 2,
    name: "Mr. Khalid Al-Mansoori",
    role: "Executive Director",
    image:
      "https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    text: "As someone who wears bespoke suits daily, Akoya's executive service saves me hours each week. Their precision pressing is worth every dirham.",
  },
  {
    id: 3,
    name: "Mrs. Eleanor Rutherford",
    role: "Diplomat's Wife",
    image:
      "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    text: "The fragrance infusion option is divine. My clothes return smelling like a Parisian boutique. It's become my signature scent in Doha's social circles.",
  },
];

const ClientTestimonials = () => {
  const flickityRef = useRef(null);

  useEffect(() => {
    const flickity = new Flickity(flickityRef.current, {
      cellAlign: "center",
      contain: true,
      pageDots: true,
      prevNextButtons: false,
      wrapAround: true,
      autoPlay: 4000,
      pauseAutoPlayOnHover: true,
    });
    return () => flickity.destroy();
  }, []);

  return (
    <section className="bg-[#faf9f7] py-14 sm:py-16 lg:py-20 px-4 sm:px-8">
      {/* --- Header --- */}
      <div className="text-center mb-10 sm:mb-14">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-gray-800 mb-2">
          Loved by Doha’s Finest
        </h2>
        <p className="uppercase text-sm sm:text-base md:text-lg tracking-widest text-[#c9a646] font-medium">
          Client Testimonials
        </p>
        <div className="w-20 h-[2px] bg-[#c9a646] mx-auto mt-3"></div>
      </div>

      {/* --- Carousel --- */}
      <div className="max-w-6xl mx-auto">
        <div className="carousel" ref={flickityRef}>
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="carousel-cell bg-white rounded-3xl shadow-md p-6 sm:p-8 md:p-10 flex flex-col sm:flex-row items-center gap-6 sm:gap-8 mx-2 sm:mx-4 max-w-[800px] w-[90vw] sm:w-[80vw] lg:w-[700px]"
            >
              {/* --- Image --- */}
              <div className="flex-shrink-0">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full border-4 border-[#c9a646] object-cover mx-auto"
                />
              </div>

              {/* --- Text Content --- */}
              <div className="flex flex-col justify-center text-center sm:text-left flex-1">
                <div className="flex justify-center sm:justify-start space-x-1 mb-3 text-[#c9a646]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} fill="#c9a646" size={16} />
                  ))}
                </div>

                <p className="italic text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed mb-4">
                  “{t.text}”
                </p>

                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-800">
                    {t.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#c9a646] font-medium">
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- CTA Button --- */}
      <div className="mt-16 sm:mt-20 flex justify-center">
        <button className="bg-black text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full flex items-center gap-2 transition-all duration-300 hover:bg-gray-900 hover:scale-105 text-sm sm:text-base font-medium">
          Join Our Discerning Clients
          <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
};

export default ClientTestimonials;

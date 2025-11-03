import React from "react";
import { Check, Plus, ArrowRight } from "lucide-react";

const AkoyaClub = () => {
  return (
    <section className="bg-[#0f0f0f] text-white py-16 sm:py-20 px-5 sm:px-10 md:px-16 lg:px-20 border-b border-[#2a2a2a]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 lg:gap-16">
        
        {/* --- Left Image Section (Fixed Position) --- */}
        <div className="relative w-full md:w-1/2">
          <img
            src="https://lundary.vercel.app/home/aquaClub.jpg"
            alt="Akoya Club Fabric"
            className="rounded-2xl shadow-2xl w-full object-cover max-h-[420px]"
          />

          {/* --- Exclusive Badge --- */}
          <div className="absolute top-4 left-4 sm:top-6 sm:left-6 bg-[#c9a646] text-black px-3 sm:px-4 py-1 rounded-full text-xs sm:text-sm font-semibold flex items-center gap-2 backdrop-blur-sm bg-opacity-90">
            <span>★</span> EXCLUSIVE
          </div>
        </div>

        {/* --- Right Content Section --- */}
        <div className="w-full md:w-1/2">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold mb-3 text-[#c9a646]">
            Akoya Club
          </h2>

          <p className="uppercase tracking-widest text-gray-300 text-xs sm:text-sm mb-3">
            FOR THE FEW WHO KNOW
          </p>
          <div className="w-16 h-[2px] bg-[#c9a646] mb-6"></div>

          <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6 max-w-lg">
            Our invitation-only membership program offers unparalleled benefits
            for those who demand the absolute best in garment care and
            convenience.
          </p>

          {/* --- Benefits List --- */}
          <ul className="space-y-3 mb-10">
            {[
              "Priority scheduling with 2-hour pickup windows",
              "Dedicated garment concierge",
              "Complimentary fragrance infusion",
              "Luxury packaging as standard",
              "Bi-annual complimentary couture care",
              "Exclusive seasonal offers",
            ].map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-gray-300 text-sm sm:text-base"
              >
                <Check className="text-[#c9a646] mt-[2px]" size={18} />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* --- Buttons --- */}
          <div className="flex flex-wrap gap-4">
            <button className="border-2 border-[#c9a646] text-[#c9a646] px-6 py-3 rounded-full flex items-center gap-2 font-medium hover:bg-[#c9a646] hover:text-black transition-all duration-300 text-sm sm:text-base">
              Request Invitation <Plus size={18} />
            </button>

            <button className="bg-[#c9a646] text-black px-6 py-3 rounded-full flex items-center gap-2 font-medium hover:bg-[#b8963d] transition-all duration-300 text-sm sm:text-base">
              Learn More <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AkoyaClub;

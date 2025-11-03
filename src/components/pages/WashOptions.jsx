import React from "react";
import { Shirt, Zap } from "lucide-react";

const WashOptions = () => {
  return (
    <section className="min-h-screen bg-white flex flex-col items-center justify-center px-4 sm:px-6 md:px-10 lg:px-20 py-10 md:py-16">
      {/* Header */}
      <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 text-center mb-3 leading-snug">
        How Would You Like It Washed?
      </h1>
      <p className="text-[#d4af37] font-semibold mb-10 sm:mb-12 text-center tracking-wide text-sm sm:text-base md:text-lg">
        CHOOSE YOUR EXPERIENCE
      </p>

      {/* Wash Option Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 w-full max-w-6xl">
        {/* Standard Wash */}
        <div className="bg-[rgb(249,231,221)] rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 sm:p-8 cursor-pointer flex flex-col justify-between h-auto sm:h-[280px] lg:h-[300px]">
          <div>
            <div className="flex items-center mb-4">
              <div className="p-3 sm:p-4 rounded-full w-fit mr-3 bg-white/70 backdrop-blur-sm shadow-sm">
                <Shirt className="w-8 h-8 sm:w-9 sm:h-9 text-pink-500" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                Standard Wash
              </h2>
            </div>
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              Our signature 48-hour service with gentle cleaning, eco-friendly
              detergents, and basic folding.
            </p>
          </div>
          <p className="text-[#c9a32e] font-semibold text-base sm:text-lg mt-4">
            From 50 QAR
          </p>
        </div>

        {/* Express Wash */}
        <div className="bg-[rgb(249,231,221)] rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 sm:p-8 cursor-pointer flex flex-col justify-between h-auto sm:h-[280px] lg:h-[300px]">
          <div>
            <div className="flex items-center mb-4">
              <div className="p-3 sm:p-4 rounded-full w-fit mr-3 bg-white/70 backdrop-blur-sm shadow-sm">
                <Zap className="w-8 h-8 sm:w-9 sm:h-9 text-orange-500" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                Express Wash
              </h2>
            </div>
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              Need it fast? Get 24-hour turnaround, priority processing, and
              premium care.
            </p>
          </div>
          <p className="text-[#c9a32e] font-semibold text-base sm:text-lg mt-4">
            From 80 QAR
          </p>
        </div>
      </div>

      {/* Continue Button */}
      <button className="mt-10 sm:mt-12 bg-[#d4af37] hover:bg-[#c29d30] text-black font-medium py-3 sm:py-4 px-6 sm:px-8 md:px-10 rounded-full shadow-md transition-all duration-300 hover:scale-105 text-base sm:text-lg">
        Continue to Garment Selection
      </button>
    </section>
  );
};

export default WashOptions;

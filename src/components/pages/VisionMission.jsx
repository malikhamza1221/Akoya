import React from "react";
import { Link } from "react-router-dom";

const VisionMission = () => {
  return (
    <section className="bg-[#f8fafc] py-10 px-4 sm:px-8 md:px-12 lg:px-20 font-sans mt-8">
      {/* ===== HEADER ===== */}
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-[#0d1721]">
          Vision & Mission
        </h2>
        <p className="text-lg text-yellow-700 font-semibold mt-2">
          Akoya Premium Laundry
        </p>
        <p className="text-gray-500 italic mt-2">
          Redefining Fabric Care and Personal Luxury in Qatar
        </p>
        <div className="mt-3 mx-auto w-24 h-[2px] bg-yellow-500 rounded-full"></div>
      </div>

      {/* ===== LAYOUT START ===== */}
      <div className="flex flex-col lg:flex-row gap-10 items-stretch">
        {/* --- LEFT SIDE (Image + Card) --- */}
        <div className="lg:w-[35%] flex flex-col justify-between bg-white rounded-2xl shadow-md p-3">
          <div className="relative">
            <img
              src="https://lundary.vercel.app/terms/ourmission.jpeg"
              alt="Akoya Premium Bottle and Towels"
              className="w-full rounded-xl object-cover h-[350px] sm:h-[450px] md:h-[600px] lg:h-[800px]"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent text-white p-4 rounded-b-xl">
              <h4 className="font-semibold text-lg">
                Excellence in Every Detail
              </h4>
              <p className="text-sm text-gray-200">
                Technology, Artistry, and Care
              </p>
            </div>
          </div>

          <div className="bg-yellow-500 text-center p-6 mt-6 rounded-xl shadow-md">
            <p className="font-semibold text-white mb-1">
              Experience Excellence Today
            </p>
            <Link
              to="/booknow"
              className="bg-white text-yellow-700 font-semibold px-8 py-2 rounded-md shadow hover:bg-gray-100 transition-all inline-block"
            >
              Book Now
            </Link>
          </div>
        </div>

        {/* --- RIGHT SIDE (Vision, Mission, Core Values) --- */}
        <div className="flex-1 space-y-8 flex flex-col justify-between bg-transparent">
          {/* Vision Section */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-3 lg:col-span-2 grid md:grid-cols-2 bg-white rounded-2xl shadow-lg overflow-hidden w-full">
              <div className="bg-yellow-500 flex items-center justify-center p-6">
                <h3 className="text-3xl md:text-4xl font-bold text-white text-center">
                  Our Vision
                </h3>
              </div>
              <div className="p-6 flex items-center text-gray-700 leading-relaxed">
                <p className="text-sm sm:text-base">
                  To redefine fabric care and personal luxury in Qatar through
                  innovation, fragrance, and flawless service — making Akoya
                  Premium Laundry the symbol of elegance and trust in every
                  home.
                </p>
              </div>
            </div>
          </div>

          {/* Mission Section */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-3 lg:col-span-2 grid md:grid-cols-2 bg-white rounded-2xl shadow-lg overflow-hidden w-full">
              <div className="p-6 text-gray-700 leading-relaxed flex items-center">
                <p className="text-sm sm:text-base">
                  At Akoya Premium Laundry, we strive to offer premium laundry,
                  delivery, and custom perfume solutions that combine technology,
                  artistry, and care. Our mission is to transform daily routines
                  into refined experiences through exceptional service, attention
                  to detail, and sustainable practices.
                </p>
              </div>
              <div className="bg-[#0c1e30] flex items-center justify-center p-6">
                <h3 className="text-3xl md:text-4xl font-bold text-white text-center">
                  Our Mission
                </h3>
              </div>
            </div>
          </div>

          {/* Core Values */}
          <div className="bg-white rounded-2xl shadow-md p-6 sm:p-8 mt-4 flex-1">
            <h3 className="text-2xl font-bold text-[#0d1721] mb-6 text-left">
              Our Core Values
            </h3>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                {
                  title: "Excellence",
                  text: "Every item, every wash, every fragrance meets the highest standards.",
                },
                {
                  title: "Innovation",
                  text: "We use advanced systems and smart logistics to deliver faster and cleaner results.",
                },
                {
                  title: "Sustainability",
                  text: "We commit to eco-friendly methods and responsible operations.",
                },
                {
                  title: "Customer Focus",
                  text: "Your satisfaction drives everything we do.",
                },
              ].map((value, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 bg-[#f9fafb] p-5 rounded-xl border-l-4 border-yellow-400 shadow-sm"
                >
                  <div className="w-10 h-10 flex items-center justify-center bg-yellow-400 rounded-md text-white font-bold">
                    {value.title.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800">
                      {value.title}
                    </h4>
                    <p className="text-gray-600 text-sm mt-1">{value.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* ===== LAYOUT END ===== */}
    </section>
  );
};

export default VisionMission;

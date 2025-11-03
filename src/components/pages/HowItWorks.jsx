// src/pages/HowItWorks.jsx
import React from "react";
import {
  Calendar,
  PackageCheck,
  Truck,
  Crown,
  CheckCircle,
} from "lucide-react";

const steps = [
  {
    id: 1,
    icon: "Calendar",
    title: "Schedule Your Pickup",
    subtitle: "Step 1",
    description:
      "Choose your pickup date and location. Our driver will arrive right on time to collect your items safely.",
    video: "https://lundary.vercel.app/home/Pickup.mp4",
    points: [
      "24/7 booking availability",
      "Recurring pickup scheduling available",
    ],
  },
  {
    id: 2,
    icon: "PackageCheck",
    title: "We Collect & Process",
    subtitle: "Step 2",
    description:
      "Our team collects, verifies, and carefully prepares your order for delivery or processing.",
    video: "https://lundary.vercel.app/home/professional_collection.mp4",
    points: [
      "Handled by trained professionals",
      "Advanced sorting and tracking system",
    ],
  },
  {
    id: 3,
    icon: "Truck",
    title: "Delivered To Your Doorstep",
    subtitle: "Step 3",
    description:
      "Track your order in real time and relax while we handle the rest. Fast, safe, and seamless delivery.",
    video: "https://lundary.vercel.app/home/ExpertProcessing.mp4",
    points: [
      "Real-time tracking updates",
      "Flexible delivery options available",
    ],
  },
  {
    id: 4,
    icon: "Crown",
    title: "Luxury Delivery Experience",
    subtitle: "Step 4",
    description:
      "Experience white-glove delivery service with premium packaging and personalized luxury touch.",
    image: "https://lundary.vercel.app/home/luxury.jpg",
    points: [
      "Premium packaging for every order",
      "Personalized customer experience",
    ],
  },
];

// Icon Helper
function getIcon(iconName) {
  const icons = { Calendar, PackageCheck, Truck, Crown };
  const IconComponent = icons[iconName];
  return (
    <IconComponent className="w-7 h-7 sm:w-8 sm:h-8 text-[#c9a646] inline-block mr-3 shrink-0" />
  );
}

function HowItWorks() {
  return (
    <section className="w-full min-h-screen bg-gradient-to-b from-white to-gray-100 flex items-center justify-center py-16 sm:py-20 lg:py-28 px-4 sm:px-8 lg:px-16">
      <div className="w-full max-w-7xl mx-auto">
        {/* --- Header --- */}
        <div className="text-center mb-16 sm:mb-20 lg:mb-28">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-gray-900 tracking-tight">
            How It Works
          </h2>
          <p className="uppercase text-sm sm:text-base md:text-lg tracking-widest text-[#c9a646] font-medium mt-2">
            SEAMLESS PICKUP PROCESS
          </p>
        </div>

        {/* --- Steps Section --- */}
        <div className="relative flex flex-col gap-32 sm:gap-40">
          {/* Center Connecting Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-yellow-400 transform -translate-x-1/2 rounded-full hidden md:block"></div>

          {steps.map((step, index) => (
            <div
              key={step.id}
              className={`relative flex flex-col md:flex-row items-center gap-8 sm:gap-12 lg:gap-20 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* --- Media (Video/Image) --- */}
              <div className="md:w-1/2 flex justify-center relative overflow-hidden rounded-3xl shadow-xl bg-gray-50">
                {step.video ? (
                  <video
                    src={step.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-56 sm:h-64 md:h-72 lg:h-80 object-cover rounded-3xl"
                  />
                ) : (
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-full h-56 sm:h-64 md:h-72 lg:h-80 object-cover rounded-3xl"
                  />
                )}
              </div>

              {/* --- Text Section --- */}
              <div
                className={`md:w-1/2 ${
                  index % 2 === 0 ? "md:pl-6 lg:pl-10" : "md:pr-6 lg:pr-10"
                } text-center md:text-left`}
              >
                <div className="flex flex-col items-center md:items-start backdrop-blur-lg bg-white/60 border border-gray-200 rounded-3xl shadow-lg py-8 sm:py-10 px-6 sm:px-8 transition-all duration-300 hover:shadow-2xl">
                  <span className="text-xs sm:text-sm font-semibold text-[#c9a646] uppercase tracking-[0.2em] mb-2">
                    {step.subtitle}
                  </span>

                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gray-900 flex items-center justify-center md:justify-start mb-4">
                    {getIcon(step.icon)}
                    <span>{step.title}</span>
                  </h3>

                  <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed mb-5 sm:mb-6 max-w-md mx-auto md:mx-0 font-light">
                    {step.description}
                  </p>

                  <hr className="w-full sm:w-4/5 mx-auto my-3 border-gray-300" />

                  <ul className="space-y-2 sm:space-y-3 text-gray-800 font-medium text-sm sm:text-base">
                    {step.points.map((point, i) => (
                      <li
                        key={i}
                        className="flex items-center justify-center md:justify-start"
                      >
                        <CheckCircle className="w-5 h-5 text-[#c9a646] mr-3 flex-shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* --- Step Number Circle --- */}
              <div className="absolute left-1/2 transform -translate-x-1/2 -top-6 md:top-1/2 md:-translate-y-1/2 z-20">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black text-white flex items-center justify-center font-bold text-base sm:text-lg shadow-lg border-4 border-[#c9a646]">
                  {step.id}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* --- CTA Buttons --- */}
        <div className="mt-20 sm:mt-28 text-center flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
          <button className="px-8 sm:px-10 py-3 sm:py-4 rounded-full bg-black text-white font-semibold hover:bg-gray-900 transition duration-300">
            Start Pickup
          </button>
          <button className="px-8 sm:px-10 py-3 sm:py-4 rounded-full border border-gray-400 text-gray-700 font-medium hover:bg-gray-100 transition duration-300">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;

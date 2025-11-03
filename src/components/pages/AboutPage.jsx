import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  Shirt,
  Package,
  SprayCan,
  Gift,
  Bot,
  Coffee,
  Droplets,
  MessageCircle,
  Diamond,
  HeartHandshake,
  Clock,
} from "lucide-react";

function AboutPage() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const journeySteps = [
    {
      id: 1,
      icon: <Shirt className="w-10 h-10 text-yellow-600" />,
      title: "Select Wash Type",
      desc: "Standard or Express wash options to suit your needs",
      aos: "fade-right",
    },
    {
      id: 2,
      icon: <Package className="w-10 h-10 text-yellow-600" />,
      title: "Choose Garments",
      desc: "From daily wear to delicate couture — we handle all",
      aos: "fade-up",
    },
    {
      id: 3,
      icon: <Droplets className="w-10 h-10 text-yellow-600" />,
      title: "Steam Finishing",
      desc: "Professional pressing for impeccable results",
      aos: "fade-left",
    },
    {
      id: 4,
      icon: <SprayCan className="w-10 h-10 text-yellow-600" />,
      title: "Fragrance Infusion",
      desc: "Luxury scents for men and women",
      aos: "zoom-in",
    },
    {
      id: 5,
      icon: <Package className="w-10 h-10 text-yellow-600" />,
      title: "Packaging",
      desc: "Choose from our premium wrapping options",
      aos: "flip-left",
    },
    {
      id: 6,
      icon: <Gift className="w-10 h-10 text-yellow-600" />,
      title: "Personalization",
      desc: "Add a custom card for gifts",
      aos: "flip-up",
    },
    {
      id: 7,
      icon: <MessageCircle className="w-10 h-10 text-yellow-600" />,
      title: "WhatsApp Checkout",
      desc: "Easy confirmation via WhatsApp",
      aos: "fade-down",
    },
    {
      id: 8,
      icon: <Bot className="w-10 h-10 text-yellow-600" />,
      title: "AI Assistance",
      desc: "3D avatars guide you in Arabic & English",
      aos: "zoom-out",
    },
  ];

  const whyChooseCards = [
    {
      icon: <Diamond className="w-10 h-10 text-yellow-600" />,
      title: "Premium Quality",
      desc: "We treat every garment with luxury-grade care using eco-friendly and cutting-edge cleaning techniques.",
      aos: "fade-up-right",
    },
    {
      icon: <HeartHandshake className="w-10 h-10 text-yellow-600" />,
      title: "Personalized Service",
      desc: "From scent selection to packaging, every detail is tailored to your unique preferences.",
      aos: "fade-up",
    },
    {
      icon: <Clock className="w-10 h-10 text-yellow-600" />,
      title: "Convenience",
      desc: "Enjoy seamless pick-up, delivery, and 24/7 WhatsApp concierge support at your fingertips.",
      aos: "fade-up-left",
    },
  ];

  const specialists = [
    {
      name: "Ahmed Al-Mansoori",
      role: "Head of Couture Care",
      desc: "20+ years in luxury garment care",
      img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
      aos: "flip-right",
    },
    {
      name: "Layla Hassan",
      role: "Fabric Technology Expert",
      desc: "Fabric scientist and preservation expert",
      img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e",
      aos: "flip-left",
    },
    {
      name: "Yousef Ibrahim",
      role: "Operations Director",
      desc: "Ensuring seamless service delivery",
      img: "https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      aos: "zoom-in",
    },
  ];

  return (
    <div className="bg-[#fdfbf7] text-gray-800 overflow-hidden">
      {/* Hero Section */}
      <section
        className="relative min-h-[600px] flex flex-col justify-center items-center text-center px-6 py-20 text-white overflow-hidden"
        data-aos="fade-zoom-in"
      >
        <div className="absolute inset-0 bg-[url('')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black via-gray-400 to-white opacity-70"></div>

        <div className="relative z-10">
          <h1 className="text-3xl md:text-6xl font-light mb-4" data-aos="fade-up">
            Luxury Laundry Reimagined.
          </h1>
          <div className="flex items-center justify-center gap-4 my-10" data-aos="zoom-in">
            <div className="w-12 border-t-2 border-yellow-500"></div>
            <h5 className="text-yellow-500 text-lg font-semibold tracking-widest uppercase">
              Akoya Collection
            </h5>
            <div className="w-12 border-t-2 border-yellow-400"></div>
          </div>
          <button
            className="px-6 py-3 bg-yellow-500 text-black rounded-full text-base font-medium tracking-wide hover:bg-yellow-600 transition-all duration-300 shadow-sm hover:shadow-md transform hover:scale-105"
            data-aos="flip-up"
          >
            Schedule Your Pickup
          </button>
        </div>
      </section>

      {/* Why Choose Akoya */}
      <section className="py-20 px-6 lg:px-20 text-center">
        <h2 className="text-3xl md:text-4xl font-semibold mb-6" data-aos="fade-down">
          Why Choose Akoya
        </h2>
        <p
          className="max-w-3xl mx-auto text-gray-600 text-lg leading-relaxed mb-12"
          data-aos="fade-up"
        >
          Because your garments deserve more than ordinary care...
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          {whyChooseCards.map((card, index) => (
            <div
              key={index}
              className="bg-gray-100 rounded-2xl shadow-sm p-8 max-w-sm duration-300"
              data-aos={card.aos}
            >
              <div className="flex justify-center mb-4">{card.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{card.title}</h3>
              <p className="text-gray-600 text-sm">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Service Journey */}
      <section className="py-20 px-6 lg:px-20 bg-[#f8f6f2] text-center">
        <h2
          className="text-3xl md:text-4xl font-semibold text-gray-900 mb-10"
          data-aos="fade-down"
        >
          Our Service Journey
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {journeySteps.map((step) => (
            <div
              key={step.id}
              className="bg-white rounded-2xl shadow-sm p-8 text-center hover:shadow-md duration-300"
              data-aos={step.aos}
            >
              <div className="flex justify-center mb-4">{step.icon}</div>
              <h3 className="font-semibold text-lg text-gray-900 mb-2">
                {step.id}. {step.title}
              </h3>
              <p className="text-gray-600 text-sm">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Meet Our Fabric Specialists */}
      <section className="py-20 px-6 lg:px-20 text-center">
        <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4" data-aos="fade-right">
          Meet Our Fabric Specialists
        </h2>
        <p
          className="text-gray-600 text-lg mb-12 max-w-3xl mx-auto"
          data-aos="fade-left"
        >
          Our team of garment care experts brings decades of combined experience...
        </p>

        <div
          className="grid sm:grid-cols-2 lg:grid-cols-3 justify-items-center w-full"
        >
          {specialists.map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-sm p-8 max-w-sm duration-300"
              data-aos={member.aos}
            >
              <div className="w-36 h-36 mx-auto mb-6 rounded-full border-4 border-yellow-600 overflow-hidden">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-1">
                {member.name}
              </h3>
              <p className="text-yellow-600 font-medium mb-2">{member.role}</p>
              <p className="text-gray-600 text-sm">{member.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default AboutPage;

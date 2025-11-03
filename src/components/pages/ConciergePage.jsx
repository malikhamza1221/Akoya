import React from "react";
import { MessageSquare } from "lucide-react";

function ConciergePage() {
  // Smooth scroll to the contact section
  const handleScrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-[350px] flex flex-col justify-center items-center text-center bg-black px-6 py-20 text-white">
      <h5 className="text-4xl md:text-3xl font-light mb-4 text-yellow-500">
        Need Personalized Service?
      </h5>
      <p className="text-gray-300 text-lg max-w-2xl mb-8">
        Our VIP concierge team is available 24/7 to handle special requests, delicate items, 
        or bulk orders for businesses and residences.
      </p>

      <button
        onClick={handleScrollToContact}
        className="flex items-center justify-center gap-2 
        bg-yellow-400  px-6 py-3 rounded-full text-base font-medium 
        w-[300px] hover:bg-gradient-to-r hover:bg-yellow-300
        hover:scale-105  transition-all duration-500"
      >
        <MessageSquare className="w-5 h-5" />
        Contact Concierge
      </button>
    </div>
  );
}

export default ConciergePage;

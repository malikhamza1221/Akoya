import React from "react";
import { MapPin, Phone, Mail, Facebook, Instagram, X } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#0f0f0f] text-gray-300 py-14 sm:py-16 px-6 sm:px-10 lg:px-20">
      {/* Main Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12">
        
        {/* --- Logo & About --- */}
        <div className="text-center sm:text-left">
          <img
            src="https://lundary.vercel.app/companylogo.png"
            alt="Akoya Luxury Laundry"
            className="w-36 sm:w-40 mx-auto sm:mx-0 mb-6"
          />
          <p className="text-sm leading-relaxed mb-6 text-gray-400 max-w-xs mx-auto sm:mx-0">
            Luxury garment care redefined. Serving Doha’s discerning clients
            with unparalleled quality and service.
          </p>

          {/* Social Icons */}
          <div className="flex justify-center sm:justify-start space-x-4 text-gray-400">
            <X className="cursor-pointer hover:text-[#c9a646]" size={20} />
            <Instagram className="cursor-pointer hover:text-[#c9a646]" size={20} />
            <Facebook className="cursor-pointer hover:text-[#c9a646]" size={20} />
          </div>
        </div>

        {/* --- Services --- */}
        <div className="text-center sm:text-left">
          <h3 className="text-[#c9a646] font-semibold mb-4 uppercase tracking-wide">
            Our Services
          </h3>
          <ul className="space-y-2 text-sm">
            {[
              "Premium Laundry",
              "Dry Cleaning",
              "Steam Pressing",
              "Fragrance Infusion",
              "Couture Care",
              "VIP Club",
            ].map((service, i) => (
              <li
                key={i}
                className="flex items-center justify-center sm:justify-start gap-2 hover:text-[#c9a646] transition-all cursor-pointer"
              >
                <span className="text-[#c9a646]">›</span> {service}
              </li>
            ))}
          </ul>
        </div>

        {/* --- Contact --- */}
        <div className="text-center sm:text-left">
          <h3 className="text-[#c9a646] font-semibold mb-4 uppercase tracking-wide">
            Contact Us
          </h3>
          <ul className="space-y-3 text-sm text-gray-400">
            <li className="flex items-center justify-center sm:justify-start gap-3">
              <MapPin className="text-[#c9a646]" size={18} />
              West Bay, Doha, Qatar
            </li>
            <li className="flex items-center justify-center sm:justify-start gap-3">
              <Phone className="text-[#c9a646]" size={18} />
              +974 1234 5678
            </li>
            <li className="flex items-center justify-center sm:justify-start gap-3">
              <Mail className="text-[#c9a646]" size={18} />
              info@akoyalaundry.com
            </li>
          </ul>
        </div>

        {/* --- Newsletter --- */}
        <div className="text-center sm:text-left">
          <h3 className="text-[#c9a646] font-semibold mb-4 uppercase tracking-wide">
            Newsletter
          </h3>
          <p className="text-sm mb-4 text-gray-400">
            Subscribe for exclusive offers and garment care tips.
          </p>
          <div className="space-y-3">
            <input
              type="email"
              placeholder="Your email address"
              className="w-full bg-transparent border border-[#c9a646]/50 px-4 py-2 rounded-md text-sm focus:outline-none focus:border-[#c9a646] placeholder-gray-500"
            />
            <button className="bg-[#c9a646] text-black w-full py-2 rounded-md font-medium hover:bg-[#e0b85b] transition-all">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* --- Bottom Bar --- */}
      <div className="border-t border-gray-800 mt-12 pt-6 text-sm text-gray-500 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
        <p>
          © {new Date().getFullYear()} Akoya Luxury Laundry. Made by <span className="text-[#c9a646] font-semibold">Malik Hamza</span>
        </p>
        <div className="flex flex-wrap justify-center sm:justify-end gap-6">
          <a href="#" className="hover:text-[#c9a646] transition">Privacy Policy</a>
          <a href="#" className="hover:text-[#c9a646] transition">Terms of Service</a>
          <a href="#" className="hover:text-[#c9a646] transition">Sitemap</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

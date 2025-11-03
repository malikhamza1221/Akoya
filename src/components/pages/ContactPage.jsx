import React, { useState } from "react";
import { Phone, Mail, MapPin } from "lucide-react";
import { FaWhatsapp, FaInstagram, FaTwitter } from "react-icons/fa";

function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) =>
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Contact form submitted:", form);
    alert("Thanks — we received your message. We'll be in touch soon.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="bg-[#fdfbf7] min-h-screen py-16 px-6 sm:px-10 lg:px-20">
      {/* Header */}
      <div className="flex flex-col items-center justify-center text-center my-10">
        <h3 className="text-3xl md:text-4xl font-light text-gray-900 tracking-tight mb-2">
          Contact Us
        </h3>
        <p className="text-[#c9a646] uppercase tracking-[0.2em] font-medium text-sm md:text-base">
          — GET IN TOUCH —
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid gap-10 lg:grid-cols-2 items-start">
        {/* LEFT SECTION */}
        <div className="p-3 md:p-6 sm:p-8">
          <h2 className="text-2xl font-semibold mb-3">How to Reach Us</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Quick ways to contact Akoya or visit our center. Our VIP concierge
            is available 24/7.
          </p>

          <ul className="space-y-8">
            <li className="flex items-start gap-4">
              <div className="p-3 bg-yellow-50 rounded-lg">
                <Phone className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <h4 className="font-medium">Phone</h4>
                <p className="text-gray-600">+971 123 456 789</p>
              </div>
            </li>

            <li className="flex items-start gap-4">
              <div className="p-3 bg-yellow-50 rounded-lg">
                <Mail className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <h4 className="font-medium">Email</h4>
                <p className="text-gray-600 break-words">support@malik.com</p>
              </div>
            </li>

            <li className="flex items-start gap-4">
              <div className="p-3 bg-yellow-50 rounded-lg">
                <MapPin className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <h4 className="font-medium">Address</h4>
                <p className="text-gray-600">Pakistan, Bahawalpur</p>
              </div>
            </li>
          </ul>

          {/* Map */}
          <div className="mt-8 rounded-lg overflow-hidden h-56 sm:h-64 md:h-72 shadow-md">
            <iframe
              title="Akoya location"
              src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d27810.234415132723!2d71.6996608!3d29.391384449999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2s!4v1760791662057!5m2!1sen!2s"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>

          {/* Social Links */}
          <h3 className="mt-6 text-lg font-semibold text-gray-800">
            Follow Us
          </h3>
          <div className="flex items-center gap-6 mt-4">
            <a
              href="https://wa.me/971123456789"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black hover:bg-amber-300 rounded-full p-3 text-white text-2xl transition-all hover:scale-110"
            >
              <FaWhatsapp />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black hover:bg-amber-300 rounded-full p-3 text-white text-2xl transition-all hover:scale-110"
            >
              <FaInstagram />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black hover:bg-amber-300 rounded-full p-3 text-white text-2xl transition-all hover:scale-110"
            >
              <FaTwitter />
            </a>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="bg-white rounded-2xl p-3  md:p-6 sm:p-8 shadow-lg w-full">
          <h2 className="text-2xl font-semibold mb-2">Send us a message</h2>
          <p className="text-gray-600 mb-6">
            Fill the form below and our VIP concierge will reply as soon as
            possible.
          </p>

          <form onSubmit={handleSubmit} className="grid gap-5">
            {/* Name & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded px-4 py-2 focus:ring-2 focus:ring-yellow-500 focus:outline-none"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded px-4 py-2 focus:ring-2 focus:ring-yellow-500 focus:outline-none"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={form.message}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-yellow-500 focus:outline-none"
                placeholder="What can we help you with?"
              />
            </div>

            <div className="flex justify-center">
              <button
                type="submit"
                className="px-8 py-3 bg-black text-white rounded-xl font-medium hover:bg-amber-400 hover:text-black transition-all duration-300 shadow-sm hover:shadow-md transform hover:scale-105"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;

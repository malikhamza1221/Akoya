import React, { useState } from "react";
import { Mail, Lock } from "lucide-react";

function AkoyaLogin() {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login attempt:", form);
    alert("Login successful (demo)");
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-[#f8f6f3] px-4 mt-16">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="bg-[#111111] text-center py-6">
          <h1 className="text-[#d4af37] text-base font-semibold tracking-wide uppercase">
            AKOYA PREMIUM LAUNDRY
          </h1>
          {/* Gold line below title */}
          <hr className="w-50 mx-auto border-t-1 border-[#d4af37] mt-2 mb-3" />
          <p className="text-gray-300 text-xs tracking-wide">
            Sign in to your account
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-8">
          {/* Email */}
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Email Address
          </label>
          <div className="flex items-center border border-gray-300 rounded-md px-3 py-2 mb-5 focus-within:ring-2 focus-within:ring-yellow-400">
            <Mail className="w-4 h-4 text-gray-500 mr-2" />
            <input
              type="email"
              id="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="your@email.com"
              className="w-full outline-none text-gray-700 text-sm"
              required
            />
          </div>

          {/* Password */}
          <label
            htmlFor="password"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Password
          </label>
          <div className="flex items-center border border-gray-300 rounded-md px-3 py-2 focus-within:ring-2 focus-within:ring-yellow-400">
            <Lock className="w-4 h-4 text-gray-500 mr-2" />
            <input
              type="password"
              id="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full outline-none text-gray-700 text-sm"
              required
            />
          </div>

          {/* Remember me & Forgot password */}
          <div className="flex items-center justify-between mt-3 mb-6 text-sm">
            <label className="flex items-center text-gray-600">
              <input type="checkbox" className="mr-2 accent-yellow-500" />
              Remember me
            </label>
            <a
              href="#"
              className="text-[#d4af37] hover:underline font-medium"
            >
              Forgot password?
            </a>
          </div>

          {/* Sign In Button */}
          <button
            type="submit"
            className="w-full bg-[#d4af37] text-white py-2.5 rounded-md font-medium text-sm hover:bg-[#c9a031] transition-all"
          >
            Sign in
          </button>

          {/* Center line */}
          <hr className="w-3/5 mx-auto border-t border-gray-200 my-6" />

          {/* Footer */}
          <div className="text-center text-sm text-gray-600">
            <p>New to AKOYA?</p>
            <a
              href="#"
              className="text-[#d4af37] hover:underline font-medium mt-1 inline-block"
            >
              Create your account
            </a>
          </div>
        </form>
      </div>
    </section>
  );
}

export default AkoyaLogin;

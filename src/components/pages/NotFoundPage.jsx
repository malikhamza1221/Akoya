import React from "react";
import { AlertTriangle } from "lucide-react";

 function NotFoundPage() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center bg-blend-soft-light text-white text-center px-6">
      {/* Icon */}
      <div className="flex items-center justify-center mb-6 animate-bounce">
        <AlertTriangle className="w-16 h-16 text-yellow-400" />
      </div>

      {/* Text */}
      <h1 className="text-6xl font-bold text-yellow-400 mb-4">404</h1>
      <h2 className="text-2xl md:text-3xl font-medium mb-3">
        Oops! Page Not Found
      </h2>
      <p className="text-gray-400 max-w-md mb-10">
        The page you’re looking for might have been moved, deleted, or doesn’t
        exist. Let’s take you back home.
      </p>

      {/* Button */}
      <a
        href="/"
        className="px-8 py-3 bg-yellow-400 text-black rounded-full text-base font-medium tracking-wide hover:bg-yellow-500 hover:scale-105 transition-all duration-300 shadow-md hover:shadow-lg"
      >
        Go Back Home
      </a>

      {/* Decorative line */}
      <div className="mt-12 flex items-center justify-center gap-3">
        <div className="w-12 border-t border-yellow-600"></div>
        <span className="text-yellow-600 text-sm uppercase tracking-widest">
          Akoya Luxury Laundry
        </span>
        <div className="w-12 border-t border-yellow-600"></div>
      </div>
    </section>
  );
}
export default NotFoundPage;
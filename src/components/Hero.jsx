// src/components/Hero.jsx
import React from "react";
import { Link } from "react-router-dom";
import heroImg from "../assets/hero-placeholder.jpg"; // optional

export default function Hero() {
  return (
    <header className="py-12 md:py-20">
      <div className="container-w flex flex-col md:flex-row items-center gap-10">
        <div className="md:w-7/12">
          <h1 className="text-4xl md:text-5xl font-display leading-tight mb-4">Welcome to <span className="text-burgundy-300">St. Stephen’s Church</span></h1>
          <p className="text-gray-600 max-w-xl mb-6">A warm community in Cumballa Hill. Join us for Mass, prayer, and fellowship. Scroll to see mass times, announcements and how to get involved.</p>

          <div className="flex gap-4">
            <Link to="/contact" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary-500 text-white font-semibold shadow-sm hover:scale-[.995] transition transform duration-200">Mass Timings</Link>
            <Link to="/announcements" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-primary-300 text-primary-800 font-medium hover:bg-primary-50 transition">Announcements</Link>
          </div>
        </div>

        <div className="md:w-5/12 hidden md:block">
          <div className="card p-6 h-56 flex items-center justify-center rounded-2xl">
            {/* replace with a hero image or content */}
            <div className="text-center text-sm text-gray-500">Hero visual / upcoming event card placeholder</div>
          </div>
        </div>
      </div>
    </header>
  );
}

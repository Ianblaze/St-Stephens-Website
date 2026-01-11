// src/pages/Clergy.jsx
import React from "react";

export default function Clergy() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center text-center"
      style={{
        background: "linear-gradient(180deg, #b4441c 0%, #f4b04f 100%)",
      }}
    >
      <h1 className="text-6xl md:text-7xl font-extrabold text-amber-300 mb-4 drop-shadow-lg">
        Coming Soon
      </h1>
      <p className="text-lg md:text-xl text-black/90 font-medium">
        Stay tuned for updates!
      </p>

      {/* Animated dots */}
      <div className="flex space-x-2 mt-6">
        <span className="w-3 h-3 bg-black rounded-full animate-pulse delay-[0ms]"></span>
        <span className="w-3 h-3 bg-black rounded-full animate-pulse delay-[200ms]"></span>
        <span className="w-3 h-3 bg-black rounded-full animate-pulse delay-[400ms]"></span>
      </div>

      {/* Tailwind custom delay keyframes */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.3); }
        }
        .animate-pulse {
          animation: pulse 1.2s infinite ease-in-out;
        }
        .delay-\\[0ms\\] { animation-delay: 0ms; }
        .delay-\\[200ms\\] { animation-delay: 200ms; }
        .delay-\\[400ms\\] { animation-delay: 400ms; }
      `}</style>
    </div>
  );
}
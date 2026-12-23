import React from "react";

const PrimaryNavbar = () => {
  const messages = [
    "100% Original Taste of Native",
    "Free Shipping on Orders Over $50",
    "Fresh Snacks Delivered Daily",
    "Trusted by 30,000+ Customers",
  ];

  return (
    <div className="bg-green-700 text-white text-xs py-2 overflow-hidden">
      {/* Track */}
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {/* First set */}
        {messages.map((message, index) => (
          <span key={`a-${index}`} className="inline-flex items-center px-8">
            {message}
            <span className="mx-4 text-green-300">•</span>
          </span>
        ))}

        {/* Duplicate set */}
        {messages.map((message, index) => (
          <span key={`b-${index}`} className="inline-flex items-center px-8">
            {message}
            <span className="mx-4 text-green-300">•</span>
          </span>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-marquee {
          animation: marquee 19s linear infinite;
        }

        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default PrimaryNavbar;

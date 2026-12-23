import { useState } from "react";
import { PlusOutlined, MinusOutlined } from "@ant-design/icons";
import BannerFaq from "../../src/assets/faq/banner-faq.webp";
import FootImg from "../components/sections/footImage";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "Do you really do same day delivery?",
      answer:
        "Orders placed Bn 11:00 - up till FREE HOME DELIVERY for orders below Rs 249, we charge a shipping fee of Rs 40.",
    },
    {
      question: "Do you have physical shop?",
      answer:
        "Yes, we have physical stores in multiple locations. Please contact us for the nearest store location.",
    },
    {
      question: "Do you change shipping fee?",
      answer:
        "Shipping is free for orders above Rs 249. For orders below, we charge a nominal fee of Rs 40.",
    },
    {
      question: "Are the snacks suitable for kids?",
      answer:
        "Yes, our snacks are made with natural ingredients and are suitable for kids. However, please check for any specific allergies.",
    },
    {
      question:
        "What if products get spoilt or expired due to a courier delay?",
      answer:
        "We ensure proper packaging and quality checks. In case of any issues due to courier delays, we offer full refund or replacement.",
    },
  ];

  // Split FAQs into two columns
  const leftColumn = faqs.filter((_, i) => i % 2 === 0);
  const rightColumn = faqs.filter((_, i) => i % 2 !== 0);

  const toggleFAQ = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };
  const messages = [
    "No chemicals",
    "100% Authentic",
    "Pure Ingredients",
    "No preservative"
  ];

  const scrollContent = [...messages, ...messages, ...messages];
  const FAQCard = ({ faq, index }) => {
    const isOpen = openIndex === index;

    return (
      <div
        className={`bg-white rounded-lg shadow-sm transition-all duration-300 overflow-hidden
          ${
            isOpen
              ? "border-2 border-green-600"
              : "border border-gray-200"
          }`}
      >
        <button
          onClick={() => toggleFAQ(index)}
          className="w-full px-6 py-4 flex justify-between text-left hover:bg-gray-50 cursor-pointer"
        >
          <span className="text-sm font-medium text-gray-800 pr-4">
            {faq.question}
          </span>
          {isOpen ? <MinusOutlined /> : <PlusOutlined />}
        </button>

        {isOpen && (
          <div className="px-6 pb-4 pt-3 border-t text-sm text-gray-600">
            {faq.answer}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#FAF8F2]">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center mb-12">
          Frequently Asked Questions
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          {/* Left Column */}
          <div className="space-y-4">
            {leftColumn.map((faq, i) => (
              <FAQCard
                key={i * 2}
                faq={faq}
                index={i * 2}
              />
            ))}
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            {rightColumn.map((faq, i) => (
              <FAQCard
                key={i * 2 + 1}
                faq={faq}
                index={i * 2 + 1}
              />
            ))}
          </div>
        </div>
      </div>
       {/* ================= Banner Image Section ================= */}
  <div className="w-full bg-white ">
    <div className="w-full mx-auto ">
      <img
        src={BannerFaq}
        alt="Traditional Snacks"
        className="w-full h-[260px] md:h-[360px] object-cover rounded-2xl shadow-lg"
      />
    </div>
  </div>
<div className="bg-green-700 text-white text-xs py-2 overflow-hidden">
  <div className="relative w-full overflow-hidden">
    {/* Track */}
    <div className="flex whitespace-nowrap w-max animate-marquee">
      {[...messages, ...messages, ...messages].map((message, index) => (
        <span
          key={index}
          className="inline-flex items-center px-6"
        >
          {message}
          <span className="mx-2 text-green-300">•</span>
        </span>
      ))}
    </div>
  </div>

  <style>{`
    @keyframes marquee {
      0% {
        transform: translateX(0);
      }
      100% {
        transform: translateX(-33.333%);
      }
    }

    .animate-marquee {
      animation: marquee 18s linear infinite;
    }

    .animate-marquee:hover {
      animation-play-state: paused;
    }
  `}</style>
</div>


    <FootImg/>
    </div>
  );
}

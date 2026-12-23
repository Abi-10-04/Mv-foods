import React, { useState } from "react";
import {
  InstagramOutlined,
  TwitterOutlined,
  FacebookOutlined,
  YoutubeOutlined,
} from "@ant-design/icons";

import { Link } from "react-router-dom";

/* ---------------- QUICK LINKS DATA ---------------- */
const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Our Story", href: "/our-story" },
  { name: "FAQ", href: "/faq" },
  { name: "Products", href: "/collection" },
  { name: "Bulk Order", href: "/corporate-gifting" },
  { name: "Contact Us", href: "/contact" },
];

/* ---------------- BUTTON COMPONENT ---------------- */
const Button = ({
  children,
  variant = "primary",
  className = "",
  onClick,
  ...props
}) => {
  const variants = {
    primary: "bg-black text-white hover:bg-gray-900",
    outline: "border border-gray-300 text-gray-700 hover:border-green-600",
  };

  return (
    <button
      onClick={onClick}
      className={`px-6 py-3 rounded-full font-medium transition transform hover:scale-105 active:scale-95 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

/* ---------------- FOOTER ---------------- */
const Footer = () => {
  const [email, setEmail] = useState("");
  const [secondEmail, setSecondEmail] = useState("");

  const handleSubscribe = () => {
    console.log("Subscribed with email:", email, secondEmail);
    setEmail("");
    setSecondEmail("");
  };

  return (
    <footer className="bg-gradient-to-br from-green-700 to-green-600 rounded-xl text-white">
      <div className="container mx-auto px-6 py-12">
        {/* MAIN GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
          {/* BRAND */}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Mv<span className="text-orange-400">foods</span>
            </h2>
            <p className="text-white/90 text-sm leading-relaxed">
              The Quick Snacks is the best website to explore new snacks and
              authentic food products. Simple, tasty, and made with care.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <div className="space-y-2 text-sm text-white/90">
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="block hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* NEWSLETTER */}
          <div>
            <h3 className="text-xl font-bold mb-4">Subscribe Our Newsletter</h3>
            <div className="space-y-3">
              <input
                type="email"
                placeholder="E-mail Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-full bg-white/10 border border-white text-white placeholder-white/60 focus:outline-none focus:border-white/50"
              />
              <input
                type="email"
                placeholder="quicksnackshop@gmail.com"
                value={secondEmail}
                onChange={(e) => setSecondEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-full bg-white/10 border border-white text-white placeholder-white/60 focus:outline-none focus:border-white/50"
              />
              <Button
                onClick={handleSubscribe}
                variant="primary"
                className="w-full cursor-pointer"
              >
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* SOCIAL ICONS */}
        <div className="flex gap-6 mb-8 pt-6">
          {[
            InstagramOutlined,
            TwitterOutlined,
            FacebookOutlined,
            YoutubeOutlined,
          ].map((Icon, i) => (
            <button
              key={i}
              onClick={() => window.open("#", "_blank")}
              className="w-10 h-10 flex items-center justify-center border-2 border-white rounded hover:bg-white hover:text-green-600 transition-all"
            >
              <Icon className="w-5 h-5" />
            </button>
          ))}
        </div>

        {/* DIVIDER */}
        <div className="border-t border-white/30 my-6"></div>

        {/* BOTTOM BAR */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <div className="flex gap-6">
            <button className="text-white/90 hover:text-white transition">
              Terms & Condition
            </button>
            <button className="text-white/90 hover:text-white transition">
              Privacy Policy
            </button>
          </div>
          <div className="text-white/90">© 2026 All rights Reserved</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

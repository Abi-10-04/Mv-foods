import React, { useState } from "react";
import {
  ShoppingCartOutlined,
  SearchOutlined,
  UserOutlined,
  MenuOutlined,
  CloseOutlined,
} from "@ant-design/icons";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useSelector } from "react-redux";

const SecondaryNavbar = () => {
  const [activeLink, setActiveLink] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false); // search bar toggle
  const { setIsCartOpen } = useCart();
  const cartItems = useSelector((state) => state.cart.items);
  const cartCount = cartItems.reduce((acc, item) => acc + (item.cartQuantity || 0), 0);
  const navigate = useNavigate();

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Our Story", href: "/our-story" },
    { name: "FAQ", href: "/faq" },
    { name: "Products", href: "/collection" },
    { name: "Bulk order", href: "/corporate-gifting" },
    { name: "Contact Us", href: "/contact" },
  ];

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <header className="bg-white sticky top-0 z-50 border-b border-gray-200">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* LOGO */}
        <Link to="/">
          <h1 className="text-xl font-bold text-gray-900">mvfoods</h1>
        </Link>

        {/* DESKTOP NAV (LG ONLY) */}
        <nav className="hidden lg:flex items-center gap-2">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              onClick={() => setActiveLink(item.name)}
              className={`px-4 py-2 rounded-full font-medium transition-all ${activeLink === item.name
                ? "border-2 border-green-600 text-green-600"
                : "border-2 border-transparent text-gray-700 hover:border-green-600 hover:text-green-600"
                }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* ICONS */}
        <div className="flex items-center gap-5 relative">
          {/* SEARCH TOGGLE */}
          <button
            className="text-gray-700 hover:text-green-600 cursor-pointer"
            onClick={() => setSearchOpen(!searchOpen)}
          >
            <SearchOutlined className="text-lg" />
          </button>

          {/* CART */}
          <button
            onClick={() => navigate("/cart")}
            className="relative cursor-pointer"
          >
            <ShoppingCartOutlined className="text-lg cursor-pointer" />

            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {/* USER ICON */}
          <div className="relative">
            <button
              className="text-gray-700 hover:text-green-600 cursor-pointer"
              onClick={() => setUserMenuOpen(!userMenuOpen)}
            >
              <UserOutlined className="text-lg" />
            </button>

            {/* USER DROPDOWN */}
            {userMenuOpen && (
              <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-200 rounded-md shadow-lg z-50">
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-600 rounded-md"
                >
                  Logout
                </button>
              </div>
            )}
          </div>

          {/* TOGGLE ICON (MD & BELOW) */}
          <button
            className="lg:hidden text-gray-700 hover:text-green-600"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? (
              <CloseOutlined className="text-xl" />
            ) : (
              <MenuOutlined className="text-xl" />
            )}
          </button>
        </div>
      </div>

      {/* SEARCH BAR */}
      {searchOpen && (
        <div className="bg-white border-t border-gray-200 px-6 py-3 flex items-center justify-between w-full">
          <div className="flex items-center gap-2 w-full">
            <SearchOutlined className="text-gray-400 text-lg border-[#2E8B57]" />
            <input
              type="text"
              placeholder="Search products..."
              className="w-full border-none outline-none text-gray-700 placeholder-gray-400"
            />
          </div>
          <button
            onClick={() => setSearchOpen(false)}
            className="text-gray-700 hover:text-green-600"
          >
            <CloseOutlined className="text-lg cursor-pointer" />
          </button>
        </div>
      )}

      {/* MOBILE / TABLET MENU */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 px-6 py-4 space-y-3">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              onClick={() => {
                setActiveLink(item.name);
                setMenuOpen(false);
              }}
              className={`block px-4 py-2 rounded-lg font-medium transition ${activeLink === item.name
                ? "bg-green-50 text-green-600"
                : "text-gray-700 hover:bg-green-50 hover:text-green-600"
                }`}
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};

export default SecondaryNavbar;

import React, { useState } from "react";
import { Search, ShoppingBag, User, Menu, X } from "lucide-react";

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(false);

  const handleNavClick = (page: string) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
  };

  return (
    <header
      className="fixed top-0 w-full z-50"
      onMouseEnter={() => setShowHeader(true)}
      onMouseLeave={() => setShowHeader(false)}
    >
      {/* Background Video */}
      <div className="absolute inset-0 -z-10 h-[100vh]">
        <video
          className="w-full h-full object-cover"
          src="/assets/hero-video.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="absolute inset-0 bg-black/30" /> {/* dark overlay */}
      </div>

      {/* Header (only shows on hover) */}
      <div
        className={`transition-all duration-500 ${
          showHeader ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-5"
        } bg-white/95 backdrop-blur-md border-b border-gray-100`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex-shrink-0">
              <h1
                className="text-2xl font-bold text-black tracking-wider cursor-pointer"
                onClick={() => handleNavClick("home")}
              >
                LUXURA
              </h1>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              {["collections", "women", "men", "accessories", "about"].map(
                (item) => (
                  <button
                    key={item}
                    onClick={() => handleNavClick(item)}
                    className={`transition-colors duration-300 font-medium ${
                      currentPage === item
                        ? "text-gold-600"
                        : "text-gray-900 hover:text-gold-600"
                    }`}
                  >
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </button>
                )
              )}
            </nav>

            {/* Right side icons */}
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-600 hover:text-black transition-colors duration-300">
                <Search size={20} />
              </button>
              <button className="p-2 text-gray-600 hover:text-black transition-colors duration-300">
                <User size={20} />
              </button>
              <button className="p-2 text-gray-600 hover:text-black transition-colors duration-300 relative">
                <ShoppingBag size={20} />
                <span className="absolute -top-1 -right-1 bg-black text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
                  2
                </span>
              </button>

              {/* Mobile menu button */}
              <button
                className="md:hidden p-2 text-gray-600 hover:text-black transition-colors duration-300"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-100">
              <nav className="flex flex-col space-y-4">
                {["collections", "women", "men", "accessories", "about"].map(
                  (item) => (
                    <button
                      key={item}
                      onClick={() => handleNavClick(item)}
                      className={`text-left transition-colors duration-300 font-medium ${
                        currentPage === item
                          ? "text-gold-600"
                          : "text-gray-900 hover:text-gold-600"
                      }`}
                    >
                      {item.charAt(0).toUpperCase() + item.slice(1)}
                    </button>
                  )
                )}
              </nav>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;

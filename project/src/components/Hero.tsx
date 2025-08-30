import React from "react";
import { ChevronDown } from "lucide-react";
import bgVideo from "../assets/sample.mp4"; // ✅ import the local video

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src={bgVideo} type="video/mp4" />

          {/* Fallback image */}
          <img
            src="https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg"
            alt="Luxury Fashion"
            className="w-full h-full object-cover"
          />
        </video>

        {/* Overlays */}
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-wide animate-fade-in-up">
          <span className="block font-playfair">EXQUISITE</span>
          <span className="block text-gold-400 font-playfair">ELEGANCE</span>
        </h1>
        <p className="text-lg md:text-xl lg:text-2xl mb-8 max-w-2xl mx-auto leading-relaxed opacity-90 animate-fade-in-up animation-delay-300">
          Discover the finest collection of luxury fashion, crafted for those
          who appreciate extraordinary quality and timeless sophistication.
        </p>
        <button className="bg-white text-black px-8 py-4 font-semibold tracking-wide hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 animate-fade-in-up animation-delay-600 shadow-2xl">
          EXPLORE COLLECTION
        </button>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce opacity-80">
        <ChevronDown size={24} />
      </div>
    </section>
  );
};

export default Hero;

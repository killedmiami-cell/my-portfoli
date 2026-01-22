import React from 'react';
import { motion } from 'framer-motion';

/**
 * Hero Section component for the portfolio website.
 * Displays a large background image, name, title, contact button, burger menu, and social media icons.
 */
const HeroSection: React.FC = () => {
  return (
    <section className="relative h-screen bg-darkGreen flex items-center justify-center overflow-hidden">
      {/* Background Image and Overlay */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-background.jpg" // Placeholder for a large background image
          alt="Background"
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-darkGreen opacity-70"></div> {/* Dark overlay for better text readability */}
      </div>

      {/* Main Content: Name, Title, and Contact Button */}
      <div className="relative z-10 container mx-auto px-4 flex flex-col md:flex-row items-center justify-between h-full">
        <div className="flex-1 text-center md:text-right p-8">
          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-8xl font-bold text-white mb-4 leading-tight"
          >
            Имя Фамилия
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-2xl md:text-4xl font-light text-lightGray mb-10"
          >
            Frontend / Web Developer
          </motion.h2>
          <motion.button
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-beige text-darkGreen px-10 py-4 rounded-full text-xl font-semibold shadow-xl hover:bg-opacity-90 transition-all duration-300 ease-in-out"
          >
            Contact me
          </motion.button>
        </div>
      </div>

      {/* Burger Menu Button */}
      <div className="absolute top-8 right-8 z-20">
        <button className="text-white text-4xl p-2 rounded-md hover:bg-darkGreen-light transition-colors duration-300">
          ☰
        </button>
      </div>

      {/* Social Media Icons */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-6 z-20">
        <a href="#" className="text-white text-3xl hover:text-beige transition-colors duration-300">F</a>
        <a href="#" className="text-white text-3xl hover:text-beige transition-colors duration-300">I</a>
        <a href="#" className="text-white text-3xl hover:text-beige transition-colors duration-300">L</a>
      </div>
    </section>
  );
};

export default HeroSection;

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

/**
 * What I Can Do section component.
 * Displays a grid of service cards with icons and titles.
 * Includes scroll-triggered animations using Framer Motion.
 */
const WhatICanDo: React.FC = () => {
  // Ref for the section to observe its visibility
  const ref = useRef(null);
  // useInView hook to detect when the section enters the viewport
  const isInView = useInView(ref, { once: true, amount: 0.3 }); // Trigger animation when 30% of the element is in view

  // Array of services with icons and titles
  const services = [
    { icon: '</>', title: 'Coding' },
    { icon: '📱', title: 'Responsive design' },
    { icon: '🌐', title: 'WordPress & Tilda' },
    { icon: '🎨', title: 'Photoshop & Figma' },
  ];

  // Framer Motion variants for the container of service cards
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // Delay between children animations
      },
    },
  };

  // Framer Motion variants for individual service cards
  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section ref={ref} className="py-20 bg-lightGray">
      <div className="container mx-auto px-4 text-center">
        {/* Section Title with animation */}
        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}} // Animate only when in view
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold text-darkGreen mb-16"
        >
          What I Can Do
        </motion.h2>
        {/* Grid of Service Cards with staggered animation */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-white p-10 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out transform hover:-translate-y-2"
              variants={itemVariants}
            >
              <div className="text-6xl mb-6 text-beige">{service.icon}</div>
              <h3 className="text-2xl font-semibold text-darkGreen">{service.title}</h3>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhatICanDo;

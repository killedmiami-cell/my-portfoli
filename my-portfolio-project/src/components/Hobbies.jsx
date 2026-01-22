import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

/**
 * Hobbies section component.
 * Displays a description of hobbies with icons and a photo gallery.
 * Includes scroll-triggered animations for elements within the section.
 */
const Hobbies: React.FC = () => {
  // Ref for the section to observe its visibility
  const ref = useRef(null);
  // useInView hook to detect when the section enters the viewport
  const isInView = useInView(ref, { once: true, amount: 0.3 }); // Trigger animation when 30% of the element is in view

  // Array of hobbies with icons and descriptive text
  const hobbyIcons = [
    { icon: '📚', text: 'Reading' },
    { icon: '✈️', text: 'Traveling' },
    { icon: '🎮', text: 'Gaming' },
    { icon: '📸', text: 'Photography' },
  ];

  // Array of image paths for the hobby gallery
  const galleryImages = [
    '/images/hobby-1.jpg',
    '/images/hobby-2.jpg',
    '/images/hobby-3.jpg',
    '/images/hobby-4.jpg',
  ];

  // Framer Motion variants for the text content (left side)
  const textVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
  };

  // Framer Motion variants for individual hobby icons/text items
  const iconVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  // Framer Motion variants for the "Hire me" button
  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.6, delay: 0.4 } },
  };

  // Framer Motion variants for the gallery container (staggering children)
  const galleryContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1, // Delay between individual gallery item animations
        delayChildren: 0.5,   // Delay before starting children animations
      },
    },
  };

  // Framer Motion variants for individual gallery images
  const galleryItemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 },
  };

  return (
    <section ref={ref} className="py-20 bg-lightGray">
      <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-16">
        {/* Hobbies Text and Icons - Left Column */}
        <motion.div
          className="lg:w-1/2 text-center lg:text-left"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"} // Animate only when in view
          variants={textVariants}
        >
          <h2 className="text-5xl font-bold mb-8 text-darkGreen">Hobbies</h2>
          <p className="text-lg leading-relaxed mb-10 text-gray-700">
            When I'm not coding, I enjoy a variety of activities that help me relax and stay creative. 
            I believe a well-rounded life fuels better problem-solving and innovation in my professional work.
          </p>
          <div className="grid grid-cols-2 gap-8">
            {hobbyIcons.map((hobby, index) => (
              <motion.div key={index} className="flex items-center space-x-4" variants={iconVariants}>
                <span className="text-5xl text-beige">{hobby.icon}</span>
                <span className="text-xl font-medium text-darkGreen">{hobby.text}</span>
              </motion.div>
            ))}
          </div>
          <motion.button
            className="mt-16 bg-beige text-darkGreen px-10 py-4 rounded-full text-xl font-semibold shadow-xl hover:bg-opacity-90 transition-all duration-300 ease-in-out"
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={buttonVariants}
          >
            Hire me
          </motion.button>
        </motion.div>

        {/* Hobbies Photo Grid - Right Column */}
        <motion.div
          className="lg:w-1/2 grid grid-cols-2 gap-6"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={galleryContainerVariants}
        >
          {galleryImages.map((image, index) => (
            <motion.div key={index} className="w-full h-60 bg-gray-300 rounded-xl overflow-hidden shadow-lg" variants={galleryItemVariants}>
              <img src={image} alt={`Hobby ${index + 1}`} className="w-full h-full object-cover" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hobbies;

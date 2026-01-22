import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

/**
 * About Me & Skills section component.
 * Displays a personal description, a profile photo, and a list of skills with progress bars.
 * Includes scroll-triggered animations for elements within the section.
 */
const AboutMeSkills: React.FC = () => {
  // Ref for the section to observe its visibility
  const ref = useRef(null);
  // useInView hook to detect when the section enters the viewport
  const isInView = useInView(ref, { once: true, amount: 0.3 }); // Trigger animation when 30% of the element is in view

  // Array of skills with their names and proficiency levels
  const skills = [
    { name: 'JavaScript', level: 90 },
    { name: 'React', level: 85 },
    { name: 'WordPress', level: 70 },
    { name: 'Figma', level: 80 },
    { name: 'Photoshop', level: 75 },
  ];

  // Framer Motion variants for the "About Me" text content
  const textVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
  };

  // Framer Motion variants for the profile photo
  const photoVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.6, delay: 0.3 } },
  };

  // Framer Motion variants for the skills container (staggering children)
  const skillsContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1, // Delay between individual skill item animations
        delayChildren: 0.5,   // Delay before starting children animations
      },
    },
  };

  // Framer Motion variants for individual skill items
  const skillItemVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <section ref={ref} className="py-20 bg-darkGreen text-white">
      <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-16">
        {/* About Me Section - Text Content */}
        <motion.div
          className="lg:w-1/2 text-center lg:text-left"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"} // Animate only when in view
          variants={textVariants}
        >
          <h2 className="text-5xl font-bold mb-8">About Me</h2>
          <p className="text-lg leading-relaxed mb-8 text-lightGray">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
          </p>
        </motion.div>

        {/* Photo and Skills Section - Right Column */}
        <div className="lg:w-1/2 flex flex-col items-center">
          {/* Profile Photo with animation */}
          <motion.div
            className="mb-10 relative p-3 border-4 border-beige rounded-xl shadow-lg"
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={photoVariants}
          >
            <img src="/images/profile.jpg" alt="Profile" className="w-72 h-72 object-cover rounded-lg" />
          </motion.div>

          {/* My Skills Section with staggered animations */}
          <motion.div
            className="w-full max-w-md"
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={skillsContainerVariants}
          >
            <h3 className="text-4xl font-bold mb-8 text-center">My Skills</h3>
            <div className="space-y-5">
              {skills.map((skill, index) => (
                <motion.div key={index} variants={skillItemVariants}>
                  <div className="flex justify-between mb-2">
                    <span className="text-xl font-medium">{skill.name}</span>
                    <span className="text-xl font-medium">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-3">
                    <motion.div
                      className="bg-beige h-3 rounded-full transition-all duration-500 ease-out"
                      style={{ width: `${skill.level}%` }}
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                    ></motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutMeSkills;

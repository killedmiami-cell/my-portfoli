import React from 'react';
import HeroSection from './components/HeroSection';
import WhatICanDo from './components/WhatICanDo';
import AboutMeSkills from './components/AboutMeSkills';
import Hobbies from './components/Hobbies';
/**
 * Main application component.
 * Renders the different sections of the portfolio website.
 */
function App() {
  return (
    <div className="min-h-screen font-sans antialiased"> {/* Sets minimum height and basic typography */}
      {/* Hero Section: Displays the main introductory content */}
      <HeroSection />
      {/* What I Can Do Section: Highlights skills and services */}
      <WhatICanDo />
      {/* About Me & Skills Section: Personal description and skill levels */}
      <AboutMeSkills />
      {/* Hobbies Section: Personal interests and photo gallery */}
      <Hobbies />
    </div>
  );
}

export default App;

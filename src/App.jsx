import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';

import Hero from './components/Hero/Hero';
import Loader from './components/Loader/Loader';
import CinematicReveal from './components/CinematicReveal/CinematicReveal';
import PhotoScatter from './components/PhotoScatter/PhotoScatter';
import ClosingNote from './components/ClosingNote/ClosingNote';

import themeSong from './assets/spidey-theme.mp3';

// Preload the theme song outside
const themeAudio = new Audio(themeSong);
themeAudio.preload = 'auto';

export default function App() {
  // We add a new state to check if he clicked "Enter"
  const [hasStarted, setHasStarted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // This function fires the exact millisecond he clicks the button
  const startExperience = () => {
    setHasStarted(true);
    
    // Because this is tied to a click, the browser allows the audio to play instantly!
    themeAudio.volume = 0.4;
    themeAudio.loop = true;
    themeAudio.play().catch(e => console.log("Audio play failed:", e));
  };

  const handleLoaderComplete = () => {
    setIsLoading(false);
    
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const colors = ['#e23636', '#0000ff', '#ffffff'];

    const frame = () => {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return;
      confetti({ particleCount: 4, angle: 60, spread: 55, origin: { x: 0, y: 0.8 }, colors: colors, zIndex: 100 });
      confetti({ particleCount: 4, angle: 120, spread: 55, origin: { x: 1, y: 0.8 }, colors: colors, zIndex: 100 });
      requestAnimationFrame(frame);
    };
    frame();
  };

  return (
    <main className="bg-[#050505] min-h-screen text-white overflow-x-hidden relative">
      
      {/* 1. THE START SCREEN (Disappears when he clicks) */}
      <AnimatePresence>
        {!hasStarted && (
          <motion.div 
            className="fixed inset-0 z-[100] bg-[#050505] flex items-center justify-center"
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
          >
            <button 
              onClick={startExperience}
              // CHUNKY, SOLID BUTTON STYLE
              className="px-20 py-10 w-64 h-16 bg-[#e23636] hover:bg-[#c92a2a] text-white rounded-lg text-xl font-medium transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 cursor-pointer"
            >
              Enter the Multiverse
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. THE LOADER (Only starts AFTER he clicks enter) */}
      <AnimatePresence>
        {hasStarted && isLoading && (
          <Loader key="loader" onComplete={handleLoaderComplete} />
        )}
      </AnimatePresence>

      {/* 3. MAIN CONTENT */}
      <div className="w-full h-full">
        <Hero />
        <CinematicReveal />
        <PhotoScatter />
        <ClosingNote />
      </div>
    </main>
  );
}
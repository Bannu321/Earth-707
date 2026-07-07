import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import spideyPng from '../../assets/spidey-hanging.png';

import loadingSound from '../../assets/loading-bar.mp3';
import hatchSound from '../../assets/hatch-release.mp3';

// 1. PRELOAD AUDIO OUTSIDE THE COMPONENT
const loadAudio = new Audio(loadingSound);
loadAudio.preload = 'auto';
const hatchAudio = new Audio(hatchSound);
hatchAudio.preload = 'auto';

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // 2. USE THE PRELOADED AUDIO DIRECTLY
    loadAudio.loop = true;
    loadAudio.volume = 0.3;
    loadAudio.play().catch(e => console.log("Autoplay blocked:", e));

    const duration = 2500; 
    const intervalTime = 25; 
    const steps = duration / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const newProgress = Math.min(Math.round((currentStep / steps) * 100), 100);
      setProgress(newProgress);

      if (newProgress >= 100) {
        clearInterval(timer);
        
        loadAudio.pause();
        hatchAudio.volume = 0.8;
        hatchAudio.play().catch(e => console.log("Audio blocked:", e));
        
        setTimeout(onComplete, 800); 
      }
    }, intervalTime);

    return () => {
      clearInterval(timer);
      loadAudio.pause();
    };
  }, [onComplete]);

  // ... (keep your return statement exactly the same)

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-[#050505] flex flex-col items-center justify-center"
      exit={{ y: "-100%", opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
    >
      <motion.div 
        className="absolute top-0 w-0.5 bg-white/60 drop-shadow-[0_0_8px_rgba(255,255,255,0.9)]"
        initial={{ height: 0 }}
        animate={{ height: '40%' }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />
      <motion.div
        className="absolute top-[40%] flex flex-col items-center"
        initial={{ y: -600, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <img 
          src={spideyPng} 
          alt="Spider-Man Hanging"
          className="w-24 h-auto drop-shadow-[0_0_20px_rgba(226,54,54,0.6)]"
        />
        <div className="text-[#e23636] font-bold text-6xl mt-6 tracking-tighter drop-shadow-[0_2px_10px_rgba(226,54,54,0.3)]">
          {progress}%
        </div>
      </motion.div>
    </motion.div>
  );
}
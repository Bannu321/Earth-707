import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import shutterSound from '../../assets/camera-shutter.mp3';
import photo1 from '../../assets/first meet.jpeg';
import hackathonPic from '../../assets/Hackathon.jpg';
import conferencePic from '../../assets/DICCT.jpeg';
import CTFwinPic from '../../assets/Awards.jpg';
import VITOPIAPic from '../../assets/having fun.jpeg';
import funPic from '../../assets/fun chill.jpeg';
import mjolnirCursor from '../../assets/mjolnir-cursor.png';

// 1. We added the 'caption' property to each photo object
// 2. USE THE IMPORTED VARIABLES IN THE 'url' PROPERTY
const scatteredPhotos = [
  { 
    id: 1, 
    url: photo1, // Notice there are NO quotes around photo1
    rotate: -12, x: -200, y: -100, 
    caption: "Earth-787: First Time Met" 
  },
  { 
    id: 2, 
    url: hackathonPic, 
    rotate: 8, x: 150, y: -120, 
    caption: "Earth-896: Early Learning Hackathon" 
  },
  { 
    id: 3, 
    url: conferencePic, 
    rotate: -5, x: 0, y: -20, 
    caption: "Earth-1250: The DICCT Conference" 
  },
  { 
    id: 4, 
    url: CTFwinPic, 
    rotate: 15, x: -120, y: 150, 
    caption: "Earth-404: Wining CTFs Together" 
  },
  { 
    id: 5, 
    url: VITOPIAPic, 
    rotate: -20, x: 180, y: 100, 
    caption: "Earth-199: Vitopia Memories" 
  },
  { 
    id: 6, 
    url: funPic, 
    rotate: 4, x: 50, y: 180, 
    caption: "Earth-616: Fun With You" 
  },
];

// Creates a burst of sparks at the mouse location
  const triggerSparks = (e) => {
    // Get mouse coordinates and convert to percentages for the confetti package
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    confetti({
      particleCount: 12,
      spread: 60,
      startVelocity: 20,
      gravity: 1.5,
      ticks: 50,
      colors: ['#fffb00', '#ff9900', '#ffffff'], // Electric yellow, orange, and white
      origin: { x, y },
      zIndex: 100
    });
  };


export default function PhotoScatter() {
  const [activeZ, setActiveZ] = useState(20);
  const [visibleCount, setVisibleCount] = useState(1);

  const playSound = useCallback(() => {
    const audio = new Audio(shutterSound);
    audio.volume = 0.5; 
    audio.play().catch(err => console.log("Audio play blocked by browser:", err));
  }, []);

  const handleNext = () => {
    if (visibleCount < scatteredPhotos.length) {
      playSound();
      setVisibleCount(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (visibleCount > 1) {
      playSound();
      setVisibleCount(prev => prev - 1);
    }
  };

  const bringToFront = () => {
    setActiveZ(prev => prev + 1);
  };

  return (
    <section 
      className="relative w-full min-h-[120vh] bg-[#050505] flex flex-col items-center pt-32 pb-48 overflow-hidden border-t border-[#1a1a1a]"
      style={{ cursor: `url('${mjolnirCursor}'), auto` }}
    >
      
      {/* Title */}
      <div className="text-center z-50 pointer-events-none mb-10 relative top-0">
        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight drop-shadow-2xl">The Multiverse Archives</h2>
        <p className="text-gray-500 mt-4 uppercase tracking-[3px] text-sm bg-black/50 py-1 px-4 rounded-full inline-block backdrop-blur-sm">
          Wield the hammer to reveal. Drag to scatter.
        </p>
      </div>

      {/* The Scattered Table Area (MOVED ABOVE THE BUTTONS) */}
      <div className="relative w-full max-w-4xl h-[500px] md:h-[600px] flex items-center justify-center mt-4">
        <AnimatePresence>
          {scatteredPhotos.slice(0, visibleCount).map((photo, index) => (
            <motion.div
              key={photo.id}
              drag
              dragConstraints={{ left: -400, right: 400, top: -400, bottom: 400 }}
              onMouseDown={bringToFront}
              onMouseEnter={triggerSparks}
              initial={{ opacity: 0, scale: 1.5, y: -500, rotate: photo.rotate + 45 }}
              animate={{ opacity: 1, scale: 1, x: photo.x, y: photo.y, rotate: photo.rotate, transition: { type: "spring", stiffness: 200, damping: 20 } }}
              exit={{ opacity: 0, y: 500, scale: 0.5, rotate: photo.rotate - 45, transition: { duration: 0.4 } }}
              style={{ 
                zIndex: 10 + index,
                cursor: `url('${mjolnirCursor}'), auto` 
              }}
              onDragStart={(e, info) => { e.currentTarget.style.zIndex = activeZ }}
              className="absolute bg-white p-3 pb-12 rounded-sm shadow-2xl group border border-gray-200 transition-transform duration-300 hover:scale-105"
            >
              <div className="relative w-48 h-56 md:w-56 md:h-64 overflow-hidden bg-gray-100 border border-gray-300">
                <img 
                  src={photo.url} 
                  alt={`Memory ${photo.id}`}
                  className="w-full h-full object-cover grayscale transition-all duration-300 group-hover:grayscale-0 pointer-events-none"
                />
              </div>
              
              <div className="absolute bottom-4 left-0 w-full text-center pointer-events-none px-2">
                <p className="text-[#e23636] font-bold font-mono text-xs uppercase tracking-widest drop-shadow-sm">
                  {photo.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Controls (MOVED TO THE BOTTOM WITH UPGRADED STYLES) */}
      <div className="flex gap-6 mt-16 z-50 relative">
        <button 
          onClick={handlePrev}
          disabled={visibleCount === 1}
          className={`px-8 py-4 w-33 h-12 rounded-lg transition-all duration-300 text-lg font-medium shadow-md ${
            visibleCount === 1 
              ? 'opacity-50 cursor-not-allowed bg-gray-800 text-gray-500' 
              : 'bg-gray-700 text-white hover:bg-gray-600 hover:-translate-y-1 cursor-pointer'
          }`}
        >
          Pack Away
        </button>
        <button 
          onClick={handleNext}
          disabled={visibleCount === scatteredPhotos.length}
          className={`px-8 py-4 w-33 h-12 rounded-lg transition-all duration-300 text-lg font-medium shadow-md ${
            visibleCount === scatteredPhotos.length 
              ? 'opacity-50 cursor-not-allowed bg-[#801f1f] text-gray-300' 
              : 'bg-[#e23636] hover:bg-[#c92a2a] text-white hover:-translate-y-1 cursor-pointer shadow-[0_4px_15px_rgba(226,54,54,0.4)]'
          }`}
        >
          Drop Memory
        </button>
      </div>

    </section>
  );
}
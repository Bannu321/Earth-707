import React from 'react';
import { motion } from 'framer-motion';
// 1. Import your custom image here!
import unmaskedPhoto from '../../assets/charan-unmasked.jpg'; // change to .jpg if needed

export default function CinematicReveal() {
  return (
    <section className="relative w-full h-[100vh] bg-[#050505] flex items-center justify-center overflow-hidden border-t border-[#1a1a1a]">
      
      {/* The Cinematic Fade-In */}
      <motion.div 
        className="absolute inset-0 w-full h-full"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-200px" }}
        transition={{ duration: 2, ease: "easeInOut" }}
      >
        {/* 2. Use your imported image variable here */}
        <img 
          src={unmaskedPhoto} 
          alt="Charan watching over the city"
          // We keep the grayscale slightly active so it blends with the dark theme
          className="w-full h-full object-cover object-top opacity-50 grayscale-[30%]"
        />

        {/* A gradient overlay to make the edges blend perfectly into the black background */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
      </motion.div>

      {/* The Birthday Text fading in slightly after the image */}
      <motion.div 
        className="relative z-10 text-center px-4 max-w-4xl"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.5, delay: 0.5 }}
      >
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tighter drop-shadow-2xl">
          Worthy enough for the hammer.
        </h2>
        <p className="text-xl md:text-3xl text-gray-400 italic font-light drop-shadow-md">
          But the city needed a Spider-Man.
        </p>
      </motion.div>

    </section>
  );
}